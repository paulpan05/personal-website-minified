import Link from 'next/link'
import type { Identity } from '@/lib/travel/auth'
import { travelLogoutUrl } from '@/lib/travel/auth'
import type {
  DestinationDetail,
  KnowledgeEntry,
  PortalData,
} from '@/lib/travel/data'
import { MAP_PROVIDERS, mapProviderForCountry } from '@/lib/travel/geo'
import {
  REGISTRY_EXCLUSIONS,
  SELECTION_CRITERIA,
} from '@/lib/travel/destinations'
import { DestinationBrowser, PrepChecklist } from './TravelClient'
import { TravelMap, type MapKeys } from './TravelMap'
import {
  MAP_PROVIDER_REGISTRY,
  sourceLink,
} from '@/lib/travel/registry'

/** Browser map keys are public, domain-restricted values; read
 * server-side from env so dashboard vars work without rebuild.
 * Unset = key-gated SDK inert, MapLibre fallback renders. */
function configuredMapKeys(): MapKeys {
  const keys: Record<string, string> = {}
  const extraKeys: Record<string, string> = {}
  for (const def of MAP_PROVIDER_REGISTRY) {
    if (def.keyEnvVar && process.env[def.keyEnvVar]) {
      keys[def.id] = process.env[def.keyEnvVar] as string
    }
    if (def.extraKeyEnvVar && process.env[def.extraKeyEnvVar]) {
      extraKeys[def.id] = process.env[def.extraKeyEnvVar] as string
    }
  }
  return { keys, extraKeys }
}

/**
 * Travel portal surfaces: destination-first trip prep (owner
 * correction Dec 26, 2026 — not a current-trip tracker).
 * Server-rendered, mobile-first. Titles/metadata stay bare
 * "Travel"; no personal data in URLs/titles/OG.
 */

export function TravelBlocked() {
  return (
    <main className="travel-main">
      <p className="travel-eyebrow">Travel · private</p>
      <h1>Sign-in required</h1>
      <p>
        This portal is owner-only. If you are the owner, sign in through
        Cloudflare Access — this page means the app could not verify an
        identity.
      </p>
    </main>
  )
}

export function TravelUnavailable({ error }: { error: string }) {
  return (
    <main className="travel-main">
      <p className="travel-eyebrow">Travel · private</p>
      <h1>Temporarily unavailable</h1>
      <p role="alert">{error}</p>
      <p>
        <Link href="/">← Destinations</Link>
      </p>
    </main>
  )
}

function TravelNav() {
  return (
    <nav className="travel-home-links" aria-label="Travel sections">
      <Link href="/">Destinations</Link>
      <Link href="/knowledge">Knowledge</Link>
      <Link href="/source-packs">Source packs</Link>
    </nav>
  )
}

export function TravelHome({
  identity,
  data,
}: {
  identity: Identity
  data: PortalData
}) {
  const logout = travelLogoutUrl()
  return (
    <main className="travel-main">
      <p className="travel-eyebrow">Travel · private</p>
      <h1>Destinations</h1>
      <p className="travel-meta">
        Trip prep for locations around the world — research before
        going, provenance on every entry. Signed in as {identity.email} (
        {identity.provider})
        {data.devFixture ? ' · dev fixture data' : ''}
        {logout ? (
          <>
            {' · '}
            <a href={logout}>Sign out</a>
          </>
        ) : null}
      </p>

      <DestinationBrowser summaries={data.destinations} />

      <section aria-labelledby="travel-methodology">
        <h2 id="travel-methodology">How destinations are chosen</h2>
        <p>
          Criteria first, cities derived from the criteria alone.
          Every destination page states the criterion it meets.
        </p>
        <ul className="travel-sources">
          {SELECTION_CRITERIA.map((criterion) => (
            <li key={criterion.title}>
              <strong>{criterion.title}.</strong> {criterion.detail}
            </li>
          ))}
        </ul>
        <h3>Deliberately excluded</h3>
        <ul className="travel-sources">
          {REGISTRY_EXCLUSIONS.map((exclusion) => (
            <li key={exclusion}>{exclusion}</li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="travel-prep-standard">
        <h2 id="travel-prep-standard">Prep standard</h2>
        <p>
          Every destination is researched to one standard: entry/visa
          basics (generic, passport-dependent), best season, money and
          payment, connectivity, getting around, stay areas, safety,
          budget tier, local phrases, places, and the local source
          ecosystem in its country pack — each entry dated with
          provenance. Status reads prepped when that standard is met;
          flagged destinations (access or safety restrictions define
          the prep) stay researching and are framed honestly, never
          recommended. Time-sensitive items remain explicit recheck
          todos; unverified source URLs are marked unverified, never
          guessed.
        </p>
      </section>

      <section aria-labelledby="travel-research-workflow">
        <h2 id="travel-research-workflow">Research workflow</h2>
        <p>
          Country-local sources in the local language via cloud browser
          (Baidu/Dianping/Xiaohongshu, Tabelog, Naver/Kakao — see source
          packs), not Western aggregators alone. Social discovery is
          leads, not facts: cross-check hours/prices against primary
          listings, date everything, flag recheck. If a login wall
          blocks research, the owner logs into his own accounts himself
          — never raw passwords in chat.
        </p>
      </section>

      <TravelNav />
    </main>
  )
}

function PrepSection({ title, body }: { title: string; body: string }) {
  return (
    <section>
      <h2>{title}</h2>
      <p>{body || 'Research TODO — not yet verified.'}</p>
    </section>
  )
}

function KnowledgeList({ entries }: { entries: KnowledgeEntry[] }) {
  if (entries.length === 0) {
    return <p className="travel-empty">No knowledge entries yet.</p>
  }
  return (
    <ul className="travel-cards">
      {entries.map((entry) => (
        <li key={entry.id} className="travel-card">
          <p className="travel-meta">
            {entry.category}
            {entry.checkedOn ? ` · checked ${entry.checkedOn}` : ''}
            {entry.recheck ? ' · recheck before relying' : ''}
          </p>
          <h3>{entry.title}</h3>
          <p>{entry.body}</p>
          <p className="travel-meta">
            Source: {entry.source || 'unrecorded'} · {entry.language}
            {entry.accessMethod ? ` · via ${entry.accessMethod}` : ''}
          </p>
        </li>
      ))}
    </ul>
  )
}

export function TravelDestination({ detail }: { detail: DestinationDetail }) {
  const { destination: d, pack, places, prep, knowledge } = detail
  const provider =
    (pack && MAP_PROVIDERS[pack.mapProviderId]) ||
    mapProviderForCountry(d.countryCode || 'US')
  const point =
    d.lat !== null && d.lng !== null ? { lat: d.lat, lng: d.lng } : undefined
  return (
    <main className="travel-main">
      <p className="travel-eyebrow">
        <Link href="/">← Destinations</Link>
      </p>
      <h1>
        {d.name}
        {d.localName && d.localName !== d.name ? ` ${d.localName}` : ''}
      </h1>
      <p className="travel-meta">
        {d.region} · {d.country} · {d.status} ·{' '}
        {d.languages.join(', ')}
        {d.checkedOn ? ` · checked ${d.checkedOn}` : ''}
        {d.recheck ? ' · recheck before relying' : ''}
      </p>
      <p>{d.summary}</p>
      {d.rationale ? (
        <p className="travel-meta">Selection rationale: {d.rationale}</p>
      ) : null}
      {point ? (
        <section aria-labelledby="travel-map">
          <h2 id="travel-map">Map</h2>
          <TravelMap
            countryCode={d.countryCode}
            center={point}
            markers={[
              { name: d.name, point },
              ...places
                .filter((place) => place.lat !== null && place.lng !== null)
                .map((place) => ({
                  name: place.name,
                  point: { lat: place.lat as number, lng: place.lng as number },
                })),
            ]}
            mapKeys={configuredMapKeys()}
          />
          <p>
            <a
              href={provider.deepLink({
                name: d.name,
                localAddress: d.localName,
                point,
              })}
              target="_blank"
              rel="noreferrer"
            >
              Open in {provider.label} app ↗
            </a>
          </p>
        </section>
      ) : null}

      <PrepSection title="Why go" body={d.whyGo} />
      <PrepSection title="Best season / weather" body={d.bestSeason} />
      <PrepSection title="Entry / visa" body={d.entryVisa} />
      <PrepSection title="Money / payment" body={d.moneyPayment} />
      <PrepSection title="Connectivity" body={d.connectivity} />
      <PrepSection title="Getting around" body={d.gettingAround} />
      <PrepSection title="Stay areas" body={d.stayAreas} />
      <PrepSection title="Safety" body={d.safety} />
      <PrepSection title="Budget notes" body={d.budgetNotes} />

      <section aria-labelledby="travel-phrases">
        <h2 id="travel-phrases">Language / phrases</h2>
        {d.phrases.length === 0 ? (
          <p className="travel-empty">No phrases recorded yet.</p>
        ) : (
          <ul className="travel-sources">
            {d.phrases.map((phrase) => (
              <li key={phrase.local}>
                <strong>{phrase.local}</strong>{' '}
                <span className="travel-meta">
                  {phrase.romanization} — {phrase.meaning}
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section aria-labelledby="travel-places">
        <h2 id="travel-places">Food &amp; sights</h2>
        {places.length === 0 ? (
          <p className="travel-empty">
            No places recorded yet — research TODO (local sources first).
          </p>
        ) : (
          <ul className="travel-cards">
            {places.map((place) => (
              <li key={place.id} className="travel-card">
                <p className="travel-meta">
                  {place.kind}
                  {place.area ? ` · ${place.area}` : ''}
                  {place.checkedOn ? ` · checked ${place.checkedOn}` : ''}
                  {place.recheck ? ' · recheck' : ''}
                </p>
                <h3>
                  {place.name}
                  {place.localName ? ` ${place.localName}` : ''}
                </h3>
                {place.note ? <p>{place.note}</p> : null}
                <p className="travel-meta">
                  Source: {place.source || 'unrecorded'}
                </p>
                <p>
                  <a
                    href={provider.deepLink({
                      name: place.name,
                      localAddress: place.localName || place.area || undefined,
                      point:
                        place.lat !== null && place.lng !== null
                          ? { lat: place.lat, lng: place.lng }
                          : undefined,
                    })}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Open in {provider.label} ↗
                  </a>
                </p>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section aria-labelledby="travel-prep">
        <h2 id="travel-prep">Prep checklist</h2>
        <PrepChecklist items={prep} />
      </section>

      <section aria-labelledby="travel-destination-knowledge">
        <h2 id="travel-destination-knowledge">Knowledge</h2>
        <KnowledgeList entries={knowledge} />
      </section>

      {pack ? (
        <section aria-labelledby="travel-destination-pack">
          <h2 id="travel-destination-pack">Local sources ({pack.country})</h2>
          <ul className="travel-sources">
            {pack.sources.map((source) => (
              <li key={source.name}>
                <strong>
                  {sourceLink(pack.id, source.name) ? (
                    <a
                      href={sourceLink(pack.id, source.name)?.url}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {source.name}
                      {source.localName ? ` ${source.localName}` : ''} ↗
                    </a>
                  ) : (
                    <>
                      {source.name}
                      {source.localName ? ` ${source.localName}` : ''}
                    </>
                  )}
                </strong>{' '}
                <span className="travel-meta">
                  {source.kind} · {source.language}
                  {sourceLink(pack.id, source.name)
                    ? sourceLink(pack.id, source.name)?.urlVerified
                      ? ''
                      : ' · URL unverified'
                    : ' · URL unverified'}
                </span>
                <br />
                {source.note}
              </li>
            ))}
          </ul>
          <p>
            <Link href="/source-packs">All source packs →</Link>
          </p>
        </section>
      ) : null}

      <section aria-labelledby="travel-research-todos">
        <h2 id="travel-research-todos">Research TODOs</h2>
        {d.researchTodos.length === 0 ? (
          <p className="travel-empty">No open research TODOs.</p>
        ) : (
          <ul className="travel-sources">
            {d.researchTodos.map((todo) => (
              <li key={todo}>{todo}</li>
            ))}
          </ul>
        )}
        <p className="travel-meta">Provenance: {d.source || 'unrecorded'}</p>
      </section>

      <TravelNav />
    </main>
  )
}

export function TravelKnowledge({ data }: { data: PortalData }) {
  const destinationName = new Map(
    data.destinations.map((s) => [s.destination.id, s.destination.name]),
  )
  return (
    <main className="travel-main">
      <p className="travel-eyebrow">
        <Link href="/">← Destinations</Link>
      </p>
      <h1>Knowledge</h1>
      <p className="travel-meta">
        {data.knowledge.length} entries · dated, source-noted, recheck
        before relying
      </p>
      {data.knowledge.length === 0 ? (
        <p className="travel-empty">No knowledge entries yet.</p>
      ) : (
        <ul className="travel-cards">
          {data.knowledge.map((entry) => (
            <li key={entry.id} className="travel-card">
              <p className="travel-meta">
                {entry.category}
                {entry.destinationId
                  ? ` · ${destinationName.get(entry.destinationId) ?? entry.destinationId}`
                  : ' · general'}
                {entry.checkedOn ? ` · checked ${entry.checkedOn}` : ''}
                {entry.recheck ? ' · recheck before relying' : ''}
              </p>
              <h2>{entry.title}</h2>
              <p>{entry.body}</p>
              <p className="travel-meta">
                Source: {entry.source || 'unrecorded'} · {entry.language}
                {entry.accessMethod ? ` · via ${entry.accessMethod}` : ''}
              </p>
              {entry.destinationId ? (
                <p>
                  <Link href={`/destinations/${entry.destinationId}`}>
                    Destination prep →
                  </Link>
                </p>
              ) : null}
            </li>
          ))}
        </ul>
      )}
      <TravelNav />
    </main>
  )
}

export function TravelSourcePacks({ data }: { data: PortalData }) {
  return (
    <main className="travel-main">
      <p className="travel-eyebrow">
        <Link href="/">← Destinations</Link>
      </p>
      <h1>Source packs</h1>
      <p className="travel-meta">
        {data.packs.length} packs · a new country is a new pack, not new
        code. Research in the local language via cloud browser; social
        is leads, not facts.
      </p>
      <ul className="travel-cards">
        {data.packs.map((pack) => {
          const provider = MAP_PROVIDERS[pack.mapProviderId]
          return (
            <li key={pack.id} className="travel-card">
              <p className="travel-meta">
                {pack.countryCode} · {pack.languages.join(', ')} · datum{' '}
                {pack.datum}
                {provider ? ` · map: ${provider.label}` : ''}
              </p>
              <h2>{pack.country}</h2>
              <h3>Sources</h3>
              <ul className="travel-sources">
                {pack.sources.map((source) => (
                  <li key={source.name}>
                    <strong>
                      {sourceLink(pack.id, source.name) ? (
                        <a
                          href={sourceLink(pack.id, source.name)?.url}
                          target="_blank"
                          rel="noreferrer"
                        >
                          {source.name}
                          {source.localName ? ` ${source.localName}` : ''} ↗
                        </a>
                      ) : (
                        <>
                          {source.name}
                          {source.localName ? ` ${source.localName}` : ''}
                        </>
                      )}
                    </strong>{' '}
                    <span className="travel-meta">
                      {source.kind} · {source.language}
                      {sourceLink(pack.id, source.name)?.urlVerified
                        ? ''
                        : ' · URL unverified'}
                    </span>
                    <br />
                    {source.note}
                  </li>
                ))}
              </ul>
              <h3>Practicalities</h3>
              <ul className="travel-sources">
                {pack.practicalities.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </li>
          )
        })}
      </ul>
      <TravelNav />
    </main>
  )
}
