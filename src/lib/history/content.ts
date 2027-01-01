import { HISTORY_UNIT_GROUPS } from '@/lib/history/units/index'
import type { HistorySection, HistorySectionId, HistoryUnit } from '@/lib/history/types'
/** Section registry (19 sections, plan Appendix A order) + assembly.
 * plannedUnits is the approved plan inventory; every published count
 * shown in UI derives from HISTORY_UNITS, never from plannedUnits. */
export const HISTORY_SECTIONS: HistorySection[] = [
  { id:'methods', title:'Historical methods and historiography', blurb:'Chronology, evidence, archaeology, oral tradition, causation, and how historical arguments are made.', region:false, plannedUnits:6 },
  { id:'surveys', title:'Global period surveys', blurb:'Seven period surveys from early agriculture to 2000, comparing regions without flattening them.', region:false, plannedUnits:7 },
  { id:'north-africa-nile', title:'North Africa and the Nile Valley', blurb:'Nile communities, Egyptian and Nubian states, Mediterranean and Saharan connections.', region:true, plannedUnits:16 },
  { id:'west-central-africa', title:'West and Central Africa', blurb:'Farming, iron, trade, states and stateless societies, Atlantic slavery and independence.', region:true, plannedUnits:16 },
  { id:'eastern-southern-africa', title:'Eastern and Southern Africa', blurb:'Foragers, herders, Swahili coast, Great Zimbabwe, colonialism and liberation.', region:true, plannedUnits:16 },
  { id:'europe', title:'Europe', blurb:'From early farming to 2000: states, belief, industry, empire and war, in global context.', region:true, plannedUnits:16 },
  { id:'southwest-asia-caucasus', title:'Southwest Asia and the Caucasus', blurb:'Early cities, empires, Islam, Ottoman and modern transformations.', region:true, plannedUnits:16 },
  { id:'central-inner-northern-asia', title:'Central, Inner and Northern Asia', blurb:'Steppe peoples, Silk Road exchange, Mongol and Russian empires, Soviet century.', region:true, plannedUnits:16 },
  { id:'south-asia', title:'South Asia', blurb:'Indus cities to independence: kinship, caste, belief, empire and resistance.', region:true, plannedUnits:16 },
  { id:'east-asia', title:'East Asia', blurb:'China, Korea, Japan and neighbors: states, writing, trade and modern upheaval.', region:true, plannedUnits:16 },
  { id:'southeast-asia', title:'Southeast Asia', blurb:'Maritime and mainland worlds, Indic and Islamic connections, colonialism and nationhood.', region:true, plannedUnits:16 },
  { id:'oceania', title:'Oceania', blurb:'Pacific voyaging, Indigenous societies, colonization and Pacific futures to 2000.', region:true, plannedUnits:16 },
  { id:'northern-north-america', title:'Northern North America', blurb:'Indigenous nations, colonization, slavery, expansion and the modern United States and Canada.', region:true, plannedUnits:16 },
  { id:'mexico-central-america-caribbean', title:'Mexico, Central America and the Caribbean', blurb:'Mesoamerican and Caribbean worlds, conquest, slavery, independence and revolution.', region:true, plannedUnits:16 },
  { id:'south-america', title:'South America', blurb:'Andean and Amazonian societies, Inca and colonial orders, independence to 2000.', region:true, plannedUnits:16 },
  { id:'comparative-economies', title:'Economies, societies and migration', blurb:'Comparative work on labor, markets, households and movement across regions.', region:false, plannedUnits:4 },
  { id:'comparative-environments', title:'Environments, cities and knowledge', blurb:'Climate, disease, cities, technology and knowledge in comparative perspective.', region:false, plannedUnits:4 },
  { id:'comparative-power', title:'Power, institutions and belief', blurb:'States, law, war, religion and resistance compared across regions.', region:false, plannedUnits:4 },
  { id:'capstone', title:'Historical research capstone', blurb:'Design and carry out an original, source-based historical investigation.', region:false, plannedUnits:1 },
]
export const HISTORY_UNITS: HistoryUnit[] = HISTORY_UNIT_GROUPS.flat()
export const HISTORY_CARDS = HISTORY_UNITS.flatMap(u=>u.cards)
export const HISTORY_QUIZ = HISTORY_UNITS.flatMap(u=>u.quiz)
export const HISTORY_PROMPTS = HISTORY_UNITS.flatMap(u=>u.prompts)
export const HISTORY_RUBRICS = HISTORY_UNITS.flatMap(u=>u.rubrics)
export const HISTORY_COVERAGE = HISTORY_UNITS.flatMap(u=>u.coverage.map(c=>({ unitId:u.id, ...c })))
export function historyUnit(id: string): HistoryUnit | undefined { return HISTORY_UNITS.find(u=>u.id===id) }
/** Alias matching route-template naming. */
export const historyModule = historyUnit
export function historySection(id: HistorySectionId): HistorySection { return HISTORY_SECTIONS.find(s=>s.id===id)! }
export function unitsInSection(id: HistorySectionId): HistoryUnit[] { return HISTORY_UNITS.filter(u=>u.sectionId===id) }
export function historyCounts() {
  return { units:HISTORY_UNITS.length, plannedUnits:HISTORY_SECTIONS.reduce((n,s)=>n+s.plannedUnits,0), sections:HISTORY_SECTIONS.length, cards:HISTORY_CARDS.length, quiz:HISTORY_QUIZ.length, prompts:HISTORY_PROMPTS.length, accelerated:HISTORY_UNITS.filter(u=>u.accelerated).length, hours:HISTORY_UNITS.reduce((n,u)=>n+u.hours,0), acceleratedHours:HISTORY_UNITS.filter(u=>u.accelerated).reduce((n,u)=>n+u.hours,0) }
}
export type HistoryPathId = 'chronological' | 'regional' | 'thematic'
export const HISTORY_PATHS: Array<{ id:HistoryPathId; title:string; blurb:string }> = [
  { id:'chronological', title:'Chronological', blurb:'Methods first, then period by period across all regions, ending with comparative units and the capstone.' },
  { id:'regional', title:'Regional', blurb:'Methods and surveys first, then each region in full, in registry order.' },
  { id:'thematic', title:'Thematic', blurb:'Methods, comparative themes, then the surveys and regional units they draw on.' },
]
const periodRank = (u: HistoryUnit) => { const m=/^P(\d)$/.exec(u.period.primary); return m?Number(m[1]):99 }
const sectionRank = (u: HistoryUnit) => HISTORY_SECTIONS.findIndex(s=>s.id===u.sectionId)
/** Path order is derived from unit data (period/section), stable within
 * a group by registry order. Scheduling is path-relative (§11.4). */
export function historyPathUnits(path: HistoryPathId, plan: 'normal'|'accelerated' = 'normal'): HistoryUnit[] {
  const pool = plan==='accelerated' ? HISTORY_UNITS.filter(u=>u.accelerated) : [...HISTORY_UNITS]
  const idx = new Map(HISTORY_UNITS.map((u,i)=>[u.id,i]))
  const byIdx = (a:HistoryUnit,b:HistoryUnit)=>(idx.get(a.id)!-idx.get(b.id)!)
  if (path==='regional') return pool.sort((a,b)=>sectionRank(a)-sectionRank(b)||byIdx(a,b))
  if (path==='thematic') { const rank=(u:HistoryUnit)=>u.sectionId==='methods'?0:u.sectionId.startsWith('comparative')?1:u.sectionId==='surveys'?2:u.sectionId==='capstone'?4:3; return pool.sort((a,b)=>rank(a)-rank(b)||periodRank(a)-periodRank(b)||byIdx(a,b)) }
  const rank=(u:HistoryUnit)=>u.sectionId==='methods'?0:u.sectionId==='capstone'?2:1
  return pool.sort((a,b)=>rank(a)-rank(b)||periodRank(a)-periodRank(b)||sectionRank(a)-sectionRank(b)||byIdx(a,b))
}
export interface ScheduledUnit { unit: HistoryUnit; startWeek: number; endWeek: number; position: number }
/** Path-relative scheduling: position from selected path + plan +
 * weekly hours. Missed weeks shift the projected finish; units are
 * never dropped silently. */
export function schedulePath(path: HistoryPathId, plan: 'normal'|'accelerated', weeklyHours: number): ScheduledUnit[] {
  const rate = Math.max(1, weeklyHours); let elapsed = 0
  return historyPathUnits(path, plan).map((unit, i)=>{ const startWeek = Math.floor(elapsed/rate)+1; elapsed += unit.hours; return { unit, position:i+1, startWeek, endWeek: Math.max(startWeek, Math.ceil(elapsed/rate)) } })
}
export function projectedFinishWeeks(path: HistoryPathId, plan: 'normal'|'accelerated', weeklyHours: number, missedWeeks = 0): number {
  const s = schedulePath(path, plan, weeklyHours); return (s.length?s[s.length-1].endWeek:0) + Math.max(0, missedWeeks)
}
