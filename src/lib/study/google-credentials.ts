import {
  isApologeticsHost,
  isBiologyHost,
  isArtHost,
  isCookingHost,
  isEarthAstronomyHost,
  isDevServingHost,
  isEconomicsHost,
  isEtchHost,
  isGeographyHost,
  isHistoryHost,
  isMathHost,
  isLiteratureHost,
  isFaithTechHost,
  isLifeHost,
  isPhysicsHost,
  isStudyHost,
} from './hosts'

/**
 * Per-surface Google OAuth credentials. Each surface (Study Hub,
 * Cooking, Etch, Apologetics, Geography, History, Math, Biology,
 * Literature, Art, Faith Tech, Earth & Astronomy, Physics) has its own Google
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
 * SSO is off there: cooking hosts use only COOKING_GOOGLE_*, etch
 * hosts only ETCH_GOOGLE_*, apologetics hosts only
 * APOLOGETICS_GOOGLE_*, geography hosts only
 * GEOGRAPHY_GOOGLE_*, history hosts only HISTORY_GOOGLE_*,
 * math hosts only MATH_GOOGLE_*, biology hosts only
 * BIOLOGY_GOOGLE_*, literature hosts only
 * LITERATURE_GOOGLE_*, art hosts only ART_GOOGLE_*, faithtech
 * hosts only FAITHTECH_GOOGLE_*, earth-astronomy hosts only
 * EARTH_ASTRONOMY_GOOGLE_*, physics hosts only PHYSICS_GOOGLE_*,
 * study hosts GOOGLE_*. Dev-serving hosts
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
  if (isGeographyHost(host)) {
    return pair(
      env.GEOGRAPHY_GOOGLE_CLIENT_ID,
      env.GEOGRAPHY_GOOGLE_CLIENT_SECRET,
    )
  }
  if (isHistoryHost(host)) {
    return pair(env.HISTORY_GOOGLE_CLIENT_ID, env.HISTORY_GOOGLE_CLIENT_SECRET)
  }
  if (isMathHost(host)) {
    return pair(env.MATH_GOOGLE_CLIENT_ID, env.MATH_GOOGLE_CLIENT_SECRET)
  }
  if (isBiologyHost(host)) {
    return pair(env.BIOLOGY_GOOGLE_CLIENT_ID, env.BIOLOGY_GOOGLE_CLIENT_SECRET)
  }
  if (isLiteratureHost(host)) {
    return pair(
      env.LITERATURE_GOOGLE_CLIENT_ID,
      env.LITERATURE_GOOGLE_CLIENT_SECRET,
    )
  }
  if (isArtHost(host)) {
    return pair(env.ART_GOOGLE_CLIENT_ID, env.ART_GOOGLE_CLIENT_SECRET)
  }
  if (isFaithTechHost(host)) {
    return pair(env.FAITHTECH_GOOGLE_CLIENT_ID, env.FAITHTECH_GOOGLE_CLIENT_SECRET)
  }
  if (isEarthAstronomyHost(host)) {
    return pair(
      env.EARTH_ASTRONOMY_GOOGLE_CLIENT_ID,
      env.EARTH_ASTRONOMY_GOOGLE_CLIENT_SECRET,
    )
  }
  if (isPhysicsHost(host)) {
    return pair(env.PHYSICS_GOOGLE_CLIENT_ID, env.PHYSICS_GOOGLE_CLIENT_SECRET)
  }
  if (isEconomicsHost(host)) {
    return pair(env.ECON_GOOGLE_CLIENT_ID, env.ECON_GOOGLE_CLIENT_SECRET)
  }
  if (isLifeHost(host)) {
    return pair(env.LIFE_GOOGLE_CLIENT_ID, env.LIFE_GOOGLE_CLIENT_SECRET)
  }
  if (isStudyHost(host) || isDevServingHost(host)) {
    return pair(env.GOOGLE_CLIENT_ID, env.GOOGLE_CLIENT_SECRET)
  }
  return null
}
