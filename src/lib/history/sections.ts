import type { HistorySection } from '@/lib/history/types'

/** Section registry (19 sections, plan Appendix A order).
 * plannedUnits is the approved plan inventory; every published
 * count shown in UI derives from the generated metadata
 * registry (meta.ts), never from plannedUnits. Kept separate
 * from content.ts so scripts/generate-history-registry.mjs can
 * import the registry order without loading generated meta. */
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
