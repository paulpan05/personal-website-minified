/** Literature section registry: approved plan Dec 31 2026 (224 modules, 18 sections). Counts derived from content, never hardcoded in copy. */
export interface LiteratureSectionDef { n:number; slug:string; title:string; wave:'A'|'B'|'C'; codes:string[] }
export const LITERATURE_SECTIONS: LiteratureSectionDef[] = [
  { n:1, slug:'foundations-of-reading', title:'Foundations of Reading', wave:'A', codes:['LF1', 'LF2', 'LF3', 'LF4', 'LF5', 'LF6', 'LF7', 'LF8', 'LF9', 'LF10', 'LF11', 'LF12'] },
  { n:2, slug:'literary-theory-criticism', title:'Literary Theory & Criticism', wave:'B', codes:['LT1', 'LT2', 'LT3', 'LT4', 'LT5', 'LT6', 'LT7', 'LT8', 'LT9', 'LT10', 'LT11', 'LT12', 'LT13', 'LT14'] },
  { n:3, slug:'ancient-worlds', title:'Ancient Worlds: Near East, Greece, Rome', wave:'A', codes:['AW1', 'AW2', 'AW3', 'AW4', 'AW5', 'AW6', 'AW7', 'AW8', 'AW9', 'AW10', 'AW11', 'AW12', 'AW13', 'AW14'] },
  { n:4, slug:'south-asian', title:'South Asian Literatures', wave:'B', codes:['SA1', 'SA2', 'SA3', 'SA4', 'SA5', 'SA6', 'SA7', 'SA8', 'SA9', 'SA10', 'SA11', 'SA12'] },
  { n:5, slug:'chinese', title:'Chinese Literature', wave:'A', codes:['CN1', 'CN2', 'CN3', 'CN4', 'CN5', 'CN6', 'CN7', 'CN8', 'CN9', 'CN10', 'CN11', 'CN12', 'CN13', 'CN14'] },
  { n:6, slug:'japanese-korean', title:'Japanese & Korean Literatures', wave:'B', codes:['JK1', 'JK2', 'JK3', 'JK4', 'JK5', 'JK6', 'JK7', 'JK8', 'JK9', 'JK10', 'JK11', 'JK12'] },
  { n:7, slug:'persian-arabic-turkish', title:'Persian, Arabic & Turkish Literatures', wave:'B', codes:['PA1', 'PA2', 'PA3', 'PA4', 'PA5', 'PA6', 'PA7', 'PA8', 'PA9', 'PA10', 'PA11', 'PA12'] },
  { n:8, slug:'african', title:'African Literatures', wave:'B', codes:['AF1', 'AF2', 'AF3', 'AF4', 'AF5', 'AF6', 'AF7', 'AF8', 'AF9', 'AF10', 'AF11', 'AF12'] },
  { n:9, slug:'indigenous-pacific-oral', title:'Indigenous, Pacific & Oral Literatures', wave:'C', codes:['IN1', 'IN2', 'IN3', 'IN4', 'IN5', 'IN6', 'IN7', 'IN8', 'IN9', 'IN10'] },
  { n:10, slug:'medieval-renaissance-europe', title:'Medieval & Renaissance Europe', wave:'A', codes:['MR1', 'MR2', 'MR3', 'MR4', 'MR5', 'MR6', 'MR7', 'MR8', 'MR9', 'MR10', 'MR11', 'MR12', 'MR13', 'MR14'] },
  { n:11, slug:'europe-russia-18-19', title:'Europe & Russia, 18th–19th Century', wave:'A', codes:['ER1', 'ER2', 'ER3', 'ER4', 'ER5', 'ER6', 'ER7', 'ER8', 'ER9', 'ER10', 'ER11', 'ER12', 'ER13', 'ER14'] },
  { n:12, slug:'united-states', title:'Literature of the United States', wave:'B', codes:['US1', 'US2', 'US3', 'US4', 'US5', 'US6', 'US7', 'US8', 'US9', 'US10', 'US11', 'US12'] },
  { n:13, slug:'latin-american-caribbean', title:'Latin American & Caribbean Literatures', wave:'C', codes:['LA1', 'LA2', 'LA3', 'LA4', 'LA5', 'LA6', 'LA7', 'LA8', 'LA9', 'LA10', 'LA11', 'LA12'] },
  { n:14, slug:'global-modernism', title:'Global Modernism & Avant-Garde', wave:'C', codes:['GM1', 'GM2', 'GM3', 'GM4', 'GM5', 'GM6', 'GM7', 'GM8', 'GM9', 'GM10', 'GM11', 'GM12'] },
  { n:15, slug:'postcolonial-contemporary', title:'Postcolonial & Contemporary World Literature', wave:'C', codes:['CW1', 'CW2', 'CW3', 'CW4', 'CW5', 'CW6', 'CW7', 'CW8', 'CW9', 'CW10', 'CW11', 'CW12', 'CW13', 'CW14'] },
  { n:16, slug:'drama-performance', title:'Drama & Performance', wave:'B', codes:['DR1', 'DR2', 'DR3', 'DR4', 'DR5', 'DR6', 'DR7', 'DR8', 'DR9', 'DR10', 'DR11', 'DR12'] },
  { n:17, slug:'poetry-poetics', title:'Poetry & Poetics', wave:'A', codes:['PO1', 'PO2', 'PO3', 'PO4', 'PO5', 'PO6', 'PO7', 'PO8', 'PO9', 'PO10', 'PO11', 'PO12'] },
  { n:18, slug:'genre-childrens-graphic', title:'Genre, Children\'s & Graphic Literature', wave:'C', codes:['GE1', 'GE2', 'GE3', 'GE4', 'GE5', 'GE6', 'GE7', 'GE8', 'GE9', 'GE10'] },
]
export function literatureSection(slug:string){return LITERATURE_SECTIONS.find(s=>s.slug===slug)}
