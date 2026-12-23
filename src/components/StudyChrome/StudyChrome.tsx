'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import SiteNav from '@/components/SiteNav/SiteNav'
import SiteFooter from '@/components/SiteFooter/SiteFooter'
import type { MainSite, ParentSite } from '@/lib/study/hosts'

const STUDY_LINKS = [
  { label: 'System Design', href: '/system-design' },
  { label: 'DSA', href: '/dsa' },
  { label: 'Library', href: '/library' },
]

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
    STUDY_LINKS.some(
      (link) => pathname === link.href || pathname.startsWith(`${link.href}/`),
    )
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

function StudyNav({ parentSite }: { parentSite: ParentSite }) {
  const pathname = usePathname()
  const [menuOpen, setMenuOpen] = useState(false)
  const [menuPathname, setMenuPathname] = useState(pathname)
  if (pathname !== menuPathname) {
    setMenuPathname(pathname)
    setMenuOpen(false)
  }
  const hubActive = pathname === '/'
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
        {STUDY_LINKS.map((link) => {
          const active =
            pathname === link.href || pathname.startsWith(`${link.href}/`)
          return (
            <Link
              key={link.href}
              href={link.href}
              aria-current={active ? 'page' : undefined}
              className={
                [active ? 'active' : '', 'collapsible'].join(' ').trim() ||
                undefined
              }
            >
              {link.label}
            </Link>
          )
        })}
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
        {STUDY_LINKS.map((link) => (
          <Link key={link.href} href={link.href}>
            {link.label}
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
