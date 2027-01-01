import { socialMetadata, surfaceManifest } from '@/lib/study/page-meta'
import type { Metadata } from 'next'
import StudyGate from '@/components/Study/StudyGate'
import { authAppName, authSurface } from '@/lib/study/auth-surface'
import { assertAuthHost } from '@/lib/study/host-guard'
import {
  apologeticsHomeHref,
  biologyBaseHref,
  earthAstronomyHomeHref,
  economicsHomeHref,
  etchHomeHref,
  geographyHomeHref,
  historyHomeHref,
  isWritingHost,
  lifeHomeHref,
  literatureHomeHref,
  artHomeHref,
  faithtechHomeHref,
  mathHomeHref,
  physicsHomeHref,
} from '@/lib/study/hosts'
import { WritingPrivacy } from '@/components/Writing/WritingApp'
import { writingPrivacyMetadata } from '@/lib/writing/metadata'
import { NAV_ENTRIES } from '@/lib/study/sections'
import { headers } from 'next/headers'

export const dynamic = 'force-dynamic'

export async function generateMetadata(): Promise<Metadata> {
  const host = (await headers()).get('host') ?? ''
  if (isWritingHost(host)) return writingPrivacyMetadata(host)
  const { surfaceForHost, isDevServingHost } = await import('@/lib/study/hosts')
  if (!surfaceForHost(host) && !isDevServingHost(host)) return { title: 'Page not found', robots: { index: false, follow: false } }
  const surface = await authSurface()
  const app = authAppName(surface)
  const description =
    surface === 'etch'
      ? 'How Etch handles account, lesson-progress, browser-local, and analytics data.'
      : surface === 'cooking'
        ? 'How Cooking handles account, recipe, browser-local, and analytics data.'
        : `How ${app} handles account, progress, browser-local, and analytics data.`
  return {
    title: `Privacy Policy · ${app}`,
    description,
    alternates: { canonical: '/privacy' },
    // Cooking and Math are public-but-noindex surfaces; their
    // privacy pages follow the same signal as their hub/units.
    // Other surfaces: privacy stays indexable (public policy
    // linked from sign-in/Google consent).
    robots:
      surface === 'cooking' || surface === 'history' || surface === 'math'
        ? { index: false, follow: false }
        : { index: true, follow: true },
    ...socialMetadata({
      title: `Privacy Policy · ${app}`,
      description,
      path: '/privacy',
      manifest: surfaceManifest(surface),
    }),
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
  const physics = surface === 'physics'
  // Generic sections name the serving surface on Etch hosts; other
  // surfaces keep their existing "Study Hub" wording verbatim (the
  // account itself is shared and named Study Hub in the overview).
  const app =
    surface === 'life'
      ? 'Practical Life'
      : surface === 'economics'
        ? 'Economics & Finance'
        : etch
          ? 'Etch'
          : cooking
            ? 'Cooking'
            : physics
              ? 'Physics'
              : 'Study Hub'
  // Cooking hosts: recipe/local-storage sections first (the
  // cooking-relevant content), Study Hub account detour after.
  const recipeDataSection = (
        <section id="recipe-data">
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
        <section id="browser-local">
          <h2>Signed-out and browser-local data</h2>
          <p>
            {etch
              ? 'Signed-out lesson progress, resume position, and quiz attempts are stored in your browser’s local storage.'
              : 'Signed-out progress, drafts, viewing position, and preferences such as editor settings are stored in your browser’s local storage.'} This data stays on your device unless you sign in and
            merge it into your account. Clearing your browser’s site data
            deletes the browser-local copy.
          </p>
          {surface === 'study' && (
            <p>
              Local storage is separate for each domain. Signed-out
              progress on one Study Hub domain stays there until you
              sign in and choose to sync it across domains and devices.
            </p>
          )}
          {physics && (
            <p>
              Browser storage is per host: signed-out Physics progress
              saved on this Physics host does not carry over to the
              Physics host on the other domain, or to Study Hub.
              Signing in and choosing to merge syncs progress across
              hosts and devices.
            </p>
          )}
          {etch && (
            <p>
              Browser storage is per host: signed-out Etch progress saved
              on this Etch host does not carry over to the Etch host on
              the other domain, or to Study Hub or Cooking. Signing in
              and choosing to merge syncs progress across hosts and devices.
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
            : surface === 'geography'
              ? geographyHomeHref(host)
              : surface === 'biology'
                ? biologyBaseHref(host)
                : surface === 'history'
                  ? historyHomeHref(host)
                  : surface === 'literature'
                    ? literatureHomeHref(host)
                    : surface === 'art'
                      ? artHomeHref(host)
                      : surface === 'math'
                        ? mathHomeHref(host)
                        : surface === 'faithtech'
                          ? faithtechHomeHref(host)
                          : surface === 'physics'
                            ? physicsHomeHref(host)
                            : surface === 'earth-astronomy'
                              ? earthAstronomyHomeHref(host)
                            : surface === 'economics'
                              ? economicsHomeHref(host)
                              : surface === 'life'
                                ? lifeHomeHref(host)
                                : '/'
      }
      backLabel={
        cooking
          ? 'Cooking'
          : surface === 'etch'
            ? 'Etch'
            : surface === 'apologetics'
              ? 'Apologetics'
              : surface === 'geography'
                ? 'Geography'
                : surface === 'biology'
                  ? 'Biology'
                  : surface === 'history'
                    ? 'History'
                    : surface === 'literature'
                      ? 'Literature'
                      : surface === 'art'
                        ? 'Art'
                        : surface === 'math'
                          ? 'Math'
                          : surface === 'faithtech'
                            ? 'Faith Tech'
                            : surface === 'physics'
                              ? 'Physics'
                              : surface === 'earth-astronomy'
                                ? 'Earth & Astronomy'
                              : surface === 'economics'
                                ? 'Economics & Finance'
                                : surface === 'life'
                                  ? 'Practical Life'
                                  : 'Study'
      }
      mergePrompt={!cooking}
    >
      <>
      <nav aria-label="Privacy policy sections">
        <ul className="study-privacy-jump">
          {[
            ['overview', 'Overview'],
            ['account-data', 'Account data'],
            ['google-sign-in', 'Google sign-in'],
            ['study-data', etch ? 'Lesson progress data' : physics ? 'Physics progress data' : 'Study data'],
            ...(etch || physics ? [] : [['recipe-data', 'Recipe data']]),
            ['browser-local', 'Browser-local data'],
            ['analytics', 'Analytics'],
            ['providers', 'Service providers'],
            ['retention', 'Retention and deletion'],
            ['security', 'Security'],
            ['changes', 'Changes'],
          ].map(([id, label]) => (
            <li key={id}>
              <a href={`#${id}`}>{label}</a>
            </li>
          ))}
        </ul>
      </nav>
      <div className="study-privacy">
        <section id="overview">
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
              without an account, and lesson progress, resume position,
              and quiz attempts save in this browser signed out. An
              account (shared with Study Hub) is only needed to sync
              that progress across devices and hosts.
            </p>
          ) : surface === 'biology' ? (
            <p>
              Biology is a college-biology study site. You can browse
              units without an account. An account (shared with Study
              Hub) is only needed to save and sync unit progress,
              flashcard state, quiz attempts, and practice attempts.
            </p>
          ) : surface === 'apologetics' ? (
            <p>
              Apologetics is a study site for Christians training in
              apologetics. You can browse units without an account. An
              account (shared with Study Hub) is only needed to save
              and sync unit progress, flashcard state, quiz attempts,
              and practice answers and rubric attempts.
            </p>
          ) : surface === 'geography' ? (
            <p>
              Geography is a college geography study site. You can
              browse units without an account, and progress saves in
              this browser signed out. An account (shared with Study
              Hub) is only needed to save and sync unit progress,
              flashcard state, quiz attempts, and practice sessions
              across devices and hosts. Practice drafts stay in this
              browser.
            </p>
          ) : surface === 'history' ? (
            <p>
              History is a college-level world-history study site. You
              can browse units, maps, timelines, and lectures without
              an account. An account (shared with Study Hub) is only
              needed to save and sync unit progress, flashcard state,
              quiz attempts, and practice answers and rubric attempts.
              Lecture media is served from private storage through
              signed, expiring links; viewing a lecture creates no
              account record.
            </p>
          ) : surface === 'literature' ? (
            <p>
              Literature is a college-level literature study site. You
              can browse modules without an account. An account (shared
              with Study Hub) is only needed to save and sync module
              progress, flashcard state, quiz attempts, and practice
              answers and rubric attempts.
            </p>
          ) : surface === 'earth-astronomy' ? (
            <p>
              Earth &amp; Astronomy is a study site for Earth-system
              science and astronomy. You can browse units without an
              account, and progress saves in this browser signed out.
              An account (shared with Study Hub) is only needed to
              save and sync unit progress, flashcard state, quiz
              attempts, practice checks, and lecture position.
            </p>
          ) : surface === 'physics' ? (
            <p>
              Physics is a college physics study site. You can browse
              units without an account, and progress saves in this
              browser signed out. An account (shared with Study Hub)
              is only needed to save and sync unit progress,
              flashcard state, quiz attempts, practice answers and
              rubric attempts, and lecture viewing progress across
              devices and hosts.
            </p>
          ) : surface === 'life' ? (
            <p>
              Practical Life is a study site for practical life
              skills. You can browse tracks and modules without an
              account, and progress saves in this browser signed out.
              An account (shared with Study Hub) is only needed to
              save and sync module progress, flashcard state, quiz
              attempts, practice answers and rubric attempts, and
              lecture viewing position across devices.
            </p>
          ) : surface === 'economics' ? (
            <p>
              Economics &amp; Finance is a study site for economics and
              finance. You can browse sections and units without an
              account, and progress saves in this browser signed out.
              An account (shared with Study Hub) is only needed to
              save and sync unit progress, flashcard state, quiz
              attempts, practice answers and rubric attempts, notes,
              and lecture viewing position across devices.
            </p>
          ) : (
            <>
            <p>
              Study Hub is a study site with{' '}
              {NAV_ENTRIES.length} sections:{' '}
              {NAV_ENTRIES.map((entry) => entry.label).join(', ')}. You
              can browse and study without an account. An account is only
              needed to save and sync progress across devices.
            </p>
            <p>
              The same account also works on sibling sites run by
              the same owner: Cooking (recipes), Etch (visual
              microlearning lessons), Apologetics (apologetics
              training), Geography, History, Math, Biology,
              Literature, Art, Faith Tech, Physics (college
              physics), Earth &amp; Astronomy (Earth-system
              science and astronomy), Economics &amp; Finance
              (economics and finance study), and Practical Life
              (practical life skills). This
              policy covers all of them; sections below say
              which site they apply to.
            </p>
            </>
          )}
          <p>
            {cooking ? 'Cooking' : app} does not run advertising and{' '}
{(cooking || etch || physics) ? (
            <>
            does not sell personal data, and the site itself adds no
            analytics or advertising scripts. Cloudflare, which hosts
            and protects the site, may inject its own scripts at the
            edge — for example a bot-check/challenge script, and, if
            enabled for the zone, its Web Analytics beacon, which
            Cloudflare describes as privacy-focused performance
            measurement that does not use cookies or other
            client-side storage for analytics — sends
            network-error-reporting headers that direct browsers to
            report network errors to Cloudflare, and may process
            network signals as described under “Email and service
            providers” below.
            </>
          ) : (
            <>
            does not sell personal data. Cloudflare, which hosts and
            protects the site, injects its Web Analytics beacon into
            pages at the edge (see <a href="#analytics">Analytics</a>). Cloudflare describes it as
            privacy-focused performance measurement that does not use
            cookies or other client-side storage for analytics.
            Cloudflare may also inject its own security scripts (for
            example a bot-check/challenge script) and process network
            signals as described under “Email and service providers”
            below. No other analytics or advertising scripts are
            added by the site itself.
            </>
          )}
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

        <section id="account-data">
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
            {etch || physics ? '' : ', and code-judging endpoints'}.
            </li>
          </ul>
        </section>

        <section id="google-sign-in">
          <h2>Google sign-in</h2>
          <p>
            If you choose “Sign in with Google,” Google authenticates you
            and provides {app} with basic profile information under
            the OpenID Connect <code>openid</code>, <code>email</code>, and{' '}
            <code>profile</code> scopes: typically your name, email
            address, email-verification status, and profile image. {app}{' '}
            uses this only to create or sign in to your{' '}
            {etch ? 'Etch (shared Study Hub)' : physics ? 'Physics (shared Study Hub)' : 'Study Hub'} account and to link it to an existing account with the same
            verified email address. {app} does not request access to
            your Gmail, Drive, Calendar, or other Google data.
          </p>
          <p>
            Google’s handling of data during sign-in is governed by
            Google’s own privacy policy.
          </p>
        </section>

        <section id="study-data">
          <h2>{etch ? 'Lesson progress data' : physics ? 'Physics progress data' : 'Study data'}</h2>
          {etch ? (
            <p>
              When signed in, Etch stores the data needed to sync your
              progress in a Cloudflare D1 database: lessons completed,
              lesson resume position, daily-quiz attempts, and activity
              dates. The same shared account can also hold Study Hub
              study data if you use that site.
            </p>
          ) : physics ? (
            <p>
              When signed in, Physics stores the data needed to sync
              your progress in a Cloudflare D1 database: unit
              progress, flashcard state, quiz attempts, practice
              answers and rubric attempts, saved drafts (including
              code-exercise drafts), plan and other settings,
              activity dates, and lecture viewing progress. Code you
              write in code exercises is judged by you against the
              stated expected output; it is not sent to a judging
              service. The same shared account can also hold Study
              Hub study data if you use that site.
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

        {!cooking && !etch && !physics ? recipeDataSection : null}
        {cooking ? null : localDataSection}

        <section id="analytics">
          <h2>Analytics</h2>
          <p>
            {(cooking || etch || physics)
              ? 'Cloudflare may add its Web Analytics beacon to pages (a script from '
              : 'Pages load the Cloudflare Web Analytics beacon (a script from '}{' '}
            <code>static.cloudflareinsights.com</code>, added by Cloudflare
            when it serves the page). It reports page views and load
            performance — such as the page visited, referring site,
            browser and device type, country, and timing measurements —
            to Cloudflare so the owner can see which pages are used and
            how fast they load. Cloudflare states that Web Analytics uses
            no cookies or browser storage and does not fingerprint
            visitors or track them across sites. The beacon is not used
            for advertising, and analytics data is not sold.
          </p>
        </section>

        <section id="providers">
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

        <section id="retention">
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
            {etch ? 'this Etch host' : physics ? 'this Physics host' : 'the Study Hub domain'} in your
            browser.
          </p>
        </section>

        <section id="security">
          <h2>Security</h2>
          <p>
            {app} is served over HTTPS. Passwords are hashed, account
            sessions use cookies{etch || cooking ? '' : ', media links are signed and expire'}, and
            persistence APIs require a signed-in account. No online service
            can guarantee absolute security.
          </p>
        </section>

        <section id="changes">
          <h2>Changes</h2>
          <p>
            If this policy changes, the updated version will be posted on
            this page with a new effective date.
          </p>
        </section>
      </div>
      </>
    </StudyGate>
  )
}
