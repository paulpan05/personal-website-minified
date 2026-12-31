/**
 * Learner-facing text for `/sign-in?error=<code>`. Better Auth
 * redirects here both from email verification (TOKEN_EXPIRED,
 * INVALID_TOKEN, …) and from the Google callback (access_denied,
 * account_not_linked, …), so the message must follow the code —
 * only verification codes may claim verification failed.
 */
export const VERIFICATION_ERROR_MESSAGE =
  'Email verification failed — that link is invalid or expired. Resend a verification email below, then use the newest link.'

export function signInErrorMessage(code: string | null): string {
  if (!code) return ''
  const normalized = code.toLowerCase()
  if (normalized === 'access_denied')
    return 'Google sign-in was cancelled and not completed. Try again, or sign in with email below.'
  if (normalized === 'account_not_linked')
    return 'That Google account could not be linked to the existing account with this email. Sign in with your email and password instead.'
  if (
    normalized === 'token_expired' ||
    normalized === 'invalid_token' ||
    normalized === 'email_not_verified' ||
    normalized === 'user_not_found'
  )
    return VERIFICATION_ERROR_MESSAGE
  return 'Sign-in failed and was not completed. Try again.'
}

/** Where Google sends a failed/cancelled attempt: back to sign-in,
 * keeping the return path. */
export function signInErrorCallback(next: string): string {
  return next === '/' ? '/sign-in' : `/sign-in?next=${encodeURIComponent(next)}`
}
