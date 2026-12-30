import type { Metadata } from 'next'
import StudyGate from '@/components/Study/StudyGate'
import { authAppName, authSurface } from '@/lib/study/auth-surface'
import { assertAuthHost } from '@/lib/study/host-guard'
import { apologeticsHomeHref, etchHomeHref, isWritingHost } from '@/lib/study/hosts'
import { WritingPrivacy } from '@/components/Writing/WritingApp'
import { writingPrivacyMetadata } from '@/lib/writing/metadata'
import { headers } from 'next/headers'

export const dynamic = 'force-dynamic'

export async function generateMetadata(): Promise<Metadata> {
  const host = (await headers()).get('host') ?? ''
  if (isWritingHost(host)) return writingPrivacyMetadata(host)
  const surface = await authSurface()
  const app = authAppName(surface)
  const description =
    surface === 'etch'
      ? 'How Etch handles account, lesson-progress, and browser-local data.'
      : surface === 'cooking'
        ? 'How Cooking handles account, recipe, and browser-local data.'
        : `How ${app} handles account, progress, and browser-local data.`
  return {
    title: `Privacy Policy · ${app}`,
    description,
    alternates: { canonical: '/privacy' },
    // Cooking is public-but-noindex as a surface; its privacy page
    // follows the same signal. Other surfaces: privacy stays
    // indexable (public policy linked from sign-in/Google consent).
    robots:
      surface === 'cooking'
        ? { index: false, follow: false }
        : { index: true, follow: true },
    openGraph: { title: `Privacy Policy · ${app}`, description },
  }
}

export default async function Page() {
  // Writing has no account/auth surface, but it does have a
  // privacy page (hosting/security processing still applies).
  // Shared auth stays untouched: sign-in/account/api-auth still
  // 404 on writing hosts.
  const requestHost = (await headers()).get('host') ?? ''
  if (isWritingHost(requestHost)) {
    return <WritingPrivacy host={requestHost} />
  }
  await assertAuthHost()
  const surface = await authSurface()
  const host = (await headers()).get('host') ?? ''
  const cooking = surface === 'cooking'
  const etch = surface === 'etch'
  // Generic sections name the serving surface on Etch hosts; other
  // surfaces keep their existing "Study Hub" wording verbatim (the
  // account itself is shared and named Study Hub in the overview).
  const app = etch ? 'Etch' : 'Study Hub'
  // Cooking hosts: recipe/local-storage sections first (the
  // cooking-relevant content), Study Hub account detour after.
  const recipeDataSection = (

        <section>
          <h2>Recipe data</h2>
          <p>
            Recipes on Cooking are public and stored in the same
            Cloudflare D1 database as account and study data. Only the
            owner account can create, edit, or delete recipes.
            Browsing recipes creates no account record, but viewing a
            recipe writes your cooking progress (servings, ingredient
            and step check-offs, cooking-mode position, and any step
            timer) to your browser’s local storage on that device;
            it is not sent to the server. Recipe-editor drafts are
            likewise kept in your browser’s local storage — written
            only when the signed-in owner actually edits — until
            saved or discarded.
          </p>
        </section>
  )
  const localDataSection = (
        <section>
          <h2>Signed-out and browser-local data</h2>
          <p>
            {etch
              ? 'Signed-out lesson progress, resume position, and quiz attempts are stored in your browser’s local storage.'
              : 'Signed-out progress, drafts, viewing position, and preferences such as editor settings are stored in your browser’s local storage.'} This data stays on your device unless you sign in and
            merge it into your account. Clearing your browser’s site data
            deletes the browser-local copy.
          </p>
          {etch && (
            <p>
              Browser storage is per host: signed-out Etch progress saved
              on this Etch host does not carry over to the Etch host on
              the other domain, or to Study Hub or Cooking. Signing in
              is what syncs progress across hosts and devices.
            </p>
          )}
          <p>
            {cooking ? 'Cooking' : app} uses cookies needed for
            sign-in sessions and the Google sign-in flow. It does not
            use advertising cookies; if Cloudflare’s Web Analytics
            beacon is enabled, Cloudflare describes it as not using
            analytics cookies.
            Cloudflare’s security features may set their own cookies
            or use browser storage to distinguish people from
            automated abuse.
          </p>
        </section>
  )
  return (
    <StudyGate
      title="Privacy Policy"
      intro={<p>Effective December 30, 2026.</p>}
      backHref={
        surface === 'etch'
          ? etchHomeHref(host)
          : surface === 'apologetics'
            ? apologeticsHomeHref(host)
            : '/'
      }
      backLabel={
        cooking
          ? 'Cooking'
          : surface === 'etch'
            ? 'Etch'
            : surface === 'apologetics'
              ? 'Apologetics'
              : 'Study'
      }
      mergePrompt={!cooking}
    >
      <div className="study-privacy">
        <section>
          <h2>Overview</h2>
          {cooking ? (
            <p>
              Cooking is a recipe site. You can browse recipes without an
              account. An account (shared with Study Hub) is only needed
              for the owner to add and edit recipes, and to save and sync
              study progress on Study Hub.
            </p>
          ) : surface === 'etch' ? (
            <p>
              Etch is a visual microlearning site. You can browse lessons
              without an account. An account (shared with Study Hub) is
              only needed to save and sync lesson progress, resume
              position, and daily-quiz attempts.
            </p>
          ) : surface === 'apologetics' ? (
            <p>
              Apologetics is a study site for Christians training in
              apologetics. You can browse units without an account. An
              account (shared with Study Hub) is only needed to save
              and sync unit progress, flashcard state, quiz attempts,
              and practice answers and rubric attempts.
            </p>
          ) : (
            <p>
              Study Hub is a study site for system design, data structures
              and algorithms, and programming-language libraries. You can
              browse and study without an account. An account is only needed
              to save and sync progress across devices.
            </p>
          )}
          <p>
            {cooking ? 'Cooking' : app} does not run advertising and
            does not sell personal data, and the site itself adds no
            analytics or advertising scripts. Cloudflare, which hosts
            and protects the site, may inject its own scripts at the
            edge — for example a bot-check/challenge script, and, if
            enabled for the zone, its Web Analytics beacon, which
            Cloudflare describes as privacy-focused performance
            measurement that does not use cookies or other
            client-side storage for analytics — and may process
            network signals as described under “Email and service
            providers” below.
          </p>
          {cooking ? (
            <p>
              Browsing recipes needs no account and sends no recipe
              data to a server, but your browser does store cooking
              progress locally (servings, check-offs, cooking-mode
              position and timers) and, for the owner, unsaved editor
              drafts — see “Recipe data” and “Signed-out and
              browser-local data” below.
            </p>
          ) : null}
        </section>
        {cooking ? recipeDataSection : null}
        {cooking ? localDataSection : null}

        <section>
          <h2>Data stored for an account</h2>
          <p>If you create an account, {app} stores:</p>
          <ul>
            <li>
              Your name and email address, whether the email is verified,
              and account creation and update times.
            </li>
            <li>
              For email-and-password accounts, a password hash created by
              Better Auth. {app} does not store your plain-text
              password.
            </li>
            <li>
              Session records needed to keep you signed in, which can
              include the session expiry, IP address, and browser user
              agent reported when the session was created.
            </li>
            <li>
              Verification and password-reset records while those flows
              are active, and rate-limit counters used to limit abuse of
              sign-in, sign-up, and email endpoints
            {etch ? '' : ', and code-judging endpoints'}.
            </li>
          </ul>
        </section>

        <section>
          <h2>Google sign-in</h2>
          <p>
            If you choose “Continue with Google,” Google authenticates you
            and provides {app} with basic profile information under
            the OpenID Connect <code>openid</code>, <code>email</code>, and{' '}
            <code>profile</code> scopes: typically your name, email
            address, email-verification status, and profile image. {app}{' '}
            uses this only to create or sign in to your{' '}
            {etch ? 'Etch (shared Study Hub)' : 'Study Hub'} account and to link it to an existing account with the same
            verified email address. {app} does not request access to
            your Gmail, Drive, Calendar, or other Google data.
          </p>
          <p>
            Google’s handling of data during sign-in is governed by
            Google’s own privacy policy.
          </p>
        </section>

        <section>
          <h2>{etch ? 'Lesson progress data' : 'Study data'}</h2>
          {etch ? (
            <p>
              When signed in, Etch stores the data needed to sync your
              progress in a Cloudflare D1 database: lessons completed,
              lesson resume position, daily-quiz attempts, and activity
              dates. The same shared account can also hold Study Hub
              study data if you use that site.
            </p>
          ) : (
            <>
              <p>
                When signed in, Study Hub stores the study data needed to
                sync your progress in a Cloudflare D1 database. This can
                include unit progress, notes, bookmarks, confidence
                ratings, flashcard state, quiz attempts (including Etch
                daily-quiz and apologetics quiz attempts and lesson resume
                position), practice sessions, settings, activity dates,
                saved drafts, design-practice answers and rubric attempts,
                code submissions and judging results, and lecture or
                library viewing progress.
              </p>
              <p>
                Code you submit for judging is sent to Study Hub’s judging
                service to compile and run it against exercise tests.
                Signed-in submissions can be stored in your history.
                Signed-out code can be run or checked subject to rate
                limits, but submission history is only saved for signed-in
                users.
              </p>
            </>
          )}
        </section>

        {!cooking && !etch ? recipeDataSection : null}
        {cooking ? null : localDataSection}

        <section>
          <h2>Email and service providers</h2>
          <p>
            {app} is hosted on Cloudflare. Account and progress data are
            stored in Cloudflare D1
            {etch ? '' : ', lecture and library media in Cloudflare R2'},
            and verification and password-reset emails are
            sent through Cloudflare Email Service from an{' '}
            <code>auth.</code> subdomain. Cloudflare also provides the
            site’s network edge: its security/challenge scripts may be
            injected into pages, response headers may direct browsers
            to report network errors to Cloudflare, and if bot
            protection is enabled, Cloudflare Turnstile may process
            browser and network signals to distinguish people from
            automated abuse.
          </p>
          <p>
            These providers process data only as needed to host, secure,
            and operate {app}. {app} does not sell personal data
            or share it for advertising.
          </p>
        </section>

        <section>
          <h2>Retention and deletion</h2>
          <p>
            Account and synced progress data are retained while your account
            exists, so your progress remains available when you return.
            Session, verification, reset, and rate-limit records are kept
            only as needed for sign-in, account recovery, and abuse
            prevention.
          </p>
          <p>
            To request deletion of your account and synced progress data, or
            to ask a privacy question, email{' '}
            <a href="mailto:personal@panpaul.com">
              personal@panpaul.com
            </a>{' '}
            from the email address on the account. Browser-local data can
            be deleted at any time by clearing site data for{' '}
            {etch ? 'this Etch host' : 'the Study Hub domain'} in your
            browser.
          </p>
        </section>

        <section>
          <h2>Security</h2>
          <p>
            {app} is served over HTTPS. Passwords are hashed, account
            sessions use cookies, media links are signed and expire, and
            persistence APIs require a signed-in account. No online service
            can guarantee absolute security.
          </p>
        </section>

        <section>
          <h2>Changes</h2>
          <p>
            If this policy changes, the updated version will be posted on
            this page with a new effective date.
          </p>
        </section>
      </div>
    </StudyGate>
  )
}
