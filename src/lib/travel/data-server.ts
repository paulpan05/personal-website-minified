import { getDb } from '@/lib/db'
import type { Identity } from './auth'
import type {
  DestinationDetail,
  KnowledgeEntry,
  Place,
  PortalData,
  PrepItem,
} from './data'
import type { Destination, Phrase } from './destinations'
import { devDestinationDetail, devPortalData } from './dev-fixture'
import { SOURCE_PACKS, type SourcePack } from './source-packs'

/**
 * Travel data layer (D1 `travel_*`, migrations 0013 + 0014).
 * Destination-first trip prep; trip tables were dropped in 0014
 * (owner decision Dec 26, 2026). Every query is scoped to the
 * internal `owner_id` from the identity seam. No DB binding /
 * missing table answers an explicit unavailable state, never a
 * 500. The localhost dev identity reads the registry fixture.
 */

export type DataResult<T> =
  | { ok: true; data: T }
  | { ok: false; error: string }

function unavailable<T>(error: string): DataResult<T> {
  return { ok: false, error }
}

function dbFailure<T>(error: unknown): DataResult<T> {
  const message = error instanceof Error ? error.message : ''
  if (/no such table|no such column/i.test(message)) {
    return unavailable(
      'travel unavailable: tables missing (apply migrations 0014 + 0015)',
    )
  }
  console.error('[travel] database error', message)
  return unavailable('travel unavailable: database error')
}

function parse<T>(raw: string, fallback: T): T {
  try {
    return JSON.parse(raw) as T
  } catch {
    return fallback
  }
}

interface DestinationRow {
  id: string
  name: string
  local_name: string
  country: string
  country_code: string
  region: string
  status: string
  origin: string
  rationale: string
  pack_id: string
  lat: number | null
  lng: number | null
  datum: string
  languages: string
  summary: string
  why_go: string
  best_season: string
  entry_visa: string
  money_payment: string
  connectivity: string
  getting_around: string
  stay_areas: string
  safety: string
  budget_notes: string
  phrases: string
  research_todos: string
  source: string
  checked_on: string
  recheck: number
}

const DESTINATION_COLUMNS = `id, name, local_name, country, country_code,
  region, status, origin, rationale, pack_id, lat, lng, datum, languages, summary, why_go,
  best_season, entry_visa, money_payment, connectivity, getting_around,
  stay_areas, safety, budget_notes, phrases, research_todos, source,
  checked_on, recheck`

const rowToDestination = (r: DestinationRow): Destination => ({
  id: r.id,
  name: r.name,
  localName: r.local_name,
  country: r.country,
  countryCode: r.country_code,
  region: r.region,
  status: r.status as Destination['status'],
  origin: (r.origin || 'owner-interest') as Destination['origin'],
  rationale: r.rationale || '',
  packId: r.pack_id,
  lat: r.lat,
  lng: r.lng,
  datum: r.datum as Destination['datum'],
  languages: parse(r.languages, []),
  summary: r.summary,
  whyGo: r.why_go,
  bestSeason: r.best_season,
  entryVisa: r.entry_visa,
  moneyPayment: r.money_payment,
  connectivity: r.connectivity,
  gettingAround: r.getting_around,
  stayAreas: r.stay_areas,
  safety: r.safety,
  budgetNotes: r.budget_notes,
  phrases: parse<Phrase[]>(r.phrases, []),
  researchTodos: parse(r.research_todos, []),
  source: r.source,
  checkedOn: r.checked_on,
  recheck: r.recheck === 1,
})

interface KnowledgeRow {
  id: string
  destination_id: string | null
  title: string
  category: string
  body: string
  source: string
  language: string
  checked_on: string
  access_method: string
  recheck: number
}

const rowToKnowledge = (r: KnowledgeRow): KnowledgeEntry => ({
  id: r.id,
  destinationId: r.destination_id,
  title: r.title,
  category: r.category,
  body: r.body,
  source: r.source,
  language: r.language,
  checkedOn: r.checked_on,
  accessMethod: r.access_method,
  recheck: r.recheck === 1,
})

async function loadPacks(
  db: NonNullable<ReturnType<typeof getDb>>,
): Promise<SourcePack[]> {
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
  if (packs.results.length === 0) return SOURCE_PACKS
  return packs.results.map(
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
}

export async function loadPortalData(
  identity: Identity,
): Promise<DataResult<PortalData>> {
  if (identity.provider === 'dev') return { ok: true, data: devPortalData() }
  const db = getDb()
  if (!db) return unavailable('travel unavailable: no database binding')
  try {
    const destinations = await db
      .prepare(
        `SELECT ${DESTINATION_COLUMNS} FROM travel_destinations
         WHERE owner_id = ?1 ORDER BY region ASC, name ASC`,
      )
      .bind(identity.userId)
      .all<DestinationRow>()
    const prepCounts = await db
      .prepare(
        `SELECT destination_id, COUNT(*) AS total,
                SUM(done) AS done
         FROM travel_prep_items WHERE owner_id = ?1
         GROUP BY destination_id`,
      )
      .bind(identity.userId)
      .all<{ destination_id: string; total: number; done: number | null }>()
    const knowledge = await db
      .prepare(
        `SELECT id, destination_id, title, category, body, source,
                language, checked_on, access_method, recheck
         FROM travel_knowledge WHERE owner_id = ?1
         ORDER BY category ASC, title ASC`,
      )
      .bind(identity.userId)
      .all<KnowledgeRow>()
    const placeCounts = await db
      .prepare(
        `SELECT destination_id, COUNT(*) AS total FROM travel_places
         WHERE owner_id = ?1 GROUP BY destination_id`,
      )
      .bind(identity.userId)
      .all<{ destination_id: string; total: number }>()
    const prepById = new Map(prepCounts.results.map((r) => [r.destination_id, r]))
    const placesById = new Map(
      placeCounts.results.map((r) => [r.destination_id, r.total]),
    )
    const knowledgeEntries = knowledge.results.map(rowToKnowledge)
    return {
      ok: true,
      data: {
        devFixture: false,
        destinations: destinations.results.map((r) => {
          const destination = rowToDestination(r)
          const prep = prepById.get(destination.id)
          return {
            destination,
            prepDone: prep?.done ?? 0,
            prepTotal: prep?.total ?? 0,
            knowledgeCount: knowledgeEntries.filter(
              (k) => k.destinationId === destination.id,
            ).length,
            placeCount: placesById.get(destination.id) ?? 0,
          }
        }),
        knowledge: knowledgeEntries,
        packs: await loadPacks(db),
      },
    }
  } catch (error) {
    return dbFailure(error)
  }
}

export async function loadDestinationDetail(
  identity: Identity,
  destinationId: string,
): Promise<DataResult<DestinationDetail | null>> {
  if (identity.provider === 'dev') {
    return { ok: true, data: devDestinationDetail(destinationId) }
  }
  const db = getDb()
  if (!db) return unavailable('travel unavailable: no database binding')
  try {
    const row = await db
      .prepare(
        `SELECT ${DESTINATION_COLUMNS} FROM travel_destinations
         WHERE owner_id = ?1 AND id = ?2`,
      )
      .bind(identity.userId, destinationId)
      .first<DestinationRow>()
    if (!row) return { ok: true, data: null }
    const destination = rowToDestination(row)
    const places = await db
      .prepare(
        `SELECT id, destination_id, name, local_name, kind, area, note,
                lat, lng, datum, source, checked_on, recheck
         FROM travel_places
         WHERE owner_id = ?1 AND destination_id = ?2
         ORDER BY kind ASC, name ASC`,
      )
      .bind(identity.userId, destinationId)
      .all<{
        id: string
        destination_id: string
        name: string
        local_name: string
        kind: string
        area: string
        note: string
        lat: number | null
        lng: number | null
        datum: string
        source: string
        checked_on: string
        recheck: number
      }>()
    const prep = await db
      .prepare(
        `SELECT id, destination_id, label, category, done, sort_order
         FROM travel_prep_items
         WHERE owner_id = ?1 AND destination_id = ?2
         ORDER BY sort_order ASC, label ASC`,
      )
      .bind(identity.userId, destinationId)
      .all<{
        id: string
        destination_id: string
        label: string
        category: string
        done: number
        sort_order: number
      }>()
    const knowledge = await db
      .prepare(
        `SELECT id, destination_id, title, category, body, source,
                language, checked_on, access_method, recheck
         FROM travel_knowledge
         WHERE owner_id = ?1 AND destination_id = ?2
         ORDER BY category ASC, title ASC`,
      )
      .bind(identity.userId, destinationId)
      .all<KnowledgeRow>()
    const packs = await loadPacks(db)
    return {
      ok: true,
      data: {
        destination,
        pack: packs.find((p) => p.id === destination.packId) ?? null,
        places: places.results.map(
          (r): Place => ({
            id: r.id,
            destinationId: r.destination_id,
            name: r.name,
            localName: r.local_name,
            kind: r.kind as Place['kind'],
            area: r.area,
            note: r.note,
            lat: r.lat,
            lng: r.lng,
            datum: r.datum as Place['datum'],
            source: r.source,
            checkedOn: r.checked_on,
            recheck: r.recheck === 1,
          }),
        ),
        prep: prep.results.map(
          (r): PrepItem => ({
            id: r.id,
            destinationId: r.destination_id,
            label: r.label,
            category: r.category,
            done: r.done === 1,
            sortOrder: r.sort_order,
          }),
        ),
        knowledge: knowledge.results.map(rowToKnowledge),
      },
    }
  } catch (error) {
    return dbFailure(error)
  }
}

/** Toggle one prep item; scoped to owner, returns new state. */
export async function setPrepItem(
  identity: Identity,
  itemId: string,
  done: boolean,
): Promise<DataResult<{ id: string; done: boolean }>> {
  if (identity.provider === 'dev') {
    return { ok: true, data: { id: itemId, done } }
  }
  const db = getDb()
  if (!db) return unavailable('travel unavailable: no database binding')
  try {
    const result = await db
      .prepare(
        `UPDATE travel_prep_items SET done = ?1, updated_at = ?2
         WHERE owner_id = ?3 AND id = ?4`,
      )
      .bind(done ? 1 : 0, new Date().toISOString(), identity.userId, itemId)
      .run()
    if (!result.meta || result.meta.changes === 0) {
      return unavailable('prep item not found')
    }
    return { ok: true, data: { id: itemId, done } }
  } catch (error) {
    return dbFailure(error)
  }
}
