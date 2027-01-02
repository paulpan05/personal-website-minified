import { expect, test } from '@playwright/test'
import {
  LITERATURE_CONTENT_PIN,
  LITERATURE_MODULE_META,
  loadAllLiteratureModules,
} from '../src/lib/literature/content'
import type { LitModule } from '../src/lib/literature/types'

// Full corpus ships as static assets (public/literature-content/),
// loaded server-side via the ASSETS binding — never imported
// (Worker bundle limit). Load once for the content gates.
let LITERATURE_MODULES: LitModule[] = []
test.beforeAll(async () => {
  LITERATURE_MODULES = await loadAllLiteratureModules()
})
import { LITERATURE_SECTIONS } from '../src/lib/literature/sections'
import {
  allContentErrors,
  moduleErrors,
  quizCueStats,
} from '../src/lib/literature/gates'
import {
  LECTURE_MANIFEST,
  lectureSourceFingerprint,
  parseLiteratureLectureKey,
} from '../src/lib/literature/lecture'
import {
  isAssessmentSection,
  isStudySection,
  NAV_ENTRIES,
} from '../src/lib/study/sections'
import { publicSurfacesForHost } from '../src/lib/surfaces'
import {
  isLiteratureHost,
  literatureHomeHref,
  mainSiteForHost,
} from '../src/lib/study/hosts'

test.describe('literature content gates', () => {
  test('registry reconciles: every planned module exactly once', () => {
    const planned = LITERATURE_SECTIONS.flatMap((s) => s.codes)
    expect(LITERATURE_MODULES.map((m) => m.code)).toEqual(planned)
    // Externalized content pin agrees with derived counts/metadata.
    expect(LITERATURE_CONTENT_PIN.counts).toEqual({
      sections: LITERATURE_SECTIONS.length,
      units: LITERATURE_MODULES.length,
      cards: LITERATURE_MODULES.reduce((n, m) => n + m.cards.length, 0),
      quiz: LITERATURE_MODULES.reduce((n, m) => n + m.quiz.length, 0),
    })
    expect(LITERATURE_MODULE_META.map((m) => m.code)).toEqual(planned)
  })

  test('all content gates pass (citations, rights, readability, absence)', () => {
    expect(allContentErrors(LITERATURE_MODULES)).toEqual([])
  })

  test('gates fail on known-bad fixtures (mutation proof)', () => {
    const good = LITERATURE_MODULES[0]
    const badExcerpt = structuredClone(good)
    badExcerpt.primary.rights = 'in-copyright-brief-quote'
    badExcerpt.primary.excerpt = {
      text: Array(80).fill('word').join(' '),
      attribution: 'x',
    }
    expect(moduleErrors(badExcerpt).join(' ')).toContain('exceeds 60')

    const badCitation = structuredClone(good)
    badCitation.cards[0].sourceRefs = [{ sourceId: 'nope', locator: 'ch. 1' }]
    expect(moduleErrors(badCitation).join(' ')).toContain('unknown source')

    const badWording = structuredClone(good)
    badWording.entry.shortAnswer += ' This needs-review.'
    expect(moduleErrors(badWording).join(' ')).toContain('banned disclosure')

    const badQuiz = structuredClone(good)
    badQuiz.quiz[0].options = ['a', 'a', 'b', 'c']
    expect(moduleErrors(badQuiz).join(' ')).toContain('duplicate options')

    // Label/body agreement: slug naming a different topic than the
    // module body must fail (all-sites label audit, Jan 1 2027).
    const badLabel = structuredClone(good)
    badLabel.slug = 'quantum-chromodynamics-lattice'
    expect(moduleErrors(badLabel).join(' ')).toContain(
      'slug label/body mismatch',
    )
  })

  test('quiz cueing measured and bounded', () => {
    const cue = quizCueStats(LITERATURE_MODULES)
    expect(cue.total).toBe(LITERATURE_MODULES.length * 6)
    // Chance is 25%; gate bound 40% in allContentErrors. Recorded
    // rate is asserted here so regressions surface in test output.
    expect(cue.longestCorrect / cue.total).toBeLessThan(0.4)
    for (const n of cue.positions) expect(n).toBeGreaterThan(0)
    // Length-rank distribution: audit-6 found second-longest correct
    // on 41.3% of the bank; every rank must stay near chance (25%).
    for (const n of cue.lengthRanks) {
      expect(n / cue.total).toBeGreaterThan(0.15)
      expect(n / cue.total).toBeLessThan(0.35)
    }
  })

  test('literature is an assessment section, not a Study section', () => {
    expect(isAssessmentSection('literature')).toBe(true)
    expect(isStudySection('literature')).toBe(false)
    expect(NAV_ENTRIES.some((e) => e.id === 'literature')).toBe(false)
  })

  test('hosts pair by domain; hub listing derived per host', () => {
    expect(isLiteratureHost('literature.paulpan.net')).toBe(true)
    expect(isLiteratureHost('literature.panpaul.com')).toBe(true)
    expect(isLiteratureHost('study.paulpan.net')).toBe(false)
    expect(mainSiteForHost('panpaul.com').literatureHref).toBe(
      'https://literature.panpaul.com',
    )
    expect(mainSiteForHost('literature.panpaul.com').domain).toBe('panpaul.com')
    expect(literatureHomeHref('literature.paulpan.net')).toBe('/')
    expect(literatureHomeHref('localhost')).toBe('/literature')
    const hub = publicSurfacesForHost('panpaul.com')
    expect(hub.find((s) => s.label === 'Literature')?.href).toBe(
      'https://literature.panpaul.com',
    )
  })

  test('lecture manifest fingerprints match current source', () => {
    const bySlug = new Map(LITERATURE_MODULES.map((m) => [m.slug, m]))
    for (const entry of LECTURE_MANIFEST) {
      const m = bySlug.get(entry.slug)
      expect(m, `manifest slug ${entry.slug}`).toBeTruthy()
      expect(entry.sourceHash).toBe(lectureSourceFingerprint(m!))
      expect(entry.short.durationSec).toBeGreaterThan(0)
      expect(entry.deep.durationSec).toBeGreaterThan(entry.short.durationSec)
    }
    expect(parseLiteratureLectureKey('no-such-module', 'short.mp4')).toBeNull()
    expect(parseLiteratureLectureKey(LITERATURE_MODULES[0].slug, 'evil.mp4')).toBeNull()
  })
})

test.describe('literature routes (preview host)', () => {
  test('home lists sections and derived counts, no disclosure wording', async ({
    page,
  }) => {
    await page.goto('/literature')
    await expect(page.getByRole('heading', { name: 'Literature', exact: true })).toBeVisible()
    await expect(page.getByText(`${LITERATURE_MODULES.length} modules`).first()).toBeVisible()
    const body = await page.locator('body').innerText()
    expect(body).not.toMatch(/needs-review|AI-generated|AI-drafted|not-human-reviewed/i)
  })

  test('module page: entry, excerpt discipline, tabs work', async ({ page }) => {
    const m = LITERATURE_MODULES[0]
    const section = LITERATURE_SECTIONS[0]
    await page.goto(`/literature/${section.slug}/${m.slug}`)
    await expect(page.getByRole('heading', { name: m.title })).toBeVisible()
    await expect(page.getByText('Start here')).toBeVisible()
    await page.getByRole('tab', { name: 'Flashcards' }).click()
    await expect(page.getByRole('button', { name: 'Reveal answer' })).toBeVisible()
    await page.getByRole('button', { name: 'Reveal answer' }).click()
    await expect(page.getByRole('button', { name: 'Good' })).toBeVisible()
    await page.getByRole('tab', { name: 'Quiz' }).click()
    await expect(page.getByText(`Question 1 of ${m.quiz.length}`)).toBeVisible()
    await page.getByRole('tab', { name: 'Practice' }).click()
    await expect(page.getByText(m.practice.title)).toBeVisible()
    // Lecture lives inside Learn, never its own tab; the legacy
    // ?tab=lecture deep link maps to Learn (read).
    await expect(page.getByRole('tab', { name: 'Lecture' })).toHaveCount(0)
    await page.getByRole('tab', { name: 'Learn' }).click()
    await expect(
      page.getByText(/No lecture is published|Short ·/),
    ).toBeVisible()
    await page.goto(`/literature/${section.slug}/${m.slug}?tab=lecture`)
    await expect(page.getByText('Start here')).toBeVisible()
    await expect(
      page.getByText(/No lecture is published|Short ·/),
    ).toBeVisible()
  })

  test('raw externalized corpus JSON is never served', async ({ request }) => {
    for (const path of [
      `/literature-content/${LITERATURE_SECTIONS[0].slug}.json`,
      '/literature-content/nope.json',
    ]) {
      const res = await request.get(path, { maxRedirects: 0 })
      expect(res.status(), path).toBe(404)
    }
  })

  test('unknown section/module 404; wrong section for module 404', async ({
    page,
  }) => {
    const m = LITERATURE_MODULES[0]
    expect((await page.goto('/literature/nope'))?.status()).toBe(404)
    expect(
      (await page.goto(`/literature/${LITERATURE_SECTIONS[1].slug}/${m.slug}`))?.status(),
    ).toBe(404)
  })

  test('phone width: no horizontal overflow on home and module', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 })
    for (const url of [
      '/literature',
      `/literature/${LITERATURE_SECTIONS[0].slug}/${LITERATURE_MODULES[0].slug}`,
    ]) {
      await page.goto(url)
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      )
      expect(overflow, url).toBeLessThanOrEqual(0)
    }
  })
})
