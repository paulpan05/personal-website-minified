import type { Destination, Place, PrepItem } from './destinations'
import type { SourcePack } from './source-packs'

export type { Destination, Place, PrepItem }

export interface KnowledgeEntry {
  id: string
  destinationId: string | null
  title: string
  category: string
  body: string
  source: string
  language: string
  checkedOn: string
  accessMethod: string
  recheck: boolean
}

export interface DestinationSummary {
  destination: Destination
  prepDone: number
  prepTotal: number
  knowledgeCount: number
  placeCount: number
}

export interface DestinationDetail {
  destination: Destination
  pack: SourcePack | null
  places: Place[]
  prep: PrepItem[]
  knowledge: KnowledgeEntry[]
}

export interface PortalData {
  destinations: DestinationSummary[]
  knowledge: KnowledgeEntry[]
  packs: SourcePack[]
  /** True when served from the localhost dev fixture, not D1. */
  devFixture: boolean
}
