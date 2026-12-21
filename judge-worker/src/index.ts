import { DurableObject } from 'cloudflare:workers'

/**
 * study-judge Worker: routes submissions to a pool of judge containers
 * (Durable Object Container API). No public route (workers_dev: false,
 * no routes in wrangler.jsonc) — the only ingress is the site Worker's
 * JUDGE service binding, called after its Access/JWT identity check.
 * Container has internet disabled; submissions run untrusted code inside
 * it, so it holds no secrets and its disk is ephemeral.
 */

const PORT = 8080
const INACTIVITY_TIMEOUT_MS = 10 * 60 * 1000
const POOL = 2

interface JudgeEnv {
  JUDGE: DurableObjectNamespace<JudgeContainer>
}

export class JudgeContainer extends DurableObject {
  private starting: Promise<void> | undefined

  constructor(ctx: DurableObjectState, env: JudgeEnv) {
    super(ctx, env)
    const container = ctx.container
    if (container?.running) {
      // Inactivity timeout does not survive DO restart; re-arm it.
      void ctx.blockConcurrencyWhile(() =>
        container.setInactivityTimeout(INACTIVITY_TIMEOUT_MS),
      )
    }
  }

  async fetch(request: Request): Promise<Response> {
    this.starting ??= this.startAndWaitForPort().finally(() => {
      this.starting = undefined
    })
    await this.starting
    const url = new URL(request.url)
    url.protocol = 'http:'
    url.host = 'container'
    const forwarded = new Request(url, request)
    forwarded.headers.delete('host')
    return this.ctx.container!.getTcpPort(PORT).fetch(forwarded)
  }

  private async startAndWaitForPort(): Promise<void> {
    const container = this.ctx.container!
    if (!container.running) {
      container.start({
        image: container.images.base,
        instance: 'standard-1',
        enableInternet: false,
      })
    }
    await container.setInactivityTimeout(INACTIVITY_TIMEOUT_MS)
    const port = container.getTcpPort(PORT)
    for (let attempt = 0; attempt < 150; attempt += 1) {
      try {
        const res = await port.fetch('http://container/health', {
          signal: AbortSignal.timeout(1000),
        })
        await res.body?.cancel()
        if (res.ok) return
      } catch {
        // Container not listening yet (cold start).
      }
      await scheduler.wait(200)
    }
    throw new Error('judge container did not become ready')
  }
}

export default {
  async fetch(request: Request, env: JudgeEnv): Promise<Response> {
    const name = `judge-${Math.floor(Math.random() * POOL)}`
    return env.JUDGE.getByName(name).fetch(request)
  },
} satisfies ExportedHandler<JudgeEnv>
