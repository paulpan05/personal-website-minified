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

/**
 * Routes that only exist on writing-serving hosts: the preview
 * index/article paths (/writing, /writing/<slug>). On writing
 * hosts the index is `/` and articles are /<slug>, decided by the
 * writingHost prop instead of the path.
 */
function isWritingRoute(pathname: string): boolean {
  return pathname === '/writing' || pathname.startsWith('/writing/')
}

/** Routes that only exist on apologetics-serving hosts. */
function isApologeticsRoute(pathname: string): boolean {
  return pathname === '/apologetics' || pathname.startsWith('/apologetics/')
}

/** Routes that only exist on geography-serving hosts. */
/** Earth/Astronomy preview routes on dev/preview hosts. On its own
 * hosts the hub is `/` and sections/units are root-relative, decided
 * by the earthAstronomyHost prop instead of the path. */
function isEarthAstronomyRoute(pathname: string): boolean {
  return (
    pathname === '/earth-astronomy' ||
    pathname.startsWith('/earth-astronomy/')
  )
}

/** Routes that only exist on geography-serving hosts. */
function isGeographyRoute(pathname: string): boolean {
  return pathname === '/geography' || pathname.startsWith('/geography/')
}

/** Biology preview routes on dev hosts; biology hosts decide by host prop. */
function isBiologyRoute(pathname: string): boolean {
  return pathname === '/biology' || pathname.startsWith('/biology/')
}

/** Routes that only exist on history-serving hosts. */
function isHistoryRoute(pathname: string): boolean {
  return pathname === '/history' || pathname.startsWith('/history/')
}

/** Routes that only exist on literature-serving hosts. */
function isLiteratureRoute(pathname: string): boolean {
  return pathname === '/literature' || pathname.startsWith('/literature/')
}

/** Routes that only exist on art-serving hosts. */
function isArtRoute(pathname: string): boolean {
  return pathname === '/art' || pathname.startsWith('/art/')
}

function isFaithTechRoute(pathname: string): boolean {
  return pathname === '/faithtech' || pathname.startsWith('/faithtech/')
}

function isLifeRoute(pathname: string): boolean {
  return pathname === '/life' || pathname.startsWith('/life/')
}

/** Routes that only exist on physics-serving hosts. */
function isPhysicsRoute(pathname: string): boolean {
  return pathname === '/physics' || pathname.startsWith('/physics/')
}

/** Routes that only exist on economics-serving hosts. */
function isEconomicsRoute(pathname: string): boolean {
  return pathname === '/economics' || pathname.startsWith('/economics/')
}

/** Routes that only exist on travel hosts (+ localhost dev). */
/** Routes that only exist on math-serving hosts (preview paths;
 * on math hosts the hub is `/` and sections are /<section>,
 * decided by the mathHost prop instead of the path). */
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

/** Routes that only exist on study-serving hosts. */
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
 * Exactly one entry is active: the longest matching route
 * (activeNavEntry), so a nested entry (platforms under its
 * concepts section) does not also light its parent pill.
 */
function isActive(pathname: string, entry: NavEntry): boolean {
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
  // Rendered in SSR/no-JS output as Sign in (F-33) and pinned
  // outside the phone Menu (no `collapsible`, F-36); swaps to
  // Account once the session check lands. Sign-in carries the
  // current page as `next` (F-18).
  return signedIn ? (
    <Link href="/account">Account</Link>
  ) : (
    <Suspense fallback={<Link href="/sign-in">Sign in</Link>}>
      <SignInLink />
    </Suspense>
  )
}

/**
 * Overflow sections ("More") grouped by registry navGroup, so the
 * bar stays bounded as sections are added: primary sections plus
 * the library remain visible links (navLayout in sections.ts), the
 * rest live here. Desktop: dropdown panel. Mobile (inside the
 * Menu panel): group labels + links render inline, no nested
 * toggle — see .study-nav-more rules in _components.scss.
 */
function MoreSections({
  pathname,
  onNavigate,
}: {
  pathname: string
  onNavigate: () => void
}) {
  const { overflow } = navLayout()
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
  if (overflow.length === 0) return null
  const overflowActive = overflow.some((entry) => isActive(pathname, entry))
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
        {groupNavEntries(overflow).map(({ group, entries }) => (
          <span key={group} className="study-nav-more-group">
            <span className="study-nav-more-group-label">{group}</span>
            {entries.map((entry) => {
              const active = isActive(pathname, entry)
              return (
                <Link
                  key={entry.route}
                  href={entry.route}
                  aria-current={active ? 'page' : undefined}
                  className={active ? 'active' : undefined}
                  onClick={() => {
                    setOpen(false)
                    onNavigate()
                  }}
                >
                  {entry.navLabel}
                </Link>
              )
            })}
          </span>
        ))}
      </span>
    </span>
  )
}

function StudyNav({ parentSite }: { parentSite: ParentSite }) {
  const pathname = usePathname()
  const [menuOpen, setMenuOpen] = useState(false)
  const [menuPathname, setMenuPathname] = useState(pathname)
  if (pathname !== menuPathname) {
    setMenuPathname(pathname)
    setMenuOpen(false)
  }
  const hubActive = pathname === '/'
  const { primary } = navLayout()
  return (
    <nav
      className="site-nav study-nav"
      aria-label="Study"
      onKeyDown={(event) => {
        if (event.key === 'Escape') {
          setMenuOpen(false)
        }
      }}
    >
      <Link
        href="/"
        className={`site-wordmark${hubActive ? ' active' : ''}`}
        aria-current={hubActive ? 'page' : undefined}
      >
        Study Hub
      </Link>
      <span
        id="study-nav-menu"
        className={`site-links${menuOpen ? ' open' : ''}`}
        onClick={() => setMenuOpen(false)}
      >
        {primary.map((entry) => {
          const active = isActive(pathname, entry)
          return (
            <Link
              key={entry.route}
              href={entry.route}
              aria-current={active ? 'page' : undefined}
              className={
                [active ? 'active' : '', 'collapsible'].join(' ').trim() ||
                undefined
              }
            >
              {entry.navLabel}
            </Link>
          )
        })}
        <MoreSections pathname={pathname} onNavigate={() => setMenuOpen(false)} />
        <AccountLink />
        <a className="study-external collapsible" href={parentSite.href}>
          {parentSite.hubLabel} <span aria-hidden="true">↗</span>
        </a>
      </span>
      <button
        type="button"
        className="nav-toggle"
        aria-expanded={menuOpen}
        aria-controls="study-nav-menu"
        onClick={() => setMenuOpen((open) => !open)}
      >
        Menu <span aria-hidden="true">▾</span>
      </button>
    </nav>
  )
}

function StudyFooter({ parentSite }: { parentSite: ParentSite }) {
  return (
    <footer className="site-footer study-footer">
      <Link href="/" className="site-wordmark" aria-label="Study Hub home">
        Study Hub
      </Link>
      <nav className="site-links" aria-label="Study footer">
        {NAV_ENTRIES.map((entry) => (
          <Link key={entry.route} href={entry.route}>
            {entry.navLabel}
          </Link>
        ))}
        <Link href="/privacy">Privacy</Link>
        <a href={parentSite.href}>
          {parentSite.hubLabel} <span aria-hidden="true">↗</span>
        </a>
      </nav>
    </footer>
  )
}


function CookingNav({ parentSite }: { parentSite: ParentSite }) {
  const pathname = usePathname()
  const [menuOpen, setMenuOpen] = useState(false)
  const [menuPathname, setMenuPathname] = useState(pathname)
  if (pathname !== menuPathname) {
    setMenuPathname(pathname)
    setMenuOpen(false)
  }
  const hubActive = pathname === '/'
  const addActive = pathname === '/recipes/new'
  const recipesActive =
    hubActive ||
    (pathname.startsWith('/recipes/') && !addActive)
  return (
    <nav
      className="site-nav study-nav cooking-nav"
      aria-label="Cooking"
      onKeyDown={(event) => {
        if (event.key === 'Escape') {
          setMenuOpen(false)
        }
      }}
    >
      <Link
        href="/"
        className={`site-wordmark${hubActive ? ' active' : ''}`}
        aria-current={hubActive ? 'page' : undefined}
      >
        Cooking
      </Link>
      <span
        id="cooking-nav-menu"
        className={`site-links${menuOpen ? ' open' : ''}`}
        onClick={() => setMenuOpen(false)}
      >
        <Link
          href="/"
          aria-current={recipesActive ? 'page' : undefined}
          className={[recipesActive ? 'active' : '', 'collapsible']
            .join(' ')
            .trim()}
        >
          Recipes
        </Link>
        <Link
          href="/recipes/new"
          aria-current={addActive ? 'page' : undefined}
          className={[addActive ? 'active' : '', 'collapsible']
            .join(' ')
            .trim()}
        >
          Add recipe
        </Link>
        <AccountLink />
        <a className="study-external collapsible" href={parentSite.href}>
          {parentSite.hubLabel} <span aria-hidden="true">↗</span>
        </a>
      </span>
      <button
        type="button"
        className="nav-toggle"
        aria-expanded={menuOpen}
        aria-controls="cooking-nav-menu"
        onClick={() => setMenuOpen((open) => !open)}
      >
        Menu <span aria-hidden="true">▾</span>
      </button>
    </nav>
  )
}

function CookingFooter({ parentSite }: { parentSite: ParentSite }) {
  return (
    <footer className="site-footer study-footer cooking-footer">
      <Link href="/" className="site-wordmark" aria-label="Cooking home">
        Cooking
      </Link>
      <nav className="site-links" aria-label="Cooking footer">
        <Link href="/">Recipes</Link>
        <Link href="/privacy">Privacy</Link>
        <a href={parentSite.href}>
          {parentSite.hubLabel} <span aria-hidden="true">↗</span>
        </a>
      </nav>
    </footer>
  )
}

function EtchNav({
  parentSite,
  homeHref,
}: {
  parentSite: ParentSite
  homeHref: string
}) {
  const pathname = usePathname()
  const [menuOpen, setMenuOpen] = useState(false)
  const [menuPathname, setMenuPathname] = useState(pathname)
  if (pathname !== menuPathname) {
    setMenuPathname(pathname)
    setMenuOpen(false)
  }
  const homeActive = pathname === homeHref
  const quizActive = pathname === '/quiz'
  return (
    <nav
      className="site-nav study-nav etch-nav"
      aria-label="Etch"
      onKeyDown={(event) => {
        if (event.key === 'Escape') {
          setMenuOpen(false)
        }
      }}
    >
      <Link
        href={homeHref}
        className={`site-wordmark${homeActive ? ' active' : ''}`}
        aria-current={homeActive ? 'page' : undefined}
      >
        Etch
      </Link>
      <span
        id="etch-nav-menu"
        className={`site-links${menuOpen ? ' open' : ''}`}
        onClick={() => setMenuOpen(false)}
      >
        <Link
          href={homeHref}
          aria-current={homeActive ? 'page' : undefined}
          className={[homeActive ? 'active' : '', 'collapsible']
            .join(' ')
            .trim()}
        >
          Lessons
        </Link>
        <Link
          href="/quiz"
          aria-current={quizActive ? 'page' : undefined}
          className={[quizActive ? 'active' : '', 'collapsible']
            .join(' ')
            .trim()}
        >
          Daily quiz
        </Link>
        <AccountLink />
        <a className="study-external collapsible" href={parentSite.href}>
          {parentSite.hubLabel} <span aria-hidden="true">↗</span>
        </a>
      </span>
      <button
        type="button"
        className="nav-toggle"
        aria-expanded={menuOpen}
        aria-controls="etch-nav-menu"
        onClick={() => setMenuOpen((open) => !open)}
      >
        Menu <span aria-hidden="true">▾</span>
      </button>
    </nav>
  )
}

function EtchFooter({
  parentSite,
  homeHref,
}: {
  parentSite: ParentSite
  homeHref: string
}) {
  return (
    <footer className="site-footer study-footer etch-footer">
      <Link href={homeHref} className="site-wordmark" aria-label="Etch home">
        Etch
      </Link>
      <nav className="site-links" aria-label="Etch footer">
        <Link href={homeHref}>Lessons</Link>
        <Link href="/quiz">Daily quiz</Link>
        <Link href="/privacy">Privacy</Link>
        <a href={parentSite.href}>
          {parentSite.hubLabel} <span aria-hidden="true">↗</span>
        </a>
      </nav>
    </footer>
  )
}

function WritingNav({
  parentSite,
  homeHref,
}: {
  parentSite: ParentSite
  homeHref: string
}) {
  const pathname = usePathname()
  const [menuOpen, setMenuOpen] = useState(false)
  const [menuPathname, setMenuPathname] = useState(pathname)
  if (pathname !== menuPathname) {
    setMenuPathname(pathname)
    setMenuOpen(false)
  }
  const homeActive = pathname === homeHref
  return (
    <nav
      className="site-nav study-nav writing-nav"
      aria-label="Writing"
      onKeyDown={(event) => {
        if (event.key === 'Escape') {
          setMenuOpen(false)
        }
      }}
    >
      <Link
        href={homeHref}
        className={`site-wordmark${homeActive ? ' active' : ''}`}
        aria-current={homeActive ? 'page' : undefined}
      >
        Writing
      </Link>
      <span
        id="writing-nav-menu"
        className={`site-links${menuOpen ? ' open' : ''}`}
        onClick={() => setMenuOpen(false)}
      >
        <Link
          href={homeHref}
          aria-current={homeActive ? 'page' : undefined}
          className={[homeActive ? 'active' : '', 'collapsible']
            .join(' ')
            .trim()}
        >
          Series
        </Link>
        {/* Piece links make the phone Menu useful (it previously
            revealed only the Series link the wordmark already
            provides). Hidden on desktop, where the index lists
            every piece; shown as 44px rows in the open menu. */}
        {WRITING_PIECES.filter((piece) => piece.status === 'published').map(
          (piece) => {
            const href =
              homeHref === '/' ? `/${piece.slug}` : `${homeHref}/${piece.slug}`
            const active = pathname === href
            return (
              <Link
                key={piece.slug}
                href={href}
                aria-current={active ? 'page' : undefined}
                className={[
                  active ? 'active' : '',
                  'collapsible',
                  'writing-nav-piece',
                ]
                  .join(' ')
                  .trim()}
              >
                {piece.title}
              </Link>
            )
          },
        )}
        <Link
          href={homeHref === '/' ? '/privacy' : `${homeHref}/privacy`}
          className="collapsible"
        >
          Privacy
        </Link>
        {/* No sign-in/account link: Writing has no auth surface. */}
        <a className="study-external collapsible" href={parentSite.href}>
          {parentSite.hubLabel} <span aria-hidden="true">↗</span>
        </a>
      </span>
      <button
        type="button"
        className="nav-toggle"
        aria-expanded={menuOpen}
        aria-controls="writing-nav-menu"
        onClick={() => setMenuOpen((open) => !open)}
      >
        Menu <span aria-hidden="true">▾</span>
      </button>
    </nav>
  )
}

function WritingFooter({
  parentSite,
  homeHref,
}: {
  parentSite: ParentSite
  homeHref: string
}) {
  return (
    <footer className="site-footer study-footer writing-footer">
      <Link href={homeHref} className="site-wordmark" aria-label="Writing home">
        Writing
      </Link>
      <nav className="site-links" aria-label="Writing footer">
        <Link href={homeHref}>Series</Link>
        <Link href={homeHref === '/' ? '/privacy' : `${homeHref}/privacy`}>
          Privacy
        </Link>
        <a href={parentSite.href}>
          {parentSite.hubLabel} <span aria-hidden="true">↗</span>
        </a>
      </nav>
    </footer>
  )
}

/**
 * Host-conditional chrome. Cooking subdomains get the Cooking
 * header/footer, study subdomains the Study Hub header/footer,
 * main hosts the personal chrome. On localhost and Workers
 * previews (which serve every app), cooking routes get cooking
 * chrome, study routes study chrome, and everything else personal
 * chrome — app routes 404 on the other hosts, so route alone is a
 * safe signal there. Shared auth routes follow the host (study
 * chrome on localhost, where the host cannot tell them apart).
 */
function ApologeticsNav({
  parentSite,
  homeHref,
}: {
  parentSite: ParentSite
  homeHref: string
}) {
  const pathname = usePathname()
  const [menuOpen, setMenuOpen] = useState(false)
  const [menuPathname, setMenuPathname] = useState(pathname)
  if (pathname !== menuPathname) {
    setMenuPathname(pathname)
    setMenuOpen(false)
  }
  const homeActive = pathname === homeHref
  const unitsActive = pathname.startsWith('/apologetics/')
  return (
    <nav
      className="site-nav study-nav apologetics-nav"
      aria-label="Apologetics"
      onKeyDown={(event) => {
        if (event.key === 'Escape') {
          setMenuOpen(false)
        }
      }}
    >
      <Link
        href={homeHref}
        className={`site-wordmark${homeActive ? ' active' : ''}`}
        aria-current={homeActive ? 'page' : undefined}
      >
        Apologetics
      </Link>
      <span
        id="apologetics-nav-menu"
        className={`site-links${menuOpen ? ' open' : ''}`}
        onClick={() => setMenuOpen(false)}
      >
        <Link
          href={homeHref}
          aria-current={homeActive ? 'page' : undefined}
          className={[homeActive ? 'active' : '', 'collapsible']
            .join(' ')
            .trim()}
        >
          Tracks
        </Link>
        <Link
          href={`${homeHref}#units`}
          aria-current={unitsActive ? 'page' : undefined}
          className={[unitsActive ? 'active' : '', 'collapsible']
            .join(' ')
            .trim()}
        >
          Units
        </Link>
        <AccountLink />
        <a className="study-external collapsible" href={parentSite.href}>
          {parentSite.hubLabel} <span aria-hidden="true">↗</span>
        </a>
      </span>
      <button
        type="button"
        className="nav-toggle"
        aria-expanded={menuOpen}
        aria-controls="apologetics-nav-menu"
        onClick={() => setMenuOpen((open) => !open)}
      >
        Menu <span aria-hidden="true">▾</span>
      </button>
    </nav>
  )
}

function ApologeticsFooter({
  parentSite,
  homeHref,
  mainSite,
}: {
  parentSite: ParentSite
  homeHref: string
  mainSite: MainSite
}) {
  return (
    <footer className="site-footer study-footer apologetics-footer">
      <Link href={homeHref} className="site-wordmark" aria-label="Apologetics home">
        Apologetics
      </Link>
      <nav className="site-links" aria-label="Apologetics footer">
        <Link href={homeHref}>Tracks</Link>
        <Link href="/privacy">Privacy</Link>
        <a href={parentSite.href}>
          {parentSite.hubLabel} <span aria-hidden="true">↗</span>
        </a>
      </nav>
    </footer>
  )
}

/**
 * Host-conditional chrome. Cooking subdomains get the Cooking
 * header/footer, study subdomains the Study Hub header/footer,
 * main hosts the personal chrome. On localhost and Workers
 * previews (which serve every app), cooking routes get cooking
 * chrome, study routes study chrome, and everything else personal
 * chrome — app routes 404 on the other hosts, so route alone is a
 * safe signal there. Shared auth routes follow the host (study
 * chrome on localhost, where the host cannot tell them apart).
 */


function GeographyNav({
  parentSite,
  homeHref,
}: {
  parentSite: ParentSite
  homeHref: string
}) {
  const pathname = usePathname()
  const [menuOpen, setMenuOpen] = useState(false)
  const [menuPathname, setMenuPathname] = useState(pathname)
  if (pathname !== menuPathname) {
    setMenuPathname(pathname)
    setMenuOpen(false)
  }
  const homeActive = pathname === homeHref
  const unitsActive = pathname.startsWith('/geography/')
  return (
    <nav
      className="site-nav study-nav geography-nav"
      aria-label="Geography"
      onKeyDown={(event) => {
        if (event.key === 'Escape') {
          setMenuOpen(false)
        }
      }}
    >
      <Link
        href={homeHref}
        className={`site-wordmark${homeActive ? ' active' : ''}`}
        aria-current={homeActive ? 'page' : undefined}
      >
        Geography
      </Link>
      <span
        id="geography-nav-menu"
        className={`site-links${menuOpen ? ' open' : ''}`}
        onClick={() => setMenuOpen(false)}
      >
        <Link
          href={homeHref}
          aria-current={homeActive ? 'page' : undefined}
          className={[homeActive ? 'active' : '', 'collapsible']
            .join(' ')
            .trim()}
        >
          Hub
        </Link>
        <Link
          href={`${homeHref === '/' ? '' : homeHref}#sections`}
          aria-current={unitsActive ? 'page' : undefined}
          className={[unitsActive ? 'active' : '', 'collapsible']
            .join(' ')
            .trim()}
        >
          Sections
        </Link>
        <AccountLink />
        <a className="study-external collapsible" href={parentSite.href}>
          {parentSite.hubLabel} <span aria-hidden="true">↗</span>
        </a>
      </span>
      <button
        type="button"
        className="nav-toggle"
        aria-expanded={menuOpen}
        aria-controls="geography-nav-menu"
        onClick={() => setMenuOpen((open) => !open)}
      >
        Menu <span aria-hidden="true">▾</span>
      </button>
    </nav>
  )
}

function GeographyFooter({
  parentSite,
  homeHref,
  mainSite,
}: {
  parentSite: ParentSite
  homeHref: string
  mainSite: MainSite
}) {
  return (
    <footer className="site-footer study-footer geography-footer">
      <Link href={homeHref} className="site-wordmark" aria-label="Geography home">
        Geography
      </Link>
      <nav className="site-links" aria-label="Geography footer">
        <Link href={homeHref}>Hub</Link>
        <Link href="/privacy">Privacy</Link>
        <a href={parentSite.href}>
          {parentSite.hubLabel} <span aria-hidden="true">↗</span>
        </a>
      </nav>
    </footer>
  )
}

function HistoryNav({
  parentSite,
  homeHref,
}: {
  parentSite: ParentSite
  homeHref: string
}) {
  const pathname = usePathname()
  const [menuOpen, setMenuOpen] = useState(false)
  const [menuPathname, setMenuPathname] = useState(pathname)
  if (pathname !== menuPathname) {
    setMenuPathname(pathname)
    setMenuOpen(false)
  }
  const homeActive = pathname === homeHref
  const unitsActive = pathname.startsWith('/history/')
  return (
    <nav
      className="site-nav study-nav history-nav"
      aria-label="History"
      onKeyDown={(event) => {
        if (event.key === 'Escape') setMenuOpen(false)
      }}
    >
      <Link
        href={homeHref}
        className={`site-wordmark${homeActive ? ' active' : ''}`}
        aria-current={homeActive ? 'page' : undefined}
      >
        History
      </Link>
      <span
        id="history-nav-menu"
        className={`site-links${menuOpen ? ' open' : ''}`}
        onClick={() => setMenuOpen(false)}
      >
        <Link
          href={homeHref}
          aria-current={homeActive ? 'page' : undefined}
          className={[homeActive ? 'active' : '', 'collapsible'].join(' ').trim()}
        >
          Sections
        </Link>
        <Link
          href="/history/review"
          className="collapsible"
        >
          Review
        </Link>
        <AccountLink />
        <a className="study-external collapsible" href={parentSite.href}>
          {parentSite.hubLabel} <span aria-hidden="true">↗</span>
        </a>
      </span>
      <button
        type="button"
        className="nav-toggle"
        aria-expanded={menuOpen}
        aria-controls="history-nav-menu"
        onClick={() => setMenuOpen((open) => !open)}
      >
        Menu <span aria-hidden="true">▾</span>
      </button>
    </nav>
  )
}

function HistoryFooter({
  parentSite,
  homeHref,
  mainSite,
}: {
  parentSite: ParentSite
  homeHref: string
  mainSite: MainSite
}) {
  return (
    <footer className="site-footer study-footer history-footer">
      <Link href={homeHref} className="site-wordmark" aria-label="History home">
        History
      </Link>
      <nav className="site-links" aria-label="History footer">
        <Link href={homeHref}>Sections</Link>
        <Link href="/privacy">Privacy</Link>
        <a href={parentSite.href}>
          {parentSite.hubLabel} <span aria-hidden="true">↗</span>
        </a>
      </nav>
    </footer>
  )
}

function ArtNav({
  parentSite,
  homeHref,
}: {
  parentSite: ParentSite
  homeHref: string
}) {
  const pathname = usePathname()
  const [menuOpen, setMenuOpen] = useState(false)
  const [menuPathname, setMenuPathname] = useState(pathname)
  if (pathname !== menuPathname) {
    setMenuPathname(pathname)
    setMenuOpen(false)
  }
  const homeActive = pathname === homeHref
  const sectionsActive = pathname.startsWith('/art/')
  return (
    <nav
      className="site-nav study-nav art-nav"
      aria-label="Art"
      onKeyDown={(event) => {
        if (event.key === 'Escape') setMenuOpen(false)
      }}
    >
      <Link
        href={homeHref}
        className={`site-wordmark${homeActive ? ' active' : ''}`}
        aria-current={homeActive ? 'page' : undefined}
      >
        Art
      </Link>
      <span
        id="art-nav-menu"
        className={`site-links${menuOpen ? ' open' : ''}`}
        onClick={() => setMenuOpen(false)}
      >
        <Link
          href={homeHref}
          aria-current={homeActive ? 'page' : undefined}
          className={[homeActive ? 'active' : '', 'collapsible']
            .join(' ')
            .trim()}
        >
          Sections
        </Link>
        <Link
          href={`${homeHref}#paths`}
          aria-current={sectionsActive ? 'page' : undefined}
          className={[sectionsActive ? 'active' : '', 'collapsible']
            .join(' ')
            .trim()}
        >
          Paths
        </Link>
        <AccountLink />
        <a className="study-external collapsible" href={parentSite.href}>
          {parentSite.hubLabel} <span aria-hidden="true">↗</span>
        </a>
      </span>
      <button
        type="button"
        className="nav-toggle"
        aria-expanded={menuOpen}
        aria-controls="art-nav-menu"
        onClick={() => setMenuOpen((open) => !open)}
      >
        Menu <span aria-hidden="true">▾</span>
      </button>
    </nav>
  )
}

function ArtFooter({
  parentSite,
  homeHref,
  mainSite,
}: {
  parentSite: ParentSite
  homeHref: string
  mainSite: MainSite
}) {
  return (
    <footer className="site-footer study-footer art-footer">
      <Link href={homeHref} className="site-wordmark" aria-label="Art home">
        Art
      </Link>
      <nav className="site-links" aria-label="Art footer">
        <Link href={homeHref}>Sections</Link>
        <Link href="/privacy">Privacy</Link>
        <a href={parentSite.href}>
          {parentSite.hubLabel} <span aria-hidden="true">↗</span>
        </a>
      </nav>
    </footer>
  )
}

function MathNav({
  parentSite,
  homeHref,
}: {
  parentSite: ParentSite
  homeHref: string
}) {
  const pathname = usePathname()
  const [menuOpen, setMenuOpen] = useState(false)
  const [menuPathname, setMenuPathname] = useState(pathname)
  if (pathname !== menuPathname) {
    setMenuPathname(pathname)
    setMenuOpen(false)
  }
  const homeActive = pathname === homeHref
  return (
    <nav
      className="site-nav study-nav math-nav"
      aria-label="Math"
      onKeyDown={(event) => {
        if (event.key === 'Escape') {
          setMenuOpen(false)
        }
      }}
    >
      <Link
        href={homeHref}
        className={`site-wordmark${homeActive ? ' active' : ''}`}
        aria-current={homeActive ? 'page' : undefined}
      >
        Math
      </Link>
      <span
        id="math-nav-menu"
        className={`site-links${menuOpen ? ' open' : ''}`}
        onClick={() => setMenuOpen(false)}
      >
        <Link
          href={homeHref}
          aria-current={homeActive ? 'page' : undefined}
          className={[homeActive ? 'active' : '', 'collapsible']
            .join(' ')
            .trim()}
        >
          Sections
        </Link>
        <AccountLink />
        <a className="study-external collapsible" href={parentSite.href}>
          {parentSite.hubLabel} <span aria-hidden="true">↗</span>
        </a>
      </span>
      <button
        type="button"
        className="nav-toggle"
        aria-expanded={menuOpen}
        aria-controls="math-nav-menu"
        onClick={() => setMenuOpen((open) => !open)}
      >
        Menu <span aria-hidden="true">▾</span>
      </button>
    </nav>
  )
}

function FaithTechNav({ parentSite, homeHref }: { parentSite: ParentSite; homeHref: string }) {
  const pathname = usePathname()
  const [menuOpen, setMenuOpen] = useState(false)
  const [menuPathname, setMenuPathname] = useState(pathname)
  if (pathname !== menuPathname) { setMenuPathname(pathname); setMenuOpen(false) }
  const homeActive = pathname === homeHref
  return (
    <nav className="site-nav study-nav faithtech-nav" aria-label="Faith Tech"
      onKeyDown={(e) => { if (e.key === 'Escape') setMenuOpen(false) }}>
      <Link href={homeHref} className={`site-wordmark${homeActive ? ' active' : ''}`} aria-current={homeActive ? 'page' : undefined}>Faith Tech</Link>
      <span id="faithtech-nav-menu" className={`site-links${menuOpen ? ' open' : ''}`} onClick={() => setMenuOpen(false)}>
        <Link href={homeHref} aria-current={homeActive ? 'page' : undefined} className={[homeActive ? 'active' : '', 'collapsible'].join(' ').trim()}>Sections</Link>
        <Link href="/faithtech/glossary" className="collapsible">Glossary</Link>
        <Link href="/faithtech/sources" className="collapsible">Sources</Link>
        <AccountLink />
        <a className="study-external collapsible" href={parentSite.href}>{parentSite.hubLabel} <span aria-hidden="true">↗</span></a>
      </span>
      <button type="button" className="nav-toggle" aria-expanded={menuOpen} aria-controls="faithtech-nav-menu" onClick={() => setMenuOpen((o) => !o)}>
        Menu <span aria-hidden="true">▾</span>
      </button>
    </nav>
  )
}

function MathFooter({
  parentSite,
  homeHref,
  mainSite,
}: {
  parentSite: ParentSite
  homeHref: string
  mainSite: MainSite
}) {
  return (
    <footer className="site-footer study-footer math-footer">
      <Link href={homeHref} className="site-wordmark" aria-label="Math home">
        Math
      </Link>
      <nav className="site-links" aria-label="Math footer">
        <Link href={homeHref}>Sections</Link>
        <Link href="/privacy">Privacy</Link>
        <a href={parentSite.href}>
          {parentSite.hubLabel} <span aria-hidden="true">↗</span>
        </a>
      </nav>
    </footer>
  )
}

function LifeNav({ parentSite, homeHref }: { parentSite: ParentSite; homeHref: string }) {
  const pathname = usePathname()
  const [menuOpen, setMenuOpen] = useState(false)
  const [menuPathname, setMenuPathname] = useState(pathname)
  if (pathname !== menuPathname) { setMenuPathname(pathname); setMenuOpen(false) }
  const homeActive = pathname === homeHref
  return (
    <nav className="site-nav study-nav life-nav" aria-label="Practical Life"
      onKeyDown={(e) => { if (e.key === 'Escape') setMenuOpen(false) }}>
      <Link href={homeHref} className={`site-wordmark${homeActive ? ' active' : ''}`} aria-current={homeActive ? 'page' : undefined}>Practical Life</Link>
      <span id="life-nav-menu" className={`site-links${menuOpen ? ' open' : ''}`} onClick={() => setMenuOpen(false)}>
        <Link href={homeHref} aria-current={homeActive ? 'page' : undefined} className={[homeActive ? 'active' : '', 'collapsible'].join(' ').trim()}>Tracks</Link>
        <Link href="/life/review" className="collapsible">Review</Link>
        <Link href="/life/sources" className="collapsible">Sources</Link>
        <AccountLink />
        <a className="study-external collapsible" href={parentSite.href}>{parentSite.hubLabel} <span aria-hidden="true">↗</span></a>
      </span>
      <button type="button" className="nav-toggle" aria-expanded={menuOpen} aria-controls="life-nav-menu" onClick={() => setMenuOpen((o) => !o)}>
        Menu <span aria-hidden="true">▾</span>
      </button>
    </nav>
  )
}

function LifeFooter({ parentSite, homeHref, mainSite }: { parentSite: ParentSite; homeHref: string; mainSite: MainSite }) {
  return (
    <footer className="site-footer study-footer life-footer">
      <Link href={homeHref} className="site-wordmark" aria-label="Practical Life home">Practical Life</Link>
      <nav className="site-links" aria-label="Practical Life footer">
        <Link href={homeHref}>Tracks</Link>
        <Link href="/life/review">Review</Link>
        <Link href="/life/sources">Sources</Link>
        <Link href="/privacy">Privacy</Link>
        <a href={mainSite.studyHref}>Study</a>
        <a href={parentSite.href}>{parentSite.hubLabel} <span aria-hidden="true">↗</span></a>
      </nav>
    </footer>
  )
}

function EconomicsNav({
  parentSite,
  homeHref,
}: {
  parentSite: ParentSite
  homeHref: string
}) {
  const pathname = usePathname()
  const [menuOpen, setMenuOpen] = useState(false)
  const [menuPathname, setMenuPathname] = useState(pathname)
  if (pathname !== menuPathname) {
    setMenuPathname(pathname)
    setMenuOpen(false)
  }
  const homeActive = pathname === homeHref
  return (
    <nav
      className="site-nav study-nav economics-nav"
      aria-label="Economics & Finance"
      onKeyDown={(event) => {
        if (event.key === 'Escape') {
          setMenuOpen(false)
        }
      }}
    >
      <Link
        href={homeHref}
        className={`site-wordmark${homeActive ? ' active' : ''}`}
        aria-current={homeActive ? 'page' : undefined}
      >
        Economics &amp; Finance
      </Link>
      <span
        id="economics-nav-menu"
        className={`site-links${menuOpen ? ' open' : ''}`}
        onClick={() => setMenuOpen(false)}
      >
        {LIVE_ECONOMICS_SECTIONS.map((section) => {
          const href = economicsSectionRoute(section)
          const active = pathname === href || pathname.startsWith(`${href}/`)
          return (
            <Link
              key={section.id}
              href={href}
              aria-current={active ? 'page' : undefined}
              className={[active ? 'active' : '', 'collapsible']
                .join(' ')
                .trim()}
            >
              {section.number}. {section.label}
            </Link>
          )
        })}
        <AccountLink />
        <a className="study-external collapsible" href={parentSite.href}>
          {parentSite.hubLabel} <span aria-hidden="true">↗</span>
        </a>
      </span>
      <button
        type="button"
        className="nav-toggle"
        aria-expanded={menuOpen}
        aria-controls="economics-nav-menu"
        onClick={() => setMenuOpen((open) => !open)}
      >
        Menu <span aria-hidden="true">▾</span>
      </button>
    </nav>
  )
}

function EconomicsFooter({
  parentSite,
  homeHref,
  mainSite,
}: {
  parentSite: ParentSite
  homeHref: string
  mainSite: MainSite
}) {
  return (
    <footer className="site-footer study-footer economics-footer">
      <Link
        href={homeHref}
        className="site-wordmark"
        aria-label="Economics & Finance home"
      >
        Economics &amp; Finance
      </Link>
      <nav className="site-links" aria-label="Economics & Finance footer">
        <Link href={homeHref}>Sections</Link>
        <Link href="/privacy">Privacy</Link>
        <a href={parentSite.href}>
          {parentSite.hubLabel} <span aria-hidden="true">↗</span>
        </a>
      </nav>
    </footer>
  )
}

function LiteratureNav({
  parentSite,
  homeHref,
}: {
  parentSite: ParentSite
  homeHref: string
}) {
  const pathname = usePathname()
  const [menuOpen, setMenuOpen] = useState(false)
  const [menuPathname, setMenuPathname] = useState(pathname)
  if (pathname !== menuPathname) {
    setMenuPathname(pathname)
    setMenuOpen(false)
  }
  const homeActive = pathname === homeHref
  const unitsActive = pathname.startsWith('/literature/')
  return (
    <nav
      className="site-nav study-nav literature-nav"
      aria-label="Literature"
      onKeyDown={(event) => {
        if (event.key === 'Escape') setMenuOpen(false)
      }}
    >
      <Link
        href={homeHref}
        className={`site-wordmark${homeActive ? ' active' : ''}`}
        aria-current={homeActive ? 'page' : undefined}
      >
        Literature
      </Link>
      <span
        id="literature-nav-menu"
        className={`site-links${menuOpen ? ' open' : ''}`}
        onClick={() => setMenuOpen(false)}
      >
        <Link
          href={homeHref}
          aria-current={homeActive ? 'page' : undefined}
          className={[homeActive ? 'active' : '', 'collapsible'].join(' ').trim()}
        >
          Sections
        </Link>
        <Link
          href={`${homeHref}#plans`}
          aria-current={unitsActive ? 'page' : undefined}
          className={[unitsActive ? 'active' : '', 'collapsible'].join(' ').trim()}
        >
          Plans
        </Link>
        <AccountLink />
        <a className="study-external collapsible" href={parentSite.href}>
          {parentSite.hubLabel} <span aria-hidden="true">↗</span>
        </a>
      </span>
      <button
        type="button"
        className="nav-toggle"
        aria-expanded={menuOpen}
        aria-controls="literature-nav-menu"
        onClick={() => setMenuOpen((open) => !open)}
      >
        Menu <span aria-hidden="true">▾</span>
      </button>
    </nav>
  )
}

function LiteratureFooter({
  parentSite,
  homeHref,
  mainSite,
}: {
  parentSite: ParentSite
  homeHref: string
  mainSite: MainSite
}) {
  return (
    <footer className="site-footer study-footer literature-footer">
      <Link href={homeHref} className="site-wordmark" aria-label="Literature home">
        Literature
      </Link>
      <nav className="site-links" aria-label="Literature footer">
        <Link href={homeHref}>Sections</Link>
        <Link href="/privacy">Privacy</Link>
        <a href={parentSite.href}>
          {parentSite.hubLabel} <span aria-hidden="true">↗</span>
        </a>
      </nav>
    </footer>
  )
}


function FaithTechFooter({ parentSite, homeHref, mainSite }: { parentSite: ParentSite; homeHref: string; mainSite: MainSite }) {
  return (
    <footer className="site-footer study-footer faithtech-footer">
      <Link href={homeHref} className="site-wordmark" aria-label="Faith Tech home">Faith Tech</Link>
      <nav className="site-links" aria-label="Faith Tech footer">
        <Link href={homeHref}>Sections</Link>
        <Link href="/faithtech/glossary">Glossary</Link>
        <Link href="/faithtech/sources">Sources</Link>
        <Link href="/privacy">Privacy</Link>
        <a href={parentSite.href}>{parentSite.hubLabel} <span aria-hidden="true">↗</span></a>
      </nav>
    </footer>
  )
}

function EarthAstronomyNav({
  parentSite,
  homeHref,
}: {
  parentSite: ParentSite
  homeHref: string
}) {
  const pathname = usePathname()
  const [menuOpen, setMenuOpen] = useState(false)
  const [menuPathname, setMenuPathname] = useState(pathname)
  if (pathname !== menuPathname) {
    setMenuPathname(pathname)
    setMenuOpen(false)
  }
  const homeActive = pathname === homeHref
  return (
    <nav
      className="site-nav study-nav earth-astronomy-nav"
      aria-label="Earth and Astronomy"
      onKeyDown={(event) => {
        if (event.key === 'Escape') setMenuOpen(false)
      }}
    >
      <Link
        href={homeHref}
        className={`site-wordmark${homeActive ? ' active' : ''}`}
        aria-current={homeActive ? 'page' : undefined}
      >
        Earth &amp; Astronomy
      </Link>
      <span
        id="earth-astronomy-nav-menu"
        className={`site-links${menuOpen ? ' open' : ''}`}
        onClick={() => setMenuOpen(false)}
      >
        <Link href={`${homeHref}#earth`} className="collapsible">
          Earth
        </Link>
        <Link href={`${homeHref}#astronomy`} className="collapsible">
          Astronomy
        </Link>
        <AccountLink />
        <a className="study-external collapsible" href={parentSite.href}>
          {parentSite.hubLabel} <span aria-hidden="true">↗</span>
        </a>
      </span>
      <button
        type="button"
        className="nav-toggle"
        aria-expanded={menuOpen}
        aria-controls="earth-astronomy-nav-menu"
        onClick={() => setMenuOpen((open) => !open)}
      >
        Menu <span aria-hidden="true">▾</span>
      </button>
    </nav>
  )
}

function EarthAstronomyFooter({
  parentSite,
  homeHref,
}: {
  parentSite: ParentSite
  homeHref: string
}) {
  return (
    <footer className="site-footer study-footer earth-astronomy-footer">
      <Link
        href={homeHref}
        className="site-wordmark"
        aria-label="Earth and Astronomy home"
      >
        Earth &amp; Astronomy
      </Link>
      <nav className="site-links" aria-label="Earth and Astronomy footer">
        <Link href={homeHref}>Hub</Link>
        <Link href="/privacy">Privacy</Link>
        <a href={parentSite.href}>
          {parentSite.hubLabel} <span aria-hidden="true">↗</span>
        </a>
      </nav>
    </footer>
  )
}

function PhysicsNav({
  parentSite,
  homeHref,
}: {
  parentSite: ParentSite
  homeHref: string
}) {
  const pathname = usePathname()
  const [menuOpen, setMenuOpen] = useState(false)
  const [menuPathname, setMenuPathname] = useState(pathname)
  if (pathname !== menuPathname) {
    setMenuPathname(pathname)
    setMenuOpen(false)
  }
  const homeActive = pathname === homeHref
  const sectionsActive =
    homeActive || /^\/physics\/[^/]+/.test(pathname)
  const constantsActive = pathname === '/physics/constants'
  const sourcesActive = pathname === '/physics/sources'
  return (
    <nav
      className="site-nav study-nav physics-nav"
      aria-label="Physics"
      onKeyDown={(event) => {
        if (event.key === 'Escape') {
          setMenuOpen(false)
        }
      }}
    >
      <Link
        href={homeHref}
        className={`site-wordmark${homeActive ? ' active' : ''}`}
        aria-current={homeActive ? 'page' : undefined}
      >
        Physics
      </Link>
      <span
        id="physics-nav-menu"
        className={`site-links${menuOpen ? ' open' : ''}`}
        onClick={() => setMenuOpen(false)}
      >
        <Link
          href={homeHref}
          aria-current={sectionsActive ? 'page' : undefined}
          className={[sectionsActive ? 'active' : '', 'collapsible']
            .join(' ')
            .trim()}
        >
          Sections
        </Link>
        <Link
          href="/physics/constants"
          aria-current={constantsActive ? 'page' : undefined}
          className={[constantsActive ? 'active' : '', 'collapsible']
            .join(' ')
            .trim()}
        >
          Constants
        </Link>
        <Link
          href="/physics/sources"
          aria-current={sourcesActive ? 'page' : undefined}
          className={[sourcesActive ? 'active' : '', 'collapsible']
            .join(' ')
            .trim()}
        >
          Sources
        </Link>
        <AccountLink />
        <a className="study-external collapsible" href={parentSite.href}>
          {parentSite.hubLabel} <span aria-hidden="true">↗</span>
        </a>
      </span>
      <button
        type="button"
        className="nav-toggle"
        aria-expanded={menuOpen}
        aria-controls="physics-nav-menu"
        onClick={() => setMenuOpen((open) => !open)}
      >
        Menu <span aria-hidden="true">▾</span>
      </button>
    </nav>
  )
}

function PhysicsFooter({
  parentSite,
  homeHref,
  mainSite,
}: {
  parentSite: ParentSite
  homeHref: string
  mainSite: MainSite
}) {
  return (
    <footer className="site-footer study-footer physics-footer">
      <Link href={homeHref} className="site-wordmark" aria-label="Physics home">
        Physics
      </Link>
      <nav className="site-links" aria-label="Physics footer">
        <Link href={homeHref}>Sections</Link>
        <Link href="/physics/constants">Constants</Link>
        <Link href="/physics/sources">Sources</Link>
        <Link href="/privacy">Privacy</Link>
        <a href={parentSite.href}>
          {parentSite.hubLabel} <span aria-hidden="true">↗</span>
        </a>
      </nav>
    </footer>
  )
}

function TravelNav({ parentSite }: { parentSite: ParentSite }) {
  const pathname = usePathname()
  const [menuOpen, setMenuOpen] = useState(false)
  const [menuPathname, setMenuPathname] = useState(pathname)
  if (pathname !== menuPathname) {
    setMenuPathname(pathname)
    setMenuOpen(false)
  }
  const entries = [
    { href: '/', label: 'Destinations', active: pathname === '/' || pathname.startsWith('/destinations/') },
    { href: '/knowledge', label: 'Knowledge', active: pathname === '/knowledge' },
    { href: '/source-packs', label: 'Source packs', active: pathname === '/source-packs' },
  ]
  return (
    <nav
      className="site-nav study-nav travel-nav"
      aria-label="Travel"
      onKeyDown={(event) => {
        if (event.key === 'Escape') setMenuOpen(false)
      }}
    >
      <Link href="/" className="site-wordmark">
        Travel
      </Link>
      <span
        id="travel-nav-menu"
        className={`site-links${menuOpen ? ' open' : ''}`}
        onClick={() => setMenuOpen(false)}
      >
        {entries.map((entry) => (
          <Link
            key={entry.href}
            href={entry.href}
            aria-current={entry.active ? 'page' : undefined}
            className={[entry.active ? 'active' : '', 'collapsible']
              .join(' ')
              .trim()}
          >
            {entry.label}
          </Link>
        ))}
        {/* No account/sign-in link: identity is Cloudflare Access,
            not the shared Better Auth surface. */}
        <a className="study-external collapsible" href={parentSite.href}>
          {parentSite.hubLabel} <span aria-hidden="true">↗</span>
        </a>
      </span>
      <button
        type="button"
        className="nav-toggle"
        aria-expanded={menuOpen}
        aria-controls="travel-nav-menu"
        onClick={() => setMenuOpen((open) => !open)}
      >
        Menu <span aria-hidden="true">▾</span>
      </button>
    </nav>
  )
}

function TravelFooter({ parentSite }: { parentSite: ParentSite }) {
  return (
    <footer className="site-footer study-footer travel-footer">
      <Link href="/" className="site-wordmark" aria-label="Travel home">
        Travel
      </Link>
      <nav className="site-links" aria-label="Travel footer">
        <Link href="/">Destinations</Link>
        <Link href="/knowledge">Knowledge</Link>
        <Link href="/source-packs">Source packs</Link>
        <a href={parentSite.href}>
          {parentSite.hubLabel} <span aria-hidden="true">↗</span>
        </a>
      </nav>
    </footer>
  )
}

function BiologyNav({
  parentSite,
  homeHref,
}: {
  parentSite: ParentSite
  homeHref: string
}) {
  const pathname = usePathname()
  const [menuOpen, setMenuOpen] = useState(false)
  const [menuPathname, setMenuPathname] = useState(pathname)
  if (pathname !== menuPathname) {
    setMenuPathname(pathname)
    setMenuOpen(false)
  }
  const homeActive = pathname === homeHref
  return (
    <nav
      className="site-nav study-nav biology-nav"
      aria-label="Biology"
      onKeyDown={(event) => {
        if (event.key === 'Escape') setMenuOpen(false)
      }}
    >
      <Link
        href={homeHref}
        className={`site-wordmark${homeActive ? ' active' : ''}`}
        aria-current={homeActive ? 'page' : undefined}
      >
        Biology
      </Link>
      <span
        id="biology-nav-menu"
        className={`site-links${menuOpen ? ' open' : ''}`}
        onClick={() => setMenuOpen(false)}
      >
        <Link
          href={homeHref}
          aria-current={homeActive ? 'page' : undefined}
          className={[homeActive ? 'active' : '', 'collapsible'].join(' ').trim()}
        >
          Sections
        </Link>
        <AccountLink />
        <a className="study-external collapsible" href={parentSite.href}>
          {parentSite.hubLabel} <span aria-hidden="true">↗</span>
        </a>
      </span>
      <button
        type="button"
        className="nav-toggle"
        aria-expanded={menuOpen}
        aria-controls="biology-nav-menu"
        onClick={() => setMenuOpen((open) => !open)}
      >
        Menu <span aria-hidden="true">▾</span>
      </button>
    </nav>
  )
}

function BiologyFooter({
  parentSite,
  homeHref,
  mainSite,
}: {
  parentSite: ParentSite
  homeHref: string
  mainSite: MainSite
}) {
  return (
    <footer className="site-footer study-footer biology-footer">
      <Link href={homeHref} className="site-wordmark" aria-label="Biology home">
        Biology
      </Link>
      <nav className="site-links" aria-label="Biology footer">
        <Link href={homeHref}>Sections</Link>
        <Link href="/privacy">Privacy</Link>
        <a href={parentSite.href}>
          {parentSite.hubLabel} <span aria-hidden="true">↗</span>
        </a>
      </nav>
    </footer>
  )
}

export default function SiteChrome({
  studyHost,
  cookingHost,
  etchHost,
  etchHomeHref,
  writingHost,
  writingHomeHref,
  apologeticsHost,
  apologeticsHomeHref,
  earthAstronomyHost,
  earthAstronomyHomeHref,
  geographyHost,
  geographyHomeHref,
  historyHost,
  historyHomeHref,
  mathHost,
  mathHomeHref,
  biologyHost,
  biologyHomeHref,
  literatureHost,
  literatureHomeHref,
  artHost,
  artHomeHref,
  faithtechHost,
  faithtechHomeHref,
  lifeHost,
  lifeHomeHref,
  physicsHost,
  physicsHomeHref,
  economicsHost,
  economicsHomeHref,
  travelHost,
  parentSite,
  mainSite,
  children,
}: {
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
}) {
  const pathname = usePathname()
  const travel = travelHost || isTravelRoute(pathname)
  const cooking = !travel && (cookingHost || isCookingRoute(pathname))
  const writing = !cooking && (writingHost || isWritingRoute(pathname))
  const life =
    !cooking && !writing && (lifeHost || isLifeRoute(pathname))
  const faithtech =
    !cooking && !writing && !life && (faithtechHost || isFaithTechRoute(pathname))
  const physics =
    !cooking &&
    !writing &&
    !life &&
    !faithtech &&
    (physicsHost || isPhysicsRoute(pathname))
  const apologetics =
    !cooking && !writing && !life && !faithtech && !physics && (apologeticsHost || isApologeticsRoute(pathname))
  const earthAstronomy =
    !cooking &&
    !writing &&
    !life &&
    !faithtech &&
    !physics &&
    !apologetics &&
    (earthAstronomyHost || isEarthAstronomyRoute(pathname))
  const geography =
    !cooking &&
    !writing &&
    !life &&
    !faithtech &&
    !physics &&
    !apologetics &&
    !earthAstronomy &&
    (geographyHost || isGeographyRoute(pathname))
  const history =
    !cooking &&
    !writing &&
    !life &&
    !faithtech &&
    !physics &&
    !apologetics &&
    !earthAstronomy &&
    !geography &&
    (historyHost || isHistoryRoute(pathname))
  const math =
    !cooking &&
    !writing &&
    !life &&
    !faithtech &&
    !physics &&
    !apologetics &&
    !earthAstronomy &&
    !geography &&
    !history &&
    (mathHost || isMathRoute(pathname))
  const biology =
    !cooking &&
    !writing &&
    !life &&
    !faithtech &&
    !physics &&
    !apologetics &&
    !earthAstronomy &&
    !geography &&
    !history &&
    (biologyHost || isBiologyRoute(pathname))
  const literature =
    !cooking &&
    !writing &&
    !life &&
    !faithtech &&
    !physics &&
    !apologetics &&
    !earthAstronomy &&
    !geography &&
    !history &&
    !math &&
    (literatureHost || isLiteratureRoute(pathname))
  const art =
    !cooking &&
    !writing &&
    !life &&
    !faithtech &&
    !physics &&
    !apologetics &&
    !earthAstronomy &&
    !geography &&
    !history &&
    !math &&
    !literature &&
    (artHost || isArtRoute(pathname))
  const economics =
    !cooking &&
    !writing &&
    !life &&
    !apologetics &&
    (economicsHost || isEconomicsRoute(pathname))
  const etch =
    !cooking &&
    !writing &&
    !life &&
    !faithtech &&
    !physics &&
    !apologetics &&
    !earthAstronomy &&
    !geography &&
    !history &&
    !math &&
    !biology &&
    !literature &&
    !art &&
    !economics &&
    (etchHost ||isEtchRoute(pathname))
  const study =
    !cooking &&
    !writing &&
    !life &&
    !faithtech &&
    !physics &&
    !apologetics &&
    !earthAstronomy &&
    !geography &&
    !history &&
    !math &&
    !biology &&
    !literature &&
    !art &&
    !economics &&
    !etch &&
    (studyHost || isStudyRoute(pathname))
  return (
    <>
      {travel ? (
        <TravelNav parentSite={parentSite} />
      ) : cooking ? (
        <CookingNav parentSite={parentSite} />
      ) : writing ? (
        <WritingNav parentSite={parentSite} homeHref={writingHomeHref} />
      ) : life ? (
        <LifeNav parentSite={parentSite} homeHref={lifeHomeHref} />
      ) : faithtech ? (
        <FaithTechNav parentSite={parentSite} homeHref={faithtechHomeHref} />
      ) : physics ? (
        <PhysicsNav parentSite={parentSite} homeHref={physicsHomeHref} />
      ) : apologetics ? (
        <ApologeticsNav parentSite={parentSite} homeHref={apologeticsHomeHref} />
      ) : earthAstronomy ? (
        <EarthAstronomyNav
          parentSite={parentSite}
          homeHref={earthAstronomyHomeHref}
        />
      ) : geography ? (
        <GeographyNav parentSite={parentSite} homeHref={geographyHomeHref} />
      ) : history ? (
        <HistoryNav parentSite={parentSite} homeHref={historyHomeHref} />
      ) : math ? (
        <MathNav parentSite={parentSite} homeHref={mathHomeHref} />
      ) : biology ? (
        <BiologyNav parentSite={parentSite} homeHref={biologyHomeHref} />
      ) : literature ? (
        <LiteratureNav parentSite={parentSite} homeHref={literatureHomeHref} />
      ) : art ? (
        <ArtNav parentSite={parentSite} homeHref={artHomeHref} />
      ) : economics ? (
        <EconomicsNav parentSite={parentSite} homeHref={economicsHomeHref} />
      ) : etch ? (
        <EtchNav parentSite={parentSite} homeHref={etchHomeHref} />
      ) : study ? (
        <StudyNav parentSite={parentSite} />
      ) : (
        <SiteNav />
      )}
      {children}
      {travel ? (
        <TravelFooter parentSite={parentSite} />
      ) : cooking ? (
        <CookingFooter parentSite={parentSite} />
      ) : writing ? (
        <WritingFooter parentSite={parentSite} homeHref={writingHomeHref} />
      ) : life ? (
        <LifeFooter parentSite={parentSite} homeHref={lifeHomeHref} mainSite={mainSite} />
      ) : faithtech ? (
        <FaithTechFooter parentSite={parentSite} homeHref={faithtechHomeHref} mainSite={mainSite} />
      ) : physics ? (
        <PhysicsFooter
          parentSite={parentSite}
          homeHref={physicsHomeHref}
          mainSite={mainSite}
        />
      ) : apologetics ? (
        <ApologeticsFooter
          parentSite={parentSite}
          homeHref={apologeticsHomeHref}
          mainSite={mainSite}
        />
      ) : earthAstronomy ? (
        <EarthAstronomyFooter
          parentSite={parentSite}
          homeHref={earthAstronomyHomeHref}
        />
      ) : geography ? (
        <GeographyFooter
          parentSite={parentSite}
          homeHref={geographyHomeHref}
          mainSite={mainSite}
        />
      ) : history ? (
        <HistoryFooter
          parentSite={parentSite}
          homeHref={historyHomeHref}
          mainSite={mainSite}
        />
      ) : math ? (
        <MathFooter
          parentSite={parentSite}
          homeHref={mathHomeHref}
          mainSite={mainSite}
        />
      ) : biology ? (
        <BiologyFooter
          parentSite={parentSite}
          homeHref={biologyHomeHref}
          mainSite={mainSite}
        />
      ) : literature ? (
        <LiteratureFooter
          parentSite={parentSite}
          homeHref={literatureHomeHref}
          mainSite={mainSite}
        />
      ) : art ? (
        <ArtFooter
          parentSite={parentSite}
          homeHref={artHomeHref}
          mainSite={mainSite}
        />
      ) : economics ? (
        <EconomicsFooter
          parentSite={parentSite}
          homeHref={economicsHomeHref}
          mainSite={mainSite}
        />
      ) : etch ? (
        <EtchFooter parentSite={parentSite} homeHref={etchHomeHref} />
      ) : study ? (
        <StudyFooter parentSite={parentSite} />
      ) : (
        <SiteFooter />
      )}
    </>
  )
}
