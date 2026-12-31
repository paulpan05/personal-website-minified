import {
  isApologeticsHost,
  isCookingHost,
  isEarthAstronomyHost,
  isDevServingHost,
  isEtchHost,
  isStudyHost,
} from './hosts'

/**
 * Per-surface Google OAuth credentials. Each surface (Study Hub,
 * Cooking, Etch, Apologetics, Earth & Astronomy) has its own Google
 * Cloud project so the consent
 * screen shows that surface's name; credentials are never shared
 * across surfaces. A surface's Google SSO stays inert (no provider,
 * no button) until BOTH of its secrets are set, so deploys are safe
 * before a surface's OAuth client exists. See the header comment in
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
  /** Earth & Astronomy project. */
  EARTH_ASTRONOMY_GOOGLE_CLIENT_ID?: string
  EARTH_ASTRONOMY_GOOGLE_CLIENT_SECRET?: string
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
 * SSO is off there: cooking hosts use only COOKING_GOOGLE_*, etch
 * hosts only ETCH_GOOGLE_*, apologetics hosts only
 * APOLOGETICS_GOOGLE_*, earth-astronomy hosts only
 * EARTH_ASTRONOMY_GOOGLE_*, study hosts GOOGLE_*. Dev-serving hosts
 * (localhost, Workers previews) keep the historical GOOGLE_*
 * behavior. Anything else (main hosts, unknown hosts) gets none.
 */
export function googleCredentialsForHost(
  host: string,
  env: GoogleCredentialsEnv,
): GoogleCredentials | null {
  if (isCookingHost(host)) {
    return pair(env.COOKING_GOOGLE_CLIENT_ID, env.COOKING_GOOGLE_CLIENT_SECRET)
  }
  if (isEtchHost(host)) {
    return pair(env.ETCH_GOOGLE_CLIENT_ID, env.ETCH_GOOGLE_CLIENT_SECRET)
  }
  if (isApologeticsHost(host)) {
    return pair(
      env.APOLOGETICS_GOOGLE_CLIENT_ID,
      env.APOLOGETICS_GOOGLE_CLIENT_SECRET,
    )
  }
  if (isEarthAstronomyHost(host)) {
    return pair(
      env.EARTH_ASTRONOMY_GOOGLE_CLIENT_ID,
      env.EARTH_ASTRONOMY_GOOGLE_CLIENT_SECRET,
    )
  }
  if (isStudyHost(host) || isDevServingHost(host)) {
    return pair(env.GOOGLE_CLIENT_ID, env.GOOGLE_CLIENT_SECRET)
  }
  return null
}
