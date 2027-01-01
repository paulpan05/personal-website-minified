import type { HistoryUnit } from '@/lib/history/types'
import { CAPSTONE_UNITS } from '@/lib/history/units/capstone'
import { CENTRAL_ASIA_UNITS } from '@/lib/history/units/central-asia'
import { COMPARATIVE_UNITS } from '@/lib/history/units/comparative'
import { EAST_ASIA_UNITS } from '@/lib/history/units/east-asia'
import { EASTERN_SOUTHERN_AFRICA_UNITS } from '@/lib/history/units/eastern-southern-africa'
import { EUROPE_UNITS } from '@/lib/history/units/europe'
import { METHODS_UNITS } from '@/lib/history/units/methods'
import { MEXICO_CENTRAL_AMERICA_CARIBBEAN_UNITS } from '@/lib/history/units/mexico-central-america-caribbean'
import { NORTH_AFRICA_NILE_UNITS } from '@/lib/history/units/north-africa'
import { NORTHERN_NORTH_AMERICA_UNITS } from '@/lib/history/units/northern-north-america'
import { OCEANIA_UNITS } from '@/lib/history/units/oceania'
import { SOUTH_AMERICA_UNITS } from '@/lib/history/units/south-america'
import { SOUTH_ASIA_UNITS } from '@/lib/history/units/south-asia'
import { SOUTHEAST_ASIA_UNITS } from '@/lib/history/units/southeast-asia'
import { SOUTHWEST_ASIA_UNITS } from '@/lib/history/units/southwest-asia'
import { SURVEYS_UNITS } from '@/lib/history/units/surveys'
import { WEST_CENTRAL_AFRICA_UNITS } from '@/lib/history/units/west-central-africa'
/** Writer plug-in registry, registry order (docs/history.md). Each
 * section file exports `<SECTION>_UNITS: HistoryUnit[]`; comparative
 * units share one file and are split here by their own sectionId.
 * Counts/paths/gates derive from HISTORY_UNIT_GROUPS. */
const comparative = (id: HistoryUnit['sectionId']) =>
  COMPARATIVE_UNITS.filter((u) => u.sectionId === id)
export const HISTORY_UNIT_GROUPS: HistoryUnit[][] = [
  METHODS_UNITS,
  SURVEYS_UNITS,
  NORTH_AFRICA_NILE_UNITS,
  WEST_CENTRAL_AFRICA_UNITS,
  EASTERN_SOUTHERN_AFRICA_UNITS,
  EUROPE_UNITS,
  SOUTHWEST_ASIA_UNITS,
  CENTRAL_ASIA_UNITS,
  SOUTH_ASIA_UNITS,
  EAST_ASIA_UNITS,
  SOUTHEAST_ASIA_UNITS,
  OCEANIA_UNITS,
  NORTHERN_NORTH_AMERICA_UNITS,
  MEXICO_CENTRAL_AMERICA_CARIBBEAN_UNITS,
  SOUTH_AMERICA_UNITS,
  comparative('comparative-economies'),
  comparative('comparative-environments'),
  comparative('comparative-power'),
  CAPSTONE_UNITS,
]
