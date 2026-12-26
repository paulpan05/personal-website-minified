import Link from 'next/link'
import type { Identity } from '@/lib/travel/auth'
import { travelLogoutUrl } from '@/lib/travel/auth'
import { nextUpcomingLeg, type PortalData, type TripDetail } from '@/lib/travel/data'
import { MAP_PROVIDERS, mapProviderForCountry } from '@/lib/travel/geo'
import { Countdown, PackingChecklist } from './TravelClient'

/**
 * Travel portal surfaces. Server-rendered, mobile-first, minimal
 * JS (countdown + packing checklist only). Titles/metadata never
 * carry trip details — pages are just "Travel".
 */

export function TravelBlocked() {
  return (
    <main className="travel-main">
      <p className="travel-eyebrow">Travel · private</p>
      <h1>Sign-in required</h1>
      <p>
        This portal is owner-only. If you are the owner, sign in through
        Cloudflare Access — this page means the app could not verify an
        identity (the Access gate may not be configured yet, in which case
        the portal stays closed by design).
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
        <Link href="/">← Travel home</Link>
      </p>
    </main>
  )
}

function formatWhen(iso: string, tz: string): string {
  try {
    return new Intl.DateTimeFormat('en-US', {
      timeZone: tz,
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
      timeZoneName: 'short',
    }).format(new Date(iso))
  } catch {
    return iso
  }
}

export function TravelHome({
  identity,
  data,
  nextLegs,
}: {
  identity: Identity
  data: PortalData
  /** Next upcoming leg per trip id, for countdowns. */
  nextLegs: Record<string, { departsAt: string; label: string } | null>
}) {
  const logout = travelLogoutUrl()
  return (
    <main className="travel-main">
      <p className="travel-eyebrow">Travel · private</p>
      <h1>Trips</h1>
      <p className="travel-meta">
        Signed in as {identity.email} ({identity.provider})
        {data.devFixture ? ' · dev fixture data' : ''}
        {logout ? (
          <>
            {' · '}
            <a href={logout}>Sign out</a>
          </>
        ) : null}
      </p>

      {data.trips.length === 0 ? (
        <p className="travel-empty">No trips recorded yet.</p>
      ) : (
        <ul className="travel-cards">
          {data.trips.map((trip) => {
            const next = nextLegs[trip.id]
            return (
              <li key={trip.id} className="travel-card">
                <p className="travel-meta">
                  {trip.startsOn} → {trip.endsOn} · {trip.status}
                </p>
                <h2>
                  <Link href={`/trips/${trip.id}`}>{trip.title}</Link>
                </h2>
                <p>{trip.destination}</p>
                {next ? (
                  <p>
                    <Countdown targetIso={next.departsAt} label={next.label} />
                  </p>
                ) : null}
              </li>
            )
          })}
        </ul>
      )}

      <nav className="travel-home-links" aria-label="Travel sections">
        <Link href="/knowledge">
          Knowledge ({data.knowledge.length})
        </Link>
        <Link href="/source-packs">
          Source packs ({data.packs.length})
        </Link>
      </nav>
    </main>
  )
}

export function TravelTrip({ detail }: { detail: TripDetail }) {
  const { trip, legs, stays, ground, decisions, packing } = detail
  const nextLeg = nextUpcomingLeg(legs)
  const provider = mapProviderForCountry(trip.countryCode || 'US')
  return (
    <main className="travel-main">
      <p className="travel-eyebrow">
        <Link href="/">← Trips</Link>
      </p>
      <h1>{trip.title}</h1>
      <p className="travel-meta">
        {trip.startsOn} → {trip.endsOn} · {trip.status}
        {trip.purpose ? ` · ${trip.purpose}` : ''}
      </p>
      <p>{trip.destination}</p>
      {trip.notes ? <p>{trip.notes}</p> : null}
      {nextLeg ? (
        <p className="travel-next">
          <Countdown
            targetIso={nextLeg.departsAt}
            label={`Next: ${nextLeg.flightNumber || nextLeg.airline} ${nextLeg.fromCode} → ${nextLeg.toCode}`}
          />
        </p>
      ) : null}

      <section aria-labelledby="travel-legs">
        <h2 id="travel-legs">Flights</h2>
        {legs.length === 0 ? (
          <p className="travel-empty">No flight legs recorded.</p>
        ) : (
          <ol className="travel-timeline">
            {legs.map((leg) => (
              <li key={leg.id} className="travel-card">
                <p className="travel-meta">
                  {leg.status}
                  {leg.checkinStatus ? ` · check-in: ${leg.checkinStatus}` : ''}
                </p>
                <h3>
                  {leg.airline} {leg.flightNumber}
                </h3>
                <p>
                  {leg.fromCode}
                  {leg.fromTerminal ? ` ${leg.fromTerminal}` : ''} → {leg.toCode}
                  {leg.toTerminal ? ` ${leg.toTerminal}` : ''}
                </p>
                <p className="travel-meta">
                  Departs {formatWhen(leg.departsAt, leg.departsTz)}
                  <br />
                  Arrives {formatWhen(leg.arrivesAt, leg.arrivesTz)}
                </p>
                <p className="travel-meta">
                  {leg.seat ? `Seat ${leg.seat}` : 'Seat unrecorded'}
                  {leg.cabin ? ` · ${leg.cabin}` : ''}
                  {leg.confirmation ? ` · Conf ${leg.confirmation}` : ''}
                </p>
              </li>
            ))}
          </ol>
        )}
      </section>

      <section aria-labelledby="travel-stays">
        <h2 id="travel-stays">Stay</h2>
        {stays.length === 0 ? (
          <p className="travel-empty">Stay unrecorded.</p>
        ) : (
          <ul className="travel-cards">
            {stays.map((stay) => (
              <li key={stay.id} className="travel-card">
                <h3>{stay.name || 'Stay'}</h3>
                <p className="travel-meta">
                  {stay.checkinOn} → {stay.checkoutOn}
                  {stay.area ? ` · ${stay.area}` : ''}
                </p>
                {stay.details ? <p>{stay.details}</p> : null}
                <p>
                  <a
                    href={provider.deepLink({
                      name: stay.name || trip.destination,
                      localAddress: stay.area || undefined,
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

      <section aria-labelledby="travel-ground">
        <h2 id="travel-ground">Ground transport</h2>
        {ground.length === 0 ? (
          <p className="travel-empty">No ground transport recorded.</p>
        ) : (
          <ul className="travel-cards">
            {ground.map((g) => (
              <li key={g.id} className="travel-card">
                <h3>{g.mode}</h3>
                <p>{g.route}</p>
                <p className="travel-meta">
                  {g.timing}
                  {g.costNotes ? ` · ${g.costNotes}` : ''}
                </p>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section aria-labelledby="travel-packing">
        <h2 id="travel-packing">Packing</h2>
        <PackingChecklist items={packing} />
      </section>

      <section aria-labelledby="travel-decisions">
        <h2 id="travel-decisions">Decision log</h2>
        {decisions.length === 0 ? (
          <p className="travel-empty">No decisions logged.</p>
        ) : (
          <ol className="travel-cards">
            {decisions.map((d) => (
              <li key={d.id} className="travel-card">
                <p className="travel-meta">{d.decidedOn}</p>
                <h3>{d.title}</h3>
                <p>{d.decision}</p>
                {d.estimates ? (
                  <p className="travel-meta">Estimates then: {d.estimates}</p>
                ) : null}
                {d.alternatives ? (
                  <p className="travel-meta">Alternatives: {d.alternatives}</p>
                ) : null}
                {d.outcome ? <p>Outcome: {d.outcome}</p> : null}
              </li>
            ))}
          </ol>
        )}
      </section>

      <nav className="travel-home-links" aria-label="Travel sections">
        <Link href="/knowledge">Knowledge</Link>
        <Link href="/source-packs">Source packs</Link>
      </nav>
    </main>
  )
}

export function TravelKnowledge({ data }: { data: PortalData }) {
  return (
    <main className="travel-main">
      <p className="travel-eyebrow">
        <Link href="/">← Trips</Link>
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
                {entry.checkedOn ? ` · checked ${entry.checkedOn}` : ''}
                {entry.recheck ? ' · recheck before relying' : ''}
              </p>
              <h2>{entry.title}</h2>
              <p>{entry.body}</p>
              <p className="travel-meta">
                Source: {entry.source || 'unrecorded'} · {entry.language}
                {entry.accessMethod ? ` · via ${entry.accessMethod}` : ''}
              </p>
            </li>
          ))}
        </ul>
      )}
    </main>
  )
}

export function TravelSourcePacks({ data }: { data: PortalData }) {
  return (
    <main className="travel-main">
      <p className="travel-eyebrow">
        <Link href="/">← Trips</Link>
      </p>
      <h1>Source packs</h1>
      <p className="travel-meta">
        {data.packs.length} packs · a new country is a new pack, not new
        code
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
                      {source.name}
                      {source.localName ? ` ${source.localName}` : ''}
                    </strong>{' '}
                    <span className="travel-meta">
                      {source.kind} · {source.language}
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
    </main>
  )
}
