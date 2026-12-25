import { getCloudflareContext } from '@opennextjs/cloudflare'
import { betterAuth } from 'better-auth'
import { captcha } from 'better-auth/plugins'
import { Kysely } from 'kysely'
import { D1Dialect } from 'kysely-d1'
import { isCookingHost, isEtchHost, parentSiteForHost, surfaceForHost } from './hosts'

/**
 * Better Auth, self-hosted on the same D1 database as study progress
 * (migration 0010). Email/password (verification required) plus
 * optional Google SSO; verification/reset mail via the Cloudflare
 * Email Service
 * `send_email` binding (EMAIL). No direct D1 adapter exists in Better
 * Auth — Kysely with the D1 dialect is the documented SQLite path.
 *
 * Auth gates only persistence (progress sync, drafts, history on
 * study hosts; recipe writes on cooking hosts, owner-only — see
 * src/lib/cooking/recipes-server.ts). Content, lectures, library
 * media, and recipes are public on their hosts. The same account
 * works on both apps; sessions are host-scoped cookies, so signing
 * in on study does not sign you in on cooking.
 *
 * Required production config (dashboard, see docs/study.md):
 * - BETTER_AUTH_SECRET Worker secret (long random string).
 * - Email Sending domains onboarded for auth.paulpan.net and
 *   auth.panpaul.com (from address is
 *   no-reply@auth.<parent domain of the request host>, so
 *   cooking.panpaul.com mail comes from no-reply@auth.panpaul.com;
 *   auth subdomain keeps apex DMARC p=none monitoring untouched).
 * - Optional TURNSTILE_SECRET_KEY + TURNSTILE_SITE_KEY enable the
 *   captcha plugin on sign-up/sign-in/password-reset.
 * - Optional GOOGLE_CLIENT_ID + GOOGLE_CLIENT_SECRET (both) enable
 *   Google SSO; until both are set the provider and its button stay
 *   off, so deploys are safe before secrets exist. The Google OAuth
 *   client must allow exactly these redirect URIs (baseURL is
 *   host-derived, basePath /api/auth):
 *     https://study.paulpan.net/api/auth/callback/google
 *     https://study.panpaul.com/api/auth/callback/google
 *   Cooking and Etch hosts deliberately get NO Google provider
 *   (and no button): their redirect URIs are not registered, so
 *   Google would reject the flow. Email/password only there until
 *   https://cooking.paulpan.net/api/auth/callback/google,
 *   https://cooking.panpaul.com/api/auth/callback/google,
 *   https://etch.paulpan.net/api/auth/callback/google, and
 *   https://etch.panpaul.com/api/auth/callback/google are added
 *   in Google Cloud Console and the host gate below is removed.
 *   Study Google SSO is unaffected.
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

export interface AuthEnv {
  DB?: D1Database
  EMAIL?: SendEmailBinding
  BETTER_AUTH_SECRET?: string
  TURNSTILE_SECRET_KEY?: string
  TURNSTILE_SITE_KEY?: string
  GOOGLE_CLIENT_ID?: string
  GOOGLE_CLIENT_SECRET?: string
}

/** Google SSO is on only when both OAuth credentials are present. */
export function googleSsoEnabled(env: AuthEnv = getAuthEnv()): boolean {
  return Boolean(env.GOOGLE_CLIENT_ID && env.GOOGLE_CLIENT_SECRET)
}

export function getAuthEnv(): AuthEnv {
  // Trim credential values: a secret pasted into the dashboard with a
  // trailing newline/space would otherwise fail Google's token
  // exchange as invalid_client, surfaced only as ?error=invalid_code.
  const clean = (v: string | undefined) => v?.trim() || undefined
  const fromProcess: AuthEnv = {
    BETTER_AUTH_SECRET: process.env.BETTER_AUTH_SECRET,
    TURNSTILE_SECRET_KEY: process.env.TURNSTILE_SECRET_KEY,
    TURNSTILE_SITE_KEY: process.env.TURNSTILE_SITE_KEY,
    GOOGLE_CLIENT_ID: clean(process.env.GOOGLE_CLIENT_ID),
    GOOGLE_CLIENT_SECRET: clean(process.env.GOOGLE_CLIENT_SECRET),
  }
  try {
    const { env } = getCloudflareContext()
    const cf = env as unknown as AuthEnv
    return {
      DB: cf.DB,
      EMAIL: cf.EMAIL,
      BETTER_AUTH_SECRET: cf.BETTER_AUTH_SECRET ?? fromProcess.BETTER_AUTH_SECRET,
      TURNSTILE_SECRET_KEY:
        cf.TURNSTILE_SECRET_KEY ?? fromProcess.TURNSTILE_SECRET_KEY,
      TURNSTILE_SITE_KEY: cf.TURNSTILE_SITE_KEY ?? fromProcess.TURNSTILE_SITE_KEY,
      GOOGLE_CLIENT_ID: clean(cf.GOOGLE_CLIENT_ID) ?? fromProcess.GOOGLE_CLIENT_ID,
      GOOGLE_CLIENT_SECRET:
        clean(cf.GOOGLE_CLIENT_SECRET) ?? fromProcess.GOOGLE_CLIENT_SECRET,
    }
  } catch {
    return fromProcess
  }
}

function appNameForHost(host: string): string {
  const surface = surfaceForHost(host)
  return surface === 'cooking' ? 'Cooking' : surface === 'etch' ? 'Etch' : 'Study Hub'
}

function originForHost(host: string): string {
  const h = host.toLowerCase().split(':')[0]
  if (
    h === 'study.paulpan.net' ||
    h === 'study.panpaul.com' ||
    h === 'cooking.paulpan.net' ||
    h === 'cooking.panpaul.com' ||
    h === 'etch.paulpan.net' ||
    h === 'etch.panpaul.com'
  ) {
    return `https://${h}`
  }
  if (h === 'localhost' || h === '127.0.0.1') {
    return `http://${host.toLowerCase()}`
  }
  // Workers previews and anything else: canonical study origin for
  // links in email; trustedOrigins below still covers both domains.
  return 'https://study.paulpan.net'
}

async function sendAuthEmail(
  env: AuthEnv,
  host: string,
  to: string,
  subject: string,
  actionLabel: string,
  url: string,
): Promise<void> {
  const from = `no-reply@auth.${parentSiteForHost(host).label}`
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
  const host = requestHeaders.get('host') ?? 'study.paulpan.net'
  const db = new Kysely<Record<string, never>>({
    dialect: new D1Dialect({ database: env.DB }),
  })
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
    trustedOrigins: [
      'https://study.paulpan.net',
      'https://study.panpaul.com',
      'https://cooking.paulpan.net',
      'https://cooking.panpaul.com',
      'https://etch.paulpan.net',
      'https://etch.panpaul.com',
      originForHost(host),
    ],
    database: { db, type: 'sqlite' },
    // No Google provider on cooking/etch hosts: redirect URIs are
    // only registered for study hosts (see header comment).
    socialProviders:
      googleSsoEnabled(env) && !isCookingHost(host) && !isEtchHost(host)
      ? {
          google: {
            clientId: env.GOOGLE_CLIENT_ID as string,
            clientSecret: env.GOOGLE_CLIENT_SECRET as string,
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
