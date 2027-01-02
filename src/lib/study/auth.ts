import { getCloudflareContext } from '@opennextjs/cloudflare'
import { betterAuth } from 'better-auth'
import { captcha } from 'better-auth/plugins'
import { Kysely } from 'kysely'
import { D1Dialect } from 'kysely-d1'
import {
  googleCredentialsForHost,
  type GoogleCredentialsEnv,
} from './google-credentials'
import { parentSiteForHost, surfaceForHost } from './hosts'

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
 * - Optional per-surface Google SSO. Each surface has its OWN
 *   Google Cloud project (owner decision Dec 24, 2026) so the
 *   consent screen shows that surface's name — Study Hub, Cooking,
 *   Etch, Apologetics — instead of one shared project. Naming must match scope:
 *   each project, consent screen, and OAuth client is named for
 *   its surface only and serves only that surface's hosts (the
 *   Cooking project is cooking hosts only — never add another
 *   surface's redirect URIs to it); if a project's scope ever
 *   expands beyond its named surface, rename it to match.
 *   Credentials are selected
 *   by request host (src/lib/study/google-credentials.ts) and never
 *   shared across surfaces:
 *     study hosts   GOOGLE_CLIENT_ID + GOOGLE_CLIENT_SECRET
 *     cooking hosts COOKING_GOOGLE_CLIENT_ID + COOKING_GOOGLE_CLIENT_SECRET
 *     etch hosts    ETCH_GOOGLE_CLIENT_ID + ETCH_GOOGLE_CLIENT_SECRET
 *     apologetics   APOLOGETICS_GOOGLE_CLIENT_ID +
 *                   APOLOGETICS_GOOGLE_CLIENT_SECRET
 *     biology       BIOLOGY_GOOGLE_CLIENT_ID +
 *                   BIOLOGY_GOOGLE_CLIENT_SECRET (own project;
 *                   redirect URIs biology.paulpan.net and
 *                   biology.panpaul.com /api/auth/callback/google;
 *     art           ART_GOOGLE_CLIENT_ID + ART_GOOGLE_CLIENT_SECRET
 *                   (own Art project; redirect URIs
 *                   https://art.paulpan.net/api/auth/callback/google
 *                   and https://art.panpaul.com/api/auth/callback/google;
 *                   inert until that console setup exists)
 *     faithtech     FAITHTECH_GOOGLE_CLIENT_ID +
 *                   FAITHTECH_GOOGLE_CLIENT_SECRET (own project;
 *                   redirect URIs on both faithtech hosts under /api/auth/callback/google;
 *                   inert until console setup)
 *     earth-astronomy EARTH_ASTRONOMY_GOOGLE_CLIENT_ID +
 *                   EARTH_ASTRONOMY_GOOGLE_CLIENT_SECRET
 *     physics       PHYSICS_GOOGLE_CLIENT_ID +
 *                   PHYSICS_GOOGLE_CLIENT_SECRET (own project;
 *                   redirect URIs https://physics.paulpan.net/api/auth/callback/google
 *                   and https://physics.panpaul.com/api/auth/callback/google,
 *                   never another surface's client; inert until
 *                   that console setup exists)
 *     economics     ECON_GOOGLE_CLIENT_ID + ECON_GOOGLE_CLIENT_SECRET
 *                   (own Google Cloud project named for Economics &
 *                   Finance; redirect URIs
 *                   https://economics.paulpan.net/api/auth/callback/google
 *                   and https://economics.panpaul.com/api/auth/callback/google;
 *                   inert until the owner creates the project and
 *                   sets both values — email/password meanwhile)
 *     life          LIFE_GOOGLE_CLIENT_ID + LIFE_GOOGLE_CLIENT_SECRET
 *                   (own project; redirect URIs
 *                   https://life.paulpan.net/api/auth/callback/google
 *                   and https://life.panpaul.com/api/auth/callback/google;
 *                   inert until console setup)
 *   (dev-serving hosts — localhost, Workers previews — use the
 *   study GOOGLE_* pair, as before.) Until BOTH of a surface's
 *   secrets are set, that surface's provider and button stay off
 *   (email/password only), so deploys are safe before a surface's
 *   OAuth client exists; setting one surface's secrets never
 *   enables another. Client IDs are not secret: plain Worker vars,
 *   set in the dashboard or in wrangler.jsonc `vars` (keep_vars is
 *   on so dashboard vars survive deploys). Client secrets are
 *   dashboard-only Worker secrets, never committed.
 *   Each project's OAuth client (Web application)
 *   must allow exactly its own surface's redirect URIs (baseURL is
 *   host-derived, basePath /api/auth):
 *     Study Hub project:
 *       https://study.paulpan.net/api/auth/callback/google
 *       https://study.panpaul.com/api/auth/callback/google
 *     Cooking project:
 *       https://cooking.paulpan.net/api/auth/callback/google
 *       https://cooking.panpaul.com/api/auth/callback/google
 *     Etch project:
 *       https://etch.paulpan.net/api/auth/callback/google
 *       https://etch.panpaul.com/api/auth/callback/google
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
 *   Apologetics hosts likewise get NO Google provider until
 *   https://apologetics.paulpan.net/api/auth/callback/google and
 *   https://apologetics.panpaul.com/api/auth/callback/google are
 *   registered (Phase 0, Dec 24, 2026). Owner decision (Dec 24,
 *   2026): separate Google Cloud project per surface, so each
 *   consent screen shows its own name — apologetics uses its own
 *   client via APOLOGETICS_GOOGLE_CLIENT_ID/SECRET below, never
 *   the Study Hub client, and its redirect URIs are never added
 *   to the Study client. Inert until that console setup exists;
 *   email/password works meanwhile.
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
  const fromProcess: AuthEnv = {
    BETTER_AUTH_SECRET: process.env.BETTER_AUTH_SECRET,
    TURNSTILE_SECRET_KEY: process.env.TURNSTILE_SECRET_KEY,
    TURNSTILE_SITE_KEY: process.env.TURNSTILE_SITE_KEY,
    GOOGLE_CLIENT_ID: clean(process.env.GOOGLE_CLIENT_ID),
    GOOGLE_CLIENT_SECRET: clean(process.env.GOOGLE_CLIENT_SECRET),
    COOKING_GOOGLE_CLIENT_ID: clean(process.env.COOKING_GOOGLE_CLIENT_ID),
    COOKING_GOOGLE_CLIENT_SECRET: clean(
      process.env.COOKING_GOOGLE_CLIENT_SECRET,
    ),
    ETCH_GOOGLE_CLIENT_ID: clean(process.env.ETCH_GOOGLE_CLIENT_ID),
    ETCH_GOOGLE_CLIENT_SECRET: clean(process.env.ETCH_GOOGLE_CLIENT_SECRET),
    APOLOGETICS_GOOGLE_CLIENT_ID: clean(
      process.env.APOLOGETICS_GOOGLE_CLIENT_ID,
    ),
    APOLOGETICS_GOOGLE_CLIENT_SECRET: clean(
      process.env.APOLOGETICS_GOOGLE_CLIENT_SECRET,
    ),
    GEOGRAPHY_GOOGLE_CLIENT_ID: clean(process.env.GEOGRAPHY_GOOGLE_CLIENT_ID),
    GEOGRAPHY_GOOGLE_CLIENT_SECRET: clean(
      process.env.GEOGRAPHY_GOOGLE_CLIENT_SECRET,
    ),
    HISTORY_GOOGLE_CLIENT_ID: clean(process.env.HISTORY_GOOGLE_CLIENT_ID),
    HISTORY_GOOGLE_CLIENT_SECRET: clean(
      process.env.HISTORY_GOOGLE_CLIENT_SECRET,
    ),
    MATH_GOOGLE_CLIENT_ID: clean(process.env.MATH_GOOGLE_CLIENT_ID),
    MATH_GOOGLE_CLIENT_SECRET: clean(process.env.MATH_GOOGLE_CLIENT_SECRET),
    BIOLOGY_GOOGLE_CLIENT_ID: clean(process.env.BIOLOGY_GOOGLE_CLIENT_ID),
    BIOLOGY_GOOGLE_CLIENT_SECRET: clean(
      process.env.BIOLOGY_GOOGLE_CLIENT_SECRET,
    ),
    LITERATURE_GOOGLE_CLIENT_ID: clean(process.env.LITERATURE_GOOGLE_CLIENT_ID),
    LITERATURE_GOOGLE_CLIENT_SECRET: clean(
      process.env.LITERATURE_GOOGLE_CLIENT_SECRET,
    ),
    ART_GOOGLE_CLIENT_ID: clean(process.env.ART_GOOGLE_CLIENT_ID),
    ART_GOOGLE_CLIENT_SECRET: clean(process.env.ART_GOOGLE_CLIENT_SECRET),
    FAITHTECH_GOOGLE_CLIENT_ID: clean(process.env.FAITHTECH_GOOGLE_CLIENT_ID),
    FAITHTECH_GOOGLE_CLIENT_SECRET: clean(
      process.env.FAITHTECH_GOOGLE_CLIENT_SECRET,
    ),
    EARTH_ASTRONOMY_GOOGLE_CLIENT_ID: clean(
      process.env.EARTH_ASTRONOMY_GOOGLE_CLIENT_ID,
    ),
    EARTH_ASTRONOMY_GOOGLE_CLIENT_SECRET: clean(
      process.env.EARTH_ASTRONOMY_GOOGLE_CLIENT_SECRET,
    ),
    PHYSICS_GOOGLE_CLIENT_ID: clean(process.env.PHYSICS_GOOGLE_CLIENT_ID),
    PHYSICS_GOOGLE_CLIENT_SECRET: clean(
      process.env.PHYSICS_GOOGLE_CLIENT_SECRET,
    ),
    ECON_GOOGLE_CLIENT_ID: clean(process.env.ECON_GOOGLE_CLIENT_ID),
    ECON_GOOGLE_CLIENT_SECRET: clean(process.env.ECON_GOOGLE_CLIENT_SECRET),
    LIFE_GOOGLE_CLIENT_ID: clean(process.env.LIFE_GOOGLE_CLIENT_ID),
    LIFE_GOOGLE_CLIENT_SECRET: clean(process.env.LIFE_GOOGLE_CLIENT_SECRET),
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
      COOKING_GOOGLE_CLIENT_ID:
        clean(cf.COOKING_GOOGLE_CLIENT_ID) ??
        fromProcess.COOKING_GOOGLE_CLIENT_ID,
      COOKING_GOOGLE_CLIENT_SECRET:
        clean(cf.COOKING_GOOGLE_CLIENT_SECRET) ??
        fromProcess.COOKING_GOOGLE_CLIENT_SECRET,
      ETCH_GOOGLE_CLIENT_ID:
        clean(cf.ETCH_GOOGLE_CLIENT_ID) ?? fromProcess.ETCH_GOOGLE_CLIENT_ID,
      ETCH_GOOGLE_CLIENT_SECRET:
        clean(cf.ETCH_GOOGLE_CLIENT_SECRET) ??
        fromProcess.ETCH_GOOGLE_CLIENT_SECRET,
      APOLOGETICS_GOOGLE_CLIENT_ID:
        clean(cf.APOLOGETICS_GOOGLE_CLIENT_ID) ??
        fromProcess.APOLOGETICS_GOOGLE_CLIENT_ID,
      APOLOGETICS_GOOGLE_CLIENT_SECRET:
        clean(cf.APOLOGETICS_GOOGLE_CLIENT_SECRET) ??
        fromProcess.APOLOGETICS_GOOGLE_CLIENT_SECRET,
      GEOGRAPHY_GOOGLE_CLIENT_ID:
        clean(cf.GEOGRAPHY_GOOGLE_CLIENT_ID) ??
        fromProcess.GEOGRAPHY_GOOGLE_CLIENT_ID,
      GEOGRAPHY_GOOGLE_CLIENT_SECRET:
        clean(cf.GEOGRAPHY_GOOGLE_CLIENT_SECRET) ??
        fromProcess.GEOGRAPHY_GOOGLE_CLIENT_SECRET,
      HISTORY_GOOGLE_CLIENT_ID:
        clean(cf.HISTORY_GOOGLE_CLIENT_ID) ??
        fromProcess.HISTORY_GOOGLE_CLIENT_ID,
      HISTORY_GOOGLE_CLIENT_SECRET:
        clean(cf.HISTORY_GOOGLE_CLIENT_SECRET) ??
        fromProcess.HISTORY_GOOGLE_CLIENT_SECRET,
      MATH_GOOGLE_CLIENT_ID:
        clean(cf.MATH_GOOGLE_CLIENT_ID) ?? fromProcess.MATH_GOOGLE_CLIENT_ID,
      MATH_GOOGLE_CLIENT_SECRET:
        clean(cf.MATH_GOOGLE_CLIENT_SECRET) ??
        fromProcess.MATH_GOOGLE_CLIENT_SECRET,
      BIOLOGY_GOOGLE_CLIENT_ID:
        clean(cf.BIOLOGY_GOOGLE_CLIENT_ID) ??
        fromProcess.BIOLOGY_GOOGLE_CLIENT_ID,
      BIOLOGY_GOOGLE_CLIENT_SECRET:
        clean(cf.BIOLOGY_GOOGLE_CLIENT_SECRET) ??
        fromProcess.BIOLOGY_GOOGLE_CLIENT_SECRET,
      LITERATURE_GOOGLE_CLIENT_ID:
        clean(cf.LITERATURE_GOOGLE_CLIENT_ID) ??
        fromProcess.LITERATURE_GOOGLE_CLIENT_ID,
      LITERATURE_GOOGLE_CLIENT_SECRET:
        clean(cf.LITERATURE_GOOGLE_CLIENT_SECRET) ??
        fromProcess.LITERATURE_GOOGLE_CLIENT_SECRET,
      ART_GOOGLE_CLIENT_ID:
        clean(cf.ART_GOOGLE_CLIENT_ID) ?? fromProcess.ART_GOOGLE_CLIENT_ID,
      ART_GOOGLE_CLIENT_SECRET:
        clean(cf.ART_GOOGLE_CLIENT_SECRET) ??
        fromProcess.ART_GOOGLE_CLIENT_SECRET,
      FAITHTECH_GOOGLE_CLIENT_ID:
        clean(cf.FAITHTECH_GOOGLE_CLIENT_ID) ??
        fromProcess.FAITHTECH_GOOGLE_CLIENT_ID,
      FAITHTECH_GOOGLE_CLIENT_SECRET:
        clean(cf.FAITHTECH_GOOGLE_CLIENT_SECRET) ??
        fromProcess.FAITHTECH_GOOGLE_CLIENT_SECRET,
      EARTH_ASTRONOMY_GOOGLE_CLIENT_ID:
        clean(cf.EARTH_ASTRONOMY_GOOGLE_CLIENT_ID) ??
        fromProcess.EARTH_ASTRONOMY_GOOGLE_CLIENT_ID,
      EARTH_ASTRONOMY_GOOGLE_CLIENT_SECRET:
        clean(cf.EARTH_ASTRONOMY_GOOGLE_CLIENT_SECRET) ??
        fromProcess.EARTH_ASTRONOMY_GOOGLE_CLIENT_SECRET,
      PHYSICS_GOOGLE_CLIENT_ID:
        clean(cf.PHYSICS_GOOGLE_CLIENT_ID) ??
        fromProcess.PHYSICS_GOOGLE_CLIENT_ID,
      PHYSICS_GOOGLE_CLIENT_SECRET:
        clean(cf.PHYSICS_GOOGLE_CLIENT_SECRET) ??
        fromProcess.PHYSICS_GOOGLE_CLIENT_SECRET,
      ECON_GOOGLE_CLIENT_ID:
        clean(cf.ECON_GOOGLE_CLIENT_ID) ?? fromProcess.ECON_GOOGLE_CLIENT_ID,
      ECON_GOOGLE_CLIENT_SECRET:
        clean(cf.ECON_GOOGLE_CLIENT_SECRET) ??
        fromProcess.ECON_GOOGLE_CLIENT_SECRET,
      LIFE_GOOGLE_CLIENT_ID:
        clean(cf.LIFE_GOOGLE_CLIENT_ID) ?? fromProcess.LIFE_GOOGLE_CLIENT_ID,
      LIFE_GOOGLE_CLIENT_SECRET:
        clean(cf.LIFE_GOOGLE_CLIENT_SECRET) ??
        fromProcess.LIFE_GOOGLE_CLIENT_SECRET,
    }
  } catch {
    return fromProcess
  }
}

function appNameForHost(host: string): string {
  const surface = surfaceForHost(host)
  return surface === 'cooking'
    ? 'Cooking'
    : surface === 'etch'
      ? 'Etch'
      : surface === 'apologetics'
        ? 'Apologetics'
        : surface === 'geography'
          ? 'Geography'
        : surface === 'history'
          ? 'History'
        : surface === 'math'
          ? 'Math'
        : surface === 'biology'
          ? 'Biology'
        : surface === 'literature'
          ? 'Literature'
        : surface === 'art'
          ? 'Art'
          : surface === 'faithtech'
            ? 'Faith Tech'
            : surface === 'earth-astronomy'
              ? 'Earth & Astronomy'
            : surface === 'physics'
              ? 'Physics'
            : surface === 'economics'
              ? 'Economics & Finance'
            : surface === 'life'
              ? 'Practical Life'
              : 'Study Hub'
}

function originForHost(host: string): string {
  const h = host.toLowerCase().split(':')[0]
  if (
    h === 'study.paulpan.net' ||
    h === 'study.panpaul.com' ||
    h === 'cooking.paulpan.net' ||
    h === 'cooking.panpaul.com' ||
    h === 'etch.paulpan.net' ||
    h === 'etch.panpaul.com' ||
    h === 'apologetics.paulpan.net' ||
    h === 'apologetics.panpaul.com' ||
    h === 'geography.paulpan.net' ||
    h === 'geography.panpaul.com' ||
    h === 'history.paulpan.net' ||
    h === 'history.panpaul.com' ||
    h === 'math.paulpan.net' ||
    h === 'math.panpaul.com' ||
    h === 'biology.paulpan.net' ||
    h === 'biology.panpaul.com' ||
    h === 'literature.paulpan.net' ||
    h === 'literature.panpaul.com' ||
    h === 'art.paulpan.net' ||
    h === 'art.panpaul.com' ||
    h === 'faithtech.paulpan.net' ||
    h === 'faithtech.panpaul.com' ||
    h === 'earth-astronomy.paulpan.net' ||
    h === 'earth-astronomy.panpaul.com' ||
    h === 'physics.paulpan.net' ||
    h === 'physics.panpaul.com' ||
    h === 'economics.paulpan.net' ||
    h === 'economics.panpaul.com' ||
    h === 'life.paulpan.net' ||
    h === 'life.panpaul.com'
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
    trustedOrigins: [
      'https://study.paulpan.net',
      'https://study.panpaul.com',
      'https://cooking.paulpan.net',
      'https://cooking.panpaul.com',
      'https://etch.paulpan.net',
      'https://etch.panpaul.com',
      'https://apologetics.paulpan.net',
      'https://apologetics.panpaul.com',
      'https://geography.paulpan.net',
      'https://geography.panpaul.com',
      'https://history.paulpan.net',
      'https://history.panpaul.com',
      'https://math.paulpan.net',
      'https://math.panpaul.com',
      'https://biology.paulpan.net',
      'https://biology.panpaul.com',
      'https://literature.paulpan.net',
      'https://literature.panpaul.com',
      'https://art.paulpan.net',
      'https://art.panpaul.com',
      'https://faithtech.paulpan.net',
      'https://faithtech.panpaul.com',
      'https://earth-astronomy.paulpan.net',
      'https://earth-astronomy.panpaul.com',
      'https://physics.paulpan.net',
      'https://physics.panpaul.com',
      'https://economics.paulpan.net',
      'https://economics.panpaul.com',
      'https://life.paulpan.net',
      'https://life.panpaul.com',
      originForHost(host),
    ],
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
