import { mainSiteForHost } from '@/lib/study/hosts'

// Homepage listing of the public surfaces, in the same order as
// the main-site nav/footer (SiteNav/SiteFooter) and paired to the
// domain being served: paulpan.net links to *.paulpan.net,
// panpaul.com to *.panpaul.com. The owner-only Travel portal is
// deliberately absent (hidden by design, Dec 25, 2026).
export default function Surfaces({ host }: { host: string }) {
  const site = mainSiteForHost(host)
  const surfaces = [
    {
      label: 'Study',
      href: site.studyHref,
      blurb:
        'Vetted-source study sections — System Design, DSA, Leadership, AI Engineering, GPU, Mobile, Reliability, and the Language Library — with plans, flashcards, quiz, and lectures.',
    },
    {
      label: 'Cooking',
      href: site.cookingHref,
      blurb: 'Public recipes, browsable signed-out.',
    },
    {
      label: 'Etch',
      href: site.etchHref,
      blurb:
        'Visual microlearning: short card lessons and a daily quiz across finance, philosophy, psychology, history, and science.',
    },
    {
      label: 'Writing',
      href: site.writingHref,
      blurb:
        'How I work with a personal AI agent — commissioning, gates, and postmortems, with deep-dives on the failures.',
    },
    {
      label: 'Apologetics',
      href: site.apologeticsHref,
      blurb:
        'Argument-shaped units with cards, quiz, and practice, judged on accuracy and gentleness.',
    },
  ]
  return (
    <section className="surfaces" id="surfaces" aria-labelledby="surfaces-heading">
      <h2 id="surfaces-heading">
        <span aria-hidden="true" className="prompt">$ </span>Surfaces
      </h2>
      {surfaces.map((surface) => (
        <article key={surface.label} className="card">
          <h3>{surface.label}</h3>
          <p>{surface.blurb}</p>
          <p className="meta-block">
            <a href={surface.href}>{surface.href.replace('https://', '')}</a>
          </p>
        </article>
      ))}
    </section>
  )
}
