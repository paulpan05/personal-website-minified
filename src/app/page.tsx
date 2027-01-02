import type { Metadata } from 'next'
import { headers } from 'next/headers'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import Header from '@/components/Header/Header'
import About from '@/components/About/About'
import Experience from '@/components/Experience/Experience'
import HighlightedProjects from '@/components/HighlightedProjects/HighlightedProjects'
import Surfaces from '@/components/Surfaces/Surfaces'
import StudyGate from '@/components/Study/StudyGate'
import { hubSectionData } from '@/components/Study/hub-sections'
// One root route serves every surface host; each surface home is
// imported only inside its host branch below, so a study visit
// never downloads apologetics/etch/cooking/writing/travel chunks
// (F-32). Top-level dynamic() declarations preload every branch.
import { getIdentity } from '@/lib/travel/auth'
import { loadPortalData } from '@/lib/travel/data-server'
import { writingIndexMetadata } from '@/lib/writing/metadata'
import { listRecipeSummaries } from '@/lib/cooking/recipes-server'
import {
  isApologeticsHost,
  isBiologyHost,
  isArtHost,
  isCookingHost,
  isEarthAstronomyHost,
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
  isTravelHost,
  isWritingHost,
  isUnregisteredSubdomainHost,
  notLiveSurfaceForHost,
} from '@/lib/study/hosts'
import { NAV_ENTRIES } from '@/lib/study/sections'
import { studyMetadata } from '@/lib/study/page-meta'

export const dynamic = 'force-dynamic'

export async function generateMetadata(): Promise<Metadata> {
  const host = (await headers()).get('host') ?? ''
  const notLive = notLiveSurfaceForHost(host)
  if (notLive) {
    return {
      title: `Not live yet · ${notLive.label}`,
      description: 'This site has not launched yet.',
      robots: { index: false, follow: false },
    }
  }
  if (isTravelHost(host)) {
    // Bare title only: no trip details in metadata, ever.
    return {
      title: 'Travel',
      description: 'Private travel portal.',
      robots: { index: false, follow: false },
    }
  }
  if (isCookingHost(host)) {
    return {
      title: 'Cooking',
      description: 'Recipes, cooked step by step.',
      alternates: { canonical: '/' },
      openGraph: {
        title: 'Cooking',
        description: 'Recipes, cooked step by step.',
        type: 'website',
        url: '/',
      },
      twitter: { card: 'summary', title: 'Cooking' },
      robots: { index: false, follow: false },
    }
  }
  if (isWritingHost(host)) {
    return writingIndexMetadata(host)
  }
  if (isApologeticsHost(host)) {
    return {
      title: 'Apologetics',
      description:
        'Apologetics training for Christians: argument-shaped units, flashcards, quiz, and practice judged on accuracy and gentleness.',
      robots: { index: false, follow: false },
    }
  }
  if (isEarthAstronomyHost(host)) {
    return {
      title: 'Earth & Astronomy',
      description:
        'College-depth Earth-system science and astronomy/astrophysics: cited units with diagrams, practice, flashcards, quiz, and lectures.',
      robots: { index: false, follow: false },
      alternates: { canonical: '/' },
      openGraph: {
        title: 'Earth & Astronomy',
        description:
          'College-depth Earth-system science and astronomy/astrophysics.',
        type: 'website',
      },
      twitter: { card: 'summary', title: 'Earth & Astronomy' },
    }
  }
  if (isFaithTechHost(host)) {
    return {
      title: 'Faith Tech',
      description:
        'Technology in service of the church: theology, Bible software, AI ethics, media, missions, discipleship, privacy, and tentmaking.',
      robots: { index: false, follow: false },
    }
  }
  if (isLifeHost(host)) {
    return {
      title: 'Practical Life',
      description: 'The practical competence of adult life: health, money, home, work, law and safety, relationships, digital life, and life administration, taught in depth with cited sources.',
      alternates: { canonical: '/' },
    }
  }
  if (isGeographyHost(host)) {
    return {
      title: 'Geography',
      description:
        'College geography: physical, human, and regional geography plus GIS, cartography, and methods, with maps, plans, flashcards, quiz, and lectures.',
      robots: { index: false, follow: false },
    }
  }
  if (isBiologyHost(host)) {
    return {
      title: 'Biology',
      description:
        'College biology from molecules to ecosystems: mechanism-first units with diagrams, flashcards, quiz, practice, and lectures.',
      robots: { index: false, follow: false },
    }
  }
  if (isHistoryHost(host)) {
    return {
      title: 'History',
      description:
        'College-level world history, c. 15,000 BCE to 2000: every region, cited study layers, maps, timelines, flashcards, quiz, and source-criticism practice.',
      robots: { index: false, follow: false },
    }
  }
  if (isLiteratureHost(host)) {
    return {
      title: 'Literature',
      description:
        "College-level literature across the world's traditions: close reading, form, theory, and criticism, with plans, flashcards, quiz, practice, and lectures.",
      robots: { index: false, follow: false },
    }
  }
  if (isArtHost(host)) {
    return {
      title: 'Art',
      description:
        'Visual art as a college survey: seeing, materials, global history, architecture, design and film, studio practice, theory, and museums.',
      robots: { index: false, follow: false },
    }
  }
  if (isPhysicsHost(host)) {
    return {
      title: 'Physics',
      description:
        'College physics from foundations to advanced theory: plain-English entry, derivations, computed diagrams, flashcards, quiz, practice, and lectures.',
      robots: { index: false, follow: false },
      alternates: { canonical: '/' },
      openGraph: {
        title: 'Physics',
        description:
          'College physics from foundations to advanced theory: plain-English entry, derivations, computed diagrams, flashcards, quiz, practice, and lectures.',
        type: 'website',
      },
      twitter: { card: 'summary', title: 'Physics' },
    }
  }
  if (isEtchHost(host)) {
    return {
      title: 'Etch',
      description: 'Visual microlearning: two-minute diagram-first lessons.',
      robots: { index: false, follow: false },
      alternates: { canonical: '/' },
      openGraph: {
        title: 'Etch',
        description: 'Visual microlearning: two-minute diagram-first lessons.',
        type: 'website',
      },
      twitter: { card: 'summary', title: 'Etch' },
    }
  }
  if (isMathHost(host)) {
    const { mathHubMetadata } = await import('@/lib/math/page-meta')
    return mathHubMetadata()
  }
  if (isEconomicsHost(host)) {
    return studyMetadata({
      title: 'Economics & Finance',
      description:
        'Economics and finance from first principles: micro and macro theory, money and banking, and personal finance, with plain-language entries, cited study layers, flashcards, quiz, and practice.',
      path: '/',
    })
  }
  if (isStudyHost(host)) {
    return studyMetadata({
      title: 'Study Hub',
      description: `Study Hub: ${NAV_ENTRIES.map((entry) =>
        entry.label.toLowerCase(),
      ).join(', ')}.`,
      path: '/',
    })
  }
  return {}
}

/**
 * One root route, six hosts: writing subdomains serve the Writing
 * series index, apologetics subdomains the apologetics home,
 * cooking subdomains the cooking hub, etch
 * subdomains the Etch home, study subdomains the study hub, main
 * hosts the homepage.
 */
export default async function Home() {
  const requestHeaders = await headers()
  const host = requestHeaders.get('host') ?? ''
  // Not-live surface hosts and unregistered subdomains must not
  // fall through to the apex homepage: honest 404, never an
  // apex-200 mask. Middleware answers first; this guard holds if
  // its host check is ever dropped.
  if (notLiveSurfaceForHost(host) || isUnregisteredSubdomainHost(host))
    notFound()
  if (isTravelHost(host)) {
    const identity = await getIdentity(requestHeaders)
    const { TravelBlocked, TravelHome, TravelUnavailable } =
      await import('@/components/Travel/TravelApp')
    if (!identity || identity.role !== 'owner') return <TravelBlocked />
    const result = await loadPortalData(identity)
    if (!result.ok) return <TravelUnavailable error={result.error} />
    return <TravelHome identity={identity} data={result.data} />
  }
  if (isWritingHost(host)) {
    const { WritingIndex } = await import('@/components/Writing/WritingApp')
    return <WritingIndex host={host} />
  }
  if (isApologeticsHost(host)) {
    const { ApologeticsHome } =
      await import('@/components/Apologetics/ApologeticsApp')
    const { apologeticsHomeData } = await import('@/lib/apologetics/view')
    return <ApologeticsHome homeHref="/" data={await apologeticsHomeData()} />
  }
  if (isEarthAstronomyHost(host)) {
    const { EarthAstronomyHub } =
      await import('@/components/EarthAstronomy/EarthAstronomyApp')
    const { parentSiteForHost } = await import('@/lib/study/hosts')
    return (
      <EarthAstronomyHub
        basePath=""
        sitesHubHref={parentSiteForHost(host).href}
      />
    )
  }
  if (isGeographyHost(host)) {
    const { GeographyHub } =
      await import('@/components/Geography/GeographyApp')
    return <GeographyHub homeHref="/" />
  }
  if (isBiologyHost(host)) {
    const { BiologyHome } = await import('@/components/Biology/BiologyApp')
    const { biologyHomeData } = await import('@/lib/biology/registry')
    return <BiologyHome base="/" data={biologyHomeData()} />
  }
  if (isHistoryHost(host)) {
    const { HistoryHome } =
      await import('@/components/History/HistoryApp')
    const { historyHomeData } = await import('@/lib/history/view')
    return <HistoryHome homeHref="/" data={historyHomeData()} />
  }
  if (isLiteratureHost(host)) {
    const { LiteratureHome } =
      await import('@/components/Literature/LiteratureApp')
    const { literatureHomeData } = await import('@/lib/literature/view')
    return <LiteratureHome homeHref="/" data={literatureHomeData()} />
  }
  if (isArtHost(host)) {
    const { ArtHub } = await import('@/components/Art/ArtHub')
    return <ArtHub homeHref="/" />
  }
  if (isFaithTechHost(host)) {
    const { FaithTechHome } = await import('@/components/FaithTech/FaithTechApp')
    const { FAITHTECH_SECTIONS, FAITHTECH_SUMMARIES, ROLE_PATHS, rolePathUnits } =
      await import('@/lib/faithtech/content')
    return (
      <FaithTechHome homeHref="/" sections={FAITHTECH_SECTIONS} units={FAITHTECH_SUMMARIES}
        rolePaths={ROLE_PATHS.map((r) => ({ ...r, units: rolePathUnits(r.sections) }))} />
    )
  }
  if (isPhysicsHost(host)) {
    const { PhysicsHome } = await import('@/components/Physics/PhysicsHome')
    return <PhysicsHome homeHref="/" />
  }
  if (isLifeHost(host)) {
    const { LifeHome } = await import('@/components/Life/LifeApp')
    const { LIFE_SUMMARIES, LIFE_TRACKS } = await import('@/lib/life/content')
    return <LifeHome homeHref="/" tracks={LIFE_TRACKS} modules={LIFE_SUMMARIES} />
  }
  if (isEtchHost(host)) {
    const { EtchHome } = await import('@/components/Etch/EtchApp')
    return <EtchHome />
  }
  if (isCookingHost(host)) {
    const { default: CookingHub } =
      await import('@/components/Cooking/CookingHub')
    return <CookingHub initial={await listRecipeSummaries()} />
  }
  if (isMathHost(host)) {
    const { MathHub } = await import('@/components/Math/MathApp')
    return <MathHub basePath="" />
  }
  if (isEconomicsHost(host)) {
    const { default: EconomicsHub } =
      await import('@/components/Economics/EconomicsHub')
    return (
      <StudyGate title="Economics & Finance" intro={null}>
        <EconomicsHub />
      </StudyGate>
    )
  }
  if (isStudyHost(host)) {
    const { default: StudyHub, StudyHubIntro } =
      await import('@/components/Study/StudyHub')
    return (
      <StudyGate
        title="Study Hub"
        intro={
          <>
            <p>
              Study sections with plans, lecture videos, flashcards,
              quiz, and practice, each built from named sources
              (textbooks, papers, RFCs, official documentation) with
              citations on the claims. Everything is open to browse
              and study without an account.
            </p>
            <StudyHubIntro />
          </>
        }
      >
        <StudyHub data={hubSectionData()} />
      </StudyGate>
    )
  }
  return (
    <>
      <Header />
      <main className="content">
        <About />
        <Experience />
        <HighlightedProjects />
        <Surfaces host={host} />
      </main>
    </>
  )
}
