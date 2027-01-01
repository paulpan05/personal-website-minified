import Image from 'next/image'
import Link from 'next/link'
import { repoLink } from '@/data/paragraphs'
import { ProfileIconLinks, NewEmail } from '@/data/infos'

// Relative anchors stay on the served main domain; the surface
// links are host-derived (domain-paired). The main nav carries
// Sites Hub only; the footer keeps the individual surfaces.
function sectionLinks(
  studyHref: string,
  cookingHref: string,
  etchHref: string,
  writingHref: string,
  apologeticsHref: string,
  historyHref: string,
  mathHref: string,
  biologyHref: string,
  artHref: string,
) {
  return [
    { label: 'About', href: '/#about' },
    { label: 'Experience', href: '/#experience' },
    { label: 'Projects', href: '/#projects' },
    { label: 'Sites Hub', href: '/sites' },
    { label: 'History', href: historyHref },
    { label: 'Study', href: studyHref },
    { label: 'Cooking', href: cookingHref },
    { label: 'Etch', href: etchHref },
    { label: 'Writing', href: writingHref },
    { label: 'Apologetics', href: apologeticsHref },
    { label: 'Math', href: mathHref },
    { label: 'Biology', href: biologyHref },
    { label: 'Art', href: artHref },
    { label: 'Contact', href: '/#contact' },
  ]
}

export default function SiteFooter({
  studyHref,
  cookingHref,
  etchHref,
  writingHref,
  apologeticsHref,
  historyHref,
  mathHref,
  biologyHref,
  artHref,
}: {
  studyHref: string
  cookingHref: string
  etchHref: string
  writingHref: string
  apologeticsHref: string
  historyHref: string
  mathHref: string
  biologyHref: string
  artHref: string
}) {
  return (
    <footer className="site-footer">
      <Link href="/" className="site-wordmark" aria-label="Home">
        ~/paulpan
      </Link>
      <nav className="site-links" aria-label="Footer">
        {sectionLinks(studyHref, cookingHref, etchHref, writingHref, apologeticsHref, historyHref, mathHref, biologyHref, artHref).map((link) => (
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
