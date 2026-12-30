import { publicSurfacesForHost } from '@/lib/surfaces'
import { SITES_HUB_ROUTE } from '@/lib/study/hosts'

// Homepage listing of the public surfaces, derived from the single
// registry (src/lib/surfaces.ts) in nav/footer/hub order and paired
// to the domain being served. The owner-only Travel portal is
// deliberately absent (hidden by design, Dec 25, 2026). The full
// listing with audiences lives on the Sites Hub.
export default function Surfaces({ host }: { host: string }) {
  const surfaces = publicSurfacesForHost(host)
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
      <p className="meta-block">
        <a href={SITES_HUB_ROUTE}>All sites: Sites Hub</a>
      </p>
    </section>
  )
}
