import Image from 'next/image'
import Link from 'next/link'
import { repoLink } from '@/data/paragraphs'
import { ProfileIconLinks, NewEmail } from '@/data/infos'

// Footer carries the five main links only (owner, Jan 1, 2027):
// individual surfaces live once in the Sites Hub (/sites, registry
// src/lib/surfaces.ts), not duplicated in footer or main nav.
const SECTION_LINKS = [
  { label: 'About', href: '/#about' },
  { label: 'Experience', href: '/#experience' },
  { label: 'Projects', href: '/#projects' },
  { label: 'Sites Hub', href: '/sites' },
  { label: 'Contact', href: '/#contact' },
]

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <Link href="/" className="site-wordmark" aria-label="Home">
        ~/paulpan
      </Link>
      <nav className="site-links" aria-label="Footer">
        {SECTION_LINKS.map((link) => (
          <Link key={link.href} href={link.href}>
            {link.label}
          </Link>
        ))}
      </nav>
      <section
        className="footer-contact"
        id="contact"
        aria-labelledby="footer-contact-heading"
      >
        <h2 id="footer-contact-heading">
          <span aria-hidden="true" className="prompt">
            ${' '}
          </span>
          More About Me
        </h2>
        <div className="profile-links">
          {ProfileIconLinks.map((profile, index) => (
            <a
              key={index}
              href={profile.link}
              aria-label={profile.site_name}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Image
                src={profile.icon}
                alt={profile.site_name}
                width={50}
                height={50}
                loading="lazy"
              />
            </a>
          ))}
        </div>
        <p>
          <b>Email: </b>
          <a href={`mailto:${NewEmail}`}>{NewEmail}</a>
        </p>
      </section>
      <span className="site-links">
        <a href={repoLink} target="_blank" rel="noopener noreferrer">
          Source
        </a>
      </span>
    </footer>
  )
}
