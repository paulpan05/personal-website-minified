import type { DestinationDetail, PortalData } from './data'
import { DESTINATIONS, seedPrepItems } from './destinations'
import { SOURCE_PACKS, sourcePackById } from './source-packs'

/**
 * Localhost dev fixture: the destination registry itself (generic
 * prep structure, no private data). Production reads D1; the
 * registry is the migration seed mirror.
 */
export function devPortalData(): PortalData {
  return {
    devFixture: true,
    destinations: DESTINATIONS.map((destination) => {
      const prep = seedPrepItems(destination, sourcePackById(destination.packId))
      return {
        destination,
        prepDone: prep.filter((p) => p.done).length,
        prepTotal: prep.length,
        knowledgeCount: 0,
        placeCount: 0,
      }
    }),
    knowledge: [
      {
        id: 'dev-knowledge',
        destinationId: 'new-york',
        title: 'Sample knowledge entry',
        category: 'airport',
        body: 'Fixture body text for layout checks at phone width.',
        source: 'dev fixture',
        language: 'en',
        checkedOn: '2026-12-25',
        accessMethod: 'local',
        recheck: true,
      },
    ],
    packs: SOURCE_PACKS,
  }
}

export function devDestinationDetail(id: string): DestinationDetail | null {
  const destination = DESTINATIONS.find((d) => d.id === id)
  if (!destination) return null
  const pack = sourcePackById(destination.packId)
  return {
    destination,
    pack,
    places: [],
    prep: seedPrepItems(destination, pack),
    knowledge: devPortalData().knowledge.filter(
      (k) => k.destinationId === id,
    ),
  }
}
