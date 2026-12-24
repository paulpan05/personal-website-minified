'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import SiteNav from '@/components/SiteNav/SiteNav'
import SiteFooter from '@/components/SiteFooter/SiteFooter'
import type { MainSite, ParentSite } from '@/lib/study/hosts'
import {
  NAV_ENTRIES,
  groupNavEntries,
  navLayout,
  type NavEntry,
} from '@/lib/study/sections'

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

function isActive(pathname: string, entry: NavEntry): boolean {
  return pathname === entry.route || pathname.startsWith(`${entry.route}/`)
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
  if (signedIn === null) return null
  return signedIn ? (
    <Link href="/account" className="collapsible">
      Account
    </Link>
  ) : (
    <Link href="/sign-in" className="collapsible">
      Sign in
    </Link>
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
        <a className="study-external" href={parentSite.href}>
          {parentSite.label} <span aria-hidden="true">↗</span>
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
          {parentSite.label} <span aria-hidden="true">↗</span>
        </a>
      </nav>
    </footer>
  )
}

/**
 * Host-conditional chrome. Study subdomains get the Study Hub
 * header/footer; main hosts keep the personal chrome. On localhost
 * and Workers previews (which serve both), study routes get study
 * chrome and everything else personal chrome — study routes 404 on
 * main hosts, so route alone is a safe signal there.
 */
export default function SiteChrome({
  studyHost,
  parentSite,
  mainSite,
  children,
}: {
  studyHost: boolean
  parentSite: ParentSite
  mainSite: MainSite
  children: React.ReactNode
}) {
  const pathname = usePathname()
  const study = studyHost || isStudyRoute(pathname)
  return (
    <>
      {study ? (
        <StudyNav parentSite={parentSite} />
      ) : (
        <SiteNav studyHref={mainSite.studyHref} />
      )}
      {children}
      {study ? (
        <StudyFooter parentSite={parentSite} />
      ) : (
        <SiteFooter studyHref={mainSite.studyHref} />
      )}
    </>
  )
}
