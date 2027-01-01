'use client'

import { dedupeSources } from '@/lib/study/source-list'
import ReferenceCoverage from '@/components/Study/ReferenceCoverage'

import StudySection, {
  type SectionContext,
} from '@/components/Study/StudySection'
import { CodeExerciseList, CodeProblemPage } from '@/components/Study/CodePractice'
import {
  RubricProblemPage,
  RubricPromptList,
} from '@/components/Study/RubricPractice'
import { useEstimatorFields as useFields } from '@/lib/study/use-estimator-fields'
import { nextMobilePractice } from '@/lib/study/mobile/next-practice'

import type { StudySectionContent } from '@/lib/study/types'

const SECTION = 'mobile' as const

export default function MobileSection({
  content,
}: {
  content: StudySectionContent
}) {
  const { units: UNITS, cards: CARDS, quiz: QUIZ, practice: PRACTICE, sourcesByKey: MOBILE_SOURCES, exercises: MOBILE_EXERCISES } = content
  return (
    <StudySection
      section={SECTION}
      units={UNITS}
      cards={CARDS}
      quiz={QUIZ}
      learnIntro={
        <>
          <p>
            Mobile development from basics to advanced, public-first:
            the opening units assume only general programming fluency
            in one language, and Swift/Kotlin are taught as needed
            from official language documentation. Both iOS and
            Android are covered in every unit — concepts first,
            platform specifics labeled [iOS]/[Android] — because the
            transferable architecture (lifecycle, state, offline
            sync, release) is shared while APIs differ.
            Cross-platform is taught last, as a decision with
            trade-offs, not a default.
          </p>
          <p>
            This section ships {UNITS.length} units ({CARDS.length}{' '}
            cards, {QUIZ.length} quiz questions,{' '}
            {MOBILE_EXERCISES.length} judged exercises,{' '}
            {PRACTICE.length} rubric prompts). Counts are derived
            from the content, and assessment follows coverage, not a
            quota. The Accelerated plan is the ship-a-real
            offline-capable-app core; Normal adds persistence depth,
            concurrency, performance, testing, release, and the
            cross-platform decision. Assigned reading comes from named sources only: official
            Apple/Google documentation, RFC 9110/9111, Designing
            Data-Intensive Applications (DDIA), Shapiro et al. on
            CRDTs, and Fowler.
          </p>
          <p>
            Honesty labels: cross-platform comparisons and
            store-review tactics have no canonical source and
            are labeled “Original synthesis”; vendor documentation is labeled
            as vendor documentation. Store policies, privacy
            requirements, and framework APIs stale quickly and live
            only in the dated Reference appendix. The judge has no
            Swift/Kotlin toolchain or mobile SDK: judged practice is
            deterministic simulated logic (reducers, navigation,
            cache/pagination/backoff, migration, sync conflict,
            scheduling, image sizing), and real simulator/device
            builds are unjudged local lab.
          </p>
        </>
      }
      todayPracticeNote="Work practice in unit order: judged simulation exercises for the M1–M9 code parts, rubric traces/designs/diagnoses for lifecycle, screens, storage, background work, performance, testing, release, and the platform decision."
      nextPractice={(state) => nextMobilePractice(state, { units: UNITS, exercises: MOBILE_EXERCISES, practice: PRACTICE })}
      practiceTab={{
        id: 'practice',
        label: 'Practice',
        render: (ctx) => <Practice ctx={ctx} content={content} />,
      }}
      extraTabs={[
        { id: 'reference', label: 'Reference', render: () => <Reference content={content} /> },
      ]}
      footerNote="Exercises and rubrics are original problems traceable to the cited sources; scenario figures are hypothetical exercise assumptions. Store policies, privacy requirements, SDK minimum versions, and SwiftUI/Compose API specifics in the Reference appendix are dated Dec 25, 2026 and will stale."
    />
  )
}

function Practice({
  ctx,
  content,
}: {
  ctx: SectionContext
  content: StudySectionContent
}) {
  const { units: UNITS, practice: PRACTICE, exercises: MOBILE_EXERCISES } = content
  return (
    <section className="study-section">
      <h2>
        Practice — {MOBILE_EXERCISES.length} judged exercises +{' '}
        {PRACTICE.length} rubric prompts
      </h2>
      <p>
        Mixed practice, interleaved by unit in the Today queue.
        Judged exercises are simulated logic in the judge&apos;s
        existing languages — no Swift/Kotlin judging and no mobile
        SDK in the judge, so real app builds are unjudged local lab.
        Rubric prompts judge traces, designs, diagnoses, and
        decisions, never framework loyalty or spec recall.
      </p>
      <CodeExerciseList
        section={SECTION}
        units={UNITS}
        exercises={MOBILE_EXERCISES}
        ctx={ctx}
        heading={(solved) => (
          <h3>
            Judged exercises — {MOBILE_EXERCISES.length} ({solved}{' '}
            accepted)
          </h3>
        )}
        intro={
          <p>
            Original stdin/stdout simulation problems: state
            restoration, view-state reducer, navigation stack, LRU
            cache with TTL, pagination merge, retry backoff, schema
            migration, sync conflict resolution, unique-work
            scheduling, image sizing, and testable state logic.
            Submit a whole program; hidden tests run in the isolated
            judge container.
          </p>
        }
      />
      <RubricPromptList
        section={SECTION}
        prompts={PRACTICE}
        ctx={ctx}
        groups={[
          { kind: 'trace', label: 'Lifecycle traces' },
          { kind: 'design', label: 'Design & decisions' },
          { kind: 'diagnosis', label: 'Profile diagnosis' },
        ]}
        heading={
          <h3>
            Rubric prompts — {PRACTICE.length}, self-judged against
            rubrics
          </h3>
        }
        intro={
          <p>
            Write the trace/design/diagnosis in its structured
            sections, reveal the rubric and self-judge, then compare
            with the model answer. A different decision scores full
            marks when the reasoning meets the criterion — explicitly
            so for the cross-platform decision memo.
          </p>
        }
      />
    </section>
  )
}

/** Standalone practice page body (/mobile/practice/[itemId]): dispatches by kind. */
export function MobileProblem({
  itemId,
  content,
}: {
  itemId: string
  content: StudySectionContent
}) {
  const { exercises: MOBILE_EXERCISES, practice: PRACTICE } = content
  if (MOBILE_EXERCISES.some((e) => e.id === itemId)) {
    return (
      <CodeProblemPage
        section={SECTION}
        exercises={MOBILE_EXERCISES}
        exerciseId={itemId}
        backHref="/mobile?tab=practice"
        backLabel="← All practice"
      />
    )
  }
  return (
    <RubricProblemPage
      rubrics={content.rubrics}
      section={SECTION}
      prompts={PRACTICE}
      promptId={itemId}
      backHref="/mobile?tab=practice"
      backLabel="← All practice"
    />
  )
}


function FieldInputs({
  fields,
  errors,
}: {
  fields: Array<{ label: string; value: string; set: (v: string) => void }>
  errors: string[]
}) {
  return (
    <>
      <div className="study-estimator">
        {fields.map((f) => (
          <label key={f.label}>
            {f.label}{' '}
            <input
              inputMode="decimal"
              value={f.value}
              onChange={(e) => f.set(e.target.value)}
            />
          </label>
        ))}
      </div>
      {errors.length > 0 && (
        <ul className="study-inline-error" role="alert">
          {errors.map((error) => (
            <li key={error}>{error}</li>
          ))}
        </ul>
      )}
    </>
  )
}

function Reference({ content }: { content: StudySectionContent }) {
  const { units: UNITS, sourcesByKey: MOBILE_SOURCES } = content
  const image = useFields('mobile-image', [
    ['Image width (px)', '4000', { min: 0, exclusiveMin: true, integer: true }],
    ['Image height (px)', '3000', { min: 0, exclusiveMin: true, integer: true }],
    ['Target width (px)', '500', { min: 0, exclusiveMin: true, integer: true }],
    ['Target height (px)', '500', { min: 0, exclusiveMin: true, integer: true }],
    ['Bytes per pixel', '4', { min: 0, exclusiveMin: true }],
    ['Cache budget (MB)', '64', { min: 0 }],
  ])
  const [w, h, tw, th, bpp, budgetMb] = image.nums
  let sample = 1
  while (tw > 0 && th > 0 && Math.floor(w / (2 * sample)) >= tw && Math.floor(h / (2 * sample)) >= th) {
    sample *= 2
  }
  const decodedW = Math.ceil(w / sample)
  const decodedH = Math.ceil(h / sample)
  const decodedBytes = decodedW * decodedH * bpp
  const fullBytes = w * h * bpp
  const fit =
    decodedBytes > 0 ? Math.floor((budgetMb * 1e6) / decodedBytes) : 0

  return (
    <section className="study-section study-reference">
      <h2>Reference — platform-decision matrix, sizing calculator & dated store-policy appendix</h2>
      <ReferenceCoverage
        units={UNITS}
        appendix="platform-decision matrix, image-sizing calculator, and dated store-policy/fast-staling register"
        covered={{
          'mobile-ui-architecture': 'fast-staling register row (SwiftUI/Compose APIs)',
          'state-navigation-architecture': 'fast-staling register row (state/navigation APIs)',
          'networking-caching-api-clients': 'fast-staling register row (networking/caching APIs)',
          'persistence-local-data': 'fast-staling register row (persistence APIs)',
          'offline-first-sync': 'fast-staling register row (sync/background APIs)',
          'concurrency-background-work': 'fast-staling register row (background limits and quotas)',
          'performance-memory-battery': 'image-sizing calculator',
          'testing-quality': 'fast-staling register row (privacy declarations)',
          'release-engineering-stores': 'dated store-policy register rows',
          'cross-platform-vs-native': 'platform-decision matrix and fast-staling register row',
        }}
      />
      <p>
        The matrix states where shared code stops for each option
        (M11); it is decision criteria labeled “Original synthesis” — no independent
        comparative study exists, and vendor claims are labeled
        vendor claims. The calculator implements the M8
        power-of-two downsampling model exactly; inputs are your
        assumptions.
      </p>

      <h3>Platform-decision matrix</h3>
      <div className="study-lib-table-wrap">
        <table className="study-lib-table">
          <thead>
            <tr>
              <th>Option</th>
              <th>Shared</th>
              <th>Native / reimplemented</th>
              <th>Binds when</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Fully native (SwiftUI + Compose)</td>
              <td>Backend, design tokens, specs</td>
              <td>All UI and logic per platform; inherits OS conventions/accessibility</td>
              <td>Platform-differentiated, performance/accessibility-critical apps with platform teams</td>
            </tr>
            <tr>
              <td>Shared logic, native UI (Kotlin Multiplatform)</td>
              <td>Domain/data/sync logic in Kotlin</td>
              <td>Two native UIs; inherits conventions/accessibility</td>
              <td>Business rules dominate, UI is conventional, boundary design is affordable</td>
            </tr>
            <tr>
              <td>Cross-platform UI, native views (React Native)</td>
              <td>JS/TS component tree and logic</td>
              <td>Native modules for platform APIs; real native views rendered</td>
              <td>One TS-strong team shipping both platforms; native-module needs are bounded</td>
            </tr>
            <tr>
              <td>Cross-platform UI, own engine (Flutter)</td>
              <td>Dart UI and logic, pixel-consistent</td>
              <td>Platform conventions/text/accessibility reimplemented by framework</td>
              <td>Visual consistency outweighs convention fidelity; Dart skills available</td>
            </tr>
            <tr>
              <td>Web wrapper</td>
              <td>Web codebase</td>
              <td>Performance, offline, store-policy and convention costs</td>
              <td>Content-like apps where native behavior is not the product</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Every option keeps the same platform duties: lifecycle and
        permissions (M1), signing, store review, and privacy
        declarations (M9/M10). Prototype the hardest surface
        (camera, maps, background work, animation) on low-end
        devices before deciding; vendor benchmarks are not evidence.
      </p>

      <h3>Image downsampling & cache sizing</h3>
      <FieldInputs fields={image.fields} errors={image.errors} />
      {image.errors.length === 0 && (
        <ul className="study-estimator-results">
          <li>Sample size: {sample}× → decoded {decodedW}×{decodedH}</li>
          <li>
            Decoded memory: {(decodedBytes / 1e6).toFixed(2)} MB
            (full-resolution decode would be{' '}
            {(fullBytes / 1e6).toFixed(1)} MB)
          </li>
          <li>
            Copies fitting the cache budget: {fit} — size the real
            cache as a fraction of device memory class with
            pressure eviction, not a fixed MB for all devices.
          </li>
        </ul>
      )}

      <h3>Dated appendix: store policies & fast-staling specifics — as of Dec 25, 2026</h3>
      <p>
        The following stale quickly and are deliberately excluded
        from unit bullets; verify against current official
        documentation before submitting or sizing real work.
        Refresh cadence: re-date this appendix whenever a unit is
        revised. Store-review tactics have no canonical
        source — official guidelines plus labeled “Original synthesis” only.
      </p>
      <div className="study-lib-table-wrap">
        <table className="study-lib-table">
          <thead>
            <tr>
              <th>Fast-staling area</th>
              <th>What stales (verify current official docs)</th>
              <th>Durable core (in units)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>App Store Review Guidelines</td>
              <td>Guideline numbering, category rules, entitlement requirements</td>
              <td>Review as a published-rules gate; metadata/build accuracy (M10)</td>
            </tr>
            <tr>
              <td>Play policies & release tracks</td>
              <td>Policy deadlines, target-API requirements, track/testing rules</td>
              <td>Staged rollout with halt criteria; beta blast radius (M10)</td>
            </tr>
            <tr>
              <td>Privacy declarations</td>
              <td>[iOS] App Privacy label categories; [Android] Play Data safety questions; SDK manifests</td>
              <td>Declarations must match actual collection incl. SDKs (M9)</td>
            </tr>
            <tr>
              <td>SDK / OS minimum versions</td>
              <td>Minimum deployment targets, required SDK levels, deprecated APIs</td>
              <td>Measure affected-user share before dropping versions (M10)</td>
            </tr>
            <tr>
              <td>SwiftUI / Compose APIs</td>
              <td>Component APIs, navigation libraries, observation/state APIs</td>
              <td>Declarative UI = f(state), hoisting, identity (M2/M3)</td>
            </tr>
            <tr>
              <td>Background limits & quotas</td>
              <td>Expedited-work quotas, background refresh budgets, push throttling</td>
              <td>Deferrable, resumable, idempotent work; push as hint (M7)</td>
            </tr>
            <tr>
              <td>Networking / caching APIs</td>
              <td>URLSession/Android networking API surface, cache-policy defaults, HTTP client behavior</td>
              <td>Idempotency, retry/backoff, cache tiers with explicit policy (M4)</td>
            </tr>
            <tr>
              <td>Persistence APIs</td>
              <td>SwiftData/Core Data and Room/DataStore API surface, migration tooling</td>
              <td>Schema versioning, migration safety, local store as source of truth (M5)</td>
            </tr>
            <tr>
              <td>Sync / background-transfer APIs</td>
              <td>Background upload/download session behavior, sync-framework specifics, push throttling</td>
              <td>Offline-first queueing, conflict policy, idempotent replay (M6)</td>
            </tr>
            <tr>
              <td>Cross-platform frameworks</td>
              <td>Renderer/module architectures, version support windows</td>
              <td>Shared-code boundary decision criteria (M11, labeled “Original synthesis”)</td>
            </tr>
          </tbody>
        </table>
      </div>
      <h3>Appendix sources</h3>
      <ul>
        {dedupeSources([
          MOBILE_SOURCES.appleReviewGuidelines,
          MOBILE_SOURCES.appleTestFlight,
          MOBILE_SOURCES.playRelease,
          MOBILE_SOURCES.appleAppPrivacy,
          MOBILE_SOURCES.playDataSafety,
          MOBILE_SOURCES.reactNativeDocs,
          MOBILE_SOURCES.flutterDocs,
          MOBILE_SOURCES.kmpDocs,
        ]).map((source) => (
          <li key={`${source.url}-${source.title}`}>
            <a href={source.url} target="_blank" rel="noreferrer">
              {source.title}
            </a>{' '}
            ({source.kind})
          </li>
        ))}
      </ul>
    </section>
  )
}
