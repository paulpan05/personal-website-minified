import { getCloudflareContext } from '@opennextjs/cloudflare'
import { betterAuth } from 'better-auth'
import { captcha } from 'better-auth/plugins'
import { Kysely } from 'kysely'
import { D1Dialect } from 'kysely-d1'
import {
  googleCredentialsForHost,
  type GoogleCredentialsEnv,
} from './google-credentials'
import registry from '@/lib/surface-registry.json'

/**
 * Better Auth, self-hosted on the same D1 database as study progress
 * (migration 0010). Email/password (verification required) plus
 * optional Google SSO; verification/reset mail via the Cloudflare
 * Email Service
 * `send_email` binding (EMAIL). No direct D1 adapter exists in Better
 * Auth — Kysely with the D1 dialect is the documented SQLite path.
 *
 * Auth gates only persistence (progress sync and drafts on auth
 * surfaces; recipe writes on cooking hosts, owner-only — see
 * src/lib/cooking/recipes-server.ts). Content and lectures are
 * public on their hosts. The same account works across auth
 * surfaces; sessions are host-scoped cookies, so signing in on
 * one surface does not sign you in on another.
 *
 * Required production config (dashboard, see docs/study.md):
 * - BETTER_AUTH_SECRET Worker secret (long random string).
 * - Email Sending domains onboarded for auth.<mainHost> for each
 *   registry mainHost (from address is
 *   no-reply@auth.<parent domain of the request host>; the auth
 *   subdomain keeps apex DMARC p=none monitoring untouched).
 * - Optional TURNSTILE_SECRET_KEY + TURNSTILE_SITE_KEY enable the
 *   captcha plugin on sign-up/sign-in/password-reset.
 * - Optional per-surface Google SSO, derived from the surface
 *   registry (src/lib/surface-registry.json): every live surface
 *   with a non-null authEnvPrefix has its OWN Google Cloud
 *   project (owner decision Dec 24, 2026) so the consent screen
 *   shows that surface's registry label instead of one shared
 *   project. Naming must match scope: each project, consent
 *   screen, and OAuth client is named for its surface only and
 *   serves only that surface's hosts — never add another
 *   surface's redirect URIs to it; if a project's scope ever
 *   expands beyond its named surface, rename it to match.
 *   Credentials are selected by request host
 *   (src/lib/study/google-credentials.ts) and never shared across
 *   surfaces. The env pair for a surface is
 *   [<authEnvPrefix>_ ]GOOGLE_CLIENT_ID +
 *   [<authEnvPrefix>_ ]GOOGLE_CLIENT_SECRET (empty prefix =
 *   the unprefixed pair); exactly that canonical pair is read —
 *   no duplicate aliases. Each project's OAuth client (Web
 *   application) must allow exactly its own surface's redirect
 *   URIs, https://<subdomain>.<mainHost>/api/auth/callback/google
 *   for each registry mainHost (baseURL is host-derived,
 *   basePath /api/auth). Surfaces with a null authEnvPrefix have
 *   no Google project and no provider. Dev-serving hosts
 *   (localhost, Workers previews) use the study pair. Until BOTH
 *   of a surface's values are set, that surface's provider and
 *   button stay off (email/password only), so deploys are safe
 *   before a surface's OAuth client exists; setting one
 *   surface's values never enables another. Client IDs are not
 *   secret: plain Worker vars, set in the dashboard or in
 *   wrangler.jsonc `vars` (keep_vars is on so dashboard vars
 *   survive deploys). Client secrets are dashboard-only Worker
 *   secrets, never committed.
 *   Account linking: a Google sign-in whose email Google reports
 *   verified links to the existing account with that email (and so
 *   claims the same study_users row via identity.ts). Google is
 *   deliberately NOT in trustedProviders: linking requires the
 *   verified-email signal, never email match alone.
 */

export interface SendEmailBinding {
  send(message: {
    to: string
    from: string
    subject: string
    text: string
    html?: string
  }): Promise<{ messageId?: string }>
}

export interface AuthEnv extends GoogleCredentialsEnv {
  DB?: D1Database
  EMAIL?: SendEmailBinding
  BETTER_AUTH_SECRET?: string
  TURNSTILE_SECRET_KEY?: string
  TURNSTILE_SITE_KEY?: string
}

export function getAuthEnv(): AuthEnv {
  // Trim credential values: a secret pasted into the dashboard with a
  // trailing newline/space would otherwise fail Google's token
  // exchange as invalid_client, surfaced only as ?error=invalid_code.
  const clean = (v: string | undefined) => v?.trim() || undefined
  // Per-surface Google pairs derive from the registry
  // authEnvPrefix (empty prefix = unprefixed GOOGLE_* pair; null =
  // no Google project). Only the canonical pair per surface is
  // read, from process.env and, when present, the Cloudflare env.
  const googleKeys = registry.surfaces.flatMap((surface) =>
    surface.status !== 'live' || surface.authEnvPrefix === null
      ? []
      : [
          `${surface.authEnvPrefix ? `${surface.authEnvPrefix}_` : ''}GOOGLE_CLIENT_ID`,
          `${surface.authEnvPrefix ? `${surface.authEnvPrefix}_` : ''}GOOGLE_CLIENT_SECRET`,
        ],
  )
  const fromProcess = {
    BETTER_AUTH_SECRET: process.env.BETTER_AUTH_SECRET,
    TURNSTILE_SECRET_KEY: process.env.TURNSTILE_SECRET_KEY,
    TURNSTILE_SITE_KEY: process.env.TURNSTILE_SITE_KEY,
    ...Object.fromEntries(
      googleKeys.map((key) => [key, clean(process.env[key])]),
    ),
  } as AuthEnv
  try {
    const { env } = getCloudflareContext()
    const cf = env as unknown as Record<string, unknown>
    const fromCf = Object.fromEntries(
      googleKeys.map((key) => [
        key,
        clean(cf[key] as string | undefined) ??
          (fromProcess as Record<string, unknown>)[key],
      ]),
    )
    return {
      ...fromProcess,
      ...fromCf,
      DB: cf.DB as AuthEnv['DB'],
      EMAIL: cf.EMAIL as AuthEnv['EMAIL'],
      BETTER_AUTH_SECRET:
        (cf.BETTER_AUTH_SECRET as string | undefined) ??
        fromProcess.BETTER_AUTH_SECRET,
      TURNSTILE_SECRET_KEY:
        (cf.TURNSTILE_SECRET_KEY as string | undefined) ??
        fromProcess.TURNSTILE_SECRET_KEY,
      TURNSTILE_SITE_KEY:
        (cf.TURNSTILE_SITE_KEY as string | undefined) ??
        fromProcess.TURNSTILE_SITE_KEY,
    }
  } catch {
    return fromProcess
  }
}

/** Live registry surfaces that serve auth (own Google project). */
const AUTH_SURFACES = registry.surfaces.filter(
  (surface) => surface.status === 'live' && surface.authEnvPrefix !== null,
)

function bareHost(host: string): string {
  return host.toLowerCase().split(':')[0]
}

function isDevHost(host: string): boolean {
  const h = bareHost(host)
  return h === 'localhost' || h === '127.0.0.1' || h.endsWith('.workers.dev')
}

/** The auth surface serving this host, or undefined. */
function authSurfaceForHost(host: string) {
  const h = bareHost(host)
  return AUTH_SURFACES.find((surface) =>
    registry.mainHosts.some((m) => h === `${surface.subdomain}.${m}`),
  )
}

function appNameForHost(host: string): string {
  // Registry label of the serving auth surface; dev/preview hosts
  // (and any non-auth host, which host guards keep from reaching
  // auth) keep the historical Study Hub name.
  return authSurfaceForHost(host)?.label ?? 'Study Hub'
}

function originForHost(host: string): string {
  const h = bareHost(host)
  if (authSurfaceForHost(host)) return `https://${h}`
  if (h === 'localhost' || h === '127.0.0.1') {
    return `http://${host.toLowerCase()}`
  }
  if (h.endsWith('.workers.dev')) {
    // Workers previews: canonical study origin (first main host)
    // for links in email.
    const study = AUTH_SURFACES.find((surface) => surface.id === 'study')
    return `https://${study?.subdomain ?? 'study'}.${registry.mainHosts[0]}`
  }
  // Unknown/not-live host: its own origin, never an apex or
  // surface fallthrough. It is not in trustedOrigins below, and
  // googleCredentialsForHost returns null there.
  return `https://${h}`
}

/**
 * Trusted origins derive from the registry: both main-host
 * origins of every live auth surface, plus the dev origin on
 * dev/preview hosts. Unknown/not-live hosts add nothing.
 */
function trustedOriginsForHost(host: string): string[] {
  const origins = AUTH_SURFACES.flatMap((surface) =>
    registry.mainHosts.map((m) => `https://${surface.subdomain}.${m}`),
  )
  if (isDevHost(host)) origins.push(originForHost(host))
  return [...new Set(origins)]
}

async function sendAuthEmail(
  env: AuthEnv,
  host: string,
  to: string,
  subject: string,
  actionLabel: string,
  url: string,
): Promise<void> {
  const parent =
    registry.mainHosts.find(
      (m) => bareHost(host) === m || bareHost(host).endsWith(`.${m}`),
    ) ?? registry.mainHosts[0]
  const from = `no-reply@auth.${parent}`
  if (!env.EMAIL) {
    if (process.env.NODE_ENV !== 'production') {
      // Local dev has no send_email binding; surface the link in the
      // server log so flows are testable. Never logged in production.
      console.info(`[auth email dev] ${subject} to ${to}: ${url}`)
      return
    }
    console.error('[auth email] EMAIL binding missing; cannot send', subject)
    throw new Error('email sending is not configured')
  }
  try {
    await env.EMAIL.send({
      to,
      from,
      subject,
      text: `${actionLabel}:\n\n${url}\n\nIf you did not request this, ignore this email.`,
      html: `<p><a href="${url}">${actionLabel}</a></p><p>If you did not request this, ignore this email.</p>`,
    })
  } catch (error) {
    // Log the provider error code (e.g. E_SENDER_DOMAIN_NOT_AVAILABLE
    // when the sending domain is not onboarded yet), never the link.
    const code =
      error && typeof error === 'object' && 'code' in error
        ? String((error as { code: unknown }).code)
        : 'unknown'
    console.error(`[auth email] send failed (${code})`, subject)
    throw new Error('email could not be sent; try again later')
  }
}

/**
 * Build a Better Auth instance for one request. Bindings only exist
 * inside the request context on Workers, so this is a factory, not a
 * module singleton. Returns null when auth cannot run (no DB, or no
 * secret in production) so callers fail closed with 503.
 */
export function createAuth(requestHeaders: Headers) {
  const env = getAuthEnv()
  if (!env.DB) return null
  const secret =
    env.BETTER_AUTH_SECRET ??
    (process.env.NODE_ENV !== 'production'
      ? 'dev-only-insecure-secret-change-me'
      : undefined)
  if (!secret) return null
  const host =
    requestHeaders.get('host') ??
    `study.${registry.mainHosts[0]}`
  const db = new Kysely<Record<string, never>>({
    dialect: new D1Dialect({ database: env.DB }),
  })
  // Per-surface Google credentials for this host (null = SSO off
  // on this surface until its own secrets exist; see header).
  const google = googleCredentialsForHost(host, env)
  return betterAuth({
    appName: appNameForHost(host),
    // Surface provider errors (e.g. Google invalid_client vs
    // invalid_grant) in Workers logs; the callback redirect only
    // carries ?error=invalid_code, which is undiagnosable alone.
    logger: {
      level: 'error',
      log: (level, message, ...args) => {
        console.error(`[better-auth:${level}]`, message, ...args)
      },
    },
    baseURL: originForHost(host),
    basePath: '/api/auth',
    secret,
    trustedOrigins: trustedOriginsForHost(host),
    database: { db, type: 'sqlite' },
    socialProviders: google
      ? {
          google: {
            clientId: google.clientId,
            clientSecret: google.clientSecret,
            prompt: 'select_account',
          },
        }
      : {},
    account: {
      accountLinking: {
        enabled: true,
        // No trustedProviders: implicit linking only when Google
        // reports the email verified (see header comment).
      },
    },
    emailAndPassword: {
      enabled: true,
      requireEmailVerification: true,
      minPasswordLength: 8,
      sendResetPassword: async ({ user, url }) => {
        await sendAuthEmail(
          env,
          host,
          user.email,
          `Reset your ${appNameForHost(host)} password`,
          'Reset your password',
          url,
        )
      },
    },
    emailVerification: {
      sendOnSignUp: true,
      autoSignInAfterVerification: true,
      sendVerificationEmail: async ({ user, url }) => {
        await sendAuthEmail(
          env,
          host,
          user.email,
          `Verify your ${appNameForHost(host)} email`,
          'Verify your email',
          url,
        )
      },
    },
    session: {
      expiresIn: 60 * 60 * 24 * 30,
      updateAge: 60 * 60 * 24,
    },
    rateLimit: {
      enabled: true,
      storage: 'database',
      window: 60,
      max: 100,
      customRules: {
        '/sign-in/email': { window: 60, max: 10 },
        '/sign-in/social': { window: 60, max: 20 },
        '/sign-up/email': { window: 3600, max: 10 },
        '/request-password-reset': { window: 3600, max: 5 },
        '/send-verification-email': { window: 3600, max: 5 },
      },
    },
    advanced: {
      cookiePrefix: 'study',
      useSecureCookies: originForHost(host).startsWith('https://'),
    },
    plugins: env.TURNSTILE_SECRET_KEY
      ? [
          captcha({
            provider: 'cloudflare-turnstile',
            secretKey: env.TURNSTILE_SECRET_KEY,
          }),
        ]
      : [],
  })
}

export type StudyAuth = NonNullable<ReturnType<typeof createAuth>>
