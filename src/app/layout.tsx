import '@/styles/reset.scss'
import '@/styles/globals.scss'
import type { Metadata } from 'next'
import {
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_OG_IMAGE,
  SITE_URL,
} from '@/lib/site'
import { IBM_Plex_Mono, Sora } from 'next/font/google'
import { headers } from 'next/headers'
import SiteChrome from '@/components/StudyChrome/StudyChrome'
import {
  apologeticsHomeHref,
  earthAstronomyHomeHref,
  faithtechHomeHref,
  lifeHomeHref,
  physicsHomeHref,
  biologyBaseHref,
  economicsHomeHref,
  etchHomeHref,
  geographyHomeHref,
  mathHomeHref,
  isApologeticsHost,
  isBiologyHost,
  artHomeHref,
  isArtHost,
  isCookingHost,
  isEarthAstronomyHost,
  isEconomicsHost,
  isEtchHost,
  isGeographyHost,
  isHistoryHost,
  historyHomeHref,
  isMathHost,
  isLiteratureHost,
  isFaithTechHost,
  isLifeHost,
  isPhysicsHost,
  isStudyHost,
  literatureHomeHref,
  isTravelHost,
  isWritingHost,
  mainSiteForHost,
  parentSiteForHost,
  writingHomeHref,
} from '@/lib/study/hosts'
import { SERIES_DEK, SERIES_TITLE } from '@/lib/writing/series'
import { NAV_ENTRIES } from '@/lib/study/sections'
import BackToTop from '@/components/BackToTop/BackToTop'

const PERSONAL_METADATA: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_NAME,
  description: SITE_DESCRIPTION,
  openGraph: {
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
    type: 'website',
    images: [SITE_OG_IMAGE],
  },
  twitter: {
    card: 'summary',
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
    images: [SITE_OG_IMAGE.url],
  },
  icons: {
    icon: [
      { url: '/favicon.ico' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  manifest: '/manifest.webmanifest',
  alternates: {
    // Single canonical domain (SITE_URL = paulpan.net) on both main hosts:
    // identical content, so panpaul.com consolidates SEO signals there
    // instead of splitting them with a per-host canonical. Sitemap agrees.
    canonical: './',
  },
}

export async function generateMetadata(): Promise<Metadata> {
  const host = (await headers()).get('host') ?? ''
  if (isTravelHost(host)) {
    const bare = host.split(':')[0]
    return {
      metadataBase: new URL(`https://${bare}`),
      alternates: { canonical: './' },
      manifest: '/manifest.webmanifest',
      title: 'Travel',
      description: 'Private travel portal.',
      robots: { index: false, follow: false },
      openGraph: { title: 'Travel', type: 'website' },
      twitter: { card: 'summary', title: 'Travel' },
      icons: PERSONAL_METADATA.icons,
    }
  }
  if (isCookingHost(host)) {
    const bare = host.split(':')[0]
    return {
      ...PERSONAL_METADATA,
      metadataBase: new URL(`https://${bare}`),
      // No layout-level canonical: each cooking page names its own
      // (hub, recipe, editor, auth), never the home page (Dec 30 audit).
      alternates: {},
      manifest: '/manifest.webmanifest',
      title: 'Cooking',
      description: 'Recipes, cooked step by step.',
      robots: { index: false, follow: false },
      openGraph: {
        title: 'Cooking',
        description: 'Recipes, cooked step by step.',
        type: 'website',
        images: [SITE_OG_IMAGE],
      },
      twitter: { card: 'summary', title: 'Cooking' },
    }
  }
  if (isWritingHost(host)) {
    const bare = host.split(':')[0]
    return {
      ...PERSONAL_METADATA,
      metadataBase: new URL(`https://${bare}`),
      alternates: { canonical: './' },
      manifest: '/manifest.webmanifest',
      title: `Writing · ${SERIES_TITLE}`,
      description: SERIES_DEK,
      // No robots at layout level for Writing: every Writing page
      // sets its own, and a layout robots tag duplicates the
      // noindex Next injects on 404s.
      openGraph: {
        title: `Writing · ${SERIES_TITLE}`,
        description: SERIES_DEK,
        type: 'website',
        images: [SITE_OG_IMAGE],
      },
      twitter: { card: 'summary', title: `Writing · ${SERIES_TITLE}` },
    }
  }
  if (isEtchHost(host)) {
    const bare = host.split(':')[0]
    return {
      ...PERSONAL_METADATA,
      metadataBase: new URL(`https://${bare}`),
      alternates: { canonical: './' },
      manifest: '/manifest.webmanifest',
      title: 'Etch',
      description: 'Visual microlearning: two-minute diagram-first lessons.',
      robots: { index: false, follow: false },
      openGraph: {
        title: 'Etch',
        description: 'Visual microlearning: two-minute diagram-first lessons.',
        type: 'website',
        images: [SITE_OG_IMAGE],
      },
      twitter: { card: 'summary', title: 'Etch' },
    }
  }
  if (isApologeticsHost(host)) {
    const bare = host.split(':')[0]
    return {
      ...PERSONAL_METADATA,
      metadataBase: new URL(`https://${bare}`),
      alternates: { canonical: './' },
      manifest: '/manifest.webmanifest',
      title: 'Apologetics',
      description:
        'Apologetics training for Christians: steelmanned objections, cited evidence, honest limits, and conversation practice.',
      robots: { index: false, follow: false },
      openGraph: {
        title: 'Apologetics',
        description:
          'Apologetics training for Christians: steelmanned objections, cited evidence, honest limits, and conversation practice.',
        type: 'website',
      },
      twitter: { card: 'summary', title: 'Apologetics' },
    }
  }
  if (isEarthAstronomyHost(host)) {
    const bare = host.split(':')[0]
    return {
      ...PERSONAL_METADATA,
      metadataBase: new URL(`https://${bare}`),
      alternates: { canonical: './' },
      manifest: '/manifest.webmanifest',
      title: 'Earth & Astronomy',
      description:
        'College-depth Earth-system science and astronomy/astrophysics: cited units with diagrams, practice, flashcards, quiz, and lectures.',
      robots: { index: false, follow: false },
      openGraph: {
        title: 'Earth & Astronomy',
        description:
          'College-depth Earth-system science and astronomy/astrophysics: cited units with diagrams, practice, flashcards, quiz, and lectures.',
        type: 'website',
      },
      twitter: { card: 'summary', title: 'Earth & Astronomy' },
    }
  }
  if (isGeographyHost(host)) {
    const bare = host.split(':')[0]
    return {
      ...PERSONAL_METADATA,
      metadataBase: new URL(`https://${bare}`),
      alternates: { canonical: './' },
      manifest: '/manifest.webmanifest',
      title: 'Geography',
      description:
        'College geography: physical, human, and regional geography plus GIS, cartography, and methods, with maps, plans, flashcards, quiz, and lectures.',
      robots: { index: false, follow: false },
      openGraph: {
        title: 'Geography',
        description:
          'College geography with maps as core evidence: plans, flashcards, quiz, practice, and lectures.',
        type: 'website',
      },
      twitter: { card: 'summary', title: 'Geography' },
    }
  }
  if (isHistoryHost(host)) {
    const bare = host.split(':')[0]
    return {
      ...PERSONAL_METADATA,
      metadataBase: new URL(`https://${bare}`),
      alternates: { canonical: './' },
      manifest: '/manifest-history.json',
      title: 'History',
      description:
        'College-level world history, c. 15,000 BCE to 2000: every region, cited study layers, maps, timelines, flashcards, quiz, and source-criticism practice.',
      robots: { index: false, follow: false },
      openGraph: {
        title: 'History',
        description:
          'College-level world history, c. 15,000 BCE to 2000.',
        type: 'website',
      },
      twitter: { card: 'summary', title: 'History' },
    }
  }
  if (isMathHost(host)) {
    const bare = host.split(':')[0]
    return {
      ...PERSONAL_METADATA,
      metadataBase: new URL(`https://${bare}`),
      alternates: {},
      manifest: '/manifest.webmanifest',
      title: 'Math',
      description:
        'University mathematics with plans, flashcards, quiz, and practice from vetted textbooks.',
      robots: { index: false, follow: false },
      openGraph: {
        title: 'Math',
        description:
          'University mathematics with plans, flashcards, quiz, and practice from vetted textbooks.',
        type: 'website',
      },
      twitter: { card: 'summary', title: 'Math' },
    }
  }
  if (isBiologyHost(host)) {
    const bare = host.split(':')[0]
    return {
      ...PERSONAL_METADATA,
      metadataBase: new URL(`https://${bare}`),
      alternates: { canonical: './' },
      manifest: '/manifest.webmanifest',
      title: 'Biology',
      description:
        'College biology from molecules to ecosystems: mechanism-first units with diagrams, flashcards, quiz, practice, and lectures.',
      robots: { index: false, follow: false },
      openGraph: {
        title: 'Biology',
        description:
          'College biology from molecules to ecosystems: mechanism-first units with diagrams, flashcards, quiz, practice, and lectures.',
        type: 'website',
      },
      twitter: { card: 'summary', title: 'Biology' },
    }
  }
  if (isLiteratureHost(host)) {
    const bare = host.split(':')[0]
    return {
      ...PERSONAL_METADATA,
      metadataBase: new URL(`https://${bare}`),
      alternates: {},
      manifest: '/manifest.webmanifest',
      title: 'Literature',
      description:
        "College-level literature across the world's traditions: close reading, form, theory, and criticism in named editions and translations.",
      robots: { index: false, follow: false },
      openGraph: {
        title: 'Literature',
        description:
          "College-level literature across the world's traditions, with plans, flashcards, quiz, practice, and lectures.",
        type: 'website',
      },
      twitter: { card: 'summary', title: 'Literature' },
    }
  }
  if (isArtHost(host)) {
    const bare = host.split(':')[0]
    return {
      ...PERSONAL_METADATA,
      metadataBase: new URL(`https://${bare}`),
      alternates: { canonical: './' },
      manifest: '/manifest.webmanifest',
      title: 'Art',
      description:
        'Visual art as a college survey: seeing, materials, global history, architecture, design and film, studio practice, theory, and museums.',
      robots: { index: false, follow: false },
      openGraph: {
        title: 'Art',
        description:
          'Visual art as a college survey: seeing, materials, global history, architecture, design and film, studio practice, theory, and museums.',
        type: 'website',
      },
      twitter: { card: 'summary', title: 'Art' },
    }
  }
  if (isEconomicsHost(host)) {
    const bare = host.split(':')[0]
    return {
      ...PERSONAL_METADATA,
      metadataBase: new URL(`https://${bare}`),
      alternates: {},
      manifest: '/manifest.webmanifest',
      title: 'Economics & Finance',
      description:
        'Economics and finance from first principles: micro and macro theory, money and banking, and personal finance, with plain-language entries, cited study layers, flashcards, quiz, and practice.',
      robots: { index: false, follow: false },
      openGraph: {
        title: 'Economics & Finance',
        description:
          'Economics and finance from first principles, with cited study layers, flashcards, quiz, and practice.',
        type: 'website',
        images: [SITE_OG_IMAGE],
      },
      twitter: { card: 'summary', title: 'Economics & Finance' },
    }
  }
  if (isFaithTechHost(host)) {
    const bare = host.split(':')[0]
    return {
      ...PERSONAL_METADATA,
      metadataBase: new URL(`https://${bare}`),
      alternates: { canonical: './' },
      manifest: '/manifest.webmanifest',
      title: 'Faith Tech',
      description:
        'Technology in service of the church: theology, Bible software, AI ethics, media, missions, discipleship, privacy, and tentmaking.',
      robots: { index: false, follow: false },
      openGraph: { title: 'Faith Tech', type: 'website' },
      twitter: { card: 'summary', title: 'Faith Tech' },
    }
  }
  if (isPhysicsHost(host)) {
    const bare = host.split(':')[0]
    return {
      ...PERSONAL_METADATA,
      metadataBase: new URL(`https://${bare}`),
      alternates: { canonical: './' },
      manifest: '/manifest.webmanifest',
      title: 'Physics',
      description:
        'College physics from foundations to advanced theory: plain-English entry, derivations, computed diagrams, flashcards, quiz, practice, and lectures.',
      robots: { index: false, follow: false },
      openGraph: {
        title: 'Physics',
        description:
          'College physics from foundations to advanced theory: plain-English entry, derivations, computed diagrams, flashcards, quiz, practice, and lectures.',
        type: 'website',
        images: [SITE_OG_IMAGE],
      },
      twitter: { card: 'summary', title: 'Physics' },
    }
  }
  if (isLifeHost(host)) {
    const bare = host.split(':')[0]
    return {
      ...PERSONAL_METADATA,
      metadataBase: new URL(`https://${bare}`),
      alternates: { canonical: './' },
      manifest: '/manifest.webmanifest',
      title: 'Practical Life',
      description: 'The practical competence of adult life: health, money, home, work, law and safety, relationships, digital life, and life administration, taught in depth with cited sources.',
      openGraph: { title: 'Practical Life', type: 'website' },
      twitter: { card: 'summary', title: 'Practical Life' },
    }
  }
  if (isStudyHost(host)) {
    return {
      ...PERSONAL_METADATA,
      metadataBase: new URL(`https://${host.split(':')[0]}`),
      alternates: { canonical: './' },
      manifest: '/manifest.webmanifest',
      title: 'Study Hub',
      description: `Study Hub: ${NAV_ENTRIES.map((entry) =>
        entry.label.toLowerCase(),
      ).join(', ')} — plans, lectures, flashcards, quiz, and practice.`,
      robots: { index: false, follow: false },
      openGraph: {
        title: 'Study Hub',
        description: `Study Hub: ${NAV_ENTRIES.map((entry) =>
          entry.label.toLowerCase(),
        ).join(', ')}.`,
        type: 'website',
        images: [SITE_OG_IMAGE],
      },
      twitter: {
        card: 'summary',
        title: 'Study Hub',
        images: [SITE_OG_IMAGE.url],
      },
    }
  }
  return PERSONAL_METADATA
}

// Design-system type voices, self-hosted at build time by next/font
// (no runtime Google request). Consumed as CSS variables in
// src/styles/_tokens.scss.
const sora = Sora({
  subsets: ['latin'],
  weight: ['400', '600', '700', '800'],
  variable: '--font-sora',
  display: 'swap',
})

const plexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '600'],
  variable: '--font-plex-mono',
  display: 'swap',
})

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const host = (await headers()).get('host') ?? ''
  return (
    <html lang="en" className={`${sora.variable} ${plexMono.variable}`}>
      <body>
        <a className="skip-link" href="#main-content">
          Skip to main content
        </a>
        <SiteChrome
          studyHost={isStudyHost(host)}
          cookingHost={isCookingHost(host)}
          etchHost={isEtchHost(host)}
          etchHomeHref={etchHomeHref(host)}
          writingHost={isWritingHost(host)}
          writingHomeHref={writingHomeHref(host)}
          apologeticsHost={isApologeticsHost(host)}
          apologeticsHomeHref={apologeticsHomeHref(host)}
          earthAstronomyHost={isEarthAstronomyHost(host)}
          earthAstronomyHomeHref={earthAstronomyHomeHref(host)}
          geographyHost={isGeographyHost(host)}
          geographyHomeHref={geographyHomeHref(host)}
          historyHost={isHistoryHost(host)}
          historyHomeHref={historyHomeHref(host)}
          mathHost={isMathHost(host)}
          mathHomeHref={mathHomeHref(host)}
          biologyHost={isBiologyHost(host)}
          biologyHomeHref={biologyBaseHref(host)}
          literatureHost={isLiteratureHost(host)}
          literatureHomeHref={literatureHomeHref(host)}
          artHost={isArtHost(host)}
          artHomeHref={artHomeHref(host)}
          faithtechHost={isFaithTechHost(host)}
          faithtechHomeHref={faithtechHomeHref(host)}
          lifeHost={isLifeHost(host)}
          lifeHomeHref={lifeHomeHref(host)}
          physicsHost={isPhysicsHost(host)}
          physicsHomeHref={physicsHomeHref(host)}
          economicsHost={isEconomicsHost(host)}
          economicsHomeHref={economicsHomeHref(host)}
          travelHost={isTravelHost(host)}
          parentSite={parentSiteForHost(host)}
          mainSite={mainSiteForHost(host)}
        >
          <div id="main-content" tabIndex={-1}>
            {children}
          </div>
        </SiteChrome>
        <BackToTop />
      </body>
    </html>
  )
}
