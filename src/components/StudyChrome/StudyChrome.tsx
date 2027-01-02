'use client'

import Link from 'next/link'
import { usePathname, useSearchParams } from 'next/navigation'
import { Suspense, useEffect, useRef, useState } from 'react'
import SiteNav from '@/components/SiteNav/SiteNav'
import SiteFooter from '@/components/SiteFooter/SiteFooter'
import { WRITING_PIECES } from '@/lib/writing/series'
import { safeNextPath } from '@/lib/study/next-path'
import type { MainSite, ParentSite } from '@/lib/study/hosts'
import {
  NAV_ENTRIES,
  activeNavEntry,
  groupNavEntries,
  navLayout,
  type NavEntry,
} from '@/lib/study/sections'
import {
  LIVE_ECONOMICS_SECTIONS,
  economicsSectionRoute,
} from '@/lib/economics/sections'

/**
 * Config-driven surface chrome (UI parity fix, Jan 2 2027).
 *
 * Every surface used to hand-roll its own Nav/Footer pair in this
 * file (~2,200 lines, 17 near-copies), which is how the drift the
 * Jan 1 audit found happened: Economics inlined all 16 sections
 * (309px header, no More collapse), Apologetics' footer dropped
 * Units, Geography/Earth said "Hub" where siblings say "Sections",
 * Literature's Plans link pointed at a nonexistent #plans anchor,
 * Etch/Writing details showed no active pill, Physics lit Sections
 * and Constants at once, Writing put Privacy in the top nav, and
 * Life's footer cross-linked Study. Now one SurfaceNav/SurfaceFooter
 * renders every surface from the ChromeConfig table below, so the
 * standard is structural:
 *
 * - brand pill left (active on the surface home), section links,
 *   optional grouped "More ▾" overflow (Study, Economics), Sign in /
 *   Account, muted mono "Sites Hub ↗" right; phone Menu ▾ collapses
 *   the links, Sign in stays exposed.
 * - footer mirrors the nav links (Study: every section in nav
 *   order; Economics: Sections, its 16 live in More), then Privacy
 *   (footer-only on every surface), then Sites Hub ↗.
 * - exactly the section a detail page belongs to carries the
 *   active pill.
 *
 * Intentional exceptions, named: Writing has no account (no auth
 * surface) and its phone Menu lists the published pieces; Travel
 * has no account or Privacy (Cloudflare Access portal, hidden);
 * the apex keeps its own SiteNav/SiteFooter (five-link footer,
 * owner Jan 1 2027 — no Privacy there by that rule).
 */

interface ChromeLink {
  label: string
  href: string
  active?: boolean
  /** Extra class, e.g. Writing's menu-only piece links. */
  className?: string
}

export const SURFACE_CHROME = { economics: { navCollapse: 'more' } } as const;

interface ChromeConfig {
  /** Class/id stem: `<id>-nav`, `<id>-footer`, `<id>-nav-menu`. */
  id: string
  brand: string
  brandHref: string
  ariaLabel: string
  links: ChromeLink[]
  /** Grouped overflow behind "More ▾", after the primary links. */
  more?: Array<{ group: string; links: ChromeLink[] }>
  /** Rendered after links/More, before Account (Writing pieces). */
  extraLinks?: ChromeLink[]
  account: boolean
  /** Footer links before Privacy + Sites Hub. */
  footerLinks: ChromeLink[]
  /** Footer Privacy href; null = no Privacy link (Travel). */
  privacyHref: string | null
}

/** Routes that only exist on cooking-serving hosts. */
function isCookingRoute(pathname: string): boolean {
  return pathname === '/recipes' || pathname.startsWith('/recipes/')
}

/**
 * Routes that only exist on etch-serving hosts: the daily quiz and
 * two-segment lesson paths (/finance/compounding). Known study and
 * cooking prefixes are excluded so their routes keep their chrome
 * on localhost/previews.
 */
function isEtchRoute(pathname: string): boolean {
  if (pathname === '/quiz' || pathname === '/etch') return true
  const match = pathname.match(/^\/([a-z0-9-]+)\/[a-z0-9-]+$/)
  if (!match) return false
  return ![
    'system-design',
    'dsa',
    'leadership',
    'gpu',
    'ai-engineering',
    'mobile',
    'reliability',
    'distributed-deep',
    'library',
    'recipes',
    'writing',
    'apologetics',
    'geography',
    'history',
    'math',
    'biology',
    'literature',
    'art',
    'faithtech',
    'life',
    'earth-astronomy',
    'physics',
    'economics',
    'destinations',
    'knowledge',
    'source-packs',
  ].includes(match[1])
}

function isWritingRoute(pathname: string): boolean {
  return pathname === '/writing' || pathname.startsWith('/writing/')
}

function isApologeticsRoute(pathname: string): boolean {
  return pathname === '/apologetics' || pathname.startsWith('/apologetics/')
}

function isEarthAstronomyRoute(pathname: string): boolean {
  return (
    pathname === '/earth-astronomy' ||
    pathname.startsWith('/earth-astronomy/')
  )
}

function isGeographyRoute(pathname: string): boolean {
  return pathname === '/geography' || pathname.startsWith('/geography/')
}

function isBiologyRoute(pathname: string): boolean {
  return pathname === '/biology' || pathname.startsWith('/biology/')
}

function isHistoryRoute(pathname: string): boolean {
  return pathname === '/history' || pathname.startsWith('/history/')
}

function isLiteratureRoute(pathname: string): boolean {
  return pathname === '/literature' || pathname.startsWith('/literature/')
}

function isArtRoute(pathname: string): boolean {
  return pathname === '/art' || pathname.startsWith('/art/')
}

function isFaithTechRoute(pathname: string): boolean {
  return pathname === '/faithtech' || pathname.startsWith('/faithtech/')
}

function isLifeRoute(pathname: string): boolean {
  return pathname === '/life' || pathname.startsWith('/life/')
}

function isPhysicsRoute(pathname: string): boolean {
  return pathname === '/physics' || pathname.startsWith('/physics/')
}

function isEconomicsRoute(pathname: string): boolean {
  return pathname === '/economics' || pathname.startsWith('/economics/')
}

function isMathRoute(pathname: string): boolean {
  return pathname === '/math' || pathname.startsWith('/math/')
}

function isTravelRoute(pathname: string): boolean {
  return (
    pathname === '/travel' ||
    pathname === '/knowledge' ||
    pathname === '/source-packs' ||
    pathname === '/destinations' ||
    pathname.startsWith('/destinations/')
  )
}

/** Shared auth routes; they light no section pill. */
const AUTH_ROUTES = [
  '/sign-in',
  '/sign-up',
  '/forgot-password',
  '/reset-password',
  '/verify-email',
  '/account',
  '/privacy',
]

function isStudyRoute(pathname: string): boolean {
  return (
    AUTH_ROUTES.includes(pathname) ||
    NAV_ENTRIES.some(
      (entry) =>
        pathname === entry.route || pathname.startsWith(`${entry.route}/`),
    )
  )
}

/**
 * Exactly one Study entry is active: the longest matching route
 * (activeNavEntry), so a nested entry (platforms under its
 * concepts section) does not also light its parent pill.
 */
function isStudyEntryActive(pathname: string, entry: NavEntry): boolean {
  return activeNavEntry(pathname)?.route === entry.route
}

/** Sign-in link carrying the full current path + query as `next`.
 * On an auth page it never nests itself: the page's own `next` is
 * reused, else plain /sign-in. */
function SignInLink() {
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const query = searchParams.toString()
  const next = AUTH_ROUTES.includes(pathname)
    ? safeNextPath(searchParams.get('next'))
    : query
      ? `${pathname}?${query}`
      : pathname
  return (
    <Link
      href={next ? `/sign-in?next=${encodeURIComponent(next)}` : '/sign-in'}
    >
      Sign in
    </Link>
  )
}

function AccountLink() {
  const [signedIn, setSignedIn] = useState<boolean | null>(null)
  useEffect(() => {
    void (async () => {
      try {
        const res = await fetch('/api/auth/get-session')
        const body = (await res.json().catch(() => null)) as {
          user?: unknown
        } | null
        setSignedIn(Boolean(res.ok && body?.user))
      } catch {
        setSignedIn(false)
      }
    })()
  }, [])
  // Rendered in SSR/no-JS output as Sign in and pinned outside the
  // phone Menu (no `collapsible`); swaps to Account once the
  // session check lands. Sign-in carries the current page as `next`.
  return signedIn ? (
    <Link href="/account">Account</Link>
  ) : (
    <Suspense fallback={<Link href="/sign-in">Sign in</Link>}>
      <SignInLink />
    </Suspense>
  )
}

/**
 * Overflow links ("More ▾") grouped by label, so the bar stays
 * bounded as sections are added (Study's grouped overflow,
 * Economics' 16 sections). Desktop: dropdown panel. Mobile (inside
 * the Menu panel): group labels + links render inline, no nested
 * toggle — see .study-nav-more rules in _components.scss. The
 * toggle carries the active pill when a More link is current.
 */
function MoreLinks({
  groups,
  pathname,
  onNavigate,
}: {
  groups: NonNullable<ChromeConfig['more']>
  pathname: string
  onNavigate: () => void
}) {
  const [open, setOpen] = useState(false)
  const [openPathname, setOpenPathname] = useState(pathname)
  const rootRef = useRef<HTMLSpanElement>(null)
  if (pathname !== openPathname) {
    setOpenPathname(pathname)
    setOpen(false)
  }
  useEffect(() => {
    if (!open) return
    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false)
    }
    document.addEventListener('pointerdown', onPointerDown)
    return () => document.removeEventListener('pointerdown', onPointerDown)
  }, [open])
  const overflowActive = groups.some((group) =>
    group.links.some((link) => link.active),
  )
  return (
    <span
      ref={rootRef}
      className={`study-nav-more collapsible${open ? ' open' : ''}`}
      onKeyDown={(event) => {
        if (event.key === 'Escape') setOpen(false)
      }}
    >
      <button
        type="button"
        className={`study-nav-more-toggle${overflowActive ? ' active' : ''}`}
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => setOpen((value) => !value)}
      >
        More <span aria-hidden="true">▾</span>
      </button>
      <span className="study-nav-more-panel">
        {groups.map(({ group, links }) => (
          <span key={group} className="study-nav-more-group">
            <span className="study-nav-more-group-label">{group}</span>
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={link.active ? 'page' : undefined}
                className={link.active ? 'active' : undefined}
                onClick={() => {
                  setOpen(false)
                  onNavigate()
                }}
              >
                {link.label}
              </Link>
            ))}
          </span>
        ))}
      </span>
    </span>
  )
}

function NavLink({ link }: { link: ChromeLink }) {
  return (
    <Link
      href={link.href}
      aria-current={link.active ? 'page' : undefined}
      className={
        [link.active ? 'active' : '', 'collapsible', link.className ?? '']
          .join(' ')
          .trim() || undefined
      }
    >
      {link.label}
    </Link>
  )
}

function SurfaceNav({
  config,
  parentSite,
  pathname,
}: {
  config: ChromeConfig
  parentSite: ParentSite
  pathname: string
}) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [menuPathname, setMenuPathname] = useState(pathname)
  if (pathname !== menuPathname) {
    setMenuPathname(pathname)
    setMenuOpen(false)
  }
  const homeActive = pathname === config.brandHref
  return (
    <nav
      className={`site-nav study-nav${config.id === 'study' ? '' : ` ${config.id}-nav`}`}
      aria-label={config.ariaLabel}
      onKeyDown={(event) => {
        if (event.key === 'Escape') setMenuOpen(false)
      }}
    >
      <Link
        href={config.brandHref}
        className={`site-wordmark${homeActive ? ' active' : ''}`}
        aria-current={homeActive ? 'page' : undefined}
      >
        {config.brand}
      </Link>
      <span
        id={`${config.id}-nav-menu`}
        className={`site-links${menuOpen ? ' open' : ''}`}
        onClick={() => setMenuOpen(false)}
      >
        {config.links.map((link) => (
          <NavLink key={`${link.label}:${link.href}`} link={link} />
        ))}
        {config.more ? (
          <MoreLinks
            groups={config.more}
            pathname={pathname}
            onNavigate={() => setMenuOpen(false)}
          />
        ) : null}
        {(config.extraLinks ?? []).map((link) => (
          <NavLink key={`${link.label}:${link.href}`} link={link} />
        ))}
        {config.account ? <AccountLink /> : null}
        <a className="study-external collapsible" href={parentSite.href}>
          {parentSite.hubLabel} <span aria-hidden="true">↗</span>
        </a>
      </span>
      <button
        type="button"
        className="nav-toggle"
        aria-expanded={menuOpen}
        aria-controls={`${config.id}-nav-menu`}
        onClick={() => setMenuOpen((open) => !open)}
      >
        Menu <span aria-hidden="true">▾</span>
      </button>
    </nav>
  )
}

function SurfaceFooter({
  config,
  parentSite,
}: {
  config: ChromeConfig
  parentSite: ParentSite
}) {
  return (
    <footer
      className={`site-footer study-footer${config.id === 'study' ? '' : ` ${config.id}-footer`}`}
    >
      <Link
        href={config.brandHref}
        className="site-wordmark"
        aria-label={`${config.brand} home`}
      >
        {config.brand}
      </Link>
      <nav className="site-links" aria-label={`${config.ariaLabel} footer`}>
        {config.footerLinks.map((link) => (
          <Link key={`${link.label}:${link.href}`} href={link.href}>
            {link.label}
          </Link>
        ))}
        {config.privacyHref ? (
          <Link href={config.privacyHref}>Privacy</Link>
        ) : null}
        <a href={parentSite.href}>
          {parentSite.hubLabel} <span aria-hidden="true">↗</span>
        </a>
      </nav>
    </footer>
  )
}

export interface SiteChromeProps {
  studyHost: boolean
  cookingHost: boolean
  etchHost: boolean
  /** Etch home for this host: `/` on etch hosts, `/etch` on previews. */
  etchHomeHref: string
  writingHost: boolean
  /** Writing home: `/` on writing hosts, `/writing` on previews. */
  writingHomeHref: string
  apologeticsHost: boolean
  /** Apologetics home: `/` on its hosts, `/apologetics` on previews. */
  apologeticsHomeHref: string
  earthAstronomyHost: boolean
  /** Earth/Astronomy home: `/` on its hosts, `/earth-astronomy` on previews. */
  earthAstronomyHomeHref: string
  geographyHost: boolean
  /** Geography home: `/` on its hosts, `/geography` on previews. */
  geographyHomeHref: string
  historyHost: boolean
  /** History home: `/` on its hosts, `/history` on previews. */
  historyHomeHref: string
  mathHost: boolean
  /** Math home: `/` on its hosts, `/math` on previews. */
  mathHomeHref: string
  biologyHost: boolean
  /** Biology hub: `/` on its hosts, `/biology` on previews. */
  biologyHomeHref: string
  literatureHost: boolean
  /** Literature home: `/` on its hosts, `/literature` on previews. */
  literatureHomeHref: string
  artHost: boolean
  /** Art home: `/` on its hosts, `/art` on previews. */
  artHomeHref: string
  faithtechHost: boolean
  faithtechHomeHref: string
  lifeHost: boolean
  lifeHomeHref: string
  physicsHost: boolean
  /** Physics home: `/` on its hosts, `/physics` on previews. */
  physicsHomeHref: string
  economicsHost: boolean
  /** Economics home: `/` on its hosts, `/economics` on previews. */
  economicsHomeHref: string
  /** Travel portal host: private chrome, no main-site listing. */
  travelHost: boolean
  parentSite: ParentSite
  mainSite: MainSite
  children: React.ReactNode
}

/**
 * The chrome config for the surface serving this host/path, or
 * null for the apex personal chrome. On localhost and Workers
 * previews (which serve every app) the route decides; on real
 * hosts the host prop decides and app routes 404 elsewhere, so
 * route alone is a safe signal there. Shared auth routes follow
 * the host (study chrome on localhost, where the host cannot tell
 * them apart).
 */
function chromeConfig(
  props: SiteChromeProps,
  pathname: string,
): ChromeConfig | null {
  const p = pathname
  const auth = AUTH_ROUTES.includes(p)
  const under = (prefix: string) =>
    p === prefix || p.startsWith(`${prefix}/`)
  // Detail pages on root-relative surfaces (math/biology/earth
  // sections live at /<section> on their own hosts, under the
  // preview prefix elsewhere): anything but home/auth is a detail.
  const rootRelativeDetail = (homeHref: string, previewPrefix: string) =>
    homeHref === '/'
      ? p !== '/' && !auth
      : p.startsWith(`${previewPrefix}/`)

  if (props.travelHost || isTravelRoute(p)) {
    const links: ChromeLink[] = [
      {
        label: 'Destinations',
        href: '/',
        active: p === '/' || p.startsWith('/destinations/'),
      },
      { label: 'Knowledge', href: '/knowledge', active: p === '/knowledge' },
      {
        label: 'Source packs',
        href: '/source-packs',
        active: p === '/source-packs',
      },
    ]
    return {
      id: 'travel',
      brand: 'Travel',
      brandHref: '/',
      ariaLabel: 'Travel',
      links,
      // No account/sign-in: identity is Cloudflare Access, not the
      // shared Better Auth surface. No Privacy page on the portal.
      account: false,
      footerLinks: links,
      privacyHref: null,
    }
  }

  if (props.cookingHost || isCookingRoute(p)) {
    const addActive = p === '/recipes/new'
    const links: ChromeLink[] = [
      {
        label: 'Recipes',
        href: '/',
        active: p === '/' || (p.startsWith('/recipes/') && !addActive),
      },
      { label: 'Add recipe', href: '/recipes/new', active: addActive },
    ]
    return {
      id: 'cooking',
      brand: 'Cooking',
      brandHref: '/',
      ariaLabel: 'Cooking',
      links,
      account: true,
      footerLinks: links,
      privacyHref: '/privacy',
    }
  }

  if (props.writingHost || isWritingRoute(p)) {
    const home = props.writingHomeHref
    const privacyHref = home === '/' ? '/privacy' : `${home}/privacy`
    const links: ChromeLink[] = [
      {
        label: 'Series',
        href: home,
        // Article details light Series (desktop has no other pill).
        active: p !== privacyHref && (home === '/' ? true : under(home)),
      },
    ]
    return {
      id: 'writing',
      brand: 'Writing',
      brandHref: home,
      ariaLabel: 'Writing',
      links,
      // Piece links make the phone Menu useful (it previously
      // revealed only the Series link the wordmark already
      // provides). Hidden on desktop, where the index lists every
      // piece; shown as 44px rows in the open menu.
      extraLinks: WRITING_PIECES.filter(
        (piece) => piece.status === 'published',
      ).map((piece) => {
        const href = home === '/' ? `/${piece.slug}` : `${home}/${piece.slug}`
        return {
          label: piece.title,
          href,
          active: p === href,
          className: 'writing-nav-piece',
        }
      }),
      // No sign-in/account link: Writing has no auth surface.
      account: false,
      footerLinks: links,
      privacyHref,
    }
  }

  if (props.lifeHost || isLifeRoute(p)) {
    const home = props.lifeHomeHref
    const links: ChromeLink[] = [
      {
        label: 'Tracks',
        href: home,
        active:
          p === home ||
          (under('/life') && p !== '/life/review' && p !== '/life/sources'),
      },
      { label: 'Review', href: '/life/review', active: p === '/life/review' },
      {
        label: 'Sources',
        href: '/life/sources',
        active: p === '/life/sources',
      },
    ]
    return {
      id: 'life',
      brand: 'Practical Life',
      brandHref: home,
      ariaLabel: 'Practical Life',
      links,
      account: true,
      footerLinks: links,
      privacyHref: '/privacy',
    }
  }

  if (props.faithtechHost || isFaithTechRoute(p)) {
    const home = props.faithtechHomeHref
    const links: ChromeLink[] = [
      {
        label: 'Sections',
        href: home,
        active:
          p === home ||
          (under('/faithtech') &&
            p !== '/faithtech/glossary' &&
            p !== '/faithtech/sources'),
      },
      {
        label: 'Glossary',
        href: '/faithtech/glossary',
        active: p === '/faithtech/glossary',
      },
      {
        label: 'Sources',
        href: '/faithtech/sources',
        active: p === '/faithtech/sources',
      },
    ]
    return {
      id: 'faithtech',
      brand: 'Faith Tech',
      brandHref: home,
      ariaLabel: 'Faith Tech',
      links,
      account: true,
      footerLinks: links,
      privacyHref: '/privacy',
    }
  }

  if (props.physicsHost || isPhysicsRoute(p)) {
    const home = props.physicsHomeHref
    const links: ChromeLink[] = [
      {
        label: 'Sections',
        href: home,
        // Constants/Sources light only themselves, not Sections too.
        active:
          p === home ||
          (/^\/physics\/[^/]+/.test(p) &&
            p !== '/physics/constants' &&
            p !== '/physics/sources'),
      },
      {
        label: 'Constants',
        href: '/physics/constants',
        active: p === '/physics/constants',
      },
      {
        label: 'Sources',
        href: '/physics/sources',
        active: p === '/physics/sources',
      },
    ]
    return {
      id: 'physics',
      brand: 'Physics',
      brandHref: home,
      ariaLabel: 'Physics',
      links,
      account: true,
      footerLinks: links,
      privacyHref: '/privacy',
    }
  }

  if (props.apologeticsHost || isApologeticsRoute(p)) {
    const home = props.apologeticsHomeHref
    const links: ChromeLink[] = [
      { label: 'Tracks', href: home, active: p === home },
      {
        label: 'Units',
        href: `${home}#units`,
        active: p.startsWith('/apologetics/'),
      },
    ]
    return {
      id: 'apologetics',
      brand: 'Apologetics',
      brandHref: home,
      ariaLabel: 'Apologetics',
      links,
      account: true,
      footerLinks: links,
      privacyHref: '/privacy',
    }
  }

  if (props.earthAstronomyHost || isEarthAstronomyRoute(p)) {
    const home = props.earthAstronomyHomeHref
    const links: ChromeLink[] = [
      {
        label: 'Sections',
        href: home,
        active:
          p === home || rootRelativeDetail(home, '/earth-astronomy'),
      },
      { label: 'Earth', href: `${home}#earth` },
      { label: 'Astronomy', href: `${home}#astronomy` },
    ]
    return {
      id: 'earth-astronomy',
      brand: 'Earth & Astronomy',
      brandHref: home,
      ariaLabel: 'Earth and Astronomy',
      links,
      account: true,
      footerLinks: links,
      privacyHref: '/privacy',
    }
  }

  if (props.geographyHost || isGeographyRoute(p)) {
    const home = props.geographyHomeHref
    const links: ChromeLink[] = [
      {
        label: 'Sections',
        href: home,
        active: p === home || p.startsWith('/geography/'),
      },
    ]
    return {
      id: 'geography',
      brand: 'Geography',
      brandHref: home,
      ariaLabel: 'Geography',
      links,
      account: true,
      footerLinks: links,
      privacyHref: '/privacy',
    }
  }

  if (props.historyHost || isHistoryRoute(p)) {
    const home = props.historyHomeHref
    const links: ChromeLink[] = [
      {
        label: 'Sections',
        href: home,
        active:
          p === home ||
          (p.startsWith('/history/') && p !== '/history/review'),
      },
      {
        label: 'Review',
        href: '/history/review',
        active: p === '/history/review',
      },
    ]
    return {
      id: 'history',
      brand: 'History',
      brandHref: home,
      ariaLabel: 'History',
      links,
      account: true,
      footerLinks: links,
      privacyHref: '/privacy',
    }
  }

  if (props.mathHost || isMathRoute(p)) {
    const home = props.mathHomeHref
    const links: ChromeLink[] = [
      {
        label: 'Sections',
        href: home,
        active: p === home || rootRelativeDetail(home, '/math'),
      },
    ]
    return {
      id: 'math',
      brand: 'Math',
      brandHref: home,
      ariaLabel: 'Math',
      links,
      account: true,
      footerLinks: links,
      privacyHref: '/privacy',
    }
  }

  if (props.biologyHost || isBiologyRoute(p)) {
    const home = props.biologyHomeHref
    const links: ChromeLink[] = [
      {
        label: 'Sections',
        href: home,
        active: p === home || rootRelativeDetail(home, '/biology'),
      },
    ]
    return {
      id: 'biology',
      brand: 'Biology',
      brandHref: home,
      ariaLabel: 'Biology',
      links,
      account: true,
      footerLinks: links,
      privacyHref: '/privacy',
    }
  }

  if (props.literatureHost || isLiteratureRoute(p)) {
    const home = props.literatureHomeHref
    // No Plans link: it pointed at a #plans anchor that does not
    // exist on the Literature home (dead link, Jan 1 audit).
    const links: ChromeLink[] = [
      {
        label: 'Sections',
        href: home,
        active: p === home || p.startsWith('/literature/'),
      },
    ]
    return {
      id: 'literature',
      brand: 'Literature',
      brandHref: home,
      ariaLabel: 'Literature',
      links,
      account: true,
      footerLinks: links,
      privacyHref: '/privacy',
    }
  }

  if (props.artHost || isArtRoute(p)) {
    const home = props.artHomeHref
    const links: ChromeLink[] = [
      {
        label: 'Sections',
        href: home,
        active: p === home || p.startsWith('/art/'),
      },
      { label: 'Paths', href: `${home}#paths` },
    ]
    return {
      id: 'art',
      brand: 'Art',
      brandHref: home,
      ariaLabel: 'Art',
      links,
      account: true,
      footerLinks: links,
      privacyHref: '/privacy',
    }
  }

  if (props.economicsHost || isEconomicsRoute(p)) {
    const home = props.economicsHomeHref
    const links: ChromeLink[] = [
      { label: 'Sections', href: home, active: p === home },
    ]
    return {
      id: 'economics',
      brand: 'Economics & Finance',
      brandHref: home,
      ariaLabel: 'Economics & Finance',
      links,
      // All live sections behind More ▾ (Study pattern): inlining
      // 16 long titles made a 309px, 6-row header (Jan 1 audit).
      // The toggle lights on section pages; the phone Menu lists
      // them inline like Study's overflow.
      more: [
        {
          group: 'All sections',
          links: LIVE_ECONOMICS_SECTIONS.map((section) => {
            const href = economicsSectionRoute(section)
            return {
              label: `${section.number}. ${section.label}`,
              href,
              active: p === href || p.startsWith(`${href}/`),
            }
          }),
        },
      ],
      account: true,
      footerLinks: links,
      privacyHref: '/privacy',
    }
  }

  if (props.etchHost || isEtchRoute(p)) {
    const home = props.etchHomeHref
    const links: ChromeLink[] = [
      {
        label: 'Lessons',
        href: home,
        // Track/lesson details light Lessons, not nothing.
        active: p !== '/quiz' && !auth,
      },
      { label: 'Daily quiz', href: '/quiz', active: p === '/quiz' },
    ]
    return {
      id: 'etch',
      brand: 'Etch',
      brandHref: home,
      ariaLabel: 'Etch',
      links,
      account: true,
      footerLinks: links,
      privacyHref: '/privacy',
    }
  }

  if (props.studyHost || isStudyRoute(p)) {
    const { primary, overflow } = navLayout()
    const toLink = (entry: NavEntry): ChromeLink => ({
      label: entry.navLabel,
      href: entry.route,
      active: isStudyEntryActive(p, entry),
    })
    return {
      id: 'study',
      brand: 'Study Hub',
      brandHref: '/',
      ariaLabel: 'Study',
      links: primary.map(toLink),
      more: groupNavEntries(overflow).map(({ group, entries }) => ({
        group,
        links: entries.map(toLink),
      })),
      account: true,
      // Footer exhaustive, in nav order (primary, then overflow) —
      // registry order put Language Library near-last in the footer
      // while nav shows it 4th.
      footerLinks: [...primary, ...overflow].map(toLink),
      privacyHref: '/privacy',
    }
  }

  return null
}

/**
 * Host-conditional chrome: one config-driven nav/footer per
 * surface (table above), personal chrome on the apex.
 */
export default function SiteChrome(props: SiteChromeProps) {
  const pathname = usePathname()
  const config = chromeConfig(props, pathname)
  if (!config) {
    return (
      <>
        <SiteNav />
        {props.children}
        <SiteFooter />
      </>
    )
  }
  return (
    <>
      <SurfaceNav
        config={config}
        parentSite={props.parentSite}
        pathname={pathname}
      />
      {props.children}
      <SurfaceFooter config={config} parentSite={props.parentSite} />
    </>
  )
}
