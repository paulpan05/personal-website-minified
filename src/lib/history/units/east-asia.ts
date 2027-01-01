// East Asia (Section 10, units H01–H16). Original synthesis; contested
// topics attributed in prose. Korea coverage note: scholarship in English is thin
// Korea reference coverage (best older survey 1990; no completed Cambridge
// History of Korea); Park (2022) is used as the within-region anchor and
// Korean-language scholarship remains a named gap for registry follow-up.
// Source ids used in this file, full citations for registry reconciliation:
// - liu-chen-archaeology-of-china: Li Liu and Xingcan Chen, The Archaeology of
//   China: From the Late Paleolithic to the Early Bronze Age, Cambridge
//   University Press, 2012 (within-region scholarship).
// - brown-cambridge-history-of-japan-vol-1: Delmer M. Brown, ed., The Cambridge
//   History of Japan, Vol. 1: Ancient Japan, Cambridge University Press, 1993.
// - park-korea-a-history: Eugene Y. Park, Korea: A History, Stanford University
//   Press, 2022 (within-region scholarship anchor for Korea).
// - holcombe-history-of-east-asia: Charles Holcombe, A History of East Asia:
//   From the Origins of Civilization to the Twenty-First Century, 2nd ed.,
//   Cambridge University Press, 2017.
// - cambridge-history-of-china: John K. Fairbank and Denis
//   Twitchett, gen. eds., The Cambridge History of China, Cambridge
//   University Press, 1978–2020 (series incomplete; Vol. 4 unpublished).
// - lewis-early-chinese-empires: Mark Edward Lewis, The Early Chinese
//   Empires: Qin and Han, Belknap Press of Harvard University Press, 2007.
// - new-cambridge-history-of-japan: Laura Hein, gen. ed., The New
//   Cambridge History of Japan, 3 vols., Cambridge University Press, 2023
//   onward.
// - eckert-korea-old-and-new: Carter J. Eckert, Ki-baik Lee, Young Ick Lew,
//   Michael Robinson, and Edward W. Wagner, Korea Old and New: A History,
//   Ilchokak for the Korea Institute, Harvard University, 1990 (dated;
//   mixed internal and external authorship).
// - pomeranz-great-divergence: Kenneth Pomeranz, The Great Divergence:
//   China, Europe, and the Making of the Modern World Economy, Princeton
//   University Press, 2000.
// - wiesner-hanks-cambridge-world-history: Merry E. Wiesner-Hanks, ed.-in-
//   chief, The Cambridge World History, Cambridge University Press, 2015.
// - bayly-birth-of-the-modern-world: C. A. Bayly, The Birth of the Modern World,
//   1780–1914, Blackwell, 2004.
// - osterhammel-transformation-of-the-world: Jürgen Osterhammel, The Transformation
//   of the World: A Global History of the Nineteenth Century, Princeton
//   University Press, 2014.
// - cambridge-history-of-global-migrations: Donna R. Gabaccia, gen.
//   ed., The Cambridge History of Global Migrations, Cambridge University
//   Press, 2023.
// - clark-oxford-handbook-of-cities-in-world-history: Peter Clark, ed., The Oxford Handbook of
//   Cities in World History, Oxford University Press, 2013.
// - allen-global-economic-history: Robert C. Allen, Global Economic History:
//   A Very Short Introduction, Oxford University Press, 2011.
// - new-cambridge-history-of-islam: Chase F. Robinson et al., eds.,
//   The New Cambridge History of Islam, Cambridge University Press, 2010–2011
//   (cross-region comparison prompts).
// - world-bank-world-development-indicators: World Bank, World Development Indicators, official
//   statistics, ongoing (CC BY 4.0).
// - openstax-world-history-volume-1: Ann Kordas et al., World History, Volume 1:
//   to 1500, OpenStax, Rice University, 2023 (cite and link only, never adapted).
// - openstax-world-history-volume-2: Ann Kordas et al., World History, Volume 2:
//   from 1400, OpenStax, Rice University, 2022 (cite and link only, never adapted).
// - world-history-commons: World History Commons, George Mason University,
//   2018 onward (peer-reviewed OER; per-item licences vary).
import { B, R, makeUnit } from '@/lib/history/build'
import type { HistoryUnit } from '@/lib/history/types'

export const EAST_ASIA_UNITS: HistoryUnit[] = [
  makeUnit({
    id: 'h01',
    sectionId: 'east-asia',
    title: 'Foragers, pottery and settled communities',
    question:
      'How did early food processing, pottery, and settlement develop among foraging communities in mainland China, Korea, and the Japanese archipelago?',
    summary:
      'Late Paleolithic to early Neolithic foragers: some of the world’s earliest pottery in China and Jōmon Japan, broad-spectrum subsistence, seasonal settlement, and exchange across land and sea.',
    entry: {
      invitation:
        'In caves in southern China and shell middens in Japan, foragers made pottery thousands of years before farming — among the earliest ceramics anywhere on earth.',
      whyItMatters:
        'East Asia breaks the simple sequence of farming first, then pottery and settlement. Foragers here developed ceramics, storage, and semi-sedentary life on rich aquatic and forest resources, setting regional paths that later agriculture joined rather than replaced.',
      shortAnswer:
        'From the late Paleolithic into the early Holocene, East Asian foragers exploited rivers, coasts, and forests with increasing intensity. In southern China, cave sites such as Xianrendong and Yuchanyan preserve pottery dated to roughly 20,000–18,000 years ago, made by hunter-gatherers processing wild foods. In Japan, Incipient Jōmon communities produced cord-marked pottery by about 14,000 years ago and developed pit-house settlements, shell middens, and elaborate ritual objects over millennia while remaining foragers. On the Korean peninsula, Neolithic (Jeulmun) coastal communities made comb-pattern pottery, fished, hunted, and gathered from about 6000 BCE, with settlement tied to shores and rivers. Across the region, ground stone tools, storage pits, cemeteries, and exchange of obsidian and shell show planning and social memory without farming or states. Sedentism here grew from resource richness and processing technology, not from agriculture alone.',
      canSay: [
        'Pottery appeared among East Asian foragers millennia before farming, among the world’s earliest ceramics.',
        'Jōmon Japan sustained complex foraging settlement for thousands of years without full agriculture.',
        'Korean Jeulmun communities tied pottery, fishing, and settlement to coasts and rivers.',
      ],
      shouldNotClaim: [
        'That pottery proves farming or permanent villages everywhere it appears.',
        'That tool or pottery styles map directly onto modern ethnic groups such as “the Japanese” or “the Koreans.”',
      ],
      sixtySeconds:
        'East Asian foragers invented pottery early — in southern Chinese caves about 20,000 years ago and Jōmon Japan about 14,000 years ago — and built settled, storing, burying communities on fish, shellfish, nuts, and game. Korea’s coastal Jeulmun villages followed. Settlement and ceramics preceded farming here. Pottery here served foragers cooking and storing, millennia before farming.',
      whereThisLands:
        'Rice and millet farming, next unit, entered worlds already settled and skilled in food processing.',
    },
    hours: 4,
    accelerated: false,
    period: { primary: 'P1', dateRange: 'c. 15,000–6000 BCE' },
    prerequisites: [],
    claims: [
      { id: 'C01', claim: 'Southern Chinese cave pottery dates to c. 20,000–18,000 years ago, made by foragers.' },
      { id: 'C02', claim: 'Incipient Jōmon pottery appears c. 14,000 years ago in Japan.' },
      { id: 'C03', claim: 'Jōmon communities built pit houses, middens, cemeteries while foraging.' },
      { id: 'C04', claim: 'Korean Jeulmun coastal communities made comb-pattern pottery, fished and gathered.' },
      { id: 'C05', claim: 'Storage, ground stone, and processing supported semi-sedentary life without farming.' },
      { id: 'C06', claim: 'Obsidian, shell, and materials moved through exchange networks.' },
      { id: 'C07', claim: 'Sedentism grew from resource richness, not agriculture alone.' },
      { id: 'C08', claim: 'Pottery styles do not map directly onto modern ethnic identities.' },
      { id: 'C09', claim: 'Broad-spectrum diets combined fish, shellfish, nuts, game, wild plants.' },
    ],
    sections: {
      narrative: [
        B('In the Yangtze valley and south, cave sites such as Xianrendong and Yuchanyan yield coarse pottery in layers dated to roughly 20,000–18,000 years ago, associated with wild rice phytoliths, deer, and freshwater foods. These were hunter-gatherers using ceramics to cook and process foods long before domesticated crops. North China’s late Paleolithic groups, by contrast, relied on microblade technology and mobile hunting into the early Holocene.', ['C01', 'C09'], [R('liu-chen-archaeology-of-china', 'chapters on early pottery in foragers and early pottery, c. 15,000–6000 BCE')], 'Pottery before farming in China'),
        B('Japan’s Incipient Jōmon, from about 14,000 years ago, produced the archipelago’s first pottery — deep, pointed-bottom vessels with cord-marking — as climates warmed and forests, rivers, and coasts offered nuts, fish, and game. Over following millennia Jōmon settlement grew: pit houses, storage pits, shell middens, cemeteries, and clay figurines (dogū) mark communities investing in place while foraging.', ['C02', 'C03'], [R('brown-cambridge-history-of-japan-vol-1', 'chapters on Jōmon origins in foragers and early pottery, c. 15,000–6000 BCE')], 'Jōmon beginnings'),
        B('On the Korean peninsula, Jeulmun (comb-pattern pottery) communities from about 6000 BCE settled coasts and rivers, fishing, hunting deer and boar, gathering nuts and shellfish, and making distinctive pottery. Sites such as Amsa-dong near modern Seoul preserve pit houses and tools. Some plant cultivation may have supplemented foraging late in the sequence, debated case by case.', ['C04', 'C09'], [R('park-korea-a-history', 'chapters on Jeulmun communities in foragers and early pottery, c. 15,000–6000 BCE')], 'Korean coastal foragers'),
      ],
      society: [
        B('Settlement was seasonal to semi-permanent, anchored where resources concentrated: shellfish beds, salmon rivers, nut groves. Storage pits for nuts and dried fish, cemeteries marking ancestral place, and house rebuilding in the same spot show planning across years. Social organization is inferred as kin-based bands and villages without evidence of hereditary rank in early phases, though later Jōmon elaboration suggests growing ritual specialization.', ['C03', 'C05', 'C07'], [R('brown-cambridge-history-of-japan-vol-1', 'chapters on Jōmon society in foragers and early pottery, c. 15,000–6000 BCE')], 'Anchored by abundance'),
        B('Food processing was technology: pottery for boiling and detoxifying plants, ground stone for nuts and grains, bone harpoons and fishhooks, nets inferred from sinkers. Broad-spectrum diets spread risk across seasons. Much processing labor, likely including women’s work, is visible only through tools and residues — assigning tasks by gender remains inference, stated as such.', ['C05', 'C09'], [R('liu-chen-archaeology-of-china', 'chapters on food processing in foragers and early pottery, c. 15,000–6000 BCE')], 'Processing as technology'),
        B('Exchange moved obsidian from island mountain sources across Jōmon Japan, shell and stone along Korean coasts, and materials between mainland and archipelago at times of lower sea level. Networks carried marriage partners and information as well as goods, connecting foraging worlds that later farming and states would reorganize but not erase.', ['C06'], [R('holcombe-history-of-east-asia', 'chapters on early exchange in foragers and early pottery, c. 15,000–6000 BCE')], 'Networks among foragers'),
      ],
      evidence: [
        B('The dossier is archaeological: pottery, lithics, faunal and botanical remains, middens, house pits, burials, dated by radiocarbon with reservoir corrections for marine foods. Early pottery dates were contested and refined by direct dating of food residues and associated charcoal; current consensus accepts great antiquity while debating exact ages site by site.', ['C01', 'C02'], [R('liu-chen-archaeology-of-china', 'chapters on dating early pottery')], 'Dating the first pots'),
        B('Shell middens preserve diet and seasonality superbly and bias the record toward coasts; inland forest sites preserve poorly. Dogū figurines and burial goods invite ritual interpretation, but specific beliefs are unrecoverable. As in South Asia, preservation maps shape settlement maps, and absence inland is weak evidence.', ['C03', 'C09'], [R('brown-cambridge-history-of-japan-vol-1', 'chapters on middens and ritual')], 'Middens and figurines'),
        B('Ancient DNA and craniometric studies address population history — Jōmon ancestry contributions to later Japanese, mainland connections for Korea — but cannot name languages or identities. Political uses of deep ancestry in modern nationalism require the same care as elsewhere: ancestry, language, and culture move at different speeds.', ['C08'], [R('holcombe-history-of-east-asia', 'chapters on population history in foragers and early pottery, c. 15,000–6000 BCE')], 'Ancestry is not identity'),
      ],
      interpretations: [
        B('Jōmon complexity is read as affluent foraging — rich resources supporting sedentism and ritual without farming — against stage models expecting agriculture before complexity. East Asian evidence helped break universal stage sequences: pottery, settlement, and storage assembled in different orders in different regions. Jōmon pottery preceded farming by millennia; Korean Jeulmun villages stored and buried before rice mattered.', ['C07', 'C03'], { synthesis: 'Weighs complexity-without-farming readings of Jōmon and Jeulmun against Holcombe’s regional survey; the combined judgment — pottery and sedentism assembled in different orders — is this unit’s.' }, 'Complexity without farming'),
        B('Early Chinese pottery is interpreted as cooking technology for wild foods, possibly linked to rice processing before domestication. Whether it signals incipient cultivation or purely forager innovation is debated from phytolith and residue evidence. Either way, ceramic innovation preceded agricultural dependence by millennia. Pots served cooking, storage, and feasting for foragers long before anyone planted a field in East Asia.', ['C01', 'C05'], [R('liu-chen-archaeology-of-china', 'chapters on pottery function in foragers and early pottery, c. 15,000–6000 BCE')], 'Why make pots?'),
        B('Continuity claims linking Jōmon or Jeulmun peoples directly to modern Japanese or Koreans are contested: later migrations, farming spreads, and state formation mixed populations and languages. Scholars distinguish biological ancestry components from cultural and linguistic descent, against popular single-lineage narratives. Modern national ancestries cannot be read straight off Neolithic genomes, in Japan, Korea, or China.', ['C08'], { synthesis: 'Weighs Jōmon continuity against continental mixture in Brown and Holcombe; the combined ancestry caution is this unit’s.' }, 'Continuity and mixture'),
      ],
      limits: [
        B('P1 ends at 3000 BCE; Jōmon foraging continued to about 1000 BCE and Jeulmun into the second millennium, so this unit’s frame truncates long forager histories. Local chronologies — China, Korea, Japan — diverge from the start and must not be synchronized by the comparative frame.', ['C03', 'C04'], [R('holcombe-history-of-east-asia', 'chapters on chronologies in foragers and early pottery, c. 15,000–6000 BCE')], 'Chronology note'),
        B('Languages, beliefs, and political forms of these communities are unrecoverable; population estimates are rough. Strong claims concern technology, diet, settlement, and exchange; weak claims concern identity and ritual meaning. That boundary is productive rather than defeatist: diet, mobility, technology, and exchange can be reconstructed in detail without inventing names, languages, or beliefs.', ['C08'], [R('liu-chen-archaeology-of-china', 'chapters on evidence limits for foragers and early pottery, c. 15,000–6000 BCE')], 'Honest limits'),
      ],
    },
    cards: [
      { id: 'h01-card-1', front: 'Where is some of the world’s earliest pottery, and who made it?', back: 'Southern Chinese caves such as Xianrendong and Yuchanyan, c. 20,000–18,000 years ago, made by hunter-gatherers processing wild foods.', claimIds: ['C01'], refs: [R('liu-chen-archaeology-of-china', 'chapters on early pottery in foragers and early pottery, c. 15,000–6000 BCE')] },
      { id: 'h01-card-2', front: 'When does Jōmon pottery appear, and what society made it?', back: 'About 14,000 years ago; foraging communities that developed pit houses, middens, and cemeteries without full agriculture.', claimIds: ['C02', 'C03'], refs: [R('brown-cambridge-history-of-japan-vol-1', 'chapters on Jōmon in foragers and early pottery, c. 15,000–6000 BCE')] },
      { id: 'h01-card-3', front: 'What defines Korean Jeulmun communities?', back: 'Comb-pattern pottery, coastal and river settlement, fishing, hunting, gathering from c. 6000 BCE, e.g. Amsa-dong pit houses.', claimIds: ['C04'], refs: [R('park-korea-a-history', 'chapters on Jeulmun in foragers and early pottery, c. 15,000–6000 BCE')] },
      { id: 'h01-card-4', front: 'How did storage support sedentism without farming?', back: 'Storage pits for nuts and dried fish, processing tools, and anchored seasonal rounds at resource-rich places enabled semi-permanent life.', claimIds: ['C05', 'C07'], refs: [R('brown-cambridge-history-of-japan-vol-1', 'chapters on storage in foragers and early pottery, c. 15,000–6000 BCE')] },
      { id: 'h01-card-5', front: 'What exchange is visible among foragers?', back: 'Obsidian across Jōmon Japan, shell and stone along Korean coasts, materials between mainland and archipelago.', claimIds: ['C06'], refs: [R('holcombe-history-of-east-asia', 'chapters on exchange in foragers and early pottery, c. 15,000–6000 BCE')] },
      { id: 'h01-card-6', front: 'Why do middens bias the record?', back: 'Shell middens preserve diet and seasonality on coasts; inland forest sites preserve poorly, so maps reflect preservation.', claimIds: ['C09'], refs: [R('brown-cambridge-history-of-japan-vol-1', 'chapters on middens in foragers and early pottery, c. 15,000–6000 BCE')] },
      { id: 'h01-card-7', front: 'What are dogū, and what caution applies?', back: 'Jōmon clay figurines suggesting ritual practice; specific beliefs behind them are unrecoverable.', claimIds: ['C03'], refs: [R('brown-cambridge-history-of-japan-vol-1', 'chapters on dogu in foragers and early pottery, c. 15,000–6000 BCE')] },
      { id: 'h01-card-8', front: 'Why can’t pottery styles name modern peoples?', back: 'Ancestry, language, and culture move at different speeds; later migration and mixture breaks single-lineage claims.', claimIds: ['C08'], refs: [R('park-korea-a-history', 'chapters on origins in foragers and early pottery, c. 15,000–6000 BCE')] },
    ],
    quiz: [
      { id: 'h01-q1', question: 'Early pottery in southern China was made by…', options: ['hunter-gatherers processing wild foods in southern Chinese caves', 'rice farmers living in walled cities', 'bronze-age kings commissioning vessels for ancestor worship at court', 'Korean migrants carrying comb-pattern pottery'], correct: 0, explanation: 'Cave pottery predates domestication by millennia.', claimIds: ['C01'], refs: [R('liu-chen-archaeology-of-china', 'chapters on pottery in foragers and early pottery, c. 15,000–6000 BCE')] },
      { id: 'h01-q2', question: 'Jōmon society is notable for…', options: ['rice terraces everywhere', 'complex foraging settlement without full agriculture with pit houses', 'an early empire taxing villages', 'writing on bronze vessels recording royal hunts and sacrificial offerings'], correct: 1, explanation: 'Pit houses, middens, and ritual elaboration rested on foraging.', claimIds: ['C03', 'C07'], refs: [R('brown-cambridge-history-of-japan-vol-1', 'chapters on Jomon in foragers and early pottery, c. 15,000–6000 BCE')] },
      { id: 'h01-q3', question: 'Jeulmun pottery is associated with…', options: ['Japanese samurai households storing rice', 'Chinese imperial kilns producing porcelain for court and export trade', 'Korean coastal foraging communities', 'Mongol camps on the steppe'], correct: 2, explanation: 'Comb-pattern pottery marks Neolithic Korea’s coastal villages.', claimIds: ['C04'], refs: [R('park-korea-a-history', 'chapters on Jeulmun in foragers and early pottery, c. 15,000–6000 BCE')] },
      { id: 'h01-q4', question: 'Sedentism in early East Asia grew mainly from…', options: ['iron ploughs that made heavy river-valley soils easy to cultivate', 'state coercion forcing foragers into farming', 'written law codes assigning households to villages and fields', 'resource richness and processing and storage technology'], correct: 3, explanation: 'Anchored abundance preceded farming dependence.', claimIds: ['C07', 'C05'], refs: [R('holcombe-history-of-east-asia', 'chapters on sedentism in foragers and early pottery, c. 15,000–6000 BCE')] },
      { id: 'h01-q5', question: 'Obsidian distribution shows…', options: ['exchange networks among foragers', 'coinage circulating between markets', 'empire taxation collecting obsidian as tribute', 'temple building organized'], correct: 0, explanation: 'Moved materials imply contact, marriage, and information flow.', claimIds: ['C06'], refs: [R('holcombe-history-of-east-asia', 'chapters on exchange in foragers and early pottery, c. 15,000–6000 BCE')] },
      { id: 'h01-q6', question: 'Ancient DNA can show ancestry but not directly…', options: ['population mixture between previously separated regional groups', 'language or ethnic identity since ancestry', 'relatedness between individuals buried', 'migration timing inferred'], correct: 1, explanation: 'Ancestry, language, and culture move at different speeds.', claimIds: ['C08'], refs: [R('park-korea-a-history', 'chapters on ancestry in foragers and early pottery, c. 15,000–6000 BCE')] },
    ],
    prompts: [
      {
        id: 'h01-p1',
        title: 'Archaeological-evidence exercise: pottery before farming',
        promptKind: 'archaeological-evidence',
        scenario:
          'A museum label reads: “Pottery marks the arrival of farming civilization.” Using Xianrendong, Incipient Jōmon, and Jeulmun evidence, evaluate the label and write a replacement that captures East Asia’s sequence accurately.',
        clarifying: ['What functions did early pottery serve?', 'What settlement evidence accompanies it in each case?'],
        outline: ['Summarize three cases with dates', 'Identify label assumptions', 'Test against evidence', 'Draft replacement label', 'Justify wording'],
        claimIds: ['C01', 'C02', 'C04', 'C07'],
        refs: [R('liu-chen-archaeology-of-china', 'chapters on early pottery in foragers and early pottery, c. 15,000–6000 BCE')],
        rubricSourceIds: ['liu-chen-archaeology-of-china', 'brown-cambridge-history-of-japan-vol-1'],
        criteria: {
          steelman: 'States why pottery-farming association seemed plausible — full credit states the Neolithic-package label linking pottery, farming, and villages in terms its proponents would recognise, with its best evidence named',
          concession: 'Concedes pottery later became central to farming life, specifically site-by-site dating debate and poor inland preservation, and lets that concession narrow the conclusion rather than decorating it',
          answer: 'Tests label against dated East Asian evidence — full credit requires naming Xianrendong or Yuchanyan, Incipient Jōmon, and Jeulmun evidence with approximate dates',
          sources: 'Grounds claims in site evidence and dating methods, tying each load-bearing claim to Chinese cave pottery, Jōmon vessels, Jeulmun coastal settlement, and residue evidence and stating who produced each source and why',
          limits: 'Notes dating debates and preservation bias — site-by-site dating debate and poor inland preservation — rather than offering generic caution about incomplete evidence',
          noOverclaim: 'Avoids equating pottery with ethnic identity; figures stay as ranges with period and category stated, and inference is marked where site-by-site dating debate and poor inland preservation is concerned',
          tone: 'Writes public label honestly and engagingly, treating forager potters and coastal communities as historical actors with reasons, without caricature, euphemism, or present-day slogans',
          nextStep: 'Suggests residue analysis to test function — residue and use-wear analysis of early vessels in China, Japan, and Korea — with the result that would change the answer stated in advance',
        },
        modelAnswer: {
          steelman: 'In many regions pottery, farming, and villages do arrive together, making the label a reasonable generalization elsewhere. In several world regions the package does arrive together, so the label fails here by sequence, not by definition.',
          answer: 'East Asia breaks it: Chinese cave pottery c. 20,000 years ago and Jōmon pottery c. 14,000 years ago were forager technologies for cooking and storage; Jeulmun coastal villages fished and gathered with pottery. Replacement: “East Asian foragers invented pottery millennia before farming, settling where fish, shellfish, and nuts were rich.” The sequence also separates cooking and storage from cultivation: residue and use-wear evidence can show what vessels processed, while plant remains show whether contents were wild or domesticated. A label that names foragers as innovators therefore fits the dated sites better than one that treats pottery as a farming marker.',
          limits: 'Exact dates are debated site by site; inland preservation is poor. The concrete limit is site-by-site dating debate and poor inland preservation, so claims depending on it stay provisional and ranged.',
          tone: 'Accuracy improves the story: innovation without agriculture is more interesting than a stage label. Residue analysis can test what first pots cooked. East Asian foragers are presented as innovators, not as farmers who had not yet started.',
        },
      },
      {
        id: 'h01-p2',
        title: 'Cross-region comparison: forager complexity in East and South Asia',
        promptKind: 'cross-region',
        scenario:
          'Compare Jōmon and Jeulmun forager complexity with South Asian Mesolithic and Sri Lankan rainforest foragers. What resources and technologies supported settlement in each, and what general lesson follows about sedentism?',
        clarifying: ['How do aquatic resources compare across regions?', 'Where does pottery timing differ, and why might it?'],
        outline: ['Sketch East Asian cases', 'Sketch South Asian cases', 'Compare resources and technology', 'Compare settlement and ritual evidence', 'Draw general lesson'],
        claimIds: ['C03', 'C05', 'C07', 'C09'],
        refs: [R('wiesner-hanks-cambridge-world-history', 'chapters on foragers compared in foragers and early pottery, c. 15,000–6000 BCE')],
        rubricSourceIds: ['brown-cambridge-history-of-japan-vol-1', 'wiesner-hanks-cambridge-world-history'],
        criteria: {
          steelman: 'States stage-model expectation before comparing — full credit states stage models of forager-to-farmer progress in terms its proponents would recognise, with its best evidence named',
          concession: 'Concedes farming later transformed both regions, specifically different preservation regimes for coasts, lakes, and rainforest caves, and lets that concession narrow the conclusion rather than decorating it',
          answer: 'Compares resources, technology, settlement symmetrically — full credit requires comparing named resources and technologies in both regions rather than asserting a general stage',
          sources: 'Uses regional archaeology for both sides, tying each load-bearing claim to Jōmon and Jeulmun coasts, Ganga lake camps, and Sri Lankan cave adaptation and stating who produced each source and why',
          limits: 'Notes preservation differences between regions — different preservation regimes for coasts, lakes, and rainforest caves — rather than offering generic caution about incomplete evidence',
          noOverclaim: 'Avoids ranking forager societies; figures stay as ranges with period and category stated, and inference is marked where different preservation regimes for coasts, lakes, and rainforest caves is concerned',
          tone: 'Compares without civilizational hierarchy, treating Jōmon, Jeulmun, Ganga, and Sri Lankan foragers as historical actors with reasons, without caricature, euphemism, or present-day slogans',
          nextStep: 'Names question for agriculture units — comparing storage, settlement, and diet evidence across the four settings — with the result that would change the answer stated in advance',
        },
        modelAnswer: {
          steelman: 'Stage models expect mobile foragers, then farming villages with pottery — a sequence some regions roughly fit. Some regions do fit the stage sequence roughly, which is why the model survived as long as it did.',
          answer: 'Jōmon and Jeulmun pottery and settlement rested on coasts, rivers, nuts; Ganga lake camps and Sri Lankan caves show broad-spectrum adaptation with microliths and later pottery. Both show anchored settlement from resource richness and processing, assembled in different orders. Resource geography explains the difference in form: shellfish beds, nut groves, lake fish, and rainforest game each rewarded return to known places, while grinding, storage pits, and microlith or pottery technology made seasonal abundance usable for longer. Sedentism is therefore an outcome of anchored abundance and processing, not a stage that farming automatically produced.',
          limits: 'Coastal middens preserve better than inland forest sites in both regions. The concrete limit is different preservation regimes for coasts, lakes, and rainforest caves, so claims depending on it stay provisional and ranged.',
          tone: 'Sedentism has multiple pathways — the comparative lesson. Next: how rice and millet farming entered these settled worlds. Anchored settlement from rich resources is treated as achievement in both regions.',
        },
      },
    ],
    map: {
      title: 'Early foraging and pottery in East Asia',
      dateLabel: 'c. 15,000–6000 BCE (schematic)',
      caveat:
        'Points mark studied sites; coastlines differed with sea level, and inland settlement is under-preserved.',
      places: [
        { name: 'Xianrendong / Yuchanyan', note: 'Southern Chinese caves, earliest pottery', certainty: 'attested' },
        { name: 'Incipient Jōmon sites', note: 'Earliest Japanese pottery, c. 14,000 years ago', certainty: 'approximate' },
        { name: 'Jōmon shell middens', note: 'Coastal settlement and diet evidence', certainty: 'approximate' },
        { name: 'Amsa-dong', note: 'Jeulmun pit-house village near Seoul', certainty: 'attested' },
        { name: 'Korean coastal sites', note: 'Jeulmun fishing and gathering settlements', certainty: 'approximate' },
        { name: 'North China microblade sites', note: 'Mobile late Paleolithic hunting', certainty: 'approximate' },
      ],
      routes: [{ from: 'Obsidian sources', to: 'Jōmon settlements', note: 'Obsidian and shell moved through exchange networks between foraging communities' }],
      refs: [R('holcombe-history-of-east-asia', 'chapters on early site distribution')],
    },
    timeline: [
      { dateLabel: 'c. 20,000 years ago', label: 'Earliest Chinese cave pottery', note: 'Forager ceramics in the south' },
      { dateLabel: 'c. 14,000 years ago', label: 'Incipient Jōmon pottery', note: 'Cord-marked vessels in Japan' },
      { dateLabel: 'c. 6000 BCE', label: 'Jeulmun Korea', note: 'Comb-pattern coastal communities' },
      { dateLabel: 'c. 5000 BCE', label: 'Farming villages emerge in China', note: 'Next unit: rice, millet, households' },
      { dateLabel: 'c. 1000 BCE', label: 'Jōmon ends', note: 'Yayoi farming spreads in Japan (later unit)' },
    ],
    reading: [
      ['liu-chen-archaeology-of-china', 'Early pottery, foragers, and Chinese Neolithic origins'],
      ['brown-cambridge-history-of-japan-vol-1', 'Jōmon society and ancient Japan'],
      ['park-korea-a-history', 'Jeulmun Korea in within-region synthesis'],
      ['holcombe-history-of-east-asia', 'Regional frame and exchange'],
    ],
  }),
  makeUnit({
    id: 'h02',
    sectionId: 'east-asia',
    title: 'Rice, millet and village societies',
    question:
      'How did rice and millet agriculture, household organization, and exchange develop among early East Asian village societies?',
    summary:
      'Yangshao and Longshan villages, Yangtze rice domestication, millet in the Yellow River valley, Korean Mumun beginnings, household storage, craft specialization, and emerging inequality, c. 7000–2000 BCE.',
    entry: {
      invitation:
        'At Banpo, near modern Xi’an, villagers lived in pit houses around a large central building, stored millet in jars, buried children in urns, and painted pottery with fish and faces — a farming village 6,000 years ago.',
      whyItMatters:
        'Rice in the south and millet in the north became East Asia’s twin agricultural foundations, shaping cuisine, settlement, labor, and later states. Their domestication was gradual and regional, not a single revolution.',
      shortAnswer:
        'Agriculture developed along two great river systems. In the Yangtze valley, rice was gradually domesticated from wild stands over millennia, with early cultivation at sites such as Pengtoushan and Hemudu’s waterlogged village preserving rice, wooden tools, and stilt houses. In the Yellow River valley, millet farming supported Yangshao culture villages (c. 5000–3000 BCE) such as Banpo and Jiangzhai, with pit houses, storage, painted pottery, cemeteries, and craft production organized by households and kin groups. Longshan cultures (c. 3000–2000 BCE) show walled settlements, black pottery, jade working, divination bones, and sharper social ranking. On the Korean peninsula, Mumun pottery villages from about 1500 BCE adopted rice and millet farming with dolmen burials and bronze later. Exchange moved jade, pottery styles, and crops between regions, while foragers persisted at margins. Households stored grain, organized labor, and buried ancestors — the social unit from which later East Asian states would extract tax and service.',
      canSay: [
        'Rice domestication in the Yangtze and millet farming in the Yellow River valley were gradual, regional processes.',
        'Yangshao villages organized life through households, storage, cemeteries, and craft production.',
        'Longshan walled towns, jade, and divination show ranking before bronze-age states.',
      ],
      shouldNotClaim: [
        'That agriculture arrived as a complete package or single revolution.',
        'That village equality or matriarchy can be read directly from burials or figurines.',
      ],
      sixtySeconds:
        'Rice in the Yangtze and millet in the Yellow River valley were domesticated gradually, supporting villages like Banpo with household storage, painted pottery, and cemeteries. Longshan towns added walls, jade, and ranking. Korea’s Mumun villages adopted farming later, with dolmens marking elite burials. Liangzhu’s jade-working cities rose and fell before any bronze-age state.',
      whereThisLands:
        'Ranking villages become bronze-age states in the next unit: Erlitou, Shang, and Zhou.',
    },
    hours: 4,
    accelerated: true,
    period: { primary: 'P1', secondary: 'P2', dateRange: 'c. 7000–2000 BCE' },
    prerequisites: [],
    claims: [
      { id: 'C01', claim: 'Rice was gradually domesticated in the Yangtze valley over millennia.' },
      { id: 'C02', claim: 'Millet farming supported Yangshao villages in the Yellow River valley.' },
      { id: 'C03', claim: 'Households organized storage, labor, craft, and ancestor burial.' },
      { id: 'C04', claim: 'Longshan walled settlements, jade, divination show emerging ranking.' },
      { id: 'C05', claim: 'Korean Mumun villages adopted rice and millet with dolmen burials.' },
      { id: 'C06', claim: 'Exchange moved jade, styles, crops between regions.' },
      { id: 'C07', claim: 'Foraging persisted alongside farming at margins.' },
      { id: 'C08', claim: 'Craft specialization grew in pottery, jade, and stone working.' },
      { id: 'C09', claim: 'Domestication was gradual; cultivation preceded morphological change.' },
    ],
    sections: {
      narrative: [
        B('Yangtze rice origins stretch from early cultivation with wild-type grains to fully domesticated rice over several millennia; Hemudu (c. 5000 BCE), waterlogged near the coast, preserves rice remains, wooden spades, stilt houses, and lacquer — a wetland village adapted to paddy and fishing together. Later Liangzhu culture (c. 3300–2300 BCE) built walled centers, hydraulic works, and elite jade burials in the lower Yangtze, a complex society before bronze states.', ['C01', 'C04'], [R('liu-chen-archaeology-of-china', 'chapters on rice and Liangzhu')], 'Rice and Liangzhu complexity'),
        B('In the Yellow River valley, Yangshao villages such as Banpo and Jiangzhai combined millet, pigs, dogs, pit houses arranged around central structures, storage pits, kilns, and cemeteries. Painted pottery with geometric, fish, and face designs shows shared symbolism across settlements. Longshan successors built rammed-earth walls, produced fine black pottery, worked jade, and practiced scapula divination — ranking and ritual authority hardening.', ['C02', 'C04', 'C08'], [R('liu-chen-archaeology-of-china', 'chapters on Yangshao and Longshan')], 'Millet villages to walled towns'),
        B('Korea’s Mumun period (c. 1500–300 BCE) adopted rice and millet farming in villages with pit houses, storage, and later bronze; dolmens — among the world’s densest concentrations — marked elite burials, especially in the south. Farming spread through migration and adoption interacting with Jeulmun forager descendants, a process still debated in scale and mechanism.', ['C05', 'C07'], [R('park-korea-a-history', 'chapters on Mumun farming in rice and millet villages, c. 7000–2000 BCE')], 'Mumun Korea'),
      ],
      society: [
        B('Households stored grain in pits and jars, organized planting and harvest labor, made pottery and tools, and buried members in cemeteries or urns. Village layout — houses around central buildings or plazas — suggests kin groups and communal ritual. Surplus storage enabled feasting, exchange, and eventually extraction by emerging elites, while household autonomy remained the economic foundation.', ['C03'], [R('liu-chen-archaeology-of-china', 'chapters on household organization in rice and millet villages, c. 7000–2000 BCE')], 'Households as foundation'),
        B('Ranking appears gradually: Liangzhu jade-rich burials, Longshan wall-building labor, dolmen elites in Korea, and differential grave goods. Whether ranking was hereditary chiefdom, ritual authority, or wealth difference is debated per case. Gender interpretations from burials and figurines require caution; labor division is clearer than status hierarchy by sex.', ['C04', 'C05'], [R('holcombe-history-of-east-asia', 'chapters on emerging ranking in rice and millet villages, c. 7000–2000 BCE')], 'Ranking emerges'),
        B('Exchange linked villages: jade from distant sources, pottery styles, obsidian, shell, and crops moved along rivers and coasts. Craft specialists — potters, jade workers, stone-tool makers — produced beyond household need in larger settlements. Foragers at forest and coastal margins traded with farmers and adopted crops selectively, as in South Asia.', ['C06', 'C08', 'C07'], [R('liu-chen-archaeology-of-china', 'chapters on exchange and craft')], 'Exchange and specialists'),
      ],
      evidence: [
        B('Archaeobotany tracks domestication: grain size and shape, phytoliths, and field systems show gradual change, with cultivation of wild-type plants preceding morphological domestication. Waterlogged Hemudu and Liangzhu preservation is exceptional; most sites preserve only charred grain. Dating and identification debates mirror rice debates in South Asia.', ['C01', 'C09'], [R('liu-chen-archaeology-of-china', 'chapters on archaeobotany in rice and millet villages, c. 7000–2000 BCE')], 'Grains as evidence'),
        B('Settlement excavation — house floors, storage pits, kilns, cemeteries, walls — reconstructs village organization, with early excavation at Banpo interpreted through later assumptions (matriarchy, communal equality) now revised. Reanalysis of old collections and new excavation continually adjust social readings. House-by-house comparison of floor area, storage, and burial goods is the test that separates communal organization from variable household wealth.', ['C02', 'C03'], [R('liu-chen-archaeology-of-china', 'chapters on Banpo reanalysis in rice and millet villages, c. 7000–2000 BCE')], 'Reading villages'),
        B('Jade sourcing, pottery petrography, and isotope analysis trace exchange and mobility; ancient DNA tracks farming spread and mixture in China and Korea. Each method answers specific questions — movement of objects, people, ancestry — and none directly recovers language or political allegiance. A genome can show mixture; it cannot tell us what language a Liangzhu jade-worker spoke at home.', ['C06'], [R('holcombe-history-of-east-asia', 'chapters on scientific methods in rice and millet villages, c. 7000–2000 BCE')], 'Tracing movement'),
      ],
      interpretations: [
        B('Rice origins are claimed for Yangtze domestication with spread to Korea, Japan, and Southeast Asia, with debate over single versus multiple domestication events and routes. Genetic and archaeological evidence increasingly supports Yangtze origins with regional hybridization, while timing of arrival in Korea and Japan remains argued.', ['C01', 'C05'], { synthesis: 'Weighs Yellow River primacy against multi-centre domestication in Liu and Chen and Holcombe; the plural-origins verdict combines both and appears in neither in this form.' }, 'Where was rice domesticated?'),
        B('Yangshao society was once read as matriarchal communalism from burials and figurines; current interpretations stress kin households, variable ranking, and ritual centrality without confident gender hierarchy claims. The revision exemplifies how ideology — including state ideology in excavation eras — shapes prehistoric social reconstruction. Early excavators who expected matriarchy or chiefdoms often found what their categories allowed them to see.', ['C03'], [R('liu-chen-archaeology-of-china', 'chapters on Yangshao interpretations in rice and millet villages, c. 7000–2000 BCE')], 'Matriarchy myth and revision'),
        B('Liangzhu complexity — walls, hydraulics, jade elites — is called early state, chiefdom, or complex society depending on definitions. Its collapse around 2300 BCE, possibly linked to flooding and climate, warns against linear progress: complex societies could fail before bronze-age states succeeded elsewhere. Liangzhu’s collapse warns against treating complexity as a staircase every society climbs in order.', ['C04'], { synthesis: 'Weighs Liangzhu state, chiefdom, and collapse readings in Liu and Chen and Holcombe; the judgment that complexity could fail is original here.' }, 'State, chiefdom, or collapse?'),
      ],
      limits: [
        B('The unit spans P1 into P2; Mumun and Longshan run past 3000 BCE on local schedules. Japan remained Jōmon foraging through this period — farming’s arrival there belongs to a later unit, a regional asynchrony the frame must not hide. Bronze reached Korea and Japan centuries after Erlitou; one regional timeline would flatten that difference.', ['C05'], [R('brown-cambridge-history-of-japan-vol-1', 'chapters on chronology in rice and millet villages, c. 7000–2000 BCE')], 'Chronology note'),
        B('Languages, kinship rules, and beliefs are inferred, not recorded; yields and population are estimates. Strong claims concern crops, settlement, storage, and ranking material; weak claims concern social rules behind them. Crops, storage, and settlement form are material findings; kinship rules and beliefs behind them remain inference and must be labeled as such.', ['C03'], [R('liu-chen-archaeology-of-china', 'chapters on evidence limits for rice and millet villages, c. 7000–2000 BCE')], 'Honest limits'),
      ],
    },
    cards: [
      { id: 'h02-card-1', front: 'How was rice domesticated?', back: 'Gradually in the Yangtze valley over millennia, cultivation preceding morphological change; Hemudu preserves wetland rice village life.', claimIds: ['C01', 'C09'], refs: [R('liu-chen-archaeology-of-china', 'chapters on rice in rice and millet villages, c. 7000–2000 BCE')] },
      { id: 'h02-card-2', front: 'Describe a Yangshao village such as Banpo.', back: 'Pit houses around central structure, millet storage, painted pottery, kilns, cemeteries — household and kin-organized farming village.', claimIds: ['C02', 'C03'], refs: [R('liu-chen-archaeology-of-china', 'chapters on Banpo in rice and millet villages, c. 7000–2000 BCE')] },
      { id: 'h02-card-3', front: 'What marks Longshan ranking?', back: 'Rammed-earth walled settlements, fine black pottery, jade working, scapula divination, differential burials.', claimIds: ['C04'], refs: [R('liu-chen-archaeology-of-china', 'chapters on Longshan in rice and millet villages, c. 7000–2000 BCE')] },
      { id: 'h02-card-4', front: 'What was Liangzhu?', back: 'Lower Yangtze complex society c. 3300–2300 BCE: walled center, hydraulic works, jade elite burials, then collapse.', claimIds: ['C04'], refs: [R('holcombe-history-of-east-asia', 'chapters on Liangzhu in rice and millet villages, c. 7000–2000 BCE')] },
      { id: 'h02-card-5', front: 'What defines Mumun Korea?', back: 'Rice and millet farming villages from c. 1500 BCE, pit houses, storage, dolmen elite burials, later bronze.', claimIds: ['C05'], refs: [R('park-korea-a-history', 'chapters on Mumun in rice and millet villages, c. 7000–2000 BCE')] },
      { id: 'h02-card-6', front: 'Why is Yangshao “matriarchy” rejected now?', back: 'Burials and figurines do not demonstrate gender hierarchy; kin households with variable ranking fit evidence better.', claimIds: ['C03'], refs: [R('liu-chen-archaeology-of-china', 'chapters on interpretations in rice and millet villages, c. 7000–2000 BCE')] },
      { id: 'h02-card-7', front: 'How did exchange operate among villages?', back: 'Jade, pottery styles, obsidian, shell, and crops moved along rivers and coasts; specialists produced beyond household need.', claimIds: ['C06', 'C08'], refs: [R('liu-chen-archaeology-of-china', 'chapters on exchange in rice and millet villages, c. 7000–2000 BCE')] },
      { id: 'h02-card-8', front: 'Did farming replace foraging at once?', back: 'No — foragers persisted at margins, traded with farmers, adopted crops selectively; Japan stayed Jōmon for millennia.', claimIds: ['C07'], refs: [R('brown-cambridge-history-of-japan-vol-1', 'chapters on persistence in rice and millet villages, c. 7000–2000 BCE')] },
    ],
    quiz: [
      { id: 'h02-q1', question: 'Rice domestication centered in…', options: ['the Yellow River valley, where millet was domesticated first', 'the Japanese archipelago first', 'Yangtze valley', 'the Korean peninsula first'], correct: 2, explanation: 'Yangtze origins with gradual domestication; millet centered north.', claimIds: ['C01'], refs: [R('liu-chen-archaeology-of-china', 'chapters on rice origins in rice and millet villages, c. 7000–2000 BCE')] },
      { id: 'h02-q2', question: 'Yangshao villages such as Banpo show…', options: ['bronze palaces surrounded by foundries casting ritual vessels', 'iron ploughs and written tax records kept by officials', 'walled cities with markets, coinage, and temples', 'pit houses, millet storage, painted pottery, cemeteries'], correct: 3, explanation: 'Household-organized millet villages define Yangshao.', claimIds: ['C02', 'C03'], refs: [R('liu-chen-archaeology-of-china', 'chapters on Yangshao in rice and millet villages, c. 7000–2000 BCE')] },
      { id: 'h02-q3', question: 'Longshan ranking is indicated by…', options: ['walled towns, jade, divination bones', 'temple pyramids built by corvée labor for priest-kings', 'cavalry armies equipped with bronze chariots and composite bows', 'coinage and writing used to record taxes and land sales'], correct: 0, explanation: 'Walls, jade, and divination precede bronze states.', claimIds: ['C04'], refs: [R('liu-chen-archaeology-of-china', 'chapters on Longshan in rice and millet villages, c. 7000–2000 BCE')] },
      { id: 'h02-q4', question: 'Mumun dolmens in Korea indicate…', options: ['Buddhist temples endowed', 'elite burials in farming society', 'royal palaces at the center of walled Mumun capital cities', 'Roman trade goods imported through Chinese commanderies'], correct: 1, explanation: 'Dolmens mark ranked burials in Mumun villages.', claimIds: ['C05'], refs: [R('park-korea-a-history', 'chapters on dolmens in rice and millet villages, c. 7000–2000 BCE')] },
      { id: 'h02-q5', question: 'Domestication is best described as…', options: ['a sudden revolution in which farming replaced foraging within generations', 'invented by kings who ordered subjects to plant domesticated crops', 'gradual cultivation preceding morphological change', 'imported complete everywhere as a finished package'], correct: 2, explanation: 'Archaeobotany shows millennia-long process.', claimIds: ['C09'], refs: [R('liu-chen-archaeology-of-china', 'chapters on domestication in rice and millet villages, c. 7000–2000 BCE')] },
      { id: 'h02-q6', question: 'Liangzhu is significant for…', options: ['the first Chinese writing', 'Silk Road trade linking Liangzhu merchants to Central Asian oases', 'iron production on a scale supplying tools across the Yangtze valley', 'walled hydraulic complexity and jade elites before bronze states with walls'], correct: 3, explanation: 'Complex society and collapse precede Erlitou and Shang.', claimIds: ['C04'], refs: [R('holcombe-history-of-east-asia', 'chapters on Liangzhu in rice and millet villages, c. 7000–2000 BCE')] },
    ],
    prompts: [
      {
        id: 'h02-p1',
        title: 'Archaeological-evidence exercise: reading Banpo village',
        promptKind: 'archaeological-evidence',
        scenario:
          'Banpo’s pit houses, central building, storage pits, kilns, and cemeteries were once read as matriarchal communalism. Reconstruct village organization from the material evidence, identifying where inference outruns observation.',
        clarifying: ['What does house and storage layout show directly?', 'What assumptions produced the matriarchy reading?'],
        outline: ['Inventory settlement evidence', 'Reconstruct household and village organization', 'Identify ideological assumptions', 'Test ranking and gender claims', 'State defensible conclusions'],
        claimIds: ['C02', 'C03'],
        refs: [R('liu-chen-archaeology-of-china', 'chapters on Banpo in rice and millet villages, c. 7000–2000 BCE')],
        rubricSourceIds: ['liu-chen-archaeology-of-china', 'holcombe-history-of-east-asia'],
        criteria: {
          steelman: 'States why communal and matriarchal reading attracted scholars — full credit states communal-egalitarian and matriarchal readings of Banpo in terms its proponents would recognise, with its best evidence named',
          concession: 'Concedes communal features: central building, shared cemeteries, specifically excavation-era categories shaping what early reports recorded, and lets that concession narrow the conclusion rather than decorating it',
          answer: 'Reconstructs organization separating observation and inference — full credit requires separating observed houses, pits, kilns, and cemeteries from inferred ranking or gender hierarchy',
          sources: 'Grounds claims in settlement archaeology, tying each load-bearing claim to house layout, household storage, kilns, cemeteries, and figurines and stating who produced each source and why',
          limits: 'Notes early excavation and reanalysis issues — excavation-era categories shaping what early reports recorded — rather than offering generic caution about incomplete evidence',
          noOverclaim: 'Avoids gender hierarchy claims from figurines alone; figures stay as ranges with period and category stated, and inference is marked where excavation-era categories shaping what early reports recorded is concerned',
          tone: 'Revises older interpretation without mockery, treating Banpo households, potters, and ancestors’ descendants as historical actors with reasons, without caricature, euphemism, or present-day slogans',
          nextStep: 'Proposes household-level analysis to test ranking — house-by-house comparison of size, storage, and burial goods — with the result that would change the answer stated in advance',
        },
        modelAnswer: {
          steelman: 'Central building, shared storage and kilns, and burial patterns suggested communal organization; figurines suggested female ritual prominence. Shared facilities and a central building are real, so communal organisation cannot be dismissed as pure projection.',
          answer: 'Layout shows kin households around communal and ritual center, household storage alongside shared facilities, craft production, ancestor cemeteries. Ranking and gender hierarchy are not demonstrated by these remains; variable household wealth is plausible but needs house-by-house analysis. House size, storage capacity, and burial goods must be compared household by household before inequality can be claimed, because a central building can serve ritual or communal storage without implying common ownership of every harvest. The safest reconstruction is kin households cooperating through shared facilities, with ranking possible but not demonstrated by the plan alone.',
          limits: 'Early excavation recording and later reanalysis complicate original plans; perishable goods are lost. The concrete limit is excavation-era categories shaping what early reports recorded, so claims depending on it stay provisional and ranged.',
          tone: 'Village cooperation is real without matriarchy mythology. Household artifact distribution would test inequality directly. Inequality is neither assumed nor denied; it is made a measurable question.',
        },
      },
      {
        id: 'h02-p2',
        title: 'Cross-region comparison: rice and millet and wheat and rice agricultural paths',
        promptKind: 'cross-region',
        scenario:
          'Compare East Asian rice and millet domestication and village formation with South Asian wheat and barley, rice, and millet paths. What processes were shared, and how did crop ecology shape settlement and storage differently?',
        clarifying: ['How do paddy rice labor and water needs differ from millet and wheat?', 'Where did exchange versus independent domestication dominate?'],
        outline: ['Sketch East Asian paths', 'Sketch South Asian paths', 'Compare domestication processes', 'Compare settlement and storage', 'Draw general lessons'],
        claimIds: ['C01', 'C02', 'C03', 'C09'],
        refs: [R('wiesner-hanks-cambridge-world-history', 'chapters on agriculture compared in rice and millet villages, c. 7000–2000 BCE')],
        rubricSourceIds: ['liu-chen-archaeology-of-china', 'wiesner-hanks-cambridge-world-history'],
        criteria: {
          steelman: 'States single-package diffusion reading fairly — full credit states diffusion as the whole explanation of crop packages in terms its proponents would recognise, with its best evidence named',
          concession: 'Concedes crops and ideas moved between regions later, specifically debated domestication dates and uneven excavation in both regions, and lets that concession narrow the conclusion rather than decorating it',
          answer: 'Compares processes, ecology, settlement symmetrically — full credit requires contrasting paddy water control with dryland millet or wheat storage and labor',
          sources: 'Uses archaeobotany from both regions, tying each load-bearing claim to Yangtze rice, Yellow River millet, Mehrgarh wheat, zebu, and Deccan millets and stating who produced each source and why',
          limits: 'Notes dating and identification debates for rice — debated domestication dates and uneven excavation in both regions — rather than offering generic caution about incomplete evidence',
          noOverclaim: 'Avoids ranking agricultural systems; figures stay as ranges with period and category stated, and inference is marked where debated domestication dates and uneven excavation in both regions is concerned',
          tone: 'Compares without civilizational hierarchy, treating rice and millet farming households as historical actors with reasons, without caricature, euphemism, or present-day slogans',
          nextStep: 'Names implications for state formation units — dated crop assemblages tracing paddy and dryland systems separately — with the result that would change the answer stated in advance',
        },
        modelAnswer: {
          steelman: 'Crops did move — wheat west to east, rice east to south — so diffusion explains part of both packages. Crops demonstrably moved — wheat eastward, rice southward — so local domestication cannot explain everything.',
          answer: 'Domestication was gradual and local in both: Yangtze rice, Yellow River millet; Mehrgarh wheat and barley with local zebu, Ganga rice, Deccan millets. Paddy rice demanded water control and labor coordination; dryland millet and wheat fitted household storage and mobility differently, shaping village layout and surplus. Water control is the key ecological contrast: paddy rice rewarded coordinated labor and durable field systems, whereas millet and wheat fitted drier household plots and stored grain with different seasonal risks. Village form followed those labor and storage demands, so similar household organization could produce different settlement layouts.',
          limits: 'Rice dating and identification debated in both regions; preservation uneven. The concrete limit is debated domestication dates and uneven excavation in both regions, so claims depending on it stay provisional and ranged.',
          tone: 'Shared process, different ecologies — comparison without ranking. State formation later taxed these different surpluses differently. Ecology and labour, not civilisational character, carry the comparison.',
        },
      },
    ],
    map: {
      title: 'Rice, millet, and village societies',
      dateLabel: 'c. 7000–2000 BCE (schematic)',
      caveat:
        'Crop zones overlapped and shifted; Japan remained Jōmon foraging through most of this span.',
      places: [
        { name: 'Hemudu', note: 'Waterlogged Yangtze rice village', certainty: 'attested' },
        { name: 'Liangzhu', note: 'Walled hydraulic center, jade elites', certainty: 'attested' },
        { name: 'Banpo / Jiangzhai', note: 'Yangshao millet villages', certainty: 'attested' },
        { name: 'Longshan walled towns', note: 'Yellow River ranking centers', certainty: 'approximate' },
        { name: 'Mumun villages / dolmens', note: 'Korean farming and elite burials', certainty: 'approximate' },
        { name: 'Jōmon Japan', note: 'Foraging persistence alongside mainland farming', certainty: 'approximate' },
      ],
      routes: [{ from: 'Yellow River valley', to: 'Korean peninsula', note: 'Rice, millet, and farming practices spread through Shandong and across the Yellow Sea over time' }],
      refs: [R('liu-chen-archaeology-of-china', 'chapters on crop distribution in rice and millet villages, c. 7000–2000 BCE')],
    },
    timeline: [
      { dateLabel: 'c. 7000–5000 BCE', label: 'Early cultivation', note: 'Rice and millet cultivation develops gradually' },
      { dateLabel: 'c. 5000–3000 BCE', label: 'Yangshao villages', note: 'Banpo, Jiangzhai millet communities' },
      { dateLabel: 'c. 3300–2300 BCE', label: 'Liangzhu complexity', note: 'Walls, hydraulics, jade elites, collapse' },
      { dateLabel: 'c. 3000–2000 BCE', label: 'Longshan towns', note: 'Walls, black pottery, divination' },
      { dateLabel: 'c. 1500 BCE', label: 'Mumun Korea', note: 'Farming villages and dolmens' },
    ],
    reading: [
      ['liu-chen-archaeology-of-china', 'Rice, millet, Yangshao and Longshan, Liangzhu'],
      ['park-korea-a-history', 'Mumun farming and dolmens'],
      ['holcombe-history-of-east-asia', 'Regional village societies compared'],
      ['openstax-world-history-volume-1', 'Open textbook orientation (cite and link only)'],
    ],
  }),
  makeUnit({
    id: 'h03',
    sectionId: 'east-asia',
    title: 'Early Chinese states and bronze production',
    question:
      'What do Erlitou, Shang, and early Zhou evidence reveal about government, warfare, ritual institutions, and craft specialization in bronze-age China?',
    summary:
      'Erlitou palatial center, Shang oracle bones and bronze foundries at Anyang, human sacrifice, chariot warfare, Zhou conquest and Mandate of Heaven, c. 1900–800 BCE.',
    entry: {
      invitation:
        'At Anyang, archaeologists found pits of oracle bones inscribed with the earliest Chinese writing — kings asking ancestors about harvests, battles, and toothaches, beside bronze foundries and royal tombs.',
      whyItMatters:
        'Here writing, bronze ritual, kingship, and bureaucracy emerge together in China. Oracle bones let us hear a court’s own concerns, while their royal perspective warns against mistaking the capital for the whole society.',
      shortAnswer:
        'Between about 1900 and 800 BCE, bronze-age states formed in the Yellow River valley. Erlitou, a large palatial center with bronze workshops, may correspond to the Xia dynasty of later tradition, though the identification is debated. The Shang dynasty (c. 1600–1046 BCE) ruled from capitals culminating at Anyang, where royal tombs, palace foundations, bronze foundries, and oracle-bone inscriptions document kingship centered on ancestor worship and divination. Shang kings campaigned with chariots and infantry, sacrificed humans and animals in royal burials, and controlled bronze production whose ritual vessels displayed lineage status. The Zhou conquered Shang around 1046 BCE, justifying rule through the Mandate of Heaven — Heaven grants authority to virtuous rulers and withdraws it from corrupt ones — and enfeoffed relatives and allies across the north. Early Zhou bronze inscriptions record grants, appointments, and litigation, showing an expanding written administration layered over kinship and local powers.',
      canSay: [
        'Shang Anyang combines oracle-bone writing, bronze foundries, royal tombs, and ancestor-centered kingship.',
        'Erlitou was a major palatial and bronze center; its identification with Xia remains debated.',
        'Zhou Mandate of Heaven legitimated conquest and conditional kingship.',
      ],
      shouldNotClaim: [
        'That later dynastic histories straightforwardly record Xia and Shang events without legendary shaping.',
        'That Shang control was uniform across the Yellow River valley; regional powers persisted.',
      ],
      sixtySeconds:
        'Erlitou and Shang capitals concentrated bronze production, ritual, and warfare; Anyang’s oracle bones preserve royal divination in earliest Chinese writing. Zhou conquerors justified rule by the Mandate of Heaven and enfeoffed kin across the north. Kingship, ancestors, and bronze vessels bound these states together. The Mandate of Heaven, coined by Zhou, shaped Chinese political language for millennia.',
      whereThisLands:
        'Korea and Japan in this era, next unit, developed along different paths in interaction with these states.',
    },
    hours: 5,
    accelerated: true,
    period: { primary: 'P2', dateRange: 'c. 1900–800 BCE' },
    prerequisites: ['h02'],
    claims: [
      { id: 'C01', claim: 'Erlitou was a palatial bronze center; Xia identification debated.' },
      { id: 'C02', claim: 'Shang Anyang documents oracle-bone writing, foundries, royal tombs.' },
      { id: 'C03', claim: 'Kingship centered on ancestor worship and divination.' },
      { id: 'C04', claim: 'Bronze ritual vessels displayed lineage status; production was controlled.' },
      { id: 'C05', claim: 'Chariot and infantry warfare and human sacrifice marked royal power.' },
      { id: 'C06', claim: 'Zhou Mandate of Heaven legitimated conquest and conditional rule.' },
      { id: 'C07', claim: 'Enfeoffment layered Zhou kin and allies over local powers.' },
      { id: 'C08', claim: 'Bronze inscriptions record grants, appointments, litigation.' },
      { id: 'C09', claim: 'Regional powers persisted beyond royal capitals.' },
    ],
    sections: {
      narrative: [
        B('Erlitou, in the Yi-Luo valley, grew around 1900–1500 BCE into a center with palatial foundations, bronze-casting workshops, jade and turquoise working, and elite burials. Whether it was the Xia capital of later texts, an early Shang center, or a polity tradition later named Xia is debated; its scale and craft concentration mark state-level organization regardless of name.', ['C01', 'C04'], [R('liu-chen-archaeology-of-china', 'chapters on Erlitou in early Chinese states and bronze, c. 1900–800 BCE')], 'Erlitou: palace and foundry'),
        B('Shang kings moved capitals before settling at Anyang (Yin) around 1300 BCE, where palace-temple foundations, royal cemetery with great tombs, bronze foundries, bone workshops, and oracle-bone pits document a court. Inscriptions record divinations about warfare, harvest, weather, childbirth, and royal health, addressed to ancestors and the high god Di. Fu Hao, a royal consort and military leader, was buried with bronze weapons and vessels — her tomb, found undisturbed in 1976, anchors women’s elite roles in evidence.', ['C02', 'C03'], [R('liu-chen-archaeology-of-china', 'chapters on Shang Anyang in early Chinese states and bronze, c. 1900–800 BCE')], 'Anyang and oracle bones'),
        B('Zhou forces defeated Shang at Muye around 1046 BCE. Zhou kings enfeoffed brothers, sons, and allies as regional lords (zhuhou), garrisoned the east, and proclaimed the Mandate of Heaven: Shang had lost Heaven’s mandate through misrule; Zhou held it conditionally on virtue. Western Zhou bronze inscriptions — cast into vessels commemorating appointments, land grants, and lawsuits — show written administration expanding through ritual objects.', ['C06', 'C07', 'C08'], [R('holcombe-history-of-east-asia', 'chapters on Western Zhou in early Chinese states and bronze, c. 1900–800 BCE')], 'Zhou conquest and mandate'),
      ],
      society: [
        B('Bronze production required mining copper and tin, charcoal, ceramic piece-molds, and organized foundry labor — a political economy kings controlled through workshops near capitals. Ritual vessels for ancestor offerings displayed lineage rank; weapons equipped chariot forces. Craft specialization thus served ritual and war, the twin pillars of kingship, while farmers producing millet and rice fed capitals through tribute and labor.', ['C04', 'C05'], [R('liu-chen-archaeology-of-china', 'chapters on bronze production in early Chinese states and bronze, c. 1900–800 BCE')], 'Bronze political economy'),
        B('Ancestors structured society: lineages worshipped forebears, kings divined with royal ancestors as intermediaries to Di, and burial furnished the dead for continued existence. Human sacrifice in royal tombs and foundation deposits — victims often war captives — displayed power over life. Commoner life is visible in settlement remains, tools, and diet, thin beside royal spectacle.', ['C03', 'C05'], [R('liu-chen-archaeology-of-china', 'chapters on ancestor worship in early Chinese states and bronze, c. 1900–800 BCE')], 'Ancestors and sacrifice'),
        B('Beyond capitals, regional cultures — Sanxingdui in Sichuan with monumental bronze masks, Wucheng in the south, northern steppe-edge groups — pursued distinct bronze and ritual traditions, trading and fighting with Shang and Zhou. Early China was a field of interacting polities, not a uniform civilization radiating from one center.', ['C09'], [R('liu-chen-archaeology-of-china', 'chapters on regional bronze cultures')], 'Many bronze worlds'),
      ],
      evidence: [
        B('Oracle bones are contemporary royal records — divination charges, sometimes with prognostications and outcomes — recovered in tens of thousands, many looted before scientific excavation and scattered in collections. Their script is ancestral to later Chinese characters, deciphered in part. They record court concerns, not peasant life, and diviners’ formulas shape what could be asked.', ['C02', 'C03'], [R('liu-chen-archaeology-of-china', 'chapters on oracle bones in early Chinese states and bronze, c. 1900–800 BCE')], 'Writing from the court'),
        B('Later texts — Book of Documents, Bamboo Annals, Sima Qian’s Records — preserve traditions about Xia, Shang, and Zhou composed or edited centuries later, mixing memory, moralizing, and invention. Archaeology tests them: king lists partly corroborated by oracle bones, Xia still elusive, Zhou conquest broadly confirmed. Neither dismissal nor literal reading fits.', ['C01', 'C06'], [R('holcombe-history-of-east-asia', 'chapters on texts and archaeology')], 'Tradition tested'),
        B('Foundry remains, mold fragments, slag, and vessel metallurgy reconstruct production organization; tomb contents and sacrifice pits document ritual violence materially. Looting of tombs and oracle bones for collectors has destroyed context on a large scale — provenance loss is itself a central evidence problem for bronze-age China.', ['C04', 'C05'], [R('liu-chen-archaeology-of-china', 'chapters on foundries and looting')], 'Material record and its losses'),
      ],
      interpretations: [
        B('Erlitou-as-Xia is affirmed by many Chinese archaeologists within a dynastic framework and questioned by scholars wary of fitting archaeology to later texts. The debate involves national heritage stakes as well as evidence: palatial scale is agreed, name and dynastic identity are not. Stating both levels separately keeps discussion honest.', ['C01'], { synthesis: 'Weighs Erlitou-as-Xia claims against regional-polity readings in Liu and Chen and the Cambridge History of China; the judgment that bronze organisation is proven, dynastic identity is not, is original here.' }, 'Was Erlitou Xia?'),
        B('Shang state structure is read as centralized kingship, as ritual confederation of lineages, and as layered hegemony over regional lords. Oracle bones show royal campaigning and tribute demands alongside allied and hostile polities (fang) — hegemony with negotiation fits better than uniform administration. Shang kings campaigned, married, and sacrificed with allies they did not administer like later bureaucrats.', ['C09', 'C02'], [R('liu-chen-archaeology-of-china', 'chapters on Shang state in early Chinese states and bronze, c. 1900–800 BCE')], 'How did Shang rule?'),
        B('Mandate of Heaven is read as sincere theology, political propaganda for conquest, and durable constitutional idea limiting kingship. Its long afterlife — invoked by rebels and emperors for three millennia — shows ideas outliving their first use, whatever Zhou founders intended. Later dynasties invoked the Mandate both to legitimise rule and to justify replacing it.', ['C06'], { synthesis: 'Weighs Mandate of Heaven as Zhou propaganda against its later legitimating uses in the Cambridge History of China; the combined account is this unit’s.' }, 'An idea’s long life'),
      ],
      limits: [
        B('P2 spans 3000–500 BCE; this unit takes 1900–800, with Zhou fragmentation after 771 BCE belonging to the next Chinese unit. Korea and Japan followed different trajectories in these centuries, treated next, and steppe interactions run throughout. Steppe interaction, Korean Mumun society, and Jōmon Japan ran on different schedules, so a China-centered period frame must not be mistaken for a regional chronology.', ['C07'], [R('holcombe-history-of-east-asia', 'chapters on chronology in early Chinese states and bronze, c. 1900–800 BCE')], 'Chronology note'),
        B('Commoner experience, spoken languages, and regional polities’ self-descriptions are thin; looting destroyed context. Strong claims concern capitals, bronze, divination; weak claims concern uniform control and dynastic narrative detail. Looted oracle bones and bronze collections lost find contexts that cannot be restored, limiting what even rich capitals can prove about regional control.', ['C09'], [R('liu-chen-archaeology-of-china', 'chapters on evidence limits for early Chinese states and bronze, c. 1900–800 BCE')], 'Honest limits'),
      ],
    },
    cards: [
      { id: 'h03-card-1', front: 'What is Erlitou, and what is debated?', back: 'Palatial bronze center c. 1900–1500 BCE; identification with Xia dynasty of later tradition remains debated.', claimIds: ['C01'], refs: [R('liu-chen-archaeology-of-china', 'chapters on Erlitou in early Chinese states and bronze, c. 1900–800 BCE')] },
      { id: 'h03-card-2', front: 'What do oracle bones record?', back: 'Royal divinations on warfare, harvest, weather, childbirth, health — earliest Chinese writing, addressed to ancestors and Di.', claimIds: ['C02', 'C03'], refs: [R('liu-chen-archaeology-of-china', 'chapters on oracle bones in early Chinese states and bronze, c. 1900–800 BCE')] },
      { id: 'h03-card-3', front: 'Who was Fu Hao?', back: 'Shang royal consort and military leader; undisturbed tomb found 1976 with bronze weapons and vessels.', claimIds: ['C02'], refs: [R('liu-chen-archaeology-of-china', 'chapters on Fu Hao in early Chinese states and bronze, c. 1900–800 BCE')] },
      { id: 'h03-card-4', front: 'Why did kings control bronze production?', back: 'Ritual vessels displayed lineage rank and weapons equipped chariots — bronze served ancestor ritual and war, pillars of kingship.', claimIds: ['C04', 'C05'], refs: [R('liu-chen-archaeology-of-china', 'chapters on bronze in early Chinese states and bronze, c. 1900–800 BCE')] },
      { id: 'h03-card-5', front: 'What is the Mandate of Heaven?', back: 'Zhou doctrine: Heaven grants rule to the virtuous, withdraws from corrupt rulers — legitimating conquest and conditioning kingship.', claimIds: ['C06'], refs: [R('holcombe-history-of-east-asia', 'chapters on Mandate in early Chinese states and bronze, c. 1900–800 BCE')] },
      { id: 'h03-card-6', front: 'How did Zhou govern conquered territory?', back: 'Enfeoffing kin and allies as regional lords layered over local powers, with bronze-inscription administration.', claimIds: ['C07', 'C08'], refs: [R('liu-chen-archaeology-of-china', 'chapters on enfeoffment in early Chinese states and bronze, c. 1900–800 BCE')] },
      { id: 'h03-card-7', front: 'What does Sanxingdui show?', back: 'Sichuan regional bronze culture with monumental masks — early China was interacting polities, not one uniform center.', claimIds: ['C09'], refs: [R('liu-chen-archaeology-of-china', 'chapters on Sanxingdui in early Chinese states and bronze, c. 1900–800 BCE')] },
      { id: 'h03-card-8', front: 'How should later dynastic histories be used?', back: 'As tradition mixing memory and moralizing, tested against archaeology — king lists partly corroborated, Xia elusive.', claimIds: ['C01'], refs: [R('holcombe-history-of-east-asia', 'chapters on texts in early Chinese states and bronze, c. 1900–800 BCE')] },
    ],
    quiz: [
      { id: 'h03-q1', question: 'Oracle-bone inscriptions are evidence for…', options: ['royal divination and earliest Chinese writing', 'peasant tax receipts recording grain delivered to royal granaries', 'Buddhist sutras translated from Sanskrit', 'coinage regulation fixing the weight of bronze currency'], correct: 0, explanation: 'Anyang bones record court divination to ancestors.', claimIds: ['C02', 'C03'], refs: [R('liu-chen-archaeology-of-china', 'chapters on oracle bones in early Chinese states and bronze, c. 1900–800 BCE')] },
      { id: 'h03-q2', question: 'Erlitou’s identification with Xia is…', options: ['proven by inscriptions at Erlitou naming Xia kings', 'debated; palatial scale agreed, name not', 'rejected by all archaeologists', 'based on oracle bones excavated at Anyang'], correct: 1, explanation: 'State-level center, dynastic identity unresolved.', claimIds: ['C01'], refs: [R('liu-chen-archaeology-of-china', 'chapters on Xia debate in early Chinese states and bronze, c. 1900–800 BCE')] },
      { id: 'h03-q3', question: 'Bronze ritual vessels primarily displayed…', options: ['merchant wealth accumulated through maritime trade', 'foreign tribute only, displayed to impress visiting envoys at court', 'lineage status in ancestor worship', 'coin values, since vessels circulated as currency'], correct: 2, explanation: 'Vessels served ancestor offerings and rank display.', claimIds: ['C04'], refs: [R('liu-chen-archaeology-of-china', 'chapters on vessels in early Chinese states and bronze, c. 1900–800 BCE')] },
      { id: 'h03-q4', question: 'The Mandate of Heaven held that…', options: ['kings ruled by birth alone forever', 'priests elected kings after consulting oracle bones and ancestors', 'ancestors forbade conquest and required Zhou kings to rule peacefully', 'Heaven grants and withdraws rule based on virtue'], correct: 3, explanation: 'Conditional legitimacy justified Zhou conquest.', claimIds: ['C06'], refs: [R('holcombe-history-of-east-asia', 'chapters on Mandate in early Chinese states and bronze, c. 1900–800 BCE')] },
      { id: 'h03-q5', question: 'Zhou enfeoffment meant…', options: ['installing kin and allies as lords over local powers', 'direct bureaucratic provinces governed by appointed officials', 'abolishing regional lords and taxing every village', 'temple land grants only, with no military or political authority attached'], correct: 0, explanation: 'Layered lordship governed the conquered north.', claimIds: ['C07'], refs: [R('liu-chen-archaeology-of-china', 'chapters on enfeoffment in early Chinese states and bronze, c. 1900–800 BCE')] },
      { id: 'h03-q6', question: 'Sanxingdui demonstrates…', options: ['Shang uniform control extending from Anyang into the Sichuan basin', 'distinct regional bronze cultures interacting with Shang and Zhou', 'absence of bronze in Sichuan', 'Japanese colonization of Sichuan'], correct: 1, explanation: 'Monumental masks mark a separate bronze world.', claimIds: ['C09'], refs: [R('liu-chen-archaeology-of-china', 'chapters on Sanxingdui in early Chinese states and bronze, c. 1900–800 BCE')] },
    ],
    prompts: [
      {
        id: 'h03-p1',
        promptKind: 'archaeological-evidence',
        title: 'Archaeological-evidence exercise: was Erlitou the Xia capital?',
        scenario:
          'Evaluate the Erlitou–Xia identification: palatial remains, bronze workshops, chronology, and later textual tradition. What would count as proof, and how should heritage stakes affect scholarly standards?',
        clarifying: ['What evidence links a site to a named dynasty?', 'How do later texts’ dates affect their testimony?'],
        outline: ['Summarize Erlitou evidence', 'Summarize Xia textual tradition', 'Assess fit and gaps', 'Address heritage stakes', 'State defensible conclusion'],
        claimIds: ['C01', 'C04'],
        refs: [R('liu-chen-archaeology-of-china', 'chapters on Xia debate in early Chinese states and bronze, c. 1900–800 BCE')],
        rubricSourceIds: ['liu-chen-archaeology-of-china', 'holcombe-history-of-east-asia'],
        criteria: {
          steelman: 'Presents Erlitou-as-Xia at full strength — full credit states the Erlitou-as-Xia identification in terms its proponents would recognise, with its best evidence named',
          concession: 'Concedes palatial and state-level organization, specifically texts edited centuries later and no contemporary inscription naming Xia, and lets that concession narrow the conclusion rather than decorating it',
          answer: 'Tests identification against evidence standards — full credit requires stating what contemporary inscriptional evidence would prove the Xia identification',
          sources: 'Distinguishes contemporary material from later texts, tying each load-bearing claim to palatial remains, bronze workshops, chronology, and later king lists and stating who produced each source and why',
          limits: 'Notes looting and missing inscriptions — texts edited centuries later and no contemporary inscription naming Xia — rather than offering generic caution about incomplete evidence',
          noOverclaim: 'Avoids naming certainty archaeology cannot give; figures stay as ranges with period and category stated, and inference is marked where texts edited centuries later and no contemporary inscription naming Xia is concerned',
          tone: 'Handles heritage-sensitive debate even-handedly, treating Erlitou builders, bronze casters, and later tradition-bearers as historical actors with reasons, without caricature, euphemism, or present-day slogans',
          nextStep: 'Names discoveries that would decide — contemporary writing from a secure Erlitou context naming Xia or its rulers — with the result that would change the answer stated in advance',
        },
        modelAnswer: {
          steelman: 'Erlitou’s date, location, palatial scale, and bronze centrality fit later Xia tradition better than any rival site; dynastic framework organizes real sequence.',
          answer: 'No inscription names Xia or its kings; texts were edited centuries later with moralizing aims. Identification is plausible hypothesis, not demonstration. Heritage stakes raise standards: desire for founding dynasty must not lower proof threshold. Proof would require contemporary writing naming Xia or its rulers in a secure Erlitou context, or an unbroken, independently dated link between the site and the later king list. Until then, the honest formulation separates two findings: Erlitou was a state-level palatial center, and its dynastic name remains a hypothesis.',
          limits: 'Looting and incomplete excavation leave gaps; absence of inscriptions may reflect preservation. Heritage desire for a founding dynasty is a reason to raise the proof threshold, not lower it.',
          tone: 'Erlitou needs no dynastic name to matter. Inscribed material naming rulers would transform the debate. Plausible hypothesis is distinguished from demonstration without mocking the tradition.',
        },
      },
      {
        id: 'h03-p2',
        title: 'Sources under unequal power: oracle bones and the royal court',
        promptKind: 'unequal-power',
        scenario:
          'Oracle bones preserve kings’ questions to ancestors while commoners, captives sacrificed in tombs, and regional polities leave no texts. Analyze what this archive reveals and conceals about Shang society.',
        clarifying: ['Who divined, inscribed, and archived the bones?', 'Whose labor and deaths made court ritual possible?'],
        outline: ['Describe archive production', 'Extract court concerns and organization', 'Identify silences: commoners, captives, regions', 'Corroborate with settlement and tomb archaeology', 'State balanced conclusions'],
        claimIds: ['C02', 'C03', 'C05', 'C09'],
        refs: [R('liu-chen-archaeology-of-china', 'chapters on oracle bones in early Chinese states and bronze, c. 1900–800 BCE')],
        rubricSourceIds: ['cambridge-history-of-china', 'liu-chen-archaeology-of-china'],
        criteria: {
          steelman: 'States oracle bones’ unique contemporary value — full credit states oracle bones as a complete record of Shang society in terms its proponents would recognise, with its best evidence named',
          concession: 'Concedes they corroborate king lists and court practice, specifically royal authorship concealing farmers, casters, and captives, and lets that concession narrow the conclusion rather than decorating it',
          answer: 'Analyzes revelation and concealment with material corroboration — full credit requires using tombs, foundries, or settlements to check what oracle bones conceal',
          sources: 'Reads inscriptions against tombs and settlements, tying each load-bearing claim to divination records, tombs, foundry debris, settlements, and sacrificial pits and stating who produced each source and why',
          limits: 'Notes looting and scattering of bone collections — royal authorship concealing farmers, casters, and captives — rather than offering generic caution about incomplete evidence',
          noOverclaim: 'Avoids treating court record as society-wide; figures stay as ranges with period and category stated, and inference is marked where royal authorship concealing farmers, casters, and captives is concerned',
          tone: 'Handles sacrifice evidence with gravity, treating Shang kings, diviners, casters, farmers, and captives as historical actors with reasons, without caricature, euphemism, or present-day slogans',
          nextStep: 'Proposes settlement research balancing court archive — reading bones beside foundry, settlement, and burial evidence — with the result that would change the answer stated in advance',
        },
        modelAnswer: {
          steelman: 'Contemporary royal records are rare anywhere in the bronze age; oracle bones document warfare, ritual, agriculture, and language directly. Oracle bones are contemporary royal records of a rarity bronze-age historians elsewhere would envy.',
          answer: 'They reveal ancestor-centered kingship and campaign and tribute relations; they conceal farmers feeding capitals, foundry labor, captives sacrificed, and regional polities’ views. Tombs and settlements corroborate violence and production the texts normalize. Material evidence changes the social picture: foundry debris, settlement remains, and sacrificial pits show the labor and violence that made royal divination possible. Reading bones beside tombs and villages therefore prevents the court archive from standing in for Shang society as a whole.',
          limits: 'Looted bones lost context; commoner settlements excavated less than royal zones. The concrete limit is royal authorship concealing farmers, casters, and captives, so claims depending on it stay provisional and ranged.',
          tone: 'Hear the court, remember the silenced — both are Shang history. Village excavation programs would rebalance the archive. Violence and labour are restored to a record that normalises both.',
        },
      },
    ],
    map: {
      title: 'Bronze-age states and regional cultures',
      dateLabel: 'c. 1900–800 BCE (schematic)',
      caveat:
        'Capitals and cultures shown; hegemonic reach fluctuated and regional polities retained autonomy.',
      places: [
        { name: 'Erlitou', note: 'Palatial bronze center in the Yi-Luo valley; identification with Xia is debated', certainty: 'contested' },
        { name: 'Anyang (Yin)', note: 'Late Shang capital, oracle bones, royal tombs', certainty: 'attested' },
        { name: 'Zhouyuan / Feng-Hao', note: 'Zhou heartland capitals', certainty: 'attested' },
        { name: 'Sanxingdui', note: 'Sichuan bronze culture, monumental masks', certainty: 'attested' },
        { name: 'Wucheng', note: 'Southern regional bronze center', certainty: 'approximate' },
        { name: 'Northern frontier groups', note: 'Steppe-edge interaction zone', certainty: 'approximate' },
      ],
      routes: [{ from: 'Anyang', to: 'Regional polities', note: 'Campaign, tribute, and alliance networks' }],
      refs: [R('liu-chen-archaeology-of-china', 'chapters on bronze-age geography in early Chinese states and bronze, c. 1900–800 BCE')],
    },
    timeline: [
      { dateLabel: 'c. 1900–1500 BCE', label: 'Erlitou center', note: 'Palatial foundations, bronze workshops' },
      { dateLabel: 'c. 1600 BCE', label: 'Shang dynasty begins', note: 'Traditional date; capitals shift' },
      { dateLabel: 'c. 1300 BCE', label: 'Anyang capital', note: 'Oracle bones, royal tombs, foundries' },
      { dateLabel: 'c. 1046 BCE', label: 'Zhou conquest', note: 'Mandate of Heaven proclaimed' },
      { dateLabel: '771 BCE', label: 'Western Zhou falls', note: 'Fragmentation into competing states follows' },
    ],
    reading: [
      ['liu-chen-archaeology-of-china', 'Erlitou, bronze production, regional cultures'],
      ['cambridge-history-of-china', 'Shang and Zhou state, oracle bones, enfeoffment'],
      ['holcombe-history-of-east-asia', 'Mandate of Heaven and text-archaeology relations'],
      ['openstax-world-history-volume-1', 'Open textbook orientation (cite and link only)'],
    ],
  }),
  makeUnit({
    id: 'h04',
    sectionId: 'east-asia',
    title: 'Jōmon, Mumun and regional interaction',
    question:
      'How did Japanese Jōmon and Korean Mumun settlement, agriculture, and social differentiation develop, and how did they connect with neighboring societies?',
    summary:
      'Late Jōmon complexity and decline, Yayoi farming migration to Japan, Mumun dolmen society and bronze in Korea, Gojoseon traditions, and peninsular-archipelago interaction, c. 1500 BCE–300 CE.',
    entry: {
      invitation:
        'While Shang kings cast bronzes, Jōmon villagers in Japan built great stone circles and lacquered pottery; centuries later, rice farmers crossed from Korea, transforming the archipelago within generations.',
      whyItMatters:
        'Japan and Korea’s transitions to farming and ranking came through migration, adoption, and local invention in different proportions — a test case for how agriculture spreads and how identities form.',
      shortAnswer:
        'Late Jōmon communities (to c. 1000 BCE) built large settlements, stone circles, and elaborate pottery on foraging with some plant cultivation, then contracted as climate cooled and resources shifted. From about 1000–800 BCE in northern Kyushu, Yayoi culture introduced wet-rice agriculture, bronze and later iron, and new pottery and burial forms, spreading eastward across Honshu over centuries through migration from the Korean peninsula mixing with Jōmon descendants. Yayoi society developed ranked chiefdoms, moated settlements, and warfare, documented partly by Chinese texts describing Wa polities. In Korea, Mumun farming society produced dolmen elites and bronze daggers. By the late first millennium BCE, Wiman Joseon and then Han commanderies held the northwest, and Samhan confederacies the south. Trade, migration, and conflict linked the peninsula to Chinese states and to Japan. Interaction — crops, metals, people, styles — bound peninsula and archipelago long before recorded diplomacy.',
      canSay: [
        'Late Jōmon complexity rested on foraging with cultivation; Yayoi wet-rice farming spread from Kyushu via Korean-peninsula migration and mixing.',
        'Mumun Korea developed dolmen elites and bronze; Samhan and Han commanderies linked peninsula to China and Japan.',
        'Ranking and warfare grew with Yayoi chiefdoms and Korean bronze-age society.',
      ],
      shouldNotClaim: [
        'That Yayoi replaced Jōmon people wholesale or that modern Japanese and Korean identities existed then.',
        'That Gojoseon founding legends are straightforward history.',
      ],
      sixtySeconds:
        'Late Jōmon foragers built stone circles and large settlements before cooling and contraction. Yayoi rice farmers from the Korean peninsula then spread across Japan, mixing with Jōmon descendants and forming ranked chiefdoms. Korea’s Mumun dolmen society and Samhan confederacies tied peninsula, archipelago, and China together. Chinese records name neighbours such as Wa and Samhan through imperial categories.',
      whereThisLands:
        'Chinese unification under Qin and Han, next unit, reshapes the whole region’s politics.',
    },
    hours: 5,
    accelerated: false,
    period: { primary: 'P2', secondary: 'P3', dateRange: 'c. 1500 BCE–300 CE' },
    prerequisites: ['h01'],
    claims: [
      { id: 'C01', claim: 'Late Jōmon built large settlements and stone circles on foraging with cultivation.' },
      { id: 'C02', claim: 'Yayoi wet-rice farming spread from Kyushu via peninsula migration and mixing.' },
      { id: 'C03', claim: 'Yayoi chiefdoms show ranking, moated settlements, warfare.' },
      { id: 'C04', claim: 'Mumun dolmen elites and bronze daggers mark Korean ranking.' },
      { id: 'C05', claim: 'Han commanderies and Samhan linked Korea to China and Japan.' },
      { id: 'C06', claim: 'Chinese texts describe Wa polities from outside perspective.' },
      { id: 'C07', claim: 'Migration, adoption, local invention combined in farming spread.' },
      { id: 'C08', claim: 'Gojoseon traditions mix legend with later state memory.' },
      { id: 'C09', claim: 'Climate and resource shifts contributed to Late Jōmon contraction.' },
    ],
    sections: {
      narrative: [
        B('Middle and Late Jōmon (c. 3500–1000 BCE) saw large settlements in eastern Honshu, monumental stone circles such as Oyu, lacquer, elaborate pottery, and long-distance exchange, supported by chestnut, nuts, fish, and game with some cultivation. Cooling climate, resource pressure, and social change contracted settlement in Final Jōmon, especially in the east, before farming arrived from the west.', ['C01', 'C09'], [R('brown-cambridge-history-of-japan-vol-1', 'chapters on Late Jomon in Jōmon, Mumun and interaction, c. 1500 BCE–300 CE')], 'Jōmon complexity and contraction'),
        B('Yayoi culture began in northern Kyushu around 1000–800 BCE with wet-rice paddies, new pottery, bronze bells (dōtaku) and weapons, iron tools, and jar burials, spreading east and north over centuries. Ancient DNA and archaeology indicate substantial migration from the Korean peninsula mixing with Jōmon descendants, proportions varying by region. Moated settlements, chiefly burials with bronze mirrors and weapons, and evidence of violence mark ranked chiefdoms.', ['C02', 'C03', 'C07'], [R('brown-cambridge-history-of-japan-vol-1', 'chapters on Yayoi transition in Jōmon, Mumun and interaction, c. 1500 BCE–300 CE')], 'Yayoi farming spreads'),
        B('In Korea, Mumun society (c. 1500–300 BCE) built dolmens, cast bronze daggers and mirrors, and farmed rice and millet. Traditions of Gojoseon and its founder Dangun, recorded much later, claim ancient statehood; historically, Wiman Joseon in the northwest fell to Han China in 108 BCE, which established commanderies including Lelang near modern Pyongyang. Southern Samhan confederacies — Mahan, Jinhan, Byeonhan — traded iron and goods with China and Japan.', ['C04', 'C05', 'C08'], [R('park-korea-a-history', 'chapters on Mumun to Samhan')], 'Korea: dolmens to confederacies'),
      ],
      society: [
        B('Yayoi villages organized paddy labor, irrigation, storage in raised granaries, and communal ritual with bronze bells. Ranking appears in burial goods, settlement hierarchy, and later Chinese descriptions of Wa chiefs and a queen, Himiko, in the 3rd century CE. Warfare between chiefdoms, evidenced by moats, weapons, and skeletal trauma, accompanied competition for land trade.', ['C02', 'C03', 'C06'], [R('new-cambridge-history-of-japan', 'chapters on Yayoi society in Jōmon, Mumun and interaction, c. 1500 BCE–300 CE')], 'Paddy labor and chiefdoms'),
        B('Mumun and Samhan society ranked through dolmen and bronze burials, iron production in Byeonhan, and chiefly confederacies negotiating with Han commanderies. Households farmed, stored, and crafted; elites controlled bronze, iron, and external trade. Korean-language scholarship on this period is extensive; this unit relies on Park’s synthesis and names in-language review as a gap.', ['C04', 'C05'], [R('park-korea-a-history', 'chapters on Samhan society in Jōmon, Mumun and interaction, c. 1500 BCE–300 CE')], 'Korean ranking and iron'),
        B('Interaction crossed the straits constantly: rice, bronze, iron, pottery styles, and people moved between peninsula and archipelago; Chinese mirrors, coins, and texts entered both. Identities were local and fluid — Wa, Han, Samhan labels come from Chinese observers or later tradition, not self-evident nations. Names such as Wa and Samhan come through Chinese texts and later histories, not from the peoples’ own records.', ['C05', 'C06', 'C07'], [R('holcombe-history-of-east-asia', 'chapters on peninsula-archipelago interaction in Jōmon, Mumun and interaction, c. 1500 BCE–300 CE')], 'Straits as connectors'),
      ],
      evidence: [
        B('Archaeology dominates: paddy fields preserved under later deposits, settlement plans, burials, bronze and iron artifacts, archaeobotany, and ancient DNA. Yayoi start dates were revised earlier by radiocarbon on rice and pottery residues, compressing transition chronology and sparking debate — method changes move historical narratives. Radiocarbon dates pushed Yayoi beginnings earlier, and textbooks built on typology had to be rewritten.', ['C02', 'C07'], [R('brown-cambridge-history-of-japan-vol-1', 'chapters on Yayoi dating in Jōmon, Mumun and interaction, c. 1500 BCE–300 CE')], 'Dating the transition'),
        B('Chinese texts — Wei Zhi account of Wa, Han histories on Joseon and Samhan — describe neighbors through imperial categories, tribute expectations, and hearsay. Himiko’s embassy to Wei in 238 CE is documented from the Chinese side. Reading these as outside observation, not ethnography, is essential.', ['C06', 'C05'], [R('holcombe-history-of-east-asia', 'chapters on Chinese accounts in Jōmon, Mumun and interaction, c. 1500 BCE–300 CE')], 'Outside observers'),
        B('Korean foundation traditions (Dangun, Gojoseon) and Japanese imperial genealogies were recorded in the 8th century CE and later, projecting state origins backward. They evidence later identity-making more than bronze-age events, though they may preserve fragments of memory archaeology can test only loosely. A flood or migration story may preserve real disruption without preserving its date, place, or actors.', ['C08'], [R('park-korea-a-history', 'chapters on foundation traditions in Jōmon, Mumun and interaction, c. 1500 BCE–300 CE')], 'Legends as later evidence'),
      ],
      interpretations: [
        B('Yayoi transition is read as migration-replacement, indigenous adoption, and mixed migration-assimilation; DNA and archaeology now favor substantial migration with regional mixing, Jōmon ancestry persisting more in peripheries. Proportions and mechanisms — family migration, elite dominance, gradual infiltration — remain debated. Each model predicts different burial, language, and ancestry patterns, which is why the debate is testable in principle.', ['C02', 'C07'], { synthesis: 'Weighs migration, elite-dominance, and adoption models of Yayoi transition across Brown, Park, and Holcombe; the combined position is stated here, not in a single cited work.' }, 'Migration or adoption?'),
        B('Gojoseon antiquity is claimed in Korean national tradition and questioned by historians requiring contemporary evidence; Wiman Joseon and Han commanderies are documented, earlier statehood is not. Heritage stakes parallel the Xia debate in China, with the same standard: plausibility is not proof. Dangun and Xia raise the same problem: a coherent founding story is not yet evidence it happened as told.', ['C08'], [R('park-korea-a-history', 'chapters on Gojoseon debate in Jōmon, Mumun and interaction, c. 1500 BCE–300 CE')], 'How old is Joseon?'),
        B('Late Jōmon contraction is attributed to cooling climate, resource depletion, social stress, and combinations; settlement shifts and dietary change support environmental pressure without single-cause collapse. Forager complexity proved vulnerable to climate in ways farming societies also would. Settlement abandonment in the north and dietary shifts toward more diverse foods support environmental pressure, while social responses varied by region.', ['C09', 'C01'], { synthesis: 'Weighs climate, resource, and Yayoi-pressure explanations of Jōmon contraction in Brown and Holcombe; the combined weighting is original here.' }, 'Why did Jōmon contract?'),
      ],
      limits: [
        B('The unit spans P2 into P3; Yayoi and Samhan run to 300 CE on local schedules. Korea reference coverage is thin in English — Park (2022) anchors this unit, Eckert et al. (1990) is dated, and Korean-language scholarship review is a named gap for the section.', ['C04', 'C05'], [R('park-korea-a-history', 'chapters on coverage note in Jōmon, Mumun and interaction, c. 1500 BCE–300 CE')], 'Chronology and coverage'),
        B('Languages, ethnic identities, and political allegiances of Jōmon, Yayoi, Mumun, and Samhan peoples are inferred, not recorded by them. Strong claims concern farming, ranking material, interaction; weak claims concern named identities. Farming spread, ranking material, and straits interaction are strong findings; named ethnic identities for Jōmon, Yayoi, Mumun, or Samhan peoples are not.', ['C07', 'C08'], [R('holcombe-history-of-east-asia', 'chapters on evidence limits for Jōmon, Mumun and interaction, c. 1500 BCE–300 CE')], 'Honest limits'),
      ],
    },
    cards: [
      { id: 'h04-card-1', front: 'What marks Late Jōmon complexity?', back: 'Large settlements, stone circles such as Oyu, lacquer, elaborate pottery on foraging with some cultivation.', claimIds: ['C01'], refs: [R('brown-cambridge-history-of-japan-vol-1', 'chapters on Late Jomon in Jōmon, Mumun and interaction, c. 1500 BCE–300 CE')] },
      { id: 'h04-card-2', front: 'How did Yayoi farming spread?', back: 'Wet-rice agriculture from northern Kyushu eastward, via Korean-peninsula migration mixing with Jōmon descendants.', claimIds: ['C02', 'C07'], refs: [R('brown-cambridge-history-of-japan-vol-1', 'chapters on Yayoi in Jōmon, Mumun and interaction, c. 1500 BCE–300 CE')] },
      { id: 'h04-card-3', front: 'What shows Yayoi ranking and warfare?', back: 'Moated settlements, chiefly burials with bronze mirrors and weapons, skeletal trauma, Chinese accounts of Wa chiefs.', claimIds: ['C03'], refs: [R('new-cambridge-history-of-japan', 'chapters on Yayoi chiefdoms in Jōmon, Mumun and interaction, c. 1500 BCE–300 CE')] },
      { id: 'h04-card-4', front: 'What are Mumun dolmens and bronze daggers evidence of?', back: 'Elite burials and ranking in Korean farming society, c. 1500–300 BCE.', claimIds: ['C04'], refs: [R('park-korea-a-history', 'chapters on dolmens in Jōmon, Mumun and interaction, c. 1500 BCE–300 CE')] },
      { id: 'h04-card-5', front: 'What were Han commanderies and Samhan?', back: 'Han commanderies (from 108 BCE, incl. Lelang) in northwest Korea; Samhan confederacies in south trading iron and goods.', claimIds: ['C05'], refs: [R('park-korea-a-history', 'chapters on commanderies Samhan in Jōmon, Mumun and interaction, c. 1500 BCE–300 CE')] },
      { id: 'h04-card-6', front: 'Who was Himiko, and how is she known?', back: 'Wa queen described in Chinese Wei Zhi; embassy to Wei in 238 CE documented from Chinese side.', claimIds: ['C06'], refs: [R('holcombe-history-of-east-asia', 'chapters on Himiko in Jōmon, Mumun and interaction, c. 1500 BCE–300 CE')] },
      { id: 'h04-card-7', front: 'How should Dangun and Gojoseon traditions be read?', back: 'Recorded much later; evidence of identity-making, with Wiman Joseon documented and earlier statehood unproven.', claimIds: ['C08'], refs: [R('park-korea-a-history', 'chapters on Gojoseon in Jōmon, Mumun and interaction, c. 1500 BCE–300 CE')] },
      { id: 'h04-card-8', front: 'Why did Late Jōmon contract?', back: 'Cooling climate, resource pressure, social stress combined; settlement and diet shifts support environmental pressure.', claimIds: ['C09'], refs: [R('brown-cambridge-history-of-japan-vol-1', 'chapters on contraction in Jōmon, Mumun and interaction, c. 1500 BCE–300 CE')] },
    ],
    quiz: [
      { id: 'h04-q1', question: 'Yayoi culture introduced to Japan…', options: ['writing and Buddhism transmitted from the peninsula', 'horse cavalry empire modeled on steppe confederacies of Mongolia', 'wet-rice agriculture, bronze, later iron', 'coinage and paper money introduced from China'], correct: 2, explanation: 'Paddy farming and metals spread from Kyushu.', claimIds: ['C02'], refs: [R('brown-cambridge-history-of-japan-vol-1', 'chapters on Yayoi in Jōmon, Mumun and interaction, c. 1500 BCE–300 CE')] },
      { id: 'h04-q2', question: 'Current evidence on Yayoi transition favors…', options: ['no migration at all, with farming adopted purely', 'total replacement, leaving no Jōmon ancestry', 'migration from China directly only, bypassing the Korean peninsula entirely', 'substantial migration mixing with Jōmon descendants'], correct: 3, explanation: 'DNA and archaeology show migration with regional mixing.', claimIds: ['C07', 'C02'], refs: [R('new-cambridge-history-of-japan', 'chapters on migration in Jōmon, Mumun and interaction, c. 1500 BCE–300 CE')] },
      { id: 'h04-q3', question: 'Mumun dolmens indicate…', options: ['elite burials in farming society', 'Buddhist temples built by Mumun kings for royal ancestor worship', 'rice terraces constructed', 'Roman forts guarding trade routes between Korea and Han China'], correct: 0, explanation: 'Dolmen concentrations mark Korean ranking.', claimIds: ['C04'], refs: [R('park-korea-a-history', 'chapters on dolmens in Jōmon, Mumun and interaction, c. 1500 BCE–300 CE')] },
      { id: 'h04-q4', question: 'Lelang was…', options: ['a Jōmon stone circle marking seasonal gatherings', 'a Han commandery in northwest Korea', 'a Samhan port in Japan trading iron and rice', 'a Yayoi capital in northern Kyushu surrounded'], correct: 1, explanation: 'Han established commanderies after 108 BCE.', claimIds: ['C05'], refs: [R('park-korea-a-history', 'chapters on Lelang in Jōmon, Mumun and interaction, c. 1500 BCE–300 CE')] },
      { id: 'h04-q5', question: 'Chinese accounts of Wa should be read as…', options: ['Korean records preserved by Samhan chiefs describing their Japanese allies', 'modern ethnography based on interviews', 'outside imperial observation with tribute categories', 'Wa self-descriptions written for presentation at the Wei court'], correct: 2, explanation: 'Wei Zhi describes neighbors through Chinese lenses.', claimIds: ['C06'], refs: [R('holcombe-history-of-east-asia', 'chapters on Wa accounts in Jōmon, Mumun and interaction, c. 1500 BCE–300 CE')] },
      { id: 'h04-q6', question: 'Late Jōmon stone circles show…', options: ['Buddhist monasteries endowed with rice land', 'rice irrigation systems feeding large permanent farming settlements', 'a bronze-age empire taxing villages', 'ritual complexity in foraging society'], correct: 3, explanation: 'Monumental ritual without farming dependence.', claimIds: ['C01'], refs: [R('brown-cambridge-history-of-japan-vol-1', 'chapters on stone circles in Jōmon, Mumun and interaction, c. 1500 BCE–300 CE')] },
    ],
    prompts: [
      {
        id: 'h04-p1',
        title: 'Conflicting interpretations: migration or adoption in the Yayoi transition?',
        promptKind: 'conflicting-interpretations',
        scenario:
          'Evaluate migration-replacement, indigenous adoption, and mixed models of Yayoi transition against archaeology, radiocarbon dating, and ancient DNA. What proportions and mechanisms best fit regional variation?',
        clarifying: ['What does each model predict about ancestry and material culture?', 'How did revised Yayoi dates change the debate?'],
        outline: ['State three models fairly', 'Test material culture evidence', 'Test DNA and ancestry evidence', 'Assess regional variation', 'Reach weighted judgment'],
        claimIds: ['C02', 'C07'],
        refs: [R('new-cambridge-history-of-japan', 'chapters on Yayoi debate in Jōmon, Mumun and interaction, c. 1500 BCE–300 CE')],
        rubricSourceIds: ['brown-cambridge-history-of-japan-vol-1', 'new-cambridge-history-of-japan'],
        criteria: {
          steelman: 'Presents adoption model at full strength — full credit states continuity and adoption readings of the Yayoi transition in terms its proponents would recognise, with its best evidence named',
          concession: 'Concedes Jōmon ancestry and culture persisted regionally, specifically regional variation that a single ancestry percentage would hide, and lets that concession narrow the conclusion rather than decorating it',
          answer: 'Tests models against archaeology and DNA — full credit requires giving regional proportions or mechanisms instead of one Japan-wide replacement claim',
          sources: 'Distinguishes ancestry, culture, language evidence, tying each load-bearing claim to Kyushu paddy and bronze, revised dates, Yayoi genomes, and Jōmon persistence and stating who produced each source and why',
          limits: 'Notes sample and dating uncertainties — regional variation that a single ancestry percentage would hide — rather than offering generic caution about incomplete evidence',
          noOverclaim: 'Avoids modern ethnic identity projection; figures stay as ranges with period and category stated, and inference is marked where regional variation that a single ancestry percentage would hide is concerned',
          tone: 'Handles origins debate even-handedly, treating Jōmon descendants and peninsular migrants as historical actors with reasons, without caricature, euphemism, or present-day slogans',
          nextStep: 'Names regional samples that would refine proportions — regional comparison of ancestry, burial, and settlement from Kyushu eastward — with the result that would change the answer stated in advance',
        },
        modelAnswer: {
          steelman: 'Continuity in pottery, settlement, and Jōmon ancestry, especially in peripheries, supports adoption and assimilation readings. Pottery and settlement continuity, especially in peripheries, is genuine evidence for assimilation.',
          answer: 'Abrupt paddy and bronze and burial package in Kyushu, revised early dates, and substantial continental ancestry in Yayoi genomes support major migration; regional mixing explains persistence. Mixed model with varying proportions fits best. Regional variation is the discriminating evidence: northern Kyushu shows the sharpest break, while eastern and peripheral regions preserve more Jōmon ancestry and practice. A single percentage for Japan would hide that gradient, so proportions must be stated by region and period.',
          limits: 'DNA samples are sparse and regionally uneven; mechanisms of migration remain inferred. The concrete limit is regional variation that a single ancestry percentage would hide, so claims depending on it stay provisional and ranged.',
          tone: 'Origins were mixed — a finding, not a compromise. More Yayoi-period genomes across regions would refine proportions. Migration and mixture are quantified regionally rather than turned into a national origin slogan.',
        },
      },
      {
        id: 'h04-p2',
        title: 'Cross-region comparison: farming spreads to Korea and Japan and Southeast Asia',
        promptKind: 'cross-region',
        scenario:
          'Compare rice farming spread into Korea and Japan with its spread into Southeast Asia. How did migration, adoption, ecology, and existing forager complexity shape different outcomes?',
        clarifying: ['What moved — people, crops, techniques, languages?', 'How did prior forager sedentism affect adoption?'],
        outline: ['Sketch Korea and Japan transition', 'Sketch Southeast Asia transition', 'Compare migration and adoption balance', 'Compare ecology and ranking outcomes', 'Draw general lessons'],
        claimIds: ['C02', 'C05', 'C07'],
        refs: [R('wiesner-hanks-cambridge-world-history', 'chapters on farming spreads compared')],
        rubricSourceIds: ['park-korea-a-history', 'wiesner-hanks-cambridge-world-history'],
        criteria: {
          steelman: 'States single diffusion model fairly — full credit states a single rice-diffusion package for Korea, Japan, and Southeast Asia in terms its proponents would recognise, with its best evidence named',
          concession: 'Concedes rice originated in Yangtze and spread outward, specifically language evidence that cannot be dated as directly as crops or genomes, and lets that concession narrow the conclusion rather than decorating it',
          answer: 'Compares migration and adoption and ecology and ranking symmetrically — full credit requires weighing migration, adoption, and ecology separately for each region',
          sources: 'Uses regional archaeology both sides, tying each load-bearing claim to temperate paddy, tropical systems, prior forager sedentism, and language spreads and stating who produced each source and why',
          limits: 'Notes dating and DNA sample limits — language evidence that cannot be dated as directly as crops or genomes — rather than offering generic caution about incomplete evidence',
          noOverclaim: 'Avoids equating crop spread with ethnic replacement; figures stay as ranges with period and category stated, and inference is marked where language evidence that cannot be dated as directly as crops or genomes is concerned',
          tone: 'Compares without hierarchy, treating rice adopters, migrants, and complex foragers as historical actors with reasons, without caricature, euphemism, or present-day slogans',
          nextStep: 'Names implications for state formation comparison — comparing adoption pace against prior sedentism in each subregion — with the result that would change the answer stated in advance',
        },
        modelAnswer: {
          steelman: 'Yangtze rice, associated pottery, and language spreads suggest a diffusion package moving south and northeast. Rice, pottery, and language spreads do pattern together often enough that diffusion must be part of the account.',
          answer: 'Korea and Japan show stronger migration signals and chiefdom ranking; Southeast Asian transitions show varied adoption by complex foragers and Austroasiatic and Austronesian movements. Ecology — temperate paddy versus tropical systems — and prior sedentism shaped pace and social effects. Prior forager complexity matters because dense, semi-sedentary communities could adopt rice selectively, resist it, or be displaced depending on land labor demands. Migration, adoption, and ecology therefore have to be weighed separately in Korea, Japan, and each Southeast Asian case.',
          limits: 'Chronologies revised by radiocarbon and DNA remain fluid in both regions. The concrete limit is language evidence that cannot be dated as directly as crops or genomes, so claims depending on it stay provisional and ranged.',
          tone: 'Same crop, different societies, different histories. State formation later taxed these farming worlds differently. Prior forager complexity is treated as agency, not as emptiness awaiting farming.',
        },
      },
    ],
    map: {
      title: 'Jōmon, Mumun, Yayoi interaction',
      dateLabel: 'c. 1500 BCE–300 CE (schematic)',
      caveat:
        'Culture labels are archaeological; boundaries were gradients of adoption and migration, not frontiers.',
      places: [
        { name: 'Oyu stone circles', note: 'Late Jōmon ritual monuments, northern Honshu', certainty: 'attested' },
        { name: 'Northern Kyushu', note: 'Earliest Yayoi rice farming in Japan', certainty: 'attested' },
        { name: 'Yoshinogari', note: 'Large moated Yayoi settlement', certainty: 'attested' },
        { name: 'Korean dolmen fields', note: 'Mumun elite burials, southern peninsula', certainty: 'approximate' },
        { name: 'Lelang', note: 'Han commandery near Pyongyang', certainty: 'attested' },
        { name: 'Samhan confederacies', note: 'Southern Korean chiefly confederacies', certainty: 'approximate' },
      ],
      routes: [{ from: 'Korean peninsula', to: 'Northern Kyushu', note: 'Rice, bronze, iron, people crossed the straits' }],
      refs: [R('holcombe-history-of-east-asia', 'chapters on interaction geography in Jōmon, Mumun and interaction, c. 1500 BCE–300 CE')],
    },
    timeline: [
      { dateLabel: 'c. 1500 BCE', label: 'Mumun Korea begins', note: 'Farming villages, dolmens follow' },
      { dateLabel: 'c. 1000 BCE', label: 'Jōmon ends, Yayoi begins', note: 'Rice farming enters northern Kyushu' },
      { dateLabel: '108 BCE', label: 'Han commanderies in Korea', note: 'Wiman Joseon falls; Lelang established' },
      { dateLabel: '238 CE', label: 'Himiko embassy to Wei', note: 'Wa diplomacy in Chinese records' },
      { dateLabel: 'c. 300 CE', label: 'Yayoi chiefdoms mature', note: 'Kofun state formation follows' },
    ],
    reading: [
      ['brown-cambridge-history-of-japan-vol-1', 'Jōmon and Yayoi transition'],
      ['park-korea-a-history', 'Mumun, Samhan, Gojoseon debates'],
      ['new-cambridge-history-of-japan', 'Yayoi society and migration debate updated'],
      ['holcombe-history-of-east-asia', 'Peninsula-archipelago interaction'],
    ],
  }),
  makeUnit({
    id: 'h05',
    sectionId: 'east-asia',
    title: 'Chinese unification and imperial government',
    question:
      'How did political competition produce Qin unification and Han imperial institutions — taxation, bureaucracy, and frontier management — and at what human cost?',
    summary:
      'Warring States competition, Legalist reforms, Qin unification 221 BCE, Han bureaucracy and Confucian statecraft, taxation and land, Xiongnu frontier, Silk Road, 800 BCE–220 CE.',
    entry: {
      invitation:
        'In 221 BCE, after centuries of war among competing states, the king of Qin declared himself First Emperor, standardized script, weights, and axle widths — and built a bureaucracy that outlasted his dynasty by two millennia.',
      whyItMatters:
        'Qin-Han institutions — commanderies, registered households, taxation, law, and imperial ideology — became the template for Chinese government and influenced Korea, Japan, and Vietnam. Their costs and adaptations are equally instructive.',
      shortAnswer:
        'After Zhou fragmentation, Spring and Autumn and Warring States competition (771–221 BCE) produced iron weapons, mass infantry armies, Legalist administrative reforms, and philosophies — Confucian, Daoist, Mohist, Legalist — debating order. Qin, strengthened by Shang Yang’s reforms rewarding agriculture and military service, conquered rival states. It unified China in 221 BCE under the First Emperor. Script, coinage, weights, and law were standardized, roads and walls built, and commanderies and registered households imposed at heavy human cost. Qin collapsed within fifteen years; Han founders retained Qin institutions while softening ideology, eventually elevating Confucian learning, the imperial academy, and recommendation of officials under Emperor Wu. Han government taxed land households, monopolized salt and iron at times, managed Xiongnu steppe rivals through war, marriage alliance, and tribute, and opened Silk Road contacts to Central Asia. Frontier colonization, land concentration, and peasant rebellion eventually strained the dynasty, which fell in 220 CE.',
      canSay: [
        'Warring States competition produced Legalist reforms, mass armies, and competing philosophies of order.',
        'Qin unified in 221 BCE, standardized script and measures and law, ruled via commanderies and household registration.',
        'Han retained Qin institutions, added Confucian statecraft, and managed Xiongnu frontier by war and alliance.',
      ],
      shouldNotClaim: [
        'That Qin unification was inevitable or costless; conquest and labor demands were immense.',
        'That Han Confucianism simply replaced Legalist practice; law and registration persisted.',
      ],
      sixtySeconds:
        'Competing Warring States forged Legalist administration and mass armies; Qin conquered all in 221 BCE and standardized script, law, and measures through commanderies. Han kept the machinery, softened ideology with Confucian learning, taxed registered households, and faced the Xiongnu steppe. The imperial template endured; dynasties did not.',
      whereThisLands:
        'Han collapse and regional state formation in Korea, Japan, and divided China are next.',
    },
    hours: 5,
    accelerated: true,
    period: { primary: 'P3', dateRange: '771 BCE–220 CE' },
    prerequisites: ['h03'],
    claims: [
      { id: 'C01', claim: 'Warring States competition produced Legalist reforms and mass armies.' },
      { id: 'C02', claim: 'Qin unified China 221 BCE, standardized script, measures, law.' },
      { id: 'C03', claim: 'Commanderies and household registration structured imperial rule.' },
      { id: 'C04', claim: 'Han retained Qin institutions, elevated Confucian learning and official recruitment.' },
      { id: 'C05', claim: 'Land household taxation and salt-iron monopolies funded the state.' },
      { id: 'C06', claim: 'Xiongnu frontier managed by war, marriage alliance, tribute.' },
      { id: 'C07', claim: 'Silk Road contacts linked Han China to Central Asia.' },
      { id: 'C08', claim: 'Land concentration and rebellion strained late Han.' },
      { id: 'C09', claim: 'Philosophies debated order: Confucian, Daoist, Mohist, Legalist.' },
    ],
    sections: {
      narrative: [
        B('Zhou kings lost effective power after 771 BCE; Spring and Autumn states competed through alliances and ritual hegemony, then Warring States (c. 475–221 BCE) through total mobilization: iron weapons, crossbows, cavalry, mass infantry, walled cities, and administrative reform. Shang Yang’s Qin reforms registered households, rewarded farming and military merit, and weakened aristocratic privilege, building the state that conquered Han, Zhao, Wei, Chu, Yan, and Qi by 221 BCE.', ['C01', 'C02'], [R('lewis-early-chinese-empires', 'chapters on Warring States and Qin')], 'Competition forges the state'),
        B('The First Emperor standardized script, coinage, weights, measures, and axle widths; built imperial roads and canals; linked frontier walls; and ruled through 36 commanderies under appointed officials, with household registration for tax and labor service. Book burning and scholar persecution, recorded by later historians with agendas, accompanied Legalist orthodoxy. Rebellion after his death destroyed Qin by 206 BCE.', ['C02', 'C03'], [R('lewis-early-chinese-empires', 'chapters on Qin unification in Qin–Han unification, 771 BCE–220 CE')], 'Unification and its costs'),
        B('Han founder Liu Bang retained commanderies alongside enfeoffed kingdoms, gradually centralizing; Emperor Wu (r. 141–87 BCE) expanded into the northwest, southwest, Korea, and Vietnam, promoted Confucian learning and imperial university, and fought Xiongnu confederacy for steppe dominance. Zhang Qian’s missions opened Silk Road diplomacy and trade. Eastern Han restored after Wang Mang’s interregnum, ruling from Luoyang until 220 CE.', ['C04', 'C06', 'C07'], [R('lewis-early-chinese-empires', 'chapters on Han empire in Qin–Han unification, 771 BCE–220 CE')], 'Han consolidation and expansion'),
      ],
      society: [
        B('Registered households paid land tax, poll taxes, and labor and military service; officials assessed fields, maintained registers, and adjudicated disputes under detailed law codes preserved on bamboo slips. Salt and iron monopolies, debated at court in 81 BCE, funded frontier war while burdening consumers. Land concentration by officials and magnates, tenancy, and debt repeatedly provoked reform attempts and rebellion.', ['C03', 'C05', 'C08'], [R('cambridge-history-of-china', 'chapters on Han taxation in Qin–Han unification, 771 BCE–220 CE')], 'Taxing registered households'),
        B('Confucian learning became state ideology without displacing law: classics trained officials, filial piety ordered family and loyalty, and examinations and recommendation recruited bureaucracy. Daoist, Legalist, and popular religious practices persisted. Sima Qian’s Records created dynastic historiography; paper, seismograph, and calendrical astronomy show technical culture at court.', ['C04', 'C09'], [R('lewis-early-chinese-empires', 'chapters on Confucian statecraft in Qin–Han unification, 771 BCE–220 CE')], 'Ideology and bureaucracy'),
        B('Frontier society mixed soldiers, colonists, merchants, and steppe peoples: Han garrisons and agricultural colonies in the Hexi corridor and Tarim, marriage alliances (heqin) sending princesses to Xiongnu chanyu, tribute and trade at border markets. Frontier management alternated war, alliance, and incorporation — patterns later dynasties inherited.', ['C06', 'C07'], [R('cambridge-history-of-china', 'chapters on frontier policy in Qin–Han unification, 771 BCE–220 CE')], 'Steppe frontier'),
      ],
      evidence: [
        B('Excavated bamboo-slip legal and administrative documents — Qin law from Shuihudi, Han registers from northwestern garrisons — revolutionized knowledge beyond transmitted histories. They show law in practice: procedures, penalties, household registration, military logistics. Tomb texts preserve philosophy and medicine in versions differing from received classics.', ['C03', 'C09'], [R('lewis-early-chinese-empires', 'chapters on excavated texts in Qin–Han unification, 771 BCE–220 CE')], 'Bamboo-slip archives'),
        B('Sima Qian and Ban Gu’s histories narrate unification and Han rule with moral and dynastic agendas; archaeology of capitals, walls, tombs (including the Terracotta Army), and frontier beacons tests scale and organization. Standardization edicts and uniform measures survive materially, corroborating textual claims. Excavated Qin measures and Han registers match the histories closely enough to trust their institutional outline.', ['C02'], [R('cambridge-history-of-china', 'chapters on histories and archaeology')], 'Histories tested materially'),
        B('Xiongnu evidence — steppe burials, Chinese records of raids and alliance, Silk Road goods — comes largely through Han eyes. Steppe polity organization, often called empire or confederacy, must be reconstructed against Chinese categories. Nomad-state interaction was mutual shaping, not civilization versus barbarism as court texts frame it.', ['C06'], [R('holcombe-history-of-east-asia', 'chapters on Xiongnu evidence in Qin–Han unification, 771 BCE–220 CE')], 'Steppe through Han eyes'),
      ],
      interpretations: [
        B('Qin is read as tyrannical aberration and as institutional founder whose system Han retained. Both fit: conquest, labor, and Legalist coercion were severe; commanderies, registration, standardization, and law endured because they worked administratively. Later Confucian historiography condemned Qin while governing through its machinery. Han writers denounced Qin cruelty while keeping its commanderies, registration, and law codes in daily use.', ['C02', 'C04'], { synthesis: 'Weighs Qin-tyranny against Qin-founder readings in Lewis and the Cambridge History of China; the verdict that Han condemned Qin while governing through its machinery combines both.' }, 'Tyranny and template'),
        B('Han Confucianization is debated: state ideology transformation under Wu, gradual scholar-official ascendancy, or Legalist practice in Confucian dress. Excavated law shows continuity; university, classics, and recruitment show real change. Synthesis: ideology and personnel shifted, administrative core persisted. The imperial university, classics, and scholar recruitment changed personnel and ideology, while excavated law shows the administrative core persisted beneath them.', ['C04', 'C09'], [R('cambridge-history-of-china', 'chapters on Confucianization debate in Qin–Han unification, 771 BCE–220 CE')], 'How Confucian was Han?'),
        B('Han decline explanations combine land concentration, fiscal strain, court faction, frontier costs, and peasant rebellion (Yellow Turbans 184 CE). Regional warlords after 189 CE fragmented empire into Three Kingdoms. Structural strain and contingent court politics together explain collapse better than moral decay narratives of traditional historiography.', ['C08'], { synthesis: 'Weighs land concentration, fiscal strain, faction, and frontier cost in Lewis and the Cambridge History of China; the combined verdict is this unit’s.' }, 'Why Han fell'),
      ],
      limits: [
        B('The period frame fits Qin–Han; Warring States roots lie earlier and fragmentation after 220 CE opens the next unit. Korea, Japan, and Vietnam experienced Han power differently — commandery, tribute, independence — not as uniform provinces. Han power reached Korea as commandery, Japan through tribute and contact, and Vietnam through direct rule and resistance, so frontier experience cannot be generalized from one case.', ['C06'], [R('holcombe-history-of-east-asia', 'chapters on chronology in Qin–Han unification, 771 BCE–220 CE')], 'Chronology note'),
        B('Population figures from registers, tax yields, and battle casualties carry administrative and rhetorical distortion; peasant and steppe voices are mediated. Strong claims concern institutions; weak claims concern exact burdens and motives. Register totals served taxation and conscription, so they measure state reach and evasion as much as population itself.', ['C03', 'C05'], [R('cambridge-history-of-china', 'chapters on evidence limits for Qin–Han unification, 771 BCE–220 CE')], 'Honest limits'),
      ],
    },
    cards: [
      { id: 'h05-card-1', front: 'What did Shang Yang’s Qin reforms do?', back: 'Registered households, rewarded agriculture and military merit, weakened aristocracy — building the conquering state.', claimIds: ['C01'], refs: [R('lewis-early-chinese-empires', 'chapters on Shang Yang in Qin–Han unification, 771 BCE–220 CE')] },
      { id: 'h05-card-2', front: 'What did Qin standardize in 221 BCE?', back: 'Script, coinage, weights, measures, axle widths, law — ruling through commanderies and household registration.', claimIds: ['C02', 'C03'], refs: [R('lewis-early-chinese-empires', 'chapters on standardization in Qin–Han unification, 771 BCE–220 CE')] },
      { id: 'h05-card-3', front: 'How did Han differ from Qin ideologically?', back: 'Retained Qin institutions while elevating Confucian learning, university, and examination and recommendation recruitment.', claimIds: ['C04'], refs: [R('lewis-early-chinese-empires', 'chapters on Han ideology in Qin–Han unification, 771 BCE–220 CE')] },
      { id: 'h05-card-4', front: 'How was the Xiongnu frontier managed?', back: 'Alternating war, marriage alliance (heqin), tribute, border trade, garrisons, and agricultural colonies.', claimIds: ['C06'], refs: [R('cambridge-history-of-china', 'chapters on Xiongnu in Qin–Han unification, 771 BCE–220 CE')] },
      { id: 'h05-card-5', front: 'What were salt and iron monopolies for?', back: 'State revenue for frontier war, debated at court in 81 BCE for burden on consumers.', claimIds: ['C05'], refs: [R('cambridge-history-of-china', 'chapters on monopolies in Qin–Han unification, 771 BCE–220 CE')] },
      { id: 'h05-card-6', front: 'Who was Zhang Qian?', back: 'Han envoy whose missions opened Silk Road diplomacy and trade contacts with Central Asia.', claimIds: ['C07'], refs: [R('lewis-early-chinese-empires', 'chapters on Zhang Qian in Qin–Han unification, 771 BCE–220 CE')] },
      { id: 'h05-card-7', front: 'What do bamboo-slip documents show?', back: 'Law and administration in practice: procedures, registration, logistics — beyond transmitted histories.', claimIds: ['C03'], refs: [R('lewis-early-chinese-empires', 'chapters on bamboo slips in Qin–Han unification, 771 BCE–220 CE')] },
      { id: 'h05-card-8', front: 'Name Warring States philosophies of order.', back: 'Confucian, Daoist, Mohist, Legalist schools debating ritual, law, merit, and governance.', claimIds: ['C09'], refs: [R('holcombe-history-of-east-asia', 'chapters on philosophies in Qin–Han unification, 771 BCE–220 CE')] },
    ],
    quiz: [
      { id: 'h05-q1', question: 'Qin unification occurred in…', options: ['221 BCE, when the First Emperor unified the Warring States', '1046 BCE, when Zhou conquered Shang and proclaimed the Mandate', '206 BCE, when Han was founded', '141 BCE, when Emperor Wu began his long reign'], correct: 0, explanation: 'First Emperor unified Warring States in 221 BCE.', claimIds: ['C02'], refs: [R('lewis-early-chinese-empires', 'chapters on unification in Qin–Han unification, 771 BCE–220 CE')] },
      { id: 'h05-q2', question: 'Commanderies and household registration enabled…', options: ['feudal enfeoffment only, with lords governing without imperial officials', 'taxation, labor service, appointed officials', 'merchant guilds collecting taxes', 'temple rule, with priests registering households for sacrificial levies'], correct: 1, explanation: 'Registration structured imperial extraction and control.', claimIds: ['C03'], refs: [R('lewis-early-chinese-empires', 'chapters on commanderies in Qin–Han unification, 771 BCE–220 CE')] },
      { id: 'h05-q3', question: 'Emperor Wu is associated with…', options: ['abolishing the bureaucracy and ruling through enfeoffed royal relatives', 'Qin book burning and suppression of Confucian scholars at court', 'Confucian learning, expansion, Xiongnu wars consolidating Han ideology', 'Mongol conquest of China and establishment of the Yuan dynasty'], correct: 2, explanation: 'Wu consolidated Han ideology and frontiers.', claimIds: ['C04', 'C06'], refs: [R('lewis-early-chinese-empires', 'chapters on Emperor Wu and Han expansion')] },
      { id: 'h05-q4', question: 'Heqin policy involved…', options: ['salt monopoly profits used to fund frontier armies against the Xiongnu', 'script standardization imposed on documents', 'land reform redistributing great estates to poor peasant households', 'marriage alliance with Xiongnu alongside tribute, trade, and periodic warfare'], correct: 3, explanation: 'Princesses married chanyu alongside tribute and trade.', claimIds: ['C06'], refs: [R('cambridge-history-of-china', 'chapters on heqin in Qin–Han unification, 771 BCE–220 CE')] },
      { id: 'h05-q5', question: 'Han retained from Qin…', options: ['commanderies, registration, law', 'Legalist orthodoxy unchanged', 'nothing, since Han founders rejected every Qin institution they inherited', 'the capital at Xianyang only, rebuilt exactly as Qin had left it'], correct: 0, explanation: 'Administrative core persisted under new ideology.', claimIds: ['C04'], refs: [R('lewis-early-chinese-empires', 'chapters on continuity in Qin–Han unification, 771 BCE–220 CE')] },
      { id: 'h05-q6', question: 'Late Han strain included…', options: ['abolition of taxation, which starved the court of revenue entirely', 'land concentration and Yellow Turban rebellion', 'British invasion through treaty ports opened', 'rice failure everywhere, destroying harvests across the plain'], correct: 1, explanation: 'Fiscal and social strain and rebellion preceded fragmentation.', claimIds: ['C08'], refs: [R('lewis-early-chinese-empires', 'chapters on decline in Qin–Han unification, 771 BCE–220 CE')] },
    ],
    prompts: [
      {
        id: 'h05-p1',
        title: 'Conflicting interpretations: Qin tyranny or institutional foundation?',
        promptKind: 'conflicting-interpretations',
        scenario:
          'Evaluate Qin as tyrannical aberration versus institutional founder, using standardization, law slips, labor demands, book burning traditions, and Han retention of Qin systems.',
        clarifying: ['Which Qin practices did Han retain, soften, or abolish?', 'How do later historians’ agendas shape Qin’s image?'],
        outline: ['State both readings fairly', 'Examine coercion evidence', 'Examine institutional durability', 'Assess historiographical bias', 'Reach weighted judgment'],
        claimIds: ['C02', 'C03', 'C04'],
        refs: [R('lewis-early-chinese-empires', 'chapters on Qin assessment in Qin–Han unification, 771 BCE–220 CE')],
        rubricSourceIds: ['lewis-early-chinese-empires', 'cambridge-history-of-china'],
        criteria: {
          steelman: 'Presents tyranny reading at full strength — full credit states the tyranny reading of Qin in terms its proponents would recognise, with its best evidence named',
          concession: 'Concedes conquest and labor coercion severity, specifically later historiography written by the dynasty that replaced Qin, and lets that concession narrow the conclusion rather than decorating it',
          answer: 'Tests readings against law slips and Han retention — full credit requires using law slips and Han retention, not only later histories, to judge Qin',
          sources: 'Distinguishes excavated documents from later histories, tying each load-bearing claim to conquest, labour levies, Legalist penalties, excavated law slips, and Han retention and stating who produced each source and why',
          limits: 'Notes casualty and labor figure uncertainty — later historiography written by the dynasty that replaced Qin — rather than offering generic caution about incomplete evidence',
          noOverclaim: 'Avoids modern totalitarian analogy without qualification; figures stay as ranges with period and category stated, and inference is marked where later historiography written by the dynasty that replaced Qin is concerned',
          tone: 'Judges founder and tyrant together, treating Qin officials, conscripts, and Han historians as historical actors with reasons, without caricature, euphemism, or present-day slogans',
          nextStep: 'Names evidence refining labor burden estimates — comparing excavated Qin law with Han practice and later condemnation — with the result that would change the answer stated in advance',
        },
        modelAnswer: {
          steelman: 'Conquest wars, wall and road and tomb labor, Legalist penalties, and book burning traditions make tyranny more than later slander. Book-burning traditions and tomb labour make coercion more than later slander, and the answer keeps that in view.',
          answer: 'Yet commanderies, registration, standardization, and law endured through Han because administratively effective; Han condemned Qin while governing through its machinery, softening ideology and penalties. Both readings capture real dimensions. Excavated law slips complicate the tyranny portrait by showing graded penalties, procedures, and administrative routine alongside harsh punishments. Han retention is the strongest institutional evidence: successors condemned Qin morally while keeping commanderies, registration, and standardized law because they worked.',
          limits: 'Labor and casualty numbers are rhetorical; book burning scale debated. The concrete limit is later historiography written by the dynasty that replaced Qin, so claims depending on it stay provisional and ranged.',
          tone: 'Founder and tyrant in one reign — precision over verdict. Garrison registers refine actual burdens. Institutional effectiveness and human cost are judged together, neither cancelling the other.',
        },
      },
      {
        id: 'h05-p2',
        title: 'Cross-region comparison: Qin-Han and Mauryan imperial government',
        promptKind: 'cross-region',
        scenario:
          'Compare Qin-Han and Mauryan imperial government: registration and taxation, ideology, frontier management, and durability. Why did Chinese imperial institutions revive across dynasties while Mauryan empire fragmented?',
        clarifying: ['What records did each state keep, and what survives?', 'How did ideology legitimate extraction in each?'],
        outline: ['Sketch Qin-Han system', 'Sketch Mauryan system', 'Compare taxation and registration', 'Compare ideology and frontiers', 'Explain divergent durability'],
        claimIds: ['C03', 'C04', 'C06'],
        refs: [R('wiesner-hanks-cambridge-world-history', 'chapters on empires compared in Qin–Han unification, 771 BCE–220 CE')],
        rubricSourceIds: ['lewis-early-chinese-empires', 'wiesner-hanks-cambridge-world-history'],
        criteria: {
          steelman: 'States strongest similarity case first — full credit states Mauryan and Qin–Han empires as equivalent unifications in terms its proponents would recognise, with its best evidence named',
          concession: 'Concedes both faced frontier and local power limits, specifically archive asymmetry between record-preserving China and Mauryan India, and lets that concession narrow the conclusion rather than decorating it',
          answer: 'Compares registration, ideology, frontier, durability — full credit requires explaining durability through registration, script, and offices rather than civilizational character',
          sources: 'Uses excavated and inscriptional evidence both sides, tying each load-bearing claim to household registration, commanderies, script standardisation, and layered Mauryan rule and stating who produced each source and why',
          limits: 'Notes archive asymmetry favoring China — archive asymmetry between record-preserving China and Mauryan India — rather than offering generic caution about incomplete evidence',
          noOverclaim: 'Avoids civilizational essence explanations; figures stay as ranges with period and category stated, and inference is marked where archive asymmetry between record-preserving China and Mauryan India is concerned',
          tone: 'Compares symmetrically, treating Mauryan and Han officials and registered households as historical actors with reasons, without caricature, euphemism, or present-day slogans',
          nextStep: 'Names later revivals testing explanation — comparing registration, script, and office reproduction in both empires — with the result that would change the answer stated in advance',
        },
        modelAnswer: {
          steelman: 'Both unified subcontinents, taxed agrarian surplus, proclaimed moral ideology — dhamma, Mandate and Confucian order — and managed frontiers. Both taxed agrarian surplus and proclaimed moral ideology, so the comparison starts from real parallels.',
          answer: 'Qin-Han household registration, commanderies, standardized script and law, and scholar-official reproduction created reusable template; Mauryan layered rule left regional institutions stronger and no comparable registration and script standardization. Archive asymmetry cautions: China preserved records Mauryan India did not. Script and registration are the reproductive mechanisms: standardized writing, household registers, and commandery offices could be reimposed by later dynasties after collapse. Mauryan rule, by contrast, worked through provincial capitals, local elites, and proclaimed dhamma without leaving an equally portable administrative template.',
          limits: 'Mauryan fiscal practice poorly documented; comparison risks mistaking record survival for state capacity. The concrete limit is archive asymmetry between record-preserving China and Mauryan India, so claims depending on it stay provisional and ranged.',
          tone: 'Institutions, not essences, explain revival. Later Sui-Tang reunification tests template argument. Archive survival is named as a bias before institutional difference is claimed.',
        },
      },
    ],
    map: {
      title: 'Qin-Han empire and frontiers',
      dateLabel: '221 BCE–220 CE (schematic)',
      caveat:
        'Frontiers fluctuated; steppe and southern peoples retained autonomy beyond garrison lines.',
      places: [
        { name: 'Xianyang / Chang’an', note: 'Qin and Western Han capitals', certainty: 'attested' },
        { name: 'Luoyang', note: 'Eastern Han capital', certainty: 'attested' },
        { name: 'Hexi corridor', note: 'Garrisons and colonies toward Central Asia', certainty: 'attested' },
        { name: 'Lelang commandery', note: 'Han administration in northwest Korea', certainty: 'attested' },
        { name: 'Xiongnu steppe', note: 'Confederacy rival and alliance partner', certainty: 'approximate' },
        { name: 'Tarim Basin', note: 'Silk Road oasis states under Han influence', certainty: 'approximate' },
      ],
      routes: [{ from: 'Chang’an', to: 'Tarim Basin', note: 'Silk Road diplomacy and trade' }],
      refs: [R('lewis-early-chinese-empires', 'chapters on imperial geography in Qin–Han unification, 771 BCE–220 CE')],
    },
    timeline: [
      { dateLabel: '771 BCE', label: 'Zhou fragmentation', note: 'Spring and Autumn then Warring States competition' },
      { dateLabel: '221 BCE', label: 'Qin unification', note: 'Standardization and commanderies' },
      { dateLabel: '206 BCE', label: 'Han founded', note: 'Qin institutions retained, ideology softened' },
      { dateLabel: '141–87 BCE', label: 'Emperor Wu', note: 'Expansion, Confucian learning, Xiongnu wars' },
      { dateLabel: '220 CE', label: 'Han falls', note: 'Three Kingdoms fragmentation follows' },
    ],
    reading: [
      ['lewis-early-chinese-empires', 'Qin-Han institutions, ideology, frontiers'],
      ['cambridge-history-of-china', 'Taxation, Confucianization, frontier policy'],
      ['holcombe-history-of-east-asia', 'Regional frame and philosophies'],
      ['openstax-world-history-volume-1', 'Open textbook orientation (cite and link only)'],
    ],
  }),
  makeUnit({
    id: 'h06',
    sectionId: 'east-asia',
    title: 'Korean kingdoms, early Japan and divided China',
    question:
      'How did state formation, migration, Buddhist transmission, and court relations develop among Korean kingdoms, early Japan, and divided China?',
    summary:
      'Three Kingdoms of Korea, Kofun Japan and Yamato, Northern and Southern dynasties China, Buddhism’s spread, peninsular migrants, and diplomatic competition, 220–589 CE.',
    entry: {
      invitation:
        'Giant keyhole-shaped tombs in Japan, Buddhist temples in Korea, and rival Chinese courts claiming the Mandate: East Asia after Han was a competitive world of new states borrowing and adapting.',
      whyItMatters:
        'Korea and Japan’s first recorded states formed through interaction with China and each other — migration, Buddhism, writing, and diplomacy — not isolation. Their rivalries shaped the region for a millennium.',
      shortAnswer:
        'After Han fell in 220 CE, China divided among Three Kingdoms, Jin, and Northern and Southern dynasties, with steppe peoples founding northern states and Chinese courts surviving in the south. Buddhism, arriving via Silk Road and Korea, spread through translation, monasteries, and royal patronage, transforming art, philosophy, and social welfare. In Korea, Goguryeo, Baekje, and Silla competed as Three Kingdoms, adopting Buddhism, Chinese writing, law, and court titles while fighting over the Han River valley and allying with Chinese dynasties and Japan. In Japan, Kofun-period chiefdoms built monumental keyhole tombs; the Yamato court gradually claimed overlordship, received peninsular migrants bringing writing, Buddhism (officially introduced from Baekje in the 6th century), and crafts, and intervened in Korean affairs. Migration, diplomacy, war, and religious transmission bound the region into an interacting state system before Sui reunification.',
      canSay: [
        'Divided China’s rival courts and steppe states coexisted with Buddhist expansion.',
        'Goguryeo, Baekje, Silla competed while adopting Buddhism, writing, and law.',
        'Yamato Japan grew through Kofun chiefdoms, peninsular migration, and Baekje-transmitted Buddhism.',
      ],
      shouldNotClaim: [
        'That Korea and Japan merely copied China; adoption was selective and locally transformed.',
        'That later national histories’ founding dates for kingdoms are contemporary records.',
      ],
      sixtySeconds:
        'After Han, divided Chinese courts, Korean Three Kingdoms, and Yamato Japan formed an interacting system: Buddhism and writing traveled, migrants crossed straits, courts allied and fought. Goguryeo, Baekje, and Silla competed for the peninsula while Kofun tombs marked Japan’s emerging overlordship. Buddhism, writing, and law codes travelled, but each court bent them to local rivalries.',
      whereThisLands:
        'Sui-Tang reunification and East Asian court societies are next.',
    },
    hours: 5,
    accelerated: false,
    period: { primary: 'P3', secondary: 'P4', dateRange: '220–589 CE' },
    prerequisites: ['h05'],
    claims: [
      { id: 'C01', claim: 'China divided among rival courts and steppe-founded northern states.' },
      { id: 'C02', claim: 'Buddhism spread via translation, monasteries, royal patronage.' },
      { id: 'C03', claim: 'Goguryeo, Baekje, Silla competed, adopting Buddhism and writing and law.' },
      { id: 'C04', claim: 'Kofun tombs and Yamato overlordship mark early Japanese state formation.' },
      { id: 'C05', claim: 'Peninsular migrants brought writing, Buddhism, crafts to Japan.' },
      { id: 'C06', claim: 'Diplomacy and war bound China, Korea, Japan in one state system.' },
      { id: 'C07', claim: 'Adoption of Chinese forms was selective and locally transformed.' },
      { id: 'C08', claim: 'Later national histories project founding dates backward.' },
      { id: 'C09', claim: 'Migration moved people, technologies, religions across straits.' },
    ],
    sections: {
      narrative: [
        B('Wei, Shu, and Wu divided Han China; Jin reunified briefly before steppe peoples — Xiongnu, Xianbei, Jie, Di, Qiang — founded northern kingdoms, while Chinese courts retreated south to Jiankang (Nanjing). Northern Wei, founded by Xianbei Tuoba, reunified the north, adopted Chinese institutions, and patronized Buddhism at Yungang and Longmen cave temples. Division lasted until Sui in 589.', ['C01', 'C02'], [R('holcombe-history-of-east-asia', 'chapters on divided China in Korean kingdoms, early Japan and divided China, 220–589')], 'Division and steppe states'),
        B('Korea’s Three Kingdoms crystallized: Goguryeo in the north expanding from Manchuria, Baekje in the southwest, Silla in the southeast, plus Gaya confederacy. They adopted Buddhism (Goguryeo and Baekje 4th century, Silla 6th), Chinese writing, law codes, and court ranks, built fortresses and temples, and fought over the Han River valley. Baekje transmitted Buddhism, texts, and artisans to Japan; Silla later allied with Tang against rivals.', ['C03', 'C05', 'C06'], [R('park-korea-a-history', 'chapters on Three Kingdoms in Korean kingdoms, early Japan and divided China, 220–589')], 'Three Kingdoms compete'),
        B('Japan’s Kofun period (c. 300–538) built keyhole tombs, some over 400 meters long, with haniwa figures, bronze mirrors, and iron weapons, marking chiefly confederacies. Yamato court in the Nara basin claimed overlordship, sent embassies to Chinese courts, intervened in Korea, and received migrant clans (toraijin) bringing writing, irrigation, silk, and Buddhism — officially presented from Baekje in 538 or 552 by tradition.', ['C04', 'C05'], [R('brown-cambridge-history-of-japan-vol-1', 'chapters on Kofun and Yamato')], 'Kofun tombs, Yamato court'),
      ],
      society: [
        B('Buddhism transformed society: monasteries held land, ran welfare, translated sutras with Central Asian and Indian monks, and offered salvation beyond ancestor and Confucian order. Daoist movements, Confucian learning, and popular religion competed and blended. Cave temples, pagodas, and sculpture made new sacred landscapes across China and Korea, then Japan.', ['C02'], [R('holcombe-history-of-east-asia', 'chapters on Buddhism in East Asia')], 'Buddhist transformation'),
        B('Aristocratic lineages dominated courts: Chinese great families, Korean bone-rank in Silla, Japanese uji clans. Land, office, and marriage alliances reproduced status. Commoners farmed, served, and migrated; war and taxation displaced many across borders, including Korean refugees and artisans settling in Japan. Potters, scribes, and monks carried techniques across the straits more reliably than armies carried orders.', ['C03', 'C04', 'C09'], [R('park-korea-a-history', 'chapters on aristocratic society in Korean kingdoms, early Japan and divided China, 220–589')], 'Aristocracies and migrants'),
        B('Writing spread as state technology: Chinese characters adapted for Korean and Japanese languages, histories compiled, law codes issued. Selective adoption is key — bone-rank, uji, and local ritual persisted inside borrowed forms. Sinicization was negotiation, not replacement. Characters were adapted to Korean and Japanese languages rather than simply imported, and histories and law codes served rival courts competing for legitimacy.', ['C07'], [R('holcombe-history-of-east-asia', 'chapters on selective adoption in Korean kingdoms, early Japan and divided China, 220–589')], 'Borrowing with transformation'),
      ],
      evidence: [
        B('Histories compiled later — Samguk Sagi and Samguk Yusa for Korea, Kojiki and Nihon Shoki for Japan, Chinese dynastic histories — project founding legends and chronologies backward. Archaeology of tombs, fortresses, temples, and inscriptions (Gwanggaeto Stele, 414) tests claims. Contemporary inscriptions outweigh later chronicles where they conflict.', ['C08', 'C03'], [R('park-korea-a-history', 'chapters on histories and archaeology')], 'Chronicles versus stones'),
        B('Buddhist transmission is documented by translation colophons, temple foundations, sculpture styles, and pilgrim accounts (Faxian to India). Material styles moving China→Korea→Japan show routes and local adaptation. Royal patronage records overstate court initiative versus merchant and migrant carriage. Translation colophons, temple foundations, and sculpture styles trace routes, while merchant and migrant carriage preceded and exceeded royal adoption decrees.', ['C02', 'C05'], [R('holcombe-history-of-east-asia', 'chapters on transmission in Korean kingdoms, early Japan and divided China, 220–589')], 'Tracing Buddhism'),
        B('Tomb goods — mirrors, swords, horse gear, glass beads — map exchange and status competition across straits. Provenance analysis distinguishes imports, local copies, and migrant craftsmanship. Looting and nationalist excavation histories complicate collections in all three countries. A mirror in a Korean tomb and a sword in a Japanese one may share a workshop, a gift exchange, or a raid — provenance work separates those stories.', ['C06', 'C09'], [R('brown-cambridge-history-of-japan-vol-1', 'chapters on tomb goods in Korean kingdoms, early Japan and divided China, 220–589')], 'Objects across straits'),
      ],
      interpretations: [
        B('State formation in Korea and Japan is read as Chinese-model adoption, indigenous development, and interactive formation; evidence favors interaction: local chiefdoms selected Chinese and Buddhist forms for legitimacy against rivals, transforming them. Neither isolation nor copying explains bone-rank, uji, or Kofun forms. Bone-rank in Silla, uji in Yamato, and Kofun tomb forms are the local institutions that copying models cannot explain.', ['C07', 'C03', 'C04'], { synthesis: 'Weighs sinicisation models against Korean and Japanese adaptation in Park, Brown, and Holcombe; the combined judgment on borrowing as state-building is this unit’s.' }, 'Copying or creating?'),
        B('Yamato intervention in Korea, recorded in Nihon Shoki as Mimana colony, is contested: Japanese influence, alliance, or later imperial projection. Korean and Japanese historiographies long opposed; current work stresses Baekje-Yamato alliance and migrant flows over direct rule claims. Baekje-Yamato alliance, migrant flows, and iron trade fit the material record better than a Yamato colony administering southern Korea.', ['C06', 'C08'], [R('park-korea-a-history', 'chapters on Mimana debate in Korean kingdoms, early Japan and divided China, 220–589')], 'Mimana contested'),
        B('Buddhism’s success is explained by royal patronage, social welfare, philosophical appeal, and migrant networks. Court adoption dates mark official recognition, not first arrival; popular spread preceded and exceeded decrees in each country. Welfare, burial, and philosophical appeal carried Buddhism beyond courts, so adoption dates mark recognition rather than arrival.', ['C02'], { synthesis: 'Weighs court patronage, merchant networks, and salvation appeal in Park, Brown, and Holcombe; the combined explanation is original here.' }, 'Why Buddhism spread'),
      ],
      limits: [
        B('The unit crosses into P4; Sui reunification (589) and Three Kingdoms wars conclude next unit. Korea English coverage remains thin — Park anchors, in-language review named gap — and Japanese and Korean founding chronologies are traditional. Founding chronologies for Korean and Japanese states are traditional and must be tested against inscriptions and archaeology, not repeated as dates.', ['C03', 'C08'], [R('park-korea-a-history', 'chapters on coverage in Korean kingdoms, early Japan and divided China, 220–589')], 'Chronology and coverage'),
        B('Commoner, migrant, and women’s experience is mediated by court records; population and war casualties are rhetorical. Strong claims concern institutions and interaction; weak claims concern founding dates and ethnic identities. Chronicle founding dates for Korean kingdoms and Yamato rulers are therefore used as tradition, not as chronology.', ['C09'], [R('holcombe-history-of-east-asia', 'chapters on evidence limits for Korean kingdoms, early Japan and divided China, 220–589')], 'Honest limits'),
      ],
    },
    cards: [
      { id: 'h06-card-1', front: 'What followed Han collapse in China?',
        back: 'Division among Three Kingdoms, Jin, Northern and Southern dynasties, with steppe-founded northern states.', claimIds: ['C01'], refs: [R('holcombe-history-of-east-asia', 'chapters on division in Korean kingdoms, early Japan and divided China, 220–589')] },
      { id: 'h06-card-2', front: 'Name Korea’s Three Kingdoms.', back: 'Goguryeo (north), Baekje (southwest), Silla (southeast), plus Gaya confederacy — competing, adopting Buddhism and writing and law.', claimIds: ['C03'], refs: [R('park-korea-a-history', 'chapters on Three Kingdoms in Korean kingdoms, early Japan and divided China, 220–589')] },
      { id: 'h06-card-3', front: 'What marks Kofun Japan?', back: 'Monumental keyhole tombs with haniwa, mirrors, weapons; Yamato court claiming overlordship.', claimIds: ['C04'], refs: [R('brown-cambridge-history-of-japan-vol-1', 'chapters on Kofun in Korean kingdoms, early Japan and divided China, 220–589')] },
      { id: 'h06-card-4', front: 'How did Buddhism reach Japan?', back: 'Officially presented from Baekje in 6th century, with migrants, texts, artisans; popular spread preceded and exceeded decrees.', claimIds: ['C05', 'C02'], refs: [R('park-korea-a-history', 'chapters on Buddhism transmission in Korean kingdoms, early Japan and divided China, 220–589')] },
      { id: 'h06-card-5', front: 'What is the Gwanggaeto Stele?', back: '414 CE Goguryeo royal inscription — contemporary evidence outweighing later chronicles where they conflict.', claimIds: ['C03', 'C08'], refs: [R('park-korea-a-history', 'chapters on stele in Korean kingdoms, early Japan and divided China, 220–589')] },
      { id: 'h06-card-6', front: 'Why is “copying China” inadequate?', back: 'Adoption was selective: bone-rank, uji clans, local ritual persisted inside borrowed Buddhist and Confucian forms.', claimIds: ['C07'], refs: [R('holcombe-history-of-east-asia', 'chapters on adoption in Korean kingdoms, early Japan and divided China, 220–589')] },
      { id: 'h06-card-7', front: 'What was Northern Wei?', back: 'Xianbei Tuoba-founded northern dynasty adopting Chinese institutions, patronizing Yungang and Longmen Buddhism.', claimIds: ['C01', 'C02'], refs: [R('holcombe-history-of-east-asia', 'chapters on Northern Wei in Korean kingdoms, early Japan and divided China, 220–589')] },
      { id: 'h06-card-8', front: 'What is the Mimana debate?', back: 'Nihon Shoki claims Yamato colony in Korea; current work stresses Baekje-Yamato alliance and migration over direct rule.', claimIds: ['C06', 'C08'], refs: [R('park-korea-a-history', 'chapters on Mimana in Korean kingdoms, early Japan and divided China, 220–589')] },
    ],
    quiz: [
      { id: 'h06-q1', question: 'After 220 CE China was…', options: ['unified under Tang, whose armies controlled China and Korea alike', 'ruled from Korea by Goguryeo kings claiming the Mandate of Heaven', 'divided among rival courts and steppe states', 'without Buddhism, which arrived only after Sui reunification'], correct: 2, explanation: 'Division lasted until Sui reunification in 589.', claimIds: ['C01'], refs: [R('holcombe-history-of-east-asia', 'chapters on division in Korean kingdoms, early Japan and divided China, 220–589')] },
      { id: 'h06-q2', question: 'Korea’s Three Kingdoms were…', options: ['Joseon, Goryeo, and Silla', 'Yamato, Baekje, and Tang', 'Wa, Han, and Wei, the states named in Chinese records', 'Goguryeo, Baekje, Silla'], correct: 3, explanation: 'Plus Gaya confederacy in the south.', claimIds: ['C03'], refs: [R('park-korea-a-history', 'chapters on Three Kingdoms in Korean kingdoms, early Japan and divided China, 220–589')] },
      { id: 'h06-q3', question: 'Kofun tombs indicate…', options: ['chiefly ranking and Yamato overlordship claims', 'Buddhist monasteries endowed', 'rice terraces built by migrant farmers', 'Roman trade goods buried with chiefs who traded'], correct: 0, explanation: 'Keyhole tombs mobilized labor and status display.', claimIds: ['C04'], refs: [R('brown-cambridge-history-of-japan-vol-1', 'chapters on Kofun in Korean kingdoms, early Japan and divided China, 220–589')] },
      { id: 'h06-q4', question: 'Buddhism officially reached Japan from…', options: ['Silla in the fourth century', 'Baekje in the 6th century presented with texts and artisans, by tradition', 'Tang China directly, when Xuanzang returned', 'India by sea, carried by monks sailing directly to Japanese ports'], correct: 1, explanation: 'Baekje presentation with texts and artisans, per tradition.', claimIds: ['C05'], refs: [R('park-korea-a-history', 'chapters on transmission in Korean kingdoms, early Japan and divided China, 220–589')] },
      { id: 'h06-q5', question: 'Selective adoption means Korea and Japan…', options: ['became Chinese provinces governed by officials appointed', 'abandoned local ritual entirely', 'transformed borrowed forms with local institutions', 'rejected all Chinese forms, refusing writing, law codes'], correct: 2, explanation: 'Bone-rank and uji persisted inside borrowed forms.', claimIds: ['C07'], refs: [R('holcombe-history-of-east-asia', 'chapters on adoption in Korean kingdoms, early Japan and divided China, 220–589')] },
      { id: 'h06-q6', question: 'Later chronicles’ founding dates should be…', options: ['accepted literally as exact dates for state formation', 'ignored entirely, since chronicles contain no usable historical information', 'dated by DNA, which fixes the founding year of each royal lineage', 'tested against archaeology and inscriptions'], correct: 3, explanation: 'Tradition projects origins backward.', claimIds: ['C08'], refs: [R('park-korea-a-history', 'chapters on chronicles in Korean kingdoms, early Japan and divided China, 220–589')] },
    ],
    prompts: [
      {
        id: 'h06-p1',
        title: 'Conflicting interpretations: copying China or creating states?',
        promptKind: 'conflicting-interpretations',
        scenario:
          'Evaluate Sinicization-as-copying versus interactive state formation for Korea and Japan, using Buddhism, writing, law, bone-rank and uji, and Kofun forms.',
        clarifying: ['What was borrowed, adapted, or rejected in each case?', 'How did rivalry drive adoption?'],
        outline: ['State both readings fairly', 'Examine Korean adoption', 'Examine Japanese adoption', 'Assess local transformations', 'Reach weighted judgment'],
        claimIds: ['C03', 'C04', 'C07'],
        refs: [R('holcombe-history-of-east-asia', 'chapters on state formation in Korean kingdoms, early Japan and divided China, 220–589')],
        rubricSourceIds: ['park-korea-a-history', 'holcombe-history-of-east-asia'],
        criteria: {
          steelman: 'Presents copying and Sinicization reading at full strength — full credit states sinicisation as copying Chinese forms in terms its proponents would recognise, with its best evidence named',
          concession: 'Concedes massive borrowing of Buddhism and writing and law, specifically court records that present borrowing as tribute or civilisation, and lets that concession narrow the conclusion rather than decorating it',
          answer: 'Tests readings against local transformations — full credit requires showing how bone-rank, uji, or Kofun forms transformed borrowed institutions',
          sources: 'Uses inscriptions, archaeology, chronicles critically, tying each load-bearing claim to Buddhism, characters, law codes, bone-rank, uji, and Kofun tombs and stating who produced each source and why',
          limits: 'Notes chronicle projection and coverage gaps — court records that present borrowing as tribute or civilisation — rather than offering generic caution about incomplete evidence',
          noOverclaim: 'Avoids nationalist isolation or derivation extremes; figures stay as ranges with period and category stated, and inference is marked where court records that present borrowing as tribute or civilisation is concerned',
          tone: 'Treats all three societies as agents, treating Korean and Yamato courts, monks, and migrants as historical actors with reasons, without caricature, euphemism, or present-day slogans',
          nextStep: 'Names comparative case testing judgment — tracing one borrowed institution through Goguryeo, Baekje, Silla, and Yamato — with the result that would change the answer stated in advance',
        },
        modelAnswer: {
          steelman: 'Buddhism, characters, law codes, court titles, and capital forms demonstrably traveled from China via Korea to Japan. The borrowed forms are extensive and datable, so adaptation must be shown institution by institution.',
          answer: 'Yet Silla bone-rank, Yamato uji, Kofun tombs, and local ritual reorganized borrowed forms for rivalrous legitimacy. Interactive formation — selection under competition — fits better than copying or isolation. Competition explains selection: Goguryeo, Baekje, Silla, and Yamato borrowed titles, Buddhism, and writing to outrank rivals, then bent them around bone-rank, uji, and local ritual. Borrowing was therefore a strategy of state formation, not evidence of passive copying.',
          limits: 'Founding chronologies traditional; Korean in-language review gap named. The concrete limit is court records that present borrowing as tribute or civilisation, so claims depending on it stay provisional and ranged.',
          tone: 'Borrowing was creation under pressure. Sui-Tang era tests whether pattern held under reunified China. Borrowing is presented as competitive state-building, not passive imitation.',
        },
      },
      {
        id: 'h06-p2',
        title: 'Sources under unequal power: chronicles, steles, and national histories',
        promptKind: 'unequal-power',
        scenario:
          'Korean and Japanese chronicles, Chinese dynastic histories, and the Gwanggaeto Stele tell competing stories of peninsula-archipelago relations. Analyze how to reconstruct interaction from these unequal, interested archives.',
        clarifying: ['Which sources are contemporary, which retrospective?', 'What national stakes shape each archive?'],
        outline: ['Identify provenance and date of each source', 'Extract testable claims', 'Corroborate with archaeology and tomb goods', 'Assess Mimana-type disputes', 'State balanced reconstruction'],
        claimIds: ['C06', 'C08', 'C09'],
        refs: [R('park-korea-a-history', 'chapters on archives in Korean kingdoms, early Japan and divided China, 220–589')],
        rubricSourceIds: ['park-korea-a-history', 'brown-cambridge-history-of-japan-vol-1'],
        criteria: {
          steelman: 'States chronicles’ preservation value — full credit states chronicle claims of direct colonial rule across the straits in terms its proponents would recognise, with its best evidence named',
          concession: 'Concedes stele itself is royal propaganda, specifically eighth-century chronicle projection onto earlier centuries, and lets that concession narrow the conclusion rather than decorating it',
          answer: 'Weights sources by contemporaneity and provenance — full credit requires weighting stele, chronicles, Chinese records, and tomb goods by provenance',
          sources: 'Corroborates texts with material evidence, tying each load-bearing claim to the Gwanggaeto stele, tomb-goods provenance, Chinese records, and later chronicles and stating who produced each source and why',
          limits: 'Names looting and nationalist excavation effects — eighth-century chronicle projection onto earlier centuries — rather than offering generic caution about incomplete evidence',
          noOverclaim: 'Avoids modern nation projection backward; figures stay as ranges with period and category stated, and inference is marked where eighth-century chronicle projection onto earlier centuries is concerned',
          tone: 'Handles contested national histories even-handedly, treating Goguryeo, Baekje, Silla, and Yamato elites as historical actors with reasons, without caricature, euphemism, or present-day slogans',
          nextStep: 'Proposes joint archaeological test — provenance-weighted comparison of stele, tomb goods, and Chinese accounts — with the result that would change the answer stated in advance',
        },
        modelAnswer: {
          steelman: 'Chronicles preserve names, sequences, and traditions archaeology alone cannot supply; stele gives contemporary royal voice. Chronicles preserve names and sequences archaeology cannot supply, so discounting them wholesale loses real information.',
          answer: 'Weight stele and inscriptions and tomb-goods provenance over 8th-century chronicle projection; Chinese records add outside view with tribute bias. Interaction — alliance, migration, trade, war — is secure; direct colonial rule claims are not. Provenance weighting is decisive: a contemporary stele, tomb goods with known find-spots, and Chinese records each answer different questions and carry different biases.',
          limits: 'Collections shaped by looting and nationalist excavation in all countries. The concrete limit is eighth-century chronicle projection onto earlier centuries, so claims depending on it stay provisional and ranged.',
          tone: 'Competing archives, shared past — method over allegiance. Joint provenance studies of mirrors and iron would test flows. Interaction is affirmed while colonial-rule claims are held to an administrative-evidence standard.',
        },
      },
    ],
    map: {
      title: 'Divided China, Three Kingdoms, Yamato',
      dateLabel: '220–589 CE (schematic)',
      caveat:
        'Kingdom extents shifted with war; Gaya and frontier zones were contested confederacies, not fixed states.',
      places: [
        { name: 'Jiankang (Nanjing)', note: 'Southern Chinese courts', certainty: 'attested' },
        { name: 'Luoyang / Yungang', note: 'Northern Wei capitals and cave temples', certainty: 'attested' },
        { name: 'Pyongyang region', note: 'Goguryeo capital zone', certainty: 'approximate' },
        { name: 'Baekje / Silla capitals', note: 'Southwestern and southeastern Korean kingdoms', certainty: 'approximate' },
        { name: 'Nara basin', note: 'Yamato court and Kofun tombs', certainty: 'attested' },
        { name: 'Gaya', note: 'Southern Korean confederacy, iron trade', certainty: 'approximate' },
      ],
      routes: [{ from: 'Baekje', to: 'Yamato', note: 'Buddhism, texts, artisans, alliance across straits' }],
      refs: [R('holcombe-history-of-east-asia', 'chapters on regional geography in Korean kingdoms, early Japan and divided China, 220–589')],
    },
    timeline: [
      { dateLabel: '220 CE', label: 'Han falls', note: 'Three Kingdoms division in China' },
      { dateLabel: '4th c.', label: 'Buddhism adopted in Goguryeo and Baekje', note: 'Temples, writing, law follow' },
      { dateLabel: '414', label: 'Gwanggaeto Stele', note: 'Goguryeo royal inscription' },
      { dateLabel: '6th c.', label: 'Buddhism presented to Yamato', note: 'Baekje transmission by tradition' },
      { dateLabel: '589', label: 'Sui reunifies China', note: 'Next unit: Sui-Tang court societies' },
    ],
    reading: [
      ['park-korea-a-history', 'Three Kingdoms, Buddhism, Mimana debate'],
      ['brown-cambridge-history-of-japan-vol-1', 'Kofun, Yamato, peninsular migrants'],
      ['holcombe-history-of-east-asia', 'Divided China and selective adoption'],
      ['cambridge-history-of-china', 'Divided China, Buddhism, and court society, 220–589'],
    ],
  }),
  makeUnit({
    id: 'h07',
    sectionId: 'east-asia',
    title: 'Sui, Tang and East Asian court societies',
    question:
      'How did Sui-Tang reunification, administrative borrowing, Buddhist patronage, and diplomacy reshape court societies across China, Korea, and Japan?',
    summary:
      'Sui canals and reunification, Tang Chang’an cosmopolitanism, examinations, Silla unification with Tang, Nara Japan’s ritsuryō state, An Lushan rebellion, 589–907.',
    entry: {
      invitation:
        'Tang Chang’an, perhaps the world’s largest city, housed Persian merchants, Korean monks, Japanese embassies, and Sogdian musicians — capital of an empire that set East Asia’s court template.',
      whyItMatters:
        'Sui-Tang institutions — law codes, examinations, capital planning, Buddhism — were borrowed and adapted by Silla Korea and Nara Japan, creating a shared court culture that remained distinctly local.',
      shortAnswer:
        'Sui reunified China in 589, built the Grand Canal linking north and south, and fell amid Korean war failures and rebellion. Tang (618–907) built on Sui foundations: Chang’an’s gridded capital, law codes, equal-field land allocation, household registration, and expanding civil service examinations alongside aristocratic recommendation. Tang armies and diplomacy dominated Central Asia and intervened in Korea, allying with Silla to destroy Baekje and Goguryeo by 668, after which Silla unified most of the peninsula (Balhae held the north) and resisted Tang absorption. Japan’s Yamato court, after Taika reforms (645), built Nara (710) on Chang’an model, issued ritsuryō law codes, registered households, and patronized state Buddhism while aristocratic clans retained power. Buddhism flourished with pilgrims such as Xuanzang traveling to India, translation projects, and temple estates, alongside Daoism, Confucian learning, Islam, Christianity, and Zoroastrianism in cosmopolitan capitals. An Lushan rebellion (755) shattered Tang central power, beginning regional militarization.',
      canSay: [
        'Sui reunification and Grand Canal enabled Tang empire; Chang’an modeled capitals in Korea and Japan.',
        'Silla unified Korea with Tang help, then resisted Tang control; Nara Japan adopted ritsuryō codes selectively.',
        'Buddhism, examinations, law codes, and cosmopolitan trade defined court societies.',
      ],
      shouldNotClaim: [
        'That borrowing made Korea and Japan copies of Tang; local aristocracy and ritual transformed institutions.',
        'That Tang cosmopolitanism meant equality; hierarchy and xenophobia coexisted with openness.',
      ],
      sixtySeconds:
        'Sui reunified China and dug the Grand Canal; Tang Chang’an became East Asia’s cosmopolitan template. Silla used Tang alliance to unify Korea, Nara Japan borrowed law codes and capital planning, Buddhism flourished everywhere — until An Lushan rebellion broke Tang central power.',
      whereThisLands:
        'Song commercial transformation, next unit, follows Tang fragmentation.',
    },
    hours: 5,
    accelerated: false,
    period: { primary: 'P4', dateRange: '589–907' },
    prerequisites: ['h06'],
    claims: [
      { id: 'C01', claim: 'Sui reunified China, built Grand Canal, fell amid war and rebellion.' },
      { id: 'C02', claim: 'Tang Chang’an, law codes, registration, examinations structured empire.' },
      { id: 'C03', claim: 'Silla-Tang alliance destroyed Baekje and Goguryeo; Silla unified peninsula.' },
      { id: 'C04', claim: 'Nara Japan adopted ritsuryō codes, capital planning, state Buddhism.' },
      { id: 'C05', claim: 'Buddhism flourished via pilgrims, translation, temple estates.' },
      { id: 'C06', claim: 'Cosmopolitan capitals hosted merchants, monks, multiple religions.' },
      { id: 'C07', claim: 'Borrowing was selective; local aristocracies transformed institutions.' },
      { id: 'C08', claim: 'An Lushan rebellion shattered Tang central power.' },
      { id: 'C09', claim: 'Equal-field and registration tied households to tax and service.' },
    ],
    sections: {
      narrative: [
        B('Sui Wendi reunified China in 589 after centuries of division, standardized coinage and law, and began examinations; Yangdi completed Grand Canal linking Yellow and Yangtze rivers, campaigned disastrously against Goguryeo, and faced rebellion. Tang founders seized power in 618, retaining Sui institutions while presenting themselves as restoring order. Taizong’s reign consolidated frontiers and court culture.', ['C01', 'C02'], [R('cambridge-history-of-china', 'chapters on Sui-Tang founding in Sui–Tang and court societies, 589–907')], 'Reunification and canal'),
        B('Tang-Silla alliance destroyed Baekje (660) and Goguryeo (668); Tang attempted commandery rule over Korea, Silla resisted and unified territory south of the Taedong by 676, adopting Tang-style institutions with bone-rank aristocracy intact. Balhae formed in the north from Goguryeo remnants and Malgal peoples, another successor state Tang recognized diplomatically.', ['C03', 'C07'], [R('park-korea-a-history', 'chapters on Silla unification in Sui–Tang and court societies, 589–907')], 'Silla unification'),
        B('Japan’s Taika reforms (645), after Soga clan fall, proclaimed imperial ownership of land and people, household registration, and Chinese-style ministries; Taihō Code (701) codified ritsuryō law; Nara capital (710) modeled Chang’an grid with great temples such as Tōdaiji and its Great Buddha. Aristocratic clans, especially Fujiwara, captured offices within borrowed forms.', ['C04', 'C07'], [R('brown-cambridge-history-of-japan-vol-1', 'chapters on Taika and Nara')], 'Nara ritsuryō state'),
      ],
      society: [
        B('Equal-field allocation granted land to registered households in return for tax, labor, and military service, breaking down as population grew and estates accumulated. Examinations expanded meritocratic rhetoric and scholar-official careers while aristocratic families dominated high office through recommendation, marriage, and education access. Capitals concentrated officials, merchants, artisans, monks, and foreign communities under ward and market regulation.', ['C02', 'C09', 'C06'], [R('cambridge-history-of-china', 'chapters on Tang society in Sui–Tang and court societies, 589–907')], 'Land, examinations, capital'),
        B('Buddhism reached institutional height: Xuanzang’s pilgrimage to India (629–645) and translation bureau, Huayan and Chan schools forming, temple estates and lending, state protection and periodic suppression — notably 845 persecution under Wuzong. In Korea and Japan, state Buddhism protected realm and court, with great temples and monk-scholars traveling to Tang capitals.', ['C05'], [R('holcombe-history-of-east-asia', 'chapters on Tang Buddhism in Sui–Tang and court societies, 589–907')], 'Buddhism at height'),
        B('Women’s court roles varied: Wu Zetian ruled as emperor (690–705), Yang Guifei symbolized court favor blamed for rebellion, Korean queens and Japanese empresses reigned in this era. Patriarchal law and Confucian norms constrained most women while elite exceptions and Buddhist nuns carved spaces — evidence requires both levels.', ['C06'], [R('holcombe-history-of-east-asia', 'chapters on women at court')], 'Women and power'),
      ],
      evidence: [
        B('Tang law codes, census registers from Dunhuang and Turfan, examination lists, and court histories document administration in detail; Silla and Nara records — Samguk Sagi, Shoku Nihongi, wooden tablets (mokkan) — show borrowed forms in local operation. Archive richness still favors capitals and elites. A Tang register from Dunhuang shows households negotiating quotas; most villages left no such paper.', ['C02', 'C04'], [R('cambridge-history-of-china', 'chapters on Tang records in Sui–Tang and court societies, 589–907')], 'Registers and codes'),
        B('Chang’an archaeology, Nara palace and temple remains, Silla Gyeongju tombs and Bulguksa temple materialize court society. Silk Road goods, foreign coins, and religious art in capitals corroborate cosmopolitan claims, while xenophobic edicts and rebellion violence qualify openness narratives. Wooden tablets, palace remains, tombs, and temples show borrowed institutions operating locally, while foreign coins and religious art corroborate capital cosmopolitanism.', ['C06'], [R('clark-oxford-handbook-of-cities-in-world-history', 'chapters on Chang’an and capitals')], 'Capitals in material form'),
        B('Pilgrim accounts — Xuanzang, Korean and Japanese monks in Tang — document travel, translation, and religious networks from participant perspectives. Diplomatic records frame tribute hierarchy; Korean and Japanese records frame embassies as prestige and learning, not submission — same missions, opposed meanings. Silla and Japanese envoys could seek books and legitimacy at Chang’an while resisting Tang command at home.', ['C05', 'C03'], [R('park-korea-a-history', 'chapters on diplomatic records in Sui–Tang and court societies, 589–907')], 'Embassies, two meanings'),
      ],
      interpretations: [
        B('Tang cosmopolitanism is celebrated as openness and critiqued as imperial hierarchy with foreign talent subordinated. Evidence supports both: Sogdian, Persian, Korean, Japanese residents and religions flourished under Tang law that marked foreigners distinctly, and rebellion-era violence targeted them. Rebellion-era violence against foreign-associated figures shows how quickly imperial openness could turn when order broke.', ['C06'], { synthesis: 'Weighs Tang cosmopolitanism against frontier and fiscal strain in the Cambridge History of China, Park, and Brown; the combined court-society verdict is original here.' }, 'Open empire or hierarchy?'),
        B('Silla unification is read as national unification, Tang-dependent conquest, and incomplete unification excluding Balhae north. Later Korean historiography emphasizes unity; contemporary evidence shows Silla agency in expelling Tang and Balhae coexistence. Labels carry modern nation stakes. Balhae’s coexistence in the north and Silla’s expulsion of Tang control qualify any simple national-unification label for 668 to 676.', ['C03'], [R('park-korea-a-history', 'chapters on unification debate in Sui–Tang and court societies, 589–907')], 'Whose unification?'),
        B('Ritsuryō Japan is read as Chinese-model state and as aristocratic adaptation hollowing borrowed forms. Registration, codes, and capital were real; clan power, tax evasion, and estate growth limited them from early on. Implementation gap is the finding, not failure alone. Japan and Korea took Chinese codes and bent them around hereditary aristocracies the codes were meant to discipline.', ['C04', 'C07'], { synthesis: 'Weighs ritsuryō model-state claims against aristocratic adaptation in Brown, Park, and Holcombe; the implementation-gap verdict is this unit’s.' }, 'Model state or adaptation?'),
      ],
      limits: [
        B('P4 spans 500–1500; this unit takes 589–907, with Korea and Japan chronologies diverging after. Vietnam under Tang rule, Tibet’s empire, and steppe Turks and Uyghurs shape the story at edges treated lightly. Tang-ruled Vietnam, Tibet’s empire, and Turk and Uyghur steppe powers shaped Sui and Tang choices even where this unit treats them at the edges.', ['C01'], [R('holcombe-history-of-east-asia', 'chapters on chronology in Sui–Tang and court societies, 589–907')], 'Chronology note'),
        B('Census, tax, and casualty figures carry administrative and rhetorical distortion; commoner and foreign resident voices are mediated. Strong claims concern institutions; weak claims concern lived cosmopolitan experience. Registers measure taxable households and state reach, so lived cosmopolitan experience in provinces and ports remains thinner than capital evidence suggests.', ['C06', 'C09'], [R('cambridge-history-of-china', 'chapters on evidence limits for Sui–Tang and court societies, 589–907')], 'Honest limits'),
      ],
    },
    cards: [
      { id: 'h07-card-1', front: 'What did Sui build besides reunification?', back: 'Grand Canal linking Yellow and Yangtze, standardized law and coinage, early examinations — foundations Tang retained.', claimIds: ['C01'], refs: [R('cambridge-history-of-china', 'chapters on Sui in Sui–Tang and court societies, 589–907')] },
      { id: 'h07-card-2', front: 'How did Silla unify Korea?', back: 'Tang alliance destroyed Baekje and Goguryeo by 668; Silla then resisted Tang commanderies, unifying south by 676.', claimIds: ['C03'], refs: [R('park-korea-a-history', 'chapters on Silla unification in Sui–Tang and court societies, 589–907')] },
      { id: 'h07-card-3', front: 'What were Taika reforms and ritsuryō?', back: '645 proclamation of imperial land and people; Taihō Code 701 codified Chinese-style law and ministries in Nara Japan.', claimIds: ['C04'], refs: [R('brown-cambridge-history-of-japan-vol-1', 'chapters on ritsuryo in Sui–Tang and court societies, 589–907')] },
      { id: 'h07-card-4', front: 'Who was Xuanzang?', back: 'Tang monk pilgrim to India 629–645; translation bureau transformed Chinese Buddhism.', claimIds: ['C05'], refs: [R('holcombe-history-of-east-asia', 'chapters on Xuanzang in Sui–Tang and court societies, 589–907')] },
      { id: 'h07-card-5', front: 'What was equal-field allocation?', back: 'Land granted to registered households for tax and labor and military service; eroded by population growth and estates.', claimIds: ['C09'], refs: [R('cambridge-history-of-china', 'chapters on equal-field in Sui–Tang and court societies, 589–907')] },
      { id: 'h07-card-6', front: 'Who was Wu Zetian?', back: 'Ruler as emperor 690–705, exceptional female sovereignty within patriarchal court order.', claimIds: ['C06'], refs: [R('holcombe-history-of-east-asia', 'chapters on Wu Zetian in Sui–Tang and court societies, 589–907')] },
      { id: 'h07-card-7', front: 'What did An Lushan rebellion (755) change?', back: 'Shattered Tang central power, began regional militarization despite dynastic survival to 907.', claimIds: ['C08'], refs: [R('cambridge-history-of-china', 'chapters on An Lushan in Sui–Tang and court societies, 589–907')] },
      { id: 'h07-card-8', front: 'Why is borrowing not copying?', back: 'Bone-rank, Fujiwara clan power, local ritual transformed Tang forms in Silla and Nara implementation.', claimIds: ['C07'], refs: [R('park-korea-a-history', 'chapters on adaptation in Sui–Tang and court societies, 589–907')] },
    ],
    quiz: [
      { id: 'h07-q1', question: 'The Grand Canal primarily linked…', options: ['Yellow and Yangtze river systems', 'Chang’an to Korea, supplying Tang armies campaigning on the peninsula', 'the Silk Road to the sea', 'Nara to Kyoto, linking Japan’s successive imperial capitals'], correct: 0, explanation: 'Sui canal integrated north-south grain transport.', claimIds: ['C01'], refs: [R('cambridge-history-of-china', 'chapters on canal in Sui–Tang and court societies, 589–907')] },
      { id: 'h07-q2', question: 'Silla unified most of Korea by…', options: ['defeating Tang alone first', 'Tang alliance, then resisting Tang absorption', 'Japanese invasion destroying Goguryeo and Baekje on Silla’s behalf', 'Mongol help, with Yuan armies expelling Tang garrisons'], correct: 1, explanation: 'Alliance destroyed rivals; Silla expelled Tang control.', claimIds: ['C03'], refs: [R('park-korea-a-history', 'chapters on Silla in Sui–Tang and court societies, 589–907')] },
      { id: 'h07-q3', question: 'Nara capital (710) was modeled on…', options: ['Baghdad, whose circular plan Nara’s builders copied', 'Delhi, whose Sultanate palace-city inspired Japan’s new capital', 'Chang’an grid adapted with ministries', 'Seoul, the later Joseon capital modeled on Chinese planning'], correct: 2, explanation: 'Grid, ministries, temples adapted Tang template.', claimIds: ['C04'], refs: [R('brown-cambridge-history-of-japan-vol-1', 'chapters on Nara in Sui–Tang and court societies, 589–907')] },
      { id: 'h07-q4', question: 'Tang examinations…', options: ['began under Song, when examinations replaced aristocratic recruitment entirely', 'abolished the aristocracy by opening office to every examination graduate', 'were for monks only, testing candidates on Buddhist sutra commentary', 'expanded meritocratic recruitment alongside aristocratic dominance'], correct: 3, explanation: 'Merit rhetoric and family advantage coexisted.', claimIds: ['C02'], refs: [R('cambridge-history-of-china', 'chapters on examinations in Sui–Tang and court societies, 589–907')] },
      { id: 'h07-q5', question: 'An Lushan rebellion began in…', options: ['755, shattering Tang central power and beginning regional militarization', '618, the year Tang was founded', '845, when Emperor Wuzong suppressed Buddhism and closed monasteries', '907, when the last Tang emperor abdicated and the dynasty ended'], correct: 0, explanation: '755 rebellion shattered central power.', claimIds: ['C08'], refs: [R('cambridge-history-of-china', 'chapters on An Lushan in Sui–Tang and court societies, 589–907')] },
      { id: 'h07-q6', question: 'Tang cosmopolitanism coexisted with…', options: ['legal equality for foreigners in courts and markets', 'hierarchy marking foreigners distinctly', 'absence of Buddhism, which Tang emperors banned', 'closed borders that excluded foreign merchants'], correct: 1, explanation: 'Openness within imperial hierarchy.', claimIds: ['C06'], refs: [R('cambridge-history-of-china', 'chapters on cosmopolitanism in Sui–Tang and court societies, 589–907')] },
    ],
    prompts: [
      {
        id: 'h07-p1',
        title: 'Cross-region comparison: Chang’an, Gyeongju, Nara as court capitals',
        promptKind: 'cross-region',
        scenario:
          'Compare Tang Chang’an, Silla Gyeongju, and Nara as planned capitals: layout, institutions, Buddhism, foreign presence, aristocracy. What traveled, what transformed, and why?',
        clarifying: ['Which features were directly modeled?', 'How did local aristocracy reshape capital institutions?'],
        outline: ['Sketch each capital', 'Compare layout and institutions', 'Compare Buddhism and foreign presence', 'Assess aristocratic adaptation', 'Draw conclusions on borrowing'],
        claimIds: ['C02', 'C03', 'C04', 'C07'],
        refs: [R('clark-oxford-handbook-of-cities-in-world-history', 'chapters on East Asian capitals')],
        rubricSourceIds: ['cambridge-history-of-china', 'park-korea-a-history'],
        criteria: {
          steelman: 'States template-diffusion reading at full strength — full credit states the Chang’an template copied by Gyeongju and Nara in terms its proponents would recognise, with its best evidence named',
          concession: 'Concedes direct modeling of grid and codes and temples, specifically capital-centred archives favouring courts over provinces, and lets that concession narrow the conclusion rather than decorating it',
          answer: 'Compares capitals across layout and institutions and society — full credit requires comparing aristocratic power in Chang’an, Gyeongju, and Nara, not only layout',
          sources: 'Uses archaeology and records from all three, tying each load-bearing claim to grid plans, ministries, codes, bone-rank, uji, and Fujiwara power and stating who produced each source and why',
          limits: 'Notes preservation and excavation differences — capital-centred archives favouring courts over provinces — rather than offering generic caution about incomplete evidence',
          noOverclaim: 'Avoids copy and original hierarchy; figures stay as ranges with period and category stated, and inference is marked where capital-centred archives favouring courts over provinces is concerned',
          tone: 'Compares symmetrically, treating Tang, Silla, and Yamato courts and aristocracies as historical actors with reasons, without caricature, euphemism, or present-day slogans',
          nextStep: 'Names later capital developments testing conclusions — tracing codes and grids against aristocratic structure in each capital — with the result that would change the answer stated in advance',
        },
        modelAnswer: {
          steelman: 'Grid plans, ministries, law codes, state temples, and examination ideals demonstrably traveled from Chang’an outward. Grids, ministries, and codes demonstrably travelled, so transformation must be located in how aristocracies used them.',
          answer: 'Gyeongju kept bone-rank aristocracy and Silla ritual; Nara kept uji and Fujiwara power and imperial clan politics; Chang’an itself hosted foreign communities under distinct law. Borrowing served local legitimacy competitions, transforming institutions in use. Aristocratic structure is what transformed the template: Silla bone-rank, Yamato uji and Fujiwara power, and Tang bureaucratic aristocracy each used grid, codes, and temples for different legitimacy contests. The capitals therefore look alike in plan while distributing power differently in practice.',
          limits: 'Excavation intensity differs; wooden architecture survives unevenly. The concrete limit is capital-centred archives favouring courts over provinces, so claims depending on it stay provisional and ranged.',
          tone: 'Shared template, distinct courts. Later Heian and Kaifeng developments test adaptation argument. Borrowing for legitimacy is treated as political skill in all three courts.',
        },
      },
      {
        id: 'h07-p2',
        title: 'Conflicting interpretations: Tang cosmopolitanism',
        promptKind: 'conflicting-interpretations',
        scenario:
          'Evaluate Tang cosmopolitanism as openness versus imperial hierarchy, using foreign residents, religions, law, rebellion violence, and court culture.',
        clarifying: ['Who benefited from openness, and who was marked foreign?', 'How did 755 change treatment of foreigners?'],
        outline: ['State both readings fairly', 'Examine residents and religions', 'Examine law and hierarchy', 'Assess rebellion-era violence', 'Reach weighted judgment'],
        claimIds: ['C06', 'C08'],
        refs: [R('cambridge-history-of-china', 'chapters on cosmopolitanism in Sui–Tang and court societies, 589–907')],
        rubricSourceIds: ['cambridge-history-of-china', 'holcombe-history-of-east-asia'],
        criteria: {
          steelman: 'Presents openness reading at full strength — full credit states Tang cosmopolitanism as openness without hierarchy in terms its proponents would recognise, with its best evidence named',
          concession: 'Concedes real diversity of residents and religions, specifically Chang’an evidence that may not describe frontier or provincial practice, and lets that concession narrow the conclusion rather than decorating it',
          answer: 'Tests readings against law, culture, violence — full credit requires testing openness against foreigner law, tribute hierarchy, and rebellion violence',
          sources: 'Uses records, archaeology, foreign accounts, tying each load-bearing claim to foreign communities, Tang law on foreigners, tribute diplomacy, and An Lushan violence and stating who produced each source and why',
          limits: 'Notes capital bias in evidence — Chang’an evidence that may not describe frontier or provincial practice — rather than offering generic caution about incomplete evidence',
          noOverclaim: 'Avoids modern multicultural analogy unqualified; figures stay as ranges with period and category stated, and inference is marked where Chang’an evidence that may not describe frontier or provincial practice is concerned',
          tone: 'Judges empire without nostalgia or dismissal, treating Persian, Sogdian, Korean, and Japanese residents of Chang’an as historical actors with reasons, without caricature, euphemism, or present-day slogans',
          nextStep: 'Names provincial evidence refining picture — comparing legal status and violence against foreign residents across reigns — with the result that would change the answer stated in advance',
        },
        modelAnswer: {
          steelman: 'Persian merchants, Sogdian musicians, Korean and Japanese monks, Islam, Christianity, Zoroastrianism in Chang’an show remarkable openness. The diversity of Chang’an — merchants, monks, and multiple religions — was remarkable by any contemporary standard.',
          answer: 'Tang law marked foreigners, tribute hierarchy ordered diplomacy, and An Lushan-era violence targeted foreign-associated figures such as Yang Guifei’s circle. Cosmopolitanism was imperial: diversity welcomed under hierarchy, vulnerable when order broke. Law and violence test the openness claim: foreign residents were governed as distinct categories, tribute ordered diplomacy hierarchically, and rebellion turned foreign association into danger. Tang cosmopolitanism was real diversity inside an imperial order, not equality among cultures.',
          limits: 'Capital evidence over-represents openness versus provinces and frontiers. The concrete limit is Chang’an evidence that may not describe frontier or provincial practice, so claims depending on it stay provisional and ranged.',
          tone: 'Open empire, unequal terms — both clauses needed. Provincial port records would refine balance. Openness under hierarchy is stated precisely, neither celebrated nor dismissed.',
        },
      },
    ],
    map: {
      title: 'Sui-Tang East Asian court world',
      dateLabel: '589–907 (schematic)',
      caveat:
        'Tribute and diplomatic reach exceeded direct rule; Silla and Japan remained independent courts borrowing selectively.',
      places: [
        { name: 'Chang’an', note: 'Tang cosmopolitan capital', certainty: 'attested' },
        { name: 'Luoyang', note: 'Eastern capital, Grand Canal hub', certainty: 'attested' },
        { name: 'Gyeongju', note: 'Silla capital, Bulguksa temple', certainty: 'attested' },
        { name: 'Nara', note: 'Japanese ritsuryō capital, Tōdaiji', certainty: 'attested' },
        { name: 'Dunhuang', note: 'Silk Road garrison and Buddhist caves', certainty: 'attested' },
        { name: 'Balhae', note: 'Northern successor state', certainty: 'approximate' },
      ],
      routes: [
        { from: 'Chang’an', to: 'Gyeongju / Nara', note: 'Embassies, monks, texts, goods' },
        { from: 'Luoyang', to: 'Yangtze delta', note: 'Grand Canal grain transport' },
      ],
      refs: [R('holcombe-history-of-east-asia', 'chapters on court world geography')],
    },
    timeline: [
      { dateLabel: '589', label: 'Sui reunifies China', note: 'Grand Canal construction follows' },
      { dateLabel: '618', label: 'Tang founded', note: 'Chang’an empire expands' },
      { dateLabel: '645', label: 'Taika reforms in Japan', note: 'Ritsuryō state building begins' },
      { dateLabel: '668–676', label: 'Silla unification', note: 'Baekje and Goguryeo fall; Tang resisted' },
      { dateLabel: '710', label: 'Nara capital', note: 'Chang’an-modeled court city' },
      { dateLabel: '755', label: 'An Lushan rebellion', note: 'Tang central power shatters' },
    ],
    reading: [
      ['cambridge-history-of-china', 'Sui-Tang institutions, society, cosmopolitanism'],
      ['park-korea-a-history', 'Silla unification and adaptation'],
      ['brown-cambridge-history-of-japan-vol-1', 'Taika, ritsuryō, Nara'],
      ['holcombe-history-of-east-asia', 'Tang Buddhism, pilgrims, and court societies'],
    ],
  }),
  makeUnit({
    id: 'h08',
    sectionId: 'east-asia',
    title: 'Song China and transformations in commerce',
    question:
      'How did Song urban growth, printing, examination government, maritime exchange, and household economies transform Chinese society?',
    summary:
      'Song reunification, Kaifeng and Hangzhou commercial cities, paper money, printing, Neo-Confucianism, maritime trade, Goryeo and Heian parallels, Jurchen conquest and Southern Song, 907–1279.',
    entry: {
      invitation:
        'Song Hangzhou had restaurants, bookshops, paper money, and night markets; printed books carried examination candidates’ hopes and merchants’ contracts across a commercial empire.',
      whyItMatters:
        'Song transformations — markets, print, urbanization, maritime trade — anticipate early modern economies and test Great Divergence debates about why industrialization later occurred in Europe, not China.',
      shortAnswer:
        'After Tang fragmentation and Five Dynasties, Song reunified much of China in 960, ruling first from Kaifeng, then, after Jurchen Jin conquered the north in 1127, from Hangzhou as Southern Song. Government relied on civil bureaucracy recruited increasingly by examinations, detailed law and fiscal administration, and standing armies that nevertheless struggled against Liao, Western Xia, and Jin steppe and dynastic rivals, buying peace with tribute payments. Commerce transformed society: paper money, credit instruments, maritime trade through Guangzhou and Quanzhou to Southeast Asia and the Indian Ocean, specialized production in porcelain, silk, tea, and iron, and cities with markets, restaurants, and entertainment quarters. Woodblock printing spread classics, examination aids, medical and agricultural manuals, and commercial literature. Neo-Confucian thinkers such as Zhu Xi systematized moral philosophy that became examination orthodoxy. Households combined farming with sideline production, tenancy, and market dependence; women’s property and labor roles shifted with commercialization and Neo-Confucian family norms. Mongol conquest ended Song in 1279.',
      canSay: [
        'Song government combined examination bureaucracy, fiscal administration, and tribute diplomacy with northern rivals.',
        'Paper money, printing, maritime trade, and commercial cities transformed household economies.',
        'Neo-Confucianism became examination orthodoxy shaping family and state norms.',
      ],
      shouldNotClaim: [
        'That Song was proto-capitalist in a simple linear path to industrialization.',
        'That military weakness meant economic and cultural decline; Southern Song flourished commercially.',
      ],
      sixtySeconds:
        'Song China governed through examinations and fiscal bureaucracy, paid tribute to northern rivals, and presided over commercial revolution: paper money, printing, maritime trade, great cities. Jurchen conquest pushed it south to Hangzhou, where commerce and Neo-Confucian culture flourished until Mongol conquest.',
      whereThisLands:
        'Mongol Yuan, Ming restoration, Korean dynastic change, and Japanese warrior rule are next.',
    },
    hours: 5,
    accelerated: true,
    period: { primary: 'P4', dateRange: '907–1279' },
    prerequisites: [],
    claims: [
      { id: 'C01', claim: 'Song reunified China; Jurchen conquest created Southern Song.' },
      { id: 'C02', claim: 'Examination bureaucracy and fiscal administration structured government.' },
      { id: 'C03', claim: 'Paper money, credit, maritime trade expanded commerce.' },
      { id: 'C04', claim: 'Printing spread classics, manuals, commercial literature.' },
      { id: 'C05', claim: 'Zhu Xi’s Neo-Confucian synthesis later became examination orthodoxy under Yuan and Ming.' },
      { id: 'C06', claim: 'Households combined farming, sidelines, tenancy, market dependence.' },
      { id: 'C07', claim: 'Tribute diplomacy managed Liao, Western Xia, Jin rivals.' },
      { id: 'C08', claim: 'Urban growth brought markets, entertainment, specialized production.' },
      { id: 'C09', claim: 'Mongol conquest ended Song in 1279.' },
    ],
    sections: {
      narrative: [
        B('Song Taizu reunified core China from 960, centralizing military command under civil officials to prevent warlord fragmentation. Kaifeng became a commercial capital on canal networks. Liao Khitan and Western Xia Tangut states held the north and northwest; Song paid annual tribute in silver and silk for peace after 1005, a pragmatic fiscal-military bargain debated by contemporaries and historians.', ['C01', 'C07'], [R('cambridge-history-of-china', 'chapters on Song founding in Song China and commerce, 907–1279')], 'Reunification with rivals'),
        B('Reformers such as Wang Anshi (1070s) attempted state loans, militia, and fiscal restructuring against conservative opposition — factional politics that defined Song court debate. Jurchen Jin destroyed Liao, then captured Kaifeng and emperors in 1127; Southern Song re-established at Hangzhou, developing navy, maritime customs revenue, and Yangtze defense while negotiating tribute peace with Jin.', ['C01', 'C03'], [R('cambridge-history-of-china', 'chapters on reforms and Southern Song')], 'Reform, conquest, southern court'),
        B('Goryeo Korea and Heian and Kamakura Japan developed in Song’s commercial orbit: Goryeo celadon, printing (including metal movable type experiments), and Buddhist canon projects; Japanese estates, warrior emergence, and trade with Song merchants at Hakata. Regional interaction continued through trade and monks more than Tang-style court borrowing.', ['C03', 'C04'], [R('park-korea-a-history', 'chapters on Goryeo and Song trade')], 'Regional commercial orbit'),
      ],
      society: [
        B('Cities such as Kaifeng and Hangzhou held markets beyond ward restrictions, restaurants, teahouses, entertainment, guilds, and migrant labor. Specialized production — Jingdezhen porcelain, Suzhou silk, Fujian tea, ironworks — supplied domestic and export markets. Paper money (jiaozi) originated in Sichuan merchant receipts, becoming state currency with inflationary episodes.', ['C08', 'C03'], [R('clark-oxford-handbook-of-cities-in-world-history', 'chapters on Song cities in Song China and commerce, 907–1279')], 'Commercial cities'),
        B('Examinations recruited officials through classics mastery, expanding scholar-gentry families who combined land, office, education, and local leadership. Printing lowered book costs, spread examination aids and family instructions, and enabled commercial publishing. Literacy expanded among merchants and some women without becoming universal. Printed primers and examination essays widened reading; most farmers still met texts through officials and storytellers.', ['C02', 'C04'], [R('cambridge-history-of-china', 'chapters on examinations and print')], 'Examinations and print'),
        B('Households diversified: tenant farmers, owner-cultivators, sideline silk and tea production, wage labor, migration to cities. Neo-Confucian family norms emphasized patrilineal descent, widow chastity, and ancestral rites, while women held property, managed households, and worked in textile production — norms and practice diverging by class and region.', ['C06', 'C05'], [R('holcombe-history-of-east-asia', 'chapters on Song households in Song China and commerce, 907–1279')], 'Households and norms'),
      ],
      evidence: [
        B('Song records are abundant: court histories, local gazetteers, contracts, tax registers, examination lists, merchant manuals, and archaeological shipwrecks with porcelain cargoes. Abundance creates selection problems — literati perspectives dominate, merchant and peasant voices mediated. Quantitative claims require source criticism of fiscal categories. Song tax figures count registered households and land, categories officials could manipulate or miss entirely.', ['C02', 'C03'], [R('cambridge-history-of-china', 'chapters on Song sources in Song China and commerce, 907–1279')], 'Abundant, biased archives'),
        B('Printing evidence — surviving editions, colophons, book prices, library catalogues — tracks knowledge spread. Maritime archaeology and customs records document trade volumes and routes to Southeast Asia and Indian Ocean, corroborating texts on Guangzhou and Quanzhou foreign communities. Shipwreck cargoes and customs records corroborate porcelain, silk, and tea exports through Guangzhou and Quanzhou to Southeast Asia and the Indian Ocean.', ['C04', 'C03'], [R('holcombe-history-of-east-asia', 'chapters on print and maritime evidence')], 'Books and shipwrecks'),
        B('Paintings such as Along the River During Qingming Festival depict Kaifeng commerce in idealized detail — evidence for urban imagination and material culture, not photographic record. Reading image against tax and market records distinguishes representation from enumeration. Tax and market records must check the painting’s idealized commerce before it can support claims about Kaifeng’s economy.', ['C08'], [R('clark-oxford-handbook-of-cities-in-world-history', 'chapters on urban imagery in Song China and commerce, 907–1279')], 'Painting the city'),
      ],
      interpretations: [
        B('Song commercial revolution is read as early modern breakthrough, as state-managed market expansion, and as regionally uneven transformation. Paper money, print, urbanization, and maritime trade support breakthrough language; agrarian majority, fiscal extraction, and technology diffusion limits qualify linear modernization. Paper money, print, urban markets, and maritime trade were transformative, while the agrarian majority and fiscal extraction limit linear modernization claims.', ['C03', 'C08'], { synthesis: 'Weighs Song commercial-revolution claims against fiscal-military limits in the Cambridge History of China and Pomeranz; the contingent, non-teleological judgment combines both.' }, 'Commercial revolution?'),
        B('Great Divergence debates ask why industrialization occurred in Britain not Song and Jiangnan China: coal location, colonies, labor costs, institutions, and state capacity are weighed. Pomeranz argues comparable commercialization into 18th century, divergence late and contingent — Song evidence anchors long-run comparison without teleology. Song markets show commercial sophistication without guaranteeing later industrialisation; contingency is the point.', ['C03', 'C06'], [R('pomeranz-great-divergence', 'chapters on divergence debate in Song China and commerce, 907–1279')], 'Why not industrial Song?'),
        B('Song military weakness is read as civil-over-military institutional choice, fiscal constraint, and steppe cavalry advantage. Tribute payments were cheaper than war and sustained peace for commerce; Southern Song naval and fiscal adaptation prolonged survival against Jin and Mongols for 150 years. Tribute cost a fraction of sustained war and bought peace for commerce, while Southern Song naval and fiscal adaptation prolonged survival for a century and a half.', ['C07', 'C01'], { synthesis: 'Weighs tribute-as-weakness against tribute-as-bargain in the Cambridge History of China; the costed judgment is original here.' }, 'Weakness or bargain?'),
      ],
      limits: [
        B('The period frame contains Song whole; Goryeo and Heian parallels run on distinct chronologies. Northern China under Liao and Jin, Tibet, and steppe states are treated as rivals and neighbors, not Song interior — a framing choice to state. Liao and Jin ruled the north as rival dynasties, so Song history cannot be written as if the empire’s claimed territory were its governed territory.', ['C07'], [R('holcombe-history-of-east-asia', 'chapters on chronology in Song China and commerce, 907–1279')], 'Chronology note'),
        B('Income, urbanization, and literacy estimates vary widely; women’s and peasant experience mediated by literati. Strong claims concern institutions and commerce; weak claims concern exact living standards. Literati sources mediate peasant and women’s experience, and income or literacy estimates depend on definitions that must be stated with the figures.', ['C06', 'C08'], [R('pomeranz-great-divergence', 'chapters on evidence limits for Song China and commerce, 907–1279')], 'Honest limits'),
      ],
    },
    cards: [
      { id: 'h08-card-1', front: 'What happened in 1127?', back: 'Jurchen Jin captured Kaifeng and Song emperors; Southern Song re-established at Hangzhou.', claimIds: ['C01'], refs: [R('cambridge-history-of-china', 'chapters on 1127 in Song China and commerce, 907–1279')] },
      { id: 'h08-card-2', front: 'How did Song recruit officials?', back: 'Increasingly by examinations in classics, expanding scholar-gentry alongside aristocratic and family advantage.', claimIds: ['C02'], refs: [R('cambridge-history-of-china', 'chapters on examinations in Song China and commerce, 907–1279')] },
      { id: 'h08-card-3', front: 'Where did paper money originate?', back: 'Sichuan merchant receipts (jiaozi), becoming state currency with inflationary episodes.', claimIds: ['C03'], refs: [R('holcombe-history-of-east-asia', 'chapters on paper money in Song China and commerce, 907–1279')] },
      { id: 'h08-card-4', front: 'What did printing spread?', back: 'Classics, examination aids, medical and agricultural manuals, commercial literature — lowering book costs.', claimIds: ['C04'], refs: [R('cambridge-history-of-china', 'chapters on printing in Song China and commerce, 907–1279')] },
      { id: 'h08-card-5', front: 'Who was Zhu Xi?', back: 'Neo-Confucian systematizer whose commentaries became examination orthodoxy shaping family and state norms.', claimIds: ['C05'], refs: [R('holcombe-history-of-east-asia', 'chapters on Zhu Xi in Song China and commerce, 907–1279')] },
      { id: 'h08-card-6', front: 'How did Song manage northern rivals?', back: 'Tribute payments in silver and silk, diplomacy, fortification, navy — fiscal bargain cheaper than constant war.', claimIds: ['C07'], refs: [R('cambridge-history-of-china', 'chapters on tribute in Song China and commerce, 907–1279')] },
      { id: 'h08-card-7', front: 'Name Song maritime ports and exports.', back: 'Guangzhou, Quanzhou; porcelain, silk, tea, iron to Southeast Asia and Indian Ocean.', claimIds: ['C03'], refs: [R('holcombe-history-of-east-asia', 'chapters on maritime trade in Song China and commerce, 907–1279')] },
      { id: 'h08-card-8', front: 'What is the Great Divergence question?', back: 'Why industrialization occurred in Britain not commercialized China; Pomeranz argues late, contingent divergence.', claimIds: ['C03', 'C06'], refs: [R('pomeranz-great-divergence', 'chapters on divergence in Song China and commerce, 907–1279')] },
    ],
    quiz: [
      { id: 'h08-q1', question: 'Southern Song capital was…', options: ['Kaifeng, which remained the Song capital', 'Chang’an, restored as capital after the rebellion', 'Hangzhou', 'Nanjing, where the court settled permanently'], correct: 2, explanation: 'After 1127 court re-established at Hangzhou.', claimIds: ['C01'], refs: [R('cambridge-history-of-china', 'chapters on Hangzhou in Song China and commerce, 907–1279')] },
      { id: 'h08-q2', question: 'Song paper money began as…', options: ['temple notes issued by monasteries to pilgrims traveling between shrines', 'Korean imports adopted by Song merchants trading through Quanzhou', 'imperial decree only, with no commercial instruments preceding state issue', 'Sichuan merchant receipts before the state took over issuing paper currency'], correct: 3, explanation: 'Jiaozi originated commercially, then state issued.', claimIds: ['C03'], refs: [R('holcombe-history-of-east-asia', 'chapters on jiaozi in Song China and commerce, 907–1279')] },
      { id: 'h08-q3', question: 'Examinations primarily tested…', options: ['Confucian classics mastery', 'Buddhist sutras only, testing monks for appointment to temple office', 'merchant accounting, required for officials managing maritime trade revenue', 'military archery, which determined promotion'], correct: 0, explanation: 'Classics recruitment expanded scholar-gentry.', claimIds: ['C02'], refs: [R('cambridge-history-of-china', 'chapters on examinations in Song China and commerce, 907–1279')] },
      { id: 'h08-q4', question: 'Tribute payments to Liao and Jin were…', options: ['sign of no army, since Song had disbanded its forces', 'fiscal bargain sustaining peace and commerce cheaper than war against Liao', 'trade profits returned by Liao and Jin merchants to Song markets', 'religious offerings presented at border temples to secure Heaven’s favor'], correct: 1, explanation: 'Cheaper than war, debated contemporaneously.', claimIds: ['C07'], refs: [R('cambridge-history-of-china', 'chapters on tribute in Song China and commerce, 907–1279')] },
      { id: 'h08-q5', question: 'Neo-Confucian orthodoxy is associated with…', options: ['Wang Anshi, whose New Policies restructured Song finance and militias', 'Xuanzang, the Tang pilgrim who translated Buddhist sutras', 'Zhu Xi whose synthesis later became examination orthodoxy', 'An Lushan, whose rebellion shattered Tang central power'], correct: 2, explanation: 'Zhu Xi synthesis became examination standard.', claimIds: ['C05'], refs: [R('holcombe-history-of-east-asia', 'chapters on Zhu Xi in Song China and commerce, 907–1279')] },
      { id: 'h08-q6', question: 'Song ended in 1279 by…', options: ['Japanese invasion launched', 'Jurchen conquest, which destroyed Northern Song and captured its emperors', 'peasant rebellion alone, without foreign invasion or dynastic collapse', 'Mongol conquest after decades of war against Jin and Song'], correct: 3, explanation: 'Mongols completed conquest after decades of war.', claimIds: ['C09'], refs: [R('cambridge-history-of-china', 'chapters on fall of Song')] },
    ],
    prompts: [
      {
        id: 'h08-p1',
        title: 'Cross-region comparison: Song commerce and Indian Ocean trade',
        promptKind: 'cross-region',
        scenario:
          'Compare Song maritime commerce with Indian Ocean trade centered on South and Southeast Asian ports. How did state fiscal policy, merchant organization, and goods shape each system, and how were they connected?',
        clarifying: ['What did states tax, monopolize, or protect?', 'Which goods and commodities linked the systems?'],
        outline: ['Sketch Song maritime system', 'Sketch Indian Ocean system', 'Compare state-merchant relations', 'Trace connections and goods', 'Draw conclusions'],
        claimIds: ['C03', 'C08'],
        refs: [R('pomeranz-great-divergence', 'chapters on maritime commerce compared')],
        rubricSourceIds: ['cambridge-history-of-china', 'pomeranz-great-divergence'],
        criteria: {
          steelman: 'States Song exceptionalism reading fairly — full credit states Song maritime trade as uniquely modern in terms its proponents would recognise, with its best evidence named',
          concession: 'Concedes Song fiscal and maritime sophistication, specifically richer Song fiscal records biasing comparison toward the state, and lets that concession narrow the conclusion rather than decorating it',
          answer: 'Compares policy, merchants, goods, connections — full credit requires contrasting Song customs finance with diaspora-organized Indian Ocean trade, carried by customs revenue, paper money, Quanzhou and Guangzhou, and Indian Ocean diasporas rather than by general claims about the period',
          sources: 'Uses customs, shipwreck, textual evidence, tying each load-bearing claim to customs revenue, paper money, Quanzhou and Guangzhou, and Indian Ocean diasporas and stating who produced each source and why',
          limits: 'Notes volume estimate uncertainty — richer Song fiscal records biasing comparison toward the state — rather than offering generic caution about incomplete evidence',
          noOverclaim: 'Avoids proto-capitalist teleology; figures stay as ranges with period and category stated, and inference is marked where richer Song fiscal records biasing comparison toward the state is concerned',
          tone: 'Compares symmetrically, treating Song officials, Chinese merchants, and Indian Ocean diasporas as historical actors with reasons, without caricature, euphemism, or present-day slogans',
          nextStep: 'Names Mongol-era changes testing conclusions — comparing Song customs with diaspora-organised Indian Ocean exchange — with the result that would change the answer stated in advance',
        },
        modelAnswer: {
          steelman: 'Paper money, customs revenue, navy, and porcelain exports make Song look uniquely commercial-modern. Paper money, a standing navy, and porcelain exports do make Song commerce look distinctively state-backed.',
          answer: 'Indian Ocean ports under varied states moved textiles, spices, horses through merchant diasporas with less fiscal centralization. Systems connected via Quanzhou-Guangzhou to Southeast Asia and India; Song state taxed and protected trade more directly, diaspora merchants organized Indian Ocean exchange more autonomously. Fiscal structure distinguishes the systems: Song customs and monopolies drew maritime trade into state revenue, while Indian Ocean exchange relied more heavily on merchant diasporas negotiating with many ports. The connection through Quanzhou, Guangzhou, and Southeast Asian ports made them one trading world with different state-merchant bargains.',
          limits: 'Trade volumes estimated from customs and shipwrecks, not complete series. The concrete limit is richer Song fiscal records biasing comparison toward the state, so claims depending on it stay provisional and ranged.',
          tone: 'Connected systems, different state-merchant bargains. Mongol unification later rewired both. Two connected systems are compared by fiscal structure, not ranked by modernity.',
        },
      },
      {
        id: 'h08-p2',
        title: 'Conflicting interpretations: Song military weakness or fiscal bargain?',
        promptKind: 'conflicting-interpretations',
        scenario:
          'Evaluate Song tribute diplomacy and civil-over-military institutions as weakness versus rational fiscal bargain, using Liao and Jin relations, reform debates, and Southern Song survival.',
        clarifying: ['What did tribute cost versus war?', 'How did civil control affect military effectiveness?'],
        outline: ['State both readings fairly', 'Examine tribute costs and peace duration', 'Examine military organization', 'Assess Southern Song adaptation', 'Reach weighted judgment'],
        claimIds: ['C01', 'C02', 'C07'],
        refs: [R('cambridge-history-of-china', 'chapters on Song military debate')],
        rubricSourceIds: ['cambridge-history-of-china', 'holcombe-history-of-east-asia'],
        criteria: {
          steelman: 'Presents weakness reading at full strength — full credit states civil control and tribute as Song weakness in terms its proponents would recognise, with its best evidence named',
          concession: 'Concedes territorial loss and 1127 catastrophe, specifically court debates that framed every payment as humiliation or prudence, and lets that concession narrow the conclusion rather than decorating it',
          answer: 'Tests readings against costs, peace, survival — full credit requires comparing tribute costs with war costs and Southern Song survival',
          sources: 'Uses fiscal and military records critically, tying each load-bearing claim to tribute costs against war costs, Liao peace, Southern Song navy, and 1127 and stating who produced each source and why',
          limits: 'Notes counterfactual war costs unknown — court debates that framed every payment as humiliation or prudence — rather than offering generic caution about incomplete evidence',
          noOverclaim: 'Avoids civilizational decline narrative; figures stay as ranges with period and category stated, and inference is marked where court debates that framed every payment as humiliation or prudence is concerned',
          tone: 'Judges strategy without hindsight bias, treating Song emperors, civil officials, and frontier armies as historical actors with reasons, without caricature, euphemism, or present-day slogans',
          nextStep: 'Names Mongol war evidence testing judgment — costing tribute against campaigning across the Liao and Jin wars — with the result that would change the answer stated in advance',
        },
        modelAnswer: {
          steelman: 'Loss of north, emperors captured, tribute humiliation, and civil officials commanding armies look like institutional weakness. Emperors captured in 1127 is a catastrophe no cost calculation should minimise.',
          answer: 'Tribute cost fraction of war, bought century of peace and commerce with Liao; Southern Song navy and fiscal adaptation survived Jin 150 years. Civil control prevented warlordism at effectiveness cost. Bargain with real downside, not simple weakness. Cost comparison is the test: tribute payments were a small fraction of campaigning costs and bought decades of peace and trade with Liao, while civil control prevented military usurpation. The 1127 catastrophe shows the bargain’s downside, but it does not prove that permanent war would have cost less.',
          limits: 'Alternative war outcomes counterfactual; fiscal figures debated. The concrete limit is court debates that framed every payment as humiliation or prudence, so claims depending on it stay provisional and ranged.',
          tone: 'Strategy judged by costs and options then, not outcome alone. Mongol conquest tested limits of bargain. A bargain with a real downside is distinguished from simple institutional failure.',
        },
      },
    ],
    map: {
      title: 'Song China and maritime exchange',
      dateLabel: '960–1279 (schematic)',
      caveat:
        'Northern territories under Liao and Jin shown as rival states; maritime routes were seasonal monsoon corridors.',
      places: [
        { name: 'Kaifeng', note: 'Northern Song commercial capital', certainty: 'attested' },
        { name: 'Hangzhou', note: 'Southern Song capital', certainty: 'attested' },
        { name: 'Quanzhou / Guangzhou', note: 'Maritime trade ports', certainty: 'attested' },
        { name: 'Jingdezhen', note: 'Porcelain production center', certainty: 'attested' },
        { name: 'Liao / Jin north', note: 'Rival dynasties holding north', certainty: 'approximate' },
        { name: 'Goryeo / Hakata', note: 'Korean and Japanese trade partners', certainty: 'approximate' },
      ],
      routes: [{ from: 'Quanzhou', to: 'Southeast Asia / Indian Ocean', note: 'Porcelain, silk, tea exports' }],
      refs: [R('holcombe-history-of-east-asia', 'chapters on Song geography in Song China and commerce, 907–1279')],
    },
    timeline: [
      { dateLabel: '960', label: 'Song founded', note: 'Reunification from Kaifeng' },
      { dateLabel: '1005', label: 'Peace with Liao', note: 'Tribute bargain begins' },
      { dateLabel: '1070s', label: 'Wang Anshi reforms', note: 'Fiscal and militia restructuring debated' },
      { dateLabel: '1127', label: 'Jurchen conquest of north', note: 'Southern Song at Hangzhou' },
      { dateLabel: '1279', label: 'Mongol conquest ends Song', note: 'Next unit: Yuan and Ming' },
    ],
    reading: [
      ['cambridge-history-of-china', 'Song government, commerce, military debate'],
      ['pomeranz-great-divergence', 'Song economy and divergence comparison'],
      ['clark-oxford-handbook-of-cities-in-world-history', 'Kaifeng and Hangzhou urban transformation'],
      ['park-korea-a-history', 'Goryeo in Song commercial orbit'],
    ],
  }),
  makeUnit({
    id: 'h09',
    sectionId: 'east-asia',
    title: 'Mongol government, Ming restoration and warrior rule',
    question:
      'How did Yuan Mongol government, Ming consolidation, Korean dynastic change, and Japanese military government reorganize East Asia?',
    summary:
      'Mongol conquest and Yuan administration, Goryeo under Mongol domination, Kamakura and Muromachi warrior rule and failed invasions of Japan, Ming founding and tribute order, 1206–1500.',
    entry: {
      invitation:
        'Mongol armies conquered China, dominated Korea, and twice failed to invade Japan — where samurai warriors, not emperors, increasingly ruled. Ming founders then rebuilt Chinese empire in reaction.',
      whyItMatters:
        'Mongol integration connected East Asia to Eurasia; Ming restoration, Joseon Korea, and warrior Japan each answered Mongol-era disruption with new institutions that lasted centuries.',
      shortAnswer:
        'Mongol unification under Chinggis Khan and successors conquered Jin, Western Xia, and Song China by 1279. Yuan dynasty rule from Beijing brought census, paper currency, and relay stations. A graded ethnic hierarchy favoured Mongols and Central Asian allies over Han Chinese. Goryeo Korea survived as tributary son-in-law state under Mongol domination, supplying troops and ships for invasions of Japan in 1274 and 1281, repelled by Japanese warrior resistance and storms. In Japan, Kamakura shogunate warrior government (1185–1333) had already displaced court power; Mongol defense strained its reward system, contributing to its fall and Muromachi shogunate under Ashikaga. Red Turban rebellions and Zhu Yuanzhang founded Ming in 1368, restoring Han Chinese rule, rebuilding registration, law, examinations, and tribute diplomacy while restricting maritime trade. In Korea, Yi Seong-gye founded Joseon in 1392, adopting Neo-Confucian statecraft. Regional order re-formed around Ming tribute, Joseon Confucian monarchy, and Japanese warrior polity.',
      canSay: [
        'Yuan ruled China with census, paper currency, relay system, and ethnic hierarchy; Goryeo survived under Mongol domination.',
        'Mongol invasions of Japan failed; Kamakura warrior government strained and fell, Muromachi followed.',
        'Ming restoration and Joseon founding rebuilt Confucian bureaucratic monarchies.',
      ],
      shouldNotClaim: [
        'That Mongol rule was only destruction; integration, trade, and administration also expanded.',
        'That Ming restoration simply returned to Song; institutions and maritime policy differed.',
      ],
      sixtySeconds:
        'Mongols conquered China, dominated Goryeo, and failed twice against warrior Japan. Yuan administration integrated Eurasia under ethnic hierarchy. Ming founders and Joseon kings rebuilt Confucian monarchies in reaction, while Ashikaga shoguns ruled Japan through warrior networks. Joseon Korea and Ashikaga Japan built their own orders in the same centuries.',
      whereThisLands:
        'Ming-Qing transition and commercial expansion are next.',
    },
    hours: 5,
    accelerated: false,
    period: { primary: 'P4', secondary: 'P5', dateRange: '1206–1500' },
    prerequisites: ['h08'],
    claims: [
      { id: 'C01', claim: 'Mongols conquered Jin, Xia, Song; Yuan ruled from Beijing.' },
      { id: 'C02', claim: 'Yuan census, currency, relay, ethnic hierarchy structured rule.' },
      { id: 'C03', claim: 'Goryeo survived under Mongol domination, supplying invasion forces.' },
      { id: 'C04', claim: 'Mongol invasions of Japan 1274/1281 failed.' },
      { id: 'C05', claim: 'Kamakura warrior government strained, fell; Muromachi followed.' },
      { id: 'C06', claim: 'Ming founding 1368 restored Han rule, registration, examinations, tribute.' },
      { id: 'C07', claim: 'Joseon founded 1392 adopting Neo-Confucian statecraft.' },
      { id: 'C08', claim: 'Mongol integration expanded Eurasian trade and technology transfer.' },
      { id: 'C09', claim: 'Ming maritime restrictions contrasted Yuan and Song openness.' },
    ],
    sections: {
      narrative: [
        B('Chinggis Khan unified Mongol tribes in 1206; successors destroyed Western Xia (1227), Jin (1234), and after decades of war Song (1279). Khubilai Khan established Yuan dynasty, capital at Dadu (Beijing), ruling China within a wider Mongol khanate system. Conquest violence, especially in north China and Sichuan, devastated populations; administration then rebuilt census, taxation, and transport.', ['C01', 'C02'], [R('cambridge-history-of-china', 'chapters on Mongol conquest and Yuan')], 'Conquest and Yuan founding'),
        B('Goryeo resisted Mongols for decades from Ganghwa Island, then accepted tributary status with royal marriages to Mongol princesses, supplying troops, ships, and grain for invasions of Japan in 1274 and 1281. Typhoons, Japanese warrior defense at Hakata Bay, logistics, and resistance destroyed invasion fleets. Goryeo kings ruled under Mongol oversight until Yuan decline enabled reform attempts.', ['C03', 'C04'], [R('park-korea-a-history', 'chapters on Goryeo under Mongols')], 'Korea dominated, Japan defended'),
        B('Japan’s Kamakura shogunate, founded by Minamoto no Yoritomo in 1185, governed through warrior stewards and constables while emperor and court retained ritual authority. Mongol defense without new land rewards strained vassal loyalty; imperial restoration attempt and Ashikaga Takauji’s rebellion ended Kamakura in 1333, beginning Muromachi shogunate amid Nanbokuchō civil war. Ming founding (1368) and Joseon founding (1392) rebuilt mainland monarchies.', ['C05', 'C06', 'C07'], [R('new-cambridge-history-of-japan', 'chapters on Kamakura to Muromachi')], 'Warrior rule and mainland restoration'),
      ],
      society: [
        B('Yuan society was graded: Mongols, Central and West Asian allies (semu), north Chinese, south Chinese in descending privilege for office and law. Paper currency, relay stations (yam), merchant partnerships (ortogh), and Eurasian trade integrated China with Persia and steppe. Confucian scholars served, withdrew, or adapted; Buddhism, Daoism, Islam, Christianity received patronage under religious pluralism managed by state.', ['C02', 'C08'], [R('cambridge-history-of-china', 'chapters on Yuan society in Mongol, Ming and warrior rule, 1206–1500')], 'Hierarchy and integration'),
        B('Ming restoration re-registered households, rebuilt walls and capitals (Nanjing, then Beijing), restored examinations, issued law code, and enfeoffed imperial princes. Hongwu emperor’s suspicion of officials, purges, and maritime bans (haijin) restricting private sea trade contrasted Song and Yuan openness, though tribute trade and smuggling continued. Yongle’s treasure voyages (1405–33) projected power to Indian Ocean before withdrawal.', ['C06', 'C09'], [R('cambridge-history-of-china', 'chapters on early Ming in Mongol, Ming and warrior rule, 1206–1500')], 'Ming restoration and bans'),
        B('Joseon Korea adopted Neo-Confucian statecraft comprehensively: examinations, censorate, land reform (Gwajeon), capital at Hanseong (Seoul), Hangul alphabet created under Sejong in 1443 for vernacular literacy. Yangban aristocracy dominated office and land; Buddhism lost state patronage to Confucian orthodoxy. Japanese warrior society under Ashikaga combined shogunal, daimyo, temple, and merchant power with cultural flourishing in Kyoto.', ['C07', 'C05'], [R('park-korea-a-history', 'chapters on Joseon founding in Mongol, Ming and warrior rule, 1206–1500')], 'Joseon Confucian monarchy'),
      ],
      evidence: [
        B('Yuan records, Persian histories (Rashid al-Din), Marco Polo’s account, and Chinese local gazetteers document integration and hierarchy from opposed perspectives. Polo’s omissions and marvels require discount; administrative records corroborate census, currency, relay systems materially. Persian and Chinese records also disagree about hierarchy and taxation, and that disagreement maps where Yuan rule pressed hardest.', ['C02', 'C08'], [R('holcombe-history-of-east-asia', 'chapters on Yuan sources in Mongol, Ming and warrior rule, 1206–1500')], 'Eurasian archives'),
        B('Mongol invasion evidence includes Japanese battle scrolls, Korean records, Yuan histories, and underwater archaeology of wrecked fleet remains off Takashima. Storm, defense, logistics, and disease contributions are weighed from material and textual evidence together, against divine-wind (kamikaze) legend simplification. Wreck remains off Takashima let storm, defense, logistics, and disease be weighed together instead of attributing failure to divine wind alone.', ['C04'], [R('new-cambridge-history-of-japan', 'chapters on invasion evidence in Mongol, Ming and warrior rule, 1206–1500')], 'Wrecks and scrolls'),
        B('Ming law, registration, examination, and tribute records document restoration statecraft; Joseon annals (Sillok) provide day-by-day court record of unusual density. Both archives project Confucian order; local gazetteers, contracts, and archaeology test implementation. Local gazetteers, contracts, and archaeology test whether Ming and Joseon Confucian order projected in annals was implemented in villages.', ['C06', 'C07'], [R('park-korea-a-history', 'chapters on Joseon annals in Mongol, Ming and warrior rule, 1206–1500')], 'Restoration archives'),
      ],
      interpretations: [
        B('Mongol rule is read as destructive conquest, as Eurasian integration enabling trade and technology, and as both sequenced: devastation then administrative and commercial integration under hierarchy. Chinese, Korean, Persian, and European sources weight phases differently; periodization resolves apparent contradiction. Conquest devastation in north China and Sichuan, hierarchy over Han and Koreans, and invasion burdens on Goryeo and Japan preceded integration under coercion.', ['C01', 'C08'], { synthesis: 'Weighs Mongol destruction against Yuan institution-building, and Ming restoration against maritime withdrawal, in Holcombe and the Cambridge histories; the combined verdict is this unit’s.' }, 'Destruction or integration?'),
        B('Ming maritime bans are read as Confucian agrarian retrenchment, security policy against piracy and Mongols, and state monopoly on tribute trade. Smuggling and later reopening show bans redirected rather than ended commerce; treasure voyages show capacity withdrawn by policy choice and fiscal politics. The treasure fleets were not defeated at sea; court factions and budgets ended them on land.', ['C09', 'C06'], [R('holcombe-history-of-east-asia', 'chapters on haijin debate in Mongol, Ming and warrior rule, 1206–1500')], 'Why ban the sea?'),
        B('Japanese warrior rule emergence is explained by estate privatization, court delegation of violence, and eastern warrior organization. Kamakura dual polity — court and shogunate — persisted in transformed form under Muromachi, neither pure feudalism nor centralized state in European senses. Warrior houses held land and jurisdiction while the court kept ritual rank, a division European labels fit poorly.', ['C05'], { synthesis: 'Weighs feudal and centralised labels for Kamakura–Muromachi Japan in Holcombe and the Cambridge histories; the dual-polity verdict is this unit’s.' }, 'Dual polity Japan'),
      ],
      limits: [
        B('Unit crosses into P5 (to 1500) for Ming and Joseon and Muromachi consolidation. Tibet, steppe khanates, Vietnam, and Ryukyu shape edges lightly treated. Korea coverage relies on Park; in-language review gap persists. Mongolia, Vietnam, and Ryukyu were connected to Yuan, Ming, Joseon, and Muromachi politics, not isolated edges of a China-centered story.', ['C03', 'C07'], [R('park-korea-a-history', 'chapters on coverage in Mongol, Ming and warrior rule, 1206–1500')], 'Chronology and coverage'),
        B('Conquest death tolls, invasion fleet sizes, and currency and tax figures carry rhetorical and administrative distortion. Strong claims concern institutions; weak claims concern exact quantities. Fleet sizes, death tolls, and currency figures served rhetorical or administrative purposes, so institutions are documented far better than exact quantities.', ['C01', 'C04'], [R('cambridge-history-of-china', 'chapters on evidence limits for Mongol, Ming and warrior rule, 1206–1500')], 'Honest limits'),
      ],
    },
    cards: [
      { id: 'h09-card-1', front: 'When did Mongols complete conquest of China?', back: '1279, destroying Song after Jin (1234) and Western Xia (1227); Yuan capital at Dadu and Beijing.', claimIds: ['C01'], refs: [R('cambridge-history-of-china', 'chapters on conquest in Mongol, Ming and warrior rule, 1206–1500')] },
      { id: 'h09-card-2', front: 'How was Yuan society graded?', back: 'Mongols, semu allies, north Chinese, south Chinese in descending privilege for office and law.', claimIds: ['C02'], refs: [R('cambridge-history-of-china', 'chapters on hierarchy in Mongol, Ming and warrior rule, 1206–1500')] },
      { id: 'h09-card-3', front: 'How did Goryeo survive Mongol domination?', back: 'Resistance then tributary son-in-law status, royal marriages, supplying troops and ships for Japan invasions.', claimIds: ['C03'], refs: [R('park-korea-a-history', 'chapters on Goryeo domination in Mongol, Ming and warrior rule, 1206–1500')] },
      { id: 'h09-card-4', front: 'Why did Mongol invasions of Japan fail?', back: 'Warrior defense, logistics, disease, and typhoons destroyed fleets in 1274/1281 — not divine wind alone.', claimIds: ['C04'], refs: [R('new-cambridge-history-of-japan', 'chapters on invasions in Mongol, Ming and warrior rule, 1206–1500')] },
      { id: 'h09-card-5', front: 'What was Kamakura shogunate?', back: 'Warrior government from 1185 through stewards and constables alongside imperial court; fell 1333.', claimIds: ['C05'], refs: [R('new-cambridge-history-of-japan', 'chapters on Kamakura in Mongol, Ming and warrior rule, 1206–1500')] },
      { id: 'h09-card-6', front: 'What did Ming founding restore and change?', back: 'Han rule, registration, law, examinations, tribute; maritime bans contrasted Song and Yuan openness.', claimIds: ['C06', 'C09'], refs: [R('cambridge-history-of-china', 'chapters on Ming founding in Mongol, Ming and warrior rule, 1206–1500')] },
      { id: 'h09-card-7', front: 'When and how was Joseon founded?', back: '1392 by Yi Seong-gye; Neo-Confucian statecraft, examinations, land reform, capital Hanseong.', claimIds: ['C07'], refs: [R('park-korea-a-history', 'chapters on Joseon in Mongol, Ming and warrior rule, 1206–1500')] },
      { id: 'h09-card-8', front: 'What were treasure voyages?', back: 'Yongle emperor’s fleets 1405–33 projecting Ming power to Indian Ocean before withdrawal.', claimIds: ['C06'], refs: [R('holcombe-history-of-east-asia', 'chapters on treasure voyages in Mongol, Ming and warrior rule, 1206–1500')] },
    ],
    quiz: [
      { id: 'h09-q1', question: 'Yuan dynasty capital was…', options: ['Dadu (Beijing), where Khubilai ruled the Yuan dynasty', 'Nanjing, the early Ming capital on the lower Yangtze river', 'Kaifeng, the Northern Song capital captured', 'Hangzhou, the Southern Song capital'], correct: 0, explanation: 'Khubilai ruled from Dadu.', claimIds: ['C01'], refs: [R('cambridge-history-of-china', 'chapters on Dadu in Mongol, Ming and warrior rule, 1206–1500')] },
      { id: 'h09-q2', question: 'Goryeo under Mongols…', options: ['was annexed as a Yuan province governed', 'survived as tributary supplying invasion forces', 'abolished its monarchy and became a republic of Confucian officials', 'conquered Japan with Mongol fleets launched'], correct: 1, explanation: 'Son-in-law tributary status preserved dynasty.', claimIds: ['C03'], refs: [R('park-korea-a-history', 'chapters on Goryeo in Mongol, Ming and warrior rule, 1206–1500')] },
      { id: 'h09-q3', question: 'Mongol invasions of Japan occurred in…', options: ['1185 and 1333, the founding and fall of the Kamakura shogunate', '1368 and 1392, the founding years of Ming China and Joseon Korea', '1274 and 1281, repelled by defense, logistics, and storms', '1405 and 1433, the years of Zheng He’s first and last voyages'], correct: 2, explanation: 'Both fleets destroyed by defense and storms and logistics.', claimIds: ['C04'], refs: [R('new-cambridge-history-of-japan', 'chapters on invasions in Mongol, Ming and warrior rule, 1206–1500')] },
      { id: 'h09-q4', question: 'Ming maritime bans (haijin)…', options: ['opened free trade to all merchants without licenses or tribute missions', 'ended all maritime trade permanently', 'applied only to Korea, which Ming forbade from trading by sea', 'restricted private sea trade, redirecting to tribute and smuggling'], correct: 3, explanation: 'Bans redirected commerce rather than ending it.', claimIds: ['C09'], refs: [R('holcombe-history-of-east-asia', 'chapters on haijin in Mongol, Ming and warrior rule, 1206–1500')] },
      { id: 'h09-q5', question: 'Joseon founding adopted…', options: ['Neo-Confucian statecraft with examinations', 'a warrior shogunate modeled on Kamakura and Muromachi Japan', 'a Buddhist theocracy ruled the archipelago', 'a Mongol hierarchy ranking peoples by status'], correct: 0, explanation: 'Examinations, censorate, land reform under yangban.', claimIds: ['C07'], refs: [R('park-korea-a-history', 'chapters on Joseon in Mongol, Ming and warrior rule, 1206–1500')] },
      { id: 'h09-q6', question: 'Kamakura shogunate fell partly because…', options: ['Mongol conquest of Japan, which destroyed the shogunate', 'defense without rewards strained vassal loyalty', 'Ming invasion of Japan launched', 'Buddhist rebellion only, without strain on vassal rewards or loyalty'], correct: 1, explanation: 'Reward shortage undermined warrior government.', claimIds: ['C05'], refs: [R('new-cambridge-history-of-japan', 'chapters on Kamakura fall in Mongol, Ming and warrior rule, 1206–1500')] },
    ],
    prompts: [
      {
        id: 'h09-p1',
        title: 'Conflicting interpretations: Mongol destruction or Eurasian integration?',
        promptKind: 'conflicting-interpretations',
        scenario:
          'Evaluate destruction versus integration readings of Mongol rule using conquest violence, Yuan administration, trade and technology transfer, and Goryeo and Japan experiences.',
        clarifying: ['How does periodization — conquest versus rule — affect judgment?', 'Whose sources weight which phase?'],
        outline: ['State both readings fairly', 'Examine conquest evidence', 'Examine Yuan integration', 'Assess Korea and Japan cases', 'Reach sequenced judgment'],
        claimIds: ['C01', 'C02', 'C03', 'C08'],
        refs: [R('cambridge-history-of-china', 'chapters on Yuan assessment in Mongol, Ming and warrior rule, 1206–1500')],
        rubricSourceIds: ['cambridge-history-of-china', 'holcombe-history-of-east-asia'],
        criteria: {
          steelman: 'Presents integration reading at full strength — full credit states Pax Mongolica integration and Mongol destruction as rival labels in terms its proponents would recognise, with its best evidence named',
          concession: 'Concedes conquest devastation and hierarchy, specifically uneven regional records for conquest mortality and recovery, and lets that concession narrow the conclusion rather than decorating it',
          answer: 'Tests readings by phase and region with evidence — full credit requires separating conquest, hierarchy, and later integration by phase and region',
          sources: 'Uses Chinese, Korean, Persian, material sources, tying each load-bearing claim to relay stations, paper currency, conquest devastation, hierarchy, and invasions and stating who produced each source and why',
          limits: 'Notes death toll and trade figure uncertainty — uneven regional records for conquest mortality and recovery — rather than offering generic caution about incomplete evidence',
          noOverclaim: 'Avoids single-character empire judgment; figures stay as ranges with period and category stated, and inference is marked where uneven regional records for conquest mortality and recovery is concerned',
          tone: 'Judges conquest and integration together, treating Mongol rulers, Han and Korean subjects, and merchants as historical actors with reasons, without caricature, euphemism, or present-day slogans',
          nextStep: 'Names regional evidence refining balance — phase-by-phase comparison of conquest and integration by region — with the result that would change the answer stated in advance',
        },
        modelAnswer: {
          steelman: 'Relay stations, paper currency, merchant partnerships, technology transfer, and religious pluralism integrated Eurasia under Pax Mongolica. Merchant partnerships and religious pluralism under Mongol rule were real gains for those who survived conquest.',
          answer: 'Conquest devastated north China and Sichuan, hierarchy subordinated Han and Koreans, invasions burdened Goryeo and Japan. Integration followed destruction and rested on coercion. Sequencing both fits the evidence better than either label. Phase and region decide the balance: conquest violence in north China and Sichuan, tributary burden in Goryeo, and invasion costs in Japan preceded or accompanied relay stations, paper currency, and merchant integration. Integration built on coercion cannot be averaged with destruction into a single character judgment.',
          limits: 'Death tolls rhetorical; trade volumes unquantified. The concrete limit is uneven regional records for conquest mortality and recovery, so claims depending on it stay provisional and ranged.',
          tone: 'Destruction then integration under hierarchy — order matters. Local gazetteers refine regional experience. Integration following destruction is sequenced, so neither label is allowed to erase the other.',
        },
      },
      {
        id: 'h09-p2',
        title: 'Cross-region comparison: Ming restoration and Joseon founding',
        promptKind: 'cross-region',
        scenario:
          'Compare Ming and Joseon foundings as post-Mongol Confucian restorations: ideology, land, examinations, Buddhism, maritime and foreign policy, aristocracy.',
        clarifying: ['What did each claim to restore?', 'How did yangban and Ming officials differ?'],
        outline: ['Sketch Ming founding', 'Sketch Joseon founding', 'Compare ideology and institutions', 'Compare aristocracy and foreign policy', 'Draw conclusions'],
        claimIds: ['C06', 'C07', 'C09'],
        refs: [R('park-korea-a-history', 'chapters on Joseon-Ming compared in Mongol, Ming and warrior rule, 1206–1500')],
        rubricSourceIds: ['park-korea-a-history', 'cambridge-history-of-china'],
        criteria: {
          steelman: 'States shared restoration reading fairly — full credit states Ming and Joseon as identical Confucian restorations in terms its proponents would recognise, with its best evidence named',
          concession: 'Concedes both invoked Neo-Confucian order, specifically court records presenting restoration as return to order, and lets that concession narrow the conclusion rather than decorating it',
          answer: 'Compares ideology, land, exams, Buddhism, policy — full credit requires contrasting yangban, Hangul, Buddhism, and maritime policy in Ming and Joseon',
          sources: 'Uses annals, law, registration records, tying each load-bearing claim to examinations, registration, yangban, Hangul, maritime bans, and tribute negotiation and stating who produced each source and why',
          limits: 'Notes implementation gaps both states — court records presenting restoration as return to order — rather than offering generic caution about incomplete evidence',
          noOverclaim: 'Avoids treating Joseon as Ming copy; figures stay as ranges with period and category stated, and inference is marked where court records presenting restoration as return to order is concerned',
          tone: 'Compares symmetrically, treating Ming emperors, Joseon kings, and yangban officials as historical actors with reasons, without caricature, euphemism, or present-day slogans',
          nextStep: 'Names later crises testing institutions — comparing aristocracy, Buddhism policy, and foreign relations in both states — with the result that would change the answer stated in advance',
        },
        modelAnswer: {
          steelman: 'Both founded 1368/1392 after Mongol era, restored examinations, registration, Confucian orthodoxy against Buddhism and steppe rule. Shared examination, registration, and orthodoxy programmes make the parallel genuinely close at founding.',
          answer: 'Ming retained imperial princes, maritime bans, tribute hierarchy; Joseon empowered yangban, created Hangul, subordinated Buddhism more thoroughly, negotiated tributary status with Ming. Shared repertoire, distinct settlements. Aristocracy and foreign policy separate the restorations: Joseon yangban and Hangul, thorough subordination of Buddhism, and tributary negotiation with Ming differ from Ming imperial princes, maritime bans, and tribute hierarchy. Shared Neo-Confucian language therefore produced distinct settlements.',
          limits: 'Court annals project order; local implementation varied. The concrete limit is court records presenting restoration as return to order, so claims depending on it stay provisional and ranged.',
          tone: 'Restoration as creation in both. Imjin War later tested Joseon-Ming relationship violently. A shared repertoire producing distinct settlements is the precise conclusion.',
        },
      },
    ],
    map: {
      title: 'Mongol empire, Ming, Joseon, warrior Japan',
      dateLabel: '1206–1500 (schematic)',
      caveat:
        'Khanate boundaries fluid; Ming tribute reach exceeded direct rule, Japan remained independent warrior polity.',
      places: [
        { name: 'Dadu / Beijing', note: 'Yuan then Ming capital', certainty: 'attested' },
        { name: 'Ganghwa / Gaegyeong', note: 'Goryeo resistance and capital', certainty: 'attested' },
        { name: 'Hakata Bay', note: 'Mongol invasion defense, 1274/1281', certainty: 'attested' },
        { name: 'Kamakura / Kyoto', note: 'Warrior shogunate centers', certainty: 'attested' },
        { name: 'Nanjing', note: 'Early Ming capital', certainty: 'attested' },
        { name: 'Hanseong (Seoul)', note: 'Joseon capital from 1394', certainty: 'attested' },
      ],
      routes: [{ from: 'Korea', to: 'Hakata Bay', note: 'Invasion fleets 1274/1281' }],
      refs: [R('holcombe-history-of-east-asia', 'chapters on regional geography in Mongol, Ming and warrior rule, 1206–1500')],
    },
    timeline: [
      { dateLabel: '1206', label: 'Chinggis Khan unifies Mongols', note: 'Conquests begin' },
      { dateLabel: '1274 / 1281', label: 'Mongol invasions of Japan fail', note: 'Defense, logistics, typhoons' },
      { dateLabel: '1279', label: 'Yuan completes conquest of Song', note: 'China under Mongol rule' },
      { dateLabel: '1333', label: 'Kamakura falls', note: 'Muromachi warrior rule follows' },
      { dateLabel: '1368 / 1392', label: 'Ming and Joseon founded', note: 'Confucian restorations' },
    ],
    reading: [
      ['cambridge-history-of-china', 'Yuan and early Ming government'],
      ['park-korea-a-history', 'Goryeo domination, Joseon founding'],
      ['new-cambridge-history-of-japan', 'Kamakura and Muromachi warrior rule, invasions'],
      ['holcombe-history-of-east-asia', 'Eurasian integration and restoration compared'],
    ],
  }),
  makeUnit({
    id: 'h10',
    sectionId: 'east-asia',
    title: 'Ming–Qing transition and commercial expansion',
    question:
      'How did conquest, silver circulation, taxation, population growth, and official-local elite relations transform China from Ming to Qing?',
    summary:
      'Late Ming commercialization and silver economy, Manchu conquest, Qing banner system and Confucian bureaucracy, Kangxi-Qianlong expansion, population growth, gentry society, 1500–1800.',
    entry: {
      invitation:
        'Spanish silver from Potosí flowed through Manila to China for silk and porcelain, while Manchu banners conquered Beijing and Qing emperors ruled a larger, richer, more populous empire than Ming.',
      whyItMatters:
        'Ming-Qing China was central to early modern world economy through silver and manufactures. How conquest dynasty governed through Confucian bureaucracy and local gentry tests models of state capacity.',
      shortAnswer:
        'Late Ming China commercialized deeply: Jiangnan textiles, porcelain exports, merchant networks, and American and Japanese silver flowing in through Manila and Nagasaki monetized taxation through Single Whip reforms commuting dues to silver. Fiscal strain, climate cooling, famine, and rebellion weakened Ming; Manchu forces, organized in banners, allied with defecting Ming general Wu Sangui and entered Beijing in 1644, conquering south over decades against Ming loyalists. Qing emperors retained Ming bureaucracy, examinations, and law while reserving power for Manchu banners and imperial household, imposing queue hairstyle as submission symbol. Kangxi, Yongzheng, and Qianlong expanded empire into Mongolia, Tibet, Xinjiang, and Taiwan, reformed taxation and secret memorial administration, and patronized Confucian learning and compilation projects. Population grew toward 300 million by 1800 through New World crops, internal migration, and commercial agriculture, while gentry elites mediated local governance, lineages, and charity. Silver inflows, population pressure, and official corruption set conditions for 19th-century crisis.',
      canSay: [
        'Silver from Americas and Japan monetized late Ming taxation and trade through Manila and Nagasaki.',
        'Manchu Qing retained Ming bureaucracy and examinations while reserving banner and imperial power.',
        'Kangxi-Qianlong expansion and population growth toward 300 million reshaped empire.',
      ],
      shouldNotClaim: [
        'That Qing was simply foreign occupation or simply Chinese dynasty; Manchu distinctiveness and Confucian rule coexisted.',
        'That population growth alone caused later crisis; fiscal, ecological, political factors interacted.',
      ],
      sixtySeconds:
        'Late Ming commercialization drew global silver into China; fiscal crisis and rebellion opened Beijing to Manchu banners in 1644. Qing kept Ming bureaucracy and examinations under Manchu imperial control, expanded into Inner Asia, and governed 300 million people through gentry mediation. Prosperity and pressure grew together.',
      whereThisLands:
        'Tokugawa, Joseon, and Taiwan in the same centuries are next.',
    },
    hours: 5,
    accelerated: false,
    period: { primary: 'P5', dateRange: '1500–1800' },
    prerequisites: ['h09'],
    claims: [
      { id: 'C01', claim: 'American and Japanese silver monetized late Ming economy and taxation.' },
      { id: 'C02', claim: 'Fiscal strain, climate, famine, rebellion weakened Ming.' },
      { id: 'C03', claim: 'Manchu banners conquered Beijing 1644, south over decades.' },
      { id: 'C04', claim: 'Qing retained Ming bureaucracy and examinations under Manchu control.' },
      { id: 'C05', claim: 'Kangxi-Qianlong expanded into Mongolia, Tibet, Xinjiang, Taiwan.' },
      { id: 'C06', claim: 'Population grew toward 300 million via crops, migration, commerce.' },
      { id: 'C07', claim: 'Gentry elites mediated local governance, lineages, charity.' },
      { id: 'C08', claim: 'Queue imposed as submission; resistance and accommodation followed.' },
      { id: 'C09', claim: 'Silver, population, corruption set 19th-century crisis conditions.' },
    ],
    sections: {
      narrative: [
        B('Sixteenth-century Ming commercialization centered Jiangnan: silk weaving, cotton, porcelain at Jingdezhen, merchant sojourning networks, and publishing. Portuguese, Spanish, Dutch, and Japanese trade brought silver — Potosí via Manila galleons, Japanese mines via Nagasaki — exchanged for Chinese manufactures. Single Whip reforms commuted taxes and corvée to silver payments, tying peasant households to markets and silver supply.', ['C01'], [R('pomeranz-great-divergence', 'chapters on silver economy in Ming–Qing transition, 1500–1800')], 'Silver and commercialization'),
        B('Little Ice Age cooling, drought, famine, fiscal deficits from Manchu wars, and peasant rebellions under Li Zicheng destroyed Ming; Li took Beijing in 1644, Wu Sangui defected to Manchus, who entered capital and proclaimed Qing. Southern Ming loyalists, Zheng Chenggong in Taiwan, and Three Feudatories rebellion resisted until 1683. Queue order and massacres at Yangzhou and Jiading marked conquest violence.', ['C02', 'C03', 'C08'], [R('cambridge-history-of-china', 'chapters on Ming-Qing transition in Ming–Qing transition, 1500–1800')], 'Collapse and conquest'),
        B('Kangxi (r. 1661–1722) consolidated, defeated Three Feudatories, took Taiwan, negotiated Nerchinsk treaty with Russia, and patronized Jesuit science and Confucian compilation. Yongzheng reformed taxation and secret memorials; Qianlong (r. 1735–96) conquered Xinjiang, intervened in Tibet and Nepal and Burma and Vietnam, compiled Siku Quanshu, and presided over population and commercial growth amid corruption and White Lotus rebellion at reign’s end.', ['C05', 'C06'], [R('cambridge-history-of-china', 'chapters on High Qing in Ming–Qing transition, 1500–1800')], 'High Qing expansion'),
      ],
      society: [
        B('Banners organized Manchu, Mongol, and Han martial households with stipends, garrisons, and privileged office access, while civil bureaucracy recruited through examinations governed provinces and counties. Dual Manchu-Han appointments, imperial household agencies, and Grand Council under Yongzheng and Qianlong concentrated decision-making. Manchu language and identity preservation coexisted with Confucian emperorship performance.', ['C04'], [R('holcombe-history-of-east-asia', 'chapters on Qing institutions in Ming–Qing transition, 1500–1800')], 'Banners and bureaucracy'),
        B('Gentry — degree holders, landowners, lineage leaders — mediated taxation, irrigation, famine relief, schools, and dispute resolution locally. Lineages built ancestral halls, genealogies, charitable estates; merchants bought status through education and philanthropy. State capacity depended on elite cooperation, negotiated through examinations, honors, and periodic anti-corruption campaigns.', ['C07'], [R('cambridge-history-of-china', 'chapters on gentry society in Ming–Qing transition, 1500–1800')], 'Gentry mediation'),
        B('Population growth from New World crops (maize, sweet potato, peanut), internal colonization of hills and frontiers, and commercial agriculture pushed settlement into ecologically fragile lands. Household sidelines, tenancy, migration, and female textile labor sustained incomes; infanticide, celibacy, and delayed marriage regulated fertility unevenly. Prosperity and pressure were regionally simultaneous.', ['C06', 'C09'], [R('pomeranz-great-divergence', 'chapters on population and ecology')], '300 million people'),
      ],
      evidence: [
        B('Fiscal records, silver price series, customs data, merchant manuals, local gazetteers, and lineage genealogies document commercialization and population with category biases. Silver flow estimates from Manila and Nagasaki records triangulate Chinese demand. Climate proxies and famine records test Little Ice Age crisis claims. Tree rings and county gazetteers let historians check whether cold decades really match harvest failure.', ['C01', 'C02', 'C06'], [R('pomeranz-great-divergence', 'chapters on silver and population evidence')], 'Silver, climate, registers'),
        B('Manchu, Chinese, Korean, Jesuit, and Dutch sources narrate conquest from opposed positions; queue edicts, massacre accounts, loyalist writings, and Qing official history require triangulation. Banner archives in Manchu, long underused, revise Sinicization narratives. Queue edicts, massacre accounts, loyalist writings, and Qing official history must be triangulated, and Manchu banner archives read beside Chinese sources.', ['C03', 'C08'], [R('cambridge-history-of-china', 'chapters on conquest sources in Ming–Qing transition, 1500–1800')], 'Conquest archives'),
        B('Imperial compilation projects, examination essays, paintings, and porcelain exports materialize court culture and commerce. Local contracts, deeds, and litigation records show gentry and household strategies beneath official ideology. Archive abundance favors Jiangnan and elites over frontier and peasant experience. Contracts, deeds, and litigation records reveal gentry and household strategies beneath official order, while porcelain exports materialize commercial reach.', ['C07'], [R('holcombe-history-of-east-asia', 'chapters on local records in Ming–Qing transition, 1500–1800')], 'Contracts and compilations'),
      ],
      interpretations: [
        B('Qing as foreign conquest dynasty versus Chinese empire continuation is debated through Manchu distinctiveness, banner privilege, queue, and Confucian bureaucracy retention. New Qing History emphasizes Inner Asian empire; critics stress Confucian statecraft continuity. Both dimensions operated, weighted by reign and region. Banner privilege, queue, and Inner Asian conquest governance support distinctiveness, while examinations and gentry mediation support continuity; weighting varies by reign and region.', ['C04', 'C08'], { synthesis: 'Weighs Ming decline against Qing commercial expansion in the Cambridge History of China and Pomeranz; the sequenced judgment — crisis, conquest, then growth — combines them.' }, 'Manchu or Chinese empire?'),
        B('Late Ming commercialization and silver dependence are read as early modern dynamism and vulnerability: silver supply shocks, fiscal monetization, and climate crisis interacted in collapse. Single-cause silver-shortage or corruption narratives fail regional evidence; combined crisis fits better. Silver supply shocks interacted with fiscal monetization, climate crisis, famine, and rebellion, so single-cause silver-shortage explanations of Ming collapse fail.', ['C01', 'C02'], [R('pomeranz-great-divergence', 'chapters on Ming crisis debate')], 'Silver dynamism and vulnerability'),
        B('High Qing prosperity and 19th-century crisis origins are debated: population pressure, fiscal rigidity, corruption, ecological limits, and silver outflow after opium trade reversal. Pomeranz and others stress comparable living standards and commercialization into 1800, making later divergence contingent, not predetermined decline. Population pressure, fiscal rigidity, corruption, and ecological limits were already present before opium reversed silver flows in the nineteenth century.', ['C06', 'C09'], { synthesis: 'Weighs High Qing prosperity against ecological and fiscal strain in the Cambridge History of China and Pomeranz; the combined timing judgment is original here.' }, 'Prosperity before crisis'),
      ],
      limits: [
        B('The period frame fits; Korea, Japan, and Taiwan parallels come next unit. Tibet, Xinjiang, Mongolia as Qing Inner Asia require perspectives beyond Beijing archives, treated here at edges. Tibet, Xinjiang, and Mongolia were governed as layered Inner Asian jurisdictions, and Beijing archives alone cannot represent those perspectives.', ['C05'], [R('holcombe-history-of-east-asia', 'chapters on chronology in Ming–Qing transition, 1500–1800')], 'Chronology note'),
        B('Population, silver, income estimates carry wide ranges; Manchu-language archives still being integrated. Strong claims concern institutions and flows; weak claims concern exact welfare. Banner records in Manchu describe conquest and administration from inside the ruling house, not only through Han officials.', ['C01', 'C06'], [R('pomeranz-great-divergence', 'chapters on evidence limits for Ming–Qing transition, 1500–1800')], 'Honest limits'),
      ],
    },
    cards: [
      { id: 'h10-card-1', front: 'Where did late Ming silver come from?', back: 'Potosí via Manila galleons and Japanese mines via Nagasaki, exchanged for silk and porcelain manufactures.', claimIds: ['C01', 'C09'], refs: [R('pomeranz-great-divergence', 'chapters on silver flows in Ming–Qing transition, 1500–1800')] },
      { id: 'h10-card-2', front: 'What was Single Whip reform?', back: 'Commuting taxes and corvée into silver payments, tying households to markets and silver supply.', claimIds: ['C01'], refs: [R('cambridge-history-of-china', 'chapters on Single Whip in Ming–Qing transition, 1500–1800')] },
      { id: 'h10-card-3', front: 'How did Manchus take Beijing in 1644?', back: 'Li Zicheng rebellion took capital; Wu Sangui defected to Manchu banners, who entered and proclaimed Qing.', claimIds: ['C03', 'C02'], refs: [R('cambridge-history-of-china', 'chapters on 1644 in Ming–Qing transition, 1500–1800')] },
      { id: 'h10-card-4', front: 'What were banners?', back: 'Manchu and Mongol and Han martial households with stipends, garrisons, privileged office — Qing power base.', claimIds: ['C04'], refs: [R('holcombe-history-of-east-asia', 'chapters on banners in Ming–Qing transition, 1500–1800')] },
      { id: 'h10-card-5', front: 'What did queue order symbolize?', back: 'Imposed Manchu hairstyle as submission; resistance and accommodation followed conquest violence.', claimIds: ['C08'], refs: [R('cambridge-history-of-china', 'chapters on queue in Ming–Qing transition, 1500–1800')] },
      { id: 'h10-card-6', front: 'Name High Qing expansion targets.', back: 'Mongolia, Tibet, Xinjiang, Taiwan under Kangxi-Qianlong, plus Nerchinsk treaty with Russia.', claimIds: ['C05'], refs: [R('cambridge-history-of-china', 'chapters on expansion in Ming–Qing transition, 1500–1800')] },
      { id: 'h10-card-7', front: 'How did population reach ~300 million?', back: 'New World crops, internal colonization, commercial agriculture, household sidelines and migration.', claimIds: ['C06'], refs: [R('pomeranz-great-divergence', 'chapters on population in Ming–Qing transition, 1500–1800')] },
      { id: 'h10-card-8', front: 'What did gentry do locally?', back: 'Mediated taxation, irrigation, relief, schools, disputes; lineage halls and charity anchored local order.', claimIds: ['C07'], refs: [R('cambridge-history-of-china', 'chapters on gentry in Ming–Qing transition, 1500–1800')] },
    ],
    quiz: [
      { id: 'h10-q1', question: 'Silver entered Ming China mainly through…', options: ['British opium sales through Guangzhou', 'Korean tribute missions carrying silver to the Ming court annually', 'Manila galleons and Nagasaki trade exchanged for silk', 'Silk Road caravans only, bringing Central Asian silver overland'], correct: 2, explanation: 'American and Japanese silver exchanged for manufactures.', claimIds: ['C01'], refs: [R('pomeranz-great-divergence', 'chapters on silver in Ming–Qing transition, 1500–1800')] },
      { id: 'h10-q2', question: 'Qing retained from Ming…', options: ['nothing, since Qing replaced every Ming institution', 'the capital at Nanjing, restored as the Qing imperial seat', 'maritime bans unchanged, closing Guangzhou to all foreign shipping', 'bureaucracy, examinations, law under Manchu control'], correct: 3, explanation: 'Continuity with banner and imperial reservation.', claimIds: ['C04'], refs: [R('holcombe-history-of-east-asia', 'chapters on continuity in Ming–Qing transition, 1500–1800')] },
      { id: 'h10-q3', question: 'Wu Sangui’s defection enabled…', options: ['Manchu entry into Beijing 1644', 'Song restoration, with Ming loyalists retaking Beijing', 'Japanese invasion of Korea and Manchuria', 'Mongol return, with steppe armies re-establishing Yuan rule'], correct: 0, explanation: 'Alliance against Li Zicheng opened capital.', claimIds: ['C03'], refs: [R('cambridge-history-of-china', 'chapters on Wu Sangui in Ming–Qing transition, 1500–1800')] },
      { id: 'h10-q4', question: 'Qianlong reign featured…', options: ['abolition of examinations and recruitment of officials', 'Xinjiang conquest and Siku Quanshu compilation', 'capital moved to Nanjing to govern the commercial south more closely', 'queue abolition, ending the hairstyle imposed as a sign of submission'], correct: 1, explanation: 'Expansion and compilation marked High Qing.', claimIds: ['C05'], refs: [R('cambridge-history-of-china', 'chapters on Qianlong in Ming–Qing transition, 1500–1800')] },
      { id: 'h10-q5', question: 'Population growth was supported by…', options: ['industrial factories employing wage labor', 'foreign immigration from Southeast Asia settling underpopulated provinces', 'New World crops and internal colonization', 'abolition of taxation, which allowed peasants to raise larger families'], correct: 2, explanation: 'Maize and sweet potato opened hill and frontier lands.', claimIds: ['C06'], refs: [R('pomeranz-great-divergence', 'chapters on crops in Ming–Qing transition, 1500–1800')] },
      { id: 'h10-q6', question: 'New Qing History emphasizes…', options: ['Qing as a purely Han dynasty indistinguishable', 'absence of bureaucracy, with banners ruling China', 'Qing as a republic in which emperors shared power', 'Manchu and Inner Asian dimensions of empire'], correct: 3, explanation: 'Banner and Manchu distinctiveness alongside Confucian rule.', claimIds: ['C04'], refs: [R('cambridge-history-of-china', 'chapters on New Qing in Ming–Qing transition, 1500–1800')] },
    ],
    prompts: [
      {
        id: 'h10-p1',
        title: 'Cross-region comparison: silver economies — China and Spanish America',
        promptKind: 'cross-region',
        scenario:
          'Compare silver circulation linking Potosí, Manila, Nagasaki, and Jiangnan: mining labor, trade mechanisms, fiscal effects in Ming and Qing China and Spanish empire. Who bore costs, who captured gains?',
        clarifying: ['How did silver move and what returned?', 'How did monetization affect taxation and peasants in China?'],
        outline: ['Trace silver flows', 'Examine mining labor costs', 'Examine Chinese fiscal and commercial effects', 'Compare imperial captures', 'Draw conclusions'],
        claimIds: ['C01', 'C06'],
        refs: [R('pomeranz-great-divergence', 'chapters on silver world economy')],
        rubricSourceIds: ['pomeranz-great-divergence', 'wiesner-hanks-cambridge-world-history'],
        criteria: {
          steelman: 'States benign global trade reading fairly — full credit states silver trade as mutual-gain globalisation in terms its proponents would recognise, with its best evidence named',
          concession: 'Concedes commercial gains in Jiangnan and ports, specifically price and volume series that hide labour conditions at the mines, and lets that concession narrow the conclusion rather than decorating it',
          answer: 'Compares labor, flows, fiscal effects symmetrically — full credit requires naming mining labor, silver-tax risk, and who captured gains at each node',
          sources: 'Uses price, customs, mining, fiscal records, tying each load-bearing claim to Potosí and Mexican mining labour, Manila and Nagasaki flows, and silver-tax risk and stating who produced each source and why',
          limits: 'Notes flow estimate uncertainty and smuggling — price and volume series that hide labour conditions at the mines — rather than offering generic caution about incomplete evidence',
          noOverclaim: 'Avoids single-cause Ming collapse silver thesis; figures stay as ranges with period and category stated, and inference is marked where price and volume series that hide labour conditions at the mines is concerned',
          tone: 'Centers labor costs alongside commerce, treating Indigenous miners, Chinese peasants, merchants, and crowns as historical actors with reasons, without caricature, euphemism, or present-day slogans',
          nextStep: 'Names opium reversal testing conclusions — tracing silver from mine labour to Chinese tax payment — with the result that would change the answer stated in advance',
        },
        modelAnswer: {
          steelman: 'Silver-for-manufactures trade enriched merchants, monetized taxes, and integrated world economy to mutual gain. Monetised taxes and enriched merchant networks were real, so coercion must be located in the chain, not asserted over all of it.',
          answer: 'Andean/ Mexican mining rested on coerced Indigenous labor; Chinese peasants bore silver-tax market risk; Spanish crown and Chinese merchants and state captured gains unevenly. Flows connected coercion and commercialization in one system. Labor is where the costs concentrate: coerced Indigenous mining at Potosí and in Mexico, Chinese peasants exposed to silver prices when taxes were commuted, and merchants or crowns capturing margins at Manila, Nagasaki, and Jiangnan. One silver system linked commercial gain to unequal bodily and fiscal risk.',
          limits: 'Smuggling and price series gaps make totals estimates. The concrete limit is price and volume series that hide labour conditions at the mines, so claims depending on it stay provisional and ranged.',
          tone: 'Global economy with unequal costs — both clauses. Opium silver reversal later tests dependence argument. One system connecting coercion and commercialisation replaces a gains-only story.',
        },
      },
      {
        id: 'h10-p2',
        title: 'Conflicting interpretations: Manchu conquest or Chinese empire continued?',
        promptKind: 'conflicting-interpretations',
        scenario:
          'Evaluate New Qing History versus continuity interpretations using banners, queue, Manchu language and archives, examinations, and Inner Asian expansion.',
        clarifying: ['What evidence shows Manchu distinctiveness persisting?', 'Where did Confucian bureaucracy genuinely continue?'],
        outline: ['State both interpretations fairly', 'Examine banner and queue and language evidence', 'Examine bureaucracy and examination continuity', 'Assess Inner Asian empire dimension', 'Reach weighted judgment'],
        claimIds: ['C03', 'C04', 'C05', 'C08'],
        refs: [R('cambridge-history-of-china', 'chapters on New Qing debate')],
        rubricSourceIds: ['cambridge-history-of-china', 'holcombe-history-of-east-asia'],
        criteria: {
          steelman: 'Presents continuity reading at full strength — full credit states Qing as simply another Chinese dynasty in terms its proponents would recognise, with its best evidence named',
          concession: 'Concedes Ming institutions genuinely retained, specifically Han official records that understate the conquest court’s distinctness, and lets that concession narrow the conclusion rather than decorating it',
          answer: 'Tests interpretations across evidence types — full credit requires using banners, queue, Manchu archives, and examinations as separate tests',
          sources: 'Uses Manchu and Chinese archives awareness, tying each load-bearing claim to banners, queue, Manchu memorials, examinations, and Inner Asian governance and stating who produced each source and why',
          limits: 'Notes archive integration ongoing — Han official records that understate the conquest court’s distinctness — rather than offering generic caution about incomplete evidence',
          noOverclaim: 'Avoids ethnic essence explanations; figures stay as ranges with period and category stated, and inference is marked where Han official records that understate the conquest court’s distinctness is concerned',
          tone: 'Handles conquest identity debate even-handedly, treating Manchu emperors, banner households, and Han officials as historical actors with reasons, without caricature, euphemism, or present-day slogans',
          nextStep: 'Names banner archive research refining balance — comparing Manchu and Chinese archive evidence reign by reign — with the result that would change the answer stated in advance',
        },
        modelAnswer: {
          steelman: 'Examinations, law, bureaucracy, Confucian emperorship, and gentry mediation continued Ming order recognizably. Examinations, law, and gentry mediation continued recognisably, so continuity is not a façade.',
          answer: 'Banners, queue, Manchu language and court, imperial household, and Inner Asian conquest governance show distinct Manchu imperial project ruling China within larger empire. Both dimensions operated; weighting varies by reign and region. Archive language is a discriminating test: Manchu memorials, banner household records, queue enforcement, and Inner Asian governance show a conquest court ruling China as part of a larger empire. Examinations and gentry mediation show continuity at the same time, so the answer must hold both dimensions by reign and region.',
          limits: 'Manchu archives still being integrated; Han perspectives dominate older scholarship. The concrete limit is Han official records that understate the conquest court’s distinctness, so claims depending on it stay provisional and ranged.',
          tone: 'Conquest dynasty and Chinese empire together. Banner household records refine distinctiveness over time. Continuity and conquest are weighted by reign and region rather than averaged.',
        },
      },
    ],
    map: {
      title: 'Ming-Qing China and silver world',
      dateLabel: '1500–1800 (schematic)',
      caveat:
        'Qing Inner Asian frontiers were layered jurisdictions; silver routes were maritime corridors with smuggling beyond records.',
      places: [
        { name: 'Beijing', note: 'Ming then Qing capital', certainty: 'attested' },
        { name: 'Jiangnan', note: 'Textile commercial core', certainty: 'approximate' },
        { name: 'Guangzhou / Macao', note: 'Maritime trade gateways', certainty: 'attested' },
        { name: 'Xinjiang', note: 'Qianlong conquest, banner garrisons', certainty: 'approximate' },
        { name: 'Taiwan', note: 'Zheng base, Qing annexation 1683', certainty: 'attested' },
        { name: 'Manila / Nagasaki', note: 'Silver entry ports to China trade', certainty: 'attested' },
      ],
      routes: [{ from: 'Manila', to: 'Fujian / Jiangnan', note: 'Silver for silk and porcelain' }],
      refs: [R('pomeranz-great-divergence', 'chapters on silver geography in Ming–Qing transition, 1500–1800')],
    },
    timeline: [
      { dateLabel: '1500s', label: 'Silver commercialization', note: 'Manila and Nagasaki silver, Single Whip reforms' },
      { dateLabel: '1644', label: 'Manchus enter Beijing', note: 'Qing proclaimed; southern conquest follows' },
      { dateLabel: '1683', label: 'Taiwan annexed', note: 'Ming loyalist resistance ends' },
      { dateLabel: '1661–1796', label: 'Kangxi-Qianlong High Qing', note: 'Expansion, population and commercial growth' },
      { dateLabel: '1796', label: 'White Lotus rebellion begins', note: 'Crisis conditions emerge' },
    ],
    reading: [
      ['cambridge-history-of-china', 'Transition, Qing institutions, High Qing'],
      ['pomeranz-great-divergence', 'Silver, population, commercialization, divergence'],
      ['holcombe-history-of-east-asia', 'Banners, gentry, regional frame'],
      ['openstax-world-history-volume-2', 'Open textbook orientation (cite and link only)'],
    ],
  }),
  makeUnit({
    id: 'h11',
    sectionId: 'east-asia',
    title: 'Tokugawa Japan, Joseon Korea and Taiwan',
    question:
      'How did Tokugawa status order, Joseon Confucian society, and Taiwan’s incorporation compare in agriculture, commerce, and controlled international exchange?',
    summary:
      'Tokugawa bakuhan system and sakoku controls, Joseon yangban society and invasions, Dutch and Chinese trade at Nagasaki, Taiwan under Dutch and Zheng and Qing, commercialization within status orders, 1600–1800.',
    entry: {
      invitation:
        'Edo, perhaps the world’s largest city by 1700, was fed by rice taxes and merchant networks while Japan restricted foreign contact to Nagasaki and a few gateways — controlled exchange, not isolation.',
      whyItMatters:
        'Tokugawa and Joseon orders achieved stability, commercialization, and cultural flourishing within status hierarchies. Comparing them with Qing China and Taiwan corrects stagnation stereotypes before Western intervention.',
      shortAnswer:
        'Tokugawa Ieyasu founded shogunate in 1603 after Sekigahara, organizing bakuhan system: shogun’s bakufu, daimyo domains, alternate attendance (sankin-kōtai) in Edo, status order of samurai, peasants, artisans, merchants, and village self-governance under rice taxation. Foreign relations were controlled through Nagasaki Dutch and Chinese trade, Tsushima Korea, Satsuma Ryukyu, Matsumae Ezo — sakoku as managed gateways, not total isolation. Commercial agriculture, Osaka rice markets, merchant houses, publishing, and urban culture flourished within status constraints. Joseon Korea, devastated by Japanese invasions (1592–98) and Manchu invasions (1627, 1636), rebuilt under yangban aristocracy, Neo-Confucian ritual order, examinations, and tributary relations with Qing, while commercialization, private academies, and factional politics developed. Taiwan passed from Indigenous societies and Dutch colonization (1624–62) to Zheng regime, then Qing annexation in 1683, Han migration, sugar and rice exports, and frontier violence against Indigenous peoples.',
      canSay: [
        'Tokugawa bakuhan combined shogun, daimyo domains, alternate attendance, status order, village governance.',
        'Sakoku was controlled gateways — Nagasaki, Tsushima, Satsuma, Matsumae — not total isolation.',
        'Joseon rebuilt after invasions under yangban Confucian order; Taiwan moved Dutch→Zheng→Qing with Han migration.',
      ],
      shouldNotClaim: [
        'That Tokugawa and Joseon societies were stagnant or feudal in simple European senses.',
        'That status orders were rigid in practice; wealth, adoption, and mobility blurred boundaries.',
      ],
      sixtySeconds:
        'Tokugawa Japan stabilized through bakuhan domains, alternate attendance, status order, and controlled foreign gateways while commerce and cities flourished. Joseon Korea rebuilt Confucian yangban order after invasions. Taiwan shifted from Dutch to Zheng to Qing rule with Han migration transforming Indigenous island. Taiwan’s Indigenous peoples faced Dutch, Zheng, and Qing colonisation in these centuries.',
      whereThisLands:
        'Qing crisis and foreign intervention, next unit, breaks these orders’ external frame.',
    },
    hours: 5,
    accelerated: true,
    period: { primary: 'P5', dateRange: '1600–1800' },
    prerequisites: ['h09'], prerequisiteWaivers: ['h09'],
    claims: [
      { id: 'C01', claim: 'Bakuhan system combined bakufu, daimyo domains, alternate attendance.' },
      { id: 'C02', claim: 'Status order ranked samurai, peasants, artisans, merchants; practice blurred.' },
      { id: 'C03', claim: 'Sakoku controlled gateways, not total isolation.' },
      { id: 'C04', claim: 'Commercial agriculture, Osaka markets, urban culture flourished.' },
      { id: 'C05', claim: 'Joseon rebuilt after Japanese and Manchu invasions under yangban order.' },
      { id: 'C06', claim: 'Taiwan passed Dutch to Zheng to Qing with Han migration.' },
      { id: 'C07', claim: 'Rice taxation and village self-governance structured rural life.' },
      { id: 'C08', claim: 'Neo-Confucian ritual and education ordered Joseon society.' },
      { id: 'C09', claim: 'Indigenous peoples faced displacement and violence in Taiwan and Hokkaido frontiers.' },
    ],
    sections: {
      narrative: [
        B('Toyotomi Hideyoshi unified Japan, invaded Korea in 1592–98 with devastating consequences, and died; Tokugawa Ieyasu won Sekigahara (1600), founded shogunate 1603, destroyed Toyotomi at Osaka (1615), and systematized control: daimyo classified, alternate attendance required, castles and marriages regulated, Christianity suppressed after Shimabara rebellion (1637–38), foreign trade confined to gateways.', ['C01', 'C03', 'C05'], [R('new-cambridge-history-of-japan', 'chapters on Tokugawa founding in Tokugawa, Joseon and Taiwan, 1600–1800')], 'Unification and control'),
        B('Joseon Korea suffered Imjin War Japanese invasions, Ming intervention, then Manchu invasions forcing tributary submission to Qing in 1637. Reconstruction emphasized Neo-Confucian ritual, yangban dominance, examinations, private academies (seowon), and factional politics. Commercialization, private trade with Qing and Japan through Uiju and Tsushima, and agricultural recovery proceeded within status order.', ['C05', 'C08'], [R('park-korea-a-history', 'chapters on Joseon after invasions')], 'Korea rebuilt'),
        B('Taiwan’s Indigenous Austronesian societies encountered Dutch East India Company colonization at Tainan (1624), sugar and deer trade, and missionization; Zheng Chenggong expelled Dutch in 1662, ruling as Ming loyalist base; Qing annexed in 1683, restricting then permitting Han migration, developing sugar and rice exports, and governing Indigenous peoples through frontier policies and violence.', ['C06', 'C09'], [R('holcombe-history-of-east-asia', 'chapters on Taiwan transitions in Tokugawa, Joseon and Taiwan, 1600–1800')], 'Taiwan: Dutch, Zheng, Qing'),
      ],
      society: [
        B('Tokugawa villages governed themselves through headmen, five-household groups, irrigation and tax allocation in rice, under daimyo and bakufu oversight. Commercial crops, by-employment, merchant houses in Osaka and Edo and Kyoto, moneylending, and publishing created wealthy commoners beneath samurai status. Urban culture — kabuki, ukiyo-e, literature — flourished in pleasure quarters and print markets.', ['C07', 'C04', 'C02'], [R('new-cambridge-history-of-japan', 'chapters on Tokugawa society in Tokugawa, Joseon and Taiwan, 1600–1800')], 'Villages, merchants, cities'),
        B('Joseon yangban monopolized office and land through examinations, lineage, and seowon academies; chungin specialists, commoners, and enslaved people (nobi) filled ranked order. Confucian family ritual, genealogy, and education reproduced status; commercialization and private academies and factionalism strained it. Women’s lives narrowed under Neo-Confucian norms with property and education exceptions by class.', ['C08', 'C02'], [R('park-korea-a-history', 'chapters on yangban society in Tokugawa, Joseon and Taiwan, 1600–1800')], 'Yangban order'),
        B('Frontiers reveal state violence: Matsumae domain trade and exploitation of Ainu in Ezo (Hokkaido), Satsuma domination of Ryukyu kingdom, Qing and Han displacement of Taiwan Indigenous peoples. Controlled exchange gateways were also colonial frontiers — early modern empire within East Asia before Western imperialism. Qing rule over Taiwan and Tokugawa rule over Ezo were colonial projects launched from within the region.', ['C09', 'C03'], [R('holcombe-history-of-east-asia', 'chapters on frontiers in Tokugawa, Joseon and Taiwan, 1600–1800')], 'Gateways as frontiers'),
      ],
      evidence: [
        B('Domain records, village documents, merchant ledgers, Joseon annals and diaries, Dutch East India Company archives for Nagasaki and Taiwan, and Qing Taiwan records document administration and commerce in detail. Each archive frames order from ruler and merchant perspective; peasant petitions, uprising records, and Indigenous oral histories counterbalance. Dutch company archives for Nagasaki and Taiwan, domain records, village documents, and Joseon annals each frame order and commerce from interested positions.', ['C01', 'C06'], [R('new-cambridge-history-of-japan', 'chapters on Tokugawa records in Tokugawa, Joseon and Taiwan, 1600–1800')], 'Domain and company archives'),
        B('Maps, paintings, printed books, and material culture — ukiyo-e, porcelain, lacquer exports — show commercial and urban life and foreign knowledge through Dutch learning (rangaku). Joseon maps, genealogies, and seowon records show Confucian order materialized. Representation versus practice requires local corroboration. Ukiyo-e, porcelain, lacquer, maps, and printed books show urban commercial life and Dutch learning, while Joseon genealogies and academy records show yangban reproduction.', ['C04', 'C08'], [R('park-korea-a-history', 'chapters on material culture in Tokugawa, Joseon and Taiwan, 1600–1800')], 'Print and images'),
        B('Indigenous evidence for Taiwan and Hokkaido — archaeology, oral tradition, colonial records read against grain — recovers societies state archives label barbarian and frontier. Naming and counting Indigenous peoples through colonial categories distorts; community histories revise. Ainu and Taiwan Indigenous oral histories preserve land, kinship, and resistance that Qing, Dutch, and Japanese records flatten into frontier labels.', ['C09'], [R('holcombe-history-of-east-asia', 'chapters on Indigenous evidence in Tokugawa, Joseon and Taiwan, 1600–1800')], 'Indigenous archives'),
      ],
      interpretations: [
        B('Sakoku as isolation versus controlled gateways: trade volumes, Dutch and Chinese and Korean and Ryukyu and Ainu channels, and rangaku knowledge support managed openness; Christianity suppression and travel bans show coercive control. Neither hermit kingdom nor free trade fits. Dutch, Chinese, Korean, Ryukyu, and Ainu channels carried goods, books, and intelligence continuously, while Christianity suppression and travel bans show coercive control.', ['C03'], { synthesis: 'Weighs Tokugawa and Joseon stability against commercial change beneath status order in Park and the New Cambridge History of Japan; the combined verdict is original here.' }, 'Isolation or gateways?'),
        B('Tokugawa and Joseon stagnation versus commercial dynamism: urbanization, markets, publishing, agricultural productivity support dynamism within status and fiscal constraints that later limited state adaptation. Feudal labels obscure bakuhan and yangban specificity. Publishing, urban consumption, and agricultural improvement grew inside status orders that taxed rice and ranked birth, so dynamism and constraint coexisted.', ['C04', 'C02'], [R('park-korea-a-history', 'chapters on stagnation debate in Tokugawa, Joseon and Taiwan, 1600–1800')], 'Stagnant or dynamic?'),
        B('Taiwan incorporation is read as Qing frontier development, Han settler colonialism, and Indigenous dispossession combined. Sugar and rice exports and migration transformed island; Indigenous resistance and adaptation persisted. Development language without dispossession fails evidence. Qing land policy, Han settlement, and Indigenous resistance must be counted together; exports alone cannot carry a development verdict.', ['C06', 'C09'], { synthesis: 'Weighs Qing frontier development against Han settler colonialism and Indigenous dispossession; the combined verdict is this unit’s synthesis.' }, 'Development or settler colonialism?'),
      ],
      limits: [
        B('The period frame is state-centred; Ryukyu, Ainu, and Taiwan Indigenous histories exceed it. Korea English coverage thin — Park anchors, in-language gap named. Regional variation within domains and provinces is large. Ryukyu, Ainu, and Taiwan Indigenous histories exceed the state frames of Tokugawa, Joseon, and Qing, and domain or provincial variation was large.', ['C05', 'C09'], [R('park-korea-a-history', 'chapters on coverage in Tokugawa, Joseon and Taiwan, 1600–1800')], 'Chronology and coverage'),
        B('Income, population, trade through smuggling and gateways estimated; women and commoner and Indigenous voices mediated. Strong claims concern institutions; weak claims exact welfare. Smuggling through gateways, women’s and commoner experience, and Indigenous voices are mediated or estimated, so welfare claims need ranges and definitions. Rice wages, heights, and tax burdens measure different things; none alone settles whether commoners lived better.', ['C04'], [R('new-cambridge-history-of-japan', 'chapters on evidence limits for Tokugawa, Joseon and Taiwan, 1600–1800')], 'Honest limits'),
      ],
    },
    cards: [
      { id: 'h11-card-1', front: 'What was bakuhan system?', back: 'Bakufu shogunate plus daimyo domains, alternate attendance in Edo, regulated castles and marriages.', claimIds: ['C01'], refs: [R('new-cambridge-history-of-japan', 'chapters on bakuhan in Tokugawa, Joseon and Taiwan, 1600–1800')] },
      { id: 'h11-card-2', front: 'What were sakoku gateways?', back: 'Nagasaki Dutch and Chinese, Tsushima Korea, Satsuma Ryukyu, Matsumae Ezo — controlled exchange, not isolation.', claimIds: ['C03'], refs: [R('new-cambridge-history-of-japan', 'chapters on sakoku in Tokugawa, Joseon and Taiwan, 1600–1800')] },
      { id: 'h11-card-3', front: 'Name Tokugawa status order.', back: 'Samurai, peasants, artisans, merchants ranked; wealth and mobility blurred boundaries in practice.', claimIds: ['C02'], refs: [R('new-cambridge-history-of-japan', 'chapters on status in Tokugawa, Joseon and Taiwan, 1600–1800')] },
      { id: 'h11-card-4', front: 'What invasions devastated Joseon?', back: 'Japanese Imjin War 1592–98, Manchu invasions 1627/1636 forcing Qing tributary submission.', claimIds: ['C05'], refs: [R('park-korea-a-history', 'chapters on invasions in Tokugawa, Joseon and Taiwan, 1600–1800')] },
      { id: 'h11-card-5', front: 'Who were yangban?', back: 'Joseon aristocratic scholar-officials monopolizing office and land via examinations, lineage, seowon academies.', claimIds: ['C08'], refs: [R('park-korea-a-history', 'chapters on yangban in Tokugawa, Joseon and Taiwan, 1600–1800')] },
      { id: 'h11-card-6', front: 'Trace Taiwan rulers 1624–1683.', back: 'Dutch colonization 1624–62, Zheng regime expelled Dutch, Qing annexation 1683 with Han migration.', claimIds: ['C06'], refs: [R('holcombe-history-of-east-asia', 'chapters on Taiwan in Tokugawa, Joseon and Taiwan, 1600–1800')] },
      { id: 'h11-card-7', front: 'How did villages govern under Tokugawa?', back: 'Headmen, five-household groups, irrigation and tax allocation in rice under domain oversight.', claimIds: ['C07'], refs: [R('new-cambridge-history-of-japan', 'chapters on villages in Tokugawa, Joseon and Taiwan, 1600–1800')] },
      { id: 'h11-card-8', front: 'What frontiers show early modern colonialism?', back: 'Matsumae-Ainu Ezo, Satsuma-Ryukyu, Qing and Han Taiwan Indigenous displacement.', claimIds: ['C09'], refs: [R('holcombe-history-of-east-asia', 'chapters on frontiers in Tokugawa, Joseon and Taiwan, 1600–1800')] },
    ],
    quiz: [
      { id: 'h11-q1', question: 'Alternate attendance required daimyo to…', options: ['spend periods in Edo under shogunal watch controlling daimyo loyalty', 'live permanently in Kyoto', 'abolish their domains and surrender castles to shogunal deputies', 'serve in Korea as garrison commanders'], correct: 0, explanation: 'Sankin-kōtai controlled daimyo loyalty and resources.', claimIds: ['C01'], refs: [R('new-cambridge-history-of-japan', 'chapters on sankin-kotai in Tokugawa, Joseon and Taiwan, 1600–1800')] },
      { id: 'h11-q2', question: 'Sakoku is best described as…', options: ['total isolation, with no foreign trade or contact permitted anywhere', 'controlled foreign gateways through Nagasaki', 'Christian missionary rule', 'free trade through every port'], correct: 1, explanation: 'Nagasaki and Tsushima and Satsuma and Matsumae channels operated.', claimIds: ['C03'], refs: [R('new-cambridge-history-of-japan', 'chapters on sakoku in Tokugawa, Joseon and Taiwan, 1600–1800')] },
      { id: 'h11-q3', question: 'Joseon yangban power rested on…', options: ['warrior domains governed by hereditary lords', 'Buddhist monasteries holding tax-exempt land', 'examinations, lineage, land, seowon academies dominating office', 'merchant guilds controlling markets, credit'], correct: 2, explanation: 'Confucian aristocracy dominated office and land.', claimIds: ['C08'], refs: [R('park-korea-a-history', 'chapters on yangban in Tokugawa, Joseon and Taiwan, 1600–1800')] },
      { id: 'h11-q4', question: 'Taiwan was annexed by Qing in…', options: ['1624, when the Dutch built Fort Zeelandia on Taiwan’s coast', '1662, when Zheng Chenggong expelled the Dutch', '1895, when Qing ceded Taiwan to Japan', '1683, after the Zheng regime surrendered to Qing forces'], correct: 3, explanation: 'After Zheng regime, Qing incorporated Taiwan.', claimIds: ['C06'], refs: [R('holcombe-history-of-east-asia', 'chapters on Taiwan 1683 in Tokugawa, Joseon and Taiwan, 1600–1800')] },
      { id: 'h11-q5', question: 'Imjin War refers to…', options: ['Japanese invasions of Korea 1592–98', 'Manchu invasion of Korea forcing Joseon submission to Qing rule', 'Dutch war against the Zheng regime for control of Taiwan', 'Mongol invasions of Japan launched'], correct: 0, explanation: 'Hideyoshi invasions devastated Joseon.', claimIds: ['C05'], refs: [R('park-korea-a-history', 'chapters on Imjin in Tokugawa, Joseon and Taiwan, 1600–1800')] },
      { id: 'h11-q6', question: 'Tokugawa commercial dynamism included…', options: ['abolition of money, with rice used for every market transaction', 'Osaka rice markets, merchant houses, publishing', 'rice tax abolition, freeing villages', 'no cities, since Tokugawa policy confined population to farming villages'], correct: 1, explanation: 'Markets flourished within status order.', claimIds: ['C04'], refs: [R('new-cambridge-history-of-japan', 'chapters on commerce in Tokugawa, Joseon and Taiwan, 1600–1800')] },
    ],
    prompts: [
      {
        id: 'h11-p1',
        title: 'Conflicting interpretations: sakoku isolation or controlled gateways?',
        promptKind: 'conflicting-interpretations',
        scenario:
          'Evaluate sakoku as isolation versus managed gateways using Nagasaki, Tsushima, Satsuma, Matsumae trade, rangaku, Christianity suppression, and travel bans.',
        clarifying: ['What flows continued, what was blocked?', 'Who controlled each gateway and profited?'],
        outline: ['State both readings fairly', 'Examine gateway trade and knowledge', 'Examine suppression and bans', 'Assess frontier colonial dimension', 'Reach weighted judgment'],
        claimIds: ['C03', 'C09'],
        refs: [R('new-cambridge-history-of-japan', 'chapters on sakoku debate in Tokugawa, Joseon and Taiwan, 1600–1800')],
        rubricSourceIds: ['new-cambridge-history-of-japan', 'holcombe-history-of-east-asia'],
        criteria: {
          steelman: 'Presents isolation reading at full strength — full credit states Tokugawa isolation in terms its proponents would recognise, with its best evidence named',
          concession: 'Concedes coercive bans and suppression real, specifically gateway records richer than evidence for smuggling and coastal contact, and lets that concession narrow the conclusion rather than decorating it',
          answer: 'Tests readings against gateway evidence — full credit requires naming all four gateways and what flowed through each, carried by Nagasaki, Tsushima, Ryukyu, and Matsumae gateways against Christian suppression and travel bans rather than by general claims about the period',
          sources: 'Uses Dutch, domain, Korean records, tying each load-bearing claim to Nagasaki, Tsushima, Ryukyu, and Matsumae gateways against Christian suppression and travel bans and stating who produced each source and why',
          limits: 'Notes smuggling volume uncertainty — gateway records richer than evidence for smuggling and coastal contact — rather than offering generic caution about incomplete evidence',
          noOverclaim: 'Avoids hermit kingdom stereotype; figures stay as ranges with period and category stated, and inference is marked where gateway records richer than evidence for smuggling and coastal contact is concerned',
          tone: 'Judges control system precisely, treating Dutch, Chinese, Korean, Ryukyuan, and Ainu traders as historical actors with reasons, without caricature, euphemism, or present-day slogans',
          nextStep: 'Names gateway archive refining flows — quantifying gateway flows of goods, books, and intelligence — with the result that would change the answer stated in advance',
        },
        modelAnswer: {
          steelman: 'Christianity suppressed, Japanese travel abroad banned, most Europeans excluded — isolation language captures coercion. Suppression of Christianity and bans on travel were coercive enough that isolation language captures something real.',
          answer: 'Yet Dutch and Chinese at Nagasaki, Korea via Tsushima, Ryukyu via Satsuma, Ainu via Matsumae carried goods, books, intelligence continuously. Managed gateways with colonial frontiers fits better than isolation. Books, copper, silver, and intelligence moved through those gateways in quantities isolation language cannot explain, while Ezo and Ryukyu were governed as colonial frontiers. Coercive bans on Christianity and travel made the system controlled and unequal, not closed.',
          limits: 'Smuggling unquantified; domain records uneven. The concrete limit is gateway records richer than evidence for smuggling and coastal contact, so claims depending on it stay provisional and ranged.',
          tone: 'Controlled, not closed — distinction matters for 1853 opening. Tsushima records refine Korea channel. Managed gateways with colonial frontiers replaces a slogan with a mechanism.',
        },
      },
      {
        id: 'h11-p2',
        title: 'Cross-region comparison: status orders — Tokugawa, Joseon, Qing',
        promptKind: 'cross-region',
        scenario:
          'Compare status orders in Tokugawa Japan, Joseon Korea, Qing China: hereditary rank, examinations, commerce, mobility, rural governance. How did each combine hierarchy with commercialization?',
        clarifying: ['How was status inherited, bought, or earned?', 'Where did merchants fit officially and practically?'],
        outline: ['Sketch each status order', 'Compare examinations and mobility', 'Compare commerce within hierarchy', 'Compare rural governance', 'Draw conclusions'],
        claimIds: ['C02', 'C07', 'C08'],
        refs: [R('holcombe-history-of-east-asia', 'chapters on status orders compared')],
        rubricSourceIds: ['park-korea-a-history', 'new-cambridge-history-of-japan'],
        criteria: {
          steelman: 'States rigid hierarchy reading fairly — full credit states status hierarchy as frozen birth order in terms its proponents would recognise, with its best evidence named',
          concession: 'Concedes legal rank constrained lives, specifically legal categories that lag commercial practice in all three states, and lets that concession narrow the conclusion rather than decorating it',
          answer: 'Compares inheritance, exams, commerce, governance — full credit requires comparing examination mobility, hereditary status, and merchant wealth across all three',
          sources: 'Uses records from all three societies, tying each load-bearing claim to samurai, yangban, nobi, banners, examinations, and merchant wealth and stating who produced each source and why',
          limits: 'Notes regional and class variation — legal categories that lag commercial practice in all three states — rather than offering generic caution about incomplete evidence',
          noOverclaim: 'Avoids feudal label flattening differences; figures stay as ranges with period and category stated, and inference is marked where legal categories that lag commercial practice in all three states is concerned',
          tone: 'Compares symmetrically, treating samurai, yangban, merchants, commoners, and nobi as historical actors with reasons, without caricature, euphemism, or present-day slogans',
          nextStep: 'Names 19th-century pressures testing orders — comparing mobility routes and their family-advantage limits across the three — with the result that would change the answer stated in advance',
        },
        modelAnswer: {
          steelman: 'Legal status — samurai and peasant and artisan and merchant, yangban and commoner and nobi, banner and gentry and commoner — ranked birth and occupation.',
          answer: 'Examinations opened Qing and Joseon office within family advantage; Tokugawa samurai hereditary without examinations, merchants wealthy beneath status. Commerce blurred all three; village and gentry mediation governed rurally. Wealthy merchants, examination families, and village headmen each converted money or learning into local authority that legal status alone did not grant. Hierarchy with mobility, differently assembled. Commercialization blurred hierarchy without abolishing it.',
          limits: 'Practice varied by domain and province and class; women and enslaved voices mediated. Hierarchy with differently assembled mobility is stated without softening hereditary privilege.',
          tone: 'No simple feudalism — specific orders. Western intervention later stressed each differently. Legal rank and lived wealth are distinguished in each society.',
        },
      },
    ],
    map: {
      title: 'Tokugawa, Joseon, Taiwan gateways',
      dateLabel: '1600–1800 (schematic)',
      caveat:
        'Gateways controlled flows; smuggling and frontier violence exceeded official channels shown.',
      places: [
        { name: 'Edo', note: 'Shogunal capital, alternate attendance', certainty: 'attested' },
        { name: 'Nagasaki', note: 'Dutch and Chinese trade gateway', certainty: 'attested' },
        { name: 'Tsushima', note: 'Korea trade and diplomacy channel', certainty: 'attested' },
        { name: 'Hanseong (Seoul)', note: 'Joseon capital, yangban order', certainty: 'attested' },
        { name: 'Tainan / Taiwan', note: 'Dutch, Zheng, Qing transitions', certainty: 'attested' },
        { name: 'Ryukyu / Ezo', note: 'Satsuma and Matsumae frontier domination', certainty: 'approximate' },
      ],
      routes: [{ from: 'Nagasaki', to: 'Osaka / Edo', note: 'Imported goods and Dutch learning circulation' }],
      refs: [R('holcombe-history-of-east-asia', 'chapters on gateway geography in Tokugawa, Joseon and Taiwan, 1600–1800')],
    },
    timeline: [
      { dateLabel: '1592–98', label: 'Imjin War', note: 'Japanese invasions devastate Joseon' },
      { dateLabel: '1603', label: 'Tokugawa shogunate founded', note: 'Bakuhan order begins' },
      { dateLabel: '1636–39', label: 'Manchu invasion and Shimabara rebellion', note: 'Joseon submission; Japan gateway controls tighten' },
      { dateLabel: '1662 / 1683', label: 'Zheng expels Dutch; Qing annexes Taiwan', note: 'Island incorporated into Qing' },
      { dateLabel: '1700s', label: 'Commercial flourishing', note: 'Edo and Osaka markets, Joseon recovery, Taiwan exports' },
    ],
    reading: [
      ['new-cambridge-history-of-japan', 'Tokugawa bakuhan, sakoku, society'],
      ['park-korea-a-history', 'Joseon invasions, yangban, reconstruction'],
      ['holcombe-history-of-east-asia', 'Taiwan, frontiers, status comparison'],
      ['openstax-world-history-volume-2', 'Open textbook orientation (cite and link only)'],
    ],
  }),
  makeUnit({
    id: 'h12',
    sectionId: 'east-asia',
    title: 'Qing crisis and foreign intervention',
    question:
      'How did Opium Wars, internal rebellions, treaty ports, and reform attempts transform Qing China under foreign pressure?',
    summary:
      'Opium trade and wars, Nanjing and Tianjin treaties, Taiping and other rebellions, Self-Strengthening, treaty-port society, Sino-Japanese War and scramble for concessions, 1800–1911.',
    entry: {
      invitation:
        'British opium, grown in India and smuggled into China, reversed silver flows and provoked war; treaty ports, rebellions killing tens of millions, and reformers followed.',
      whyItMatters:
        'Qing crisis linked South and East Asian colonial histories through opium, and forced institutional transformation whose successes and failures shaped modern China.',
      shortAnswer:
        'By 1800 Qing faced population pressure, fiscal rigidity, corruption, and silver outflow as British opium imports from India grew. Commissioner Lin Zexu’s suppression in 1839 triggered First Opium War; Treaty of Nanjing (1842) ceded Hong Kong, opened five treaty ports, fixed tariffs, and granted extraterritoriality. Taiping Rebellion (1850–64), led by Hong Xiuquan’s Christian-inspired Heavenly Kingdom, devastated Yangtze valley with perhaps 20–30 million deaths; Nian and Muslim rebellions compounded crisis. Second Opium War (1856–60) opened more ports, legalized opium, and burned Summer Palace. Self-Strengthening officials built arsenals, shipyards, telegraphs, and schools while preserving Confucian order; treaty ports such as Shanghai became commercial and industrial enclaves with foreign concessions and Chinese merchant-industrialists. Defeat by Japan in 1894–95, loss of Taiwan and Korea influence, scramble for concessions, Hundred Days Reform failure (1898), and Boxer uprising and intervention (1900) radicalized reform and revolution toward Qing fall in 1911.',
      canSay: [
        'Opium imports reversed silver flows; Nanjing treaty imposed Hong Kong cession, treaty ports, extraterritoriality.',
        'Taiping and other rebellions killed tens of millions amid fiscal and social crisis.',
        'Self-Strengthening built arsenals and industry; defeat by Japan and Boxer crisis radicalized reform and revolution.',
      ],
      shouldNotClaim: [
        'That foreign pressure alone caused Qing crisis; internal fiscal, demographic, ecological strains preceded it.',
        'That Self-Strengthening simply failed; industry, navy, education foundations were laid unevenly.',
      ],
      sixtySeconds:
        'Opium, silver outflow, population and fiscal pressure, and rebellion broke Qing order; Opium Wars imposed treaty ports and Hong Kong cession. Taiping devastation, Self-Strengthening industry, defeat by Japan, and Boxer intervention pushed China toward revolution. By 1911 the Qing fell, and revolution opened the next century’s struggles.',
      whereThisLands:
        'Japanese transformation and regional imperialism, next unit, is the other side of Qing defeat.',
    },
    hours: 5,
    accelerated: false,
    period: { primary: 'P6', dateRange: '1800–1911' },
    prerequisites: ['h10'],
    claims: [
      { id: 'C01', claim: 'Opium imports reversed silver flows, strained Qing fiscal and social order.' },
      { id: 'C02', claim: 'Nanjing treaty ceded Hong Kong, opened ports, extraterritoriality.' },
      { id: 'C03', claim: 'Taiping rebellion devastated Yangtze, tens of millions died.' },
      { id: 'C04', claim: 'Second Opium War expanded ports, legalized opium, burned Summer Palace.' },
      { id: 'C05', claim: 'Self-Strengthening built arsenals, shipyards, telegraphs, schools.' },
      { id: 'C06', claim: 'Treaty ports became commercial and industrial enclaves with Chinese capital.' },
      { id: 'C07', claim: 'Defeat by Japan 1894–95 lost Taiwan and Korea influence, triggered scramble.' },
      { id: 'C08', claim: 'Hundred Days Reform failed; Boxer crisis radicalized politics.' },
      { id: 'C09', claim: 'Internal strains preceded and interacted with foreign pressure.' },
    ],
    sections: {
      narrative: [
        B('British East India Company opium from Bengal, sold through private merchants at Guangzhou, addicted consumers, corrupted officials, and drained silver after 1820s. Lin Zexu destroyed opium stocks in 1839; Britain warred for trade and diplomatic terms, defeating Qing forces with steam gunboats. Nanjing (1842) and supplementary treaties established treaty-port system, most-favored-nation clauses, fixed tariffs, extraterritorial jurisdiction for foreigners.', ['C01', 'C02'], [R('cambridge-history-of-china', 'chapters on Opium War in Qing crisis and foreign intervention, 1800–1911')], 'Opium and treaty system'),
        B('Hong Xiuquan, failed examination candidate influenced by Christian tracts, proclaimed Heavenly Kingdom; Taiping armies took Nanjing in 1853, implemented land ritual reforms, fought Qing and foreign-backed forces until 1864. Nian in north, Muslim rebellions in Yunnan and Shaanxi and Gansu, and local militia militarization transformed state-society relations. Zeng Guofan’s Hunan Army and Li Hongzhang’s forces saved Qing with regional power consequences.', ['C03', 'C09'], [R('cambridge-history-of-china', 'chapters on Taiping rebellion in Qing crisis and foreign intervention, 1800–1911')], 'Rebellion and regional armies'),
        B('Self-Strengthening (1861–95) officials Zeng, Li, Zuo Zongtang built Jiangnan Arsenal, Fuzhou shipyard, telegraphs, mines, railways debated, students abroad, Beiyang navy. Defeat by Meiji Japan in Korea and Taiwan war (1894–95) exposed limits; Treaty of Shimonoseki ceded Taiwan, recognized Korean independence, imposed indemnity. Scramble for concessions, Hundred Days Reform (1898) suppressed by Cixi, Boxer anti-foreign uprising and Eight-Nation intervention (1900) followed.', ['C05', 'C07', 'C08'], [R('cambridge-history-of-china', 'chapters on Self-Strengthening to Boxers')], 'Reform, defeat, radicalization'),
      ],
      society: [
        B('Treaty ports — Shanghai, Tianjin, Guangzhou, Hankou — combined foreign concessions, customs service under Robert Hart, Chinese merchant-industrialists, compradors, workers, newspapers, and new schools. Coastal transformation contrasted interior agrarian crisis: tenancy, taxes, opium addiction, banditry, migration overseas to Southeast Asia and Americas as laborers and merchants.', ['C06', 'C01'], [R('clark-oxford-handbook-of-cities-in-world-history', 'chapters on treaty ports in Qing crisis and foreign intervention, 1800–1911')], 'Treaty-port society'),
        B('Women’s lives shifted through missionary schools, anti-footbinding campaigns, textile factory labor, and reformist journalism, within Confucian family norms. Qiu Jin, revolutionary feminist executed 1907, symbolized new politics. Christian missions built hospitals and schools while provoking anti-foreign resentment culminating in Boxer violence against converts. Mission schools opened doors for some women while missionary privilege fed the resentment Boxers turned on converts.', ['C08', 'C06'], [R('holcombe-history-of-east-asia', 'chapters on women and missions')], 'Gender, missions, reform'),
        B('Fiscal state strained: land tax rigidity, likin transit taxes, customs revenue pledged to indemnities and loans, provincial retention. Reformers debated constitution, parliament, education, industry; revolutionaries under Sun Yat-sen organized overseas Chinese networks. Qing late reforms — abolishing examinations 1905, new armies, assemblies — came too late to preserve dynasty.', ['C09', 'C05'], [R('cambridge-history-of-china', 'chapters on late Qing reforms')], 'Fiscal crisis and late reform'),
      ],
      evidence: [
        B('Treaty texts, customs statistics, opium trade records, missionary reports, Qing memorials, Taiping documents, and foreign newspapers document crisis from opposed positions. Death tolls for Taiping and famine carry wide ranges; opium consumption and addiction estimates are politically charged then and now. Treaty texts, customs statistics, missionary reports, Qing memorials, and Taiping documents must be weighted by provenance, especially for death tolls.', ['C01', 'C03'], [R('cambridge-history-of-china', 'chapters on crisis sources in Qing crisis and foreign intervention, 1800–1911')], 'Opposed archives'),
        B('Treaty-port archaeology, arsenal and shipyard records, photographs, and industrial remains materialize Self-Strengthening. Shanghai concession archives and Chinese merchant records show collaboration and competition, not simple foreign domination or national resistance. Arsenal and shipyard remains, photographs, and merchant records together show technology transfer negotiated through Chinese officials and capital.', ['C05', 'C06'], [R('clark-oxford-handbook-of-cities-in-world-history', 'chapters on Shanghai evidence in Qing crisis and foreign intervention, 1800–1911')], 'Industry in material form'),
        B('Boxer posters, missionary martyrdom accounts, Eight-Nation expedition photographs, and Qing court records frame 1900 violence through propaganda. Reading them together distinguishes anti-foreign, anti-Christian, dynastic, and local grievance motives. Anti-foreign, anti-Christian, dynastic, and local grievance motives overlapped in 1900 and cannot be reduced to one slogan.', ['C08'], [R('holcombe-history-of-east-asia', 'chapters on Boxer sources in Qing crisis and foreign intervention, 1800–1911')], 'Boxer propaganda'),
      ],
      interpretations: [
        B('Qing decline is read as foreign imperialism destroying viable order, as internal dynastic decay, and as interaction: fiscal and demographic and ecological strains made opium and treaty shocks catastrophic; foreign intervention then blocked adaptation through indemnities, concessions, tariff limits. Combined causation fits chronology. Neither foreign shock nor internal strain alone predicts the timing: opium, rebellion, indemnities, and blocked reform compounded in sequence.', ['C09', 'C01', 'C02'], { synthesis: 'Weighs foreign-imposition against internal-crisis explanations of Qing collapse in Holcombe and Osterhammel; the combined weighting is this unit’s synthesis.' }, 'Imperialism or decay?'),
        B('Self-Strengthening judged failure by 1895 defeat, foundation by industry and education and naval institutions later regimes inherited. Regional, factional implementation and Confucian preservation aims limited transformation; comparison with Meiji centralization clarifies institutional differences without cultural determinism. Arsenals, shipyards, schools, and naval institutions were inherited by later regimes even though regional, factional implementation limited transformation before 1895.', ['C05', 'C07'], [R('cambridge-history-of-china', 'chapters on Self-Strengthening debate in Qing crisis and foreign intervention, 1800–1911')], 'Failure or foundation?'),
        B('Taiping read as proto-revolutionary peasant movement, religious theocracy, and catastrophic civil war. Land ritual reforms, women’s roles, and anti-Manchu ideology support social revolution elements; hierarchy, violence, and failure to build durable administration qualify. Death toll uncertainty requires range discipline. Land ritual reforms, women’s roles, and anti-Manchu ideology coexist with hierarchy and catastrophic violence, so no single label captures Taiping.', ['C03'], { synthesis: 'Weighs Taiping as religious revolution, social rebellion, and civil war in Holcombe and the Cambridge History of China; the combined characterisation is original here.' }, 'What was Taiping?'),
      ],
      limits: [
        B('This unit ends in 1914; the Qing fall of 1911 and the republic come next. Korea and Japan trajectories diverge next unit; Taiwan under Japanese rule after 1895 treated there. Interior and frontier rebellions compressed. Interior and frontier rebellions are compressed here, and Taiwan after 1895 and Korea and Japan follow trajectories treated in the next unit.', ['C07'], [R('holcombe-history-of-east-asia', 'chapters on chronology in Qing crisis and foreign intervention, 1800–1911')], 'Chronology note'),
        B('Opium addiction, rebellion deaths, income figures contested; peasant and women voices mediated. Strong claims concern treaties and institutions; weak claims exact social quantities. Addiction, rebellion deaths, and income figures are politically charged estimates, while peasant and women’s voices survive mainly through officials and missionaries. A Boxer woman’s own account rarely survives; magistrates and missionaries wrote down what they feared or hoped.', ['C01', 'C03'], [R('osterhammel-transformation-of-the-world', 'chapters on evidence limits for Qing crisis and foreign intervention, 1800–1911')], 'Honest limits'),
      ],
    },
    cards: [
      { id: 'h12-card-1', front: 'Why did opium reverse silver flows?', back: 'British Indian opium imports exceeded Chinese exports, draining silver, corrupting officials, addicting consumers.', claimIds: ['C01'], refs: [R('cambridge-history-of-china', 'chapters on opium trade in Qing crisis and foreign intervention, 1800–1911')] },
      { id: 'h12-card-2', front: 'What did Treaty of Nanjing (1842) impose?', back: 'Hong Kong cession, five treaty ports, fixed tariffs, extraterritoriality, indemnity.', claimIds: ['C02'], refs: [R('cambridge-history-of-china', 'chapters on Nanjing in Qing crisis and foreign intervention, 1800–1911')] },
      { id: 'h12-card-3', front: 'Who led Taiping, and what scale?', back: 'Hong Xiuquan’s Heavenly Kingdom from Nanjing; 1850–64 war, perhaps 20–30 million deaths.', claimIds: ['C03'], refs: [R('cambridge-history-of-china', 'chapters on Taiping in Qing crisis and foreign intervention, 1800–1911')] },
      { id: 'h12-card-4', front: 'What happened in Second Opium War?', back: 'More ports opened, opium legalized, Summer Palace burned 1860, foreign legations in Beijing.', claimIds: ['C04'], refs: [R('cambridge-history-of-china', 'chapters on Second Opium War')] },
      { id: 'h12-card-5', front: 'What did Self-Strengthening build?', back: 'Arsenals, shipyards, telegraphs, mines, schools, Beiyang navy under Zeng and Li and Zuo officials.', claimIds: ['C05'], refs: [R('cambridge-history-of-china', 'chapters on Self-Strengthening in Qing crisis and foreign intervention, 1800–1911')] },
      { id: 'h12-card-6', front: 'What was treaty-port Shanghai?', back: 'Foreign concessions, customs, Chinese merchant-industrialists, workers, newspapers — commercial and industrial enclave.', claimIds: ['C06'], refs: [R('clark-oxford-handbook-of-cities-in-world-history', 'chapters on Shanghai in Qing crisis and foreign intervention, 1800–1911')] },
      { id: 'h12-card-7', front: 'What did Shimonoseki (1895) impose?', back: 'Taiwan cession to Japan, Korean independence recognized, indemnity after Sino-Japanese War defeat.', claimIds: ['C07'], refs: [R('cambridge-history-of-china', 'chapters on Shimonoseki in Qing crisis and foreign intervention, 1800–1911')] },
      { id: 'h12-card-8', front: 'What were Hundred Days and Boxers?', back: '1898 reform edicts suppressed by Cixi; 1900 anti-foreign Boxer uprising, Eight-Nation intervention.', claimIds: ['C08'], refs: [R('holcombe-history-of-east-asia', 'chapters on 1898-1900 in Qing crisis and foreign intervention, 1800–1911')] },
    ],
    quiz: [
      { id: 'h12-q1', question: 'Lin Zexu’s opium suppression in 1839 triggered…', options: ['the Taiping Rebellion directly, when Hong Xiuquan proclaimed his kingdom', 'the Boxer uprising, when foreign legations', 'First Opium War, leading Britain to impose the Nanjing treaty', 'the Sino-Japanese War, fought'], correct: 2, explanation: 'Britain warred, imposing Nanjing treaty 1842.', claimIds: ['C02', 'C01'], refs: [R('cambridge-history-of-china', 'chapters on Lin Zexu in Qing crisis and foreign intervention, 1800–1911')] },
      { id: 'h12-q2', question: 'Taiping capital was…', options: ['Guangzhou, where Lin Zexu suppressed the opium trade', 'Beijing, captured by Taiping armies marching north', 'Shanghai, whose foreign concessions financed Taiping resistance to Qing', 'Nanjing, ruling the Heavenly Kingdom from 1853 to 1864'], correct: 3, explanation: 'Heavenly Kingdom ruled from Nanjing 1853–64.', claimIds: ['C03'], refs: [R('cambridge-history-of-china', 'chapters on Taiping capital in Qing crisis and foreign intervention, 1800–1911')] },
      { id: 'h12-q3', question: 'Self-Strengthening aimed to…', options: ['build arsenals and industry preserving Confucian order under the formula of Western technology', 'invite foreign rule to modernize China', 'abolish the Confucian order and replace examinations', 'restore the Ming dynasty'], correct: 0, explanation: 'Western technology, Chinese essence formula.', claimIds: ['C05'], refs: [R('cambridge-history-of-china', 'chapters on Self-Strengthening in Qing crisis and foreign intervention, 1800–1911')] },
      { id: 'h12-q4', question: 'Extraterritoriality meant foreigners…', options: ['ruled all treaty ports as colonies', 'were tried under own consular courts', 'could not trade outside the treaty ports or travel', 'paid no taxes ever, including customs duties on imported opium'], correct: 1, explanation: 'Consular jurisdiction limited Qing sovereignty.', claimIds: ['C02'], refs: [R('holcombe-history-of-east-asia', 'chapters on extraterritoriality in Qing crisis and foreign intervention, 1800–1911')] },
      { id: 'h12-q5', question: 'Defeat by Japan in 1894–95 led to…', options: ['Qing annexation of Korea', 'Boxer victory expelling foreign legations and missionaries', 'Taiwan cession and scramble for concessions', 'examination restoration strengthening Confucian recruitment'], correct: 2, explanation: 'Shimonoseki transformed regional order.', claimIds: ['C07'], refs: [R('cambridge-history-of-china', 'chapters on 1895 in Qing crisis and foreign intervention, 1800–1911')] },
      { id: 'h12-q6', question: 'Qing crisis causation is best described as…', options: ['foreign pressure alone, acting on an otherwise stable and prosperous empire', 'Confucianism alone, which prevented every reform Qing officials attempted', 'population alone, which made rebellion and fiscal crisis unavoidable everywhere', 'internal strains interacting with imperialist shocks'], correct: 3, explanation: 'Combined causation fits chronology and evidence.', claimIds: ['C09'], refs: [R('osterhammel-transformation-of-the-world', 'chapters on causation in Qing crisis and foreign intervention, 1800–1911')] },
    ],
    prompts: [
      {
        id: 'h12-p1',
        title: 'Sources under unequal power: opium trade records and Chinese memorials',
        promptKind: 'unequal-power',
        scenario:
          'British trade records frame opium as commerce; Qing memorials frame addiction, silver drain, corruption. Analyze how to reconstruct opium’s social and fiscal effects from opposed archives plus price and customs data.',
        clarifying: ['Who profited, who bore costs, in each archive?', 'How are addiction and consumption estimated?'],
        outline: ['Identify archive interests', 'Extract trade and fiscal data', 'Assess social effects evidence', 'Corroborate across sources', 'State balanced conclusions'],
        claimIds: ['C01', 'C02', 'C09'],
        refs: [R('cambridge-history-of-china', 'chapters on opium sources in Qing crisis and foreign intervention, 1800–1911')],
        rubricSourceIds: ['cambridge-history-of-china', 'osterhammel-transformation-of-the-world'],
        criteria: {
          steelman: 'States British free-trade framing fairly — full credit states opium as lawful commerce blocked by Qing protectionism in terms its proponents would recognise, with its best evidence named',
          concession: 'Concedes Chinese demand official corruption roles, specifically regional variation in addiction and corruption behind national totals, and lets that concession narrow the conclusion rather than decorating it',
          answer: 'Reconstructs effects with opposed-source weighting — full credit requires triangulating memorials with price, customs, and local court evidence, carried by silver reversal, customs data, memorials, addiction, and enforcement failure rather than by general claims about the period',
          sources: 'Uses price and customs and memorial evidence critically, tying each load-bearing claim to silver reversal, customs data, memorials, addiction, and enforcement failure and stating who produced each source and why',
          limits: 'Notes addiction estimate uncertainty — regional variation in addiction and corruption behind national totals — rather than offering generic caution about incomplete evidence',
          noOverclaim: 'Avoids single-cause decline thesis; figures stay as ranges with period and category stated, and inference is marked where regional variation in addiction and corruption behind national totals is concerned',
          tone: 'Handles drug trade history precisely, treating British merchants, Qing officials, smugglers, and users as historical actors with reasons, without caricature, euphemism, or present-day slogans',
          nextStep: 'Names local evidence refining effects — district price, customs, and court records for the opium trade — with the result that would change the answer stated in advance',
        },
        modelAnswer: {
          steelman: 'British merchants and officials framed opium as lawful commerce meeting Chinese demand, Qing prohibition as protectionist and corrupt. Chinese demand and Qing enforcement failure were real parts of causation, not British inventions.',
          answer: 'Trade and customs data confirm silver reversal; memorials and local records show addiction, corruption, fiscal strain varying by region and class. Company monopoly supply, smuggling networks, and Qing enforcement failures shared causation with imperialist coercion. Price and customs series test the memorials: silver reversal, import volumes, and regional court or county records show where addiction, corruption, and fiscal strain actually concentrated. British free-trade framing, Company monopoly supply, smuggling, and Qing enforcement failure must share causation with consumer demand.',
          limits: 'Consumption and addiction numbers politically charged, regionally uneven. The concrete limit is regional variation in addiction and corruption behind national totals, so claims depending on it stay provisional and ranged.',
          tone: 'Commerce and coercion together. County-level price and court records refine social effects. Shared causation is specified without diluting imperialist coercion.',
        },
      },
      {
        id: 'h12-p2',
        title: 'Cross-region comparison: Self-Strengthening and Meiji reform',
        promptKind: 'cross-region',
        scenario:
          'Compare Qing Self-Strengthening with Meiji Japan reform: state centralization, military, industry, education, foreign policy. Why did outcomes diverge by 1895?',
        clarifying: ['What institutional starting points differed?', 'How did scale and aristocracy affect reform?'],
        outline: ['Sketch Self-Strengthening', 'Sketch Meiji reform', 'Compare centralization and military and industry', 'Compare education and foreign policy', 'Explain 1895 divergence'],
        claimIds: ['C05', 'C07'],
        refs: [R('holcombe-history-of-east-asia', 'chapters on reform compared in Qing crisis and foreign intervention, 1800–1911')],
        rubricSourceIds: ['cambridge-history-of-china', 'new-cambridge-history-of-japan'],
        criteria: {
          steelman: 'States cultural explanations fairly before testing — full credit states Confucian conservatism against Japanese adaptability in terms its proponents would recognise, with its best evidence named',
          concession: 'Concedes Meiji centralization achievements, specifically reform memorials that promise more centralisation than budgets delivered, and lets that concession narrow the conclusion rather than decorating it',
          answer: 'Compares institutions and scale and policy symmetrically — full credit requires contrasting domain abolition and national taxation with regional Qing reform',
          sources: 'Uses reform records both countries, tying each load-bearing claim to domain abolition, centralised tax and conscription, Qing regional reform, and fiscal fragmentation and stating who produced each source and why',
          limits: 'Notes regional variation in Qing reform — reform memorials that promise more centralisation than budgets delivered — rather than offering generic caution about incomplete evidence',
          noOverclaim: 'Avoids civilizational determinism; figures stay as ranges with period and category stated, and inference is marked where reform memorials that promise more centralisation than budgets delivered is concerned',
          tone: 'Compares without ranking peoples, treating Meiji reformers, Qing officials, gentry, and bannermen as historical actors with reasons, without caricature, euphemism, or present-day slogans',
          nextStep: 'Names Korean reform case testing explanation — comparing tax, army, and education centralisation by 1895 — with the result that would change the answer stated in advance',
        },
        modelAnswer: {
          steelman: 'Confucian conservatism versus Japanese adaptability is traditional explanation with some textual support. Traditional explanations cite real texts, so institutional argument must outperform them on mechanism, not mock them.',
          answer: 'Meiji abolished domains and status, centralized tax and army and education; Qing reform was regional and factional, examinations and gentry and banners persisted, fiscal system fragmented. Scale, aristocracy, and foreign pressure timing differed. Institutions, not essence, explain 1895. Centralization is the mechanism: Meiji abolition of domains and status let the state tax, conscript, and school nationally, while Qing arsenals and navies remained regional projects inside a fragmented fiscal and examination order. Scale and timing mattered, but institutions explain why similar technology produced different state capacity by 1895.',
          limits: 'Qing regional successes (arsenals, navy) qualify failure narrative. The concrete limit is reform memorials that promise more centralisation than budgets delivered, so claims depending on it stay provisional and ranged.',
          tone: 'Divergent reforms, contingent outcomes. Korea’s Gabo reforms test explanation under pressure. Institutions, scale, and timing replace national essence as explanation.',
        },
      },
    ],
    map: {
      title: 'Qing crisis, treaty ports, rebellions',
      dateLabel: '1800–1911 (schematic)',
      caveat:
        'Treaty ports were enclaves within Qing territory; rebellion zones shifted with campaigns.',
      places: [
        { name: 'Guangzhou', note: 'Opium trade and Lin Zexu suppression', certainty: 'attested' },
        { name: 'Hong Kong', note: 'Ceded to Britain 1842', certainty: 'attested' },
        { name: 'Nanjing', note: 'Taiping capital; treaty signed 1842', certainty: 'attested' },
        { name: 'Shanghai', note: 'Treaty-port commercial and industrial enclave', certainty: 'attested' },
        { name: 'Beijing', note: 'Summer Palace burned 1860; Boxer crisis 1900', certainty: 'attested' },
        { name: 'Taiwan', note: 'Ceded to Japan 1895', certainty: 'attested' },
      ],
      routes: [{ from: 'India', to: 'Guangzhou', note: 'Opium imports reversing silver flows' }],
      refs: [R('cambridge-history-of-china', 'chapters on crisis geography in Qing crisis and foreign intervention, 1800–1911')],
    },
    timeline: [
      { dateLabel: '1839–42', label: 'First Opium War', note: 'Nanjing treaty, Hong Kong, treaty ports' },
      { dateLabel: '1850–64', label: 'Taiping Rebellion', note: 'Yangtze devastation, regional armies rise' },
      { dateLabel: '1861–95', label: 'Self-Strengthening', note: 'Arsenals, shipyards, telegraphs, navy' },
      { dateLabel: '1894–95', label: 'Sino-Japanese War', note: 'Taiwan ceded, scramble follows' },
      { dateLabel: '1898–1900', label: 'Hundred Days, Boxers', note: 'Reform suppressed, foreign intervention' },
    ],
    reading: [
      ['cambridge-history-of-china', 'Opium wars, Taiping, Self-Strengthening, Boxers'],
      ['osterhammel-transformation-of-the-world', 'Qing crisis in nineteenth-century world'],
      ['clark-oxford-handbook-of-cities-in-world-history', 'Treaty-port Shanghai and urban transformation'],
      ['holcombe-history-of-east-asia', 'Reform comparison and regional frame'],
    ],
  }),
  makeUnit({
    id: 'h13',
    sectionId: 'east-asia',
    title: 'Japanese transformation and regional imperialism',
    question:
      'How did Meiji state-building and industrialization transform Japan, and how did Korean annexation and Taiwan rule extend Japanese imperialism?',
    summary:
      'Meiji Restoration, abolition of domains and status, conscription, industry, constitution, wars with China and Russia, annexation of Korea 1910, colonial Taiwan and Korea, 1853–1914.',
    entry: {
      invitation:
        'Within fifty years of Perry’s black ships, Japan abolished samurai status, built railways and battleships, defeated China and Russia, and annexed Korea — transformation and imperialism together.',
      whyItMatters:
        'Meiji Japan is the classic non-Western modernization case and a warning: state-building, industrialization, and empire were linked, with costs borne by Japanese commoners, Koreans, and Taiwanese.',
      shortAnswer:
        'Commodore Perry’s arrival in 1853 forced treaties opening Japan; shogunate weakness, sonnō jōi activism, and Satsuma-Chōshū alliance produced Meiji Restoration in 1868. New government abolished domains for prefectures, ended samurai status and stipends, conscripted commoner army, reformed land tax to cash, built railways, telegraphs, schools, banks, and state-led industry later sold to private zaibatsu. Meiji Constitution (1889) created Diet under emperor sovereignty with limited franchise; parties, press, and labor movements contested oligarchic rule. Victory over Qing (1894–95) gained Taiwan and Korean influence; victory over Russia (1904–05) gained southern Manchuria rights and protectorate over Korea, annexed in 1910 after resistance. Colonial rule in Taiwan and Korea built infrastructure, rice and sugar extraction, education and assimilation policies, and repression. Industrialization rested on silk exports, female textile labor, coal mining, and military demand, transforming households and cities while inequality and pollution grew.',
      canSay: [
        'Meiji abolished domains and samurai status, conscripted army, reformed tax, built industry and education and constitution.',
        'Wars with China and Russia gained Taiwan, Manchuria rights, Korean protectorate then annexation 1910.',
        'Colonial Taiwan and Korea combined infrastructure and extraction, assimilation, repression, resistance.',
      ],
      shouldNotClaim: [
        'That Meiji modernization was smooth national consensus; civil war, peasant revolts, labor conflict accompanied it.',
        'That colonial development benefited colonized equally; extraction and hierarchy structured it.',
      ],
      sixtySeconds:
        'Perry’s opening precipitated shogunate fall and Meiji state-building: prefectures, conscription, land tax, industry, schools, constitution. Military victory over China and Russia made Japan an empire ruling Taiwan and annexing Korea, built on silk exports and female labor at home. Korea lost sovereignty by 1910, and Taiwan became a Japanese colony in 1895.',
      whereThisLands:
        'Revolution, war, and occupation across East Asia are next.',
    },
    hours: 5,
    accelerated: true,
    period: { primary: 'P6', dateRange: '1853–1914' },
    prerequisites: ['h11'],
    claims: [
      { id: 'C01', claim: 'Perry opening and shogunate weakness produced Meiji Restoration 1868.' },
      { id: 'C02', claim: 'Domains and samurai status abolished; conscription, land tax, prefectures created.' },
      { id: 'C03', claim: 'State-led industry, railways, schools, banks transformed economy.' },
      { id: 'C04', claim: 'Meiji Constitution created Diet under emperor sovereignty, limited franchise.' },
      { id: 'C05', claim: 'Victories over Qing and Russia gained Taiwan, Manchuria rights, Korea.' },
      { id: 'C06', claim: 'Korea annexed 1910 after protectorate and resistance.' },
      { id: 'C07', claim: 'Colonial Taiwan and Korea combined infrastructure, extraction, assimilation, repression.' },
      { id: 'C08', claim: 'Silk exports and female textile labor funded industrialization.' },
      { id: 'C09', claim: 'Parties, press, labor movements contested oligarchic rule.' },
    ],
    sections: {
      narrative: [
        B('Perry’s squadron forced Kanagawa treaty in 1854; Harris treaty 1858 opened ports with extraterritoriality and tariff limits. Shogunate legitimacy collapsed amid sonnō jōi (revere emperor, expel barbarians) activism, Satsuma-Chōshū military modernization, and civil war. Meiji Restoration proclaimed imperial rule in 1868, moving capital to Tokyo.', ['C01'], [R('new-cambridge-history-of-japan', 'chapters on opening and Restoration')], 'Opening and Restoration'),
        B('Reforms abolished domains (1871), samurai status and stipends (commuted, provoking Satsuma Rebellion 1877), created conscript army, cash land tax, compulsory schooling, postal and telegraph and railway systems, national bank, and state factories and mines later privatized to zaibatsu. Constitution 1889, Diet 1890, parties and press expanded politics under oligarch and genrō dominance and emperor ideology.', ['C02', 'C03', 'C04', 'C09'], [R('new-cambridge-history-of-japan', 'chapters on Meiji reforms in Japanese transformation and imperialism, 1853–1914')], 'Building Meiji state'),
        B('Japan defeated Qing in 1894–95 over Korea, taking Taiwan; defeated Russia in 1904–05, gaining Kwantung lease, South Manchuria Railway, southern Sakhalin, and Korean protectorate. Ito Hirobumi as resident-general, Korean resistance including righteous armies and An Jung-geun assassination of Ito in 1909, preceded annexation in 1910 under Terauchi. Empire became central to state prestige and economy.', ['C05', 'C06'], [R('park-korea-a-history', 'chapters on annexation of Korea')], 'Wars and annexation'),
      ],
      society: [
        B('Industrialization rested on silk reeling and export, cotton textiles with female dormitory labor, coal mining including forced and colonial labor later, shipbuilding and steel for military. Households sent daughters to mills, sons to conscription and schools; urbanization, tenancy, and pollution (Ashio copper mine) generated protest. Living standards rose unevenly with long hours and low wages.', ['C08', 'C03'], [R('new-cambridge-history-of-japan', 'chapters on industrial society in Japanese transformation and imperialism, 1853–1914')], 'Silk, mills, mines'),
        B('Colonial Taiwan under Governor-General built railways, sugar industry, public health, education, opium monopoly, and police and hokō control, extracting rice and sugar while suppressing Indigenous and Han resistance (the Musha incident came later, in 1930, beyond this unit’s period). Korea under protectorate and annexation: land survey dispossessing many, rice exports to Japan, education and assimilation, military police repression, cultural nationalism in response.', ['C07', 'C06'], [R('park-korea-a-history', 'chapters on colonial Korea in Japanese transformation and imperialism, 1853–1914')], 'Colonial rule'),
        B('Political contestation included Freedom and People’s Rights movement, party cabinets, socialist and labor organizing suppressed by Peace Police Law, feminist writers, burakumin liberation beginnings. Emperor ideology, shrine and state rituals, and military prestige disciplined dissent while elections and press created public sphere oligarchs managed. Emperor ideology, shrine and school discipline, and Peace Police Law suppression contained contestation without ending parties, labor organizing, or feminist writing.', ['C09', 'C04'], [R('new-cambridge-history-of-japan', 'chapters on Meiji politics in Japanese transformation and imperialism, 1853–1914')], 'Contested modernity'),
      ],
      evidence: [
        B('Government records, Diet proceedings, newspapers, company archives, Korean and Taiwanese colonial records, and resistance writings document transformation from opposed positions. Colonial statistics on production and education require reading extraction and assimilation purposes behind categories. Colonial statistics on production and education require distribution checks: who owned land, who ate rice, and who was repressed are separate questions.', ['C07', 'C03'], [R('park-korea-a-history', 'chapters on colonial archives in Japanese transformation and imperialism, 1853–1914')], 'State and colonial records'),
        B('Factory dormitory records, labor surveys, photographs, and women’s testimonies recover industrial labor conditions official progress narratives omit. Silk export and customs data track world-market integration; pollution litigation records environmental costs. Women in silk-reeling dormitories left testimony that contradicts the progress story told by export totals.', ['C08'], [R('new-cambridge-history-of-japan', 'chapters on labor evidence in Japanese transformation and imperialism, 1853–1914')], 'Labor archives'),
        B('Treaties, military records, Korean righteous army accounts, and assassination trial records document imperial expansion and resistance. Later nationalist historiographies in Japan and Korea and China select heroes and villains; contemporary records triangulate sequence and motives. Righteous army accounts, assassination trial records, treaties, and military records must be read against later nationalist selection of heroes and villains.', ['C05', 'C06'], [R('holcombe-history-of-east-asia', 'chapters on imperial records in Japanese transformation and imperialism, 1853–1914')], 'Empire documented'),
      ],
      interpretations: [
        B('Meiji success explained by state capacity, samurai reformers, Tokugawa commercial and educational foundations, foreign threat timing, and imperial extraction. Comparison with Qing and Korean reform clarifies centralization and tax and conscription differences without cultural essentialism. Abolition of domains and status, centralized taxation and conscription, and Tokugawa commercial foundations together explain Meiji state capacity better than culture alone.', ['C02', 'C03'], { synthesis: 'Weighs modernisation-success readings of Meiji Japan against colonial-coercion evidence in Holcombe and Park; the judgment that the same state did both is original here.' }, 'Why Meiji transformed'),
        B('Japanese imperialism read as defensive modernization securing buffer and resources, as capitalist expansion, and as racial hierarchy project. Korea and Taiwan evidence shows security, profit, prestige, assimilation ideology combined; colonized resistance shaped policy throughout. Security, profit, prestige, and assimilation ideology combined in Korea and Taiwan, so defensive, capitalist, and racial readings each capture part of empire.', ['C05', 'C07'], { synthesis: 'Weighs security, resource, prestige, and settler explanations of Japanese empire in Holcombe and Park; the combined weighting is this unit’s.' }, 'Why empire?'),
        B('Colonial development debate: infrastructure and education and health gains versus extraction, land loss, repression, cultural suppression. Aggregate indicators improved in places while sovereignty, distribution, and coercion define colonialism — development without self-rule. Railways and schools built under annexation served extraction and assimilation as well as Korean users, which is why ownership and purpose matter.', ['C07'], [R('park-korea-a-history', 'chapters on colonial development debate')], 'Development under colonialism'),
      ],
      limits: [
        B('This unit ends in 1914; empire expansion into Manchuria and war in China come next. Ryukyu annexation, Ainu colonization, Okinawan discrimination compressed. Korea in-language review gap persists. Meiji reforms, colonial Korea, and Qing collapse each deserve slower treatment than one unit allows. Ryukyu, Ainu, and Okinawan histories are likewise compressed here and need their own sources, not annexation dates alone.', ['C06'], [R('park-korea-a-history', 'chapters on coverage in Japanese transformation and imperialism, 1853–1914')], 'Chronology and coverage'),
        B('Living standards, colonial welfare, resistance scale estimates contested; women and colonized voices mediated. Strong claims concern institutions; weak claims exact welfare balances. Living standards and colonial welfare balances are contested because aggregate indicators hide distribution, coercion, and loss of sovereignty. Export growth and school enrolment rose alongside colonial land loss in Korea; averages conceal who paid.', ['C08', 'C07'], [R('new-cambridge-history-of-japan', 'chapters on evidence limits for Japanese transformation and imperialism, 1853–1914')], 'Honest limits'),
      ],
    },
    cards: [
      { id: 'h13-card-1', front: 'What precipitated Meiji Restoration?', back: 'Perry opening 1853, unequal treaties, shogunate legitimacy collapse, Satsuma-Chōshū alliance and civil war, imperial proclamation 1868.', claimIds: ['C01'], refs: [R('new-cambridge-history-of-japan', 'chapters on Restoration in Japanese transformation and imperialism, 1853–1914')] },
      { id: 'h13-card-2', front: 'Name core Meiji reforms.', back: 'Prefectures abolishing domains, samurai status ended, conscription, cash land tax, schools, railways, banks, industry.', claimIds: ['C02', 'C03'], refs: [R('new-cambridge-history-of-japan', 'chapters on reforms in Japanese transformation and imperialism, 1853–1914')] },
      { id: 'h13-card-3', front: 'What did Meiji Constitution create?', back: 'Diet under emperor sovereignty, limited franchise, oligarch and genrō dominance with party and press contestation.', claimIds: ['C04', 'C09'], refs: [R('new-cambridge-history-of-japan', 'chapters on constitution in Japanese transformation and imperialism, 1853–1914')] },
      { id: 'h13-card-4', front: 'What did wars 1894–95 and 1904–05 gain Japan?', back: 'Taiwan and Korean influence; then Manchuria rights, Sakhalin, Korean protectorate leading to annexation.', claimIds: ['C05'], refs: [R('park-korea-a-history', 'chapters on wars in Japanese transformation and imperialism, 1853–1914')] },
      { id: 'h13-card-5', front: 'When and how was Korea annexed?', back: 'Protectorate after 1905, resistance and righteous armies, Ito assassination 1909, annexation treaty 1910.', claimIds: ['C06'], refs: [R('park-korea-a-history', 'chapters on annexation in Japanese transformation and imperialism, 1853–1914')] },
      { id: 'h13-card-6', front: 'How did colonial Taiwan and Korea operate?', back: 'Infrastructure, sugar and rice extraction, education and assimilation, police control, land survey, repression and resistance.', claimIds: ['C07'], refs: [R('park-korea-a-history', 'chapters on colonial rule in Japanese transformation and imperialism, 1853–1914')] },
      { id: 'h13-card-7', front: 'What labor funded industrialization?', back: 'Female silk and cotton textile dormitory labor, coal mining, household by-employment; long hours and low wages.', claimIds: ['C08'], refs: [R('new-cambridge-history-of-japan', 'chapters on labor in Japanese transformation and imperialism, 1853–1914')] },
      { id: 'h13-card-8', front: 'What was Satsuma Rebellion?', back: '1877 samurai revolt against status and stipend abolition, defeated by conscript army — old order’s last stand.', claimIds: ['C02'], refs: [R('new-cambridge-history-of-japan', 'chapters on Satsuma in Japanese transformation and imperialism, 1853–1914')] },
    ],
    quiz: [
      { id: 'h13-q1', question: 'Meiji Restoration occurred in…', options: ['1868, when imperial rule replaced the Tokugawa shogunate', '1853, when Perry’s squadron forced Japan to open treaty ports', '1889, when the Meiji Constitution established the Imperial Diet', '1910, when Japan annexed Korea'], correct: 0, explanation: 'Imperial rule proclaimed after shogunate fall.', claimIds: ['C01'], refs: [R('new-cambridge-history-of-japan', 'chapters on Restoration in Japanese transformation and imperialism, 1853–1914')] },
      { id: 'h13-q2', question: 'Abolition of domains created…', options: ['daimyo republics governed by former lords', 'prefectures under central government', 'temple states ruled by Buddhist abbots', 'colonial governments administering Korea'], correct: 1, explanation: '1871 haihan chiken centralized administration.', claimIds: ['C02'], refs: [R('new-cambridge-history-of-japan', 'chapters on prefectures in Japanese transformation and imperialism, 1853–1914')] },
      { id: 'h13-q3', question: 'Japan gained Taiwan by defeating…', options: ['Russia in 1905, after victory', 'Korea in 1910, when annexation transferred Taiwan to Japanese rule', 'Qing China 1895, ceding Taiwan under the Treaty of Shimonoseki', 'Britain in 1902, under the Anglo-Japanese Alliance’s territorial clauses'], correct: 2, explanation: 'Shimonoseki ceded Taiwan.', claimIds: ['C05'], refs: [R('park-korea-a-history', 'chapters on Taiwan cession in Japanese transformation and imperialism, 1853–1914')] },
      { id: 'h13-q4', question: 'Korea was annexed in…', options: ['1895, when Japan defeated Qing and gained influence', '1905, when Korea became a Japanese protectorate', '1919, when the March First Movement demanded Korean independence', '1910 after five years as a Japanese protectorate'], correct: 3, explanation: 'Protectorate 1905, annexation 1910.', claimIds: ['C06'], refs: [R('park-korea-a-history', 'chapters on annexation in Japanese transformation and imperialism, 1853–1914')] },
      { id: 'h13-q5', question: 'Silk exports and female labor…', options: ['funded industrialization through textile mills', 'ended conscription by funding a professional volunteer army', 'were marginal, contributing little revenue to Meiji industrial development', 'replaced the land tax as the government’s main source of income'], correct: 0, explanation: 'Dormitory mill labor underwrote growth.', claimIds: ['C08'], refs: [R('new-cambridge-history-of-japan', 'chapters on silk in Japanese transformation and imperialism, 1853–1914')] },
      { id: 'h13-q6', question: 'Meiji Constitution established…', options: ['universal suffrage for all adult men and women', 'Diet under emperor sovereignty', 'a republic in which the emperor reigned without power', 'a restored shogunate sharing power'], correct: 1, explanation: 'Limited franchise, oligarch dominance.', claimIds: ['C04'], refs: [R('new-cambridge-history-of-japan', 'chapters on constitution in Japanese transformation and imperialism, 1853–1914')] },
    ],
    prompts: [
      {
        id: 'h13-p1',
        title: 'Sources under unequal power: colonial statistics and Korean resistance',
        promptKind: 'unequal-power',
        scenario:
          'Japanese colonial records show Korean railways, schools, rice production rising; Korean resistance writings show land loss, repression, assimilation. Analyze colonial development claims from these opposed archives.',
        clarifying: ['Who collected statistics and for what purpose?', 'How do distribution and sovereignty enter development judgment?'],
        outline: ['Identify archive interests', 'Extract infrastructure and production data', 'Assess land repression evidence', 'Corroborate with Korean sources', 'State balanced judgment'],
        claimIds: ['C06', 'C07'],
        refs: [R('park-korea-a-history', 'chapters on colonial archives in Japanese transformation and imperialism, 1853–1914')],
        rubricSourceIds: ['park-korea-a-history', 'new-cambridge-history-of-japan'],
        criteria: {
          steelman: 'States colonial development case at full strength — full credit states colonial development as progress for Korea in terms its proponents would recognise, with its best evidence named',
          concession: 'Concedes infrastructure and education expansion real, specifically colonial statistics that record output without distribution, and lets that concession narrow the conclusion rather than decorating it',
          answer: 'Tests development against extraction and repression and distribution — full credit requires testing colonial growth claims against land, rice, education, and repression distribution',
          sources: 'Weights colonial and Korean archives by provenance, tying each load-bearing claim to land survey, rice exports, assimilating schools, police repression, and infrastructure and stating who produced each source and why',
          limits: 'Notes statistics category manipulation — colonial statistics that record output without distribution — rather than offering generic caution about incomplete evidence',
          noOverclaim: 'Avoids equating growth with benefit and legitimacy; figures stay as ranges with period and category stated, and inference is marked where colonial statistics that record output without distribution is concerned',
          tone: 'Handles colonial history precisely, treating Korean farmers, students, officials, and Japanese administrators as historical actors with reasons, without caricature, euphemism, or present-day slogans',
          nextStep: 'Names local land records refining judgment — tracking land ownership, rice consumption, and schooling by class and region — with the result that would change the answer stated in advance',
        },
        modelAnswer: {
          steelman: 'Railways, ports, schools, public health, rice output rose under colonial administration, documented in detailed statistics. Railways, ports, and public health gains are documented and cannot be wished away.',
          answer: 'Land survey transferred ownership, rice exported to Japan amid Korean consumption pressure, education assimilated, military police repressed resistance. Development without sovereignty and distribution is extraction with infrastructure. Distribution is the test colonial statistics evade: land-survey ownership transfers, rice exports to Japan amid Korean consumption pressure, assimilating schools, and military-police repression show who paid for railways, ports, and rising output. Growth under foreign sovereignty is not by itself benefit or legitimacy.',
          limits: 'Statistics categories served colonial legitimation; resistance records selective. The concrete limit is colonial statistics that record output without distribution, so claims depending on it stay provisional and ranged.',
          tone: 'Growth and coercion together. Village land records test distribution locally. Development without sovereignty is judged by distribution, not by aggregate output.',
        },
      },
      {
        id: 'h13-p2',
        title: 'Cross-region comparison: Meiji, Qing, Joseon reform under pressure',
        promptKind: 'cross-region',
        scenario:
          'Compare Meiji, Qing Self-Strengthening and late reform, and Joseon Gabo reform: centralization, military, industry, foreign pressure, aristocracy. Why did outcomes diverge by 1910?',
        clarifying: ['What starting institutions differed?', 'How did imperial rivalry timing affect reform space?'],
        outline: ['Sketch three reform paths', 'Compare centralization and military', 'Compare industry and education', 'Assess foreign pressure and aristocracy', 'Explain divergence'],
        claimIds: ['C02', 'C03', 'C05'],
        refs: [R('holcombe-history-of-east-asia', 'chapters on reform compared in Japanese transformation and imperialism, 1853–1914')],
        rubricSourceIds: ['new-cambridge-history-of-japan', 'park-korea-a-history'],
        criteria: {
          steelman: 'States cultural adaptability explanation fairly — full credit states Japanese adaptability as national essence in terms its proponents would recognise, with its best evidence named',
          concession: 'Concedes Meiji reform speed and scope exceptional, specifically reform records produced by victors and occupying powers, and lets that concession narrow the conclusion rather than decorating it',
          answer: 'Compares institutions and pressure symmetrically — full credit requires comparing centralization, scale, and sovereignty in Meiji, Qing, and Gabo reform',
          sources: 'Uses reform records three countries, tying each load-bearing claim to domain abolition, conscription, Qing scale, and Gabo reform under pressure and stating who produced each source and why',
          limits: 'Notes regional variation within Qing and Joseon — reform records produced by victors and occupying powers — rather than offering generic caution about incomplete evidence',
          noOverclaim: 'Avoids civilizational determinism; figures stay as ranges with period and category stated, and inference is marked where reform records produced by victors and occupying powers is concerned',
          tone: 'Compares without ranking peoples, treating Meiji, Qing, and Gabo reformers as historical actors with reasons, without caricature, euphemism, or present-day slogans',
          nextStep: 'Names later revolutions testing explanation — comparing sovereignty over tax and army in Japan, Qing China, and Joseon — with the result that would change the answer stated in advance',
        },
        modelAnswer: {
          steelman: 'Samurai reformers, Tokugawa education and commerce, island defensibility gave Japan adaptability advantages. Tokugawa education, commerce, and island defensibility were genuine advantages before reform began.',
          answer: 'Meiji abolished domains and status, centralized tax and conscription; Qing reform regional and factional at continental scale; Joseon Gabo under Japanese pressure lacked sovereignty and time. Institutions, scale, imperial timing explain divergence better than essence. Sovereignty and scale separate the cases: Meiji reformers controlled taxation and conscription after abolishing domains, Qing reformers worked regionally at continental scale, and Gabo reformers acted under Japanese pressure without secure sovereignty or time.',
          limits: 'Qing and Joseon reform achievements qualify failure labels. The concrete limit is reform records produced by victors and occupying powers, so claims depending on it stay provisional and ranged.',
          tone: 'Contingent divergence, not destiny. 1911/1919 movements test state capacity legacies. Sovereignty and scale, not essence, explain why similar reforms diverged.',
        },
      },
    ],
    map: {
      title: 'Meiji Japan and regional empire',
      dateLabel: '1853–1914 (schematic)',
      caveat:
        'Colonial boundaries imposed by treaty and annexation; resistance and informal influence exceeded formal lines.',
      places: [
        { name: 'Tokyo', note: 'Meiji capital, Diet, industry', certainty: 'attested' },
        { name: 'Yokohama / Kobe', note: 'Treaty ports, silk exports', certainty: 'attested' },
        { name: 'Seoul', note: 'Korean capital, protectorate and annexation', certainty: 'attested' },
        { name: 'Taipei / Taiwan', note: 'Colonial government, sugar and rice', certainty: 'attested' },
        { name: 'Port Arthur / Manchuria', note: 'Rights gained from Russia 1905', certainty: 'approximate' },
        { name: 'Ryukyu / Okinawa', note: 'Annexed prefecture 1879', certainty: 'attested' },
      ],
      routes: [{ from: 'Yokohama', to: 'World markets', note: 'Silk exports funding industrialization' }],
      refs: [R('holcombe-history-of-east-asia', 'chapters on empire geography in Japanese transformation and imperialism, 1853–1914')],
    },
    timeline: [
      { dateLabel: '1853', label: 'Perry arrives', note: 'Unequal treaties follow' },
      { dateLabel: '1868', label: 'Meiji Restoration', note: 'Imperial rule, reforms begin' },
      { dateLabel: '1889', label: 'Meiji Constitution', note: 'Diet under emperor sovereignty' },
      { dateLabel: '1894–95 / 1904–05', label: 'Wars with Qing and Russia', note: 'Taiwan, Manchuria rights, Korea protectorate' },
      { dateLabel: '1910', label: 'Korea annexed', note: 'Colonial rule formalized' },
    ],
    reading: [
      ['new-cambridge-history-of-japan', 'Meiji transformation, industry, politics'],
      ['park-korea-a-history', 'Annexation, colonial Korea, resistance'],
      ['holcombe-history-of-east-asia', 'Empire and reform comparison'],
      ['osterhammel-transformation-of-the-world', 'Japan in nineteenth-century world'],
    ],
  }),
  makeUnit({
    id: 'h14',
    sectionId: 'east-asia',
    title: 'Revolution and war in East Asia',
    question:
      'How did Chinese revolutionary movements, Japanese expansion, occupation, and war reshape East Asian societies?',
    summary:
      '1911 revolution and republic, May Fourth, Nationalist-Communist struggle, Japanese militarism and Manchuria, Second Sino-Japanese War, Pacific War, occupation and resistance, 1911–1945.',
    entry: {
      invitation:
        'In 1937 Japanese armies invaded China; by 1941 war engulfed the Pacific. Behind it lay revolution in China, militarism in Japan, and colonial resistance in Korea and Taiwan.',
      whyItMatters:
        'War and revolution destroyed old orders, killed tens of millions, and created conditions for Communist China, divided Korea, and postwar Japan. Memory of atrocity and resistance still shapes regional relations.',
      shortAnswer:
        'Qing fell in 1911 revolution; Republic of China under Yuan Shikai, warlords, then Nationalist Party (Guomindang) unification under Chiang Kai-shek competed with Chinese Communist Party founded in 1921. May Fourth Movement (1919) mobilized students and intellectuals against Versailles transfer of Shandong to Japan, sparking cultural and political radicalization. Japan, after Taishō democracy and party cabinets, turned to militarism amid depression, assassinations, and army autonomy; Kwantung Army seized Manchuria in 1931, creating Manchukuo. Full-scale invasion of China in 1937 brought Nanjing massacre, occupation, collaboration regimes, Nationalist retreat to Chongqing, Communist base areas and guerrilla war. The attack on Pearl Harbor in 1941 expanded the war across the Pacific. Japanese occupation spread across Southeast Asia, with forced labor including Korean and Chinese workers and military sexual slavery (“comfort women”). Allied counteroffensive ended with atomic bombings and Japanese surrender in 1945. War deaths in China alone numbered in tens of millions; societies were militarized, displaced, and radicalized.',
      canSay: [
        '1911 revolution, warlordism, Nationalist-Communist competition, May Fourth radicalization reshaped China.',
        'Japanese militarism seized Manchuria 1931, invaded China 1937, expanded to Pacific War 1941.',
        'Occupation brought massacre, forced labor, sexual slavery, collaboration, resistance across region.',
      ],
      shouldNotClaim: [
        'Precise war death tolls as settled; estimates vary and require ranges and methods.',
        'That atomic bombings alone explain surrender without Soviet entry, blockade, conventional bombing context debated.',
      ],
      sixtySeconds:
        'Revolution toppled Qing; Nationalists and Communists contested China while May Fourth radicalized youth. Militarist Japan seized Manchuria, invaded China, and launched Pacific War. Occupation, massacre, forced labor, and resistance devastated region until surrender in 1945. Korea was colonised, China invaded, and Japan’s empire collapsed in 1945.',
      whereThisLands:
        'Socialist revolutions, Korean War, divided societies are next.',
    },
    hours: 5,
    accelerated: true,
    period: { primary: 'P7', dateRange: '1911–1945' },
    prerequisites: ['h12'], prerequisiteWaivers: ['h12'],
    claims: [
      { id: 'C01', claim: '1911 revolution ended Qing; republic, warlords, Nationalist unification followed.' },
      { id: 'C02', claim: 'May Fourth mobilized students against Versailles and Shandong transfer.' },
      { id: 'C03', claim: 'Nationalist-Communist alliance then civil war structured Chinese politics.' },
      { id: 'C04', claim: 'Japanese militarism seized Manchuria 1931, created Manchukuo.' },
      { id: 'C05', claim: 'Invasion of China 1937 brought Nanjing massacre, occupation, resistance.' },
      { id: 'C06', claim: 'Pacific War expanded 1941; occupation, forced labor, sexual slavery followed.' },
      { id: 'C07', claim: 'Atomic bombings, Soviet entry, blockade preceded surrender 1945; weighting debated.' },
      { id: 'C08', claim: 'War deaths in China numbered tens of millions; estimates vary.' },
      { id: 'C09', claim: 'Korean and Taiwanese colonial subjects faced mobilization, resistance, forced labor.' },
    ],
    sections: {
      narrative: [
        B('Wuchang uprising in 1911 spread; Qing abdication in 1912 created Republic under Sun Yat-sen then Yuan Shikai, whose imperial attempt and death fragmented China among warlords. May Fourth protests in 1919 against Shandong transfer to Japan radicalized students, intellectuals, workers; Communist Party founded 1921, Nationalist reorganization with Soviet help, Northern Expedition unification under Chiang Kai-shek, then anti-Communist purge in 1927 and civil war and Long March.', ['C01', 'C02', 'C03'], [R('cambridge-history-of-china', 'chapters on revolution and republic')], 'Revolution and fragmentation'),
        B('Japan’s party cabinets, universal male suffrage (1925), and cultural liberalism coexisted with military autonomy, depression, rural distress, assassinations. Kwantung Army staged Mukden incident, seized Manchuria in 1931–32, created Manchukuo under Puyi; League of Nations withdrawal followed. Marco Polo Bridge incident in 1937 escalated to full invasion; Nanjing fell with massacre of civilians and prisoners, Shanghai and Wuhan battles, Nationalist retreat inland.', ['C04', 'C05'], [R('new-cambridge-history-of-japan', 'chapters on militarism and invasion')], 'Manchuria to full invasion'),
        B('United Front nominally joined Nationalists and Communists against Japan while both maneuvered for postwar power; Communist base areas mobilized peasants with land rent reforms, guerrilla war. Japan attacked Pearl Harbor, conquered Southeast Asia, mobilized Korean and Taiwanese colonial subjects, forced labor, military sexual slavery. Allied island-hopping, submarine blockade, firebombing, atomic bombs on Hiroshima and Nagasaki, Soviet invasion of Manchuria preceded surrender August 1945.', ['C05', 'C06', 'C07', 'C09'], [R('holcombe-history-of-east-asia', 'chapters on Pacific War in revolution and war, 1911–1945')], 'Total war and surrender'),
      ],
      society: [
        B('War displaced tens of millions in China: refugees, famine in Henan 1942–43, inflation, conscription, collaboration regimes under Wang Jingwei. Communist land reform and women’s mobilization in base areas contrasted Nationalist taxation and conscription burdens. Urban workers, students, journalists navigated occupation censorship and resistance. Refugees, famine, inflation, and conscription reshaped households far from battlefields, while base-area reform mobilized women and poor peasants.', ['C05', 'C08', 'C03'], [R('cambridge-history-of-china', 'chapters on wartime society in revolution and war, 1911–1945')], 'Displacement and mobilization'),
        B('Colonial Korea and Taiwan under wartime mobilization: name-change policies, shrine worship, Korean and Taiwanese soldiers and laborers conscripted, women subjected to military sexual slavery system, resistance movements in exile and underground. Liberation in 1945 brought celebration and division and occupation by US and Soviet forces in Korea, ROC takeover in Taiwan.', ['C09', 'C06'], [R('park-korea-a-history', 'chapters on wartime Korea in revolution and war, 1911–1945')], 'Colonial wartime mobilization'),
        B('Japanese home front endured mobilization, rationing, firebombing destroying cities, atomic bombings killing over 200,000 by end of 1945 by estimates. Militarist ideology, emperor worship, and censorship disciplined society; defeat discredited militarism while emperor retained under occupation settlement. Defeat discredited militarism while the emperor was retained under the occupation settlement, shaping postwar memory and politics.', ['C07'], [R('new-cambridge-history-of-japan', 'chapters on home front and defeat')], 'Home front and defeat'),
      ],
      evidence: [
        B('War crimes tribunals, military records, diaries (John Rabe, Minnie Vautrin on Nanjing), photographs, survivor testimony, and demographic studies document atrocity with contested tolls. Nanjing death estimates range widely by method and definition; massacre occurrence is established beyond reasonable dispute, exact number debated. Testimony, photographs, burial records, and Japanese documents converge on occurrence even where tolls diverge.', ['C05', 'C08'], [R('holcombe-history-of-east-asia', 'chapters on atrocity evidence in revolution and war, 1911–1945')], 'Documenting atrocity'),
        B('Comfort women evidence includes military documents, survivor testimony, Dutch tribunal records, and Japanese government investigations; denial and minimization campaigns contest coercion scale. Historians weigh testimony with documents, noting archive destruction and stigma-delayed disclosure. Military documents, survivor testimony, Dutch tribunal records, and government investigations converge on a sexual slavery system, while coercion scale remains debated.', ['C06', 'C09'], [R('park-korea-a-history', 'chapters on comfort women evidence')], 'Sexual slavery evidence'),
        B('Chinese Communist and Nationalist archives, Japanese military records, Allied intelligence, Korean resistance records frame war from opposed positions. Casualty, collaboration, resistance claims require triangulation; memory politics in textbooks and memorials continues shaping evidence access. Communist, Nationalist, Japanese, Allied, and Korean archives frame casualty, collaboration, and resistance claims that require triangulation across opposed positions.', ['C03', 'C05'], [R('cambridge-history-of-china', 'chapters on war archives in revolution and war, 1911–1945')], 'Opposed war archives'),
      ],
      interpretations: [
        B('Japanese expansion explained by militarist ideology, resource insecurity, army autonomy, depression, Western exclusion, and imperial competition. Combined accounts weigh domestic institutions and international system; inevitability narratives fail Taishō alternatives and contingent decisions in 1931/1937/1941. Party cabinets, disarmament diplomacy, and anti-militarist voices in the 1920s show other paths were argued at the time.', ['C04', 'C06'], { synthesis: 'Weighs revolution, invasion, and civil-war causal chains across Holcombe and Park; the combined 1911–1945 verdict, with atrocity occurrence separated from tolls, is this unit’s.' }, 'Why expansion and war?'),
        B('Communist victory foundations in wartime base areas versus Nationalist exhaustion and corruption are debated for post-1945 outcome. Land reform, guerrilla organization, Japanese weakening of Nationalists, Soviet and US roles all mattered; wartime mobilization created party-army-state later victorious. Land reform and guerrilla organization, Japanese weakening of Nationalists, and Soviet and American roles all shaped the post-1945 outcome.', ['C03', 'C05'], { synthesis: 'Weighs invasion, civil war, and revolution as interacting causes in Holcombe and Park; the combined sequencing is original here.' }, 'War and revolution'),
        B('Surrender causation weights atomic bombs, Soviet entry, blockade and firebombing, emperor intervention, military deadlock. Documents show combined shocks breaking deadlock; single-cause claims serve memory politics in US and Japan and Russia. Range of scholarly weighting is the honest result. Deadlock after Hiroshima, Soviet entry, blockade, and firebombing together explain the August 1945 sequence better than any single shock.', ['C07'], [R('holcombe-history-of-east-asia', 'chapters on surrender debate in revolution and war, 1911–1945')], 'Why surrender in August 1945?'),
      ],
      limits: [
        B('The period frame compresses Southeast Asian occupation, Pacific islanders, and Soviet roles. Korea and Taiwan liberation transitions next unit. War chronology naming — Second Sino-Japanese War, Fifteen Years War, or Pacific War — reflects perspective on when the conflict began and whose experience centers it.', ['C06'], [R('holcombe-history-of-east-asia', 'chapters on chronology in revolution and war, 1911–1945')], 'Chronology note'),
        B('Death tolls, atrocity numbers, collaboration scale estimates vary; archives guarded and destroyed. Strong claims concern sequences and systems; weak claims exact quantities. Archives were guarded or destroyed and atrocity numbers estimated, so sequences and systems are documented better than exact quantities. Mobilisation orders and unit records survive better than the household budgets of occupied villages.', ['C08'], [R('cambridge-history-of-china', 'chapters on evidence limits for revolution and war, 1911–1945')], 'Honest limits'),
      ],
    },
    cards: [
      { id: 'h14-card-1', front: 'What ended Qing in 1911–12?', back: 'Wuchang uprising, provincial secessions, abdication; Republic under Sun then Yuan, warlord fragmentation followed.', claimIds: ['C01'], refs: [R('cambridge-history-of-china', 'chapters on 1911 in revolution and war, 1911–1945')] },
      { id: 'h14-card-2', front: 'What was May Fourth Movement?', back: '1919 student and intellectual protests against Shandong transfer to Japan; cultural and political radicalization.', claimIds: ['C02'], refs: [R('cambridge-history-of-china', 'chapters on May Fourth in revolution and war, 1911–1945')] },
      { id: 'h14-card-3', front: 'When and how was Manchuria seized?', back: 'Kwantung Army Mukden incident 1931, Manchukuo puppet state created, League withdrawal followed.', claimIds: ['C04'], refs: [R('new-cambridge-history-of-japan', 'chapters on Manchuria in revolution and war, 1911–1945')] },
      { id: 'h14-card-4', front: 'What happened at Nanjing in 1937–38?', back: 'Japanese capture followed by massacre of civilians and prisoners, mass rape; toll estimates vary, occurrence established.', claimIds: ['C05', 'C08'], refs: [R('holcombe-history-of-east-asia', 'chapters on Nanjing in revolution and war, 1911–1945')] },
      { id: 'h14-card-5', front: 'What was United Front?', back: 'Nominal Nationalist-Communist alliance against Japan while both maneuvered for postwar power.', claimIds: ['C03', 'C05'], refs: [R('cambridge-history-of-china', 'chapters on United Front in revolution and war, 1911–1945')] },
      { id: 'h14-card-6', front: 'What forced labor and sexual slavery systems operated?', back: 'Korean and Chinese labor conscription, military sexual slavery (“comfort women”) across occupied Asia.', claimIds: ['C06', 'C09'], refs: [R('park-korea-a-history', 'chapters on forced labor in revolution and war, 1911–1945')] },
      { id: 'h14-card-7', front: 'What preceded Japanese surrender Aug 1945?', back: 'Blockade, firebombing, atomic bombs Hiroshima and Nagasaki, Soviet invasion of Manchuria; weighting debated.', claimIds: ['C07'], refs: [R('holcombe-history-of-east-asia', 'chapters on surrender in revolution and war, 1911–1945')] },
      { id: 'h14-card-8', front: 'How did Communists use wartime base areas?', back: 'Land rent reform, peasant and women mobilization, guerrilla war building party-army-state.', claimIds: ['C03'], refs: [R('cambridge-history-of-china', 'chapters on base areas in revolution and war, 1911–1945')] },
    ],
    quiz: [
      { id: 'h14-q1', question: 'May Fourth protests targeted…', options: ['the atomic bombing of Hiroshima and Nagasaki', 'the Manchuria seizure by the Kwantung Army', 'Versailles transfer of Shandong to Japan', 'the Qing abdication and proclamation of the Republic'], correct: 2, explanation: '1919 radicalization followed diplomatic betrayal.', claimIds: ['C02'], refs: [R('cambridge-history-of-china', 'chapters on May Fourth in revolution and war, 1911–1945')] },
      { id: 'h14-q2', question: 'Manchukuo was created after…', options: ['the 1911 revolution that overthrew the Qing dynasty', 'the 1937 invasion that began full-scale war between China and Japan', 'the 1945 surrender, after which Soviet forces occupied Manchuria', '1931 Manchuria seizure as a puppet state under former emperor Puyi'], correct: 3, explanation: 'Kwantung Army puppet state under Puyi.', claimIds: ['C04'], refs: [R('new-cambridge-history-of-japan', 'chapters on Manchukuo in revolution and war, 1911–1945')] },
      { id: 'h14-q3', question: 'Full-scale invasion of China began in…', options: ['1937, escalating from the Marco Polo Bridge incident', '1931, when the Kwantung Army seized Manchuria and created Manchukuo', '1941, when Japan attacked Pearl Harbor and invaded Southeast Asia', '1945, when Soviet forces invaded Manchuria'], correct: 0, explanation: 'Marco Polo Bridge incident escalated to war.', claimIds: ['C05'], refs: [R('holcombe-history-of-east-asia', 'chapters on 1937 in revolution and war, 1911–1945')] },
      { id: 'h14-q4', question: 'Nanjing massacre tolls should be presented as…', options: ['an exact settled count accepted', 'ranges by method; occurrence established', 'zero, since Japanese records show no mass killing', 'only the tribunal figure'], correct: 1, explanation: 'Estimates vary, massacre documented beyond dispute.', claimIds: ['C08', 'C05'], refs: [R('holcombe-history-of-east-asia', 'chapters on Nanjing tolls in revolution and war, 1911–1945')] },
      { id: 'h14-q5', question: 'Pearl Harbor attack in 1941…', options: ['liberated Korea from Japanese colonial rule and restored its independence', 'ended the China war by forcing Nationalist surrender at Chongqing', 'expanded war across Pacific and Southeast Asia', 'created Manchukuo as a puppet state'], correct: 2, explanation: 'Pacific War occupation and mobilization followed.', claimIds: ['C06'], refs: [R('holcombe-history-of-east-asia', 'chapters on Pacific War in revolution and war, 1911–1945')] },
      { id: 'h14-q6', question: 'Surrender causation scholarship weights…', options: ['atomic bombs alone, a settled explanation requiring no other causes', 'the emperor alone, whose personal decision faced no institutional deadlock', 'Korean resistance alone, which destroyed Japan’s capacity to continue war', 'combined shocks: bombs, Soviet entry, blockade'], correct: 3, explanation: 'Combined shocks broke deadlock; weighting debated.', claimIds: ['C07'], refs: [R('holcombe-history-of-east-asia', 'chapters on surrender debate in revolution and war, 1911–1945')] },
    ],
    prompts: [
      {
        id: 'h14-p1',
        title: 'Sources under unequal power: atrocity evidence and denial',
        promptKind: 'unequal-power',
        scenario:
          'Nanjing massacre and comfort women systems are documented by tribunals, diaries, military records, survivor testimony, and contested by denial campaigns. Analyze how historians establish occurrence, scale, and responsibility from such archives.',
        clarifying: ['What evidence types converge on occurrence?', 'Why do exact tolls remain ranges?'],
        outline: ['Inventory evidence types', 'Assess convergence on occurrence', 'Explain toll range methods', 'Address denial arguments', 'State responsibility conclusions'],
        claimIds: ['C05', 'C06', 'C08'],
        refs: [R('holcombe-history-of-east-asia', 'chapters on atrocity evidence in revolution and war, 1911–1945')],
        rubricSourceIds: ['holcombe-history-of-east-asia', 'park-korea-a-history'],
        criteria: {
          steelman: 'States strongest skeptical questions on tolls and documents — full credit states scepticism about atrocity tolls as scepticism about occurrence in terms its proponents would recognise, with its best evidence named',
          concession: 'Concedes exact numbers and methods genuinely debated, specifically tribunal bias, late testimony, and definitions behind every toll range, and lets that concession narrow the conclusion rather than decorating it',
          answer: 'Establishes occurrence and scale and responsibility with convergence — full credit requires distinguishing established occurrence from debated tolls with converging evidence types',
          sources: 'Triangulates tribunal, diary, military, testimony evidence, tying each load-bearing claim to Japanese records, foreign diaries, burial evidence, photographs, and testimony and stating who produced each source and why',
          limits: 'Notes archive destruction and stigma effects — tribunal bias, late testimony, and definitions behind every toll range — rather than offering generic caution about incomplete evidence',
          noOverclaim: 'Avoids false precision on tolls; figures stay as ranges with period and category stated, and inference is marked where tribunal bias, late testimony, and definitions behind every toll range is concerned',
          tone: 'Handles atrocity and denial with gravity and precision, treating victims, survivors, Japanese soldiers, and tribunal judges as historical actors with reasons, without caricature, euphemism, or present-day slogans',
          nextStep: 'Names archive preservation needs — convergence testing across independent record types for one atrocity — with the result that would change the answer stated in advance',
        },
        modelAnswer: {
          steelman: 'Toll estimates vary widely, tribunals had victor biases, testimony came decades later — skepticism about numbers is legitimate. Toll estimates genuinely vary and tribunals had victor biases, so numerical caution is legitimate.',
          answer: 'Convergence of Japanese military records, foreign diaries, burial and photographic evidence, survivor testimony establishes massacre and sexual slavery systems beyond reasonable dispute; scale ranges reflect definitions, geography, registration collapse. Responsibility traces command tolerance and orders and state system organization. Convergence is the standard: Japanese military records, foreign diaries, burial and photographic evidence, tribunal material, and survivor testimony independently establish occurrence, while toll ranges vary with definitions, geography, and registration collapse. Denial exploits genuine uncertainty about numbers to attack established occurrence, and the two must be kept apart.',
          limits: 'Destroyed archives and stigma delayed disclosure; exact counts unrecoverable. The concrete limit is tribunal bias, late testimony, and definitions behind every toll range, so claims depending on it stay provisional and ranged.',
          tone: 'Precision on numbers, firmness on occurrence. Preserving testimony and archives counters denial. Occurrence established beyond reasonable dispute is separated from exact numbers still debated.',
        },
      },
      {
        id: 'h14-p2',
        title: 'Conflicting interpretations: why did Japan surrender in August 1945?',
        promptKind: 'conflicting-interpretations',
        scenario:
          'Evaluate atomic bombings, Soviet entry, blockade and firebombing, and imperial intervention explanations using Japanese decision records and Allied evidence.',
        clarifying: ['What deadlock existed in Japanese leadership?', 'What changed between 6 and 15 August?'],
        outline: ['State explanations fairly', 'Reconstruct decision timeline', 'Assess each shock effect', 'Address memory politics', 'Reach weighted judgment'],
        claimIds: ['C07'],
        refs: [R('holcombe-history-of-east-asia', 'chapters on surrender debate in revolution and war, 1911–1945')],
        rubricSourceIds: ['holcombe-history-of-east-asia', 'new-cambridge-history-of-japan'],
        criteria: {
          steelman: 'Presents atomic-decisive reading at full strength — full credit states the atomic bombings as the single cause of surrender in terms its proponents would recognise, with its best evidence named',
          concession: 'Concedes bombs shocked leadership and public, specifically leadership records reconstructed after defeat by interested parties, and lets that concession narrow the conclusion rather than decorating it',
          answer: 'Tests explanations against decision timeline — full credit requires testing each explanation against the August 1945 decision timeline, carried by deadlock after Hiroshima, Soviet entry, blockade, and firebombing rather than by general claims about the period',
          sources: 'Uses Japanese and Allied records critically, tying each load-bearing claim to deadlock after Hiroshima, Soviet entry, blockade, and firebombing and stating who produced each source and why',
          limits: 'Notes counterfactual invasion uncertainty — leadership records reconstructed after defeat by interested parties — rather than offering generic caution about incomplete evidence',
          noOverclaim: 'Avoids single-cause surrender claim; figures stay as ranges with period and category stated, and inference is marked where leadership records reconstructed after defeat by interested parties is concerned',
          tone: 'Handles atomic memory with precision, treating Japanese leaders, Allied commanders, and bombed cities’ residents as historical actors with reasons, without caricature, euphemism, or present-day slogans',
          nextStep: 'Names records refining weighting — day-by-day decision timeline from Hiroshima to imperial intervention — with the result that would change the answer stated in advance',
        },
        modelAnswer: {
          steelman: 'Hiroshima and Nagasaki demonstrated city-destroying weapon, giving emperor and peace faction argument to end war before annihilation. The bombings gave the peace faction a new argument, which is why single-cause claims remain tempting.',
          answer: 'Leadership remained deadlocked after Hiroshima; Soviet entry destroyed Manchuria army and diplomatic hope; blockade and firebombing had already devastated economy and cities. Imperial intervention broke tie amid combined shocks. Weighting varies, single cause fails timeline. Any single-cause account must explain why surrender came on that sequence, not merely that one shock was terrible.',
          limits: 'Counterfactual invasion casualties estimated, not known. The concrete limit is leadership records reconstructed after defeat by interested parties, so claims depending on it stay provisional and ranged.',
          tone: 'Combined shocks, contested weights. Imperial conference records remain key evidence. Combined shocks with a dated timeline replace a single-cause verdict.',
        },
      },
    ],
    map: {
      title: 'Revolution, invasion, Pacific War',
      dateLabel: '1911–1945 (schematic)',
      caveat:
        'Occupation and control zones shifted with campaigns; base areas and resistance operated inside occupied territory.',
      places: [
        { name: 'Nanjing', note: 'Nationalist capital, massacre 1937–38', certainty: 'attested' },
        { name: 'Chongqing', note: 'Wartime Nationalist capital', certainty: 'attested' },
        { name: 'Yan’an', note: 'Communist base area center', certainty: 'attested' },
        { name: 'Manchuria / Manchukuo', note: 'Seized 1931, puppet state', certainty: 'approximate' },
        { name: 'Seoul / Taipei', note: 'Colonial mobilization centers', certainty: 'attested' },
        { name: 'Hiroshima / Nagasaki', note: 'Atomic bombings Aug 1945', certainty: 'attested' },
      ],
      routes: [{ from: 'Manchuria', to: 'North China', note: 'Invasion expansion 1937' }],
      refs: [R('holcombe-history-of-east-asia', 'chapters on war geography in revolution and war, 1911–1945')],
    },
    timeline: [
      { dateLabel: '1911–19', label: 'Revolution and May Fourth', note: 'Qing falls, radicalization follows' },
      { dateLabel: '1931', label: 'Manchuria seized', note: 'Manchukuo created' },
      { dateLabel: '1937', label: 'Full invasion of China', note: 'Nanjing massacre, United Front' },
      { dateLabel: '1941', label: 'Pacific War expands', note: 'Pearl Harbor, Southeast Asia occupation' },
      { dateLabel: 'Aug 1945', label: 'Atomic bombs, Soviet entry, surrender', note: 'War ends, liberation and division follow' },
    ],
    reading: [
      ['cambridge-history-of-china', 'Revolution, Nationalists and Communists, wartime China'],
      ['new-cambridge-history-of-japan', 'Militarism, invasion, home front, defeat'],
      ['park-korea-a-history', 'Colonial wartime mobilization and resistance'],
      ['holcombe-history-of-east-asia', 'Atrocity evidence, surrender debate, regional war'],
    ],
  }),
  makeUnit({
    id: 'h15',
    sectionId: 'east-asia',
    title: 'Socialist revolutions and divided societies',
    question:
      'How did Communist victory in China, the division and war in Korea, and political change in Taiwan reshape East Asia after 1945?',
    summary:
      'The founding of the People’s Republic of China, land reform, the Great Leap Forward, and the Cultural Revolution; the division of Korea and the Korean War; Taiwan under martial law; and Japan under occupation and recovery, 1945–1989.',
    entry: {
      invitation:
        'In 1949 Mao Zedong proclaimed the People’s Republic of China in Beijing while Chiang Kai-shek and the Nationalist government retreated to Taiwan. A year later, war in divided Korea drew in China and the United States and ended in a devastating stalemate.',
      whyItMatters:
        'The divisions between the People’s Republic and the Republic of China on Taiwan, and between North and South Korea, still structure East Asia. The achievements and catastrophes of socialist transformation require judgment from evidence, not from ideology alone.',
      shortAnswer:
        'Civil war resumed in China after 1945. Communist victory led Mao Zedong to proclaim the People’s Republic of China in 1949, while the Nationalist Republic of China retreated to Taiwan. Land reform, Soviet-aided industrialization, and campaigns against landlords and alleged counterrevolutionaries transformed Chinese society. The Great Leap Forward of 1958 to 1962 collectivized farming, procured grain on inflated reports, and promoted backyard furnaces; the resulting policy-driven famine killed tens of millions. The Cultural Revolution of 1966 to 1976 mobilized Red Guards, persecuted officials and intellectuals, and disrupted education and the economy. Korea had been divided into Soviet and American occupation zones at the 38th parallel in 1945, and separate Korean states were established in 1948. North Korea invaded the South in 1950; United Nations and United States forces intervened, China entered the war, and the 1953 armistice created a demilitarized zone along the Military Demarcation Line, leaving millions dead and families separated. South Korea combined authoritarian development with growing democratization pressure, while Kim Il-sung built personalist rule in North Korea that later passed to his son. Taiwan combined land reform and export industrialization with martial law and White Terror repression. Japan democratized and demilitarized under American occupation, then recovered economically inside the American alliance. By 1987 South Korea had won direct presidential elections, and in 1989 China’s leaders crushed protest in Beijing.',
      canSay: [
        'The founding of the People’s Republic in 1949 and the Nationalist retreat to Taiwan divided Chinese sovereignty, while land reform and industrialization transformed society.',
        'The Great Leap famine and the Cultural Revolution caused mass death and disruption alongside gains in literacy, health, and industry.',
        'The Korean War armistice left the peninsula divided, and authoritarian development in the South diverged from dynastic socialism in the North.',
      ],
      shouldNotClaim: [
        'That famine or war death tolls are precise and settled; estimates need ranges, periods, and methods.',
        'That Cold War division was purely externally imposed or purely indigenous; both interacted.',
      ],
      sixtySeconds:
        'Communist victory created the People’s Republic of China, the Nationalists held Taiwan, and Korea was divided in 1945, formed separate states in 1948, and warred until the 1953 armistice. Maoist transformation brought land reform, industry, and literacy, and also Great Leap famine and Cultural Revolution persecution. Authoritarian development in South Korea and Taiwan preceded democratization pressure, which succeeded in Seoul in 1987 and was crushed in Beijing in 1989.',
      whereThisLands:
        'The final unit follows reconstruction, growth, reform, and democratization across East Asia to 2000.',
    },
    hours: 5,
    accelerated: false,
    period: { primary: 'P7', dateRange: '1945–1989' },
    prerequisites: ['h14'],
    claims: [
      { id: 'C01', claim: 'The People’s Republic of China was founded in 1949 and the Republic of China retreated to Taiwan.' },
      { id: 'C02', claim: 'Land reform and Soviet-aided industrialization transformed society in the People’s Republic.' },
      { id: 'C03', claim: 'Great Leap collectivization caused policy-driven famine, tens of millions died.' },
      { id: 'C04', claim: 'The Cultural Revolution persecuted officials and intellectuals and disrupted institutions.' },
      { id: 'C05', claim: 'Korea divided into occupation zones in 1945, separate states in 1948; war 1950–53 ended in armistice, division persisted.' },
      { id: 'C06', claim: 'South Korean authoritarian development and North Korean dynastic socialism diverged.' },
      { id: 'C07', claim: 'Taiwan combined martial law and White Terror repression with land reform and export industrialization.' },
      { id: 'C08', claim: 'Gains in literacy, health, and industry coexisted with campaign catastrophes.' },
      { id: 'C09', claim: 'Cold War external intervention and indigenous politics interacted.' },
    ],
    sections: {
      narrative: [
        B('Civil war 1946–49: Communist land reform, guerrilla and positional warfare, Nationalist inflation and corruption, US aid limits produced PLA victory. PRC proclaimed 1 October 1949; ROC government retreated to Taiwan, retaining UN seat until 1971. Land reform redistributed landlord land with mass campaigns and violence; Korean War intervention secured north buffer at huge cost, Soviet alliance industrialization followed.', ['C01', 'C02', 'C09'], [R('cambridge-history-of-china', 'chapters on PRC founding in divided societies, 1945–1989')], 'Revolution victorious'),
        B('Korea divided by US and Soviet occupation, separate elections and states 1948: Republic of Korea under Syngman Rhee, Democratic People’s Republic under Kim Il-sung. North invasion June 1950 nearly conquered south; UN and US counteroffensive to Yalu brought Chinese intervention; armistice in July 1953 created a demilitarized zone along the Military Demarcation Line, near but not identical to the 38th parallel. Millions died, cities destroyed, families separated, US troops remained south.', ['C05', 'C09'], [R('park-korea-a-history', 'chapters on Korean War in divided societies, 1945–1989')], 'Division and war'),
        B('Maoist campaigns accelerated: Great Leap Forward communes, backyard furnaces, grain procurement amid inflated reports contributed to famine 1959–61; Cultural Revolution from 1966 attacked party and state and culture through Red Guards, sent-down youth, persecution. Deng Xiaoping reforms after Mao death 1976 reversed collectivization, opening path treated next unit. Taiwan and South Korea authoritarian development and Japan recovery proceeded under US alliance.', ['C03', 'C04', 'C06', 'C07'], [R('holcombe-history-of-east-asia', 'chapters on Maoist campaigns in divided societies, 1945–1989')], 'Leap, revolution, neighbors'),
      ],
      society: [
        B('PRC society transformed: literacy campaigns, barefoot doctors and rural health, women’s legal equality and marriage law, industrial workers, work units (danwei), household registration (hukou) controlling migration. Campaigns against landlords, rightists, intellectuals, and Cultural Revolution struggle sessions created terror and insecurity alongside mobility for poor peasants and workers. Work units and household registration organized urban life and migration, while campaigns made political loyalty a condition of security.', ['C02', 'C08', 'C04'], [R('cambridge-history-of-china', 'chapters on PRC society in divided societies, 1945–1989')], 'Transformation and terror'),
        B('South Korea under Park Chung-hee (1961–79) pursued export industrialization, Saemaul rural development, authoritarian repression, labor discipline; chaebol conglomerates grew. North Korea built heavy industry, collectivized agriculture, Songbun status classification, Kim cult, relative early industrial lead then stagnation. Divided families, separated development paths embodied Cold War.', ['C06'], [R('park-korea-a-history', 'chapters on divided Korea in divided societies, 1945–1989')], 'Two Koreas diverge'),
        B('Taiwan land reform (rent reduction, land-to-tiller), US aid, export processing zones, education expansion produced growth under KMT martial law and White Terror imprisoning dissidents, 228 Incident memory (1947) suppressed. Mainlander and native Taiwanese tensions, Indigenous marginalization persisted beneath development success. Land reform weakened landlord power while martial law and the White Terror imprisoned dissidents and suppressed memory of 1947.', ['C07'], [R('holcombe-history-of-east-asia', 'chapters on Taiwan development in divided societies, 1945–1989')], 'Taiwan authoritarian development'),
      ],
      evidence: [
        B('PRC archives partially opened, local gazetteers, demographic reconstruction, survivor memoirs document land reform, famine, Cultural Revolution with political sensitivity and censorship. Famine death estimates range widely by method and period covered; demographic deficit, excess deaths and wider policy-related deaths are different quantities and must not be bundled into one range.', ['C03', 'C08'], [R('cambridge-history-of-china', 'chapters on famine evidence in divided societies, 1945–1989')], 'Counting famine'),
        B('Korean War records — US, Chinese, Soviet, Korean archives — revise origins and intervention decisions; civilian massacre evidence (No Gun Ri, Bodo League) from testimony and declassification. Armistice and DMZ materializes division; separated family records document human cost. No Gun Ri and Bodo League massacre evidence from testimony and declassification shows civilian costs that armistice geography alone cannot convey.', ['C05', 'C09'], [R('park-korea-a-history', 'chapters on Korean War archives')], 'War archives opened'),
        B('Taiwan and South Korea development statistics, labor records, dissident memoirs, truth commission reports document growth and repression together. North Korea evidence relies on defectors, satellite imagery, trade data, state media — uncertainty highest, claims require explicit sourcing. South Korean and Taiwanese statistics are firmer, yet both states also censored labour and dissent records.', ['C06', 'C07'], [R('park-korea-a-history', 'chapters on development evidence in divided societies, 1945–1989')], 'Development and repression data'),
      ],
      interpretations: [
        B('Maoist transformation judged by literacy and health and industry and sovereignty gains versus famine and persecution catastrophes; periodization and counterfactuals (Nationalist and Indian comparison) drive weighting. Evidence supports both substantial social gains and policy-caused mass death — neither cancels other analytically. Literacy, health, industry, and sovereignty gains and policy-caused mass death are both documented; neither cancels the other analytically.', ['C02', 'C03', 'C08'], { synthesis: 'Weighs Cold War division, revolutionary state-building, and developmental authoritarianism across Holcombe and Park; the combined Korea–China–Taiwan judgment, including the 1945 division and 1953 armistice line, is original here.' }, 'Gains and catastrophes'),
        B('Korean division and war origins: external Cold War imposition, indigenous revolutionary and nationalist conflict, Kim and Stalin and Mao decisions, US containment. Archives show interaction: Koreans sought unification by force, patrons enabled and limited. Single-cause external and internal accounts fail. Koreans sought unification by force while patrons enabled and limited them, so single-cause external or internal accounts of division and war fail.', ['C05', 'C09'], { synthesis: 'Weighs United States, Soviet, and Korean agency in the 1945 division and 1948 separate states in Park and Holcombe; the combined responsibility judgment is this unit’s.' }, 'Who divided Korea?'),
        B('Authoritarian development in South Korea and Taiwan read as necessary discipline, as repression subsidizing capital, and as state capacity later democratized. Growth, education, land reform created middle classes and workers demanding democracy — development undermined authoritarian justification. The same schools and factories that legitimised authoritarian rule produced the students and workers who challenged it.', ['C06', 'C07'], [R('holcombe-history-of-east-asia', 'chapters on authoritarian development in divided societies, 1945–1989')], 'Development and repression'),
      ],
      limits: [
        B('Unit to 1989; democratization and growth completion next unit. North Korea, PRC archives access limits persist; Japan occupation and recovery compressed. Mongolia, Vietnam edges lightly treated. The 1987 South Korean democratic breakthrough and 1989 Beijing protest movement and crackdown close the unit and must not be omitted from its endpoint.', ['C06'], [R('holcombe-history-of-east-asia', 'chapters on chronology in divided societies, 1945–1989')], 'Chronology note'),
        B('Death tolls, income, North Korean data estimates wide; censored archives. Strong claims concern sequences and institutions; weak claims exact quantities. Famine and war death tolls must be separated by period, method, and category of death rather than bundled into one undifferentiated range. Excess deaths, missing births, and policy-caused deaths are different quantities and must not be summed silently.', ['C03', 'C05'], [R('park-korea-a-history', 'chapters on evidence limits for divided societies, 1945–1989')], 'Honest limits'),
      ],
    },
    cards: [
      { id: 'h15-card-1', front: 'When were PRC and ROC Taiwan division established?', back: 'PRC proclaimed 1 Oct 1949; Nationalist ROC retreated to Taiwan, held UN seat until 1971.', claimIds: ['C01'], refs: [R('cambridge-history-of-china', 'chapters on 1949 in divided societies, 1945–1989')] },
      { id: 'h15-card-2', front: 'What did PRC land reform do?', back: 'Redistributed landlord land through mass campaigns and violence, transforming rural class and power.', claimIds: ['C02'], refs: [R('cambridge-history-of-china', 'chapters on land reform in divided societies, 1945–1989')] },
      { id: 'h15-card-3', front: 'Why did Great Leap famine occur?', back: 'Communes, procurement on inflated reports, backyard furnaces, policy rigidity amid weather — tens of millions died.', claimIds: ['C03'], refs: [R('cambridge-history-of-china', 'chapters on Great Leap in divided societies, 1945–1989')] },
      { id: 'h15-card-4', front: 'What was Cultural Revolution?', back: '1966–76 Mao mobilization: Red Guards, persecution of officials and intellectuals, institutional disruption.', claimIds: ['C04'], refs: [R('holcombe-history-of-east-asia', 'chapters on Cultural Revolution in divided societies, 1945–1989')] },
      { id: 'h15-card-5', front: 'How did Korean War end?', back: 'Armistice in July 1953 created the demilitarized zone along the Military Demarcation Line after North Korean invasion, United Nations and United States intervention, and Chinese entry; millions died.', claimIds: ['C05'], refs: [R('park-korea-a-history', 'chapters on armistice in divided societies, 1945–1989')] },
      { id: 'h15-card-6', front: 'Contrast two Koreas by 1980s.', back: 'South export industrialization under authoritarian Park then democratization pressure; North dynastic socialism, Songbun, stagnation.', claimIds: ['C06'], refs: [R('park-korea-a-history', 'chapters on two Koreas in divided societies, 1945–1989')] },
      { id: 'h15-card-7', front: 'What combined in Taiwan development?', back: 'Land reform, US aid, export zones, education with martial law and White Terror repression 1949–87.', claimIds: ['C07'], refs: [R('holcombe-history-of-east-asia', 'chapters on Taiwan in divided societies, 1945–1989')] },
      { id: 'h15-card-8', front: 'Name PRC social gains alongside catastrophes.', back: 'Literacy, rural health, women’s legal equality, industry and sovereignty alongside famine and persecution.', claimIds: ['C08'], refs: [R('cambridge-history-of-china', 'chapters on social gains in divided societies, 1945–1989')] },
    ],
    quiz: [
      { id: 'h15-q1', question: 'PRC was founded in…', options: ['1949, when Mao proclaimed the People’s Republic in Beijing', '1911, when revolution overthrew the Qing and founded the Republic', '1945, when Japan surrendered and civil war resumed', '1953, when the Korean armistice stabilized division'], correct: 0, explanation: 'Mao proclaimed PRC 1 Oct 1949.', claimIds: ['C01'], refs: [R('cambridge-history-of-china', 'chapters on PRC in divided societies, 1945–1989')] },
      { id: 'h15-q2', question: 'Great Leap Forward famine resulted from…', options: ['foreign invasion by United States forces occupying Chinese territory', 'collectivization and procurement policy amid inflated reports and weather', 'the Korean War alone, which diverted grain from civilian consumption', 'the opium trade, which returned under Communist rule after 1949'], correct: 1, explanation: 'Policy-caused catastrophe, toll ranges debated.', claimIds: ['C03'], refs: [R('cambridge-history-of-china', 'chapters on famine in divided societies, 1945–1989')] },
      { id: 'h15-q3', question: 'Korean War armistice in 1953…', options: ['unified Korea under a single government elected', 'expelled United States troops and closed their bases', 'left divided peninsula at DMZ', 'created the People’s Republic of China'], correct: 2, explanation: 'Division persisted, families separated.', claimIds: ['C05'], refs: [R('park-korea-a-history', 'chapters on armistice in divided societies, 1945–1989')] },
      { id: 'h15-q4', question: 'Cultural Revolution mobilized…', options: ['zaibatsu industrial combines directing students against the party-state', 'yangban aristocrats defending Confucian ritual order', 'foreign missionaries organizing campaigns against Chinese cultural traditions', 'Red Guards against party and state and culture'], correct: 3, explanation: '1966–76 persecution and disruption followed.', claimIds: ['C04'], refs: [R('holcombe-history-of-east-asia', 'chapters on Cultural Revolution in divided societies, 1945–1989')] },
      { id: 'h15-q5', question: 'Taiwan martial law lasted…', options: ['1949–87 accompanying White Terror repression and export industrialization', '1945–49, from Japan’s surrender to the Nationalist retreat to Taiwan', '1961–79, the years of Park Chung-hee’s rule', '1989–2000, after Tiananmen and before Chen Shui-bian’s election'], correct: 0, explanation: 'White Terror accompanied export development.', claimIds: ['C07'], refs: [R('holcombe-history-of-east-asia', 'chapters on martial law in divided societies, 1945–1989')] },
      { id: 'h15-q6', question: 'Korean division causation is best described as…', options: ['purely indigenous, with Soviet and American occupation playing no role', 'external Cold War and indigenous politics interacting', 'purely external, with Korean political movements contributing nothing decisive', 'a Japanese decision alone, taken'], correct: 1, explanation: 'Archives show patrons and Korean actors together.', claimIds: ['C09', 'C05'], refs: [R('park-korea-a-history', 'chapters on division causes in divided societies, 1945–1989')] },
    ],
    prompts: [
      {
        id: 'h15-p1',
        title: 'Conflicting interpretations: Maoist transformation — gains or catastrophes?',
        promptKind: 'conflicting-interpretations',
        scenario:
          'Evaluate Mao-era PRC transformation weighing literacy and health and industry and sovereignty gains against land reform violence, Great Leap famine, Cultural Revolution persecution. How should historians combine incommensurable outcomes?',
        clarifying: ['Which indicators and periods support each reading?', 'What counterfactual comparison is fair?'],
        outline: ['State both readings fairly', 'Examine social and industrial gains', 'Examine famine and persecution evidence', 'Assess counterfactuals', 'Reach combined judgment'],
        claimIds: ['C02', 'C03', 'C04', 'C08'],
        refs: [R('cambridge-history-of-china', 'chapters on Mao assessment in divided societies, 1945–1989')],
        rubricSourceIds: ['cambridge-history-of-china', 'holcombe-history-of-east-asia'],
        criteria: {
          steelman: 'Presents transformation-gains reading at full strength — full credit states Mao-era China as liberation or catastrophe alone in terms its proponents would recognise, with its best evidence named',
          concession: 'Concedes famine and persecution mass death established, specifically period and category discipline behind famine and persecution figures, and lets that concession narrow the conclusion rather than decorating it',
          answer: 'Weighs gains and catastrophes with period and indicator evidence — full credit requires dating gains and catastrophes separately and refusing to net deaths against literacy',
          sources: 'Uses demographic, archival, memoir evidence critically, tying each load-bearing claim to land reform, literacy, rural health, Great Leap famine, and Cultural Revolution and stating who produced each source and why',
          limits: 'Notes toll ranges and archive censorship — period and category discipline behind famine and persecution figures — rather than offering generic caution about incomplete evidence',
          noOverclaim: 'Avoids netting lives against literacy arithmetically; figures stay as ranges with period and category stated, and inference is marked where period and category discipline behind famine and persecution figures is concerned',
          tone: 'Judges revolution without hagiography and demonology, treating peasants, famine victims, students, and party officials as historical actors with reasons, without caricature, euphemism, or present-day slogans',
          nextStep: 'Names local studies refining balance — dating and baselining each indicator and mortality category separately — with the result that would change the answer stated in advance',
        },
        modelAnswer: {
          steelman: 'Sovereignty, land redistribution, literacy, rural health, industrial base, women’s legal equality transformed China from semi-colonial fragmentation. Sovereignty, literacy, and rural health gains transformed lives and cannot be treated as propaganda only.',
          answer: 'Great Leap famine killed tens of millions through policy; Cultural Revolution persecuted millions, disrupted education and economy. Gains do not cancel deaths, deaths do not erase gains; periodized combined judgment is required. Indicators must be dated and baselined: literacy, rural health, industrial output, and sovereignty gains belong to specific periods and policies, while land-reform violence, Great Leap famine mortality, and Cultural Revolution persecution cannot be netted against them arithmetically. County gazetteers, demographic reconstruction, and memoirs refine the local balance that national slogans hide.',
          limits: 'Famine toll estimates vary widely by method and period; archives censored. The concrete limit is period and category discipline behind famine and persecution figures, so claims depending on it stay provisional and ranged.',
          tone: 'Both transformation and catastrophe — precision over verdict. County gazetteers and memoirs refine local balance. Gains and deaths are periodised in one judgment, neither cancelling the other.',
        },
      },
      {
        id: 'h15-p2',
        title: 'Cross-region comparison: divided Korea and divided China and Taiwan',
        promptKind: 'cross-region',
        scenario:
          'Compare Korean division with PRC and ROC division: origins, war, sovereignty claims, development paths, family separation, prospects by 1989.',
        clarifying: ['How did external patrons shape each division?', 'How did sovereignty claims differ legally and politically?'],
        outline: ['Sketch Korean division', 'Sketch China and Taiwan division', 'Compare origins and war', 'Compare development and sovereignty', 'Draw conclusions'],
        claimIds: ['C01', 'C05', 'C06', 'C07'],
        refs: [R('park-korea-a-history', 'chapters on divided societies compared')],
        rubricSourceIds: ['park-korea-a-history', 'holcombe-history-of-east-asia'],
        criteria: {
          steelman: 'States Cold War imposition reading fairly — full credit states Korean and Chinese divisions as the same Cold War pattern in terms its proponents would recognise, with its best evidence named',
          concession: 'Concedes US and Soviet roles decisive at moments, specifically North Korean evidence filtered through defectors, satellites, and trade data, and lets that concession narrow the conclusion rather than decorating it',
          answer: 'Compares origins, war, sovereignty, development — full credit requires distinguishing 1945 occupation division and 1953 armistice from civil-war division over Taiwan',
          sources: 'Uses archives and records both divisions, tying each load-bearing claim to 1945 occupation zones, 1948 states, civil war, Taiwan retreat, and armistice status and stating who produced each source and why',
          limits: 'Notes North Korea and PRC archive limits — North Korean evidence filtered through defectors, satellites, and trade data — rather than offering generic caution about incomplete evidence',
          noOverclaim: 'Avoids equating divisions’ legal status; figures stay as ranges with period and category stated, and inference is marked where North Korean evidence filtered through defectors, satellites, and trade data is concerned',
          tone: 'Compares symmetrically, family costs centered, treating Koreans, Chinese, Taiwanese, and occupying powers as historical actors with reasons, without caricature, euphemism, or present-day slogans',
          nextStep: 'Names post-1989 changes testing comparison — comparing origins, legal status, and war outcomes of the two divisions — with the result that would change the answer stated in advance',
        },
        modelAnswer: {
          steelman: 'Cold War patronage hardened both divisions: Korea was split by US and Soviet occupation zones in 1945, while China divided through civil war and the Nationalist retreat to Taiwan.',
          answer: 'Korean division produced interstate war and armistice, two recognized states eventually; China and Taiwan division from civil war, sovereignty contested, no armistice treaty. Development: South Korea and Taiwan democratizing by 1989, PRC reforming, North Korea stagnant dynastic socialism. Origins and legal status differ fundamentally: Korea was divided by United States and Soviet occupation zones in 1945 and separate states in 1948, then war and a 1953 armistice created the demilitarized zone; China divided through civil war, the Nationalist retreat to Taiwan, and contested sovereignty without an armistice treaty. Development and democratization by 1989 diverged from those different starting points.',
          limits: 'North Korean data opaque; family separation records incomplete. Korea’s division by occupation in 1945 and separate states in 1948 differs in origin and law from China’s civil-war division.',
          tone: 'Similar Cold War origins, divergent legal and development paths. Post-1989 democratization and trade tests comparison. Origins and legal status are distinguished before development paths are compared.',
        },
      },
    ],
    map: {
      title: 'Divided East Asia after 1945',
      dateLabel: '1945–1989 (schematic)',
      caveat:
        'DMZ and Taiwan Strait divisions shown; sovereignty claims contested, control lines are armistice and de facto boundaries.',
      places: [
        { name: 'Beijing', note: 'PRC capital from 1949', certainty: 'attested' },
        { name: 'Taipei', note: 'ROC capital, martial law to 1987', certainty: 'attested' },
        { name: 'Seoul', note: 'South Korean capital, authoritarian development', certainty: 'attested' },
        { name: 'Pyongyang', note: 'North Korean capital, dynastic socialism', certainty: 'attested' },
        { name: 'DMZ (Military Demarcation Line)', note: 'Armistice line of 1953, near but not identical to the 38th parallel', certainty: 'attested' },
        { name: 'Tokyo', note: 'Occupation, recovery, US alliance', certainty: 'attested' },
      ],
      routes: [{ from: 'Seoul', to: 'Pyongyang', note: 'War movement 1950–53, then sealed division' }],
      refs: [R('park-korea-a-history', 'chapters on divided geography in divided societies, 1945–1989')],
    },
    timeline: [
      { dateLabel: '1945', label: 'Korea divided into occupation zones', note: 'Soviet forces north and United States forces south of the 38th parallel' },
      { dateLabel: '1948', label: 'Separate Korean states established', note: 'Republic of Korea in the South and Democratic People’s Republic in the North' },
      { dateLabel: '1949', label: 'People’s Republic founded', note: 'Nationalist Republic of China retreats to Taiwan' },
      { dateLabel: '1950–53', label: 'Korean War and armistice', note: 'Armistice creates the demilitarized zone along the Military Demarcation Line' },
      { dateLabel: '1958–62', label: 'Great Leap Forward', note: 'Collectivization, procurement, and policy-driven famine' },
      { dateLabel: '1966–76', label: 'Cultural Revolution', note: 'Red Guards, persecution, and institutional disruption' },
      { dateLabel: '1987', label: 'South Korean democratic breakthrough', note: 'June Struggle wins direct presidential elections; Taiwan lifts martial law' },
      { dateLabel: '1989', label: 'Beijing protest movement crushed', note: 'Chinese leaders use military force and retain party rule' },
    ],
    reading: [
      ['cambridge-history-of-china', 'PRC founding, campaigns, famine, Cultural Revolution'],
      ['park-korea-a-history', 'Division, war, two Koreas'],
      ['holcombe-history-of-east-asia', 'Taiwan, Japan recovery, divided societies'],
      ['world-bank-world-development-indicators', 'Development indicators with caveats'],
    ],
  }),
  makeUnit({
    id: 'h16',
    sectionId: 'east-asia',
    title: 'Reconstruction, growth and political transformation',
    question:
      'How did Japanese recovery, Korean and Taiwanese industrial development, Chinese reforms, and democratization movements transform East Asia to 2000?',
    summary:
      'Japan high growth and bubble, South Korea and Taiwan developmental states and democratization, Deng reforms and Tiananmen, Hong Kong handover, North Korea famine, regional integration, 1945–2000.',
    entry: {
      invitation:
        'By 2000, Japan was rich, South Korea and Taiwan democratic exporters, China reforming at breakneck speed, Hong Kong returned to China — and North Korea starved in isolation.',
      whyItMatters:
        'East Asian growth transformed world economy and living standards. Comparing developmental states, democratization, and Chinese reform tests theories linking markets, state capacity, and political change.',
      shortAnswer:
        'Japan recovered under US occupation reforms, Korean War procurement, export industrialization, and high growth to become world’s second economy, then asset bubble burst in 1990s stagnation. South Korea and Taiwan pursued developmental-state export industrialization under authoritarian rule, achieving education, income, and technology gains. Both then democratized through protest and elections in the late 1980s–1990s. Korea followed the Gwangju uprising (1980) and June Struggle (1987); Taiwan lifted martial law (1987) and held a direct presidential election (1996). China under Deng Xiaoping decollectivized agriculture, opened special economic zones, and attracted foreign investment. Growth was rapid while the Communist Party retained power. Tiananmen protests in 1989 were crushed, reforms resumed after 1992, and Hong Kong returned in 1997 under one country, two systems. North Korea suffered famine in 1990s amid socialist bloc collapse, dynastic succession, nuclear development. Regional integration through trade, supply chains, and cultural flows deepened despite historical memory disputes and divided sovereignty.',
      canSay: [
        'Japan high growth, Korea and Taiwan developmental states, China reform transformed regional and world economy.',
        'South Korea and Taiwan democratized after authoritarian development; China retained party rule after Tiananmen.',
        'North Korea famine and isolation diverged sharply from southern and eastern growth.',
      ],
      shouldNotClaim: [
        'That growth automatically produces democracy; China and North Korea and timing vary.',
        'That developmental state model is replicable recipe without historical conditions and costs.',
      ],
      sixtySeconds:
        'Japan recovered to high growth then bubble stagnation; South Korea and Taiwan industrialized under authoritarian developmental states, then democratized; Deng’s China reformed markets under party rule, crushing Tiananmen protests; Hong Kong returned, North Korea starved. Growth transformed region, politics diverged. Democratisation in Korea and Taiwan contrasted with party rule in China and isolation in the North.',
      whereThisLands:
        'This closes East Asia; comparative units revisit growth and democracy against other regions.',
    },
    hours: 5,
    accelerated: true,
    period: { primary: 'P7', dateRange: '1945–2000' },
    prerequisites: ['h14'],
    claims: [
      { id: 'C01', claim: 'Japan recovered via occupation reforms, Korean War demand, export high growth.' },
      { id: 'C02', claim: 'South Korea and Taiwan developmental states drove export industrialization.' },
      { id: 'C03', claim: 'Korea and Taiwan democratized late 1980s–1990s after protest and elections.' },
      { id: 'C04', claim: 'Deng reforms decollectivized, opened zones, attracted investment, rapid growth.' },
      { id: 'C05', claim: 'Tiananmen protests crushed 1989; party rule retained, reforms resumed.' },
      { id: 'C06', claim: 'Hong Kong returned to China 1997 under one country two systems.' },
      { id: 'C07', claim: 'North Korea famine and isolation and nuclear development diverged.' },
      { id: 'C08', claim: 'Regional supply chains and trade integration deepened despite disputes.' },
      { id: 'C09', claim: 'Growth costs included inequality, pollution, labor repression, bubble and stagnation.' },
    ],
    sections: {
      narrative: [
        B('US occupation democratized and demilitarized Japan, land reform, labor rights, constitution renouncing war; reverse course amid Cold War rehabilitated conservatives, Korean War procurement jump-started industry. High growth 1950s–70s through MITI guidance, keiretsu, export manufacturing, education, lifetime employment for core male workers. Oil shocks, yen appreciation, asset bubble late 1980s, collapse 1990s stagnation followed.', ['C01', 'C09'], [R('new-cambridge-history-of-japan', 'chapters on postwar Japan in reconstruction and growth, 1945–2000')], 'Recovery to bubble'),
        B('South Korea Park and Chun authoritarian developmental state directed credit to chaebol, export targets, infrastructure, education, labor repression; Gwangju uprising suppressed 1980, June Struggle 1987 forced direct elections, democratization, labor unions, later Asian financial crisis 1997 reforms. Taiwan KMT state similarly directed exports, SMEs, education; martial law lifted 1987, Lee Teng-hui democratization, direct presidential election 1996 amid China missile crisis.', ['C02', 'C03'], [R('park-korea-a-history', 'chapters on development and democratization')], 'Developmental states democratize'),
        B('Deng reforms from 1978: household responsibility decollectivization, township enterprises, special economic zones Shenzhen etc., foreign investment, dual-track prices, coastal opening. Inflation and corruption and student protests culminated Tiananmen Square movement, crushed 4 June 1989; sanctions, conservative retrenchment, Deng southern tour 1992 relaunched market reform. Hong Kong handover 1997, WTO accession approaching 2001, growth transformed China while party retained monopoly.', ['C04', 'C05', 'C06'], [R('cambridge-history-of-china', 'chapters on reform era China')], 'Reform without democratization'),
      ],
      society: [
        B('Living standards transformed: life expectancy, education, urbanization, consumer goods, women’s education and labor participation rose across Japan and Korea and Taiwan and China, unevenly. Inequality, housing costs, pollution, long working hours, gender discrimination, migrant labor precarity accompanied growth. Aging populations emerged Japan first, then Korea and Taiwan and China following. Inequality, housing costs, pollution, and long working hours accompanied rising life expectancy, education, urbanization, and consumer goods across the region.', ['C08', 'C09'], [R('world-bank-world-development-indicators', 'indicator series on social indicators in reconstruction and growth, 1945–2000')], 'Richer, older, unequal'),
        B('Democratization movements — Korean students and workers and churches, Taiwan dangwai opposition, Hong Kong pro-democracy, Chinese students and workers 1989 — contested authoritarian developmentalism. Outcomes diverged by state cohesion, military loyalty, economic crisis, international pressure. Civil society, press, courts expanded where transitions succeeded. Hong Kong and Chinese movements of 1989 show the opposite outcome where party and military cohesion held.', ['C03', 'C05'], [R('park-korea-a-history', 'chapters on democratization movements in reconstruction and growth, 1945–2000')], 'Protest and transition'),
        B('North Korea famine (1994–98) killed hundreds of thousands to millions amid socialist bloc collapse, floods, distribution breakdown, dynastic succession to Kim Jong-il, nuclear program bargaining. Defectors, food aid, markets (jangmadang) from below transformed society beneath state control. Isolation contrasted regional integration. North Korean markets grew inside a state that denied them, even as neighbours integrated into world trade.', ['C07', 'C08'], [R('park-korea-a-history', 'chapters on North Korea famine')], 'Famine in the north'),
      ],
      evidence: [
        B('Development statistics — GDP, trade, education, health from World Bank and national sources — track transformation with definition and revision caveats, informal economy, North Korea opacity. Company, labor, environmental records document costs behind aggregate growth. World Bank and national statistics track growth, trade, education, and health, while informal economy and North Korean opacity limit every comparison.', ['C02', 'C09'], [R('world-bank-world-development-indicators', 'indicator series on growth data in reconstruction and growth, 1945–2000')], 'Measuring growth'),
        B('Democratization evidence includes election records, protest photography, court and truth commission findings on Gwangju and White Terror and Tiananmen, censored archives in China and North Korea. Tiananmen death tolls estimated hundreds to thousands, records suppressed; Hong Kong memory contested after handover. Election records, protest photography, and truth commission findings on Gwangju and White Terror contrast with censored Tiananmen archives and estimated death tolls.', ['C03', 'C05'], [R('holcombe-history-of-east-asia', 'chapters on democratization evidence in reconstruction and growth, 1945–2000')], 'Protest archives'),
        B('Supply chain and trade data, migration records, cultural flows (Korean Wave beginnings, Japanese pop culture, Chinese students abroad) document regional integration. Historical memory disputes — textbooks, Yasukuni, comfort women, Nanjing — show integration without reconciliation. Textbook, Yasukuni, and comfort women disputes show that supply-chain integration deepened without historical reconciliation across the region.', ['C08'], [R('holcombe-history-of-east-asia', 'chapters on regional integration in reconstruction and growth, 1945–2000')], 'Integration without reconciliation'),
      ],
      interpretations: [
        B('Developmental state model — bureaucratic guidance, export discipline, education, land reform, US market and security — explains Japan and Korea and Taiwan growth; critics stress authoritarian labor repression, chaebol and keiretsu collusion, bubble and crisis, non-replicability. China variant combines party state, market reform, foreign capital at continental scale. Bureaucratic guidance, export discipline, education, and land reform explain growth, while labor repression and conglomerate collusion qualify the model.', ['C01', 'C02', 'C04'], { synthesis: 'Weighs developmental-state success against authoritarian cost and North Korean famine across Holcombe, Park, and World Bank indicators; the combined post-1945 verdict is this unit’s.' }, 'Developmental state debated'),
        B('Modernization theory predicting democracy from growth fits Korea and Taiwan, fails and delays China, reverses North Korea. Middle class, education, urbanization create pressure; party and military cohesion, nationalism, performance legitimacy mediate outcomes. Timing and institutions matter. Middle classes and education created pressure, while party and military cohesion, nationalism, and performance legitimacy decided whether transition followed.', ['C03', 'C05'], { synthesis: 'Weighs modernisation, protest, and party-cohesion explanations across Korea, Taiwan, and China; the combined verdict is original here.' }, 'Growth to democracy?'),
        B('China reform judged by poverty reduction and growth versus inequality, corruption, environmental damage, political repression. Hundreds of millions exited extreme poverty by World Bank measures while Tiananmen and Hong Kong and Xinjiang issues beyond frame raise rights costs. Combined assessment required. Poverty reduction and growth must be weighed with inequality, corruption, environmental damage, and political repression in one combined assessment.', ['C04', 'C05', 'C09'], [R('world-bank-world-development-indicators', 'indicator series on China poverty in reconstruction and growth, 1945–2000')], 'Reform judged'),
      ],
      limits: [
        B('Unit ends 2000; China WTO, Korea and Taiwan democratic consolidation, Japan stagnation, North nuclear crises continue beyond. Mongolia, Ryukyu and Okinawa, Indigenous Taiwan and Korea minorities compressed. China’s WTO entry, democratic consolidation, Japanese stagnation, and North Korean nuclear crises continue beyond 2000 and test every conclusion here.', ['C08'], [R('holcombe-history-of-east-asia', 'chapters on chronology in reconstruction and growth, 1945–2000')], 'Chronology note'),
        B('North Korea, Tiananmen, income and inequality data uncertain and censored. Strong claims concern trajectories; weak claims exact welfare and tolls. Growth rates and election dates are firm; famine tolls and household welfare remain ranges, not points. North Korean famine mortality and Tiananmen deaths therefore stay as sourced ranges, never single settled figures.', ['C07', 'C05'], [R('world-bank-world-development-indicators', 'chapters on evidence limits for reconstruction and growth, 1945–2000')], 'Honest limits'),
      ],
    },
    cards: [
      { id: 'h16-card-1', front: 'What powered Japan high growth?', back: 'Occupation reforms, Korean War procurement, MITI guidance, keiretsu exports, education, core lifetime employment.', claimIds: ['C01', 'C08'], refs: [R('new-cambridge-history-of-japan', 'chapters on high growth in reconstruction and growth, 1945–2000')] },
      { id: 'h16-card-2', front: 'What is developmental state?', back: 'Bureaucratic guidance, directed credit, export discipline, education and infrastructure under authoritarian and managed politics.', claimIds: ['C02'], refs: [R('allen-global-economic-history', 'chapters on developmental state in reconstruction and growth, 1945–2000')] },
      { id: 'h16-card-3', front: 'When did Korea and Taiwan democratize?', back: 'Korea June Struggle 1987 direct elections; Taiwan martial law lifted 1987, direct presidential election 1996.', claimIds: ['C03'], refs: [R('park-korea-a-history', 'chapters on democratization in reconstruction and growth, 1945–2000')] },
      { id: 'h16-card-4', front: 'Name Deng reform pillars.', back: 'Decollectivization, township enterprises, special economic zones, foreign investment, coastal opening.', claimIds: ['C04'], refs: [R('cambridge-history-of-china', 'chapters on Deng reforms in reconstruction and growth, 1945–2000')] },
      { id: 'h16-card-5', front: 'What happened at Tiananmen 1989?', back: 'Student and worker protests crushed 4 June; party rule retained, reforms resumed after 1992 southern tour.', claimIds: ['C05'], refs: [R('cambridge-history-of-china', 'chapters on Tiananmen in reconstruction and growth, 1945–2000')] },
      { id: 'h16-card-6', front: 'Hong Kong handover terms?', back: 'Returned to China 1997 under one country two systems, Basic Law autonomy promised.', claimIds: ['C06'], refs: [R('holcombe-history-of-east-asia', 'chapters on Hong Kong in reconstruction and growth, 1945–2000')] },
      { id: 'h16-card-7', front: 'What caused North Korea famine 1990s?', back: 'Socialist bloc collapse, floods, distribution breakdown, state policy; hundreds of thousands to millions died.', claimIds: ['C07'], refs: [R('park-korea-a-history', 'chapters on famine in reconstruction and growth, 1945–2000')] },
      { id: 'h16-card-8', front: 'What costs accompanied growth?', back: 'Inequality, pollution, labor repression, long hours, bubble collapse and Japan stagnation, aging.', claimIds: ['C09'], refs: [R('world-bank-world-development-indicators', 'indicator series on growth costs in reconstruction and growth, 1945–2000')] },
    ],
    quiz: [
      { id: 'h16-q1', question: 'Japan high growth followed…', options: ['isolation from world markets behind protective tariffs and capital controls', 'abolition of education spending to fund heavy industry and armaments', 'occupation reforms, Korean War demand, export industrialization', 'Mongol conquest, which integrated Japan'], correct: 2, explanation: 'Developmental guidance and US market and security underpinned growth.', claimIds: ['C01'], refs: [R('new-cambridge-history-of-japan', 'chapters on high growth in reconstruction and growth, 1945–2000')] },
      { id: 'h16-q2', question: 'South Korea democratization breakthrough came in…', options: ['the 1953 armistice, which established democratic government', 'the 1961 coup, when Park Chung-hee seized power', 'the 1997 financial crisis only, without earlier protest or constitutional change', '1987 June Struggle and direct elections'], correct: 3, explanation: 'Protest forced constitutional change.', claimIds: ['C03'], refs: [R('park-korea-a-history', 'chapters on June Struggle in reconstruction and growth, 1945–2000')] },
      { id: 'h16-q3', question: 'Deng reforms began with…', options: ['decollectivization and special economic zones', 'collectivization of agriculture into communes', 'Hong Kong’s handover to China', 'examination abolition, ending university entrance testing'], correct: 0, explanation: 'Household responsibility and coastal opening from 1978.', claimIds: ['C04'], refs: [R('cambridge-history-of-china', 'chapters on Deng in reconstruction and growth, 1945–2000')] },
      { id: 'h16-q4', question: 'Tiananmen protests were crushed in…', options: ['1976, the year Mao Zedong died and the Cultural Revolution ended', '1989, when party rule was retained by force', '1997, when Hong Kong returned to China and protests were banned', '2000, when Falun Gong demonstrations were suppressed'], correct: 1, explanation: '4 June 1989; party rule retained.', claimIds: ['C05'], refs: [R('cambridge-history-of-china', 'chapters on Tiananmen in reconstruction and growth, 1945–2000')] },
      { id: 'h16-q5', question: 'Hong Kong returned to China in…', options: ['1949, when the People’s Republic was founded and Britain withdrew', '1989, when Tiananmen protests led Britain to accelerate the handover', '1997 under one country, two systems arrangements', '2001, when China joined the World Trade Organization'], correct: 2, explanation: 'One country two systems handover.', claimIds: ['C06'], refs: [R('holcombe-history-of-east-asia', 'chapters on Hong Kong in reconstruction and growth, 1945–2000')] },
      { id: 'h16-q6', question: 'Growth-democracy relationship in region shows…', options: ['automatic democratization wherever incomes and education levels rise sufficiently', 'no democratization anywhere, since authoritarian rule persisted', 'North Korea democratized first, leading Korea and Taiwan toward elections', 'Korea and Taiwan transition, China party retention — mediated outcomes'], correct: 3, explanation: 'Institutions and cohesion mediate modernization pressure.', claimIds: ['C03', 'C05'], refs: [R('park-korea-a-history', 'chapters on modernization in reconstruction and growth, 1945–2000')] },
    ],
    prompts: [
      {
        id: 'h16-p1',
        title: 'Cross-region comparison: developmental states — Japan, Korea, Taiwan, China',
        promptKind: 'cross-region',
        scenario:
          'Compare developmental state paths in Japan, South Korea, Taiwan, China: state guidance, land reform, education, export discipline, labor, democratization. What model, if any, generalizes?',
        clarifying: ['What historical conditions enabled each path?', 'How did scale and political system alter model?'],
        outline: ['Sketch four paths', 'Compare state guidance and exports', 'Compare land education and labor', 'Compare political outcomes', 'Assess generalizability'],
        claimIds: ['C01', 'C02', 'C04', 'C09'],
        refs: [R('allen-global-economic-history', 'chapters on developmental states compared')],
        rubricSourceIds: ['allen-global-economic-history', 'park-korea-a-history'],
        criteria: {
          steelman: 'States replicable model reading fairly — full credit states a replicable East Asian development model in terms its proponents would recognise, with its best evidence named',
          concession: 'Concedes shared export and education and state guidance patterns, specifically aggregate growth hiding distribution and coercion in each case, and lets that concession narrow the conclusion rather than decorating it',
          answer: 'Compares four paths across institutions and costs — full credit requires linking growth mechanisms to state capacity, security, and social costs',
          sources: 'Uses growth and trade and labor data with caveats, tying each load-bearing claim to land reform, education, export discipline, labour repression, and Cold War access and stating who produced each source and why',
          limits: 'Notes North Korea and data and scale differences — aggregate growth hiding distribution and coercion in each case — rather than offering generic caution about incomplete evidence',
          noOverclaim: 'Avoids recipe without historical conditions; figures stay as ranges with period and category stated, and inference is marked where aggregate growth hiding distribution and coercion in each case is concerned',
          tone: 'Compares symmetrically, treating workers, bureaucrats, chaebol and keiretsu managers, and farmers as historical actors with reasons, without caricature, euphemism, or present-day slogans',
          nextStep: 'Names post-2000 tests of model — comparing state capacity, security, and firm structure across the four economies — with the result that would change the answer stated in advance',
        },
        modelAnswer: {
          steelman: 'Land reform, education, export discipline, bureaucratic guidance recur across Japan and Korea and Taiwan and reform China — model-like pattern. Recurring land reform, education, and export discipline make the model pattern more than a slogan.',
          answer: 'Scale, party and military rule, US security and market access, labor repression, chaebol and keiretsu and SME structures differed; democratization followed in Korea and Taiwan, not China. Historical conditions — Cold War, land reform, state capacity — limit replicability. State capacity and external security underpin the growth stories: occupation reforms and Korean War procurement in Japan, developmental-state discipline in Korea and Taiwan, and Deng-era decollectivization and coastal zones in China each combined market incentives with coercive or authoritarian controls. Bubble, inequality, pollution, and labor repression are part of the same record, not footnotes to growth.',
          limits: 'Growth data revisions, informal labor, environmental costs unevenly counted. The concrete limit is aggregate growth hiding distribution and coercion in each case, so claims depending on it stay provisional and ranged.',
          tone: 'Pattern with conditions, not recipe. China WTO and technology rise tests model at scale. Historical conditions limit replicability without denying the pattern.',
        },
      },
      {
        id: 'h16-p2',
        title: 'Conflicting interpretations: growth and democratization',
        promptKind: 'conflicting-interpretations',
        scenario:
          'Evaluate modernization theory against Korea and Taiwan democratization, China party retention after Tiananmen, Japan democracy, North Korea. What mediates growth-democracy relationship?',
        clarifying: ['What mechanisms link growth to political pressure?', 'How did state cohesion and repression alter outcomes?'],
        outline: ['State modernization theory fairly', 'Test Korea and Taiwan cases', 'Test China and North Korea cases', 'Assess mediating institutions', 'Reach revised theory'],
        claimIds: ['C03', 'C05', 'C07'],
        refs: [R('park-korea-a-history', 'chapters on modernization debate in reconstruction and growth, 1945–2000')],
        rubricSourceIds: ['park-korea-a-history', 'holcombe-history-of-east-asia'],
        criteria: {
          steelman: 'Presents modernization theory at full strength — full credit states modernisation theory’s democratisation prediction in terms its proponents would recognise, with its best evidence named',
          concession: 'Concedes growth and education created democratic pressure, specifically protest records suppressed or celebrated by successor regimes, and lets that concession narrow the conclusion rather than decorating it',
          answer: 'Tests theory across divergent cases — full credit requires naming 1987 Korea, 1987-96 Taiwan, and 1989 China as contrasting mechanisms',
          sources: 'Uses election and protest and development evidence, tying each load-bearing claim to Gwangju, June Struggle, Taiwan martial law, Tiananmen, and party cohesion and stating who produced each source and why',
          limits: 'Notes censorship and North Korea opacity — protest records suppressed or celebrated by successor regimes — rather than offering generic caution about incomplete evidence',
          noOverclaim: 'Avoids deterministic stage theory; figures stay as ranges with period and category stated, and inference is marked where protest records suppressed or celebrated by successor regimes is concerned',
          tone: 'Revises theory without dismissing evidence, treating students, workers, churches, parties, and security forces as historical actors with reasons, without caricature, euphemism, or present-day slogans',
          nextStep: 'Names post-2000 cases testing revision — comparing protest, elections, and party cohesion across the four cases — with the result that would change the answer stated in advance',
        },
        modelAnswer: {
          steelman: 'Middle class, education, urbanization, labor organization in Korea and Taiwan produced democratization as theory predicts. Korea and Taiwan did democratise as income and education rose, so the theory has real confirming cases.',
          answer: 'China party cohesion, performance legitimacy, repression, nationalism blocked transition after Tiananmen; North Korea dynastic control and starvation prevented it; Japan democratized under occupation before high growth. Institutions and cohesion mediate pressure. Protest and elections are the mechanism, not income alone: Gwangju in 1980 and the June Struggle of 1987 forced direct elections in Korea, Taiwan lifted martial law in 1987 and held a direct presidential election in 1996, while China crushed Tiananmen protests in 1989 and retained party rule through resumed reform. Institutions and regime cohesion mediated similar modernization pressures.',
          limits: 'Tiananmen and North Korea archives censored; preferences under repression unobservable. The concrete limit is protest records suppressed or celebrated by successor regimes, so claims depending on it stay provisional and ranged.',
          tone: 'Pressure without determinism. Hong Kong and China post-2000 tests revision further. Institutions and cohesion mediate pressure; income alone does not democratise.',
        },
      },
    ],
    map: {
      title: 'Growth and political transformation',
      dateLabel: '1945–2000 (schematic)',
      caveat:
        'Supply-chain integration crossed political divisions; North Korea isolation and sovereignty disputes persisted.',
      places: [
        { name: 'Tokyo / Osaka', note: 'Japan high growth, bubble, stagnation', certainty: 'attested' },
        { name: 'Seoul', note: 'Developmental state, democratization', certainty: 'attested' },
        { name: 'Taipei', note: 'Export industrialization, democratization', certainty: 'attested' },
        { name: 'Shenzhen / Shanghai', note: 'China reform zones, growth poles', certainty: 'attested' },
        { name: 'Hong Kong', note: 'Handover 1997, financial center', certainty: 'attested' },
        { name: 'Pyongyang', note: 'Famine, isolation, nuclear development', certainty: 'attested' },
      ],
      routes: [{ from: 'Shenzhen', to: 'Hong Kong / world markets', note: 'Reform export integration' }],
      refs: [R('world-bank-world-development-indicators', 'indicator series on regional growth geography')],
    },
    timeline: [
      { dateLabel: '1945–60s', label: 'Japan recovery and high growth', note: 'Occupation reforms, export industrialization' },
      { dateLabel: '1961–87', label: 'Korea and Taiwan developmental authoritarianism', note: 'Export growth, repression, protest' },
      { dateLabel: '1978', label: 'Deng reforms begin', note: 'Decollectivization, special economic zones' },
      { dateLabel: '1987–96', label: 'Korea and Taiwan democratization', note: 'Direct elections, martial law ends' },
      { dateLabel: '1989 / 1997', label: 'Tiananmen crushed; Hong Kong handover', note: 'Party rule retained, one country two systems' },
      { dateLabel: '1990s', label: 'North Korean famine and Japanese stagnation', note: 'Socialist bloc collapse, dynastic succession, asset-bubble aftermath' },
    ],
    reading: [
      ['new-cambridge-history-of-japan', 'Postwar Japan growth, bubble, stagnation'],
      ['park-korea-a-history', 'Development, democratization, North Korea'],
      ['cambridge-history-of-china', 'Deng reform, Tiananmen, Hong Kong'],
      ['world-bank-world-development-indicators', 'Growth and social indicators with caveats'],
    ],
  }),
]
