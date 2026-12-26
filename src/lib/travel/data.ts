import type { SourcePack } from './source-packs'

export type TripStatus = 'planning' | 'booked' | 'active' | 'completed'

export interface Trip {
  id: string
  title: string
  destination: string
  countryCode: string
  startsOn: string
  endsOn: string
  purpose: string
  status: TripStatus
  notes: string
}

export interface FlightLeg {
  id: string
  tripId: string
  airline: string
  flightNumber: string
  fromCode: string
  fromTerminal: string
  toCode: string
  toTerminal: string
  departsAt: string
  departsTz: string
  arrivesAt: string
  arrivesTz: string
  seat: string
  cabin: string
  /** Owner-only; DB field only, never in URLs/titles/metadata. */
  confirmation: string
  checkinStatus: string
  status: string
}

export interface Stay {
  id: string
  tripId: string
  name: string
  area: string
  checkinOn: string
  checkoutOn: string
  details: string
}

export interface GroundTransport {
  id: string
  tripId: string
  mode: string
  route: string
  timing: string
  costNotes: string
}

export interface DecisionEntry {
  id: string
  tripId: string
  decidedOn: string
  title: string
  decision: string
  estimates: string
  alternatives: string
  outcome: string
}

export interface PackingItem {
  id: string
  tripId: string
  label: string
  category: string
  packed: boolean
  sortOrder: number
}

export interface KnowledgeEntry {
  id: string
  title: string
  category: string
  body: string
  source: string
  language: string
  checkedOn: string
  accessMethod: string
  recheck: boolean
}

export interface TripDetail {
  trip: Trip
  legs: FlightLeg[]
  stays: Stay[]
  ground: GroundTransport[]
  decisions: DecisionEntry[]
  packing: PackingItem[]
}

export interface PortalData {
  trips: Trip[]
  knowledge: KnowledgeEntry[]
  packs: SourcePack[]
  /** True when served from the localhost dev fixture, not D1. */
  devFixture: boolean
}

/** First leg departing after `nowMs` (legs pre-sorted by departure). */
export function nextUpcomingLeg(
  legs: FlightLeg[],
  nowMs: number = Date.now(),
): FlightLeg | undefined {
  return legs.find((leg) => new Date(leg.departsAt).getTime() > nowMs)
}
