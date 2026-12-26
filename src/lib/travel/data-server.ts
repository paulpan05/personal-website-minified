import { getDb } from '@/lib/db'
import type { Identity } from './auth'
import type {
  DecisionEntry,
  FlightLeg,
  GroundTransport,
  KnowledgeEntry,
  PackingItem,
  PortalData,
  Stay,
  Trip,
  TripDetail,
} from './data'
import { devPortalData, devTripDetail } from './dev-fixture'
import { SOURCE_PACKS, type SourcePack } from './source-packs'

/**
 * Travel data layer (D1 `travel_*`, migration 0013). Every query
 * is scoped to the internal `owner_id` from the identity seam —
 * authorization is app-layer even behind the Access edge gate.
 * No DB binding / missing table answers an explicit unavailable
 * state (repo convention), never a 500. The localhost dev identity
 * reads the synthetic fixture instead of D1.
 */

export type DataResult<T> =
  | { ok: true; data: T }
  | { ok: false; error: string }

function unavailable<T>(error: string): DataResult<T> {
  return { ok: false, error }
}

function dbFailure<T>(error: unknown): DataResult<T> {
  const message = error instanceof Error ? error.message : ''
  if (/no such table/i.test(message)) {
    return unavailable(
      'travel unavailable: tables missing (apply migration 0013)',
    )
  }
  console.error('[travel] database error', message)
  return unavailable('travel unavailable: database error')
}

interface TripRow {
  id: string
  title: string
  destination: string
  country_code: string
  starts_on: string
  ends_on: string
  purpose: string
  status: string
  notes: string
}

const rowToTrip = (r: TripRow): Trip => ({
  id: r.id,
  title: r.title,
  destination: r.destination,
  countryCode: r.country_code,
  startsOn: r.starts_on,
  endsOn: r.ends_on,
  purpose: r.purpose,
  status: r.status as Trip['status'],
  notes: r.notes,
})

export async function loadPortalData(
  identity: Identity,
): Promise<DataResult<PortalData>> {
  if (identity.provider === 'dev') return { ok: true, data: devPortalData() }
  const db = getDb()
  if (!db) return unavailable('travel unavailable: no database binding')
  try {
    const trips = await db
      .prepare(
        `SELECT id, title, destination, country_code, starts_on, ends_on,
                purpose, status, notes
         FROM travel_trips WHERE owner_id = ?1
         ORDER BY starts_on DESC`,
      )
      .bind(identity.userId)
      .all<TripRow>()
    const knowledge = await db
      .prepare(
        `SELECT id, title, category, body, source, language, checked_on,
                access_method, recheck
         FROM travel_knowledge WHERE owner_id = ?1
         ORDER BY category ASC, title ASC`,
      )
      .bind(identity.userId)
      .all<{
        id: string
        title: string
        category: string
        body: string
        source: string
        language: string
        checked_on: string
        access_method: string
        recheck: number
      }>()
    const packs = await db
      .prepare(
        `SELECT id, country_code, country, languages, map_provider_id,
                datum, sources, practicalities
         FROM travel_source_packs ORDER BY country ASC`,
      )
      .all<{
        id: string
        country_code: string
        country: string
        languages: string
        map_provider_id: string
        datum: string
        sources: string
        practicalities: string
      }>()
    const parse = <T,>(raw: string, fallback: T): T => {
      try {
        return JSON.parse(raw) as T
      } catch {
        return fallback
      }
    }
    return {
      ok: true,
      data: {
        devFixture: false,
        trips: trips.results.map(rowToTrip),
        knowledge: knowledge.results.map(
          (r): KnowledgeEntry => ({
            id: r.id,
            title: r.title,
            category: r.category,
            body: r.body,
            source: r.source,
            language: r.language,
            checkedOn: r.checked_on,
            accessMethod: r.access_method,
            recheck: r.recheck === 1,
          }),
        ),
        packs:
          packs.results.length > 0
            ? packs.results.map(
                (r): SourcePack => ({
                  id: r.id,
                  countryCode: r.country_code,
                  country: r.country,
                  languages: parse(r.languages, []),
                  mapProviderId: r.map_provider_id,
                  datum: r.datum as SourcePack['datum'],
                  sources: parse(r.sources, []),
                  practicalities: parse(r.practicalities, []),
                }),
              )
            : SOURCE_PACKS,
      },
    }
  } catch (error) {
    return dbFailure(error)
  }
}

export async function loadTripDetail(
  identity: Identity,
  tripId: string,
): Promise<DataResult<TripDetail | null>> {
  if (identity.provider === 'dev') {
    return { ok: true, data: devTripDetail(tripId) }
  }
  const db = getDb()
  if (!db) return unavailable('travel unavailable: no database binding')
  try {
    const trip = await db
      .prepare(
        `SELECT id, title, destination, country_code, starts_on, ends_on,
                purpose, status, notes
         FROM travel_trips WHERE owner_id = ?1 AND id = ?2`,
      )
      .bind(identity.userId, tripId)
      .first<TripRow>()
    if (!trip) return { ok: true, data: null }
    const legs = await db
      .prepare(
        `SELECT id, trip_id, airline, flight_number, from_code, from_terminal,
                to_code, to_terminal, departs_at, departs_tz, arrives_at,
                arrives_tz, seat, cabin, confirmation, checkin_status, status
         FROM travel_flight_legs WHERE owner_id = ?1 AND trip_id = ?2
         ORDER BY departs_at ASC`,
      )
      .bind(identity.userId, tripId)
      .all<Record<string, string>>()
    const stays = await db
      .prepare(
        `SELECT id, trip_id, name, area, checkin_on, checkout_on, details
         FROM travel_stays WHERE owner_id = ?1 AND trip_id = ?2
         ORDER BY checkin_on ASC`,
      )
      .bind(identity.userId, tripId)
      .all<Record<string, string>>()
    const ground = await db
      .prepare(
        `SELECT id, trip_id, mode, route, timing, cost_notes
         FROM travel_ground_transport WHERE owner_id = ?1 AND trip_id = ?2
         ORDER BY sort_order ASC`,
      )
      .bind(identity.userId, tripId)
      .all<Record<string, string>>()
    const decisions = await db
      .prepare(
        `SELECT id, trip_id, decided_on, title, decision, estimates,
                alternatives, outcome
         FROM travel_decisions WHERE owner_id = ?1 AND trip_id = ?2
         ORDER BY decided_on ASC`,
      )
      .bind(identity.userId, tripId)
      .all<Record<string, string>>()
    const packing = await db
      .prepare(
        `SELECT id, trip_id, label, category, packed, sort_order
         FROM travel_packing_items WHERE owner_id = ?1 AND trip_id = ?2
         ORDER BY category ASC, sort_order ASC, label ASC`,
      )
      .bind(identity.userId, tripId)
      .all<{
        id: string
        trip_id: string
        label: string
        category: string
        packed: number
        sort_order: number
      }>()
    return {
      ok: true,
      data: {
        trip: rowToTrip(trip),
        legs: legs.results.map(
          (r): FlightLeg => ({
            id: r.id,
            tripId: r.trip_id,
            airline: r.airline,
            flightNumber: r.flight_number,
            fromCode: r.from_code,
            fromTerminal: r.from_terminal,
            toCode: r.to_code,
            toTerminal: r.to_terminal,
            departsAt: r.departs_at,
            departsTz: r.departs_tz,
            arrivesAt: r.arrives_at,
            arrivesTz: r.arrives_tz,
            seat: r.seat,
            cabin: r.cabin,
            confirmation: r.confirmation,
            checkinStatus: r.checkin_status,
            status: r.status,
          }),
        ),
        stays: stays.results.map(
          (r): Stay => ({
            id: r.id,
            tripId: r.trip_id,
            name: r.name,
            area: r.area,
            checkinOn: r.checkin_on,
            checkoutOn: r.checkout_on,
            details: r.details,
          }),
        ),
        ground: ground.results.map(
          (r): GroundTransport => ({
            id: r.id,
            tripId: r.trip_id,
            mode: r.mode,
            route: r.route,
            timing: r.timing,
            costNotes: r.cost_notes,
          }),
        ),
        decisions: decisions.results.map(
          (r): DecisionEntry => ({
            id: r.id,
            tripId: r.trip_id,
            decidedOn: r.decided_on,
            title: r.title,
            decision: r.decision,
            estimates: r.estimates,
            alternatives: r.alternatives,
            outcome: r.outcome,
          }),
        ),
        packing: packing.results.map(
          (r): PackingItem => ({
            id: r.id,
            tripId: r.trip_id,
            label: r.label,
            category: r.category,
            packed: r.packed === 1,
            sortOrder: r.sort_order,
          }),
        ),
      },
    }
  } catch (error) {
    return dbFailure(error)
  }
}

/** Toggle one packing item; scoped to owner, returns new state. */
export async function setPackingItem(
  identity: Identity,
  itemId: string,
  packed: boolean,
): Promise<DataResult<{ id: string; packed: boolean }>> {
  if (identity.provider === 'dev') {
    return { ok: true, data: { id: itemId, packed } }
  }
  const db = getDb()
  if (!db) return unavailable('travel unavailable: no database binding')
  try {
    const result = await db
      .prepare(
        `UPDATE travel_packing_items SET packed = ?1, updated_at = ?2
         WHERE owner_id = ?3 AND id = ?4`,
      )
      .bind(packed ? 1 : 0, new Date().toISOString(), identity.userId, itemId)
      .run()
    if (!result.meta || result.meta.changes === 0) {
      return unavailable('packing item not found')
    }
    return { ok: true, data: { id: itemId, packed } }
  } catch (error) {
    return dbFailure(error)
  }
}
