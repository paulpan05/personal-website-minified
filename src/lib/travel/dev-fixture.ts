import type { PortalData, TripDetail } from './data'
import { SOURCE_PACKS } from './source-packs'

/**
 * Synthetic fixture for localhost dev identity only (no D1 binding
 * under `next start`). Deliberately fake data — the real seed is
 * applied to production D1 directly and never committed, because
 * this repo is public and trip details are sensitive.
 */
export const DEV_TRIP_ID = 'dev-sample-trip'

export function devPortalData(): PortalData {
  return {
    devFixture: true,
    trips: [
      {
        id: DEV_TRIP_ID,
        title: 'Sample trip (dev fixture)',
        destination: 'Sample City',
        countryCode: 'US',
        startsOn: '2027-01-10',
        endsOn: '2027-01-14',
        purpose: 'Local UI audit fixture',
        status: 'booked',
        notes: 'Synthetic data. Production reads D1.',
      },
    ],
    knowledge: [
      {
        id: 'dev-knowledge',
        title: 'Sample knowledge entry',
        category: 'airport',
        body: 'Fixture body text for layout checks at phone width, including a long unbroken reference string to exercise wrapping behaviour in cards.',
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

export function devTripDetail(id: string): TripDetail | null {
  if (id !== DEV_TRIP_ID) return null
  const trip = devPortalData().trips[0]
  return {
    trip,
    legs: [
      {
        id: 'dev-leg-1',
        tripId: id,
        airline: 'Sample Air',
        flightNumber: 'SA 100',
        fromCode: 'AAA',
        fromTerminal: 'T1',
        toCode: 'BBB',
        toTerminal: 'T2',
        departsAt: '2027-01-10T14:00:00.000Z',
        departsTz: 'America/New_York',
        arrivesAt: '2027-01-10T19:30:00.000Z',
        arrivesTz: 'America/Los_Angeles',
        seat: '1A',
        cabin: 'Main',
        confirmation: 'DEVFIX',
        checkinStatus: 'not open',
        status: 'scheduled',
      },
    ],
    stays: [
      {
        id: 'dev-stay-1',
        tripId: id,
        name: 'Sample stay',
        area: 'Downtown',
        checkinOn: '2027-01-10',
        checkoutOn: '2027-01-14',
        details: 'Fixture details.',
      },
    ],
    ground: [
      {
        id: 'dev-ground-1',
        tripId: id,
        mode: 'Train',
        route: 'Home → Airport',
        timing: 'Leave 3h before departure',
        costNotes: 'Fixture',
      },
    ],
    decisions: [
      {
        id: 'dev-decision-1',
        tripId: id,
        decidedOn: '2026-12-25',
        title: 'Sample decision',
        decision: 'Chose the fixture option.',
        estimates: 'Estimate labeled as estimate.',
        alternatives: 'Other fixture option rejected.',
        outcome: 'Pending.',
      },
    ],
    packing: [
      {
        id: 'dev-pack-1',
        tripId: id,
        label: 'Passport (fixture)',
        category: 'documents',
        packed: false,
        sortOrder: 1,
      },
      {
        id: 'dev-pack-2',
        tripId: id,
        label: 'Charger',
        category: 'tech',
        packed: true,
        sortOrder: 2,
      },
    ],
  }
}
