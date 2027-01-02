import { isDevServingHost, SURFACE_REGISTRY } from './hosts'

/**
 * Per-surface Google OAuth credentials, derived from the single
 * surface registry (src/lib/surface-registry.json): every live
 * surface with a non-null authEnvPrefix has its own Google Cloud
 * project so the consent screen shows that surface's name;
 * credentials are never shared across surfaces. The env pair is
 * [<authEnvPrefix>_ ]GOOGLE_CLIENT_ID/SECRET (empty prefix =
 * Study's bare GOOGLE_* pair; null = no Google sign-in). A
 * surface's Google SSO stays inert (no provider, no button)
 * until BOTH of its values are set, so deploys are safe before a
 * surface's OAuth client exists. See the header comment in
 * auth.ts for the redirect URIs each project must register.
 */
export interface GoogleCredentialsEnv {
  /** Study Hub project. */
  GOOGLE_CLIENT_ID?: string
  GOOGLE_CLIENT_SECRET?: string
  /** Cooking project. */
  COOKING_GOOGLE_CLIENT_ID?: string
  COOKING_GOOGLE_CLIENT_SECRET?: string
  /** Etch project. */
  ETCH_GOOGLE_CLIENT_ID?: string
  ETCH_GOOGLE_CLIENT_SECRET?: string
  /** Apologetics project. */
  APOLOGETICS_GOOGLE_CLIENT_ID?: string
  APOLOGETICS_GOOGLE_CLIENT_SECRET?: string
  /** Geography project (own project; inert until both set). */
  GEOGRAPHY_GOOGLE_CLIENT_ID?: string
  GEOGRAPHY_GOOGLE_CLIENT_SECRET?: string
  /** History project (inert until both are set). */
  HISTORY_GOOGLE_CLIENT_ID?: string
  HISTORY_GOOGLE_CLIENT_SECRET?: string
  /** Math project. */
  MATH_GOOGLE_CLIENT_ID?: string
  MATH_GOOGLE_CLIENT_SECRET?: string
  /** Biology project. */
  BIOLOGY_GOOGLE_CLIENT_ID?: string
  BIOLOGY_GOOGLE_CLIENT_SECRET?: string
  /** Literature project (own Google Cloud project, inert until set). */
  LITERATURE_GOOGLE_CLIENT_ID?: string
  LITERATURE_GOOGLE_CLIENT_SECRET?: string
  /** Art project. */
  ART_GOOGLE_CLIENT_ID?: string
  ART_GOOGLE_CLIENT_SECRET?: string
  /** Faith Tech project (own Google Cloud project, inert until set). */
  FAITHTECH_GOOGLE_CLIENT_ID?: string
  FAITHTECH_GOOGLE_CLIENT_SECRET?: string
  /** Earth & Astronomy project. */
  EARTH_ASTRONOMY_GOOGLE_CLIENT_ID?: string
  EARTH_ASTRONOMY_GOOGLE_CLIENT_SECRET?: string
  /** Physics project. */
  PHYSICS_GOOGLE_CLIENT_ID?: string
  PHYSICS_GOOGLE_CLIENT_SECRET?: string
  /** Economics & Finance project (separate Google Cloud project;
   * inert until both are set by the owner). */
  ECON_GOOGLE_CLIENT_ID?: string
  ECON_GOOGLE_CLIENT_SECRET?: string
  /** Practical Life project (own Google Cloud project, inert until set). */
  LIFE_GOOGLE_CLIENT_ID?: string
  LIFE_GOOGLE_CLIENT_SECRET?: string
}

export interface GoogleCredentials {
  clientId: string
  clientSecret: string
}

function pair(
  clientId: string | undefined,
  clientSecret: string | undefined,
): GoogleCredentials | null {
  return clientId && clientSecret ? { clientId, clientSecret } : null
}

/**
 * The Google credentials for a request host, or null when Google
 * SSO is off there: a live registry surface's hosts use only that
 * surface's [<authEnvPrefix>_ ]GOOGLE_* pair. Dev-serving hosts
 * (localhost, Workers previews) keep the historical bare
 * GOOGLE_* behavior. Anything else (apex, owner-only, not-live,
 * and unregistered hosts) gets none.
 */
export function googleCredentialsForHost(
  host: string,
  env: GoogleCredentialsEnv,
): GoogleCredentials | null {
  const h = host.toLowerCase().split(':')[0]
  const surface = SURFACE_REGISTRY.surfaces.find(
    (s) =>
      s.status === 'live' &&
      s.authEnvPrefix !== null &&
      s.subdomain !== null &&
      SURFACE_REGISTRY.mainHosts.some((m) => h === `${s.subdomain}.${m}`),
  )
  const prefix = surface
    ? surface.authEnvPrefix
      ? `${surface.authEnvPrefix}_`
      : ''
    : isDevServingHost(h)
      ? ''
      : null
  if (prefix === null) return null
  const record = env as Record<string, string | undefined>
  return pair(
    record[`${prefix}GOOGLE_CLIENT_ID`],
    record[`${prefix}GOOGLE_CLIENT_SECRET`],
  )
}
