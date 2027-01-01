// South Asia (Section 9, units G01–G16). Original synthesis; contested
// topics attributed in prose. Source ids used in this file, full citations
// for registry reconciliation:
// - coningham-young-archaeology-of-south-asia: Robin Coningham and Ruth Young,
//   The Archaeology of South Asia: From the Indus to Asoka, c.6500 BCE–200 CE,
//   Cambridge University Press, 2015.
// - thapar-early-india: Romila Thapar, Early India: From the Origins to
//   AD 1300, University of California Press, 2002 (within-region scholarship).
// - asher-talbot-india-before-europe: Catherine B. Asher and Cynthia Talbot,
//   India Before Europe, Cambridge University Press, 2006.
// - metcalf-concise-history-of-modern-india: Barbara D. Metcalf and Thomas R.
//   Metcalf, A Concise History of Modern India, 3rd ed., Cambridge University
//   Press, 2012.
// - new-cambridge-history-of-india: C. A. Bayly and John F.
//   Richards, assoc. eds., The New Cambridge History of India, Cambridge
//   University Press, 1987 onward.
// - murty-classical-library-of-india: Murty Classical Library of India (gen. ed.
//   Sheldon Pollock), Harvard University Press, 2015 onward (scholarly
//   bilingual editions; cited and linked, not reproduced).
// - flood-introduction-to-hinduism: Gavin D. Flood, An Introduction to
//   Hinduism, Cambridge University Press, 1996.
// - new-cambridge-history-of-islam: Chase F. Robinson et al., eds.,
//   The New Cambridge History of Islam, Cambridge University Press, 2010–2011.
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
// - pomeranz-great-divergence: Kenneth Pomeranz, The Great Divergence:
//   China, Europe, and the Making of the Modern World Economy, Princeton
//   University Press, 2000 (cross-region comparison prompts).
// - uk-national-archives-discovery: The National Archives (UK), Discovery
//   catalogue, official archive, ongoing.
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

export const SOUTH_ASIA_UNITS: HistoryUnit[] = [
  makeUnit({
    id: 'g01',
    sectionId: 'south-asia',
    title: 'South Asian foraging communities',
    question:
      'How did late prehistoric foraging communities across the subcontinent and Sri Lanka organize settlement, subsistence, and exchange — and what can material evidence actually show about their social lives?',
    summary:
      'Mesolithic and later foragers from the Ganga plain to Sri Lanka’s rainforests: microliths, seasonal camps, broad-spectrum diets, exchange networks, and the limits of reading society from stone tools.',
    entry: {
      invitation:
        'Long before cities or farming, people across South Asia made a living by hunting, fishing, and gathering — and left behind tiny stone tools, shell middens, and rock paintings that still speak.',
      whyItMatters:
        'Foraging was the longest chapter of South Asian history, and it did not simply end when farming began. Understanding these communities corrects the idea that history starts with states, and it shows how much careful reasoning archaeology needs when no texts exist.',
      shortAnswer:
        'Between roughly 15,000 and 3000 BCE, South Asian foragers lived in small, mobile groups whose settlements shifted with seasons, water, and food. In the Ganga plain, sites such as Mahadaha and Damdama preserve burials, hearths, and microlithic tools beside lakes rich in fish, deer, and wild grains. In central India, rock shelters such as Bhimbetka accumulated paintings and occupation debris over millennia. In Sri Lanka, cave sites such as Batadomba-lena and Fa-Hien Lena show rainforest foragers hunting monkeys and squirrels and processing wild plants with ground stone tools. These groups were not isolated: stone, shell, and later pottery moved between communities, and some foragers traded with early farmers for thousands of years. What the evidence cannot easily show is language, belief, or political organization, so claims about those must stay modest. The honest picture is of diverse, knowledgeable communities adapted to very different environments, not a single primitive stage waiting to be replaced.',
      canSay: [
        'Foragers adapted settlement and diet closely to local environments, from lake margins to rainforest.',
        'Microliths, burials, and middens are the main evidence; exchange between groups is visible in moved materials.',
        'Foraging persisted alongside farming for millennia rather than ending at one moment.',
      ],
      shouldNotClaim: [
        'That foragers were uniformly egalitarian, peaceful, or without social rules — the evidence rarely shows this directly.',
        'That a tool style maps neatly onto a named people, language, or modern ethnic group.',
      ],
      sixtySeconds:
        'South Asia’s earliest well-documented communities were foragers who moved seasonally between water, game, and plant foods. Their microlith tools, burials, and cave deposits — from the Ganga plain to Sri Lankan rainforests — show skilled, varied adaptations and exchange between groups. Because no writing survives, we can reconstruct diet and movement far better than beliefs or politics, and foraging continued beside farming for a very long time.',
      whereThisLands:
        'These communities set the baseline for everything after: when farming villages appear in the next unit, they emerge among foragers, not on empty land.',
    },
    hours: 4,
    accelerated: false,
    period: { primary: 'P1', dateRange: 'c. 15,000–3000 BCE' },
    prerequisites: [],
    claims: [
      { id: 'C01', claim: 'Late prehistoric foragers adjusted settlement and mobility to seasonal water, game, and plant foods.' },
      { id: 'C02', claim: 'Ganga-plain sites such as Mahadaha and Damdama combine microliths, burials, and lake-edge subsistence.' },
      { id: 'C03', claim: 'Sri Lankan cave sites show early rainforest foraging, including hunting of arboreal animals.' },
      { id: 'C04', claim: 'Moved stone, shell, and other materials indicate exchange between foraging groups.' },
      { id: 'C05', claim: 'Rock art and long-used shelters such as Bhimbetka show repeated occupation over millennia.' },
      { id: 'C06', claim: 'Foraging persisted alongside farming rather than being replaced at a single moment.' },
      { id: 'C07', claim: 'Material evidence reconstructs diet and movement better than language, belief, or politics.' },
      { id: 'C08', claim: 'Tool styles cannot be equated directly with named peoples or modern ethnic identities.' },
      { id: 'C09', claim: 'Diets were broad-spectrum, combining game, fish, shellfish, and processed wild plants.' },
    ],
    sections: {
      narrative: [
        B('As climates warmed after the last glaciation, foraging groups spread through river plains, hills, coasts, and forests. In the central Ganga plain, Mesolithic communities camped by oxbow lakes at sites such as Mahadaha, Damdama, and Sarai Nahar Rai, leaving burials, hearths, and dense scatters of microliths — small, shaped stone blades hafted into composite tools. Radiocarbon dates place some of this occupation in the early Holocene, though individual site chronologies remain debated and are revised as new dates accumulate.', ['C01', 'C02'], [R('coningham-young-archaeology-of-south-asia', 'chapters on Mesolithic South Asia')], 'Lake-edge camps'),
        B('In central India, the sandstone shelters of Bhimbetka and neighboring sites preserve stratified occupation and rock paintings spanning many periods. Painting styles and subjects change over time, and dating individual images is difficult; the shelters are best read as places returned to repeatedly rather than as a single-period gallery. Similar long sequences in the Vindhya and Kaimur hills show foragers using upland game, wild grains, and forest products within reach of the plains.', ['C05'], [R('coningham-young-archaeology-of-south-asia', 'chapters on central Indian rock shelters')], 'Shelters used for millennia'),
        B('Sri Lanka preserves some of the world’s earliest evidence for rainforest foraging. Caves such as Batadomba-lena and Fa-Hien Lena contain microliths, bone tools, and remains of monkeys, squirrels, and wild plants from roughly 45,000 years ago onward, with later Mesolithic layers showing continued forest adaptation. Coastal shell middens elsewhere on the island and the mainland add fishing and shellfish collection, reminding us that “forager” covers very different ways of life.', ['C03', 'C09'], [R('coningham-young-archaeology-of-south-asia', 'chapters on Sri Lankan cave sequences')], 'Rainforest and coast'),
      ],
      society: [
        B('Most reconstructions posit small, kin-based bands that aggregated and dispersed seasonally — larger gatherings when food was abundant, smaller groups when it was scarce. Burials at Ganga-plain sites, sometimes with ornaments or tools, suggest care for the dead and some marking of identity, but grave goods are modest and do not by themselves prove rank or hierarchy. Claims of automatic equality go beyond the evidence; so do claims of chiefdoms.', ['C07'], [R('thapar-early-india', 'chapters on prehistory and early settlement')], 'Kin groups without states'),
        B('Subsistence was broad-spectrum: deer, wild cattle, pigs, fish, turtles, shellfish, honey, roots, and wild grass seeds all appear in faunal and botanical assemblages. Processing mattered as much as hunting — grinding stones, and in Sri Lanka early evidence for working wild starches, show plant foods made edible through knowledge and labor, much of it likely women’s work, though assigning tasks by gender from tools alone is speculative.', ['C09'], [R('coningham-young-archaeology-of-south-asia', 'chapters on subsistence evidence in Mesolithic foragers, c. 15,000–3000 BCE')], 'A broad-spectrum diet'),
        B('Exchange linked these worlds. Raw materials for tools, marine shell found inland, and later pottery in forager contexts indicate movement of goods — and probably of people, marriage partners, and information — across ecological zones. When farming villages appeared in the northwest and later elsewhere, foragers traded forest products with them, adopted some domesticates selectively, and in many regions continued foraging for millennia rather than converting wholesale.', ['C04', 'C06'], [R('thapar-early-india', 'chapters on foragers and early farmers')], 'Exchange, not isolation'),
      ],
      evidence: [
        B('The dossier is archaeological: lithic scatters, faunal bone, charred seeds, burials, middens, and rock art, dated by radiocarbon and stratigraphy. Preservation is uneven — bone and plant remains survive far better in caves and lake margins than in acidic forest soils — so the map of known sites partly maps preservation and research intensity, not only past settlement. Absence of sites in a region is weak evidence of absence of people.', ['C07'], [R('coningham-young-archaeology-of-south-asia', 'chapters on methods and preservation')], 'What survives, and where'),
        B('Microliths illustrate both power and limits. Their forms and raw materials can show technology, hafting, resharpening, and transport distances, and use-wear analysis can suggest what they cut. They cannot tell us what language their makers spoke or what they believed. Older archaeology sometimes named “cultures” after tool types and treated them as peoples; current practice treats such labels as descriptions of assemblages, not ethnic groups.', ['C08'], [R('coningham-young-archaeology-of-south-asia', 'chapters on lithic analysis in Mesolithic foragers, c. 15,000–3000 BCE')], 'Reading stone tools'),
        B('Rock paintings pose a provenance problem of their own: images were added, repainted, and weathered over thousands of years, and colonial-era copying sometimes altered what later scholars saw. Scenes of hunting, dancing, and animals are real evidence of representation, but reading specific rituals or myths into them without independent support is speculation. The strongest readings stay close to subject, technique, and superposition — which image overlies which.', ['C05', 'C07'], [R('thapar-early-india', 'chapters on rock art discussion')], 'Paintings without captions'),
      ],
      interpretations: [
        B('One long-standing interpretation treats the Mesolithic as a stage on a ladder toward farming, valuable mainly as a prelude. Against this, archaeologists such as Coningham and Young emphasize foragers’ own long-term adaptations — rainforest specialization in Sri Lanka, lake-edge settlement in the Ganga plain — as successful ways of life in their own right, lasting far longer than any later state.', ['C01', 'C06'], { synthesis: 'Weighs the egalitarian-band reading in Thapar against Coningham and Young’s site-by-site caution; the combined judgment — connected, knowledgeable foragers without demonstrated rank — is this unit’s, not stated in either work.' }, 'Prelude or way of life?'),
        B('A second debate concerns social complexity. Elaborate burials, ornaments, and aggregation sites lead some scholars to infer emerging status differences and ritual specialization; others reply that the same evidence fits egalitarian bands marking identity without permanent rank. The disagreement is instructive: both sides use the same graves, and the difference lies in what each assumes such objects mean.', ['C07'], [R('thapar-early-india', 'chapters on social organization debate')], 'How unequal were they?'),
        B('A third debate links prehistoric foragers to later communities — including Adivasi (Indigenous) peoples of central and eastern India. Genetic, linguistic, and archaeological evidence all bear on deep population history, but none licenses drawing a straight line from a Mesolithic campsite to a named modern community. Scholars who stress continuity and those who stress mixture and movement agree that simplistic descent claims, often made for political reasons, outrun the evidence.', ['C08'], { synthesis: 'Weighs genetic and cultural continuity claims against discontinuity in language and practice across Thapar and Coningham and Young; the combined caution is this unit’s.' }, 'Continuity claims'),
      ],
      limits: [
        B('Local chronology matters more than the global period boundary. “Mesolithic” dates differ by region — Sri Lankan cave sequences begin far earlier than Ganga-plain lake sites, and foraging continues into periods when other regions have cities. The unit’s period frame (to 3000 BCE) is a comparative reference point; South Asian foraging history does not end there, and later units return to forager–farmer relations repeatedly.', ['C06'], [R('coningham-young-archaeology-of-south-asia', 'chapters on regional chronologies in Mesolithic foragers, c. 15,000–3000 BCE')], 'A boundary that does not bind'),
        B('We cannot recover names, languages, myths, or political forms for these communities, and population estimates are order-of-magnitude guesses. What can be said with confidence concerns environment, diet, technology, mobility, and exchange. Holding that line — saying the strong things strongly and the weak things weakly — is the core skill this unit trains for the text-rich units ahead.', ['C07'], [R('thapar-early-india', 'chapters on limits of prehistoric evidence')], 'Honest limits'),
      ],
    },
    cards: [
      { id: 'g01-card-1', front: 'What evidence defines Mesolithic lake-edge sites such as Mahadaha and Damdama?', back: 'Microlithic tools, hearths, and burials beside oxbow lakes, with fish, deer, and wild plant remains showing seasonal broad-spectrum subsistence.', claimIds: ['C02', 'C09'], refs: [R('coningham-young-archaeology-of-south-asia', 'chapters on Ganga plain sites')] },
      { id: 'g01-card-2', front: 'Why are Batadomba-lena and Fa-Hien Lena significant?', back: 'Sri Lankan caves with very early evidence of rainforest foraging — microliths, bone tools, and hunted monkeys and squirrels — showing forest specialization tens of millennia ago.', claimIds: ['C03'], refs: [R('coningham-young-archaeology-of-south-asia', 'chapters on Sri Lankan caves')] },
      { id: 'g01-card-3', front: 'What is a microlith, and what can it not tell us?', back: 'A small shaped stone blade hafted into composite tools. It shows technology and transport, but not its makers’ language, beliefs, or ethnic identity.', claimIds: ['C08'], refs: [R('coningham-young-archaeology-of-south-asia', 'chapters on lithics in Mesolithic foragers, c. 15,000–3000 BCE')] },
      { id: 'g01-card-4', front: 'How do we know foraging groups exchanged with each other?', back: 'Materials moved across ecological zones — tool stone, inland marine shell, and later pottery in forager contexts — implying trade, marriage, and information networks.', claimIds: ['C04'], refs: [R('thapar-early-india', 'chapters on exchange in Mesolithic foragers, c. 15,000–3000 BCE')] },
      { id: 'g01-card-5', front: 'Did farming simply replace foraging in South Asia?', back: 'No. Foragers traded with farmers, adopted some domesticates selectively, and continued foraging in many regions for millennia.', claimIds: ['C06'], refs: [R('thapar-early-india', 'chapters on forager-farmer relations in Mesolithic foragers, c. 15,000–3000 BCE')] },
      { id: 'g01-card-6', front: 'Why is the site map partly a preservation map?', back: 'Bone and seeds survive in caves and lake margins but decay in acidic soils, so known sites cluster where preservation and research are best.', claimIds: ['C07'], refs: [R('coningham-young-archaeology-of-south-asia', 'chapters on preservation in Mesolithic foragers, c. 15,000–3000 BCE')] },
      { id: 'g01-card-7', front: 'What do Bhimbetka’s shelters and paintings show, and what is the caution?', back: 'Repeated occupation and painting over millennia; individual images are hard to date, and reading specific rituals into scenes without other evidence is speculation.', claimIds: ['C05', 'C07'], refs: [R('coningham-young-archaeology-of-south-asia', 'chapters on Bhimbetka in Mesolithic foragers, c. 15,000–3000 BCE')] },
      { id: 'g01-card-8', front: 'What does “broad-spectrum diet” mean here?', back: 'Use of many foods — game, fish, shellfish, honey, roots, wild grains — with processing knowledge making wild plants edible.', claimIds: ['C09'], refs: [R('coningham-young-archaeology-of-south-asia', 'chapters on subsistence in Mesolithic foragers, c. 15,000–3000 BCE')] },
    ],
    quiz: [
      { id: 'g01-q1', question: 'Which combination best characterizes Ganga-plain Mesolithic sites such as Damdama?', options: ['Microliths, burials, and hearths beside oxbow lakes with fish', 'Brick houses, granaries, and steatite seals beside a planned street grid', 'Temple platforms, donative inscriptions, and stone pillars', 'Iron furnaces, punch-marked coins'], correct: 0, explanation: 'Lake-edge camps with microliths, burials, and hearths define these sites; the other options belong to much later periods.', claimIds: ['C02'], refs: [R('coningham-young-archaeology-of-south-asia', 'chapters on Ganga plain in Mesolithic foragers, c. 15,000–3000 BCE')] },
      { id: 'g01-q2', question: 'Sri Lankan cave evidence is especially important because it shows…', options: ['the first planned cities', 'early adaptation to rainforest foraging', 'domesticated rice grown in flooded fields', 'written records on palm leaves describing cave rituals and chiefs'], correct: 1, explanation: 'Batadomba-lena and Fa-Hien Lena preserve early rainforest hunting and plant processing, not cities or writing.', claimIds: ['C03'], refs: [R('coningham-young-archaeology-of-south-asia', 'chapters on Sri Lanka in Mesolithic foragers, c. 15,000–3000 BCE')] },
      { id: 'g01-q3', question: 'A microlith style found across a wide region most safely indicates…', options: ['a single named ethnic group speaking one language', 'a unified kingdom taxing villages', 'a shared technology and possible contact rather than a people', 'a common spoken language preserved later'], correct: 2, explanation: 'Tool styles show technology and contact; equating them with peoples, languages, or states outruns the evidence.', claimIds: ['C08'], refs: [R('coningham-young-archaeology-of-south-asia', 'chapters on lithics in Mesolithic foragers, c. 15,000–3000 BCE')] },
      { id: 'g01-q4', question: 'Which statement about foraging and farming is best supported?', options: ['Farming replaced foraging within a century', 'Foragers adopted farming only after the first cities had appeared', 'Foraging groups avoided all contact', 'Foraging persisted and interacted with farming for millennia'], correct: 3, explanation: 'Exchange and selective adoption, with long forager persistence, fit the evidence better than sudden replacement.', claimIds: ['C06', 'C04'], refs: [R('thapar-early-india', 'chapters on foragers and farmers')] },
      { id: 'g01-q5', question: 'Why might a region show few known forager sites?', options: ['Preservation and research coverage are uneven', 'Foragers systematically avoided forests, coasts, and riverbanks', 'Stone tools and bone dissolve within a decade', 'People certainly never lived in regions without sites'], correct: 0, explanation: 'Acidic soils destroy bone and seeds, and survey intensity varies, so absence of sites is weak evidence of absence.', claimIds: ['C07'], refs: [R('coningham-young-archaeology-of-south-asia', 'chapters on preservation in Mesolithic foragers, c. 15,000–3000 BCE')] },
      { id: 'g01-q6', question: 'Burials with modest ornaments at forager sites most directly support which claim?', options: ['Permanent hereditary kingship supported by taxes and standing armies', 'Care for the dead and marking of identity', 'A fully documented caste hierarchy governing marriage and occupation', 'Written funeral liturgies recited by specialist priests at the grave'], correct: 1, explanation: 'Modest grave goods show care and identity-marking; they do not by themselves prove rank, caste, or texts.', claimIds: ['C07'], refs: [R('thapar-early-india', 'chapters on burials in Mesolithic foragers, c. 15,000–3000 BCE')] },
    ],
    prompts: [
      {
        id: 'g01-p1',
        title: 'Archaeological-evidence exercise: reading a campsite',
        promptKind: 'archaeological-evidence',
        scenario:
          'You are given a site report: a lake-edge scatter with microliths of two stone types (one local, one from 80 km away), deer and fish bone, charred wild grass seeds, three burials with shell ornaments, and no structures. Write an evidence-based reconstruction: what can be claimed about diet, mobility, exchange, and social organization — and what cannot?',
        clarifying: ['Which claims rest on direct material evidence, and which need analogy?', 'How does preservation bias affect what the report contains?'],
        outline: ['Inventory the evidence by category', 'Reconstruct diet and seasonality', 'Infer mobility and exchange from materials', 'Assess social organization cautiously', 'State limits and what new evidence would help'],
        claimIds: ['C01', 'C02', 'C04', 'C07', 'C09'],
        refs: [R('coningham-young-archaeology-of-south-asia', 'chapters on site interpretation in Mesolithic foragers, c. 15,000–3000 BCE')],
        rubricSourceIds: ['coningham-young-archaeology-of-south-asia', 'thapar-early-india'],
        criteria: {
          steelman: 'States the strongest alternative reading of the same assemblage fairly — full credit states the palimpsest and down-the-line-exchange reading in terms its proponents would recognise, with its best evidence named',
          concession: 'Concedes what the assemblage cannot show about belief or politics, specifically the absence of structures, perishable shelter, and unproven contemporaneity of the scatter, and lets that concession narrow the conclusion rather than decorating it',
          answer: 'Reconstructs diet, mobility, and exchange from the listed evidence, carried by microlith types, deer and fish bone, charred seeds, shell ornaments, and the 80 km stone source rather than by general claims about the period',
          sources: 'Grounds claims in the site evidence and cited scholarship, tying each load-bearing claim to microlith types, deer and fish bone, charred seeds, shell ornaments, and the 80 km stone source and stating who produced each source and why',
          limits: 'Names preservation bias and dating uncertainty explicitly — the absence of structures, perishable shelter, and unproven contemporaneity of the scatter — rather than offering generic caution about incomplete evidence',
          noOverclaim: 'Avoids equating tools with a named people or language; figures stay as ranges with period and category stated, and inference is marked where the absence of structures, perishable shelter, and unproven contemporaneity of the scatter is concerned',
          tone: 'Writes precisely, distinguishing observation from inference, treating lake-edge foragers as historical actors with reasons, without caricature, euphemism, or present-day slogans',
          nextStep: 'Proposes a specific test or excavation step that would decide an open point — use-wear analysis and geochemical sourcing of the non-local stone — with the result that would change the answer stated in advance',
        },
        modelAnswer: {
          steelman: 'A skeptic could argue the scatter is a palimpsest of many brief visits rather than one community’s camp, and that “exchange” stone arrived through down-the-line movement, not direct contact. That reading fits the same objects and must be answered, not ignored.',
          answer: 'Deer, fish, and wild grass seeds indicate broad-spectrum, lake-edge subsistence, likely seasonal. Non-local stone and shell ornaments show materials moved at least 80 km, so the group sat inside exchange networks. Burials with ornaments show care for the dead and identity-marking. Use-wear on microliths and sourcing of the non-local stone would separate direct procurement from down-the-line exchange, which is the point the assemblage alone cannot settle.',
          limits: 'No structures may mean perishable shelters or brief visits; bone preservation favors this site over forest camps. Language, belief, and rank cannot be recovered from this assemblage, and dates need radiocarbon support. Seasonality is also inferred, not observed: fish and seed evidence suggests likely seasons, but a single scatter cannot show a yearly round.',
          tone: 'The conclusion stays modest: skilled, connected foragers adapted to a lake margin — a real finding that needs no invented kingdom or ethnic label to matter. Next step: use-wear analysis and sourcing of the non-local stone. That modesty is a strength, because the alternative — inventing rank or ethnicity — would claim more than stone and bone can carry.',
        },
      },
      {
        id: 'g01-p2',
        title: 'Conflicting interpretations: egalitarian bands or emerging rank?',
        promptKind: 'conflicting-interpretations',
        scenario:
          'Two scholars read the same Ganga-plain burials differently: one sees egalitarian kin bands, the other emerging status differences. Compare their arguments, identify the assumptions each makes about grave goods, and judge what evidence could discriminate between them.',
        clarifying: ['What would each side predict about burial variation across many sites?', 'Are ornaments evidence of rank, identity, or both?'],
        outline: ['Summarize both interpretations fairly', 'Expose each side’s assumptions', 'Check predictions against the evidence', 'Identify discriminating evidence', 'Reach a weighted judgment'],
        claimIds: ['C02', 'C07', 'C08'],
        refs: [R('thapar-early-india', 'chapters on social organization in Mesolithic foragers, c. 15,000–3000 BCE')],
        rubricSourceIds: ['thapar-early-india', 'coningham-young-archaeology-of-south-asia'],
        criteria: {
          steelman: 'Presents both interpretations at full strength before judging — full credit states both the egalitarian-band and emerging-rank readings of Ganga burials in terms its proponents would recognise, with its best evidence named',
          concession: 'Concedes the genuine ambiguity of modest grave goods, specifically small, uneven burial samples biased by preservation and excavation history, and lets that concession narrow the conclusion rather than decorating it',
          answer: 'Compares assumptions and predictions of each interpretation, carried by ornament distribution, house size, diet, and health across many burials rather than by general claims about the period',
          sources: 'Uses burial and settlement evidence rather than assertion, tying each load-bearing claim to ornament distribution, house size, diet, and health across many burials and stating who produced each source and why',
          limits: 'States what the current sample size cannot decide — small, uneven burial samples biased by preservation and excavation history — rather than offering generic caution about incomplete evidence',
          noOverclaim: 'Avoids projecting later caste or kingship backward; figures stay as ranges with period and category stated, and inference is marked where small, uneven burial samples biased by preservation and excavation history is concerned',
          tone: 'Adjudicates without caricaturing either scholar, treating Ganga-plain foraging communities as historical actors with reasons, without caricature, euphemism, or present-day slogans',
          nextStep: 'Names evidence — larger burial samples, diet isotopes — that would help — isotopic diet and health analysis across a larger dated burial sample — with the result that would change the answer stated in advance',
        },
        modelAnswer: {
          steelman: 'The egalitarian reading notes modest, similar grave goods; the rank reading notes that some burials have ornaments others lack, and aggregation sites could host status display. Both start from real observations.',
          answer: 'The difference is an assumption: whether ornament differences signal identity (age, kin, role) or inherited rank. Rank should also appear in house size, diet, and health across many burials; identity-marking need not. Current samples are too small and uneven to show that pattern. Isotopic diet and health data across a larger burial sample would test whether ornamented individuals also ate better or lived longer, as inherited rank predicts.',
          limits: 'Preservation and excavation history bias which burials survive and were recorded. Neither side can claim proof; the egalitarian default is a prior, not a finding. Aggregation sites complicate both readings, since periodic gathering can produce display without permanent hierarchy.',
          tone: 'A fair verdict: identity-marking is supported, permanent rank is possible but undemonstrated. Larger, well-dated burial samples with isotopic diet data would move the debate. Neither scholar is treated as naive; each is answering a real pattern in the same graves.',
        },
      },
    ],
    map: {
      title: 'Foraging landscapes of late prehistoric South Asia',
      dateLabel: 'c. 15,000–3000 BCE (schematic)',
      caveat:
        'Points mark well-studied sites, not the full extent of settlement; preservation and research intensity shape this map. No political boundaries existed to draw.',
      places: [
        { name: 'Mahadaha / Damdama', note: 'Ganga-plain lake-edge Mesolithic camps with burials', certainty: 'attested' },
        { name: 'Bhimbetka', note: 'Central Indian rock shelters, long occupation and painting', certainty: 'attested' },
        { name: 'Batadomba-lena', note: 'Sri Lankan rainforest cave sequence', certainty: 'attested' },
        { name: 'Fa-Hien Lena', note: 'Sri Lankan cave with early forest foraging evidence', certainty: 'attested' },
        { name: 'Vindhya–Kaimur hills', note: 'Upland shelters and wild grain use', certainty: 'approximate' },
        { name: 'Coastal shell middens', note: 'Fishing and shellfish collection sites, patchily preserved', certainty: 'approximate' },
      ],
      routes: [{ from: 'Ganga plain', to: 'Vindhya–Kaimur hills', note: 'Stone, shell, and people moved between plain and upland zones' }],
      refs: [R('coningham-young-archaeology-of-south-asia', 'chapters on site distribution in Mesolithic foragers, c. 15,000–3000 BCE')],
    },
    timeline: [
      { dateLabel: 'c. 45,000 years ago', label: 'Sri Lankan rainforest foraging', note: 'Cave sequences at Batadomba-lena and Fa-Hien Lena begin' },
      { dateLabel: 'c. 15,000–10,000 BCE', label: 'Post-glacial expansion', note: 'Foragers spread through plains, hills, and coasts' },
      { dateLabel: 'Early Holocene', label: 'Ganga-plain lake camps', note: 'Mahadaha, Damdama, Sarai Nahar Rai occupations' },
      { dateLabel: 'c. 7000 BCE onward', label: 'Farming appears in northwest', note: 'Forager–farmer exchange begins; foraging persists' },
      { dateLabel: 'c. 3000 BCE', label: 'Unit boundary', note: 'Comparative frame ends; foraging continues regionally' },
    ],
    reading: [
      ['coningham-young-archaeology-of-south-asia', 'The archaeological anchor: sites, methods, and regional sequences'],
      ['thapar-early-india', 'Within-region synthesis placing foragers in the long arc to AD 1300'],
      ['openstax-world-history-volume-1', 'Open textbook overview for orientation (cite and link only)'],
      ['world-history-commons', 'Annotated primary and visual sources for teaching (per-item licences)'],
    ],
  }),
  makeUnit({
    id: 'g02',
    sectionId: 'south-asia',
    title: 'Early agriculture and village life',
    question:
      'How did farming and herding emerge at Mehrgarh and other early settlements, and how did cultivation, storage, craft production, and household organization reshape daily life?',
    summary:
      'From Mehrgarh’s mudbrick village (c. 7000 BCE) to Chalcolithic farming communities: domesticated wheat, barley, cattle, and rice; storage and craft specialization; and villages that remained kin-organized.',
    entry: {
      invitation:
        'At Mehrgarh, at the foot of the Bolan Pass, people built mudbrick houses, stored grain, buried their dead with ornaments, and slowly turned wild wheat and cattle into farm produce — centuries before any city.',
      whyItMatters:
        'Farming changed what people ate, how they worked, who owned what, and how many people land could support. South Asia’s version was not a single imported package: western crops and animals met local ones, including rice in the east, and villages stayed the basic unit of life for millennia.',
      shortAnswer:
        'Mehrgarh, occupied from about 7000 BCE, is South Asia’s earliest well-documented farming village. Its first inhabitants grew domesticated wheat and barley, herded cattle, sheep, and goats, built compartmented mudbrick houses and storage structures, and buried the dead with shell and stone ornaments. Over centuries the settlement grew, crafts such as bead-making and pottery developed, and burials suggest some differences in wealth. Farming also emerged or was adopted elsewhere. Rice cultivation developed in the Ganga valley and millets in the Deccan and south. Chalcolithic villages across central and western India combined farming with copper, painted pottery, and trade in stone and shell. These villages were organized mainly through kinship and households rather than kings or bureaucracies. Storage made surplus and inequality possible, but nothing made cities inevitable — village life remained the norm for most South Asians for thousands of years, and foragers continued alongside farmers.',
      canSay: [
        'Mehrgarh shows a long, gradual transition to farming from about 7000 BCE, not a sudden revolution.',
        'Different regions domesticated or adopted different crops — wheat and barley in the northwest, rice in the east, millets in the south.',
        'Early villages were household- and kin-organized; storage enabled surplus without requiring states.',
      ],
      shouldNotClaim: [
        'That farming was simply imported complete from West Asia, or purely indigenous — evidence supports interaction and local development together.',
        'That village life was idyllic or equal; burials already hint at differences in wealth and health.',
      ],
      sixtySeconds:
        'Farming in South Asia began at villages like Mehrgarh around 7000 BCE, where wheat, barley, and herded animals supported mudbrick houses and grain storage. Other regions developed rice and millet farming on their own schedules. Households and kin groups ran these villages; surplus and craft specialization grew slowly, and cities were still thousands of years away. Rice in the Ganga and millets in the Deccan followed separate regional schedules.',
      whereThisLands:
        'These villages are the foundation the Indus cities of the next unit grew from — and the village pattern outlasted every empire that followed.',
    },
    hours: 4,
    accelerated: true,
    period: { primary: 'P1', secondary: 'P2', dateRange: 'c. 7000–3000 BCE' },
    prerequisites: [],
    claims: [
      { id: 'C01', claim: 'Mehrgarh, from c. 7000 BCE, documents a gradual transition to farming and herding.' },
      { id: 'C02', claim: 'Early Mehrgarh combined domesticated wheat and barley with cattle, sheep, and goats.' },
      { id: 'C03', claim: 'Mudbrick houses and compartmented storage structures organized household life and surplus.' },
      { id: 'C04', claim: 'Rice in the Ganga valley and millets in the Deccan and south represent regional agricultural paths.' },
      { id: 'C05', claim: 'Chalcolithic villages combined farming with copper, painted pottery, and exchange.' },
      { id: 'C06', claim: 'Early villages were organized through kinship and households, not kings or bureaucracies.' },
      { id: 'C07', claim: 'Burials with ornaments suggest emerging differences in wealth within villages.' },
      { id: 'C08', claim: 'Craft production such as bead-making and pottery specialized over time.' },
      { id: 'C09', claim: 'Farming spread through interaction and local adoption, not a single imported package.' },
    ],
    sections: {
      narrative: [
        B('Mehrgarh sits on the Kachi plain near the Bolan Pass, a corridor between the Indus lowlands and the Iranian plateau. Its earliest levels, dated to about 7000 BCE, contain mudbrick structures, burials, and the remains of domesticated barley and wheat alongside hunted game — a mixed economy in transition. Over the following millennia the settlement expanded, pottery appeared and diversified, and craft production including stone bead-making intensified, before occupation shifted to nearby sites.', ['C01', 'C02', 'C08'], [R('coningham-young-archaeology-of-south-asia', 'chapters on Mehrgarh sequence in early farming villages, c. 7000–3000 BCE')], 'Mehrgarh, c. 7000 BCE onward'),
        B('The northwest was not the whole story. In the Ganga valley, sites such as Lahuradewa and later Chirand show early rice use, with debate over how much was wild, cultivated, or fully domesticated at each date. In the Deccan and far south, Neolithic settlements such as those of the southern ash-mound tradition herded cattle and grew millets and pulses. South Asian agriculture thus had several regional beginnings on different schedules.', ['C04', 'C09'], [R('thapar-early-india', 'chapters on regional Neolithics in early farming villages, c. 7000–3000 BCE')], 'Many beginnings'),
        B('By the fourth and third millennia BCE, Chalcolithic (copper-using) villages dotted central and western India — Ahar, Kayatha, and later Malwa and Jorwe cultures among them. They farmed wheat, barley, rice, and millets depending on region, made distinctive painted pottery, worked copper, and traded for stone, shell, and semi-precious materials. Some settlements grew large with substantial houses, yet none shows palaces, writing, or kingship.', ['C05', 'C06'], [R('coningham-young-archaeology-of-south-asia', 'chapters on Chalcolithic villages in early farming villages, c. 7000–3000 BCE')], 'Chalcolithic villages'),
      ],
      society: [
        B('The household was the basic economic unit: compartmented mudbrick buildings at Mehrgarh combine living space with storage cells, and grain bins and large jars elsewhere show families storing their own surplus. Storage changed social possibilities — food could be kept, lent, feasted, or hoarded — and with it came new scope for inequality, obligation, and dispute, managed through kinship and custom rather than written law.', ['C03', 'C06'], [R('coningham-young-archaeology-of-south-asia', 'chapters on household archaeology in early farming villages, c. 7000–3000 BCE')], 'Households and storage'),
        B('Herding structured wealth and mobility. Cattle provided milk, traction, manure, and prestige; southern ash mounds, formed by burning accumulated dung, point to large-scale cattle keeping and possibly communal ritual around herds. Animals on the hoof were movable wealth, and disputes or exchanges involving cattle likely shaped relations between villages and with neighboring foragers.', ['C02', 'C04'], [R('thapar-early-india', 'chapters on pastoralism in early farming villages, c. 7000–3000 BCE')], 'Cattle as wealth'),
        B('Burials at Mehrgarh include ornaments of shell, turquoise, and lapis lazuli — materials from distant sources — placed with some individuals and not others. Whether this marks inherited rank, achieved status, or family display is debated, but it shows that differences in access to valued goods existed inside villages long before states. Skeletal evidence also hints at changing health and workload as diets narrowed toward cereals.', ['C07'], [R('coningham-young-archaeology-of-south-asia', 'chapters on Mehrgarh burials in early farming villages, c. 7000–3000 BCE')], 'Difference within the village'),
      ],
      evidence: [
        B('The evidence is archaeobotanical and zooarchaeological: charred grains whose shape shows domestication, animal bones whose size and kill patterns show herding, plus houses, storage, tools, and burials. Each line has traps — charred grain survives only when burned, and “domesticated” traits appear gradually, so early cultivation of morphologically wild plants is hard to detect. Dates depend on radiocarbon samples whose context must be secure.', ['C01', 'C09'], [R('coningham-young-archaeology-of-south-asia', 'chapters on archaeobotany methods in early farming villages, c. 7000–3000 BCE')], 'Grains, bones, houses'),
        B('Mehrgarh’s excavation history matters: large French-led excavations from the 1970s established the sequence, and later reanalysis has revised some dates and interpretations. Claims repeated in textbooks — exact foundation dates, population figures — often rest on early reports. Current scholarship treats Mehrgarh as one well-documented case among less-excavated contemporaries, not as the single origin of South Asian farming.', ['C01'], [R('thapar-early-india', 'chapters on Mehrgarh assessment in early farming villages, c. 7000–3000 BCE')], 'Provenance of the sequence'),
        B('For rice, the dossier is contested: early dates for rice at Lahuradewa and claims of independent domestication in the Ganga valley are argued from grain morphology and phytoliths, and other specialists urge caution about dating and identification. The honest position is that rice use is early in the east, while the timing and independence of full domestication remain under active debate.', ['C04'], [R('coningham-young-archaeology-of-south-asia', 'chapters on rice debate in early farming villages, c. 7000–3000 BCE')], 'The rice question'),
      ],
      interpretations: [
        B('An older interpretation derived South Asian farming from West Asia: wheat, barley, sheep, and goats have western wild ancestors, and Mehrgarh lies on a route from Iran. A counter-interpretation stresses local elements — zebu cattle, rice, millets, and the long local forager background. Most current accounts combine them: some species and ideas moved, local communities adopted and transformed them, and other domestications were indigenous.', ['C09'], { synthesis: 'Weighs Mehrgarh-centred diffusion against independent Ganga and Deccan domestication in Coningham and Young and Thapar; the plural-origins judgment combines both and appears in neither in this form.' }, 'Imported, indigenous, or both?'),
        B('Why farm at all, when foraging worked? Explanations range from climate shifts and population pressure to social competition and feasting. The gradual Mehrgarh sequence — centuries of mixed hunting and cultivation — fits no single trigger, and scholars increasingly treat adoption as a series of local decisions with costs as well as benefits, including heavier labor and narrower diets.', ['C01'], [R('wiesner-hanks-cambridge-world-history', 'chapters on agricultural transitions in early farming villages, c. 7000–3000 BCE')], 'Why adopt farming?'),
        B('Village “equality” is similarly debated. Storage, ornaments, and house-size differences suggest emerging inequality; the absence of elite residences or centralized storage suggests it remained limited and kin-mediated. Both observations can hold: inequality grew inside households and lineages before it produced chiefs or kings. Burial variation inside villages, not monumental building, is where that question must be answered.', ['C06', 'C07'], { synthesis: 'Weighs egalitarian-village readings against household-wealth variation in Coningham and Young and Thapar; the judgment that inequality must be measured house by house is original here.' }, 'How equal were villages?'),
      ],
      limits: [
        B('The P1/P2 boundary at 3000 BCE cuts through village histories that continued unchanged across it; Chalcolithic villages flourished while Indus cities rose elsewhere. Local chronology — Mehrgarh’s long sequence, the south’s later Neolithic — matters more than the comparative frame, and this unit declares a secondary P2 span for that reason.', ['C05'], [R('coningham-young-archaeology-of-south-asia', 'chapters on chronology in early farming villages, c. 7000–3000 BCE')], 'Chronology note'),
        B('We do not know what languages early farmers spoke, how villages governed themselves day to day, or how most individuals experienced the transition. Population and yield figures are rough. What is solid is the material pattern: gradual domestication, household storage, regional crop paths, and kin-organized villages as South Asia’s durable foundation.', ['C03', 'C06'], [R('thapar-early-india', 'chapters on evidence limits for early farming villages, c. 7000–3000 BCE')], 'Honest limits'),
      ],
    },
    cards: [
      { id: 'g02-card-1', front: 'Why is Mehrgarh central to early South Asian farming?', back: 'Occupied from c. 7000 BCE, it documents a gradual shift to domesticated wheat and barley and herding within a mudbrick village with storage and burials.', claimIds: ['C01', 'C02'], refs: [R('coningham-young-archaeology-of-south-asia', 'chapters on Mehrgarh in early farming villages, c. 7000–3000 BCE')] },
      { id: 'g02-card-2', front: 'What did compartmented mudbrick structures at Mehrgarh do?', back: 'They combined household living space with storage cells, letting families keep grain surplus — a basis for inequality and obligation.', claimIds: ['C03'], refs: [R('coningham-young-archaeology-of-south-asia', 'chapters on houses in early farming villages, c. 7000–3000 BCE')] },
      { id: 'g02-card-3', front: 'Name the regional crop paths beyond the northwest.', back: 'Rice in the Ganga valley (timing of full domestication debated) and millets and pulses with cattle herding in the Deccan and south.', claimIds: ['C04'], refs: [R('thapar-early-india', 'chapters on regional Neolithics in early farming villages, c. 7000–3000 BCE')] },
      { id: 'g02-card-4', front: 'What defines Chalcolithic villages such as Ahar or Jorwe?', back: 'Farming villages using copper, making painted pottery, and trading for stone and shell — without palaces, writing, or kings.', claimIds: ['C05', 'C06'], refs: [R('coningham-young-archaeology-of-south-asia', 'chapters on Chalcolithic in early farming villages, c. 7000–3000 BCE')] },
      { id: 'g02-card-5', front: 'Imported or indigenous: how is farming’s origin now explained?', back: 'Both: some species and ideas moved from the west and were transformed locally, while zebu, rice, and millets reflect local domestication and adoption.', claimIds: ['C09'], refs: [R('thapar-early-india', 'chapters on origins in early farming villages, c. 7000–3000 BCE')] },
      { id: 'g02-card-6', front: 'What do ornamented burials at Mehrgarh suggest — and not prove?', back: 'Differences in access to distant valued goods inside the village; they do not by themselves prove inherited rank or kingship.', claimIds: ['C07'], refs: [R('coningham-young-archaeology-of-south-asia', 'chapters on burials in early farming villages, c. 7000–3000 BCE')] },
      { id: 'g02-card-7', front: 'Why is early cultivation hard to detect archaeologically?', back: 'Domestication traits appear gradually, charred grain survives only when burned, and cultivated wild plants look morphologically wild.', claimIds: ['C01'], refs: [R('coningham-young-archaeology-of-south-asia', 'chapters on methods in early farming villages, c. 7000–3000 BCE')] },
      { id: 'g02-card-8', front: 'What were southern ash mounds?', back: 'Mounds of burned cattle dung from large-scale herding in the southern Neolithic, possibly with communal ritual around herds.', claimIds: ['C04'], refs: [R('thapar-early-india', 'chapters on ash mounds in early farming villages, c. 7000–3000 BCE')] },
    ],
    quiz: [
      { id: 'g02-q1', question: 'Mehrgarh’s earliest levels (c. 7000 BCE) are best described as…', options: ['a walled city with seals, writing, and drains', 'a temple town ruled by priests collecting grain', 'a village mixing hunting with early farming and herding', 'a sea port trading lapis and shell directly with Mesopotamian cities'], correct: 2, explanation: 'Early Mehrgarh was a mudbrick village in gradual transition, long before cities or writing.', claimIds: ['C01', 'C02'], refs: [R('coningham-young-archaeology-of-south-asia', 'chapters on Mehrgarh in early farming villages, c. 7000–3000 BCE')] },
      { id: 'g02-q2', question: 'Which pairing of region and crop path is correct?', options: ['Ganga valley — wheat and barley only, with no rice cultivation', 'Punjab — wet-rice terraces fed by monsoon flooding', 'Sri Lanka — barley terraces and cattle pens', 'Deccan and south — millets and cattle'], correct: 3, explanation: 'Southern Neolithic communities herded cattle and grew millets; rice belongs to the eastern path.', claimIds: ['C04'], refs: [R('thapar-early-india', 'chapters on regions in early farming villages, c. 7000–3000 BCE')] },
      { id: 'g02-q3', question: 'Household grain storage mattered socially because it…', options: ['made surplus, lending, and inequality possible', 'required a royal tax system', 'ended exchange between villages', 'proved the existence of writing for recording debts and grain loans'], correct: 0, explanation: 'Stored surplus could be kept, lent, or feasted, creating obligation and difference within kin-organized villages.', claimIds: ['C03', 'C06'], refs: [R('coningham-young-archaeology-of-south-asia', 'chapters on storage in early farming villages, c. 7000–3000 BCE')] },
      { id: 'g02-q4', question: 'The current mainstream account of farming’s origins in South Asia is…', options: ['wholly imported as a complete package', 'interaction: some species moved, others were local', 'wholly independent, with every crop and animal domesticated locally', 'introduced only when Indus cities spread farming'], correct: 1, explanation: 'Western species, local domesticates such as zebu and millets, and local adoption together fit the evidence.', claimIds: ['C09'], refs: [R('thapar-early-india', 'chapters on origins in early farming villages, c. 7000–3000 BCE')] },
      { id: 'g02-q5', question: 'Chalcolithic villages are distinguished from later cities by…', options: ['universal iron tools, coinage, and standing armies', 'stone temple towers served as village granaries', 'copper use without palaces, writing, or kings', 'an absence of farming, with copper obtained only by hunting groups'], correct: 2, explanation: 'They farmed, worked copper, and traded, but remained kin-organized villages.', claimIds: ['C05', 'C06'], refs: [R('coningham-young-archaeology-of-south-asia', 'chapters on Chalcolithic in early farming villages, c. 7000–3000 BCE')] },
      { id: 'g02-q6', question: 'Claims for very early domesticated rice in the Ganga valley are…', options: ['settled beyond dispute by securely dated, fully domesticated grains', 'rejected by all specialists because no early rice remains have been found', 'based mainly on written records describing rice taxes', 'actively debated over dating and grain identification'], correct: 3, explanation: 'Early rice use is clear; timing and independence of full domestication remain contested.', claimIds: ['C04'], refs: [R('coningham-young-archaeology-of-south-asia', 'chapters on rice in early farming villages, c. 7000–3000 BCE')] },
    ],
    prompts: [
      {
        id: 'g02-p1',
        title: 'Archaeological-evidence exercise: transition or revolution at Mehrgarh?',
        promptKind: 'archaeological-evidence',
        scenario:
          'A textbook calls Mehrgarh “the Neolithic Revolution arriving in South Asia.” Using the site sequence — mixed hunting and cultivation, gradual pottery and craft development, changing burials — argue for or against the word “revolution,” and say what a better label would capture.',
        clarifying: ['Over what timescale does the sequence unfold?', 'Which changes are abrupt, and which are gradual?'],
        outline: ['Summarize the Mehrgarh sequence in order', 'Define what “revolution” would predict', 'Test predictions against the evidence', 'Consider regional paths beyond Mehrgarh', 'Propose a more accurate characterization'],
        claimIds: ['C01', 'C02', 'C08', 'C09'],
        refs: [R('coningham-young-archaeology-of-south-asia', 'chapters on Mehrgarh sequence in early farming villages, c. 7000–3000 BCE')],
        rubricSourceIds: ['coningham-young-archaeology-of-south-asia', 'thapar-early-india'],
        criteria: {
          steelman: 'States the strongest case for “revolution” before answering it — full credit states the Neolithic-revolution reading of Mehrgarh in terms its proponents would recognise, with its best evidence named',
          concession: 'Concedes real discontinuities in diet, settlement, and storage, specifically revised Mehrgarh dates and thinner excavation of contemporary smaller sites, and lets that concession narrow the conclusion rather than decorating it',
          answer: 'Tests the label against the dated sequence of changes, carried by house permanence, stored grain, domesticated species, and the slow mixing of hunting with cultivation rather than by general claims about the period',
          sources: 'Grounds the argument in site evidence and regional comparisons, tying each load-bearing claim to house permanence, stored grain, domesticated species, and the slow mixing of hunting with cultivation and stating who produced each source and why',
          limits: 'Notes dating revision and uneven excavation coverage — revised Mehrgarh dates and thinner excavation of contemporary smaller sites — rather than offering generic caution about incomplete evidence',
          noOverclaim: 'Avoids treating Mehrgarh as the single origin of all farming; figures stay as ranges with period and category stated, and inference is marked where revised Mehrgarh dates and thinner excavation of contemporary smaller sites is concerned',
          tone: 'Argues about a label without dismissing the textbook outright, treating early farming households as historical actors with reasons, without caricature, euphemism, or present-day slogans',
          nextStep: 'Suggests evidence from less-excavated sites that would test the claim — excavation and dating of smaller early farming sites beyond Mehrgarh — with the result that would change the answer stated in advance',
        },
        modelAnswer: {
          steelman: '“Revolution” captures real breaks: permanent houses, stored grain, domesticated species, and eventually craft specialization transformed life beyond anything foraging required. The revolution label also captures why later urban life became possible at all, which a purely gradualist account can understate.',
          answer: 'But the sequence stretches over millennia: early levels mix hunting with cultivation, pottery and bead-making develop slowly, and burials change gradually. A revolution predicts rapid, packaged change; Mehrgarh shows piecemeal adoption, and rice and millet regions followed separate schedules. Regional schedules are the check: Ganga rice and Deccan millets followed different timetables, so a single revolutionary moment cannot describe South Asian farming as a whole.',
          limits: 'Dates have been revised since early excavation reports, and contemporaries of Mehrgarh are less excavated, so the pace elsewhere is uncertain. The concrete limit is revised Mehrgarh dates and thinner excavation of contemporary smaller sites, so claims depending on it stay provisional and ranged.',
          tone: '“Long transition with revolutionary consequences” fits better than either sudden revolution or static tradition. Excavating smaller early sites would test whether Mehrgarh’s pace was typical. Calling it a long transition keeps both the slowness and the eventual transformation in view.',
        },
      },
      {
        id: 'g02-p2',
        title: 'Cross-region comparison: early farming in South and East Asia',
        promptKind: 'cross-region',
        scenario:
          'Compare early agriculture in South Asia (Mehrgarh wheat and barley, Ganga rice, Deccan millets) with East Asia (Yellow River millet, Yangtze rice). What do the two cases share about domestication as a process, and where do they differ in crops, animals, and village organization?',
        clarifying: ['Which similarities reflect general processes, and which are coincidence?', 'How does the animal package differ between regions?'],
        outline: ['Sketch each region’s crop and animal paths', 'Compare timescales and gradualness', 'Compare household and village organization', 'Identify genuine differences', 'Draw a general lesson about domestication'],
        claimIds: ['C02', 'C04', 'C06', 'C09'],
        refs: [R('wiesner-hanks-cambridge-world-history', 'chapters on early agriculture compared')],
        rubricSourceIds: ['coningham-young-archaeology-of-south-asia', 'wiesner-hanks-cambridge-world-history'],
        criteria: {
          steelman: 'Presents the strongest “single package” reading before comparing — full credit states the single-logic diffusion account of farming origins in terms its proponents would recognise, with its best evidence named',
          concession: 'Concedes parallels that may reflect shared constraints, not contact, specifically debated rice-domestication timing in both regions and uneven early-site excavation, and lets that concession narrow the conclusion rather than decorating it',
          answer: 'Compares crops, animals, timescale, and village organization in both regions, carried by wheat, barley, zebu, rice, and millets against millet, rice, pigs, and chickens rather than by general claims about the period',
          sources: 'Uses regional scholarship for each side of the comparison, tying each load-bearing claim to wheat, barley, zebu, rice, and millets against millet, rice, pigs, and chickens and stating who produced each source and why',
          limits: 'Flags dating debates, especially for rice domestication — debated rice-domestication timing in both regions and uneven early-site excavation — rather than offering generic caution about incomplete evidence',
          noOverclaim: 'Avoids claiming diffusion where independent development fits; figures stay as ranges with period and category stated, and inference is marked where debated rice-domestication timing in both regions and uneven early-site excavation is concerned',
          tone: 'Compares symmetrically without ranking regions, treating farming households in both regions as historical actors with reasons, without caricature, euphemism, or present-day slogans',
          nextStep: 'Names a question the comparison opens for later units — securely dated early rice and millet assemblages in the Ganga, Deccan, and Yangtze — with the result that would change the answer stated in advance',
        },
        modelAnswer: {
          steelman: 'One might argue farming everywhere followed one logic — cereals, storage, villages — making regional detail secondary. The parallels in household storage and gradual domestication give that view some force.',
          answer: 'Both regions domesticated cereals gradually over millennia and organized villages through households. They differ in packages: South Asia combined western wheat and barley and sheep and goats with local zebu, rice, and millets, while East Asia centered on millet and rice with pigs and chickens, and no western livestock input. Animal packages sharpen the contrast: sheep, goats, and zebu in the west and south versus pigs and chickens in East Asia shaped manure, traction, and household labor differently.',
          limits: 'Rice domestication timing is debated in both regions, and early sites are unevenly excavated, so “first” claims are fragile. Animal packages also carry labour implications — traction, manure, and fodder — that crop lists alone do not capture.',
          tone: 'The shared lesson is process, not package: domestication was slow, local, and reversible in both cases. That sets up comparing how each region later built cities on village foundations. Comparison here explains difference without ranking one region’s farmers as more advanced.',
        },
      },
    ],
    map: {
      title: 'Early farming villages and regional crop paths',
      dateLabel: 'c. 7000–3000 BCE (schematic)',
      caveat:
        'Points mark documented early sites; farming also developed in places not yet excavated. Crop labels show dominant paths, not exclusive zones.',
      places: [
        { name: 'Mehrgarh', note: 'Earliest well-documented farming village, Kachi plain', certainty: 'attested' },
        { name: 'Lahuradewa', note: 'Early rice use in the Ganga valley; domestication timing debated', certainty: 'contested' },
        { name: 'Chirand', note: 'Ganga-valley Neolithic settlement', certainty: 'attested' },
        { name: 'Southern ash-mound sites', note: 'Cattle-herding Neolithic of the Deccan and south', certainty: 'approximate' },
        { name: 'Ahar', note: 'Chalcolithic village of western India', certainty: 'attested' },
        { name: 'Jorwe-culture villages', note: 'Chalcolithic farming settlements of the Deccan', certainty: 'approximate' },
      ],
      routes: [{ from: 'Bolan Pass', to: 'Mehrgarh', note: 'Corridor linking Indus lowlands and Iranian plateau' }],
      refs: [R('coningham-young-archaeology-of-south-asia', 'chapters on early farming distribution')],
    },
    timeline: [
      { dateLabel: 'c. 7000 BCE', label: 'Mehrgarh founded', note: 'Mudbrick village, early wheat and barley and herding' },
      { dateLabel: 'c. 6000–5000 BCE', label: 'Pottery and crafts develop', note: 'Bead-making, diversified pottery at Mehrgarh' },
      { dateLabel: 'c. 5000–3000 BCE', label: 'Regional Neolithics', note: 'Rice in the east, millets and cattle in the south' },
      { dateLabel: 'c. 4000–3000 BCE', label: 'Chalcolithic villages spread', note: 'Copper, painted pottery, exchange networks' },
      { dateLabel: 'c. 2600 BCE', label: 'Indus cities emerge', note: 'Next unit: urban societies on village foundations' },
    ],
    reading: [
      ['coningham-young-archaeology-of-south-asia', 'Mehrgarh and regional Neolithic sequences in detail'],
      ['thapar-early-india', 'Origins debate and village foundations, within-region synthesis'],
      ['wiesner-hanks-cambridge-world-history', 'Early agriculture in global comparative frame'],
      ['openstax-world-history-volume-1', 'Open textbook orientation (cite and link only)'],
    ],
  }),
  makeUnit({
    id: 'g03',
    sectionId: 'south-asia',
    title: 'Indus urban societies',
    question:
      'How were Indus cities planned, provisioned, and governed — and why do standardized weights, seals, and drains coexist with no clear evidence of kings?',
    summary:
      'Mohenjo-daro, Harappa, Dholavira, and hundreds of settlements, c. 2600–1900 BCE: grid planning, water management, craft production, long-distance trade, an undeciphered script, and competing models of political authority.',
    entry: {
      invitation:
        'Five thousand years ago, cities on the Indus and its neighboring rivers had brick-lined drains, standardized weights, and streets laid out on grids — yet no palace or royal tomb has ever been found.',
      whyItMatters:
        'The Indus civilization was one of the world’s earliest urban societies and among the largest of its age. Its combination of high organization and invisible rulers challenges the assumption that cities require kings, and its undeciphered script is a standing lesson in evidence limits.',
      shortAnswer:
        'Between about 2600 and 1900 BCE, urban societies flourished across the Indus basin and beyond, from Mohenjo-daro and Harappa to Dholavira in Gujarat and Shortugai in Afghanistan. Cities shared striking conventions: baked-brick construction, covered drains, wells, standardized weights in a consistent ratio system, steatite seals with animal motifs and short inscriptions, and distinctive pottery. Craft production — bead-making, metalwork, shell-working — was organized in workshops, and goods moved long distances: lapis from Afghanistan, shell from the coast, and Indus seals and beads reached Mesopotamia. Yet excavators have found no unambiguous palace, royal burial, temple, or monumental royal art, and the script remains undeciphered despite many attempts. Scholars therefore debate whether authority was held by councils, merchant or priestly groups, multiple competing polities, or rulers who simply did not advertise themselves in stone. After about 1900 BCE the cities declined — through river shifts, climate change, and changing trade, in proportions still argued — and population dispersed into smaller settlements.',
      canSay: [
        'Indus cities shared standardized weights, seals, brick sizes, and drainage across a huge area.',
        'No clear palace, royal tomb, or king list has been found, and the script is undeciphered.',
        'Trade reached Mesopotamia and Central Asia; decline after c. 1900 BCE was gradual and regionally varied.',
      ],
      shouldNotClaim: [
        'That the Indus people were certainly peaceful, egalitarian, or without rulers — absence of palaces is not proof of absence of power.',
        'Any reading of the script, or direct continuity claims to later religions, as established fact.',
      ],
      sixtySeconds:
        'The Indus cities of 2600–1900 BCE were planned, drained, and standardized to a remarkable degree, with seals, weights, and crafts moving across a vast network. But no king, palace, or readable text has emerged, so how they were governed is genuinely debated. Their decline was a slow dispersal, not a single invasion or catastrophe.',
      whereThisLands:
        'What followed the cities — smaller settlements, pastoralism, and eventually new texts — is the next unit, where the evidence changes character completely.',
    },
    hours: 5,
    accelerated: true,
    period: { primary: 'P2', dateRange: 'c. 2600–1900 BCE' },
    prerequisites: ['g02'],
    claims: [
      { id: 'C01', claim: 'Indus cities shared conventions: baked brick, covered drains, wells, standardized weights and seals.' },
      { id: 'C02', claim: 'Mohenjo-daro, Harappa, and Dholavira show planning with streets, platforms, and water management.' },
      { id: 'C03', claim: 'Craft workshops produced beads, metal, and shell goods within regional production networks.' },
      { id: 'C04', claim: 'Long-distance trade moved lapis, shell, and Indus goods as far as Mesopotamia.' },
      { id: 'C05', claim: 'No unambiguous palace, royal burial, or monumental royal art has been found.' },
      { id: 'C06', claim: 'The Indus script remains undeciphered; inscriptions are short and mostly on seals.' },
      { id: 'C07', claim: 'Models of authority range from councils and corporate groups to multiple polities or discreet rulers.' },
      { id: 'C08', claim: 'Urban decline after c. 1900 BCE was gradual, involving river and climate change and trade shifts.' },
      { id: 'C09', claim: 'Most people lived in smaller settlements, not the great cities.' },
    ],
    sections: {
      narrative: [
        B('From about 2600 BCE, settlements across the Indus, Saraswati and Ghaggar-Hakra, and Gujarat regions took urban form. Mohenjo-daro and Harappa each covered over 100 hectares with raised citadel areas, gridded lower towns, baked-brick houses, wells, and covered street drains. Dholavira, in arid Kutch, managed water with reservoirs and channels and used stone construction. Hundreds of smaller towns and villages filled the network; the civilization’s footprint exceeded contemporary Egypt or Mesopotamia in area.', ['C01', 'C02', 'C09'], [R('coningham-young-archaeology-of-south-asia', 'chapters on Indus cities in Indus cities, c. 2600–1900 BCE')], 'A network of cities'),
        B('Standardization is the signature: weights follow a consistent ratio series, bricks share proportions, seals carry animal motifs with short sign sequences, and pottery forms repeat across sites. Craft production was specialized — carnelian bead workshops at Chanhu-daro and Lothal, shell-working at coastal sites, copper and bronze working with ores from Rajasthan and beyond. Lothal’s dock-like basin, whatever its exact function, sat within maritime exchange along the Gujarat coast.', ['C01', 'C03'], [R('thapar-early-india', 'chapters on Indus economy in Indus cities, c. 2600–1900 BCE')], 'Standards and workshops'),
        B('Indus goods traveled far. Seals, beads, and weights appear in Mesopotamian cities, where texts mention trade with a land called Meluhha, generally identified with the Indus region. Lapis lazuli came from Afghanistan, where Shortugai was an Indus outpost near the mines; tin, copper, shell, and timber moved through internal networks. This was exchange between organized societies, conducted without any surviving Indus account of it.', ['C04'], [R('coningham-young-archaeology-of-south-asia', 'chapters on external trade in Indus cities, c. 2600–1900 BCE')], 'Trade to Mesopotamia'),
      ],
      society: [
        B('Daily life is visible in houses with courtyards, bathrooms draining to street sewers, wells shared or private, and the Great Bath at Mohenjo-daro — a watertight tank whose purpose, ritual or civic, is inferred, not known. Diets combined wheat, barley, rice in the east, millets, pulses, dairy, and meat. Burials at Harappa and elsewhere are mostly simple inhumations with pottery and ornaments; nothing resembles royal tombs.', ['C02', 'C05'], [R('thapar-early-india', 'chapters on urban life in Indus cities, c. 2600–1900 BCE')], 'Houses, baths, burials'),
        B('Who ruled? The material record shows coordination — drains maintained, weights standardized, bricks uniform — without royal display. Interpretations include rule by councils or corporate bodies, competing city-states sharing conventions, priestly or merchant elites, and kings who legitimated power without monuments. Each model explains some evidence and strains on other evidence; the debate itself is the finding to carry forward.', ['C05', 'C07'], [R('coningham-young-archaeology-of-south-asia', 'chapters on political organization in Indus cities, c. 2600–1900 BCE')], 'Authority without kings?'),
        B('Most Indus people were farmers, herders, fishers, and craft workers in small settlements, not city dwellers. Rural sites show continuity with earlier village life — crops, cattle, household production — now linked to urban demand for grain, cotton, and raw materials. Cotton textiles, among the world’s earliest, remind us that perishable production, invisible in most excavation, may have been economically central.', ['C09', 'C03'], [R('thapar-early-india', 'chapters on rural Indus in Indus cities, c. 2600–1900 BCE')], 'The rural majority'),
      ],
      evidence: [
        B('The dossier is material: architecture, seals, weights, pottery, craft debris, animal and plant remains, and human skeletons. Early excavation under colonial administration dug fast and recorded selectively, mixing levels at Mohenjo-daro; modern work is slower, smaller-scale, and reanalyzes old collections. What earlier reports called granaries, priest-kings, or massacres have often not survived re-examination.', ['C05'], [R('coningham-young-archaeology-of-south-asia', 'chapters on excavation history in Indus cities, c. 2600–1900 BCE')], 'An archive with a history'),
        B('The script is the famous limit: several hundred signs, inscriptions averaging about five signs, mostly on seals, with no bilingual text and no long documents. Decipherment claims appear regularly and none has won scholarly consensus. Without texts, we lack names, laws, myths, and self-descriptions — an entire category of evidence that Egypt and Mesopotamia supply and the Indus withholds.', ['C06'], [R('thapar-early-india', 'chapters on the script problem')], 'Writing we cannot read'),
        B('Environmental evidence has grown: river-channel mapping, sediment and isotope studies, and climate records suggest the Ghaggar-Hakra system weakened and monsoon patterns shifted in the late third millennium BCE. Such data constrain explanations of decline but do not choose among social responses — communities adapted, moved, or reorganized in ways that material culture only partly tracks.', ['C08'], [R('coningham-young-archaeology-of-south-asia', 'chapters on environment and decline')], 'Rivers and climate'),
      ],
      interpretations: [
        B('Older accounts, following early excavators, imagined priest-kings and a uniform empire, and blamed decline on invasion by “Aryans” — a reading of skeletal and textual evidence now broadly rejected. Current interpretations stress multiple polities or corporate governance and gradual, regionally varied de-urbanization. The shift shows how interpretations track the questions and assumptions of their era, not only new finds.', ['C07', 'C08'], { synthesis: 'Weighs heterarchy readings of Indus cities against municipal-authority readings in Coningham and Young and Thapar; the verdict that coordination is proven but its form is not is an original combination.' }, 'From priest-kings to polities'),
        B('A second debate concerns equality. Uniform houses and absent palaces suggest limited display of hierarchy; house-size variation, citadel platforms, and controlled access to some spaces suggest differences in power and wealth. Scholars such as those surveyed by Coningham and Young increasingly describe a society with hierarchy expressed through ritual, craft, and corporate identity rather than royal monument.', ['C05', 'C07'], [R('coningham-young-archaeology-of-south-asia', 'chapters on hierarchy debate in Indus cities, c. 2600–1900 BCE')], 'How hierarchical?'),
        B('Continuity with later South Asia is a third contested area. Motifs on seals — a seated figure, animals, trees — are sometimes claimed as early forms of later Hindu iconography, and Indus weights, crops, and craft traditions plausibly fed later practice. Critics reply that resemblance is not descent and that political uses of continuity claims require extra care. Both material continuity and ideological overclaim can be real at once.', ['C06'], { synthesis: 'Weighs Indus-to-later-India continuity claims against rupture in script, cities, and weights; the combined position combines Thapar with Coningham and Young.' }, 'Continuity and its limits'),
      ],
      limits: [
        B('Local chronology divides the Indus sequence into early, mature, and late phases with regional variation; the mature urban phase (c. 2600–1900 BCE) sits inside P2, but its roots and aftermath cross the frame. “Collapse” misleads: settlement shifted eastward and into smaller communities, and many practices continued — transformation is the better word.', ['C08'], [R('coningham-young-archaeology-of-south-asia', 'chapters on phasing in Indus cities, c. 2600–1900 BCE')], 'Chronology note'),
        B('We cannot name a single Indus ruler, city, god, or word with confidence. Population figures, political boundaries, and the script’s language are unknown. The strong claims concern planning, standardization, production, and exchange; the weak claims concern belief and government, and this unit keeps them labeled as such in prose.', ['C05', 'C06'], [R('thapar-early-india', 'chapters on evidence limits for Indus cities, c. 2600–1900 BCE')], 'Honest limits'),
      ],
    },
    cards: [
      { id: 'g03-card-1', front: 'What standardized conventions link Indus cities?', back: 'Baked-brick proportions, covered drains, wells, ratio-series weights, steatite seals, and repeated pottery forms across a vast area.', claimIds: ['C01'], refs: [R('coningham-young-archaeology-of-south-asia', 'chapters on standards in Indus cities, c. 2600–1900 BCE')] },
      { id: 'g03-card-2', front: 'How does Dholavira differ from Mohenjo-daro?', back: 'Dholavira in arid Kutch used stone construction and elaborate reservoirs and channels for water; Mohenjo-daro used baked brick, wells, and street drains.', claimIds: ['C02'], refs: [R('coningham-young-archaeology-of-south-asia', 'chapters on Dholavira in Indus cities, c. 2600–1900 BCE')] },
      { id: 'g03-card-3', front: 'What evidence shows trade with Mesopotamia?', back: 'Indus seals, beads, and weights in Mesopotamian cities, and Mesopotamian texts naming trade with Meluhha, generally identified as the Indus region.', claimIds: ['C04'], refs: [R('coningham-young-archaeology-of-south-asia', 'chapters on trade in Indus cities, c. 2600–1900 BCE')] },
      { id: 'g03-card-4', front: 'Why is Indus government debated?', back: 'Coordination is evident — drains, weights, bricks — but no palace, royal tomb, or king list has been found, so councils, corporate groups, multiple polities, or discreet rulers are all proposed.', claimIds: ['C05', 'C07'], refs: [R('thapar-early-india', 'chapters on government in Indus cities, c. 2600–1900 BCE')] },
      { id: 'g03-card-5', front: 'Why has the Indus script not been deciphered?', back: 'Inscriptions are very short (about five signs), mostly on seals, with no bilingual text or long documents to anchor a reading.', claimIds: ['C06'], refs: [R('thapar-early-india', 'chapters on script in Indus cities, c. 2600–1900 BCE')] },
      { id: 'g03-card-6', front: 'What replaced the old “Aryan invasion” explanation of decline?', back: 'Gradual, regionally varied de-urbanization linked to river shifts, climate change, and changing trade, with settlement dispersing eastward.', claimIds: ['C08'], refs: [R('thapar-early-india', 'chapters on decline in Indus cities, c. 2600–1900 BCE')] },
      { id: 'g03-card-7', front: 'Where did most Indus people live?', back: 'In smaller towns and villages as farmers, herders, fishers, and craft workers supplying urban demand — not in the great cities.', claimIds: ['C09'], refs: [R('thapar-early-india', 'chapters on rural in Indus cities, c. 2600–1900 BCE')] },
      { id: 'g03-card-8', front: 'Name two specialized Indus crafts and their centers.', back: 'Carnelian bead-making at Chanhu-daro and Lothal; shell-working at coastal sites; also copper and bronze and early cotton textiles.', claimIds: ['C03'], refs: [R('coningham-young-archaeology-of-south-asia', 'chapters on crafts in Indus cities, c. 2600–1900 BCE')] },
    ],
    quiz: [
      { id: 'g03-q1', question: 'Which feature is shared across Indus cities?', options: ['Standardized weights and covered drains alongside baked brick', 'Pyramid tombs for kings surrounded by satellite burials', 'Cuneiform tax tablets recording grain deliveries to palace stores', 'Stone temples with colossal royal statues at every city gate'], correct: 0, explanation: 'Weights, drains, brick proportions, and seals are the shared conventions; royal monuments and readable tablets are absent.', claimIds: ['C01', 'C05'], refs: [R('coningham-young-archaeology-of-south-asia', 'chapters on standards in Indus cities, c. 2600–1900 BCE')] },
      { id: 'g03-q2', question: 'Meluhha in Mesopotamian texts is generally identified as…', options: ['the Deccan plateau, reached by caravans', 'the Indus region whose seals and beads reached Mesopotamian cities', 'Sri Lanka, whose gems and shell reached Mesopotamian ports', 'Egypt, linked to Mesopotamia'], correct: 1, explanation: 'Indus goods in Mesopotamia support identifying Meluhha with the Indus trading world.', claimIds: ['C04'], refs: [R('coningham-young-archaeology-of-south-asia', 'chapters on Meluhha in Indus cities, c. 2600–1900 BCE')] },
      { id: 'g03-q3', question: 'The absence of palaces most safely supports which conclusion?', options: ['There was certainly no hierarchy or coercion', 'Priests certainly ruled every city', 'Authority was not displayed through royal monuments', 'Cities governed themselves'], correct: 2, explanation: 'Coordination without royal display is the finding; specific constitutions or priest-rule go beyond evidence.', claimIds: ['C05', 'C07'], refs: [R('thapar-early-india', 'chapters on authority in Indus cities, c. 2600–1900 BCE')] },
      { id: 'g03-q4', question: 'Indus inscriptions are hard to decipher mainly because they are…', options: ['written on perishable palm leaves that have entirely decayed away', 'carved only inside caves that archaeologists have not yet entered', 'in a known language, but deliberately coded to hide tax records', 'very short, with no bilingual text'], correct: 3, explanation: 'Averaging about five signs on seals, they give too little structure and no bilingual anchor.', claimIds: ['C06'], refs: [R('thapar-early-india', 'chapters on script in Indus cities, c. 2600–1900 BCE')] },
      { id: 'g03-q5', question: 'Current explanations of post-1900 BCE change emphasize…', options: ['gradual dispersal amid river, climate, and trade shifts', 'a single invasion destroying all the great cities within one generation', 'conquest by Mauryan armies marching down the Indus from Pataliputra', 'a volcanic eruption that buried the Indus floodplain'], correct: 0, explanation: 'De-urbanization was gradual and regional; invasion and Mauryan conquest belong to rejected or later accounts.', claimIds: ['C08'], refs: [R('thapar-early-india', 'chapters on decline in Indus cities, c. 2600–1900 BCE')] },
      { id: 'g03-q6', question: 'Dholavira is notable for…', options: ['the largest royal tomb, filled with gold and seals', 'reservoirs and water management in an arid setting', 'the only deciphered archive of tax records on clay tablets', 'iron-smelting furnaces supplying tools to the whole Indus region'], correct: 1, explanation: 'Its reservoirs and channels show urban water engineering adapted to Kutch’s aridity.', claimIds: ['C02'], refs: [R('coningham-young-archaeology-of-south-asia', 'chapters on Dholavira in Indus cities, c. 2600–1900 BCE')] },
    ],
    prompts: [
      {
        id: 'g03-p1',
        title: 'Conflicting interpretations: who governed the Indus cities?',
        promptKind: 'conflicting-interpretations',
        scenario:
          'Compare three models of Indus political authority — corporate and council governance, multiple competing polities sharing conventions, and discreet kingship without monuments. For each, state what evidence it explains best, what it strains to explain, and what discovery would strengthen or weaken it.',
        clarifying: ['Does standardization require a single state?', 'What would royal power look like if not monumental?'],
        outline: ['State each model fairly', 'Match evidence to models', 'Identify strains and gaps', 'Specify discriminating discoveries', 'Reach a weighted judgment'],
        claimIds: ['C01', 'C05', 'C07'],
        refs: [R('coningham-young-archaeology-of-south-asia', 'chapters on political models in Indus cities, c. 2600–1900 BCE')],
        rubricSourceIds: ['coningham-young-archaeology-of-south-asia', 'thapar-early-india'],
        criteria: {
          steelman: 'Presents each governance model at full strength — full credit states corporate, multiple-polity, and discreet-kingship models of Indus governance in terms its proponents would recognise, with its best evidence named',
          concession: 'Concedes that coordination implies some authority, whatever its form, specifically unreadable script and selectively recorded early excavation at Mohenjo-daro, and lets that concession narrow the conclusion rather than decorating it',
          answer: 'Matches standardization, planning, and absent palaces to each model, carried by standardised weights, drains, seals, city plans, and regional variation between sites rather than by general claims about the period',
          sources: 'Uses archaeological evidence rather than analogy alone, tying each load-bearing claim to standardised weights, drains, seals, city plans, and regional variation between sites and stating who produced each source and why',
          limits: 'States what the undeciphered script prevents us from knowing — unreadable script and selectively recorded early excavation at Mohenjo-daro — rather than offering generic caution about incomplete evidence',
          noOverclaim: 'Avoids declaring equality or kingship proven; figures stay as ranges with period and category stated, and inference is marked where unreadable script and selectively recorded early excavation at Mohenjo-daro is concerned',
          tone: 'Adjudicates models without caricature, treating Indus city residents and officials as historical actors with reasons, without caricature, euphemism, or present-day slogans',
          nextStep: 'Names discoveries — archives, royal burials, administrative buildings — that would decide — decipherment, an administrative archive, or re-excavation with modern recording — with the result that would change the answer stated in advance',
        },
        modelAnswer: {
          steelman: 'Corporate governance explains absent palaces and shared standards as council-maintained conventions; multiple polities explain regional variation; discreet kingship explains coordination scale, noting rulers need not build monuments.',
          answer: 'Standardization across a huge area strains purely independent polities unless conventions were actively maintained by shared institutions. Absent royal display strains kingship models drawn from Egypt or Mesopotamia, but not kingship as such. Corporate models must explain who enforced weights and drains. Regional variation in seals, weights, and city plans is the evidence each model must explain, not standardization alone.',
          limits: 'Without readable texts, titles, laws, and self-descriptions are missing; early excavation records also limit what can be rechecked at Mohenjo-daro. Weights and seals also imply enforcement somewhere — inspection, fines, or exclusion — even if the enforcer stays invisible.',
          tone: 'The weighted judgment: organized authority existed, its form is unresolved, and that uncertainty is a result, not a failure. A decipherment or an administrative archive would transform the debate. Uncertainty about who ruled does not make the cities leaderless or primitive.',
        },
      },
      {
        id: 'g03-p2',
        title: 'Archaeological-evidence exercise: the Great Bath',
        promptKind: 'archaeological-evidence',
        scenario:
          'Mohenjo-daro’s Great Bath is a watertight brick tank with steps, surrounded by rooms, near the citadel platform. A museum label calls it a “ritual bathing tank of the priest-kings.” Evaluate that label: separate observation from inference, and write a replacement label that is accurate and still interesting.',
        clarifying: ['Which words in the label are observations, and which are inferences?', 'What alternative functions fit the structure?'],
        outline: ['Describe the structure as observed', 'Unpack each inference in the label', 'Test alternatives against context', 'Draft a replacement label', 'Justify wording choices'],
        claimIds: ['C02', 'C05', 'C06'],
        refs: [R('thapar-early-india', 'chapters on Great Bath in Indus cities, c. 2600–1900 BCE')],
        rubricSourceIds: ['thapar-early-india', 'coningham-young-archaeology-of-south-asia'],
        criteria: {
          steelman: 'States why the ritual reading attracted scholars — full credit states the ritual-bathing and priest-king reading of the Great Bath in terms its proponents would recognise, with its best evidence named',
          concession: 'Concedes the structure’s special, non-domestic character, specifically mixed early excavation levels and the absence of any explanatory text, and lets that concession narrow the conclusion rather than decorating it',
          answer: 'Separates observation from inference and tests alternatives, carried by waterproofing, steps, surrounding rooms, and citadel location at Mohenjo-daro rather than by general claims about the period',
          sources: 'Grounds the evaluation in excavation evidence and context, tying each load-bearing claim to waterproofing, steps, surrounding rooms, and citadel location at Mohenjo-daro and stating who produced each source and why',
          limits: 'Notes early excavation recording limits at Mohenjo-daro — mixed early excavation levels and the absence of any explanatory text — rather than offering generic caution about incomplete evidence',
          noOverclaim: 'Avoids asserting priest-kings or later religious continuity; figures stay as ranges with period and category stated, and inference is marked where mixed early excavation levels and the absence of any explanatory text is concerned',
          tone: 'Writes a public label that is honest without being dull, treating the tank’s builders and users as historical actors with reasons, without caricature, euphemism, or present-day slogans',
          nextStep: 'Suggests analyses — residues, water sourcing — that could narrow function — residue analysis and water-source study of the tank — with the result that would change the answer stated in advance',
        },
        modelAnswer: {
          steelman: 'The tank’s careful waterproofing, steps, and citadel location suggest a special communal purpose, and ritual bathing is prominent in later South Asian religions — hence the label’s appeal.',
          answer: 'Observation: a watertight tank with steps and surrounding rooms. Inference: “ritual,” and doubly so “priest-kings,” for whom no direct evidence exists. Civic, communal, or elite bathing fit the structure as well. Replacement: “The Great Bath, c. 2500 BCE — a watertight communal tank; its exact purpose is unknown.” Residue analysis and water sourcing could distinguish communal bathing, elite use, and ritual practice better than analogy to later religion.',
          limits: 'Early excavation mixed levels and recorded selectively, so context is partly lost; no text explains the building. Analogy to later ritual bathing is the weakest link, because it borrows meaning across two millennia without a connecting record.',
          tone: 'Honesty need not be dull: an unexplained monumental bath in a city without palaces is fascinating precisely because it resists easy labels. Residue and water-source analysis could narrow its use. A label can admit ignorance and still invite visitors to look closely.',
        },
      },
    ],
    map: {
      title: 'Indus urban network and exchange',
      dateLabel: 'c. 2600–1900 BCE (schematic)',
      caveat:
        'Points mark major sites within a much larger settlement network; no political boundaries are known, and river courses have shifted since.',
      places: [
        { name: 'Mohenjo-daro', note: 'Great city on the Indus with Great Bath and drains', certainty: 'attested' },
        { name: 'Harappa', note: 'Great city on the Ravi with workshops and burials', certainty: 'attested' },
        { name: 'Dholavira', note: 'Stone-built city with reservoirs in Kutch', certainty: 'attested' },
        { name: 'Lothal', note: 'Gujarat craft and maritime exchange center', certainty: 'attested' },
        { name: 'Shortugai', note: 'Indus outpost near Afghan lapis mines', certainty: 'attested' },
        { name: 'Ghaggar-Hakra settlements', note: 'Dense settlement along a now-weakened river system', certainty: 'approximate' },
      ],
      routes: [
        { from: 'Indus cities', to: 'Mesopotamia', note: 'Seals, beads, and weights traveled by sea and land' },
        { from: 'Shortugai', to: 'Indus cities', note: 'Lapis lazuli and other materials moved south' },
      ],
      refs: [R('coningham-young-archaeology-of-south-asia', 'chapters on Indus distribution in Indus cities, c. 2600–1900 BCE')],
    },
    timeline: [
      { dateLabel: 'c. 3300–2600 BCE', label: 'Early Indus phase', note: 'Regional cultures, growing towns and trade' },
      { dateLabel: 'c. 2600 BCE', label: 'Mature urban phase begins', note: 'Planned cities, standardized weights and seals' },
      { dateLabel: 'c. 2400–2200 BCE', label: 'Trade with Mesopotamia', note: 'Indus goods in Mesopotamian cities; Meluhha texts' },
      { dateLabel: 'c. 1900 BCE', label: 'De-urbanization begins', note: 'Cities shrink; settlement disperses eastward' },
      { dateLabel: 'c. 1300 BCE', label: 'Late Harappan cultures', note: 'Smaller settlements, regional material cultures' },
    ],
    reading: [
      ['coningham-young-archaeology-of-south-asia', 'Indus archaeology, excavation history, and current debates'],
      ['thapar-early-india', 'Indus society and historiography in within-region synthesis'],
      ['wiesner-hanks-cambridge-world-history', 'Indus among early urban societies compared'],
      ['openstax-world-history-volume-1', 'Open textbook orientation (cite and link only)'],
    ],
  }),
  makeUnit({
    id: 'g04',
    sectionId: 'south-asia',
    title: 'Post-Indus communities and early Vedic societies',
    question:
      'What happened after the Indus cities, and how much can later Vedic texts — composed over centuries — tell us about the pastoral and farming societies of the second and early first millennia BCE?',
    summary:
      'Late Harappan dispersal, Painted Grey Ware settlements, iron, and the Rigveda’s world of cattle, chariots, and clan assemblies — with strict attention to what texts composed later can and cannot prove.',
    entry: {
      invitation:
        'After the Indus cities faded, South Asia’s record changes: fewer bricks, more cattle, new pottery and iron — and eventually hymns, memorized for centuries, that seem to describe a world of clan chiefs and cattle raids.',
      whyItMatters:
        'This is where archaeology and text first meet in South Asia, and where the most politically charged claims about origins are made. Learning to handle the Vedic texts as layered compositions, not transcripts, is essential for everything that follows.',
      shortAnswer:
        'After about 1900 BCE, settlement shifted east and south into smaller farming and pastoral communities; late Harappan and regional cultures continued many Indus practices without cities. In the Ganga–Yamuna doab, Painted Grey Ware settlements of roughly 1200–600 BCE show farming villages, cattle and horse remains, and eventually iron tools. The Rigveda, the oldest Vedic text, was composed orally in the northwest over centuries — its oldest hymns perhaps around 1500–1200 BCE — and transmitted with extraordinary fidelity before being written down much later. It describes a society of clans (jana), chiefs (rajan), assemblies, cattle wealth, chariot warfare, and ritual sacrifice, with little mention of cities, writing, or iron in its earliest layers. Later Vedic texts show settlement spreading east, agriculture deepening, and social ranking hardening toward varna categories. How the composers related to Indus populations is debated. Migration, mixture, and language shift probably combined. Simplistic invasion or pure-continuity stories both outrun the evidence, and the texts are ritual poetry, not census data.',
      canSay: [
        'Post-Indus settlement dispersed into smaller communities; many practices continued without cities.',
        'The Rigveda is orally composed ritual poetry, layered over centuries, describing clan society and cattle wealth.',
        'Painted Grey Ware villages and iron mark gradual change in the Ganga plain, not a single event.',
      ],
      shouldNotClaim: [
        'That Vedic texts are straightforward historical records of named events or dates.',
        'Either a violent “Aryan invasion” replacing a population or total continuity with no migration — evidence supports mixture and debate.',
      ],
      sixtySeconds:
        'After the Indus cities, people lived in smaller farming and herding communities, and the earliest Vedic hymns describe clan chiefs, cattle, and sacrifice rather than cities. Those hymns were composed orally over centuries and written down far later, so they illuminate values and social forms better than events. Migration, mixture, and local development all belong in the account.',
      whereThisLands:
        'From these clan societies, the next unit follows the emergence of towns, kingdoms, and empire in the Ganga plain.',
    },
    hours: 5,
    accelerated: false,
    period: { primary: 'P2', secondary: 'P3', dateRange: 'c. 1900–600 BCE' },
    prerequisites: ['g03'],
    claims: [
      { id: 'C01', claim: 'Post-1900 BCE settlement dispersed east and south into smaller communities with cultural continuity.' },
      { id: 'C02', claim: 'Painted Grey Ware settlements (c. 1200–600 BCE) show farming villages in the doab.' },
      { id: 'C03', claim: 'The Rigveda was orally composed over centuries and written down much later.' },
      { id: 'C04', claim: 'Early Vedic society as described centers on clans, chiefs, assemblies, cattle, and sacrifice.' },
      { id: 'C05', claim: 'Later Vedic texts show eastward spread, deeper agriculture, and hardening varna ranking.' },
      { id: 'C06', claim: 'Iron appears gradually and does not by itself explain social transformation.' },
      { id: 'C07', claim: 'Migration, mixture, and language shift are debated; invasion and pure continuity both overclaim.' },
      { id: 'C08', claim: 'Vedic hymns are ritual poetry, usable for social forms and values more than events.' },
      { id: 'C09', claim: 'Pastoralism and agriculture coexisted; cattle were wealth, food, and ritual center.' },
    ],
    sections: {
      narrative: [
        B('Late Harappan cultures (c. 1900–1300 BCE) kept farming, craft, and some Indus conventions in smaller settlements, increasingly in Gujarat, the upper Ganga plain, and the Deccan. In the northwest, Gandhara grave culture and related assemblages show new burial practices and material styles. The pattern is regionalization: without urban standardization, local cultures diverged, and population concentrated where water and soils allowed reliable farming.', ['C01'], [R('coningham-young-archaeology-of-south-asia', 'chapters on late Harappan in post-Indus and Vedic societies, c. 1900–600 BCE')], 'Dispersal and regionalization'),
        B('In the Ganga–Yamuna doab, Painted Grey Ware (PGW) settlements such as Hastinapura, Atranjikhera, and Bhagwanpura combine mud and wattle houses, rice, wheat, barley, cattle and horse bone, and, in later levels, iron. These were villages, some growing large, not cities. Their distribution overlaps places named in later epic tradition, but equating a PGW site with an epic capital is an inference, not a demonstration.', ['C02', 'C06'], [R('thapar-early-india', 'chapters on Painted Grey Ware')], 'Villages of the doab'),
        B('Textual geography shifts over time: the Rigveda’s rivers center on the northwest (the Sapta Sindhu), while later Vedic texts know the Ganga plain, the Videha kingdom in the east, and new crops and iron. Read stratigraphically — older hymns against later prose — the corpus tracks a society settling eastward, farming more intensively, and elaborating ritual and social ranking as it goes.', ['C03', 'C05'], [R('thapar-early-india', 'chapters on Vedic corpus stratigraphy')], 'A corpus that moves east'),
      ],
      society: [
        B('The society the hymns describe is clan-based: jana (people and clan), vis (settlement and clan segment), grama (village or host), headed by a rajan whose power depended on success in war, generosity, and ritual. Assemblies — sabha and samiti — deliberated and acclaimed. Wealth was counted in cattle; raids for cattle are a recurring theme, and the chief’s redistribution of booty and feasting bound followers to him.', ['C04', 'C09'], [R('thapar-early-india', 'chapters on early Vedic society')], 'Clans, chiefs, cattle'),
        B('Ritual sacrifice (yajna) was the central public institution: priests (brahmanas) composed and performed hymns for patrons, converting cattle and grain into prestige and cosmic order (rta). The famous Purusha-sukta hymn, generally regarded as late within the Rigveda, presents society as four varnas from a cosmic body — an ideology of ranking that hardened over subsequent centuries, not a snapshot of the earliest society.', ['C04', 'C05'], [R('flood-introduction-to-hinduism', 'chapters on Vedic religion in post-Indus and Vedic societies, c. 1900–600 BCE')], 'Sacrifice and ranking'),
        B('Women appear in the hymns as composers of some verses, participants in ritual, and figures of both honor and constraint; later texts progressively restrict women’s ritual and educational roles. Reading this trajectory requires care: hymns praise exceptional women, normative texts prescribe ideals, and neither directly reports ordinary women’s lives, which archaeology barely reaches for this period.', ['C08'], [R('thapar-early-india', 'chapters on women in Vedic texts')], 'Women in text and life'),
      ],
      evidence: [
        B('The dossier is split. Archaeology gives settlement, crops, animals, pottery, and iron, but no names. Texts give names, values, and social vocabulary, but were composed orally, layered over centuries, and written down perhaps a millennium after the oldest hymns. Oral transmission was disciplined — recitation lineages preserved wording with remarkable fidelity — yet composition itself was a process, with later hymns using later language and ideas.', ['C03', 'C08'], [R('murty-classical-library-of-india', 'bilingual editions relevant to scholarly editions of Indic texts')], 'Two archives, different rules'),
        B('Dating rests on converging lines: linguistic archaism, references to rivers and technology (chariots, no iron in earliest layers), archaeology of PGW and related cultures, and comparison with Iranian and other Indo-European traditions. Each line is probabilistic; the conventional window for Rigvedic composition, roughly 1500–1200 BCE for the oldest material, is a scholarly consensus range, not a dated inscription.', ['C03'], [R('thapar-early-india', 'chapters on dating the Veda')], 'How the dates are argued'),
        B('Genetic evidence has entered the debate: ancient DNA studies indicate steppe-related ancestry entering South Asia in the second millennium BCE and mixing with populations carrying Indus-related ancestry. Genetics can show movement and mixture; it cannot by itself identify languages, texts, or the self-understanding of the people involved, and its political misuse — in several directions — is a documented hazard.', ['C07'], [R('wiesner-hanks-cambridge-world-history', 'chapters on migration debates in post-Indus and Vedic societies, c. 1900–600 BCE')], 'Genetics: power and limits'),
      ],
      interpretations: [
        B('The older “Aryan invasion” model — horse-riding invaders destroying Indus cities and imposing Vedic culture — has been abandoned by most specialists: cities declined before plausible Vedic composition, and no destruction horizon fits. In its place, migration-and-mixture models propose smaller-scale movements, language shift through elite or ritual prestige, and extensive local adoption and adaptation.', ['C07'], { synthesis: 'Weighs migration, mixture, and language-shift models across Thapar and Flood; the combined position — ancestry and language moved, invasion and pure continuity both fail — is stated here, not in a single cited work.' }, 'From invasion to mixture'),
        B('A counter-interpretation claims indigenous origin of Vedic culture and continuity with the Indus, sometimes identifying the Ghaggar-Hakra with the Rigveda’s Sarasvati and redating texts earlier. Specialists who reject this cite linguistic, archaeological, and genetic evidence; proponents cite river descriptions and continuity of practice. The debate is entangled with modern identity politics, which raises the standard of care for everyone.', ['C07'], [R('coningham-young-archaeology-of-south-asia', 'chapters on continuity debates in post-Indus and Vedic societies, c. 1900–600 BCE')], 'Continuity claims'),
        B('Romila Thapar’s influential reading treats the transition as lineage society gradually transforming: clan chiefs becoming kings, sacrifice giving way to new rituals, and varna emerging from social process rather than divine blueprint. Other historians weight ritual ideology or material change differently, but the shared move is to explain institutions historically instead of projecting later caste and kingship backward.', ['C04', 'C05'], { synthesis: 'Weighs Thapar’s lineage-to-state model against ritual-ideology and material-change accounts; the combined weighting is this unit’s synthesis.' }, 'Lineage society in transition'),
      ],
      limits: [
        B('The unit spans the P2/P3 boundary: PGW villages and later Vedic texts run toward 600 BCE, when towns and kingdoms emerge. Local chronology — northwest earlier, Ganga plain later, Deccan and south on their own schedules — matters more than the frame, and large regions (the south, the northeast, Sri Lanka) are barely touched by Vedic texts at all.', ['C01', 'C05'], [R('thapar-early-india', 'chapters on regional chronology in post-Indus and Vedic societies, c. 1900–600 BCE')], 'Chronology and coverage'),
        B('We cannot recover individual events, exact dates, or the spoken languages of most communities, and epic narratives cannot be read as history without independent corroboration. What can be studied rigorously is the changing material record and the layered texts — and the discipline of not forcing them into a single story.', ['C08'], [R('coningham-young-archaeology-of-south-asia', 'chapters on evidence limits for post-Indus and Vedic societies, c. 1900–600 BCE')], 'Honest limits'),
      ],
    },
    cards: [
      { id: 'g04-card-1', front: 'What followed the Indus cities after c. 1900 BCE?', back: 'Dispersal into smaller farming and pastoral settlements, regional cultures, and continuity of many practices without urban standardization.', claimIds: ['C01'], refs: [R('coningham-young-archaeology-of-south-asia', 'chapters on late Harappan in post-Indus and Vedic societies, c. 1900–600 BCE')] },
      { id: 'g04-card-2', front: 'What is Painted Grey Ware, and what society does it indicate?', back: 'A fine grey pottery of doab settlements c. 1200–600 BCE; farming villages with cattle, horses, and later iron — not cities.', claimIds: ['C02', 'C06'], refs: [R('thapar-early-india', 'chapters on PGW in post-Indus and Vedic societies, c. 1900–600 BCE')] },
      { id: 'g04-card-3', front: 'How was the Rigveda composed and transmitted?', back: 'Composed orally over centuries in the northwest, preserved by disciplined recitation lineages, and written down much later.', claimIds: ['C03'], refs: [R('thapar-early-india', 'chapters on transmission in post-Indus and Vedic societies, c. 1900–600 BCE')] },
      { id: 'g04-card-4', front: 'Describe early Vedic political organization.', back: 'Clan-based: jana and vis under a rajan dependent on war success, generosity, and ritual, with sabha and samiti assemblies deliberating.', claimIds: ['C04'], refs: [R('thapar-early-india', 'chapters on clan society in post-Indus and Vedic societies, c. 1900–600 BCE')] },
      { id: 'g04-card-5', front: 'Why is the Purusha-sukta treated as late and ideological?', back: 'Its language and four-varna cosmic scheme reflect later ranking ideology, not a snapshot of earliest Vedic society.', claimIds: ['C05'], refs: [R('flood-introduction-to-hinduism', 'chapters on varna in post-Indus and Vedic societies, c. 1900–600 BCE')] },
      { id: 'g04-card-6', front: 'What replaced the “Aryan invasion” model?', back: 'Migration-and-mixture models: smaller-scale movement, language shift, and extensive local adoption — cities declined before Vedic composition.', claimIds: ['C07'], refs: [R('thapar-early-india', 'chapters on invasion critique in post-Indus and Vedic societies, c. 1900–600 BCE')] },
      { id: 'g04-card-7', front: 'What can ancient DNA show, and what can it not?', back: 'It can show ancestry movement and mixture; it cannot identify languages, texts, or identities by itself.', claimIds: ['C07'], refs: [R('wiesner-hanks-cambridge-world-history', 'chapters on genetics in post-Indus and Vedic societies, c. 1900–600 BCE')] },
      { id: 'g04-card-8', front: 'Why count wealth in cattle?', back: 'Cattle were food, traction, movable wealth, raid targets, and sacrificial offerings — economic and ritual center at once.', claimIds: ['C09'], refs: [R('thapar-early-india', 'chapters on cattle in post-Indus and Vedic societies, c. 1900–600 BCE')] },
    ],
    quiz: [
      { id: 'g04-q1', question: 'After c. 1900 BCE, South Asian settlement is best characterized by…', options: ['larger cities than before, with more standardized weights and seals', 'immediate empire under one king ruling from the Indus to Bengal', 'dispersal into smaller regional communities', 'complete abandonment of farming'], correct: 2, explanation: 'Late Harappan and regional cultures continued in smaller settlements without urban standardization.', claimIds: ['C01'], refs: [R('coningham-young-archaeology-of-south-asia', 'chapters on dispersal in post-Indus and Vedic societies, c. 1900–600 BCE')] },
      { id: 'g04-q2', question: 'The Rigveda is best used as evidence for…', options: ['tax rates, census totals', 'city-planning regulations for streets, drains', 'dated royal annals recording each chief’s wars year', 'social forms, values, and ritual vocabulary rather than events'], correct: 3, explanation: 'As layered ritual poetry it illuminates society and values, not events, taxes, or planning.', claimIds: ['C08', 'C04'], refs: [R('thapar-early-india', 'chapters on using the Veda')] },
      { id: 'g04-q3', question: 'Painted Grey Ware settlements indicate…', options: ['farming villages with cattle and later iron', 'port cities trading spices and textiles directly with Roman Egypt', 'monasteries with stone stupas endowed', 'imperial capitals with palaces, mints'], correct: 0, explanation: 'PGW sites are doab farming villages; ports, stupas, and palaces belong to later periods.', claimIds: ['C02'], refs: [R('thapar-early-india', 'chapters on PGW in post-Indus and Vedic societies, c. 1900–600 BCE')] },
      { id: 'g04-q4', question: 'Most specialists today explain Vedic culture’s emergence through…', options: ['a single invasion that destroyed the Indus cities and imposed Vedic culture', 'migration, mixture, and local adaptation combining linguistic and archaeological evidence', 'total isolation, with Vedic culture developing without outside contact', 'importation by Mauryan armies'], correct: 1, explanation: 'Invasion and pure-continuity models both outrun linguistic, archaeological, and genetic evidence.', claimIds: ['C07'], refs: [R('thapar-early-india', 'chapters on models in post-Indus and Vedic societies, c. 1900–600 BCE')] },
      { id: 'g04-q5', question: 'A rajan in early Vedic society was…', options: ['a hereditary emperor ruling through officials, taxes, and written law', 'an elected mayor responsible for markets', 'a clan chief dependent on success, generosity, and ritual', 'a temple priest without followers'], correct: 2, explanation: 'Chiefs led clans and assemblies; bureaucratic kingship came later.', claimIds: ['C04'], refs: [R('thapar-early-india', 'chapters on rajan in post-Indus and Vedic societies, c. 1900–600 BCE')] },
      { id: 'g04-q6', question: 'Later Vedic texts differ from the earliest hymns in showing…', options: ['abandonment of sacrifice', 'return to Indus-style city planning', 'Greek political vocabulary borrowed', 'eastward spread and hardening social ranking'], correct: 3, explanation: 'Geography shifts to the Ganga plain and varna ideology elaborates over time.', claimIds: ['C05'], refs: [R('thapar-early-india', 'chapters on later Vedic in post-Indus and Vedic societies, c. 1900–600 BCE')] },
    ],
    prompts: [
      {
        id: 'g04-p1',
        title: 'Sources under unequal power: who gets to speak in the Vedic corpus?',
        promptKind: 'unequal-power',
        scenario:
          'The Vedic corpus was composed and preserved by priestly lineages serving chiefs and kings. Analyze how that provenance shapes what the texts say about society — whose labor, status, and experience is visible or invisible — and how archaeology can check or complicate the textual picture.',
        clarifying: ['Which groups compose, patronize, and are described in the hymns?', 'What would a herder’s or craft worker’s account have emphasized?'],
        outline: ['Identify composers, patrons, and audiences', 'Map visibility and invisibility by group', 'Check textual claims against material evidence', 'Assess varna ideology as interested description', 'State a method for reading against the grain'],
        claimIds: ['C04', 'C05', 'C08'],
        refs: [R('thapar-early-india', 'chapters on provenance of texts')],
        rubricSourceIds: ['thapar-early-india', 'flood-introduction-to-hinduism'],
        criteria: {
          steelman: 'States what priestly composition preserves reliably before critiquing it — full credit states the priestly-preservation defence of the Vedic corpus in terms its proponents would recognise, with its best evidence named',
          concession: 'Concedes the corpus’s fidelity of transmission and social detail, specifically thin archaeological access to women’s and labourers’ ordinary experience, and lets that concession narrow the conclusion rather than decorating it',
          answer: 'Analyzes visibility and invisibility and checks texts against archaeology, carried by hymn vocabulary for assemblies and cattle wealth checked against settlement size and storage rather than by general claims about the period',
          sources: 'Uses textual stratigraphy and material evidence together, tying each load-bearing claim to hymn vocabulary for assemblies and cattle wealth checked against settlement size and storage and stating who produced each source and why',
          limits: 'Notes groups archaeology also cannot reach for this period — thin archaeological access to women’s and labourers’ ordinary experience — rather than offering generic caution about incomplete evidence',
          noOverclaim: 'Avoids treating hymns as either pure propaganda or pure reportage; figures stay as ranges with period and category stated, and inference is marked where thin archaeological access to women’s and labourers’ ordinary experience is concerned',
          tone: 'Critiques provenance without dismissing the tradition, treating hymn composers, patrons, women, and labourers as historical actors with reasons, without caricature, euphemism, or present-day slogans',
          nextStep: 'Proposes a concrete cross-check for one textual claim — comparison of hymn wealth claims with excavated house size, storage, and craft evidence — with the result that would change the answer stated in advance',
        },
        modelAnswer: {
          steelman: 'Priestly preservation kept wording with extraordinary fidelity and records real social vocabulary — assemblies, chiefs, cattle wealth — that archaeology alone could never supply.',
          answer: 'But composers served patrons: sacrifice, generosity, and ranking are celebrated; laborers, women’s ordinary work, and subject peoples appear mainly as categories. Varna ideology presents hierarchy as cosmic order, an interested description. Archaeology checks scale — villages, not cities — and shows farming and craft life the hymns barely mention. Settlement size, storage, and craft evidence check hymn claims about wealth and hierarchy against the villages people actually inhabited.',
          limits: 'Archaeology cannot recover speech or status directly, and women’s and laborers’ experience remains thin in both archives. Dating compounds the problem: hymns composed over centuries cannot be read as a snapshot of one society.',
          tone: 'Reading against the grain means using the corpus’s detail while discounting its self-presentation — neither worshipping nor discarding it. Cross-check: compare hymn claims of wealth with settlement size and storage evidence. Reading against the grain respects the corpus as evidence without accepting its self-portrait.',
        },
      },
      {
        id: 'g04-p2',
        title: 'Conflicting interpretations: invasion, migration, or continuity?',
        promptKind: 'conflicting-interpretations',
        scenario:
          'Three accounts compete for the second millennium BCE: invasion, migration-and-mixture, and indigenous continuity. Evaluate each against linguistic, archaeological, and genetic evidence, and explain why the question attracts political pressure — and how that should affect scholarly standards.',
        clarifying: ['What does each model predict about cities, language, and ancestry?', 'Which evidence types can each model explain only with strain?'],
        outline: ['State the three models precisely', 'Test against archaeology', 'Test against language and genetics', 'Address political entanglement', 'Reach a weighted judgment'],
        claimIds: ['C01', 'C03', 'C07'],
        refs: [R('thapar-early-india', 'chapters on origins debate in post-Indus and Vedic societies, c. 1900–600 BCE')],
        rubricSourceIds: ['thapar-early-india', 'coningham-young-archaeology-of-south-asia'],
        criteria: {
          steelman: 'Presents each model in its strongest scholarly form — full credit states invasion, pure-continuity, and migration-mixture models in terms its proponents would recognise, with its best evidence named',
          concession: 'Concedes genuine continuities and genuine movement both occurred, specifically sparse ancient genomes, hymn dating ranges, and unobserved language-shift mechanisms, and lets that concession narrow the conclusion rather than decorating it',
          answer: 'Tests models against linguistic, archaeological, and genetic evidence, carried by Indo-Iranian linguistic links, settlement archaeology, and steppe-related ancient DNA rather than by general claims about the period',
          sources: 'Distinguishes what each evidence type can and cannot show, tying each load-bearing claim to Indo-Iranian linguistic links, settlement archaeology, and steppe-related ancient DNA and stating who produced each source and why',
          limits: 'States residual uncertainties in dating and identification — sparse ancient genomes, hymn dating ranges, and unobserved language-shift mechanisms — rather than offering generic caution about incomplete evidence',
          noOverclaim: 'Avoids equating ancestry, language, and identity; figures stay as ranges with period and category stated, and inference is marked where sparse ancient genomes, hymn dating ranges, and unobserved language-shift mechanisms is concerned',
          tone: 'Handles a politically charged question even-handedly, treating Vedic composers and Indus-descended communities as historical actors with reasons, without caricature, euphemism, or present-day slogans',
          nextStep: 'Names evidence that would shift the balance — more ancient genomes from securely dated settlements across the northwest — with the result that would change the answer stated in advance',
        },
        modelAnswer: {
          steelman: 'Invasion once explained language and chariots; continuity explains material persistence and river geography; migration-mixture explains steppe ancestry and Indo-Iranian linguistic links with local adoption.',
          answer: 'Cities declined before Vedic composition, straining invasion. Linguistic links to Iranian and steppe-related ancestry strain pure continuity. Migration-mixture fits all three evidence types with least strain, while leaving scale, routes, and mechanisms open. Each evidence type answers a different question: linguistics tracks language relationships, archaeology tracks material practice, and ancient DNA tracks ancestry, so none alone identifies a people.',
          limits: 'Ancient DNA samples are sparse, text dating is a range, and language shift mechanisms are inferred, not observed. Each evidence type also has a different clock, so aligning language, ancestry, and material change to one event is itself an assumption.',
          tone: 'Political stakes raise, not lower, the standard: claims must survive the same tests whichever identity they flatter. More ancient genomes and securely dated settlements would sharpen the picture. Political stakes are named without letting any modern identity claim set the standard of proof.',
        },
      },
    ],
    map: {
      title: 'Post-Indus communities and Vedic geography',
      dateLabel: 'c. 1900–600 BCE (schematic)',
      caveat:
        'Archaeological cultures and textual geography are different kinds of evidence; this map juxtaposes them without equating sites with named places in hymns or epics.',
      places: [
        { name: 'Gandhara', note: 'Northwest burial and settlement assemblages', certainty: 'approximate' },
        { name: 'Sapta Sindhu', note: 'River country of the earliest Rigvedic hymns', certainty: 'approximate' },
        { name: 'Hastinapura', note: 'Painted Grey Ware settlement in the doab', certainty: 'attested' },
        { name: 'Atranjikhera', note: 'PGW village with iron in later levels', certainty: 'attested' },
        { name: 'Videha', note: 'Eastern kingdom known from later Vedic texts', certainty: 'approximate' },
        { name: 'Gujarat late Harappan sites', note: 'Continuing farming and craft communities', certainty: 'approximate' },
      ],
      routes: [{ from: 'Gandhara', to: 'Hastinapura', note: 'People, cattle, and ideas moved between northwest and doab over centuries' }],
      refs: [R('thapar-early-india', 'chapters on geography of texts and sites')],
    },
    timeline: [
      { dateLabel: 'c. 1900 BCE', label: 'Indus de-urbanization', note: 'Settlement disperses; regional cultures form' },
      { dateLabel: 'c. 1500–1200 BCE', label: 'Oldest Rigvedic hymns', note: 'Oral composition in the northwest (consensus range)' },
      { dateLabel: 'c. 1200–600 BCE', label: 'Painted Grey Ware villages', note: 'Doab farming settlements; iron appears gradually' },
      { dateLabel: 'c. 1000–600 BCE', label: 'Later Vedic texts', note: 'Eastward spread, ritual elaboration, varna ideology' },
      { dateLabel: 'c. 600 BCE', label: 'Towns and kingdoms emerge', note: 'Next unit: mahajanapadas and Mauryan empire' },
    ],
    reading: [
      ['thapar-early-india', 'Lineage society, text stratigraphy, and the origins debate'],
      ['coningham-young-archaeology-of-south-asia', 'Late Harappan and PGW archaeology to 200 CE'],
      ['flood-introduction-to-hinduism', 'Vedic religion and varna in survey form'],
      ['murty-classical-library-of-india', 'Scholarly bilingual editions for primary texts (cite and link)'],
    ],
  }),
  makeUnit({
    id: 'g05',
    sectionId: 'south-asia',
    title: 'Early states and the Mauryan Empire',
    question:
      'How did competing kingdoms and republics in the Ganga plain give way to the Mauryan Empire, and what do Ashoka’s inscriptions reveal — and conceal — about imperial rule?',
    summary:
      'Mahajanapadas, Magadha’s rise, Alexander’s incursion, Chandragupta and Kautilya’s Arthashastra tradition, and Ashoka’s dhamma inscriptions across a subcontinental empire, c. 600–200 BCE.',
    entry: {
      invitation:
        'Around 600 BCE, towns, coins, and kingdoms reappear in the Ganga plain. Within three centuries one empire stretched from Afghanistan to Karnataka, and its emperor carved moral edicts on rocks and pillars across it.',
      whyItMatters:
        'This is South Asia’s first empire and its first large body of dated inscriptions. Ashoka’s edicts are among the earliest royal voices we can read directly — which makes learning to read royal self-presentation critically especially valuable.',
      shortAnswer:
        'From about 600 BCE, the northern plains saw renewed urbanization: walled towns, punch-marked coins, iron tools, and competing polities called mahajanapadas — kingdoms such as Magadha, Kosala, and Avanti alongside gana-sangha republics governed by assemblies. Buddhism and Jainism arose in this world, questioning Vedic sacrifice and caste ranking. Magadha, with its fertile land, iron, elephants, and river trade, absorbed rivals; after Alexander’s brief incursion into the northwest in 327–325 BCE, Chandragupta Maurya built an empire from Pataliputra. His grandson Ashoka (reigned c. 268–232 BCE) conquered Kalinga, then proclaimed dhamma — moral governance, tolerance among sects, welfare works, and restraint in violence — in inscriptions in several languages and scripts across the empire. Administration used officials, spies, taxation, and royal roads, though how centralized control really was at the edges is debated. Within decades of Ashoka’s death the empire fragmented into regional kingdoms.',
      canSay: [
        'Kingdoms and assembly-governed republics competed before Magadha and then the Mauryas prevailed.',
        'Ashoka’s inscriptions, in multiple languages and scripts, proclaim dhamma, tolerance, and welfare after the Kalinga war.',
        'Buddhism and Jainism emerged amid urbanization, questioning sacrifice and hereditary ranking.',
      ],
      shouldNotClaim: [
        'That Ashoka’s edicts prove a peaceful, welfare state in practice — they are royal proclamations, to be checked against other evidence.',
        'That the Arthashastra is a straightforward Mauryan administrative manual; its dating and layering are debated.',
      ],
      sixtySeconds:
        'Competing kingdoms and republics in the Ganga plain produced towns, coins, Buddhism, and Jainism. Magadha won, Chandragupta founded the Mauryan Empire, and Ashoka, after conquering Kalinga, inscribed edicts promoting moral rule and tolerance across his realm. The empire was vast but loosely held at the edges, and it fragmented soon after him.',
      whereThisLands:
        'Imperial unity proved brief; the next unit follows regional kingdoms, southern societies, and Indian Ocean trade.',
    },
    hours: 5,
    accelerated: true,
    period: { primary: 'P3', dateRange: 'c. 600–200 BCE' },
    prerequisites: ['g03'],
    claims: [
      { id: 'C01', claim: 'Mahajanapadas included both kingdoms and gana-sangha assembly republics.' },
      { id: 'C02', claim: 'Urbanization brought walled towns, punch-marked coins, and expanded craft and trade.' },
      { id: 'C03', claim: 'Buddhism and Jainism arose questioning sacrifice and hereditary ranking.' },
      { id: 'C04', claim: 'Magadha’s resources and position underlay its absorption of rivals.' },
      { id: 'C05', claim: 'Chandragupta founded the Mauryan Empire from Pataliputra after Alexander’s incursion.' },
      { id: 'C06', claim: 'Ashoka’s inscriptions proclaim dhamma, tolerance, welfare, and restraint after Kalinga.' },
      { id: 'C07', claim: 'Mauryan administration combined officials, taxation, and roads with debated centralization.' },
      { id: 'C08', claim: 'The Arthashastra’s date and relation to Mauryan practice are debated.' },
      { id: 'C09', claim: 'The empire fragmented into regional powers within decades of Ashoka.' },
    ],
    sections: {
      narrative: [
        B('Buddhist and Jain texts list sixteen mahajanapadas around 600 BCE, from Gandhara and Kamboja in the northwest to Anga in the east and Avanti in the west. Some were monarchies; others, such as the Vrijji confederacy, were gana-sanghas where assemblies of clan heads deliberated — a reminder that state formation had more than one political form. Towns such as Rajagriha, Vaishali, and Shravasti grew with fortifications, craft quarters, and punch-marked coinage.', ['C01', 'C02'], [R('thapar-early-india', 'chapters on mahajanapadas in early states and Mauryan rule, c. 600–200 BCE')], 'Kingdoms and republics'),
        B('Magadha, centered on the fertile middle Ganga with access to iron, elephants, and river routes, absorbed Anga, Kosala, and the Vrijji over generations. Alexander’s campaigns reached the Indus in 327–325 BCE and left garrisons and Greek-ruled successor territories in the northwest, but his empire’s eastern edge dissolved quickly. Chandragupta Maurya, traditionally aided by the adviser Kautilya, overthrew the Nanda dynasty and built an empire administered from Pataliputra.', ['C04', 'C05'], [R('thapar-early-india', 'chapters on rise of Magadha and Mauryas')], 'Magadha, Alexander, Chandragupta'),
        B('Ashoka inherited and expanded this empire, conquering Kalinga (modern Odisha) around 261 BCE at great cost, which his own Rock Edict 13 describes with remorse. Thereafter his inscriptions — on rocks and polished pillars from Afghanistan to Karnataka, in Prakrit, Greek, and Aramaic, in Brahmi and Kharoshthi scripts — proclaim dhamma: respect for parents and teachers, tolerance among religious sects, humane treatment of prisoners and animals, wells, trees, and medical provision along roads.', ['C06'], [R('coningham-young-archaeology-of-south-asia', 'chapters on Ashokan inscriptions in early states and Mauryan rule, c. 600–200 BCE')], 'Ashoka and dhamma'),
      ],
      society: [
        B('Urban society diversified: merchants and bankers (shreshthis), craft guilds (shrenis), and caravan trade linked towns; farmers paid taxes in kind and labor; and slavery and hired labor existed alongside household production. Coins standardized exchange without ending barter. Guilds regulated quality, credit, and members’ welfare — durable institutions that outlasted empires and complicate any picture of society as only kings and castes.', ['C02'], [R('thapar-early-india', 'chapters on urban economy in early states and Mauryan rule, c. 600–200 BCE')], 'Guilds, coins, merchants'),
        B('Religious ferment matched political change. The Buddha (c. 5th century BCE) and Mahavira taught liberation through conduct and insight rather than sacrifice or birth, attracting merchants, artisans, and some rulers. Ashoka patronized Buddhism and sent missions abroad, including to Sri Lanka, while his edicts insist on respect for all sects — patronage and pluralism pursued together, at least in proclamation.', ['C03', 'C06'], [R('thapar-early-india', 'chapters on early Buddhism in early states and Mauryan rule, c. 600–200 BCE')], 'New religious movements'),
        B('Forests and frontiers mattered: Mauryan texts worry about forest peoples (atavika), unconquered borderers, and controlling trade routes and mines. Imperial power thinned with distance from Pataliputra; provincial capitals such as Taxila and Ujjain governed wide regions, and local chiefs and assemblies persisted under imperial overlordship. The empire was a layered system, not uniform administration.', ['C07'], [R('thapar-early-india', 'chapters on imperial structure in early states and Mauryan rule, c. 600–200 BCE')], 'A layered empire'),
      ],
      evidence: [
        B('Ashoka’s inscriptions are the dossier’s core: dated by regnal years, placed deliberately at frontiers, pilgrimage sites, and routes, and written to be read aloud to subjects. They are royal self-presentation — evidence for what the emperor wanted proclaimed, and only indirectly for what officials did. Their languages and scripts, adapted to regions, also map the empire’s cultural geography.', ['C06'], [R('coningham-young-archaeology-of-south-asia', 'chapters on edicts as sources')], 'Reading royal edicts'),
        B('The Arthashastra, attributed to Kautilya, describes taxation, espionage, city administration, and statecraft in extraordinary detail. Its composition is layered and probably later than Chandragupta in final form; historians debate which parts reflect Mauryan practice, later ideals, or a theorist’s system. Using it as a direct manual of Mauryan government, as older textbooks did, is no longer defensible without qualification.', ['C08'], [R('thapar-early-india', 'chapters on Arthashastra debate in early states and Mauryan rule, c. 600–200 BCE')], 'A treatise, not a manual'),
        B('Greek accounts — Megasthenes’ Indica surviving in fragments quoted by later authors — describe Pataliputra, castes, and administration through foreign eyes, with misunderstandings intact. Archaeology adds fortifications, Northern Black Polished Ware, punch-marked coins, and Ashokan pillar sites. Buddhist and Jain texts, composed and redacted over centuries, preserve memory shaped by doctrine. Each archive answers different questions.', ['C02', 'C07'], [R('thapar-early-india', 'chapters on Greek and textual sources')], 'Foreign eyes, material record'),
      ],
      interpretations: [
        B('How centralized was the Mauryan state? One interpretation, associated with earlier scholarship, sees a highly centralized bureaucracy directed from Pataliputra. Romila Thapar and others argue for a more differentiated empire: core, provincial, and frontier zones governed differently, with communication limits making uniform control implausible. The edicts’ regional adaptations support the layered reading.', ['C07'], { synthesis: 'Weighs centralised-empire readings of Mauryan rule against Thapar’s layered-sovereignty account; the judgment that edicts prove ambition more securely than administration is this unit’s synthesis.' }, 'Centralized or layered?'),
        B('Ashoka’s dhamma is read variously as personal conversion to Buddhism, a political ideology to unify a diverse empire, a genuine ethical program, or all three. His edicts never present dhamma as Buddhism alone and address all sects; his patronage of Buddhism is separately documented. Interpretations that reduce dhamma to either propaganda or sainthood flatten a more interesting combination.', ['C06'], [R('thapar-early-india', 'chapters on dhamma interpretations in early states and Mauryan rule, c. 600–200 BCE')], 'What was dhamma?'),
        B('Why did the empire fragment? Explanations include succession disputes, fiscal strain, provincial autonomy, Ashoka’s policies weakening military ethos (an older claim), and the sheer difficulty of holding a subcontinental state with premodern communications. Regional kingdoms — Shungas, Satavahanas, Indo-Greeks in the northwest — suggest the empire’s structures devolved rather than society collapsing.', ['C09'], { synthesis: 'Weighs Mauryan collapse narratives against regional-state continuity in Thapar; the verdict that fragmentation redistributed rather than ended statecraft is original here.' }, 'Fragmentation, not collapse'),
      ],
      limits: [
        B('Chronology is anchored by Ashoka’s inscriptions and Greek synchronisms, but dates for the Buddha, mahajanapadas, and Chandragupta carry margins of decades. The south and Sri Lanka enter the record unevenly — Ashokan edicts reach Karnataka, and missions reach Sri Lanka, but southern societies of this period are known mainly archaeologically. P3’s frame fits this unit well; its margins do not.', ['C06', 'C09'], [R('thapar-early-india', 'chapters on chronology in early states and Mauryan rule, c. 600–200 BCE')], 'Chronology note'),
        B('We lack tax records, census data, and ordinary people’s writing; population and revenue figures in texts are schematic. What is strong: political forms, inscriptional proclamations, urban material culture. What is weak: enforcement, everyday experience of empire, and motives behind royal policy. Ashoka’s edicts survive because stone endured; the tax receipts and village records that would test them did not.', ['C07'], [R('thapar-early-india', 'chapters on evidence limits for early states and Mauryan rule, c. 600–200 BCE')], 'Honest limits'),
      ],
    },
    cards: [
      { id: 'g05-card-1', front: 'What were mahajanapadas, and what two political forms did they take?', back: 'The major polities c. 600 BCE — kingdoms such as Magadha and gana-sangha republics such as the Vrijji, governed by assemblies.', claimIds: ['C01'], refs: [R('thapar-early-india', 'chapters on mahajanapadas in early states and Mauryan rule, c. 600–200 BCE')] },
      { id: 'g05-card-2', front: 'Why did Magadha prevail over rivals?', back: 'Fertile middle-Ganga land, iron, elephants, river trade, and successive absorption of Anga, Kosala, and the Vrijji.', claimIds: ['C04'], refs: [R('thapar-early-india', 'chapters on Magadha in early states and Mauryan rule, c. 600–200 BCE')] },
      { id: 'g05-card-3', front: 'What does Ashoka’s Rock Edict 13 describe?', back: 'The conquest of Kalinga and the emperor’s remorse, framing his turn to dhamma — moral governance, tolerance, welfare, restraint.', claimIds: ['C06'], refs: [R('coningham-young-archaeology-of-south-asia', 'chapters on edicts in early states and Mauryan rule, c. 600–200 BCE')] },
      { id: 'g05-card-4', front: 'In what languages and scripts do Ashoka’s inscriptions appear, and why does it matter?', back: 'Prakrit, Greek, and Aramaic; Brahmi and Kharoshthi scripts — adapted to regions, mapping the empire’s cultural geography.', claimIds: ['C06'], refs: [R('coningham-young-archaeology-of-south-asia', 'chapters on scripts in early states and Mauryan rule, c. 600–200 BCE')] },
      { id: 'g05-card-5', front: 'Why is the Arthashastra not a straightforward Mauryan manual?', back: 'Its composition is layered and probably later in final form; which parts reflect Mauryan practice versus theory is debated.', claimIds: ['C08'], refs: [R('thapar-early-india', 'chapters on Arthashastra in early states and Mauryan rule, c. 600–200 BCE')] },
      { id: 'g05-card-6', front: 'What did guilds (shrenis) do in early cities?', back: 'Organized crafts and trade, regulated quality and credit, and supported members — durable institutions beyond kings and castes.', claimIds: ['C02'], refs: [R('thapar-early-india', 'chapters on guilds in early states and Mauryan rule, c. 600–200 BCE')] },
      { id: 'g05-card-7', front: 'How do historians now model Mauryan centralization?', back: 'As layered: core, provincial, and frontier zones governed differently, with communication limits preventing uniform control.', claimIds: ['C07'], refs: [R('thapar-early-india', 'chapters on centralization in early states and Mauryan rule, c. 600–200 BCE')] },
      { id: 'g05-card-8', front: 'What movements arose amid urbanization, and what did they question?', back: 'Buddhism and Jainism, teaching liberation through conduct and insight rather than sacrifice or hereditary ranking.', claimIds: ['C03'], refs: [R('thapar-early-india', 'chapters on early Buddhism in early states and Mauryan rule, c. 600–200 BCE')] },
    ],
    quiz: [
      { id: 'g05-q1', question: 'A gana-sangha such as the Vrijji was governed by…', options: ['an assembly of clan heads', 'a hereditary emperor advised by an elected assembly', 'foreign satraps appointed by a Persian emperor', 'a priestly council that alone decided war'], correct: 0, explanation: 'Gana-sanghas were assembly-governed republics, an alternative to monarchy among the mahajanapadas.', claimIds: ['C01'], refs: [R('thapar-early-india', 'chapters on gana-sangha in early states and Mauryan rule, c. 600–200 BCE')] },
      { id: 'g05-q2', question: 'Ashoka’s edicts are strongest evidence for…', options: ['ordinary villagers’ opinions about taxation, officials', 'what the emperor wanted proclaimed across regions', 'exact tax revenues collected from each province year by year', 'military tactics and casualty lists'], correct: 1, explanation: 'Royal proclamations show intended message and regional adaptation, not enforcement or popular views.', claimIds: ['C06'], refs: [R('coningham-young-archaeology-of-south-asia', 'chapters on edicts in early states and Mauryan rule, c. 600–200 BCE')] },
      { id: 'g05-q3', question: 'Chandragupta founded the Mauryan Empire…', options: ['before the mahajanapadas', 'from Sri Lanka, after conquering the island’s northern kingdoms', 'after Alexander’s incursion, from Pataliputra', 'in the first century CE, following the decline of the Kushanas'], correct: 2, explanation: 'He overthrew the Nandas and ruled from Pataliputra following Alexander’s brief northwestern campaign.', claimIds: ['C05'], refs: [R('thapar-early-india', 'chapters on Chandragupta in early states and Mauryan rule, c. 600–200 BCE')] },
      { id: 'g05-q4', question: 'The Arthashastra should be used as…', options: ['a dated Mauryan tax ledger kept by Chandragupta’s revenue officials', 'Ashoka’s personal diary describing his conversion and daily decisions', 'a Greek translation of the edicts made for ambassadors at Pataliputra', 'a layered treatise whose relation to practice is debated'], correct: 3, explanation: 'Its final form is likely later; historians debate which parts reflect Mauryan government.', claimIds: ['C08'], refs: [R('thapar-early-india', 'chapters on Arthashastra in early states and Mauryan rule, c. 600–200 BCE')] },
      { id: 'g05-q5', question: 'Buddhism and Jainism appealed partly because they…', options: ['taught liberation through conduct, not birth or sacrifice', 'required Vedic sacrifice performed', 'promised royal office and land grants to converts', 'banned all trade and craft production among their lay followers'], correct: 0, explanation: 'Both movements questioned sacrifice and hereditary ranking amid urban change.', claimIds: ['C03'], refs: [R('thapar-early-india', 'chapters on movements in early states and Mauryan rule, c. 600–200 BCE')] },
      { id: 'g05-q6', question: 'After Ashoka, the Mauryan Empire…', options: ['continued unchanged for five hundred years', 'fragmented into regional kingdoms within decades under the Shungas', 'expanded across Southeast Asia', 'was conquered by Rome after legions marched to the Ganga'], correct: 1, explanation: 'Shungas, Satavahanas, and Indo-Greeks succeeded it regionally; structures devolved rather than society collapsing.', claimIds: ['C09'], refs: [R('coningham-young-archaeology-of-south-asia', 'chapters on fragmentation in early states and Mauryan rule, c. 600–200 BCE')] },
    ],
    prompts: [
      {
        id: 'g05-p1',
        title: 'Sources under unequal power: reading Ashoka’s edicts',
        promptKind: 'unequal-power',
        scenario:
          'Ashoka’s edicts speak in the emperor’s voice to subjects who left no reply. Analyze what the edicts can and cannot establish about governance, religious tolerance, and welfare in practice, and what other evidence you would seek to test the proclamations.',
        clarifying: ['Who composed, carved, placed, and read aloud the edicts?', 'What would non-compliance or local adaptation look like materially?'],
        outline: ['Describe the edicts’ production and placement', 'Separate proclamation from enforcement', 'Test claims against archaeology and other texts', 'Assess tolerance and welfare claims specifically', 'State what remains unknowable'],
        claimIds: ['C06', 'C07'],
        refs: [R('coningham-young-archaeology-of-south-asia', 'chapters on edicts as sources')],
        rubricSourceIds: ['coningham-young-archaeology-of-south-asia', 'thapar-early-india'],
        criteria: {
          steelman: 'States the strongest case for taking edicts at face value — full credit states the face-value reading of Ashoka’s edicts in terms its proponents would recognise, with its best evidence named',
          concession: 'Concedes their value as dated, placed, multilingual royal evidence, specifically the absence of any surviving subject reply or compliance record, and lets that concession narrow the conclusion rather than decorating it',
          answer: 'Separates proclamation, enforcement, and reception with evidence, carried by edict texts, patronage patterns, wells, roads, and settlement evidence rather than by general claims about the period',
          sources: 'Tests edicts against archaeology, Greek accounts, and later texts, tying each load-bearing claim to edict texts, patronage patterns, wells, roads, and settlement evidence and stating who produced each source and why',
          limits: 'Names the missing subject-side archive explicitly — the absence of any surviving subject reply or compliance record — rather than offering generic caution about incomplete evidence',
          noOverclaim: 'Avoids both sainthood and pure-propaganda reductions; figures stay as ranges with period and category stated, and inference is marked where the absence of any surviving subject reply or compliance record is concerned',
          tone: 'Reads a powerful source critically without cynicism, treating Ashoka, his officials, and his subjects as historical actors with reasons, without caricature, euphemism, or present-day slogans',
          nextStep: 'Proposes specific material tests for one edict claim — mapping edict welfare claims against dated wells and road sites — with the result that would change the answer stated in advance',
        },
        modelAnswer: {
          steelman: 'The edicts are unusually direct: dated, empire-wide, regionally adapted, and self-critical about Kalinga. A face-value reading has real material to work with. The edicts’ regional language adaptation also shows a court thinking about audiences, which pure propaganda readings miss.',
          answer: 'They establish proclaimed policy and imperial reach, not enforcement. Tolerance claims can be checked against patronage patterns and sectarian archaeology; welfare claims against wells, roads, and settlement evidence. Regional language adaptation suggests officials expected local audiences — and local mediation. Dated wells, roads, and patronage patterns test welfare and tolerance claims where edicts only proclaim intentions.',
          limits: 'No subject reply survives; compliance, evasion, and local reinterpretation are mostly invisible. The concrete limit is the absence of any surviving subject reply or compliance record, so claims depending on it stay provisional and ranged.',
          tone: 'Neither hagiography nor dismissal fits: a ruler publicizing restraint is itself a political act worth analyzing. Test: map edict welfare claims against dated wells and road sites. A ruler publicising restraint is analysed as a political actor, neither saint nor cynic by default.',
        },
      },
      {
        id: 'g05-p2',
        title: 'Conflicting interpretations: how centralized was the Mauryan state?',
        promptKind: 'conflicting-interpretations',
        scenario:
          'Compare the centralized-bureaucracy model of the Mauryan Empire with the layered-empire model. Which evidence does each explain best, and how do communication limits, provincial capitals, and frontier peoples figure in the judgment?',
        clarifying: ['What would uniform administration require logistically?', 'How do edict placements map core versus frontier?'],
        outline: ['State both models fairly', 'Examine administrative evidence', 'Consider logistics and distance', 'Weigh frontier and provincial evidence', 'Reach a weighted judgment'],
        claimIds: ['C05', 'C07', 'C09'],
        refs: [R('thapar-early-india', 'chapters on centralization debate in early states and Mauryan rule, c. 600–200 BCE')],
        rubricSourceIds: ['thapar-early-india', 'coningham-young-archaeology-of-south-asia'],
        criteria: {
          steelman: 'Presents the centralized model at full strength, including Arthashastra evidence — full credit states the centralised-empire reading drawn from the Arthashastra in terms its proponents would recognise, with its best evidence named',
          concession: 'Concedes real imperial coordination: roads, officials, edicts, specifically the absence of fiscal archives to quantify revenue or official density, and lets that concession narrow the conclusion rather than decorating it',
          answer: 'Compares models against logistics, provinces, and frontiers, carried by coin and seal distributions, provincial capitals, and edict adaptation rather than by general claims about the period',
          sources: 'Handles Arthashastra dating problems explicitly, tying each load-bearing claim to coin and seal distributions, provincial capitals, and edict adaptation and stating who produced each source and why',
          limits: 'States what missing fiscal records prevent deciding — the absence of fiscal archives to quantify revenue or official density — rather than offering generic caution about incomplete evidence',
          noOverclaim: 'Avoids projecting modern state capacity backward; figures stay as ranges with period and category stated, and inference is marked where the absence of fiscal archives to quantify revenue or official density is concerned',
          tone: 'Adjudicates without caricaturing either model, treating Mauryan officials and provincial communities as historical actors with reasons, without caricature, euphemism, or present-day slogans',
          nextStep: 'Names evidence — seals, coin distribution, site hierarchy — that would help — mapping coin, seal, and settlement hierarchies region by region — with the result that would change the answer stated in advance',
        },
        modelAnswer: {
          steelman: 'The Arthashastra’s detailed administration, punch-marked coinage, royal roads, and empire-wide edicts make centralization plausible and were long read that way. Distance itself is evidence: orders from Pataliputra took weeks to reach Taxila, so discretion on the spot was structural, not a failure.',
          answer: 'But the Arthashastra is layered and later in final form; distances from Pataliputra to Taxila or Karnataka strained premodern communication; provincial capitals and frontier peoples imply differentiated rule. Layered empire explains edict adaptation and rapid fragmentation better. Coin and seal distributions map administrative intensity better than assuming uniform control from Pataliputra to Karnataka.',
          limits: 'Without fiscal archives, revenue extraction and official density cannot be quantified. The concrete limit is the absence of fiscal archives to quantify revenue or official density, so claims depending on it stay provisional and ranged.',
          tone: 'Coordination was real; uniformity is the overclaim. Coin and seal distributions and settlement hierarchies could map actual administrative intensity region by region. Coordination without uniformity is a precise conclusion, not a vague middle position.',
        },
      },
    ],
    map: {
      title: 'Mahajanapadas to Mauryan Empire',
      dateLabel: 'c. 600–232 BCE (schematic)',
      caveat:
        'Edict find-spots mark proclaimed reach, not uniform control; frontier zones were governed differently from the core.',
      places: [
        { name: 'Pataliputra', note: 'Mauryan capital on the Ganga', certainty: 'attested' },
        { name: 'Taxila', note: 'Northwestern provincial capital and trade hub', certainty: 'attested' },
        { name: 'Ujjain', note: 'Western provincial capital in Avanti', certainty: 'attested' },
        { name: 'Kalinga', note: 'Conquered c. 261 BCE; Rock Edict 13 remorse', certainty: 'attested' },
        { name: 'Vaishali', note: 'Vrijji gana-sangha center', certainty: 'attested' },
        { name: 'Karnataka edict sites', note: 'Southern reach of Ashokan inscriptions', certainty: 'attested' },
      ],
      routes: [{ from: 'Pataliputra', to: 'Taxila', note: 'Royal road corridor linking capital and northwest' }],
      refs: [R('thapar-early-india', 'chapters on imperial geography in early states and Mauryan rule, c. 600–200 BCE')],
    },
    timeline: [
      { dateLabel: 'c. 600 BCE', label: 'Mahajanapadas and towns', note: 'Kingdoms, republics, coins, Buddhism and Jainism' },
      { dateLabel: '327–325 BCE', label: 'Alexander in the northwest', note: 'Brief incursion; successor territories follow' },
      { dateLabel: 'c. 321 BCE', label: 'Chandragupta founds Mauryan Empire', note: 'Capital at Pataliputra' },
      { dateLabel: 'c. 261 BCE', label: 'Conquest of Kalinga', note: 'Ashoka’s remorse and dhamma proclamations follow' },
      { dateLabel: 'c. 232 BCE', label: 'Death of Ashoka', note: 'Fragmentation into regional kingdoms within decades' },
    ],
    reading: [
      ['thapar-early-india', 'Mahajanapadas, Mauryas, and the centralization debate'],
      ['coningham-young-archaeology-of-south-asia', 'Inscriptions and material record to 200 CE'],
      ['flood-introduction-to-hinduism', 'Ascetic movements and early Buddhism and Jainism in context'],
      ['murty-classical-library-of-india', 'Scholarly editions of early texts (cite and link)'],
    ],
  }),
  makeUnit({
    id: 'g06',
    sectionId: 'south-asia',
    title: 'Regional kingdoms and Indian Ocean commerce',
    question:
      'How did Gupta, southern Indian, and Sri Lankan societies organize landholding, trade, and religious institutions in a world connected by Indian Ocean commerce?',
    summary:
      'Post-Mauryan regional kingdoms, Satavahanas and Tamilakam, Gupta empire and its land grants, Anuradhapura’s hydraulic kingdom, and monsoon trade linking South Asia to Rome, Southeast Asia, and China, c. 200 BCE–600 CE.',
    entry: {
      invitation:
        'After the Mauryas, South Asia became a world of regional kingdoms — and of ships. Roman gold, Southeast Asian spices, and Chinese silk moved through ports from Gujarat to Tamilakam, while temples and monasteries anchored inland society.',
      whyItMatters:
        'This unit corrects a north-and-empire-only story: southern kingdoms and Sri Lanka had their own statecraft, irrigation, and literature, and Indian Ocean trade made South Asia a hub of the ancient world economy.',
      shortAnswer:
        'From about 200 BCE to 600 CE, South Asia was politically plural. Indo-Greeks, Shakas, and Kushanas ruled in the northwest and Satavahanas in the Deccan. Tamil kingdoms — Chera, Chola, Pandya — held the south. From the 4th century the Gupta Empire ruled the north, and its land grants to brahmanas and temples reshaped agrarian society. Sri Lanka’s Anuradhapura kingdom built great irrigation reservoirs and sustained a Buddhist monastic establishment with royal patronage. Monsoon sailing linked ports such as Bharuch, Muziris, and Arikamedu to Arabia, East Africa, Southeast Asia, and China; Roman coins in southern India attest to trade that Pliny complained drained Roman gold eastward. Buddhism, Jainism, and emerging temple Hinduism competed and coexisted, funded by merchants, guilds, and kings. Sanskrit court culture spread widely, while Tamil Sangam literature preserves a distinct southern voice. Land grants, temple institutions, and trade networks — not empire alone — structured this world.',
      canSay: [
        'Political plurality, not empire, was the norm; Gupta rule coexisted with strong regional kingdoms.',
        'Monsoon trade connected South Asian ports to Rome, Southeast Asia, and China; Roman coins mark the flow.',
        'Land grants and temple and monastic institutions increasingly organized agrarian society.',
      ],
      shouldNotClaim: [
        'That the Gupta period was a uniform “golden age” for all regions and classes — the label reflects court culture and later nostalgia.',
        'That trade made coastal wealth typical of inland agrarian life.',
      ],
      sixtySeconds:
        'Regional kingdoms — Satavahana, Tamil, Gupta, and Sri Lanka’s Anuradhapura — shared a world of monsoon trade, temple and monastery patronage, and growing land grants. Roman gold reached Tamil ports, Sanskrit court culture spread, and Tamil literature flourished alongside it. Plurality and connection, not single empire, define the age.',
      whereThisLands:
        'Land grants and temple-centered society, begun here, become the organizing pattern of the next unit.',
    },
    hours: 5,
    accelerated: false,
    period: { primary: 'P3', secondary: 'P4', dateRange: 'c. 200 BCE–600 CE' },
    prerequisites: ['g05'],
    claims: [
      { id: 'C01', claim: 'Post-Mauryan South Asia was politically plural with strong regional kingdoms.' },
      { id: 'C02', claim: 'Monsoon trade linked South Asian ports to Rome, Southeast Asia, and China.' },
      { id: 'C03', claim: 'Gupta land grants to brahmanas and temples reshaped agrarian relations.' },
      { id: 'C04', claim: 'Tamilakam kingdoms and Sangam literature represent a distinct southern society.' },
      { id: 'C05', claim: 'Anuradhapura combined hydraulic irrigation with Buddhist monastic patronage.' },
      { id: 'C06', claim: 'Buddhism, Jainism, and temple Hinduism competed and coexisted with merchant and royal funding.' },
      { id: 'C07', claim: 'Sanskrit court culture spread while regional languages and literatures persisted.' },
      { id: 'C08', claim: 'Guilds and merchants funded religious institutions and urban life.' },
      { id: 'C09', claim: '“Golden age” labels for the Guptas reflect court culture, not universal experience.' },
    ],
    sections: {
      narrative: [
        B('After the Mauryas, the northwest saw Indo-Greek, Shaka, and Kushana kingdoms linking South Asia to Central Asia and the Silk Roads; Kushana patronage fostered Gandharan Buddhist art blending Hellenistic and Indic forms. The Satavahanas ruled much of the Deccan for centuries, issuing coins, patronizing Buddhist cave monasteries such as Karle and Nasik, and trading through western ports. Regional kingship, not empire, was the durable pattern.', ['C01', 'C06'], [R('thapar-early-india', 'chapters on post-Mauryan kingdoms in regional kingdoms and Indian Ocean trade, c. 200 BCE–600 CE')], 'A plural political world'),
        B('In Tamilakam, Chera, Chola, and Pandya kingdoms contested fertile river deltas and ports. Sangam literature — Tamil poems compiled in later centuries from earlier material — depicts chiefs, bards, war, love, and trade, including Yavana (western) ships bringing gold and wine. Roman coins and amphorae at sites such as Arikamedu and Muziris corroborate maritime exchange, though reading poems as reportage requires the same care as any literary source.', ['C04', 'C02'], [R('thapar-early-india', 'chapters on Tamilakam and Sangam')], 'Tamil kingdoms and ports'),
        B('The Guptas (c. 320–550 CE) built a northern empire from Magadha, celebrated in court poetry and coinage — Samudragupta’s conquests, Chandragupta II’s western expansion, Kalidasa’s plays. Gupta administration relied increasingly on land grants (agrahara) to brahmanas and temples, transferring revenue rights and sometimes judicial authority. Sri Lanka’s Anuradhapura, meanwhile, sustained reservoirs, a great stupa-building tradition, and the Mahavihara monastery under royal patronage.', ['C03', 'C05', 'C07'], [R('thapar-early-india', 'chapters on Guptas and Sri Lanka')], 'Guptas and Anuradhapura'),
      ],
      society: [
        B('Land grants changed agrarian society: donees collected revenue, organized settlement of new land, and mediated between king and village. Historians debate whether this meant feudal fragmentation or an integrative mechanism spreading state and agrarian order into new regions — a debate that continues into the next unit. Either way, temples and brahmana settlements became durable local powers.', ['C03'], [R('thapar-early-india', 'chapters on land grants debate')], 'Grants and local power'),
        B('Religious institutions were economic actors: Buddhist monasteries held land, lent resources, and hosted travelers; Jain merchants funded temples and libraries; Hindu temple worship centered on image and offering, with priests, dancers, and artisans supported by endowments. Inscriptions record donations by women, guilds, and merchants alongside kings — patronage was socially broad, not only royal.', ['C06', 'C08'], [R('flood-introduction-to-hinduism', 'chapters on temple Hinduism emergence')], 'Institutions that held wealth'),
        B('Sri Lanka’s hydraulic society shows a different configuration: kings built and maintained great reservoirs (tanks) such as those feeding Anuradhapura’s rice lands, and the sangha’s monasteries were major landholders. Water management, monastic estates, and royal legitimacy reinforced one another — a pattern distinct from both Gupta grants and Tamil delta kingdoms.', ['C05'], [R('asher-talbot-india-before-europe', 'chapters on Anuradhapura in regional kingdoms and Indian Ocean trade, c. 200 BCE–600 CE')], 'Water, rice, monasteries'),
      ],
      evidence: [
        B('Inscriptions multiply in this period: donative records on cave walls and pillars, copper-plate land grants, royal eulogies (prashasti) such as Samudragupta’s Allahabad pillar. Each genre has interests — eulogies exaggerate conquest, grants perform legal transfer and piety together. Coins, seals, and imported goods (Roman amphorae, rouletted ware) give material checks on textual claims about trade and kingship.', ['C02', 'C03'], [R('thapar-early-india', 'chapters on inscriptions and coins')], 'Grants, eulogies, coins'),
        B('Foreign accounts frame South Asia from outside: Pliny’s complaint about Roman gold flowing east, the Periplus of the Erythraean Sea’s merchant geography, Chinese pilgrims Faxian (5th century) describing Gupta-era Buddhism. Each is valuable and interested — merchant, moralist, pilgrim — and none is a neutral census. Sangam poems likewise reward literary reading before historical extraction.', ['C02', 'C04'], [R('thapar-early-india', 'chapters on foreign accounts in regional kingdoms and Indian Ocean trade, c. 200 BCE–600 CE')], 'Outside observers'),
        B('Archaeology of ports and production — Arikamedu’s warehouses and bead workshops, Kodumanal’s industrial evidence, Sri Lankan reservoir systems — grounds trade and irrigation claims. Preservation favors stone and coin over textiles and grain, so the largest economic sectors remain the least visible, a bias to state whenever trade wealth is celebrated.', ['C02', 'C05'], [R('asher-talbot-india-before-europe', 'chapters on ports and reservoirs')], 'Material checks'),
      ],
      interpretations: [
        B('The Gupta “golden age” — art, literature, mathematics, court refinement — is real as court culture and misleading as social description. Faxian found Buddhism flourishing and untouchability visible; land grants empowered intermediaries; regional kingdoms owed varying allegiance. Historians increasingly periodize by region and institution rather than by one dynasty’s glory.', ['C09', 'C01'], { synthesis: 'Weighs Gupta golden-age claims against regional-plurality readings in Thapar and Asher and Talbot; the combined verdict on patronage, caste, and trade is original to this unit.' }, 'Golden age for whom?'),
        B('Indian Ocean trade is interpreted both as transformative — urbanizing coasts, funding institutions, moving religions — and as a thin luxury layer over agrarian subsistence. The evidence supports both at different scales: ports and monasteries were transformed; most inland villages felt trade indirectly through taxes, crops such as pepper, and demand for craft goods.', ['C02'], [R('wiesner-hanks-cambridge-world-history', 'chapters on Indian Ocean trade')], 'How deep did trade reach?'),
        B('Sanskritization — the spread of Sanskrit court and ritual culture — is read as elite integration across regions, and also as a process local societies adapted or resisted, with Tamil literature and southern temple traditions developing on their own terms. Sri Lankan Buddhism, using Pali, followed yet another path. Cultural unity and regional plurality grew together.', ['C07', 'C04'], { synthesis: 'Weighs Sanskrit-cosmopolis unity against regional plurality in Thapar and Asher and Talbot; the combined judgment is stated here, not in either work.' }, 'One culture or many?'),
      ],
      limits: [
        B('The unit crosses into P4 (to 600 CE) because Gupta decline and regional patterns run past 500; local chronologies — Tamilakam, Sri Lanka, Deccan — do not synchronize with northern dynasties. The northeast and Himalayan regions remain thinly documented, and Sri Lankan chronicles, composed later, need the same stratigraphic care as other texts.', ['C01'], [R('thapar-early-india', 'chapters on chronology in regional kingdoms and Indian Ocean trade, c. 200 BCE–600 CE')], 'Chronology note'),
        B('Trade volumes, population, and living standards cannot be quantified reliably; Roman coin finds show direction of flow, not totals. What is strong: political plurality, institutional growth, maritime connection. What is weak: how prosperity and power were distributed within societies. Coin hoards and port finds can show that gold moved east and goods moved west, but they cannot reconstruct annual volumes, prices, or how gains were divided among merchants, kings, and producers.', ['C02', 'C09'], [R('thapar-early-india', 'chapters on evidence limits for regional kingdoms and Indian Ocean trade, c. 200 BCE–600 CE')], 'Honest limits'),
      ],
    },
    cards: [
      { id: 'g06-card-1', front: 'What political pattern followed the Mauryas?', back: 'Durable regional kingdoms — Indo-Greek and Shaka and Kushana northwest, Satavahana Deccan, Tamil south — with empire the exception.', claimIds: ['C01'], refs: [R('thapar-early-india', 'chapters on regional kingdoms in regional kingdoms and Indian Ocean trade, c. 200 BCE–600 CE')] },
      { id: 'g06-card-2', front: 'What evidence shows Roman trade with southern India?', back: 'Roman coins and amphorae at ports such as Arikamedu and Muziris, Sangam references to Yavana ships, and Pliny’s complaint about gold outflow.', claimIds: ['C02'], refs: [R('thapar-early-india', 'chapters on Roman trade in regional kingdoms and Indian Ocean trade, c. 200 BCE–600 CE')] },
      { id: 'g06-card-3', front: 'What did Gupta land grants transfer?', back: 'Revenue rights, and sometimes judicial authority, to brahmanas and temples — creating durable local intermediaries.', claimIds: ['C03'], refs: [R('thapar-early-india', 'chapters on grants in regional kingdoms and Indian Ocean trade, c. 200 BCE–600 CE')] },
      { id: 'g06-card-4', front: 'How did Anuradhapura organize water and religion?', back: 'Royal reservoirs irrigated rice lands while Buddhist monasteries held estates; hydraulic works, sangha, and kingship reinforced each other.', claimIds: ['C05'], refs: [R('asher-talbot-india-before-europe', 'chapters on Anuradhapura in regional kingdoms and Indian Ocean trade, c. 200 BCE–600 CE')] },
      { id: 'g06-card-5', front: 'Why is “Gupta golden age” a problematic label?', back: 'It describes court culture, not all regions and classes; untouchability, intermediaries, and regional plurality complicate the picture.', claimIds: ['C09'], refs: [R('thapar-early-india', 'chapters on golden age in regional kingdoms and Indian Ocean trade, c. 200 BCE–600 CE')] },
      { id: 'g06-card-6', front: 'Who funded religious institutions besides kings?', back: 'Merchants, guilds, women donors, and artisans — inscriptions record socially broad patronage.', claimIds: ['C08', 'C06'], refs: [R('thapar-early-india', 'chapters on donations in regional kingdoms and Indian Ocean trade, c. 200 BCE–600 CE')] },
      { id: 'g06-card-7', front: 'What is Sangam literature, and how should it be read?', back: 'Tamil poems compiled later from earlier material depicting chiefs, war, love, and trade — literary sources requiring care, corroborated partly by archaeology.', claimIds: ['C04'], refs: [R('thapar-early-india', 'chapters on Sangam in regional kingdoms and Indian Ocean trade, c. 200 BCE–600 CE')] },
      { id: 'g06-card-8', front: 'How did Sanskrit culture and regional cultures relate?', back: 'Sanskrit court and ritual culture spread and integrated elites while Tamil, Pali Buddhist, and other regional traditions developed on their own terms.', claimIds: ['C07'], refs: [R('thapar-early-india', 'chapters on Sanskritization in regional kingdoms and Indian Ocean trade, c. 200 BCE–600 CE')] },
    ],
    quiz: [
      { id: 'g06-q1', question: 'Post-Mauryan South Asia is best described as…', options: ['one continuous empire ruling the whole subcontinent', 'ruled from Sri Lanka by Anuradhapura kings collecting mainland tribute', 'politically plural regional kingdoms', 'without towns, coinage, or long-distance trade'], correct: 2, explanation: 'Regional kingdoms were the norm; Gupta empire coexisted with strong neighbors.', claimIds: ['C01'], refs: [R('thapar-early-india', 'chapters on plurality in regional kingdoms and Indian Ocean trade, c. 200 BCE–600 CE')] },
      { id: 'g06-q2', question: 'Roman coins in Tamilakam primarily attest to…', options: ['Roman conquest of the Tamil south and annexation as a province', 'a shared currency union between Roman Egypt and Tamil kingdoms', 'Tamil colonization of Roman ports', 'maritime trade bringing gold eastward'], correct: 3, explanation: 'Coins, amphorae, and texts show trade flows, not conquest or union.', claimIds: ['C02'], refs: [R('thapar-early-india', 'chapters on trade in regional kingdoms and Indian Ocean trade, c. 200 BCE–600 CE')] },
      { id: 'g06-q3', question: 'Land grants to temples and brahmanas tended to…', options: ['create durable local powers collecting revenue mediating between kings', 'abolish local intermediaries and tax villages directly from the capital', 'transfer granted land to foreign merchants', 'end agriculture in granted areas'], correct: 0, explanation: 'Donees collected revenue and mediated between king and village.', claimIds: ['C03'], refs: [R('thapar-early-india', 'chapters on grants in regional kingdoms and Indian Ocean trade, c. 200 BCE–600 CE')] },
      { id: 'g06-q4', question: 'Anuradhapura’s distinctiveness lay in…', options: ['Greek city planning imposed after Alexander’s campaigns', 'reservoir irrigation with monastic estates', 'desert caravan trade linking the island to Arabia and East Africa', 'absence of Buddhism, with Hindu temples monopolizing royal patronage'], correct: 1, explanation: 'Hydraulic works and sangha landholding structured the kingdom.', claimIds: ['C05'], refs: [R('asher-talbot-india-before-europe', 'chapters on Anuradhapura in regional kingdoms and Indian Ocean trade, c. 200 BCE–600 CE')] },
      { id: 'g06-q5', question: 'The “golden age” label for the Guptas is criticized because it…', options: ['was invented by the Chinese pilgrim Faxian to flatter Gupta kings', 'ignores Tamil literature', 'generalizes court culture to all society', 'denies that Gupta art and coinage show any court patronage'], correct: 2, explanation: 'Court refinement coexisted with hierarchy and regional plurality.', claimIds: ['C09'], refs: [R('thapar-early-india', 'chapters on golden age in regional kingdoms and Indian Ocean trade, c. 200 BCE–600 CE')] },
      { id: 'g06-q6', question: 'Donative inscriptions show patronage was…', options: ['exclusively royal, with kings funding every cave and temple donation', 'forbidden to non-brahmanas by law codes enforced across kingdoms', 'only in Sanskrit, since regional languages were never inscribed', 'socially broad — merchants, guilds, women, and artisans funding caves'], correct: 3, explanation: 'Cave and temple donations record many social groups funding institutions.', claimIds: ['C08'], refs: [R('thapar-early-india', 'chapters on donations in regional kingdoms and Indian Ocean trade, c. 200 BCE–600 CE')] },
    ],
    prompts: [
      {
        id: 'g06-p1',
        title: 'Cross-region comparison: Indian Ocean ports and Southeast Asian exchange',
        promptKind: 'cross-region',
        scenario:
          'Compare South Asian ports (Bharuch, Muziris, Arikamedu) with their Southeast Asian trading partners in the same centuries. How did monsoon rhythms, goods, religions, and political forms shape exchange, and what does “Indianization” get right and wrong as a description?',
        clarifying: ['Who carried goods, and who taxed or protected them?', 'What moved besides commodities — scripts, rituals, technologies?'],
        outline: ['Sketch monsoon trade mechanics', 'Compare port polities on both sides', 'Trace religious and cultural transmission', 'Evaluate “Indianization” as a term', 'Draw comparative conclusions'],
        claimIds: ['C02', 'C06', 'C07'],
        refs: [R('wiesner-hanks-cambridge-world-history', 'chapters on Indian Ocean world')],
        rubricSourceIds: ['thapar-early-india', 'wiesner-hanks-cambridge-world-history'],
        criteria: {
          steelman: 'States the strongest case for “Indianization” before critiquing it — full credit states the Indianization reading of Southeast Asian Indic forms in terms its proponents would recognise, with its best evidence named',
          concession: 'Concedes real transmission of scripts, religions, and court forms, specifically perished textile and grain cargoes and merchant voices filtered through foreign observers, and lets that concession narrow the conclusion rather than decorating it',
          answer: 'Compares ports, goods, and polities across the ocean symmetrically, carried by monsoon sailing, port exports and imports, and Southeast Asian inscriptions rather than by general claims about the period',
          sources: 'Uses material evidence and texts from both sides, tying each load-bearing claim to monsoon sailing, port exports and imports, and Southeast Asian inscriptions and stating who produced each source and why',
          limits: 'Notes perishable cargoes and missing merchant archives — perished textile and grain cargoes and merchant voices filtered through foreign observers — rather than offering generic caution about incomplete evidence',
          noOverclaim: 'Avoids one-way civilizing narratives; figures stay as ranges with period and category stated, and inference is marked where perished textile and grain cargoes and merchant voices filtered through foreign observers is concerned',
          tone: 'Treats Southeast Asian societies as agents, not recipients, treating South and Southeast Asian merchants and courts as historical actors with reasons, without caricature, euphemism, or present-day slogans',
          nextStep: 'Names a comparison the next units can extend — comparison of Southeast Asian inscriptions with South Asian port evidence — with the result that would change the answer stated in advance',
        },
        modelAnswer: {
          steelman: 'Sanskrit inscriptions, Hindu and Buddhist institutions, and Indic court forms across Southeast Asia make “Indianization” descriptively tempting. Indic forms in Southeast Asia are extensive enough that any account minimising South Asian influence would also distort.',
          answer: 'Monsoon sailing structured a shared calendar; South Asian ports exported textiles, beads, and spices and imported gold, tin, and aromatics. Southeast Asian polities selected and transformed Indic forms for local legitimacy — adoption with agency, not colonization, for which evidence is lacking. Southeast Asian inscriptions and local adaptation show agency: Indic forms were selected for local legitimacy, not simply received.',
          limits: 'Textiles and grain cargoes perish; merchant voices survive mainly through foreign observers. The concrete limit is perished textile and grain cargoes and merchant voices filtered through foreign observers, so claims depending on it stay provisional and ranged.',
          tone: 'Exchange was mutual and transformative on both shores. The comparison sets up later Chola maritime activity and its different, more coercive character. Adoption with agency credits Southeast Asian courts as choosers, not recipients.',
        },
      },
      {
        id: 'g06-p2',
        title: 'Conflicting interpretations: land grants — feudal fragmentation or integration?',
        promptKind: 'conflicting-interpretations',
        scenario:
          'Gupta-era land grants are read either as feudal devolution weakening the state or as integration spreading agrarian order and state presence. Evaluate both readings against grant inscriptions, settlement evidence, and regional variation.',
        clarifying: ['What rights exactly did grants transfer?', 'Do grants cluster in core or frontier regions?'],
        outline: ['State both interpretations fairly', 'Examine grant terms in inscriptions', 'Check settlement and regional patterns', 'Assess state capacity implications', 'Reach a weighted judgment'],
        claimIds: ['C03', 'C01'],
        refs: [R('thapar-early-india', 'chapters on grants debate in regional kingdoms and Indian Ocean trade, c. 200 BCE–600 CE')],
        rubricSourceIds: ['thapar-early-india', 'asher-talbot-india-before-europe'],
        criteria: {
          steelman: 'Presents the feudalism reading at full strength — full credit states the feudal-fragmentation reading of land grants in terms its proponents would recognise, with its best evidence named',
          concession: 'Concedes grants created intermediaries with local power, specifically disproportionate copper-plate survival and undocumented enforcement, and lets that concession narrow the conclusion rather than decorating it',
          answer: 'Tests both readings against grant terms and settlement patterns, carried by grant density, settlement archaeology, and copper-plate terms by region rather than by general claims about the period',
          sources: 'Uses inscriptions as legal-performative documents, not neutral reports, tying each load-bearing claim to grant density, settlement archaeology, and copper-plate terms by region and stating who produced each source and why',
          limits: 'Notes survival bias toward copper-plate grants — disproportionate copper-plate survival and undocumented enforcement — rather than offering generic caution about incomplete evidence',
          noOverclaim: 'Avoids importing European feudalism wholesale; figures stay as ranges with period and category stated, and inference is marked where disproportionate copper-plate survival and undocumented enforcement is concerned',
          tone: 'Adjudicates a long-running debate even-handedly, treating kings, donees, and cultivating villages as historical actors with reasons, without caricature, euphemism, or present-day slogans',
          nextStep: 'Names regional evidence that would discriminate further — comparing grant density with settlement expansion in core and frontier regions — with the result that would change the answer stated in advance',
        },
        modelAnswer: {
          steelman: 'Grants alienated revenue and jurisdiction, multiplied intermediaries, and coincided with imperial fragmentation — a feudal reading has chronological plausibility. The chronological coincidence with imperial fragmentation is real, which is why the feudal reading cannot be dismissed by definition.',
          answer: 'Yet grants also settled new land, tied frontier regions to court culture, and kept kings as grantors whose authority the plates proclaim. In core regions they may have devolved power; in expanding agrarian zones they integrated. Region and period decide which effect dominated. Grant density compared with settlement archaeology, region by region, separates devolution in core areas from integration on agrarian frontiers.',
          limits: 'Copper plates survive disproportionately; oral and perishable arrangements are lost, and enforcement is rarely documented. The concrete limit is disproportionate copper-plate survival and undocumented enforcement, so claims depending on it stay provisional and ranged.',
          tone: 'Neither label fits everywhere — that is the finding. Comparing grant density with settlement archaeology region by region would sharpen it. Region and period decide the verdict, so neither label is applied to the whole subcontinent.',
        },
      },
    ],
    map: {
      title: 'Regional kingdoms and monsoon trade',
      dateLabel: 'c. 200 BCE–600 CE (schematic)',
      caveat:
        'Kingdom extents shifted constantly; routes show monsoon sailing corridors, not fixed lanes or political control of the sea.',
      places: [
        { name: 'Bharuch', note: 'Western port on the Narmada', certainty: 'attested' },
        { name: 'Muziris', note: 'Malabar coast port of Roman trade', certainty: 'approximate' },
        { name: 'Arikamedu', note: 'Coromandel port with Roman material', certainty: 'attested' },
        { name: 'Pataliputra', note: 'Gupta imperial capital region', certainty: 'attested' },
        { name: 'Anuradhapura', note: 'Sri Lankan hydraulic and monastic capital', certainty: 'attested' },
        { name: 'Taxila / Gandhara', note: 'Northwestern kingdoms and Buddhist art', certainty: 'attested' },
      ],
      routes: [
        { from: 'Malabar ports', to: 'Arabia and East Africa', note: 'Monsoon sailing westward with spices and textiles' },
        { from: 'Coromandel ports', to: 'Southeast Asia', note: 'Exchange of goods, scripts, and religions' },
      ],
      refs: [R('thapar-early-india', 'chapters on trade geography in regional kingdoms and Indian Ocean trade, c. 200 BCE–600 CE')],
    },
    timeline: [
      { dateLabel: 'c. 200 BCE–200 CE', label: 'Regional kingdoms and trade expansion', note: 'Satavahanas, Tamil kingdoms, Roman trade' },
      { dateLabel: '1st–3rd c. CE', label: 'Kushana northwest', note: 'Silk Road links, Gandharan Buddhist art' },
      { dateLabel: 'c. 320 CE', label: 'Gupta Empire rises', note: 'Northern empire, land grants expand' },
      { dateLabel: '5th c. CE', label: 'Faxian visits India', note: 'Chinese pilgrim describes Buddhist institutions' },
      { dateLabel: 'c. 550 CE', label: 'Gupta decline', note: 'Regional kingdoms reassert; temple society deepens' },
    ],
    reading: [
      ['thapar-early-india', 'Regional kingdoms, Guptas, grants, and trade debates'],
      ['asher-talbot-india-before-europe', 'Regional societies before European rule, opening chapters'],
      ['wiesner-hanks-cambridge-world-history', 'Indian Ocean in global frame'],
      ['openstax-world-history-volume-1', 'Open textbook orientation (cite and link only)'],
    ],
  }),
  makeUnit({
    id: 'g07',
    sectionId: 'south-asia',
    title: 'Agrarian expansion and temple-centered societies',
    question:
      'How did land grants, labor obligations, and temple institutions reorganize agrarian society and regional kingship between about 600 and 1000 CE?',
    summary:
      'Early medieval regional kingdoms — Harsha, Gurjara-Pratiharas, Rashtrakutas, Pallavas — agrarian expansion into forests and dry zones, caste and village assemblies, and temples as economic and political centers.',
    entry: {
      invitation:
        'Between 600 and 1000, South Asia filled with regional kingdoms and great temples. Kings granted villages to brahmanas and temples, forests became fields, and temple towns anchored trade, craft, and worship.',
      whyItMatters:
        'This agrarian-temple order shaped South Asian society for a millennium: caste, village institutions, and temple economies formed here. It also tests the “feudalism” debate with concrete institutions rather than labels.',
      shortAnswer:
        'After the Guptas, regional kingdoms competed across the subcontinent: Harsha in the north, Gurjara-Pratiharas, Palas in Bengal, Rashtrakutas in the Deccan, and Pallavas in the Tamil south, among many others. Kings legitimated rule through temple building, land grants, and court culture in Sanskrit and regional languages. Grants to brahmanas and temples, recorded on copper plates, transferred revenue and often authority over villages, encouraging settlement of forest and dry lands and integrating new peoples — often as ranked caste groups — into agrarian society. Temples became landlords, employers, banks, and festival centers; village assemblies (sabha, ur) managed irrigation, taxes, and disputes, with membership and power varying by region and caste. Labor obligations, tenancy, and hereditary occupations structured rural life, and women’s property and temple roles appear in inscriptions alongside patriarchal norms. Buddhism declined in most of the subcontinent while temple Hinduism and Jainism flourished regionally, and Arab trade and Sindh’s conquest in 712 connected the west coast to the Islamic world.',
      canSay: [
        'Regional kingdoms used temples, grants, and court culture to legitimate rule and expand agrarian settlement.',
        'Temples functioned as landlords, employers, and credit and festival centers, not only places of worship.',
        'Village assemblies managed irrigation and disputes, with power structured by caste and region.',
      ],
      shouldNotClaim: [
        'That this was simply “feudalism” on the European model — obligations and tenures differed and are debated.',
        'That caste was static or uniform; new groups were incorporated and rankings contested regionally.',
      ],
      sixtySeconds:
        'Regional kings expanded farming into forests and dry zones through land grants to brahmanas and temples. Temples became economic centers, village assemblies ran irrigation and disputes, and caste incorporated new groups into ranked agrarian society. Buddhism faded in most regions as temple Hinduism flourished, while Arab trade linked the west coast outward.',
      whereThisLands:
        'The temple-agrarian order reaches elaborate forms under the Cholas and Palas in the next unit.',
    },
    hours: 5,
    accelerated: true,
    period: { primary: 'P4', dateRange: 'c. 600–1000 CE' },
    prerequisites: [],
    claims: [
      { id: 'C01', claim: 'Regional kingdoms competed; kingship legitimated through temples, grants, court culture.' },
      { id: 'C02', claim: 'Land grants encouraged agrarian expansion into forest and dry lands.' },
      { id: 'C03', claim: 'Temples acted as landlords, employers, credit and festival centers.' },
      { id: 'C04', claim: 'Village assemblies managed irrigation, taxes, and disputes with caste-structured power.' },
      { id: 'C05', claim: 'New peoples were incorporated into agrarian society as ranked caste groups.' },
      { id: 'C06', claim: 'Labor obligations, tenancy, and hereditary occupations structured rural life.' },
      { id: 'C07', claim: 'Buddhism declined in most regions; temple Hinduism and Jainism flourished.' },
      { id: 'C08', claim: 'Arab conquest of Sindh (712) and west-coast trade linked South Asia to Islamic world.' },
      { id: 'C09', claim: 'Regional languages and literatures grew alongside Sanskrit court culture.' },
    ],
    sections: {
      narrative: [
        B('Harsha (r. 606–647) briefly reunited much of the north and hosted the Chinese pilgrim Xuanzang, whose account describes kingdoms, monasteries, and towns in unusual detail. After him, Gurjara-Pratiharas in the west, Palas in Bengal and Bihar, and Rashtrakutas in the Deccan contested the Gangetic plain and trade routes for two centuries. In the south, Pallavas built early stone temples at Mamallapuram and Kanchipuram, ports and court culture facing the Bay of Bengal.', ['C01', 'C09'], [R('thapar-early-india', 'chapters on early medieval kingdoms')], 'Competing regional kingdoms'),
        B('Agrarian expansion was the era’s engine: grants of villages and waste land to brahmanas, temples, and officials, recorded in copper-plate charters, rewarded service and piety while bringing forest, dry, and tribal lands under plough and tax. Irrigation — tanks in the south, wells and channels elsewhere — extended cultivation. New settlements received ranked places in caste order, and forest peoples were drawn, willingly or under pressure, into agrarian society.', ['C02', 'C05'], [R('asher-talbot-india-before-europe', 'chapters on agrarian expansion in agrarian and temple societies, c. 600–1000 CE')], 'Forests into fields'),
        B('On the western edge, Arab armies conquered Sindh in 712, establishing Muslim rule in the Indus delta, while Arab and Persian merchants traded at Gujarat and Malabar ports where local rulers protected foreign communities. Islam arrived in South Asia through both conquest in the northwest and commerce on the coasts — two distinct processes with different social consequences.', ['C08'], [R('new-cambridge-history-of-islam', 'chapters on Islam in South Asia')], 'Sindh and the coasts'),
      ],
      society: [
        B('Temples anchored this society. A great temple held endowed villages, employed priests, dancers, musicians, artisans, and laborers, lent grain and money, stored wealth, and staged festivals redistributing food and prestige. Temple towns attracted markets and craft production. Devotion (bhakti), developing in Tamil country through Alvar and Nayanar poet-saints, gave religious life an emotional, sometimes caste-critical voice that institutions then housed and disciplined.', ['C03', 'C07'], [R('flood-introduction-to-hinduism', 'chapters on bhakti and temple religion')], 'Temple as institution'),
        B('Village assemblies — sabha in brahmana villages, ur in others, nagaram for merchants — managed tanks, allocated water, collected dues, and settled disputes. Inscriptions, especially Tamil ones, detail committee selection, qualifications, and fines, revealing sophisticated local governance that was also exclusionary: property, caste, and gender structured who could sit and decide.', ['C04'], [R('asher-talbot-india-before-europe', 'chapters on village assemblies in agrarian and temple societies, c. 600–1000 CE')], 'Assemblies and exclusion'),
        B('Rural labor ranged from peasant proprietors to tenants, sharecroppers, hereditary service castes, and bonded laborers, with obligations in grain, labor, and dues recorded in grants. Women appear as donors, temple servants, and property holders in inscriptions, within norms that restricted their autonomy — evidence that must be read for both presence and constraint. Hereditary occupation hardened, but mobility and contestation never disappeared.', ['C06'], [R('thapar-early-india', 'chapters on rural society in agrarian and temple societies, c. 600–1000 CE')], 'Labor and obligation'),
      ],
      evidence: [
        B('Copper-plate grants are the core dossier: they name donor, donee, boundaries, revenues, immunities, and curses on violators, in Sanskrit and regional languages. They perform legal transfer and royal piety simultaneously, and their survival favors donees who kept plates. Temple inscriptions record donations, sales, assembly decisions, and prices — an epigraphic archive unmatched in density for the Tamil south.', ['C02', 'C04'], [R('asher-talbot-india-before-europe', 'chapters on epigraphy in agrarian and temple societies, c. 600–1000 CE')], 'Plates and temple walls'),
        B('Xuanzang’s travel account, Arab geographies, and later chronicles supply outside views with their own agendas. Temple architecture itself is evidence: scale, iconography, and building sequences show resources and ideology, though attributing a temple to a single royal intention ignores priests, donors, and artisans. Settlement archaeology tracks agrarian expansion where texts only claim it.', ['C01', 'C03'], [R('thapar-early-india', 'chapters on pilgrims and temples')], 'Travelers and buildings'),
        B('Buddhism’s decline is documented negatively — fewer donations, monasteries converted or abandoned, pilgrims reporting decay — alongside Pala patronage in the east where it flourished longer. Explaining decline requires weighing patronage shifts, competition from temple Hinduism and Jainism, and later invasions, rather than a single cause; regional timing differed sharply.', ['C07'], [R('thapar-early-india', 'chapters on Buddhism decline in agrarian and temple societies, c. 600–1000 CE')], 'Reading decline'),
      ],
      interpretations: [
        B('The feudalism debate continues: grants, intermediaries, and labor obligations resemble feudal devolution to some historians; others stress agrarian expansion, integration of new regions, and kings who remained grantors and arbiters. Current work often replaces the label with specific mechanisms — grant, temple, assembly, caste incorporation — whose effects varied by region.', ['C02', 'C06'], { synthesis: 'Weighs feudalism models of land grants against integrative-polity readings in Thapar and Asher and Talbot; the judgment that grants built states as much as they fragmented them combines both.' }, 'Feudal or integrative?'),
        B('Caste formation is interpreted as top-down imposition of varna ideology, as bottom-up incorporation of groups seeking ranked places, and as both in sequence. Grant charters creating brahmana villages in new areas, and tribal groups acquiring caste identities, support a process model: hierarchy expanded by including, not only excluding.', ['C05'], { synthesis: 'Weighs grant-driven caste expansion against occupational and devotional routes in Thapar and Flood; the combined account is this unit’s.' }, 'How caste expanded'),
        B('Temple-centered society is read as religious revival, as political economy in sacred form, and as both. Bhakti’s caste-critical verses complicate purely institutional readings, while temple wealth and labor obligations complicate purely devotional ones. The strongest accounts hold devotion and political economy together without reducing either.', ['C03', 'C07'], [R('flood-introduction-to-hinduism', 'chapters on bhakti interpretations in agrarian and temple societies, c. 600–1000 CE')], 'Devotion and political economy'),
      ],
      limits: [
        B('P4 spans 500–1500; this unit takes 600–1000, with regional chronologies — Tamil temple society earlier, Bengal Pala Buddhism later — out of step with any single frame. Himalayan, northeastern, and Sri Lankan histories run on related but distinct tracks that this unit touches only at the edges.', ['C01'], [R('thapar-early-india', 'chapters on chronology in agrarian and temple societies, c. 600–1000 CE')], 'Chronology note'),
        B('Grant inscriptions over-represent donees and kings; tenants, laborers, and forest peoples appear as categories, not voices. Yields, population, and tax burdens are rarely quantifiable. Strong claims concern institutions and expansion; weak claims concern lived experience at the bottom of the agrarian order. Copper plates record what donors gave and officials claimed, rarely what cultivators ate, owed, or resisted.', ['C06'], [R('asher-talbot-india-before-europe', 'chapters on evidence limits for agrarian and temple societies, c. 600–1000 CE')], 'Honest limits'),
      ],
    },
    cards: [
      { id: 'g07-card-1', front: 'How did regional kings legitimate rule c. 600–1000?', back: 'Temple building, land grants to brahmanas and temples, and Sanskrit and regional court culture, amid competition among Pratiharas, Palas, Rashtrakutas, Pallavas.', claimIds: ['C01', 'C09'], refs: [R('thapar-early-india', 'chapters on kingship in agrarian and temple societies, c. 600–1000 CE')] },
      { id: 'g07-card-2', front: 'What did land grants accomplish beyond piety?', back: 'They rewarded service, settled forest and dry lands, extended taxation, and incorporated new peoples as ranked caste groups.', claimIds: ['C02', 'C05'], refs: [R('asher-talbot-india-before-europe', 'chapters on grants in agrarian and temple societies, c. 600–1000 CE')] },
      { id: 'g07-card-3', front: 'Name four economic functions of a great temple.', back: 'Landlord of endowed villages, employer, lender of grain and money, and festival and market center redistributing food and prestige.', claimIds: ['C03'], refs: [R('flood-introduction-to-hinduism', 'chapters on temples in agrarian and temple societies, c. 600–1000 CE')] },
      { id: 'g07-card-4', front: 'What did village assemblies do, and who was excluded?', back: 'Sabha and ur managed irrigation, dues, and disputes; property, caste, and gender structured membership and power.', claimIds: ['C04'], refs: [R('asher-talbot-india-before-europe', 'chapters on assemblies in agrarian and temple societies, c. 600–1000 CE')] },
      { id: 'g07-card-5', front: 'How did Islam first reach South Asia?', back: 'By conquest in Sindh (712) and by Arab and Persian commerce at Gujarat and Malabar ports — distinct processes.', claimIds: ['C08'], refs: [R('new-cambridge-history-of-islam', 'chapters on Sindh and coasts')] },
      { id: 'g07-card-6', front: 'Why did Buddhism decline in most regions?', back: 'Patronage shifts, competition from temple Hinduism and Jainism, and regional factors; it flourished longer under the Palas — no single cause.', claimIds: ['C07'], refs: [R('thapar-early-india', 'chapters on decline in agrarian and temple societies, c. 600–1000 CE')] },
      { id: 'g07-card-7', front: 'What is bhakti, and why does it complicate institutional readings?', back: 'Devotional religion of poet-saints, sometimes caste-critical, later housed by temples — devotion and political economy together.', claimIds: ['C07', 'C03'], refs: [R('flood-introduction-to-hinduism', 'chapters on bhakti in agrarian and temple societies, c. 600–1000 CE')] },
      { id: 'g07-card-8', front: 'What does a copper-plate grant record?', back: 'Donor, donee, boundaries, revenues, immunities, and curses — performing legal transfer and royal piety at once.', claimIds: ['C02'], refs: [R('asher-talbot-india-before-europe', 'chapters on charters in agrarian and temple societies, c. 600–1000 CE')] },
    ],
    quiz: [
      { id: 'g07-q1', question: 'Land grants in this period primarily served to…', options: ['reward service and piety and expand agrarian settlement', 'transfer village land to Roman merchants', 'abolish caste ranking by granting land equally to all cultivators', 'end agriculture on granted land and reserve it for royal hunting'], correct: 0, explanation: 'Grants settled new land, extended taxation, and incorporated groups into ranked society.', claimIds: ['C02', 'C05'], refs: [R('asher-talbot-india-before-europe', 'chapters on grants in agrarian and temple societies, c. 600–1000 CE')] },
      { id: 'g07-q2', question: 'A great temple functioned as…', options: ['only a place of worship, closed to economic and social activity', 'landlord, employer, lender, and festival center', 'a military fortress exclusively', 'a royal mint only, striking coins'], correct: 1, explanation: 'Temples held villages, employed many, lent resources, and staged redistributive festivals.', claimIds: ['C03'], refs: [R('flood-introduction-to-hinduism', 'chapters on temples in agrarian and temple societies, c. 600–1000 CE')] },
      { id: 'g07-q3', question: 'Village assemblies such as the sabha…', options: ['were elected by universal suffrage of all adult village residents', 'collected taxes for Arab rulers governing from Sindh and Multan', 'managed irrigation and disputes with caste-structured membership', 'existed only in cities, where merchants governed market quarters'], correct: 2, explanation: 'Assemblies governed locally but exclusion by caste, property, and gender structured power.', claimIds: ['C04'], refs: [R('asher-talbot-india-before-europe', 'chapters on assemblies in agrarian and temple societies, c. 600–1000 CE')] },
      { id: 'g07-q4', question: 'Islam reached South Asia in this period through…', options: ['Mongol invasion through the Khyber Pass', 'Chola conquest of Arabia bringing Islam back to the Tamil coast', 'British missions introducing Islam to port cities under Company rule', 'conquest of Sindh and coastal commerce linking the west coast'], correct: 3, explanation: 'Sindh 712 and Arab and Persian port trade were the two early routes.', claimIds: ['C08'], refs: [R('new-cambridge-history-of-islam', 'chapters on early Islam in agrarian and temple societies, c. 600–1000 CE')] },
      { id: 'g07-q5', question: 'Calling this order “feudal” is debated because…', options: ['obligations differed from Europe and grants also integrated new regions', 'grants of land never existed and kings taxed villages directly', 'temples held no land depended entirely on daily offerings', 'kings had no armies and relied wholly on temple militias'], correct: 0, explanation: 'Mechanisms varied regionally; the European label fits imperfectly.', claimIds: ['C02', 'C06'], refs: [R('thapar-early-india', 'chapters on feudalism in agrarian and temple societies, c. 600–1000 CE')] },
      { id: 'g07-q6', question: 'Xuanzang’s account is valuable because he…', options: ['led Arab armies into Sindh and negotiated its surrender terms', 'described kingdoms and monasteries as a 7th-century pilgrim-observer', 'wrote the copper-plate grants recording Harsha’s land donations', 'ruled Harsha’s empire as regent during the king’s pilgrimages'], correct: 1, explanation: 'His pilgrim account details Harsha-era society, with his own Buddhist agenda.', claimIds: ['C01'], refs: [R('thapar-early-india', 'chapters on Xuanzang in agrarian and temple societies, c. 600–1000 CE')] },
    ],
    prompts: [
      {
        id: 'g07-p1',
        title: 'Sources under unequal power: reading a copper-plate grant',
        promptKind: 'unequal-power',
        scenario:
          'A copper plate grants a village to brahmanas, listing revenues, immunities, labor obligations of residents, and curses on violators. Analyze whose interests the document serves, what it reveals about people who did not write it, and how you would corroborate its picture of village life.',
        clarifying: ['Who kept the plate, and why does survival bias the archive?', 'Which residents appear, and in what roles?'],
        outline: ['Identify parties and interests', 'Extract obligations and immunities', 'Infer non-writers’ position cautiously', 'Seek corroboration in inscriptions and archaeology', 'State limits of grant evidence'],
        claimIds: ['C02', 'C06', 'C04'],
        refs: [R('asher-talbot-india-before-europe', 'chapters on grant charters in agrarian and temple societies, c. 600–1000 CE')],
        rubricSourceIds: ['asher-talbot-india-before-europe', 'thapar-early-india'],
        criteria: {
          steelman: 'States what grants reliably establish before critiquing them — full credit states the legal-instrument reading of copper-plate charters in terms its proponents would recognise, with its best evidence named',
          concession: 'Concedes their precision on boundaries, revenues, and terms, specifically survival bias toward donees’ plates and vanished failed or revoked grants, and lets that concession narrow the conclusion rather than decorating it',
          answer: 'Analyzes interests, obligations, and non-writers’ visibility, carried by charter boundaries and immunities, temple dispute inscriptions, and settlement remains rather than by general claims about the period',
          sources: 'Corroborates with temple inscriptions and settlement evidence, tying each load-bearing claim to charter boundaries and immunities, temple dispute inscriptions, and settlement remains and stating who produced each source and why',
          limits: 'Names survival bias toward donees’ archives — survival bias toward donees’ plates and vanished failed or revoked grants — rather than offering generic caution about incomplete evidence',
          noOverclaim: 'Avoids treating charter claims as enforced reality everywhere; figures stay as ranges with period and category stated, and inference is marked where survival bias toward donees’ plates and vanished failed or revoked grants is concerned',
          tone: 'Reads a legal-pious document critically and fairly, treating donors, donees, and village residents as historical actors with reasons, without caricature, euphemism, or present-day slogans',
          nextStep: 'Proposes a specific corroborating test — comparing granted-village boundaries with tank and settlement remains — with the result that would change the answer stated in advance',
        },
        modelAnswer: {
          steelman: 'Grants are precise legal instruments: boundaries, revenues, and immunities were meant to be enforceable, and curses show donors expected challenge. Curses against violators show donors expected contest, which itself tells us grants were not self-enforcing.',
          answer: 'They serve king and donee: legitimacy and income. Residents appear as revenue and labor categories; their consent is unrecorded. Corroboration comes from temple inscriptions recording disputes, sales, and assembly decisions, and from settlement archaeology showing whether granted land was actually brought under cultivation. Temple inscriptions recording disputes, sales, and assembly decisions corroborate or contradict charter terms at village level.',
          limits: 'Plates survive because donees kept them; failed or revoked grants vanish, and enforcement at village level is rarely documented. The concrete limit is survival bias toward donees’ plates and vanished failed or revoked grants, so claims depending on it stay provisional and ranged.',
          tone: 'The charter is both evidence and instrument of power — read it as both. Test: compare granted-village boundaries with tank and settlement remains on the ground. Residents appear in the record mainly as revenue categories; that silence is treated as a finding, not filled with invention.',
        },
      },
      {
        id: 'g07-p2',
        title: 'Conflicting interpretations: temple-centered society — devotion or political economy?',
        promptKind: 'conflicting-interpretations',
        scenario:
          'Two readings of temple-centered society compete: religious revival centered on bhakti devotion, and political economy in sacred form. Evaluate each against temple endowments, labor, festivals, and devotional literature, and argue for the most adequate combined account.',
        clarifying: ['What does each reading predict about temple wealth and labor?', 'How does bhakti’s caste critique fit institutional growth?'],
        outline: ['State both readings fairly', 'Examine endowments and employment', 'Examine devotional literature', 'Assess festivals as redistribution', 'Construct a combined account'],
        claimIds: ['C03', 'C07'],
        refs: [R('flood-introduction-to-hinduism', 'chapters on temple and bhakti')],
        rubricSourceIds: ['flood-introduction-to-hinduism', 'asher-talbot-india-before-europe'],
        criteria: {
          steelman: 'Presents devotional and political-economy readings at full strength — full credit states both purely devotional and purely economic readings of bhakti and temples in terms its proponents would recognise, with its best evidence named',
          concession: 'Concedes temples were genuinely sacred to participants, specifically literate, patronised devotional voices and thin records of labourers’ religion, and lets that concession narrow the conclusion rather than decorating it',
          answer: 'Tests readings against endowments, labor, festivals, and texts, carried by bhakti poetry, temple estates, festival redistribution, and employment rather than by general claims about the period',
          sources: 'Uses inscriptions and literature together, tying each load-bearing claim to bhakti poetry, temple estates, festival redistribution, and employment and stating who produced each source and why',
          limits: 'Notes whose devotion is recorded and whose is not — literate, patronised devotional voices and thin records of labourers’ religion — rather than offering generic caution about incomplete evidence',
          noOverclaim: 'Avoids reducing religion to economics or vice versa; figures stay as ranges with period and category stated, and inference is marked where literate, patronised devotional voices and thin records of labourers’ religion is concerned',
          tone: 'Holds devotion and power in one account respectfully, treating poets, temple staff, donors, and labourers as historical actors with reasons, without caricature, euphemism, or present-day slogans',
          nextStep: 'Names a regional case that would test the synthesis — a dense-inscription Tamil temple town studied as one system — with the result that would change the answer stated in advance',
        },
        modelAnswer: {
          steelman: 'Bhakti poetry’s emotional intensity and caste critique show lived devotion no economic account explains away; temple estates, employment, and lending show political economy no purely devotional account explains.',
          answer: 'Endowments funded worship and livelihoods together; festivals redistributed food and prestige while displaying hierarchy; institutions housed and disciplined devotional movements. The combined account treats temple as sacred institution and economic actor simultaneously. Festivals are the combined evidence: they redistributed food and prestige, displayed hierarchy, and enacted devotion in the same event.',
          limits: 'Recorded devotion favors literate, patronized voices; laborers’ religiosity is thinly documented. Festival evidence also cuts both ways, feeding people while ranking them in procession order.',
          tone: 'Neither reduction is adequate — that is the argument. A Tamil temple town with dense inscriptions would test the synthesis in detail. Devotion and political economy are held together without reducing either to the other.',
        },
      },
    ],
    map: {
      title: 'Regional kingdoms and agrarian expansion',
      dateLabel: 'c. 600–1000 CE (schematic)',
      caveat:
        'Kingdoms contested overlapping zones; agrarian expansion frontiers moved gradually and unevenly, not as lines on a map.',
      places: [
        { name: 'Kanauj', note: 'Contested northern imperial city', certainty: 'attested' },
        { name: 'Bengal / Bihar', note: 'Pala kingdom, Buddhist patronage', certainty: 'approximate' },
        { name: 'Deccan', note: 'Rashtrakuta kingdom and cave temples', certainty: 'approximate' },
        { name: 'Kanchipuram', note: 'Pallava capital and temple city', certainty: 'attested' },
        { name: 'Sindh', note: 'Arab conquest 712, Indus delta', certainty: 'attested' },
        { name: 'Malabar ports', note: 'Arab and Persian merchant communities', certainty: 'approximate' },
      ],
      routes: [{ from: 'Malabar ports', to: 'Arabia', note: 'Monsoon trade with the Islamic world' }],
      refs: [R('thapar-early-india', 'chapters on early medieval geography')],
    },
    timeline: [
      { dateLabel: '606–647', label: 'Harsha’s reign', note: 'Northern reunification; Xuanzang visits' },
      { dateLabel: '712', label: 'Arab conquest of Sindh', note: 'Muslim rule in the Indus delta; coastal trade grows' },
      { dateLabel: 'c. 750–1150', label: 'Pala kingdom', note: 'Bengal and Bihar; Buddhist monastic patronage' },
      { dateLabel: '8th–9th c.', label: 'Pratihara–Pala–Rashtrakuta contest', note: 'Struggle for Kanauj and the Gangetic plain' },
      { dateLabel: 'c. 850', label: 'Chola revival begins', note: 'Next unit: Chola, Pala, and neighboring systems' },
    ],
    reading: [
      ['thapar-early-india', 'Early medieval kingdoms, grants, and feudalism debate'],
      ['asher-talbot-india-before-europe', 'Agrarian expansion, assemblies, epigraphy'],
      ['flood-introduction-to-hinduism', 'Temple religion and bhakti'],
      ['new-cambridge-history-of-islam', 'Sindh and coastal Islam in context'],
    ],
  }),
  makeUnit({
    id: 'g08',
    sectionId: 'south-asia',
    title: 'Chola, Pala and neighboring political systems',
    question:
      'How did Chola, Pala, and neighboring systems differ in administration, maritime activity, monastic networks, and the organization of political authority?',
    summary:
      'Imperial Cholas with temple-centered administration and naval expeditions to Southeast Asia; Pala Buddhist monastic networks to Tibet; Rajput, Chalukya, and Sri Lankan neighbors; merchant guilds and agrarian order, c. 850–1300.',
    entry: {
      invitation:
        'Around 1000 CE, Chola fleets raided Southeast Asian ports, Pala monasteries trained Tibetan translators, and temple cities in Tamil country administered villages through inscribed assemblies. South Asia was a set of sophisticated, differing systems.',
      whyItMatters:
        'Comparing Chola and Pala orders prevents treating “medieval India” as one thing: a maritime temple empire and a monastic-network kingdom solved authority, revenue, and legitimacy differently, with different legacies.',
      shortAnswer:
        'From about 850 to 1300, several mature regional systems coexisted. The imperial Cholas, from the Kaveri delta, built vast temples such as Thanjavur’s Brihadishvara. They surveyed land for taxation and governed through village assemblies and temple institutions. They also projected naval power: Rajaraja I and Rajendra I campaigned in Sri Lanka and, in 1025, against Srivijaya in Southeast Asia. Merchant guilds such as the Ayyavole and Manigramam traded across the Indian Ocean and funded temples. In the east, the Palas patronized great Buddhist monasteries — Nalanda, Vikramashila, Somapura — whose scholars and texts traveled to Tibet and Southeast Asia, while Pala kings ruled Bengal and Bihar through grants and officials. Rajput kingdoms in the west, Chalukyas in the Deccan, and a revived Sri Lankan kingdom at Polonnaruwa pursued their own temple, irrigation, and court projects. Authority everywhere was layered — king, officials, assemblies, temples, guilds — and inscriptions let us see its workings in unusual detail, especially in the Tamil south.',
      canSay: [
        'Chola power combined land survey, temple institutions, assemblies, guilds, and naval expeditions.',
        'Pala patronage sustained Buddhist monastic networks linking Bengal to Tibet and Southeast Asia.',
        'Authority was layered among kings, officials, assemblies, temples, and guilds, varying by region.',
      ],
      shouldNotClaim: [
        'That Chola expeditions created a lasting overseas empire — raids and influence differed from annexation.',
        'That inscriptions give a complete administrative picture; they over-represent temples and the Tamil south.',
      ],
      sixtySeconds:
        'Cholas ran a temple-and-assembly empire with land surveys, merchant guilds, and fleets reaching Sri Lanka and Srivijaya. Palas ran a kingdom anchored by Buddhist monasteries whose networks reached Tibet. Neighbors from Rajputs to Polonnaruwa built their own variants — layered authority, differently assembled. Village assemblies, temple estates, and Pala monasteries did much of the governing that kings claimed.',
      whereThisLands:
        'These systems face a new northern power in the next unit: the Delhi Sultanate and Vijayanagara’s emergence.',
    },
    hours: 5,
    accelerated: false,
    period: { primary: 'P4', dateRange: 'c. 850–1300 CE' },
    prerequisites: ['g07'],
    claims: [
      { id: 'C01', claim: 'Imperial Cholas combined temple building, land survey, assemblies, and naval power.' },
      { id: 'C02', claim: 'Chola expeditions reached Sri Lanka and Srivijaya (1025) without lasting annexation there.' },
      { id: 'C03', claim: 'Merchant guilds traded across the Indian Ocean and funded temples.' },
      { id: 'C04', claim: 'Palas patronized Nalanda, Vikramashila, Somapura; networks reached Tibet.' },
      { id: 'C05', claim: 'Authority was layered among king, officials, assemblies, temples, guilds.' },
      { id: 'C06', claim: 'Rajput, Chalukya, and Polonnaruwa systems pursued distinct regional projects.' },
      { id: 'C07', claim: 'Tamil inscriptions document administration in unusual detail, with temple bias.' },
      { id: 'C08', claim: 'Irrigation and agrarian revenue underpinned temple and court expenditure.' },
      { id: 'C09', claim: 'Religious networks moved texts, scholars, and art across Asia.' },
    ],
    sections: {
      narrative: [
        B('The Cholas rose from the Kaveri delta under Vijayalaya and his successors, defeating Pallavas and Pandyas and building an empire under Rajaraja I (r. 985–1014) and Rajendra I (r. 1014–1044). Thanjavur’s Brihadishvara temple, completed around 1010, proclaimed imperial devotion and mobilized agrarian revenue on a monumental scale. Chola armies campaigned in Sri Lanka, the Maldives, and in 1025 against Srivijaya’s ports — naval expeditions whose motives, trade protection or plunder or prestige, are debated.', ['C01', 'C02'], [R('asher-talbot-india-before-europe', 'chapters on imperial Cholas in Chola, Pala and neighbours, c. 850–1300 CE')], 'Chola empire and fleets'),
        B('The Palas, ruling Bengal and Bihar from about 750 to 1150, patronized Buddhism at imperial scale: Nalanda’s university-monastery, Vikramashila, and Somapura’s vast monastic complex. Pala-period scholars such as Atisha traveled to Tibet, and Tibetan Buddhism preserved texts and traditions later lost in India. Pala kings also granted land to brahmanas and temples; monastic patronage coexisted with a Hinduizing agrarian order.', ['C04', 'C09'], [R('thapar-early-india', 'chapters on Pala Buddhism in Chola, Pala and neighbours, c. 850–1300 CE')], 'Pala monastic networks'),
        B('Neighbors built variants: Rajput kingdoms in western India with fortified capitals and clan-based kingship; Chalukyas and later Hoysalas in the Deccan with temple architecture of extraordinary elaboration; Sri Lanka’s Polonnaruwa kingdom restoring irrigation and Buddhist institutions after Chola occupation. Each combined agrarian revenue, temple or monastery, court culture, and trade in different proportions.', ['C06', 'C08'], [R('asher-talbot-india-before-europe', 'chapters on regional systems in Chola, Pala and neighbours, c. 850–1300 CE')], 'Neighboring variants'),
      ],
      society: [
        B('Chola administration is documented by temple inscriptions recording land surveys, tax assessments, assembly decisions, temple staff and wages, and donations. Village assemblies (sabha, ur) and merchant bodies (nagaram) managed local affairs under royal officials; temples redistributed agrarian surplus as employment, food, and festival. The detail is real — and biased toward temple towns of the Kaveri delta.', ['C01', 'C05', 'C07'], [R('asher-talbot-india-before-europe', 'chapters on Chola administration in Chola, Pala and neighbours, c. 850–1300 CE')], 'Assemblies, temples, officials'),
        B('Merchant guilds — Ayyavole (the Five Hundred), Manigramam, Anjuvannam — organized long-distance trade, maintained armed escorts, endowed temples, and left inscriptions from Tamil country to Southeast Asia and Sri Lanka. Guilds show commercial organization independent of kings, negotiating protection and privileges with rulers whose revenues benefited from trade.', ['C03'], [R('thapar-early-india', 'chapters on merchant guilds in Chola, Pala and neighbours, c. 850–1300 CE')], 'Guilds across the ocean'),
        B('Agrarian order rested on irrigation: Kaveri delta channels, Tamil tanks, Bengal’s floodplain rice, Sri Lankan reservoirs. Revenue from rice lands funded temples, monasteries, courts, and fleets. Labor obligations and caste ranking structured who worked and who decided, with inscriptions recording both endowments and disputes over water, dues, and status.', ['C08', 'C05'], [R('asher-talbot-india-before-europe', 'chapters on irrigation and revenue')], 'Rice, water, revenue'),
      ],
      evidence: [
        B('Tamil temple inscriptions are the richest dossier: thousands record grants, sales, assembly rules, temple inventories, and royal orders. Their density creates a regional imbalance — we know Chola temple towns far better than Pala villages or Rajput countryside. Copper plates, coins, and architecture supplement; Southeast Asian inscriptions and Chinese records check Chola expedition claims.', ['C07', 'C02'], [R('asher-talbot-india-before-europe', 'chapters on epigraphic imbalance in Chola, Pala and neighbours, c. 850–1300 CE')], 'An inscription-rich south'),
        B('Monastic networks are traced through texts preserved in Tibet and China, pilgrim accounts, manuscript colophons, and art styles moving along routes. Nalanda’s excavated monasteries and seals confirm scale; the curriculum and debates are known through later Tibetan histories, which must be read as tradition-bearing sources, not transcripts.', ['C04', 'C09'], [R('thapar-early-india', 'chapters on monastic networks in Chola, Pala and neighbours, c. 850–1300 CE')], 'Texts that traveled'),
        B('Naval power leaves thin material evidence: no Chola ship survives, and expedition accounts come from royal eulogies listing conquered ports. Guild inscriptions abroad, Tamil material in Southeast Asia, and Srivijaya’s subsequent history corroborate contact and violence without confirming annexation. Distinguishing raid, tribute, trade protection, and empire is the evidentiary task.', ['C02', 'C03'], [R('thapar-early-india', 'chapters on Chola expeditions in Chola, Pala and neighbours, c. 850–1300 CE')], 'Fleets without ships'),
      ],
      interpretations: [
        B('Chola state structure is debated between centralized empire — surveys, officials, standing forces — and segmentary models where royal power faded with distance and temple and assembly institutions governed locally. Inscriptions support both at different scales: imperial claims and surveys at the center, durable local institutions everywhere. Layered authority remains the best summary.', ['C01', 'C05'], { synthesis: 'Weighs Chola imperial readings against assembly-and-temple readings in Asher and Talbot and Thapar; the combined account of naval reach without lasting overseas empire is this unit’s.' }, 'Empire or segmentary?'),
        B('The 1025 Srivijaya expedition is read as trade war against a toll-extracting rival, as plunder, as prestige display, and as protection of Tamil guilds. Each reading uses the same eulogy and guild evidence differently. What is clear is capability: projecting force across the Bay of Bengal required ships, logistics, and intelligence no earlier South Asian kingdom had demonstrated at that range.', ['C02'], [R('thapar-early-india', 'chapters on Srivijaya expedition in Chola, Pala and neighbours, c. 850–1300 CE')], 'Why sail to Srivijaya?'),
        B('Pala Buddhism’s flourishing alongside Hindu temple growth complicates decline narratives: Buddhism contracted regionally while intensifying in Bengal and exporting to Tibet. Religious change here was redistribution and network shift, not simple disappearance — until invasions and patronage loss in the 12th–13th centuries ended the great monasteries.', ['C04', 'C09'], { synthesis: 'Weighs Chola decline narratives against redistribution to regional powers in Asher and Talbot; the combined verdict is original here.' }, 'Decline or redistribution?'),
      ],
      limits: [
        B('P4’s long span contains asynchronous regional histories: Pala decline, Chola imperial peak, and Polonnaruwa revival do not align. The unit ends around 1300 as Delhi Sultanate armies reach the south, but temple-assembly institutions persisted under new rulers — political conquest and social continuity must be distinguished.', ['C06'], [R('asher-talbot-india-before-europe', 'chapters on chronology in Chola, Pala and neighbours, c. 850–1300 CE')], 'Chronology note'),
        B('Inscription bias, missing ships and merchant archives, and later chronicle traditions limit certainty about trade volumes, naval organization, and ordinary life outside temple towns. Strong claims concern institutions and networks; weak claims concern motives and quantities. Temple inscriptions therefore support strong claims about Chola and Pala institutions, while claims about ordinary life away from temple towns need settlement archaeology and comparative evidence.', ['C07', 'C02'], [R('thapar-early-india', 'chapters on evidence limits for Chola, Pala and neighbours, c. 850–1300 CE')], 'Honest limits'),
      ],
    },
    cards: [
      { id: 'g08-card-1', front: 'What did Rajaraja I build, and what did it mobilize?', back: 'Thanjavur’s Brihadishvara temple (c. 1010), mobilizing agrarian revenue, labor, and imperial devotion on a monumental scale.', claimIds: ['C01', 'C08', 'C06'], refs: [R('asher-talbot-india-before-europe', 'chapters on Brihadishvara in Chola, Pala and neighbours, c. 850–1300 CE')] },
      { id: 'g08-card-2', front: 'What happened in 1025, and what did it not create?', back: 'Rajendra I’s naval expedition against Srivijaya ports; it demonstrated power projection without lasting annexation or overseas empire.', claimIds: ['C02'], refs: [R('thapar-early-india', 'chapters on Srivijaya in Chola, Pala and neighbours, c. 850–1300 CE')] },
      { id: 'g08-card-3', front: 'Name major merchant guilds and their roles.', back: 'Ayyavole, Manigramam, Anjuvannam — organized long-distance trade, armed escorts, temple endowments, inscriptions abroad.', claimIds: ['C03'], refs: [R('thapar-early-india', 'chapters on guilds in Chola, Pala and neighbours, c. 850–1300 CE')] },
      { id: 'g08-card-4', front: 'Which monasteries did the Palas patronize, and where did their networks reach?', back: 'Nalanda, Vikramashila, Somapura; scholars such as Atisha carried texts and traditions to Tibet, with links to Southeast Asia.', claimIds: ['C04', 'C09'], refs: [R('thapar-early-india', 'chapters on Pala monasteries in Chola, Pala and neighbours, c. 850–1300 CE')] },
      { id: 'g08-card-5', front: 'How was Chola authority layered?', back: 'King and officials over village assemblies, merchant bodies, and temples that managed irrigation, taxes, employment, and festivals.', claimIds: ['C05', 'C01'], refs: [R('asher-talbot-india-before-europe', 'chapters on layered authority in Chola, Pala and neighbours, c. 850–1300 CE')] },
      { id: 'g08-card-6', front: 'Why is the Tamil south better documented than Pala Bengal?', back: 'Thousands of temple inscriptions record administration in detail — creating regional imbalance in what historians can know.', claimIds: ['C07'], refs: [R('asher-talbot-india-before-europe', 'chapters on epigraphy in Chola, Pala and neighbours, c. 850–1300 CE')] },
      { id: 'g08-card-7', front: 'What underpinned temple and court expenditure?', back: 'Irrigated rice revenue — Kaveri channels, Tamil tanks, Bengal floodplain, Sri Lankan reservoirs.', claimIds: ['C08'], refs: [R('asher-talbot-india-before-europe', 'chapters on irrigation in Chola, Pala and neighbours, c. 850–1300 CE')] },
      { id: 'g08-card-8', front: 'Centralized or segmentary: how is the Chola state debated?', back: 'Surveys and officials suggest centralization; durable local institutions suggest segmentary layering — evidence supports both at different scales.', claimIds: ['C01', 'C05'], refs: [R('asher-talbot-india-before-europe', 'chapters on state debate in Chola, Pala and neighbours, c. 850–1300 CE')] },
    ],
    quiz: [
      { id: 'g08-q1', question: 'Chola imperial power rested on…', options: ['abolition of village assemblies', 'only cavalry armies, without fleets, temples, or merchant guilds', 'temples, surveys, assemblies, guilds, and fleets under Rajaraja I', 'a Roman alliance supplying ships and soldiers for overseas campaigns'], correct: 2, explanation: 'Layered institutions plus naval projection defined Chola power.', claimIds: ['C01', 'C05'], refs: [R('asher-talbot-india-before-europe', 'chapters on Chola power in Chola, Pala and neighbours, c. 850–1300 CE')] },
      { id: 'g08-q2', question: 'The 1025 expedition against Srivijaya shows…', options: ['permanent annexation of Sumatra as a Chola province', 'end of Indian Ocean trade after guilds withdrew from Southeast Asia', 'Chola conversion to Islam through contact with Srivijaya merchants', 'naval power projection without lasting empire there, though its motives'], correct: 3, explanation: 'Raids and influence differed from annexation; motives remain debated.', claimIds: ['C02'], refs: [R('thapar-early-india', 'chapters on expedition in Chola, Pala and neighbours, c. 850–1300 CE')] },
      { id: 'g08-q3', question: 'Pala patronage is most associated with…', options: ['Buddhist monasteries such as Nalanda and Vikramashila', 'Delhi Sultanate madrasas teaching Persian law and administration', 'Portuguese missions founding colleges along the Bengal coast', 'Vedic sacrifice only, with Buddhist monasteries closed'], correct: 0, explanation: 'Great monasteries anchored Pala networks to Tibet and Southeast Asia.', claimIds: ['C04'], refs: [R('thapar-early-india', 'chapters on Pala in Chola, Pala and neighbours, c. 850–1300 CE')] },
      { id: 'g08-q4', question: 'Merchant guilds such as the Ayyavole…', options: ['were royal departments staffed by officials appointed from the capital', 'organized trade, escorts, and temple endowments independently', 'banned overseas trade to protect temple revenues from competition', 'existed only in Bengal, where Pala kings chartered their ships'], correct: 1, explanation: 'Guilds negotiated with rulers and left inscriptions across the ocean.', claimIds: ['C03'], refs: [R('thapar-early-india', 'chapters on guilds in Chola, Pala and neighbours, c. 850–1300 CE')] },
      { id: 'g08-q5', question: 'Tamil inscriptions create what historiographical problem?', options: ['They record nothing about administration, taxation', 'They are all forged by later temple priests seeking land claims', 'Regional imbalance — temple south known far better than elsewhere', 'They postdate 1800 and describe colonial revenue settlements instead'], correct: 2, explanation: 'Epigraphic density biases knowledge toward Chola temple towns.', claimIds: ['C07'], refs: [R('asher-talbot-india-before-europe', 'chapters on imbalance in Chola, Pala and neighbours, c. 850–1300 CE')] },
      { id: 'g08-q6', question: 'Atisha’s journey to Tibet illustrates…', options: ['Chola naval conquest of Tibet and annexation of its monasteries', 'Gupta land grants settling brahmanas in Himalayan valleys', 'Arab trade in Sindh carrying Buddhist texts to Baghdad libraries', 'Pala monastic networks exporting scholars and texts'], correct: 3, explanation: 'Buddhist networks moved people and texts across Asia.', claimIds: ['C09', 'C04'], refs: [R('thapar-early-india', 'chapters on Atisha in Chola, Pala and neighbours, c. 850–1300 CE')] },
    ],
    prompts: [
      {
        id: 'g08-p1',
        title: 'Cross-region comparison: Chola fleets and Song maritime trade',
        promptKind: 'cross-region',
        scenario:
          'Compare Chola naval expeditions and guild trade with Song China’s maritime commerce in the same centuries. How did state power, merchant organization, and religion interact with trade in each case, and what explains the different uses of naval force?',
        clarifying: ['Who organized shipping — state, guilds, or private merchants?', 'What did each state tax, protect, or raid?'],
        outline: ['Sketch Chola maritime system', 'Sketch Song maritime system', 'Compare state–merchant relations', 'Compare naval force purposes', 'Draw comparative conclusions'],
        claimIds: ['C02', 'C03', 'C05'],
        refs: [R('wiesner-hanks-cambridge-world-history', 'chapters on maritime Asia compared')],
        rubricSourceIds: ['asher-talbot-india-before-europe', 'wiesner-hanks-cambridge-world-history'],
        criteria: {
          steelman: 'States the strongest “trade empire” reading of Chola activity — full credit states the Chola trade-empire reading of fleets and guilds in terms its proponents would recognise, with its best evidence named',
          concession: 'Concedes Song trade volume likely exceeded Chola state trade, specifically the absence of Chola ships or cargo manifests against richer Song records, and lets that concession narrow the conclusion rather than decorating it',
          answer: 'Compares state power, guilds and merchants, religion, and naval force, carried by Song customs records, Chola guild inscriptions, and the 1025 Srivijaya expedition rather than by general claims about the period',
          sources: 'Uses inscriptions and records from both sides, tying each load-bearing claim to Song customs records, Chola guild inscriptions, and the 1025 Srivijaya expedition and stating who produced each source and why',
          limits: 'Notes missing ships, cargo data, and merchant archives — the absence of Chola ships or cargo manifests against richer Song records — rather than offering generic caution about incomplete evidence',
          noOverclaim: 'Avoids equating raids with colonial empire; figures stay as ranges with period and category stated, and inference is marked where the absence of Chola ships or cargo manifests against richer Song records is concerned',
          tone: 'Compares symmetrically without ranking civilizations, treating Chola and Song merchants, guilds, and courts as historical actors with reasons, without caricature, euphemism, or present-day slogans',
          nextStep: 'Names a question for later Indian Ocean units — comparing customs, guild, and expedition evidence across the Bay of Bengal — with the result that would change the answer stated in advance',
        },
        modelAnswer: {
          steelman: 'Chola fleets, guild inscriptions abroad, and port conquests can look like a trade empire enforcing Tamil commercial dominance. Guild inscriptions abroad and a naval expedition are not peaceful commerce alone, and the comparison must keep that coercion visible.',
          answer: 'Song states taxed and licensed vast private maritime trade, building customs revenue and naval defense without raiding Srivijaya; Chola kings combined guild partnership with expeditionary violence. In both, religion traveled with merchants — Buddhism, Hinduism, Islam — but state–merchant bargains differed. Song customs records versus Chola guild inscriptions show different state-merchant bargains behind similar maritime reach.',
          limits: 'No Chola ship or cargo manifest survives; Song records are richer, biasing comparison toward China. The concrete limit is the absence of Chola ships or cargo manifests against richer Song records, so claims depending on it stay provisional and ranged.',
          tone: 'Different state forms used the same ocean differently — comparison, not ranking, is the point. Later units revisit the ocean under Sultanate, Mughal, and Company power. Comparison without ranking lets two different state–merchant bargains both be intelligible.',
        },
      },
      {
        id: 'g08-p2',
        title: 'Conflicting interpretations: centralized empire or segmentary state?',
        promptKind: 'conflicting-interpretations',
        scenario:
          'Evaluate centralized and segmentary models of the Chola state against land surveys, temple inscriptions, assembly records, and the geography of royal power. What would each model predict about regions far from Thanjavur?',
        clarifying: ['Which records show royal initiative, and which show local autonomy?', 'How does inscription density distort the sample?'],
        outline: ['State both models and predictions', 'Examine surveys and officials', 'Examine assemblies and temples', 'Consider distance from capital', 'Reach a weighted judgment'],
        claimIds: ['C01', 'C05', 'C07'],
        refs: [R('asher-talbot-india-before-europe', 'chapters on Chola state debate')],
        rubricSourceIds: ['asher-talbot-india-before-europe', 'thapar-early-india'],
        criteria: {
          steelman: 'Presents segmentary and centralized models at full strength — full credit states segmentary and centralised models of Chola rule in terms its proponents would recognise, with its best evidence named',
          concession: 'Concedes surveys and officials show real central capacity, specifically over-documented temple towns and thin dry-zone governance records, and lets that concession narrow the conclusion rather than decorating it',
          answer: 'Tests predictions against inscriptions and geography, carried by royal surveys and officials near the Kaveri against assemblies and temples farther away rather than by general claims about the period',
          sources: 'Accounts for temple-inscription bias explicitly, tying each load-bearing claim to royal surveys and officials near the Kaveri against assemblies and temples farther away and stating who produced each source and why',
          limits: 'States what non-temple regions cannot show — over-documented temple towns and thin dry-zone governance records — rather than offering generic caution about incomplete evidence',
          noOverclaim: 'Avoids modern bureaucratic analogies; figures stay as ranges with period and category stated, and inference is marked where over-documented temple towns and thin dry-zone governance records is concerned',
          tone: 'Adjudicates models without caricature, treating Chola kings, assemblies, and temple institutions as historical actors with reasons, without caricature, euphemism, or present-day slogans',
          nextStep: 'Names evidence from peripheral regions that would help — inscription corpora from peripheral and dry-zone districts — with the result that would change the answer stated in advance',
        },
        modelAnswer: {
          steelman: 'Segmentary models explain durable assemblies and temple autonomy; centralized models explain surveys, tax assessment, and empire-wide campaigns. Both cite real inscriptions. Empire-wide campaigns and tax surveys required coordination that a purely segmentary model struggles to explain.',
          answer: 'Near the Kaveri core, royal surveys and officials are dense; farther away, local institutions dominate records and royal presence thins to eulogy and occasional orders. That gradient fits layered authority better than either pure model. Distance from Thanjavur predicts record type: surveys and officials near the Kaveri core, assemblies and temples farther away.',
          limits: 'Temple towns are over-documented; dry-zone and forest-edge governance is thinly recorded. The concrete limit is over-documented temple towns and thin dry-zone governance records, so claims depending on it stay provisional and ranged.',
          tone: 'The state was real and uneven — a conclusion, not a compromise for its own sake. Peripheral inscription corpora would test the gradient further. An uneven state is described precisely, with the gradient itself as the conclusion.',
        },
      },
    ],
    map: {
      title: 'Chola, Pala, and neighboring systems',
      dateLabel: 'c. 850–1300 CE (schematic)',
      caveat:
        'Expedition arrows show reach, not annexation; kingdom cores are shown, contested peripheries omitted.',
      places: [
        { name: 'Thanjavur', note: 'Chola imperial capital, Brihadishvara temple', certainty: 'attested' },
        { name: 'Kaveri delta', note: 'Irrigated rice core of Chola revenue', certainty: 'attested' },
        { name: 'Nalanda / Vikramashila', note: 'Pala Buddhist monastic universities', certainty: 'attested' },
        { name: 'Somapura', note: 'Great Pala monastic complex in Bengal', certainty: 'attested' },
        { name: 'Polonnaruwa', note: 'Sri Lankan kingdom restoring irrigation', certainty: 'attested' },
        { name: 'Srivijaya ports', note: 'Target of Chola expedition, 1025', certainty: 'approximate' },
      ],
      routes: [
        { from: 'Coromandel coast', to: 'Srivijaya', note: 'Naval expedition and guild trade across the Bay of Bengal' },
        { from: 'Bengal monasteries', to: 'Tibet', note: 'Scholars and texts traveled Himalayan routes' },
      ],
      refs: [R('asher-talbot-india-before-europe', 'chapters on regional geography in Chola, Pala and neighbours, c. 850–1300 CE')],
    },
    timeline: [
      { dateLabel: 'c. 850', label: 'Chola revival', note: 'Kaveri delta kingdom expands' },
      { dateLabel: '985–1014', label: 'Rajaraja I', note: 'Imperial expansion; Brihadishvara temple c. 1010' },
      { dateLabel: '1025', label: 'Srivijaya expedition', note: 'Rajendra I’s fleet raids Southeast Asian ports' },
      { dateLabel: '11th c.', label: 'Atisha to Tibet', note: 'Pala monastic network in action' },
      { dateLabel: 'c. 1300', label: 'Sultanate armies reach south', note: 'Next unit: Delhi Sultanate and Vijayanagara' },
    ],
    reading: [
      ['asher-talbot-india-before-europe', 'Chola administration, guilds, regional systems'],
      ['thapar-early-india', 'Pala Buddhism, expeditions, state debates to AD 1300'],
      ['openstax-world-history-volume-1', 'Open textbook orientation on Chola and Pala states (cite and link only)'],
      ['wiesner-hanks-cambridge-world-history', 'Maritime Asia in global frame'],
    ],
  }),
  makeUnit({
    id: 'g09',
    sectionId: 'south-asia',
    title: 'The Delhi Sultanate and regional states',
    question:
      'How did the Delhi Sultanate govern through military households, revenue assignments, and cities — and how did regional states including Vijayanagara emerge alongside and against it?',
    summary:
      'Turkic and Afghan sultanates at Delhi, iqta revenue system, Sufi networks, urbanization, Mongol pressure, regional sultanates, and Vijayanagara’s temple-empire in the south, c. 1200–1500.',
    entry: {
      invitation:
        'In 1206 a Turkic military slave’s successor founded a sultanate at Delhi that lasted, in changing dynasties, for three centuries. In the south, Vijayanagara’s kings built a temple capital that awed foreign visitors.',
      whyItMatters:
        'This period created durable institutions: revenue assignments, Persianate court culture, Sufi networks, new cities. It also created a plural political order of sultanates and Hindu kingdoms. Their interactions were pragmatic as well as violent.',
      shortAnswer:
        'Turkic armies from Central Asia conquered northern India in the late 12th century, and Qutbuddin Aibak founded the Delhi Sultanate in 1206. Sultans of successive dynasties — Mamluk, Khalji, Tughlaq, Sayyid, Lodi — governed through military households. These were often recruited as slave-soldiers and rewarded with iqta revenue assignments. They were supported by Persianate administration, coinage, and fortified cities. Alauddin Khalji (r. 1296–1316) expanded into the Deccan, controlled prices, and taxed agrarian produce heavily; Muhammad bin Tughlaq’s ambitious projects, including shifting the capital to Daulatabad, strained the state. Sufi orders, especially Chishtis, built networks among townspeople and peasants, while bhakti traditions flourished. Regional sultanates in Bengal, Gujarat, Malwa, and the Deccan, Rajput kingdoms, and from 1336 the Vijayanagara Empire in the south made the subcontinent politically plural. Vijayanagara brought a temple capital, irrigation, and Indian Ocean trade. Timur’s sack of Delhi in 1398 shattered Sultanate power, from which regional states benefited.',
      canSay: [
        'Delhi Sultans governed through military households and iqta revenue assignments, with Persianate administration.',
        'Regional sultanates, Rajput kingdoms, and Vijayanagara made the order plural, not a single empire.',
        'Sufi networks and bhakti traditions shaped religious life beyond court Islam and temple Hinduism.',
      ],
      shouldNotClaim: [
        'That the Sultanate was simply foreign occupation or simply tolerant integration — conquest violence and pragmatic accommodation both occurred.',
        'That Vijayanagara was purely a “Hindu resistance” state; it traded, allied, and fought across religious lines.',
      ],
      sixtySeconds:
        'Delhi’s sultans built a military-fiscal state on revenue assignments and Persianate administration, expanding under Alauddin Khalji and straining under the Tughlaqs. Around them, regional sultanates, Rajputs, and Vijayanagara’s temple-empire flourished, while Sufi and bhakti networks reshaped everyday religion. Timur’s sack of Delhi in 1398 accelerated fragmentation. Regional kingdoms such as Vijayanagara grew alongside the Sultanate, not only against it.',
      whereThisLands:
        'Fragmentation sets the stage for a new empire-builder from Central Asia: Babur and the Mughals, next unit.',
    },
    hours: 5,
    accelerated: false,
    period: { primary: 'P4', secondary: 'P5', dateRange: 'c. 1200–1500 CE' },
    prerequisites: ['g08'],
    claims: [
      { id: 'C01', claim: 'Delhi Sultanate (1206) governed through military households and iqta assignments.' },
      { id: 'C02', claim: 'Persianate administration, coinage, and fortified cities structured Sultanate rule.' },
      { id: 'C03', claim: 'Alauddin Khalji expanded south, controlled prices, taxed produce heavily.' },
      { id: 'C04', claim: 'Tughlaq projects strained the state; Timur sacked Delhi in 1398.' },
      { id: 'C05', claim: 'Sufi orders built popular networks; bhakti traditions flourished.' },
      { id: 'C06', claim: 'Regional sultanates and Rajput kingdoms made the order plural.' },
      { id: 'C07', claim: 'Vijayanagara (from 1336) combined temple capital, irrigation, and ocean trade.' },
      { id: 'C08', claim: 'Conquest violence and pragmatic accommodation both characterized Sultanate rule.' },
      { id: 'C09', claim: 'Urbanization and craft production grew in Sultanate and regional capitals.' },
    ],
    sections: {
      narrative: [
        B('Muhammad of Ghur’s armies defeated Rajput confederacies at Tarain (1191–92) and conquered the Gangetic plain; his slave-general Qutbuddin Aibak founded the Delhi Sultanate in 1206. Early sultans, themselves often of slave origin, built power through military households whose loyalty was personal and whose rewards were iqta assignments — rights to collect revenue from specified territories in return for service and troops.', ['C01', 'C08'], [R('asher-talbot-india-before-europe', 'chapters on Delhi Sultanate founding')], 'Conquest and military households'),
        B('Alauddin Khalji (r. 1296–1316) conquered Gujarat, Malwa, and raided deep into the Deccan and Tamil country, funding a large standing army through heavy agrarian taxation, price controls in Delhi markets, and confiscation of many revenue grants. Muhammad bin Tughlaq (r. 1325–1351) attempted token currency, agrarian loans, and moving the capital to Daulatabad in the Deccan; overreach, rebellion, and famine marked his reign, and the south broke away into regional sultanates and Vijayanagara.', ['C03', 'C04'], [R('asher-talbot-india-before-europe', 'chapters on Khalji and Tughlaq')], 'Expansion and overreach'),
        B('Vijayanagara, founded in 1336 on the Tungabhadra, grew into an empire ruling much of the south from a vast temple capital. Kings endowed temples, built irrigation tanks and channels, taxed trade through ports such as Goa and Bhatkal, and fought and allied with Deccan sultanates in shifting combinations. Foreign visitors — Persian, Portuguese later — described a wealthy, fortified city; its ruins at Hampi still show the scale.', ['C07'], [R('asher-talbot-india-before-europe', 'chapters on Vijayanagara in Delhi Sultanate and regional states, c. 1200–1500')], 'Vijayanagara’s temple-empire'),
      ],
      society: [
        B('Cities were engines of Sultanate society: Delhi, Daulatabad, Jaunpur, Ahmedabad, and Vijayanagara attracted artisans, merchants, scholars, and soldiers; textile, metal, and paper production expanded; and new urban elites — ulama, Sufi shaykhs, merchants, officials — mediated between court and populace. Most subjects remained Hindu peasants under local chiefs and village institutions that sultans taxed more than they transformed.', ['C02', 'C09'], [R('asher-talbot-india-before-europe', 'chapters on urban society in Delhi Sultanate and regional states, c. 1200–1500')], 'Cities and countryside'),
        B('Sufi orders, above all the Chishtis of Ajmer and Delhi, established hospices (khanqahs) offering food, counsel, and devotion in vernacular idioms, attracting Muslims and Hindus. Bhakti poet-saints — Kabir, Ravidas, and regional traditions — criticized caste and ritual exclusivism in languages people spoke. Religious life was being remade from below even as courts patronized orthodoxy and temples.', ['C05'], [R('new-cambridge-history-of-islam', 'chapters on Sufism in South Asia')], 'Sufis and bhakti'),
        B('Revenue systems linked state and village: iqta holders, later hereditary local chiefs (zamindars in formation), and village headmen collected agrarian taxes in cash and kind. Alauddin’s measures tried to bypass intermediaries; successors relied on them. The tension between central extraction and local power, familiar from earlier grants, took new institutional forms that the Mughals would inherit.', ['C01', 'C03'], [R('asher-talbot-india-before-europe', 'chapters on revenue systems in Delhi Sultanate and regional states, c. 1200–1500')], 'Taxing the village'),
      ],
      evidence: [
        B('Persian court chronicles — Minhaj-i Siraj, Barani, Afif — narrate sultans’ deeds with moral and political agendas; Barani’s history is simultaneously source and theory of kingship. Temple inscriptions, Vijayanagara records in Sanskrit, Telugu, Kannada, and Tamil, coins, and architecture give regional counterpoints. Reading chronicles against inscriptions exposes both conquest violence and routine accommodation.', ['C08'], [R('asher-talbot-india-before-europe', 'chapters on chronicles and inscriptions')], 'Chronicles against inscriptions'),
        B('Architecture is evidence of claims: Qutb Minar and mosque complexes in Delhi built partly with reused temple material proclaim victory and legitimacy; regional sultanate mosques and tombs localize Persianate forms; Vijayanagara’s temple towers and fortifications display rival sovereignty. Buildings show what rulers wanted seen — and, in reuse and style, the negotiations behind the display.', ['C02', 'C07'], [R('asher-talbot-india-before-europe', 'chapters on architecture in Delhi Sultanate and regional states, c. 1200–1500')], 'Building sovereignty'),
        B('Foreign travelers — Ibn Battuta in Tughlaq Delhi, Persian and later Portuguese visitors to Vijayanagara — describe courts, cities, and customs with outsider fascination and error. Their accounts corroborate urban wealth and court ritual while requiring discount for marvels and moralizing. Archaeology of capitals and ports grounds their descriptions materially.', ['C09'], [R('new-cambridge-history-of-islam', 'chapters on travel accounts in Delhi Sultanate and regional states, c. 1200–1500')], 'Travelers’ eyes'),
      ],
      interpretations: [
        B('Sultanate rule is interpreted between poles of foreign tyranny and integrative state-building. Evidence supports conquest massacres, temple destruction, and discriminatory taxes in some reigns, alongside protection of merchants, employment of Hindu officials and soldiers, and local accommodation in others. Variation by sultan, region, and decade is the finding; single-character judgments flatten it.', ['C08'], { synthesis: 'Weighs conquest-centred Sultanate narratives against regional-state formation in Asher and Talbot and the New Cambridge History of Islam; the combined judgment is not stated in either.' }, 'Tyranny, integration, or variation?'),
        B('Vijayanagara is read as Hindu resistance to Islam, as a successor temple-empire in the Chola mold, and as a pragmatic state trading and allying across lines. Its kings endowed temples and claimed dharmic kingship while employing Muslim soldiers, trading horses through Muslim merchants, and fighting Hindu neighbors. The pragmatic reading explains the widest evidence without denying ideology.', ['C07'], [R('asher-talbot-india-before-europe', 'chapters on Vijayanagara interpretations in Delhi Sultanate and regional states, c. 1200–1500')], 'What was Vijayanagara?'),
        B('Iqta is compared with earlier land grants: both assigned revenue for service, but iqta was in principle revocable and tied to military obligation, while grants tended toward hereditary local power. In practice iqtas also localized, and sultans repeatedly struggled to rotate holders. Institutional comparison across religious regimes shows shared fiscal problems beneath different vocabularies.', ['C01'], { synthesis: 'Weighs iqta assignment against earlier land-grant institutions in Asher and Talbot and the New Cambridge History of Islam; the comparison is this unit’s synthesis.' }, 'Iqta and grants compared'),
      ],
      limits: [
        B('The unit runs to 1500, crossing into P5, because regional systems matured then; Delhi’s story, Bengal’s, and Vijayanagara’s do not synchronize. Sri Lanka, the northeast, and Himalayan kingdoms followed related but distinct paths touched only lightly here. Treating 1500 as a boundary is an analytical convenience: Vijayanagara, Bengal, Gujarat, and Delhi each reached turning points on different schedules, and regional chronology must lead.', ['C06'], [R('asher-talbot-india-before-europe', 'chapters on chronology in Delhi Sultanate and regional states, c. 1200–1500')], 'Chronology note'),
        B('Chronicles over-represent courts and capitals; peasant experience, women’s lives, and local violence or accommodation are thinly documented. Revenue figures are chroniclers’ claims, not audits. Strong claims concern institutions and political structure; weak claims concern everyday experience and exact quantities. Local inscriptions, buildings, and coinage can correct court-centered narratives in particular districts, even though they rarely recover peasant or women’s voices directly.', ['C08'], [R('asher-talbot-india-before-europe', 'chapters on evidence limits for Delhi Sultanate and regional states, c. 1200–1500')], 'Honest limits'),
      ],
    },
    cards: [
      { id: 'g09-card-1', front: 'What was an iqta?', back: 'A revenue assignment: rights to collect taxes from a territory in return for military service and troops, in principle revocable.', claimIds: ['C01', 'C09'], refs: [R('asher-talbot-india-before-europe', 'chapters on iqta in Delhi Sultanate and regional states, c. 1200–1500')] },
      { id: 'g09-card-2', front: 'Who founded the Delhi Sultanate, and from what background?', back: 'Qutbuddin Aibak in 1206, a Turkic slave-general of Muhammad of Ghur — military households of slave origin built the state.', claimIds: ['C01'], refs: [R('asher-talbot-india-before-europe', 'chapters on founding in Delhi Sultanate and regional states, c. 1200–1500')] },
      { id: 'g09-card-3', front: 'How did Alauddin Khalji fund his army and expansion?', back: 'Heavy agrarian taxation, price controls in Delhi, confiscation of grants, and plunder and tribute from Deccan campaigns.', claimIds: ['C03'], refs: [R('asher-talbot-india-before-europe', 'chapters on Alauddin in Delhi Sultanate and regional states, c. 1200–1500')] },
      { id: 'g09-card-4', front: 'What strained Muhammad bin Tughlaq’s state?', back: 'Token currency, agrarian loans, and shifting the capital to Daulatabad amid rebellion and famine; the south broke away.', claimIds: ['C04'], refs: [R('asher-talbot-india-before-europe', 'chapters on Tughlaq in Delhi Sultanate and regional states, c. 1200–1500')] },
      { id: 'g09-card-5', front: 'What did Sufi khanqahs do socially?', back: 'Offered food, counsel, and vernacular devotion, attracting Muslims and Hindus and building popular networks beyond courts.', claimIds: ['C05'], refs: [R('new-cambridge-history-of-islam', 'chapters on Chishtis in Delhi Sultanate and regional states, c. 1200–1500')] },
      { id: 'g09-card-6', front: 'When was Vijayanagara founded, and what anchored it?', back: '1336 on the Tungabhadra; a vast temple capital with irrigation, port trade, and shifting alliances with Deccan sultanates.', claimIds: ['C07'], refs: [R('asher-talbot-india-before-europe', 'chapters on Vijayanagara in Delhi Sultanate and regional states, c. 1200–1500')] },
      { id: 'g09-card-7', front: 'What happened in 1398?', back: 'Timur sacked Delhi, shattering Sultanate power and accelerating regional fragmentation.', claimIds: ['C04', 'C06'], refs: [R('asher-talbot-india-before-europe', 'chapters on Timur in Delhi Sultanate and regional states, c. 1200–1500')] },
      { id: 'g09-card-8', front: 'Why is “Hindu resistance” an incomplete label for Vijayanagara?', back: 'It employed Muslim soldiers, traded through Muslim merchants, allied and fought across religious lines while claiming dharmic kingship.', claimIds: ['C07'], refs: [R('asher-talbot-india-before-europe', 'chapters on interpretations in Delhi Sultanate and regional states, c. 1200–1500')] },
    ],
    quiz: [
      { id: 'g09-q1', question: 'The iqta system rewarded military service with…', options: ['rights to collect revenue from a territory', 'hereditary temple land exempt from all taxation', 'shares in merchant guilds trading across the Indian Ocean', 'priestly office in a mosque, with income'], correct: 0, explanation: 'Iqta holders collected assigned revenue in return for troops and service.', claimIds: ['C01'], refs: [R('asher-talbot-india-before-europe', 'chapters on iqta in Delhi Sultanate and regional states, c. 1200–1500')] },
      { id: 'g09-q2', question: 'Alauddin Khalji is known for…', options: ['abolishing taxation and paying soldiers', 'price controls, heavy agrarian tax, and Deccan expansion', 'founding Vijayanagara as a southern capital against the Tughlaqs', 'converting to Buddhism and endowing monasteries across the Deccan'], correct: 1, explanation: 'His fiscal-military measures funded expansion southward.', claimIds: ['C03'], refs: [R('asher-talbot-india-before-europe', 'chapters on Alauddin in Delhi Sultanate and regional states, c. 1200–1500')] },
      { id: 'g09-q3', question: 'Sufi orders such as the Chishtis mattered because they…', options: ['ran the revenue system and appointed collectors', 'commanded Sultanate armies on campaigns into the Deccan and Gujarat', 'built popular networks through hospices and vernacular devotion', 'banned bhakti poetry and vernacular devotion among townspeople'], correct: 2, explanation: 'Khanqahs linked townspeople and peasants across religious lines.', claimIds: ['C05'], refs: [R('new-cambridge-history-of-islam', 'chapters on Sufis in Delhi Sultanate and regional states, c. 1200–1500')] },
      { id: 'g09-q4', question: 'Vijayanagara’s capital is notable for…', options: ['being a suburb of Delhi built for Sultanate military households', 'absence of temples, with worship confined to royal palace shrines', 'Portuguese foundation as a trading factory on the Tungabhadra river', 'its temple city, irrigation, and ocean-trade wealth'], correct: 3, explanation: 'Hampi’s ruins and visitor accounts show a vast temple capital.', claimIds: ['C07'], refs: [R('asher-talbot-india-before-europe', 'chapters on Vijayanagara in Delhi Sultanate and regional states, c. 1200–1500')] },
      { id: 'g09-q5', question: 'Timur’s sack of Delhi in 1398…', options: ['shattered Sultanate power, aiding regional states', 'founded the Sultanate by installing Qutbuddin Aibak', 'introduced the iqta system to reward his Turco-Mongol cavalry', 'ended Vijayanagara by sacking its capital and annexing the south'], correct: 0, explanation: 'Fragmentation accelerated after 1398.', claimIds: ['C04', 'C06'], refs: [R('asher-talbot-india-before-europe', 'chapters on Timur in Delhi Sultanate and regional states, c. 1200–1500')] },
      { id: 'g09-q6', question: 'The best characterization of Sultanate rule overall is…', options: ['uniform tyranny in all reigns', 'variation: conquest violence and accommodation by reign and region depending on the sultan', 'uniform tolerance in all reigns', 'no lasting effect on society beyond a change of rulers in Delhi'], correct: 1, explanation: 'Evidence varies by sultan, region, and decade.', claimIds: ['C08'], refs: [R('asher-talbot-india-before-europe', 'chapters on interpretations in Delhi Sultanate and regional states, c. 1200–1500')] },
    ],
    prompts: [
      {
        id: 'g09-p1',
        title: 'Sources under unequal power: court chronicle versus temple inscription',
        promptKind: 'unequal-power',
        scenario:
          'A Persian court chronicle celebrates a sultan’s campaign and temple destruction; inscriptions from the same region record donations, repairs, and local officials continuing under new rule. Analyze how to use both sources together without averaging them into a false middle.',
        clarifying: ['Who wrote each source, for whom, and to what end?', 'What does each source systematically omit?'],
        outline: ['Identify provenance and audience of each', 'Extract claims each can support', 'Identify omissions and exaggerations', 'Corroborate with material evidence', 'Construct a differentiated account'],
        claimIds: ['C08', 'C02'],
        refs: [R('asher-talbot-india-before-europe', 'chapters on chronicles and inscriptions')],
        rubricSourceIds: ['asher-talbot-india-before-europe', 'new-cambridge-history-of-islam'],
        criteria: {
          steelman: 'States what chronicles preserve that inscriptions cannot — full credit states the chronicle-based conquest narrative of the Sultanate in terms its proponents would recognise, with its best evidence named',
          concession: 'Concedes conquest violence was real, not chronicler invention, specifically place-by-place survival of inscriptions and chronicles’ court audiences, and lets that concession narrow the conclusion rather than decorating it',
          answer: 'Uses both sources with provenance-specific weighting, carried by chronicle campaigns, donation inscriptions, and continuing local officials rather than by general claims about the period',
          sources: 'Corroborates with architecture, coins, and archaeology, tying each load-bearing claim to chronicle campaigns, donation inscriptions, and continuing local officials and stating who produced each source and why',
          limits: 'Names experiences neither source records — place-by-place survival of inscriptions and chronicles’ court audiences — rather than offering generic caution about incomplete evidence',
          noOverclaim: 'Avoids false balance between unequal claims; figures stay as ranges with period and category stated, and inference is marked where place-by-place survival of inscriptions and chronicles’ court audiences is concerned',
          tone: 'Handles communal-sensitive history with precision, treating sultans, chroniclers, temple communities, and local officials as historical actors with reasons, without caricature, euphemism, or present-day slogans',
          nextStep: 'Proposes a local case study to test the method — paired local studies of destruction, donation, and repair in one region — with the result that would change the answer stated in advance',
        },
        modelAnswer: {
          steelman: 'Chronicles preserve campaign sequences, court politics, and ideology that inscriptions never mention; dismissing them loses the political narrative. Chronicles also preserve ideology — what courts wanted remembered — which inscriptions rarely state so plainly.',
          answer: 'Chronicle celebration of destruction is evidence of both violence and the audience for boasting about it. Inscriptions showing donations and continuing officials evidence accommodation and local persistence. Both can be true in different places and moments; averaging into “moderate rule” destroys information. Place-specific reading avoids false balance: destruction in one campaign and donation or repair in the same region can both be documented.',
          limits: 'Peasants, women, and the displaced appear in neither archive as voices. The concrete limit is place-by-place survival of inscriptions and chronicles’ court audiences, so claims depending on it stay provisional and ranged.',
          tone: 'Differentiated, place-specific accounts respect victims and evidence alike. Test: one district’s inscriptions, buildings, and chronicle mentions read together. Violence and accommodation are both documented without averaging them into a bland middle.',
        },
      },
      {
        id: 'g09-p2',
        title: 'Conflicting interpretations: what was Vijayanagara?',
        promptKind: 'conflicting-interpretations',
        scenario:
          'Evaluate three interpretations of Vijayanagara — Hindu resistance state, successor temple-empire, pragmatic regional power — against its alliances, trade, military employment, temple patronage, and wars.',
        clarifying: ['What does each interpretation predict about alliances and trade?', 'How does royal ideology relate to practice?'],
        outline: ['State three interpretations fairly', 'Test alliances and wars', 'Test trade and employment', 'Assess temple patronage and ideology', 'Reach a weighted judgment'],
        claimIds: ['C07', 'C06'],
        refs: [R('asher-talbot-india-before-europe', 'chapters on Vijayanagara interpretations in Delhi Sultanate and regional states, c. 1200–1500')],
        rubricSourceIds: ['asher-talbot-india-before-europe', 'thapar-early-india'],
        criteria: {
          steelman: 'Presents the resistance interpretation at full strength — full credit states the Hindu-resistance reading of Vijayanagara in terms its proponents would recognise, with its best evidence named',
          concession: 'Concedes dharmic kingship ideology was genuinely proclaimed, specifically marvelling visitor accounts and uneven inscription survival, and lets that concession narrow the conclusion rather than decorating it',
          answer: 'Tests interpretations against alliances, trade, employment, patronage, carried by alliances with sultanates, Muslim soldiers, horse imports, and temple endowments rather than by general claims about the period',
          sources: 'Uses inscriptions, visitor accounts, and material evidence, tying each load-bearing claim to alliances with sultanates, Muslim soldiers, horse imports, and temple endowments and stating who produced each source and why',
          limits: 'Notes visitor exaggeration and inscription bias — marvelling visitor accounts and uneven inscription survival — rather than offering generic caution about incomplete evidence',
          noOverclaim: 'Avoids projecting modern communal categories backward; figures stay as ranges with period and category stated, and inference is marked where marvelling visitor accounts and uneven inscription survival is concerned',
          tone: 'Adjudicates a sensitive interpretation even-handedly, treating Vijayanagara kings, soldiers, and merchants as historical actors with reasons, without caricature, euphemism, or present-day slogans',
          nextStep: 'Names evidence that would shift the balance — comparing alliance, military, and trade records across Vijayanagara’s reigns — with the result that would change the answer stated in advance',
        },
        modelAnswer: {
          steelman: 'Vijayanagara arose after Sultanate invasions of the south, endowed temples, and claimed to protect dharma — resistance language is in the sources. Founding ideology was genuinely framed against Sultanate invasion, so the resistance label is not a later invention alone.',
          answer: 'Yet it allied with sultanates against Hindu neighbors, employed Muslim soldiers, imported horses through Muslim merchants, and taxed ocean trade like any regional power. Temple-empire and pragmatic readings explain this wider pattern; resistance explains founding ideology only. Alliances, Muslim soldiers, and horse imports test the resistance label against Vijayanagara’s pragmatic regional behavior.',
          limits: 'Visitor accounts marvel; inscriptions perform piety; court deliberations are lost. The concrete limit is marvelling visitor accounts and uneven inscription survival, so claims depending on it stay provisional and ranged.',
          tone: 'Ideology and pragmatism coexisted, as in most states. Deccan alliance records read against Vijayanagara inscriptions would sharpen the judgment. Pragmatic statecraft and temple patronage are treated as compatible, not as hypocrisy.',
        },
      },
    ],
    map: {
      title: 'Delhi Sultanate, regional states, Vijayanagara',
      dateLabel: 'c. 1200–1500 CE (schematic)',
      caveat:
        'Boundaries shifted with campaigns and rebellions; cores and capitals are shown, not fixed frontiers.',
      places: [
        { name: 'Delhi', note: 'Sultanate capital; sacked by Timur 1398', certainty: 'attested' },
        { name: 'Daulatabad', note: 'Tughlaq’s Deccan capital project', certainty: 'attested' },
        { name: 'Bengal', note: 'Regional sultanate in the delta', certainty: 'approximate' },
        { name: 'Gujarat', note: 'Regional sultanate and port trade', certainty: 'approximate' },
        { name: 'Vijayanagara / Hampi', note: 'Temple capital on the Tungabhadra', certainty: 'attested' },
        { name: 'Ajmer', note: 'Chishti Sufi center', certainty: 'attested' },
      ],
      routes: [{ from: 'Delhi', to: 'Daulatabad', note: 'Imperial corridor to the Deccan' }],
      refs: [R('asher-talbot-india-before-europe', 'chapters on political geography in Delhi Sultanate and regional states, c. 1200–1500')],
    },
    timeline: [
      { dateLabel: '1206', label: 'Delhi Sultanate founded', note: 'Qutbuddin Aibak after Ghurid conquests' },
      { dateLabel: '1296–1316', label: 'Alauddin Khalji', note: 'Expansion, price controls, heavy taxation' },
      { dateLabel: '1325–1351', label: 'Muhammad bin Tughlaq', note: 'Capital shift, token currency, strain' },
      { dateLabel: '1336', label: 'Vijayanagara founded', note: 'Temple-empire in the south' },
      { dateLabel: '1398', label: 'Timur sacks Delhi', note: 'Fragmentation; regional states strengthen' },
    ],
    reading: [
      ['asher-talbot-india-before-europe', 'Sultanate, regional states, Vijayanagara in depth'],
      ['new-cambridge-history-of-islam', 'Sufism and Islam in South Asia'],
      ['thapar-early-india', 'Background to AD 1300 and institutional comparisons'],
      ['openstax-world-history-volume-1', 'Open textbook orientation (cite and link only)'],
    ],
  }),
  makeUnit({
    id: 'g10',
    sectionId: 'south-asia',
    title: 'Mughal government and society',
    question:
      'How did Mughal emperors govern a vast, diverse empire through mansabdari service, land revenue, and religious policy — and where did imperial power meet its limits?',
    summary:
      'Babur to Aurangzeb: mansab ranks and jagir assignments, zabt revenue assessment, Akbar’s sulh-i kul and Rajput alliances, agrarian production and zamindars, court culture, and imperial strain, 1526–1707.',
    entry: {
      invitation:
        'The Mughals ruled more people than any contemporary European state, from Kabul to Bengal and deep into the Deccan — through ranked imperial service, measured land revenue, and alliances with Hindu kings.',
      whyItMatters:
        'Mughal institutions — revenue assessment, service nobility, court culture — shaped South Asia long after the empire fragmented, and debates over Akbar’s tolerance and Aurangzeb’s orthodoxy still carry political charge that evidence must discipline.',
      shortAnswer:
        'Babur, a Timurid prince from Central Asia, defeated the Lodi sultanate at Panipat in 1526; after his son Humayun lost and regained the throne, Akbar (r. 1556–1605) built the empire’s durable system. Imperial servants held mansab ranks determining pay and troop obligations, paid through jagir revenue assignments that were in principle transferable. Land revenue was assessed by measurement and crop rates (zabt) in core regions, collected through zamindar intermediaries who held local power. Akbar allied with Rajput kings, abolished the jizya tax on non-Muslims, and promoted sulh-i kul — peace with all — in court policy and religious discussion; Jahangir and Shah Jahan expanded court culture and architecture, including the Taj Mahal. Aurangzeb (r. 1658–1707) expanded into the Deccan, reimposed jizya, and faced Maratha, Sikh, and regional resistance; long Deccan wars strained finances and the jagir system. Agrarian production, textile manufacture, and trade flourished in many regions, while peasants bore heavy revenue demands and famine risk.',
      canSay: [
        'Mansab ranks and jagir assignments organized imperial service; zabt assessment measured land crops in core regions.',
        'Akbar combined Rajput alliances, jizya abolition, and sulh-i kul; Aurangzeb reversed some policies and expanded south.',
        'Zamindar intermediaries and local powers limited direct imperial control everywhere.',
      ],
      shouldNotClaim: [
        'That Akbar created modern secularism or Aurangzeb simply destroyed a tolerant empire — both readings flatten evidence.',
        'That Mughal administration was uniformly centralized; revenue practice varied greatly by region.',
      ],
      sixtySeconds:
        'Akbar built the Mughal system: ranked mansabdar service paid by jagir assignments, measured land revenue, Rajput alliances, and a policy of peace with all. His successors added court splendor; Aurangzeb expanded into the Deccan, reimposed jizya, and strained the system against Maratha and regional resistance. Local zamindars always mediated imperial power.',
      whereThisLands:
        'Imperial strain and regional assertion — Marathas, successor states, and a trading company turning political — are the next unit.',
    },
    hours: 5,
    accelerated: true,
    period: { primary: 'P5', dateRange: '1526–1707' },
    prerequisites: ['g05'],
    claims: [
      { id: 'C01', claim: 'Mansab ranks and jagir assignments organized imperial service and pay.' },
      { id: 'C02', claim: 'Zabt revenue assessment measured land crops in core regions; practice varied.' },
      { id: 'C03', claim: 'Zamindar intermediaries mediated between empire and village.' },
      { id: 'C04', claim: 'Akbar allied with Rajputs, abolished jizya, promoted sulh-i kul.' },
      { id: 'C05', claim: 'Aurangzeb expanded in Deccan, reimposed jizya, faced widening resistance.' },
      { id: 'C06', claim: 'Agrarian production, textiles, and trade flourished alongside heavy demands.' },
      { id: 'C07', claim: 'Court culture and architecture projected imperial legitimacy.' },
      { id: 'C08', claim: 'Jagir shortages and Deccan wars strained the imperial system by 1707.' },
      { id: 'C09', claim: 'Religious policy varied by emperor and region; simple tolerance and tyranny labels flatten it.' },
    ],
    sections: {
      narrative: [
        B('Babur’s victory at Panipat (1526) used artillery and Central Asian tactics against Ibrahim Lodi; his memoirs, the Baburnama, give a conqueror’s candid voice. Humayun lost the empire to Sher Shah Suri, whose revenue and road reforms the Mughals later absorbed, then regained it with Persian help. Akbar’s long reign conquered Gujarat, Bengal, Kashmir, and much of the Deccan frontier, while Rajput alliances through marriage and service bound western kings into the imperial nobility.', ['C04'], [R('asher-talbot-india-before-europe', 'chapters on Mughal founding and Akbar')], 'Founding and Akbar’s system'),
        B('Jahangir and Shah Jahan consolidated court culture — painting ateliers, gardens, the Taj Mahal (completed c. 1653) — and campaigned in the Deccan and northwest with mixed success. Succession wars, a structural feature without primogeniture, decided each reign. Aurangzeb won the succession, ruled 49 years, annexed Bijapur and Golconda, and spent his last decades campaigning against Marathas in the Deccan, dying there in 1707 with the empire at maximum extent and deep strain.', ['C05', 'C07', 'C08'], [R('asher-talbot-india-before-europe', 'chapters on later Mughals in Mughal government and society, 1526–1707')], 'Splendor and strain'),
        B('Imperial government ran on paper: farmans (decrees), revenue records, court chronicles such as Abu’l-Fazl’s Akbarnama and Ain-i Akbari, and news reports from provinces. Persian was the court language; regional languages flourished in literature and administration below. The archive’s richness — and its court perspective — defines what can be known in detail and what must be inferred.', ['C01', 'C02'], [R('new-cambridge-history-of-india', 'chapters on Mughal state and sources')], 'An empire of paper'),
      ],
      society: [
        B('The mansabdari system ranked imperial servants by zat (personal rank) and sawar (cavalry obligation), paid in cash or jagir assignments of land revenue, transferable in principle to prevent local entrenchment. Nobles were diverse — Turanis, Iranis, Afghans, Rajputs, Marathas later — and competed for jagirs whose supply lagged demand as the empire expanded and assignments multiplied.', ['C01', 'C08'], [R('asher-talbot-india-before-europe', 'chapters on mansabdari in Mughal government and society, 1526–1707')], 'Service nobility'),
        B('Agrarian society produced the revenue: peasants cultivated rice, wheat, cotton, indigo, and sugar; zamindars — hereditary local chiefs and landholders — collected and remitted taxes, kept shares, and commanded local force. Zabt assessment by measurement and crop-rate schedules applied in core provinces; elsewhere tribute, customary rates, or farming of revenue prevailed. Famine, especially in the Deccan and Gujarat in the 1630s, exposed peasants to revenue demand without relief.', ['C02', 'C03', 'C06'], [R('new-cambridge-history-of-india', 'chapters on agrarian system in Mughal government and society, 1526–1707')], 'Peasants, zamindars, assessment'),
        B('Textile production — Bengal muslins, Gujarat and Coromandel cottons — supplied Indian Ocean and European trade through merchant networks, dadni advances to weavers, and port cities such as Surat and Masulipatnam. Court demand for luxury goods, building, and painting employed artisans at scale. Commercial wealth coexisted with agrarian extraction; merchants negotiated with officials rather than ruling territory.', ['C06', 'C07'], [R('asher-talbot-india-before-europe', 'chapters on trade and manufacture')], 'Textiles and trade'),
      ],
      evidence: [
        B('Court chronicles and the Ain-i Akbari’s statistical gazetteer are the core dossier, supplemented by farmans, revenue documents, European travelers’ accounts, and regional records in Marathi, Bengali, and other languages. Abu’l-Fazl wrote ideology as well as information: Akbar as divinely illumined ruler. Revenue figures require the same skepticism as any state’s self-report.', ['C02', 'C04'], [R('new-cambridge-history-of-india', 'chapters on sources in Mughal government and society, 1526–1707')], 'Chronicles and gazetteers'),
        B('Architecture and painting are political evidence: Akbar’s Fatehpur Sikri, Shah Jahan’s Taj Mahal and Delhi’s Red Fort, and atelier paintings mixing Persian, Indian, and European motifs project legitimacy and cosmopolitan court culture. They show resources and intended image, not subject welfare — a distinction travelers’ praise of splendor often blurred.', ['C07'], [R('asher-talbot-india-before-europe', 'chapters on court culture in Mughal government and society, 1526–1707')], 'Building legitimacy'),
        B('Religious policy evidence is documentary and specific: jizya abolition and reimposition orders, temple grants and destructions, court debates, Sufi and bhakti literature, and regional records. Generalizing from selected orders to empire-wide practice — in either direction — is the common error; enforcement varied with officials, region, and war.', ['C09', 'C04', 'C05'], [R('new-cambridge-history-of-islam', 'chapters on Mughal religious policy')], 'Policy versus practice'),
      ],
      interpretations: [
        B('Akbar’s sulh-i kul is read as principled tolerance, as pragmatic statecraft binding diverse elites, and as imperial ideology placing the emperor above sects. The evidence supports combination: abolishing jizya and pilgrimage taxes, Rajput alliances, and court religious discussion served legitimacy and integration together. Modern secularism is an anachronistic label for a premodern imperial policy.', ['C04', 'C09'], { synthesis: 'Weighs Akbar-tolerance and Aurangzeb-decline templates against fiscal and alliance evidence in Asher and Talbot and the New Cambridge History of India; the combined verdict is original here.' }, 'Akbar: tolerance or statecraft?'),
        B('Aurangzeb is read as orthodox reactionary undoing Akbar, as a capable administrator expanding empire, and as both in different domains. Jizya reimposition and some temple destructions are documented, as are temple grants, Hindu officials, and pragmatic alliances. Deccan overextension and jagir strain explain imperial crisis more comprehensively than personal orthodoxy alone.', ['C05', 'C08', 'C09'], [R('new-cambridge-history-of-india', 'chapters on Aurangzeb debate in Mughal government and society, 1526–1707')], 'Aurangzeb reassessed'),
        B('Mughal decline is debated among jagir crisis, agrarian over-extraction, regional assertion, military change, and succession politics. Current accounts combine them: the system’s success incorporated regional elites who later asserted autonomy, while Deccan wars consumed resources. Fragmentation after 1707 was transformation into successor states, not social collapse.', ['C08'], { synthesis: 'Weighs Aurangzeb-centred, fiscal, and regional-power explanations of Mughal fragmentation; the combined weighting combines Asher and Talbot with the New Cambridge History of India.' }, 'Why did the empire fragment?'),
      ],
      limits: [
        B('P5 (1500–1800) contains Mughal rise and fragmentation plus successor states; this unit ends in 1707, with regional chronologies — Deccan, Bengal, Maratha country — diverging well before. Sri Lanka and the far south remained largely outside Mughal rule, under their own kingdoms and European coastal enclaves.', ['C05'], [R('asher-talbot-india-before-europe', 'chapters on chronology in Mughal government and society, 1526–1707')], 'Chronology note'),
        B('Revenue statistics, population estimates, and living standards rest on partial records and traveler impressions; peasant and women’s voices are mediated by officials and chroniclers. Strong claims concern institutions and policy; weak claims concern welfare and enforcement at village level. Assessed revenue in imperial records must be separated from collections, and traveler impressions of wealth or poverty checked against regional documents and price evidence.', ['C02', 'C06'], [R('new-cambridge-history-of-india', 'chapters on evidence limits for Mughal government and society, 1526–1707')], 'Honest limits'),
      ],
    },
    cards: [
      { id: 'g10-card-1', front: 'What were mansab and jagir?', back: 'Mansab: imperial rank (zat and sawar) setting pay and troop obligation. Jagir: transferable assignment of land revenue to pay the mansabdar.', claimIds: ['C01', 'C07'], refs: [R('asher-talbot-india-before-europe', 'chapters on mansabdari in Mughal government and society, 1526–1707')] },
      { id: 'g10-card-2', front: 'What was zabt assessment, and where did it apply?', back: 'Land measurement with crop-rate schedules for revenue, applied in core provinces; elsewhere tribute or customary rates prevailed.', claimIds: ['C02'], refs: [R('new-cambridge-history-of-india', 'chapters on zabt in Mughal government and society, 1526–1707')] },
      { id: 'g10-card-3', front: 'Who were zamindars?', back: 'Hereditary local chiefs and landholders who collected revenue, kept shares, and commanded local force — mediating empire and village.', claimIds: ['C03'], refs: [R('new-cambridge-history-of-india', 'chapters on zamindars in Mughal government and society, 1526–1707')] },
      { id: 'g10-card-4', front: 'What did Akbar’s sulh-i kul involve in practice?', back: 'Peace with all: Rajput alliances, jizya and pilgrimage-tax abolition, court religious discussion, diverse imperial nobility.', claimIds: ['C04'], refs: [R('asher-talbot-india-before-europe', 'chapters on sulh-i kul in Mughal government and society, 1526–1707')] },
      { id: 'g10-card-5', front: 'What marked Aurangzeb’s reign?', back: 'Deccan annexations, jizya reimposition, Maratha and Sikh and regional resistance, and fiscal-military strain over 49 years.', claimIds: ['C05', 'C08'], refs: [R('new-cambridge-history-of-india', 'chapters on Aurangzeb in Mughal government and society, 1526–1707')] },
      { id: 'g10-card-6', front: 'Why is “Akbar the secularist” anachronistic?', back: 'Sulh-i kul was premodern imperial policy binding diverse elites under the emperor, not modern separation of religion and state.', claimIds: ['C09', 'C04'], refs: [R('asher-talbot-india-before-europe', 'chapters on interpretations in Mughal government and society, 1526–1707')] },
      { id: 'g10-card-7', front: 'What did the Ain-i Akbari provide, and with what bias?', back: 'A statistical gazetteer of empire by Abu’l-Fazl — rich data framed by ideology of Akbar as divinely illumined ruler.', claimIds: ['C02'], refs: [R('new-cambridge-history-of-india', 'chapters on Ain-i Akbari in Mughal government and society, 1526–1707')] },
      { id: 'g10-card-8', front: 'How did textile trade organize production?', back: 'Merchant advances (dadni) to weavers, port cities such as Surat, and Indian Ocean and European demand for Bengal and Coromandel cottons.', claimIds: ['C06'], refs: [R('asher-talbot-india-before-europe', 'chapters on textiles in Mughal government and society, 1526–1707')] },
    ],
    quiz: [
      { id: 'g10-q1', question: 'A jagir was…', options: ['hereditary temple land held by brahmana families tax-free forever', 'a Sufi hospice endowed with villages for feeding travelers and disciples', 'a transferable revenue assignment paying imperial service', 'a merchant guild share paying dividends'], correct: 2, explanation: 'Jagirs paid mansabdars and were in principle transferable.', claimIds: ['C01'], refs: [R('asher-talbot-india-before-europe', 'chapters on jagir in Mughal government and society, 1526–1707')] },
      { id: 'g10-q2', question: 'Akbar’s religious policy included…', options: ['imposing jizya empire-wide and closing Hindu temples in every province', 'converting the imperial court to Buddhism and banning Sufi orders', 'banning Rajput alliances and excluding Hindus', 'abolishing jizya and allying with Rajput kings under a policy'], correct: 3, explanation: 'Sulh-i kul combined tolerance measures with elite integration.', claimIds: ['C04'], refs: [R('asher-talbot-india-before-europe', 'chapters on Akbar in Mughal government and society, 1526–1707')] },
      { id: 'g10-q3', question: 'Zamindars mattered because they…', options: ['mediated revenue collection with local power', 'commanded imperial fleets guarding trade between Surat and Arabia', 'were foreign merchants who financed campaigns', 'wrote court chronicles recording the emperor’s daily audiences and hunts'], correct: 0, explanation: 'Local intermediaries limited direct imperial control.', claimIds: ['C03'], refs: [R('new-cambridge-history-of-india', 'chapters on zamindars in Mughal government and society, 1526–1707')] },
      { id: 'g10-q4', question: 'Aurangzeb’s reign ended with…', options: ['conquest of Sri Lanka and annexation of its coastal kingdoms', 'empire at maximum extent but strained by Deccan wars', 'capital moved permanently to Kabul to govern the northwest frontier', 'abolition of the mansabdari system and payment of officials'], correct: 1, explanation: 'Expansion and strain coincided by 1707.', claimIds: ['C05', 'C08'], refs: [R('new-cambridge-history-of-india', 'chapters on Aurangzeb in Mughal government and society, 1526–1707')] },
      { id: 'g10-q5', question: 'Zabt assessment was…', options: ['applied uniformly everywhere', 'invented by the British after they acquired Bengal’s revenue administration', 'measurement and crop rates in core provinces, varying elsewhere', 'a tax on merchants only, collected at ports and inland customs posts'], correct: 2, explanation: 'Revenue practice varied greatly by region.', claimIds: ['C02'], refs: [R('new-cambridge-history-of-india', 'chapters on zabt in Mughal government and society, 1526–1707')] },
      { id: 'g10-q6', question: 'The best account of Mughal fragmentation combines…', options: ['one emperor’s orthodoxy alone', 'European conquest in 1707', 'famine alone, which emptied the countryside and bankrupted the court', 'jagir strain, regional assertion, succession politics, Deccan costs'], correct: 3, explanation: 'Multiple structural causes transformed empire into successor states.', claimIds: ['C08'], refs: [R('new-cambridge-history-of-india', 'chapters on decline in Mughal government and society, 1526–1707')] },
    ],
    prompts: [
      {
        id: 'g10-p1',
        title: 'Conflicting interpretations: Akbar’s tolerance, Aurangzeb’s orthodoxy',
        promptKind: 'conflicting-interpretations',
        scenario:
          'Popular accounts contrast tolerant Akbar with bigoted Aurangzeb. Evaluate that contrast against documented policies — jizya, temple grants and destructions, appointments, alliances — for both reigns, and construct a more adequate account of Mughal religious policy.',
        clarifying: ['Which policies are documented by orders, and which by later tradition?', 'How did enforcement vary by region and war?'],
        outline: ['State the popular contrast fairly', 'Examine Akbar’s record in full', 'Examine Aurangzeb’s record in full', 'Assess enforcement and regional variation', 'Construct a revised account'],
        claimIds: ['C04', 'C05', 'C09'],
        refs: [R('new-cambridge-history-of-islam', 'chapters on religious policy in Mughal government and society, 1526–1707')],
        rubricSourceIds: ['asher-talbot-india-before-europe', 'new-cambridge-history-of-india'],
        criteria: {
          steelman: 'States the strongest evidence for the popular contrast — full credit states the tolerant-Akbar and bigoted-Aurangzeb contrast in terms its proponents would recognise, with its best evidence named',
          concession: 'Concedes real policy differences between the reigns, specifically uneven regional records and court-centred sources for both reigns, and lets that concession narrow the conclusion rather than decorating it',
          answer: 'Tests contrast against grants, destructions, appointments, alliances, carried by jizya policy, temple grants and destructions, appointments, and Rajput alliances rather than by general claims about the period',
          sources: 'Distinguishes orders, chronicles, and later tradition, tying each load-bearing claim to jizya policy, temple grants and destructions, appointments, and Rajput alliances and stating who produced each source and why',
          limits: 'Notes enforcement variation and missing local records — uneven regional records and court-centred sources for both reigns — rather than offering generic caution about incomplete evidence',
          noOverclaim: 'Avoids modern secular and communal categories; figures stay as ranges with period and category stated, and inference is marked where uneven regional records and court-centred sources for both reigns is concerned',
          tone: 'Handles a politically charged contrast with precision, treating Akbar, Aurangzeb, Rajput kings, and Hindu officials as historical actors with reasons, without caricature, euphemism, or present-day slogans',
          nextStep: 'Names regional records that would test the revision — counting grants, destructions, and appointments reign by reign and region by region — with the result that would change the answer stated in advance',
        },
        modelAnswer: {
          steelman: 'Akbar abolished jizya and held religious debates; Aurangzeb reimposed jizya and destroyed some temples. The contrast has documentary anchors. The documentary anchors are real: jizya abolished then reimposed is not a modern invention.',
          answer: 'Akbar also waged conquest wars and placed emperor above sects as ideology; Aurangzeb also granted temples, employed Hindu officials, and allied pragmatically. Policy shifted with legitimacy needs, war, and region in both reigns. The revised account: imperial religious policy as statecraft with genuine conviction varying by ruler — neither modern tolerance nor uniform bigotry. Temple grants and destructions, appointments, and alliances must be counted for both reigns before the tolerance contrast can stand.',
          limits: 'Local enforcement is unevenly recorded; chronicle selection favors dramatic orders. The concrete limit is uneven regional records and court-centred sources for both reigns, so claims depending on it stay provisional and ranged.',
          tone: 'Precision serves everyone better than inherited caricature. Regional farman and temple records would test how orders landed locally. Conviction and statecraft are weighed together rather than forcing a choice between them.',
        },
      },
      {
        id: 'g10-p2',
        title: 'Sources under unequal power: the Ain-i Akbari as imperial self-description',
        promptKind: 'unequal-power',
        scenario:
          'Abu’l-Fazl’s Ain-i Akbari presents revenue statistics, court regulations, and an ideology of Akbar’s divine illumination. Analyze how to use its data while discounting its framing, and what corroboration you would seek for revenue and welfare claims.',
        clarifying: ['Which parts are data, which are ideology, and how do they interleave?', 'What would peasants’ or zamindars’ records show differently?'],
        outline: ['Describe the text’s production and purpose', 'Separate data from framing', 'Identify likely distortions', 'Seek corroboration in regional and European records', 'State usable conclusions'],
        claimIds: ['C01', 'C02', 'C06'],
        refs: [R('new-cambridge-history-of-india', 'chapters on Ain-i Akbari in Mughal government and society, 1526–1707')],
        rubricSourceIds: ['new-cambridge-history-of-india', 'asher-talbot-india-before-europe'],
        criteria: {
          steelman: 'States the Ain’s unique value as statistical gazetteer — full credit states the Ain-i-Akbari as a statistical goldmine in terms its proponents would recognise, with its best evidence named',
          concession: 'Concedes its data underpin much Mughal economic history, specifically peasant experience filtered through officials’ categories, and lets that concession narrow the conclusion rather than decorating it',
          answer: 'Separates data, framing, and likely distortion with examples, carried by assessed against collected revenue, regional documents, factory records, and price series rather than by general claims about the period',
          sources: 'Corroborates with regional records and traveler accounts critically, tying each load-bearing claim to assessed against collected revenue, regional documents, factory records, and price series and stating who produced each source and why',
          limits: 'Names missing peasant-side documentation — peasant experience filtered through officials’ categories — rather than offering generic caution about incomplete evidence',
          noOverclaim: 'Avoids treating assessed revenue as collected revenue; figures stay as ranges with period and category stated, and inference is marked where peasant experience filtered through officials’ categories is concerned',
          tone: 'Uses a court source critically without discarding it, treating Abu’l-Fazl, revenue officials, and peasants as historical actors with reasons, without caricature, euphemism, or present-day slogans',
          nextStep: 'Proposes a specific corroboration exercise — checking Ain figures against regional and European factory records — with the result that would change the answer stated in advance',
        },
        modelAnswer: {
          steelman: 'No other source gives comparable province-by-province revenue, prices, and regulations; Mughal economic history would be far poorer without it. No rival source matches its provincial detail, which is why criticism must improve its use rather than discard it.',
          answer: 'Its framing presents Akbar as divinely illumined and the empire as ordered; assessed revenue (jama) exceeds collections, and welfare claims serve legitimacy. Corroborate with regional documents, European factory records, and price series, each with their own interests. Assessed revenue must be separated from collections, and Ain figures checked against regional and factory records.',
          limits: 'Peasant experience appears through officials’ categories; famine relief claims are hard to verify locally. The concrete limit is peasant experience filtered through officials’ categories, so claims depending on it stay provisional and ranged.',
          tone: 'Use the data, discount the halo — and say which you are doing. Exercise: compare Ain revenue for one province with later regional records. Using a court text critically is presented as normal historical work, not debunking.',
        },
      },
    ],
    map: {
      title: 'Mughal Empire and its regions',
      dateLabel: '1526–1707 (schematic)',
      caveat:
        'Maximum extent under Aurangzeb shown conceptually; control thinned toward frontiers and varied by province.',
      places: [
        { name: 'Delhi / Agra', note: 'Imperial capitals', certainty: 'attested' },
        { name: 'Fatehpur Sikri', note: 'Akbar’s court city', certainty: 'attested' },
        { name: 'Lahore', note: 'Northwestern imperial city', certainty: 'attested' },
        { name: 'Bengal', note: 'Rich delta province, textiles and rice', certainty: 'approximate' },
        { name: 'Deccan', note: 'Aurangzeb’s annexations and long wars', certainty: 'approximate' },
        { name: 'Surat', note: 'Great western port', certainty: 'attested' },
      ],
      routes: [{ from: 'Agra', to: 'Surat', note: 'Trade and pilgrimage corridor to the sea' }],
      refs: [R('asher-talbot-india-before-europe', 'chapters on imperial geography in Mughal government and society, 1526–1707')],
    },
    timeline: [
      { dateLabel: '1526', label: 'Babur wins at Panipat', note: 'Mughal Empire founded' },
      { dateLabel: '1556–1605', label: 'Akbar’s reign', note: 'Mansabdari, zabt, Rajput alliances, sulh-i kul' },
      { dateLabel: 'c. 1653', label: 'Taj Mahal completed', note: 'Shah Jahan’s court culture at its height' },
      { dateLabel: '1658–1707', label: 'Aurangzeb’s reign', note: 'Deccan expansion, jizya reimposed, strain' },
      { dateLabel: '1707', label: 'Death of Aurangzeb', note: 'Fragmentation into successor states accelerates' },
    ],
    reading: [
      ['asher-talbot-india-before-europe', 'Mughal government, society, and interpretation debates'],
      ['new-cambridge-history-of-india', 'Mughal state, agrarian system, decline debate'],
      ['new-cambridge-history-of-islam', 'Religious policy in Islamic-world context'],
      ['openstax-world-history-volume-2', 'Open textbook orientation (cite and link only)'],
    ],
  }),
  makeUnit({
    id: 'g11',
    sectionId: 'south-asia',
    title: 'Regional powers and European trading companies',
    question:
      'How did Maratha expansion, successor states, and textile commerce interact with European trading companies — and how did the East India Company acquire political power?',
    summary:
      'Shivaji and Maratha confederacy, Mughal successor states, Bengal textiles and world trade, Plassey and Buxar, Company revenue rule, and Mysore’s resistance, c. 1650–1800.',
    entry: {
      invitation:
        'In 1700, South Asia was rich, commercially dynamic, and politically plural — Maratha horsemen, Bengal nawabs, Mysore sultans. Within a century a London trading company collected Bengal’s taxes. How?',
      whyItMatters:
        'The Company’s rise was not inevitable or purely military: it combined Indian finance, alliances, and revenue rights with European naval power and corporate organization. Understanding the mechanism matters for judging colonialism’s origins.',
      shortAnswer:
        'As Mughal power fragmented after 1707, regional powers rose. The Maratha confederacy under Peshwas collected chauth tribute across much of India. Successor states in Bengal, Awadh, and Hyderabad kept Mughal forms with local rulers. Mysore under Haidar Ali and Tipu Sultan built a militarized state, and Sikh misls controlled Punjab. Bengal’s textiles and raw silk drew European companies competing for trade, paying customs and negotiating farmans. The English East India Company, armed and fortified at Madras, Bombay, and Calcutta, intervened in succession disputes. Victory at Plassey (1757), arranged with Mir Jafar’s defection and Indian bankers’ finance, gave it Bengal’s revenues. The diwani grant of 1765, after Buxar, confirmed that revenue right. Company armies of Indian sepoys, paid from Indian taxes, then defeated or subordinated Mysore, the Marathas, and other powers by 1803–1818, while its commercial monopoly and revenue demands reshaped textile production and agrarian relations.',
      canSay: [
        'Maratha, successor-state, Mysore, and Sikh powers made the 18th century plural and dynamic, not a vacuum.',
        'Plassey and the 1765 diwani gave the Company Bengal’s revenues, funding sepoy armies from Indian taxes.',
        'Indian bankers, allies, and soldiers were integral to Company expansion, alongside European naval and corporate advantages.',
      ],
      shouldNotClaim: [
        'That Company conquest was inevitable, or achieved by British soldiers alone — sepoys, allies, and finance were central.',
        'That precolonial India was stagnant; textile exports and regional states were commercially vigorous.',
      ],
      sixtySeconds:
        'Mughal fragmentation produced vigorous regional powers — Marathas, Bengal, Mysore — and a textile trade Europeans competed for. The East India Company turned trade privileges into territorial revenue at Plassey and the 1765 diwani, then used Indian taxes and sepoys to subordinate other powers. Conquest was contingent, financed, and collaborative as much as military.',
      whereThisLands:
        'Company rule’s taxation, annexation, and military grievances — and the great rebellion they provoked — are next.',
    },
    hours: 5,
    accelerated: false,
    period: { primary: 'P5', secondary: 'P6', dateRange: 'c. 1650–1800' },
    prerequisites: ['g10'],
    claims: [
      { id: 'C01', claim: 'Maratha confederacy collected chauth and contested power across India.' },
      { id: 'C02', claim: 'Successor states kept Mughal forms under regional rulers.' },
      { id: 'C03', claim: 'Bengal textiles and silk drew competing European companies.' },
      { id: 'C04', claim: 'Plassey (1757) and diwani (1765) gave Company Bengal revenues.' },
      { id: 'C05', claim: 'Sepoy armies paid from Indian taxes powered further expansion.' },
      { id: 'C06', claim: 'Mysore under Haidar and Tipu resisted with militarized state-building.' },
      { id: 'C07', claim: 'Indian bankers, allies, and soldiers were integral to Company rise.' },
      { id: 'C08', claim: 'Company revenue demands reshaped agrarian and textile relations.' },
      { id: 'C09', claim: '18th-century India was commercially dynamic and politically plural.' },
    ],
    sections: {
      narrative: [
        B('Shivaji (d. 1680) built a Maratha kingdom in the western Deccan through guerrilla warfare, fortified hill country, and revenue administration; after Aurangzeb’s death, Peshwa-led Maratha armies collected chauth — a quarter share of revenue claimed as protection tribute — across Malwa, Gujarat, and into the north, defeating or taxing successor states. Defeat by Ahmad Shah Abdali at Panipat in 1761 checked northern expansion without ending Maratha power.', ['C01', 'C09'], [R('new-cambridge-history-of-india', 'chapters on Maratha expansion in regional powers and trading companies, c. 1650–1800')], 'Maratha confederacy'),
        B('Successor states — Bengal under Murshid Quli Khan and successors, Awadh, Hyderabad — retained Mughal titles, revenue systems, and court culture while ruling independently and negotiating with Marathas, Afghans, and European companies. Bengal, the richest province, exported textiles and silk through European factories at Calcutta, Chandannagar, and Chinsurah, whose privileges rested on imperial farmans and nawabi tolerance.', ['C02', 'C03'], [R('metcalf-concise-history-of-modern-india', 'chapters on successor states in regional powers and trading companies, c. 1650–1800')], 'Successor states and trade'),
        B('Conflict over fortification and succession brought war: Clive’s victory at Plassey (1757) owed as much to Mir Jafar’s arranged defection and Jagat Seth bankers’ finance as to battle. After Buxar (1764), the Mughal emperor granted the Company diwani — revenue administration of Bengal, Bihar, and Orissa — in 1765. Company rule began as tax collection behind a nawabi façade, funding sepoy armies that defeated Mysore (1799) and the Marathas (1803–1818).', ['C04', 'C05', 'C07'], [R('metcalf-concise-history-of-modern-india', 'chapters on Plassey to diwani')], 'Plassey, Buxar, diwani'),
      ],
      society: [
        B('Textile production linked village weavers to world markets: merchant advances, specialized weaving castes and towns, and European demand for Bengal muslins and Coromandel cottons. Company monopsony — forced prices, coercion of weavers — after 1765 distorted this system, while British industrial textiles later undercut it. Deindustrialization timing and scale remain debated; regional variation is essential.', ['C03', 'C08'], [R('new-cambridge-history-of-india', 'chapters on textile economy in regional powers and trading companies, c. 1650–1800')], 'Weavers and world markets'),
        B('Indian finance underwrote politics: banking houses such as the Jagat Seths lent to nawabs, Marathas, and the Company, moved money through hundis, and influenced succession outcomes. Sepoys — Indian soldiers in Company service — came from peasant communities for whom military employment was a livelihood strategy. Colonial conquest was thus staffed and financed substantially from within South Asia.', ['C07', 'C05'], [R('metcalf-concise-history-of-modern-india', 'chapters on finance and sepoys')], 'Bankers and sepoys'),
        B('Mysore under Haidar Ali and Tipu Sultan (r. 1782–1799) pursued militarized modernization: revenue reorganization, state trade monopolies, rocket artillery, and diplomacy with France. Tipu’s defeat and death at Seringapatam in 1799 removed the Company’s most formidable southern rival. Mysore shows regional states innovating under pressure, not merely decaying.', ['C06', 'C09'], [R('new-cambridge-history-of-india', 'chapters on Mysore in regional powers and trading companies, c. 1650–1800')], 'Mysore’s alternative'),
      ],
      evidence: [
        B('Company records — factory consultations, revenue proceedings, correspondence — document decisions with corporate self-justification; Indian sources in Persian, Marathi, and Bengali, bankers’ records, and successor-state archives give counterpoints. The archive imbalance favors Company perspectives unless deliberately corrected, a methodological warning for all colonial history that follows.', ['C04', 'C07'], [R('uk-national-archives-discovery', 'catalogue entries on East India Company records')], 'An unbalanced archive'),
        B('Trade statistics, customs records, and textile samples track commerce, while revenue settlements document extraction. Famine in Bengal in 1769–70, killing perhaps a third of the population amid Company revenue demands and drought, is documented in Company and Indian sources whose estimates vary. Numbers require ranges, not false precision.', ['C08'], [R('metcalf-concise-history-of-modern-india', 'chapters on Bengal famine in regional powers and trading companies, c. 1650–1800')], 'Trade, revenue, famine'),
        B('European travelers and Company servants described courts and cities with commercial and moral agendas; Indian court histories and Maratha bakhars narrate politics from within. Reading them together exposes both Company dependence on Indian allies and Indian elites’ strategic use of Company power against rivals — collaboration and resistance as simultaneous strategies.', ['C07', 'C09'], [R('new-cambridge-history-of-india', 'chapters on sources in regional powers and trading companies, c. 1650–1800')], 'Reading across archives'),
      ],
      interpretations: [
        B('Company conquest is explained by military superiority, by Indian political fragmentation, by finance and alliance politics, and by corporate-state structure backed by British naval power and parliamentary charter. Current accounts combine them with contingency: Plassey was a negotiated betrayal as much as a battle, and outcomes elsewhere — Mysore, Maratha wars — were hard-fought.', ['C04', 'C07'], { synthesis: 'Weighs decline-of-Mughals against regional-state vitality and Company coercion in Metcalf and the New Cambridge History of India; the sequenced judgment combines all three.' }, 'Why did the Company win?'),
        B('The 18th century is read as decline after Mughal fall and as dynamic regional reordering with commercial growth. Evidence of textile exports, banking, urban growth in regional capitals, and state-building supports dynamism alongside warfare and fiscal pressure. “Decline” measured against Mughal unity mistakes one political form for prosperity itself.', ['C09'], [R('new-cambridge-history-of-india', 'chapters on eighteenth century debate')], 'Decline or reordering?'),
        B('Deindustrialization — Company coercion and later British imports destroying textile livelihoods — is debated in timing, mechanism, and regional incidence. Weaver coercion under monopsony is documented; aggregate export decline followed industrial competition in the 19th century. Distinguishing Company commercial policy from later industrial imports keeps the argument precise.', ['C08', 'C03'], { synthesis: 'Weighs deindustrialization claims against regional textile adaptation in Metcalf and Allen; the combined judgment is original here.' }, 'Deindustrialization debated'),
      ],
      limits: [
        B('The unit crosses 1800 into P6 because Company subordination of Marathas and Mysore completed then; regional chronologies — Punjab under Sikhs until 1849, Nepal independent — diverge. Sri Lanka passed from Dutch to British coastal rule in 1796–1815 on its own track. Mysore, the Marathas, and the Company also ran on different fiscal clocks, so a single 1707 turning point misleads.', ['C05'], [R('metcalf-concise-history-of-modern-india', 'chapters on chronology in regional powers and trading companies, c. 1650–1800')], 'Chronology note'),
        B('Revenue and trade figures come from interested records; weaver, peasant, and sepoy voices are mediated. Strong claims concern mechanisms of Company power; weak claims concern exact welfare effects region by region without local study. Company records document mechanisms of conquest and revenue extraction more reliably than they measure welfare, which varied sharply between weaving districts, agrarian regions, and ports.', ['C08'], [R('new-cambridge-history-of-india', 'chapters on evidence limits for regional powers and trading companies, c. 1650–1800')], 'Honest limits'),
      ],
    },
    cards: [
      { id: 'g11-card-1', front: 'What was chauth?', back: 'A quarter share of revenue Marathas claimed as protection tribute across territories they raided or dominated.', claimIds: ['C01'], refs: [R('new-cambridge-history-of-india', 'chapters on chauth in regional powers and trading companies, c. 1650–1800')] },
      { id: 'g11-card-2', front: 'What were successor states?', back: 'Bengal, Awadh, Hyderabad and others keeping Mughal forms under independent regional rulers after imperial fragmentation.', claimIds: ['C02'], refs: [R('metcalf-concise-history-of-modern-india', 'chapters on successor states in regional powers and trading companies, c. 1650–1800')] },
      { id: 'g11-card-3', front: 'Why was Plassey (1757) more than a battle?', back: 'Mir Jafar’s arranged defection and Jagat Seth finance decided it; Company victory rested on alliance politics and Indian money.', claimIds: ['C04', 'C07'], refs: [R('metcalf-concise-history-of-modern-india', 'chapters on Plassey in regional powers and trading companies, c. 1650–1800')] },
      { id: 'g11-card-4', front: 'What was the diwani of 1765?', back: 'Mughal grant to the Company of revenue administration for Bengal, Bihar, and Orissa after Buxar — tax power behind a nawabi façade.', claimIds: ['C04'], refs: [R('metcalf-concise-history-of-modern-india', 'chapters on diwani in regional powers and trading companies, c. 1650–1800')] },
      { id: 'g11-card-5', front: 'Who staffed and paid for Company armies?', back: 'Indian sepoys, paid from Indian land revenues — conquest financed and manned substantially from within South Asia.', claimIds: ['C05', 'C07'], refs: [R('metcalf-concise-history-of-modern-india', 'chapters on sepoys in regional powers and trading companies, c. 1650–1800')] },
      { id: 'g11-card-6', front: 'How did Tipu Sultan’s Mysore resist?', back: 'Militarized state-building: revenue reorganization, state trade, rocket artillery, French diplomacy — until defeat in 1799.', claimIds: ['C06'], refs: [R('new-cambridge-history-of-india', 'chapters on Tipu in regional powers and trading companies, c. 1650–1800')] },
      { id: 'g11-card-7', front: 'Why is “18th-century decline” misleading?', back: 'Textile exports, banking, regional capitals, and state-building show dynamic reordering; decline measures only Mughal unity.', claimIds: ['C09'], refs: [R('new-cambridge-history-of-india', 'chapters on eighteenth century in regional powers and trading companies, c. 1650–1800')] },
      { id: 'g11-card-8', front: 'What happened in Bengal in 1769–70?', back: 'Famine amid drought and Company revenue demands killed perhaps a third of the population; estimates vary by source.', claimIds: ['C08'], refs: [R('metcalf-concise-history-of-modern-india', 'chapters on famine in regional powers and trading companies, c. 1650–1800')] },
    ],
    quiz: [
      { id: 'g11-q1', question: 'Maratha chauth was…', options: ['a quarter revenue share claimed as protection tribute', 'a Company customs duty collected at Calcutta and Bombay ports', 'a temple tax paid by pilgrims visiting Maratha-controlled shrines', 'a Sufi offering distributed to hospices'], correct: 0, explanation: 'Chauth funded Maratha confederacy power across regions.', claimIds: ['C01'], refs: [R('new-cambridge-history-of-india', 'chapters on chauth in regional powers and trading companies, c. 1650–1800')] },
      { id: 'g11-q2', question: 'The diwani grant of 1765 gave the Company…', options: ['the Mughal throne itself', 'revenue administration of Bengal, Bihar, Orissa', 'monopoly of all Asian trade', 'Ceylon, ceded by the Dutch after their defeat'], correct: 1, explanation: 'Tax power in Bengal funded Company armies and expansion.', claimIds: ['C04'], refs: [R('metcalf-concise-history-of-modern-india', 'chapters on diwani in regional powers and trading companies, c. 1650–1800')] },
      { id: 'g11-q3', question: 'Plassey’s outcome depended heavily on…', options: ['British naval bombardment of Delhi forcing the emperor to surrender', 'Maratha alliance with Clive', 'Mir Jafar’s defection and Indian banker finance', 'French surrender of Pondicherry'], correct: 2, explanation: 'Alliance politics and finance decided the battle’s context.', claimIds: ['C07', 'C04'], refs: [R('metcalf-concise-history-of-modern-india', 'chapters on Plassey in regional powers and trading companies, c. 1650–1800')] },
      { id: 'g11-q4', question: 'Tipu Sultan’s Mysore is evidence that regional states…', options: ['welcomed Company rule and invited British garrisons', 'abandoned trade and diplomacy to concentrate only on court ritual', 'never innovated, relying wholly on inherited Mughal revenue practices', 'pursued militarized modernization under pressure through revenue reform'], correct: 3, explanation: 'Revenue, trade, rockets, and diplomacy show active state-building.', claimIds: ['C06', 'C09'], refs: [R('new-cambridge-history-of-india', 'chapters on Mysore in regional powers and trading companies, c. 1650–1800')] },
      { id: 'g11-q5', question: 'Company armies were mainly composed of…', options: ['Indian sepoys paid from Indian revenues', 'British regulars shipped from London in full strength', 'French mercenaries hired to defend Bengal', 'Maratha cavalry lent by the Peshwa'], correct: 0, explanation: 'Sepoy forces and Indian taxes powered expansion.', claimIds: ['C05'], refs: [R('metcalf-concise-history-of-modern-india', 'chapters on sepoys in regional powers and trading companies, c. 1650–1800')] },
      { id: 'g11-q6', question: 'Bengal textiles attracted European companies because…', options: ['Europe had no cloth production', 'muslins and cottons were world-market goods', 'silk grew only in Bengal and nowhere else', 'the nawab banned local sales'], correct: 1, explanation: 'Bengal manufactures supplied global demand.', claimIds: ['C03'], refs: [R('new-cambridge-history-of-india', 'chapters on textiles in regional powers and trading companies, c. 1650–1800')] },
    ],
    prompts: [
      {
        id: 'g11-p1',
        title: 'Conflicting interpretations: why did the East India Company win?',
        promptKind: 'conflicting-interpretations',
        scenario:
          'Evaluate explanations of Company conquest — military superiority, Indian fragmentation, finance and alliance politics, corporate-state structure — against Plassey, Mysore, and Maratha wars. Which combination best fits the evidence, and what role does contingency play?',
        clarifying: ['What would each explanation predict about hard-fought wars?', 'How do sepoy armies and Indian finance complicate “British conquest”?'],
        outline: ['State explanations fairly', 'Test against Plassey', 'Test against Mysore and Maratha wars', 'Assess finance and sepoy evidence', 'Reach a combined judgment'],
        claimIds: ['C04', 'C05', 'C07'],
        refs: [R('metcalf-concise-history-of-modern-india', 'chapters on conquest explanations in regional powers and trading companies, c. 1650–1800')],
        rubricSourceIds: ['metcalf-concise-history-of-modern-india', 'new-cambridge-history-of-india'],
        criteria: {
          steelman: 'Presents military-superiority explanation at full strength — full credit states the military-superiority explanation of Company conquest in terms its proponents would recognise, with its best evidence named',
          concession: 'Concedes European drill, artillery, and naval advantages, specifically untestable counterfactuals about united regional resistance, and lets that concession narrow the conclusion rather than decorating it',
          answer: 'Tests explanations across contrasting wars, carried by Plassey’s defection and finance, Mysore’s decades of war, and the Maratha campaigns rather than by general claims about the period',
          sources: 'Uses Company and Indian sources with archive awareness, tying each load-bearing claim to Plassey’s defection and finance, Mysore’s decades of war, and the Maratha campaigns and stating who produced each source and why',
          limits: 'Notes counterfactual uncertainty in contingent outcomes — untestable counterfactuals about united regional resistance — rather than offering generic caution about incomplete evidence',
          noOverclaim: 'Avoids inevitability and single-cause claims; figures stay as ranges with period and category stated, and inference is marked where untestable counterfactuals about united regional resistance is concerned',
          tone: 'Explains conquest without triumphalism or fatalism, treating Company officers, sepoys, bankers, and regional rulers as historical actors with reasons, without caricature, euphemism, or present-day slogans',
          nextStep: 'Names a regional case that would test the synthesis — comparing finance, coalition, and battlefield advantage across the three wars — with the result that would change the answer stated in advance',
        },
        modelAnswer: {
          steelman: 'Company infantry drill, artillery, and naval supply were real advantages, repeatedly decisive in set battles. Drill, artillery, and naval supply repeatedly mattered in set battles, so politics alone cannot explain conquest.',
          answer: 'Plassey was decided by defection and finance; Mysore required decades and coalitions; Maratha wars were hard-fought. Fragmentation let the Company ally sequentially, Bengal revenues paid sepoys, and corporate structure sustained long wars. Combination with contingency fits best. Plassey, Mysore, and the Maratha wars discriminate among explanations because finance, coalition, and battlefield advantage weighed differently in each.',
          limits: 'Counterfactuals — a united Maratha-Mysore front — cannot be tested; archives favor Company reasoning. The concrete limit is untestable counterfactuals about united regional resistance, so claims depending on it stay provisional and ranged.',
          tone: 'Conquest was made, not destined. Punjab’s later annexation would test the synthesis against a strong Sikh state. Contingency is specified battle by battle rather than invoked as a vague alternative.',
        },
      },
      {
        id: 'g11-p2',
        title: 'Cross-region comparison: Bengal textiles and Qing silk in world trade',
        promptKind: 'cross-region',
        scenario:
          'Compare Bengal’s textile exports and European company penetration with Qing China’s silk and tea trade and Canton system in the 18th century. Why did company power become territorial in Bengal but remain commercial at Canton?',
        clarifying: ['How did state structures differ in Bengal and Qing China?', 'What roles did revenue rights and naval power play?'],
        outline: ['Sketch Bengal trade and Company position', 'Sketch Canton system and Qing power', 'Compare state capacity and fragmentation', 'Compare company strategies', 'Explain divergent outcomes'],
        claimIds: ['C03', 'C04', 'C09'],
        refs: [R('pomeranz-great-divergence', 'chapters on China and world trade compared')],
        rubricSourceIds: ['new-cambridge-history-of-india', 'pomeranz-great-divergence'],
        criteria: {
          steelman: 'States the strongest “European superiority” reading before comparing — full credit states the European-superiority explanation of divergent coasts in terms its proponents would recognise, with its best evidence named',
          concession: 'Concedes Company naval and corporate advantages in both cases, specifically asymmetric Bengal and Canton archives produced by different states, and lets that concession narrow the conclusion rather than decorating it',
          answer: 'Compares state structure, revenue access, and company strategy, carried by Bengal succession politics and diwani against Qing confinement of Europeans to Canton rather than by general claims about the period',
          sources: 'Uses scholarship on both South and East Asian trade, tying each load-bearing claim to Bengal succession politics and diwani against Qing confinement of Europeans to Canton and stating who produced each source and why',
          limits: 'Notes regional variation within each empire — asymmetric Bengal and Canton archives produced by different states — rather than offering generic caution about incomplete evidence',
          noOverclaim: 'Avoids civilizational explanations for political outcomes; figures stay as ranges with period and category stated, and inference is marked where asymmetric Bengal and Canton archives produced by different states is concerned',
          tone: 'Compares symmetrically, treating nawabs, bankers, Company servants, and Qing officials as historical actors with reasons, without caricature, euphemism, or present-day slogans',
          nextStep: 'Names implications for 19th-century comparison — comparing revenue access and state capacity in Bengal and Qing China — with the result that would change the answer stated in advance',
        },
        modelAnswer: {
          steelman: 'European companies brought naval power, corporate finance, and military drill to both coasts — superiority explanations start from real assets. Naval power and corporate finance were real assets on both coasts, which makes the political divergence more telling, not less.',
          answer: 'Bengal’s nawabi state, contested succession, and bankers willing to finance alternatives let the Company seize revenue rights; Qing state capacity confined Europeans to Canton under official supervision, denying territorial footholds. Political structure, not trade goods, explains divergence. Revenue access is the divergence: Bengal succession politics let the Company seize diwani, while Qing capacity confined Europeans to Canton.',
          limits: 'Bengal and Canton are single cases; Coromandel, Gujarat, and Fujian varied. The concrete limit is asymmetric Bengal and Canton archives produced by different states, so claims depending on it stay provisional and ranged.',
          tone: 'Same companies, different states, different outcomes — comparison disciplines generalization. The 19th century tests whether Qing capacity endured. Divergence is explained by institutions and politics, not by civilisational character.',
        },
      },
    ],
    map: {
      title: 'Regional powers and Company expansion',
      dateLabel: 'c. 1650–1800 (schematic)',
      caveat:
        'Spheres of tribute and alliance overlapped; Company territory grew by revenue rights before formal annexation.',
      places: [
        { name: 'Pune', note: 'Maratha Peshwa capital', certainty: 'attested' },
        { name: 'Murshidabad / Calcutta', note: 'Bengal nawabi capital and Company factory', certainty: 'attested' },
        { name: 'Plassey', note: '1757 battle and defection', certainty: 'attested' },
        { name: 'Seringapatam', note: 'Tipu Sultan’s Mysore capital, fell 1799', certainty: 'attested' },
        { name: 'Hyderabad', note: 'Deccan successor state', certainty: 'attested' },
        { name: 'Lahore', note: 'Sikh power in Punjab', certainty: 'approximate' },
      ],
      routes: [{ from: 'Calcutta', to: 'Bengal weaving districts', note: 'Textile procurement networks' }],
      refs: [R('metcalf-concise-history-of-modern-india', 'chapters on political geography in regional powers and trading companies, c. 1650–1800')],
    },
    timeline: [
      { dateLabel: '1680', label: 'Death of Shivaji', note: 'Maratha kingdom established' },
      { dateLabel: '1707', label: 'Death of Aurangzeb', note: 'Successor states and Maratha expansion' },
      { dateLabel: '1757', label: 'Plassey', note: 'Company gains Bengal dominance' },
      { dateLabel: '1765', label: 'Diwani grant', note: 'Company collects Bengal revenues' },
      { dateLabel: '1799', label: 'Fall of Seringapatam', note: 'Tipu Sultan killed; Mysore subordinated' },
      { dateLabel: '1803–18', label: 'Company defeats Maratha confederacy', note: 'Sepoy armies paid from Indian revenues subordinate the remaining regional powers' },
    ],
    reading: [
      ['metcalf-concise-history-of-modern-india', 'Successor states, Plassey, Company rise'],
      ['new-cambridge-history-of-india', 'Marathas, Mysore, textile economy, 18th-century debate'],
      ['pomeranz-great-divergence', 'South and East Asia in world economy compared'],
      ['openstax-world-history-volume-2', 'Open textbook orientation (cite and link only)'],
    ],
  }),
  makeUnit({
    id: 'g12',
    sectionId: 'south-asia',
    title: 'Company rule and the rebellion of 1857',
    question:
      'How did Company taxation, annexation, and military organization generate the grievances that erupted in 1857 — and what did the rebellion change?',
    summary:
      'Permanent Settlement and revenue systems, Doctrine of Lapse, sepoy grievances and greased cartridges, the 1857 rebellion across north India, its suppression, and transition to Crown rule.',
    entry: {
      invitation:
        'In May 1857, sepoys at Meerut mutinied, marched to Delhi, and proclaimed the aged Mughal emperor their leader. Within weeks rebellion spread across north India — and its suppression reshaped British rule.',
      whyItMatters:
        '1857 is foundational to both Indian nationalism and British imperial memory, and its causes — revenue, annexation, religion, military service — reveal how Company rule actually touched lives.',
      shortAnswer:
        'By the 1850s the East India Company ruled most of India through revenue systems that pressed peasants and landlords: the Permanent Settlement in Bengal fixed zamindar payments while rents rose; ryotwari and mahalwari systems elsewhere assessed cultivators and villages directly. Annexations under the Doctrine of Lapse — Satara, Nagpur, Jhansi — and the seizure of Awadh in 1856 dispossessed rulers and unsettled elites, while social reforms and missionary activity fed fears of forced conversion. Sepoy grievances combined pay, promotion, overseas service, and the rumored greased cartridges for new Enfield rifles, said to be coated in cow and pig fat, offending Hindu and Muslim soldiers. Mutiny at Meerut in May 1857 became rebellion across Delhi, Lucknow, Kanpur, Jhansi, and central India, with rulers such as Rani Lakshmibai and Nana Sahib, peasants, and townspeople joining for varied motives. British forces, with Sikh, Gurkha, and loyal sepoy troops, suppressed it by 1858 with severe reprisals. The Crown replaced Company rule, promised non-interference in religion, and reorganized the army — while deepening racial hierarchy and surveillance.',
      canSay: [
        'Revenue pressure, annexation (especially Awadh 1856), and sepoy grievances combined to produce 1857.',
        'Rebellion joined sepoys, dispossessed rulers, peasants, and townspeople with varied motives, centered in the north.',
        'Suppression brought Crown rule, army reorganization, and promises of religious non-interference.',
      ],
      shouldNotClaim: [
        'That 1857 was either a unified national independence war or merely a sepoy mutiny — evidence supports varied, regionally specific rebellion.',
        'That cartridges alone caused it; they ignited accumulated grievances.',
      ],
      sixtySeconds:
        'Company revenue demands, annexations under the Doctrine of Lapse, Awadh’s seizure, and sepoy grievances over service and greased cartridges ignited rebellion in 1857. Sepoys, rulers like Rani Lakshmibai, and peasants fought for varied reasons across north India. Suppression ended Company rule, brought the Crown, and reorganized empire around army loyalty and religious caution.',
      whereThisLands:
        'Crown rule’s railways, famine policy, migration, and early nationalism are the next unit.',
    },
    hours: 5,
    accelerated: true,
    period: { primary: 'P6', dateRange: 'c. 1793–1858' },
    prerequisites: [],
    claims: [
      { id: 'C01', claim: 'Revenue systems pressed peasants and landlords differently by region.' },
      { id: 'C02', claim: 'Doctrine of Lapse annexations and Awadh seizure dispossessed elites.' },
      { id: 'C03', claim: 'Sepoy grievances combined pay, promotion, service, and cartridge rumors.' },
      { id: 'C04', claim: 'Rebellion joined sepoys, rulers, peasants, townspeople with varied motives.' },
      { id: 'C05', claim: 'Rebellion centered in north and central India; south and Punjab largely held.' },
      { id: 'C06', claim: 'Suppression used loyal Indian troops and severe reprisals.' },
      { id: 'C07', claim: 'Crown replaced Company in 1858 with religious non-interference promises.' },
      { id: 'C08', claim: 'Army reorganization and racial hierarchy deepened after 1857.' },
      { id: 'C09', claim: '1857 interpretations range from mutiny to national war; evidence supports varied rebellion.' },
    ],
    sections: {
      narrative: [
        B('Company government systematized extraction: Cornwallis’s Permanent Settlement (1793) fixed Bengal zamindars’ revenue demand in perpetuity while their rents from peasants rose; ryotwari in Madras and Bombay assessed cultivators directly with periodic revision; mahalwari in the northwest settled with village bodies. Each system created winners, losers, and litigation, and revenue demand in cash forced commercial cropping and debt.', ['C01'], [R('metcalf-concise-history-of-modern-india', 'chapters on revenue settlements in Company rule and 1857, c. 1793–1858')], 'Settlements that pressed'),
        B('Lord Dalhousie’s annexations — Punjab after Sikh wars (1849), Satara, Nagpur, and Jhansi under the Doctrine of Lapse denying adopted heirs, and Awadh in 1856 on grounds of misrule — signaled that no Indian state was safe. Dispossessed courts, pensioned rulers, and Awadh’s taluqdars and sepoys, many recruited from Awadh villages, carried grievances into the army itself.', ['C02', 'C03'], [R('metcalf-concise-history-of-modern-india', 'chapters on annexations in Company rule and 1857, c. 1793–1858')], 'Annexation and dispossession'),
        B('In May 1857 sepoys at Meerut, punished over cartridge refusal, mutinied, freed comrades, and marched to Delhi, proclaiming Bahadur Shah Zafar emperor. Rebellion spread to Lucknow, Kanpur, Bareilly, Jhansi under Rani Lakshmibai, and central India under Tantia Tope, while Bombay, Madras, Punjab, and most princely states stayed loyal or quiet. Delhi fell in September 1857; Lucknow and Jhansi in 1858; guerrilla resistance continued into 1859.', ['C04', 'C05'], [R('metcalf-concise-history-of-modern-india', 'chapters on rebellion narrative in Company rule and 1857, c. 1793–1858')], 'Mutiny becomes rebellion'),
      ],
      society: [
        B('Sepoys were peasant-soldiers whose service supported village households; grievances over pay, batta allowances, promotion ceilings, overseas service threatening caste, and officers’ contempt accumulated. The Enfield cartridge rumor — cow fat for Hindus, pig fat for Muslims — crystallized fears that the Company intended forced conversion, fears fed by missionary activity and reforms such as widow-remarriage legislation.', ['C03'], [R('metcalf-concise-history-of-modern-india', 'chapters on sepoy grievances in Company rule and 1857, c. 1793–1858')], 'The sepoy’s world'),
        B('Civilian rebellion had local logics: Awadh taluqdars and peasants against revenue settlement, Jhansi against annexation, townspeople against taxes and police, religious leaders against perceived Christianization. Proclamations invoked Mughal legitimacy, Hindu-Muslim unity, and restoration of dispossessed rulers more than a modern national program. Motives varied by place — the rebellion’s unity was opposition, not a shared constitution.', ['C04', 'C09'], [R('new-cambridge-history-of-india', 'chapters on rebellion motives in Company rule and 1857, c. 1793–1858')], 'Varied motives'),
        B('Suppression combined British reinforcements, Sikh and Gurkha troops, and loyal sepoys with exemplary violence: mass executions, village burnings, and the blowing of prisoners from cannon, alongside rebel atrocities such as Kanpur. Aftermath policy promised religious non-interference, protected princely states, reorganized the army with higher British ratios and “martial race” recruitment, and hardened racial segregation.', ['C06', 'C07', 'C08'], [R('metcalf-concise-history-of-modern-india', 'chapters on suppression and aftermath')], 'Suppression and reorganization'),
      ],
      evidence: [
        B('British official records, trial proceedings, and memoirs document rebellion through imperial eyes, labeling it mutiny and emphasizing atrocity; Indian proclamations, vernacular newspapers, letters, and later oral traditions preserve rebel claims. Reading both, with attention to who could write and whose records survived, is essential — archive asymmetry again shapes the story.', ['C09'], [R('uk-national-archives-discovery', 'catalogue entries on 1857 records in Company rule and 1857, c. 1793–1858')], 'Two archives, unequal survival'),
        B('Revenue records, settlement reports, and annexation correspondence document grievance formation in administrative detail: who lost land, pensions, or status, and where sepoy recruitment concentrated. Mapping rebellion intensity against Awadh recruitment, annexation, and settlement type tests causal claims better than cartridge anecdotes alone. Regiments recruited from annexed Awadh mutinied at high rates; recently settled regions often did not.', ['C01', 'C02', 'C05'], [R('new-cambridge-history-of-india', 'chapters on grievance mapping in Company rule and 1857, c. 1793–1858')], 'Mapping grievance'),
        B('Material and visual evidence — siege sites, memorials, photographs of destruction, and later nationalist iconography of Rani Lakshmibai — shows memory being made. British memorials and Indian commemorations tell opposed stories from the same events; historiography itself becomes evidence for how 1857 founded later politics.', ['C09'], [R('metcalf-concise-history-of-modern-india', 'chapters on memory of 1857')], 'Memory as evidence'),
      ],
      interpretations: [
        B('“Sepoy mutiny,” “first war of independence,” and “varied regional rebellions” frame the same events. Mutiny understates civilian participation and political proclamations; national war overstates unity and modern nationalism; regional-rebellion accounts fit motive and geography evidence best while explaining why later nationalists could claim 1857 as origin.', ['C09', 'C04'], { synthesis: 'Weighs cartridge-trigger accounts of 1857 against settlement-and-grievance geography in Metcalf; the combined causal weighting is this unit’s, not Metcalf’s stated verdict.' }, 'Naming 1857'),
        B('Causes are weighted differently: religious fear, agrarian grievance, elite dispossession, military service conditions. Regional comparison discriminates — Awadh’s intensity fits annexation plus recruitment; Punjab’s loyalty fits recent conquest, Sikh grievances against Delhi, and Company recruitment; the south’s quiet fits different settlements and army composition. Madras and Bombay armies recruited differently from Bengal’s, and their presidencies saw fewer annexations.', ['C05', 'C01', 'C02'], { synthesis: 'Weighs settlement, annexation, and army-composition explanations of 1857 geography in Metcalf; the combined causal map is this unit’s.' }, 'Why here, not there?'),
        B('Consequences are read as imperial reform — Crown rule, caution, princely protection — and as racial hardening and surveillance that structured later colonialism. Both occurred: policy promised non-interference while army reorganization, segregation, and suspicion of Indian political organization deepened. Reform and repression were paired, not alternatives.', ['C07', 'C08'], [R('metcalf-concise-history-of-modern-india', 'chapters on consequences in Company rule and 1857, c. 1793–1858')], 'Reform and hardening'),
      ],
      limits: [
        B('P6 begins in 1800; revenue settlements and annexations from the 1790s are included as causes. Regional chronology matters: Punjab annexed 1849, Awadh 1856, rebellion 1857 — sequence explains geography. Sri Lanka and Nepal followed separate paths under British pressure. That sequence matters because annexation reached sepoy recruiting grounds in Awadh only a year before the Meerut outbreak, linking dispossession to military grievance.', ['C02', 'C05'], [R('metcalf-concise-history-of-modern-india', 'chapters on chronology in Company rule and 1857, c. 1793–1858')], 'Chronology note'),
        B('Death tolls, rebel numbers, and cartridge composition remain uncertain; rebel interior motives are mediated by proclamations and trial records. Strong claims concern grievance structures and geography; weak claims concern exact quantities and unified intention. Proclamations and trial records must be weighted by provenance: each exaggerates unity or conspiracy for its own audience, while revenue and recruitment data map structural grievance.', ['C09'], [R('new-cambridge-history-of-india', 'chapters on evidence limits for Company rule and 1857, c. 1793–1858')], 'Honest limits'),
      ],
    },
    cards: [
      { id: 'g12-card-1', front: 'What was the Permanent Settlement (1793)?', back: 'Bengal revenue demand on zamindars fixed in perpetuity, while their rents from peasants could rise — security for Company, pressure below.', claimIds: ['C01', 'C06'], refs: [R('metcalf-concise-history-of-modern-india', 'chapters on Permanent Settlement in Company rule and 1857, c. 1793–1858')] },
      { id: 'g12-card-2', front: 'What was the Doctrine of Lapse?', back: 'Company annexation of princely states lacking natural male heirs, denying adoption — applied to Satara, Nagpur, Jhansi.', claimIds: ['C02'], refs: [R('metcalf-concise-history-of-modern-india', 'chapters on Doctrine of Lapse')] },
      { id: 'g12-card-3', front: 'Why did Awadh’s annexation (1856) matter for the army?', back: 'Many sepoys came from Awadh villages; dispossession of taluqdars and the nawab’s court carried grievance into regiments.', claimIds: ['C02', 'C03'], refs: [R('metcalf-concise-history-of-modern-india', 'chapters on Awadh in Company rule and 1857, c. 1793–1858')] },
      { id: 'g12-card-4', front: 'What ignited mutiny at Meerut in May 1857?', back: 'Punishment of sepoys refusing Enfield cartridges rumored greased with cow and pig fat, crystallizing fears of forced conversion.', claimIds: ['C03'], refs: [R('metcalf-concise-history-of-modern-india', 'chapters on Meerut in Company rule and 1857, c. 1793–1858')] },
      { id: 'g12-card-5', front: 'Who joined the rebellion beyond sepoys?', back: 'Dispossessed rulers such as Rani Lakshmibai, Nana Sahib, Awadh taluqdars, peasants, and townspeople with local motives.', claimIds: ['C04'], refs: [R('new-cambridge-history-of-india', 'chapters on participants in Company rule and 1857, c. 1793–1858')] },
      { id: 'g12-card-6', front: 'Why did Punjab and the south largely not rebel?', back: 'Recent conquest, Sikh grievances against Delhi, Company recruitment, and different settlements and army composition kept them loyal or quiet.', claimIds: ['C05'], refs: [R('new-cambridge-history-of-india', 'chapters on geography in Company rule and 1857, c. 1793–1858')] },
      { id: 'g12-card-7', front: 'What changed in 1858?', back: 'Crown replaced Company rule; Queen’s Proclamation promised religious non-interference and princely protection; army reorganized.', claimIds: ['C07', 'C08'], refs: [R('metcalf-concise-history-of-modern-india', 'chapters on Crown rule in Company rule and 1857, c. 1793–1858')] },
      { id: 'g12-card-8', front: 'Why is “mutiny” an inadequate label?', back: 'Civilian participation, political proclamations, and regional uprisings exceeded military mutiny, though unity as national war also overstates.', claimIds: ['C09'], refs: [R('metcalf-concise-history-of-modern-india', 'chapters on naming in Company rule and 1857, c. 1793–1858')] },
    ],
    quiz: [
      { id: 'g12-q1', question: 'The Doctrine of Lapse allowed annexation when a ruler…', options: ['refused trade with the Company and closed ports to British ships', 'lost a war to the Marathas and appealed for British protection', 'died without a natural male heir', 'converted to Islam and dismissed Hindu officials'], correct: 2, explanation: 'Adoption was denied recognition, annexing Satara, Nagpur, Jhansi.', claimIds: ['C02'], refs: [R('metcalf-concise-history-of-modern-india', 'chapters on Lapse in Company rule and 1857, c. 1793–1858')] },
      { id: 'g12-q2', question: 'Sepoy grievances included…', options: ['only the greased cartridges', 'forced temple service imposed on sepoys', 'excessive land grants that made sepoys unwilling to serve overseas', 'pay, promotion, overseas service, and cartridge rumors'], correct: 3, explanation: 'Cartridges ignited accumulated service and religious fears.', claimIds: ['C03'], refs: [R('metcalf-concise-history-of-modern-india', 'chapters on grievances in Company rule and 1857, c. 1793–1858')] },
      { id: 'g12-q3', question: 'Rebellion was most intense in…', options: ['Delhi, Awadh, and central India', 'Madras and Bombay presidencies', 'Punjab and Sindh, whose troops led the march on Delhi', 'Ceylon, where plantation workers joined rebel sepoys'], correct: 0, explanation: 'North and central geography fits annexation and recruitment patterns.', claimIds: ['C05'], refs: [R('new-cambridge-history-of-india', 'chapters on geography in Company rule and 1857, c. 1793–1858')] },
      { id: 'g12-q4', question: 'After 1858, British policy combined…', options: ['immediate independence under a Congress-led national government', 'Crown rule, religious caution, and army reorganization', 'restoration of the Mughal Empire under Bahadur Shah Zafar', 'abolition of land revenue and withdrawal of British officials'], correct: 1, explanation: 'Reform and racial hardening were paired.', claimIds: ['C07', 'C08'], refs: [R('metcalf-concise-history-of-modern-india', 'chapters on aftermath in Company rule and 1857, c. 1793–1858')] },
      { id: 'g12-q5', question: 'Rani Lakshmibai is associated with…', options: ['the Bengal Permanent Settlement and its zamindari revenue demands', 'Plassey, where she commanded cavalry against Clive’s forces', 'Jhansi’s resistance after annexation', 'the Sikh wars, after which Punjab was annexed'], correct: 2, explanation: 'Jhansi was annexed under Lapse; she led its defense in 1857–58.', claimIds: ['C04', 'C02'], refs: [R('metcalf-concise-history-of-modern-india', 'chapters on Jhansi in Company rule and 1857, c. 1793–1858')] },
      { id: 'g12-q6', question: 'The best label for 1857 on current evidence is…', options: ['a unified national independence war coordinated', 'mere mutiny by soldiers, without civilian participation or political aims', 'a religious war only, fought solely over cartridges', 'varied regional rebellions joining sepoys and civilians'], correct: 3, explanation: 'Motives and geography were regionally specific under shared opposition.', claimIds: ['C09'], refs: [R('metcalf-concise-history-of-modern-india', 'chapters on naming in Company rule and 1857, c. 1793–1858')] },
    ],
    prompts: [
      {
        id: 'g12-p1',
        title: 'Sources under unequal power: trial records and rebel proclamations',
        promptKind: 'unequal-power',
        scenario:
          'British trial records label rebels mutineers and emphasize atrocity; rebel proclamations invoke Mughal legitimacy and Hindu-Muslim unity. Analyze how to reconstruct motives and events from these opposed, unequal archives.',
        clarifying: ['Who produced and preserved each archive?', 'What does each systematically omit or exaggerate?'],
        outline: ['Identify provenance and audience', 'Extract claims each can support', 'Corroborate with revenue and military records', 'Map motives regionally', 'State residual uncertainty'],
        claimIds: ['C04', 'C09'],
        refs: [R('uk-national-archives-discovery', 'catalogue entries on 1857 records in Company rule and 1857, c. 1793–1858')],
        rubricSourceIds: ['metcalf-concise-history-of-modern-india', 'new-cambridge-history-of-india'],
        criteria: {
          steelman: 'States what official records preserve reliably — full credit states official trial records and rebel proclamations at face value in terms its proponents would recognise, with its best evidence named',
          concession: 'Concedes rebel atrocities and proclamations’ strategic rhetoric, specifically thin peasant and women’s voices in both official and rebel records, and lets that concession narrow the conclusion rather than decorating it',
          answer: 'Reconstructs motives and events with provenance weighting, carried by trial testimony, proclamations, revenue data, and recruitment patterns rather than by general claims about the period',
          sources: 'Corroborates across opposed archives and administrative data, tying each load-bearing claim to trial testimony, proclamations, revenue data, and recruitment patterns and stating who produced each source and why',
          limits: 'Names voices missing from both archives — thin peasant and women’s voices in both official and rebel records — rather than offering generic caution about incomplete evidence',
          noOverclaim: 'Avoids unified-national or mere-mutiny reductions; figures stay as ranges with period and category stated, and inference is marked where thin peasant and women’s voices in both official and rebel records is concerned',
          tone: 'Handles atrocity evidence precisely, all sides, treating sepoys, peasants, rulers, and British officials as historical actors with reasons, without caricature, euphemism, or present-day slogans',
          nextStep: 'Proposes a local reconstruction exercise — mapping revenue settlement and recruitment against where rebellion spread — with the result that would change the answer stated in advance',
        },
        modelAnswer: {
          steelman: 'Official records preserve dates, movements, and testimony no other archive matches; proclamations preserve rebel self-presentation officials tried to erase. Proclamations preserve rebel self-presentation that official archives tried to erase, so neither archive is dispensable.',
          answer: 'Trials exaggerate conspiracy and atrocity to justify reprisal; proclamations exaggerate unity to recruit. Revenue and recruitment data map where grievance was structural. Motives emerge regionally: Awadh restoration, Jhansi annexation, sepoy service fears — shared opposition, varied programs. Revenue and recruitment data map structural grievance where trial records and proclamations each exaggerate unity or conspiracy.',
          limits: 'Peasant and women participants rarely speak directly; death tolls remain estimates. The concrete limit is thin peasant and women’s voices in both official and rebel records, so claims depending on it stay provisional and ranged.',
          tone: 'Neither archive is discarded; each is weighted by provenance. A district-level reconstruction would test the method. Motives are reconstructed regionally instead of forcing one programme on every rebel.',
        },
      },
      {
        id: 'g12-p2',
        title: 'Conflicting interpretations: mutiny, independence war, or regional rebellions?',
        promptKind: 'conflicting-interpretations',
        scenario:
          'Evaluate the three labels for 1857 against participation, proclamations, geography, and later nationalist memory. What does each label explain, obscure, and politically accomplish?',
        clarifying: ['What would a national war require that 1857 lacked or had?', 'How did later memory reshape the events?'],
        outline: ['State labels and their predictions', 'Test participation and proclamations', 'Test geography and loyalty', 'Assess memory politics', 'Reach a weighted judgment'],
        claimIds: ['C04', 'C05', 'C09'],
        refs: [R('metcalf-concise-history-of-modern-india', 'chapters on naming 1857 in Company rule and 1857, c. 1793–1858')],
        rubricSourceIds: ['metcalf-concise-history-of-modern-india', 'new-cambridge-history-of-india'],
        criteria: {
          steelman: 'Presents national-war reading at full strength — full credit states the first-war-of-independence label for 1857 in terms its proponents would recognise, with its best evidence named',
          concession: 'Concedes political proclamations exceeded mutiny, specifically possibly under-recorded rebel coordination across regions, and lets that concession narrow the conclusion rather than decorating it',
          answer: 'Tests labels against participation, geography, memory, carried by proclamations, civilian risings, Punjab and southern quiescence, and varied programmes rather than by general claims about the period',
          sources: 'Uses rebel and official evidence together, tying each load-bearing claim to proclamations, civilian risings, Punjab and southern quiescence, and varied programmes and stating who produced each source and why',
          limits: 'Notes archive asymmetry in judging unity — possibly under-recorded rebel coordination across regions — rather than offering generic caution about incomplete evidence',
          noOverclaim: 'Avoids projecting later nationalism backward; figures stay as ranges with period and category stated, and inference is marked where possibly under-recorded rebel coordination across regions is concerned',
          tone: 'Handles foundational memory respectfully and critically, treating rebels, loyalist rulers, and later nationalist rememberers as historical actors with reasons, without caricature, euphemism, or present-day slogans',
          nextStep: 'Names evidence that would shift labeling — mapping rising and quiescence against annexation, settlement, and army recruitment — with the result that would change the answer stated in advance',
        },
        modelAnswer: {
          steelman: 'Proclamations invoking emperor and Hindu-Muslim unity, civilian risings, and later nationalist adoption make “first war of independence” intelligible. Later nationalist adoption of 1857 was itself a real political act, even if it reshaped the event’s meaning.',
          answer: 'But programs were restorative and regional, Punjab and the south largely held, and no unified command or national constitution emerged. “Varied regional rebellions” fits evidence; later memory legitimately claimed 1857 as origin without that being its contemporary form. Geography tests the labels: Punjab and the south largely held, while Awadh, Delhi, and central India rose for varied programs.',
          limits: 'Rebel coordination may be under-recorded because records were destroyed or never written. The concrete limit is possibly under-recorded rebel coordination across regions, so claims depending on it stay provisional and ranged.',
          tone: 'Honoring 1857 does not require overstating its unity. Vernacular sources from loyal regions would complete the geography. Contemporary form and later memory are distinguished without dismissing either.',
        },
      },
    ],
    map: {
      title: 'Company India and the rebellion of 1857',
      dateLabel: '1857–1858 (schematic)',
      caveat:
        'Rebellion intensity varied locally; loyal and quiet regions are as historically significant as rebel centers.',
      places: [
        { name: 'Meerut', note: 'Mutiny begins, May 1857', certainty: 'attested' },
        { name: 'Delhi', note: 'Rebel capital under Bahadur Shah Zafar', certainty: 'attested' },
        { name: 'Lucknow', note: 'Awadh rebellion center, long siege', certainty: 'attested' },
        { name: 'Kanpur', note: 'Nana Sahib and rebel atrocities and reprisals', certainty: 'attested' },
        { name: 'Jhansi', note: 'Rani Lakshmibai’s resistance', certainty: 'attested' },
        { name: 'Punjab', note: 'Largely loyal; Sikh troops aid suppression', certainty: 'approximate' },
      ],
      routes: [{ from: 'Meerut', to: 'Delhi', note: 'Sepoys march to proclaim the emperor' }],
      refs: [R('metcalf-concise-history-of-modern-india', 'chapters on rebellion geography in Company rule and 1857, c. 1793–1858')],
    },
    timeline: [
      { dateLabel: '1793', label: 'Permanent Settlement', note: 'Bengal revenue fixed on zamindars' },
      { dateLabel: '1849', label: 'Punjab annexed', note: 'After Sikh wars' },
      { dateLabel: '1856', label: 'Awadh annexed', note: 'Dispossession reaches sepoy villages' },
      { dateLabel: 'May 1857', label: 'Meerut mutiny', note: 'Rebellion spreads across north India' },
      { dateLabel: '1858', label: 'Crown rule begins', note: 'Company abolished; army reorganized' },
    ],
    reading: [
      ['metcalf-concise-history-of-modern-india', 'Company rule, 1857, and aftermath'],
      ['new-cambridge-history-of-india', 'Grievance, geography, and interpretation'],
      ['osterhammel-transformation-of-the-world', '1857 in nineteenth-century global frame'],
      ['openstax-world-history-volume-2', 'Open textbook orientation (cite and link only)'],
    ],
  }),
  makeUnit({
    id: 'g13',
    sectionId: 'south-asia',
    title: 'Colonial society and overseas migration',
    question:
      'How did railways, famine policy, indentured migration, social reform, and early nationalist organization reshape colonial South Asian society?',
    summary:
      'Crown rule after 1858: railways and telegraph, commercial agriculture and famines, indentured labor to the Caribbean, Fiji, and Mauritius, reform movements, and Congress founding, 1858–1914.',
    entry: {
      invitation:
        'By 1900, trains crossed India, Indian laborers worked sugar estates in Fiji and the Caribbean, reformers debated widowhood and caste, and a Congress met annually to petition the empire. Colonial society was being remade — unevenly.',
      whyItMatters:
        'This period created modern South Asia’s infrastructure, diaspora, and political organizations, alongside famine and racial hierarchy. Its debates — development or extraction, reform or imposition — still structure arguments about colonialism.',
      shortAnswer:
        'After 1858, British Crown rule built railways, telegraphs, canals, and ports integrating India into world markets for cotton, jute, tea, and grain, while land revenue and commercial cropping exposed peasants to price swings and debt. Famines in 1876–78, 1896–97, and 1899–1900 killed millions amid drought, exports, and relief policies constrained by laissez-faire doctrine and fiscal priorities; officials debated causes while Indian critics blamed colonial policy. Indentured labor migration, replacing enslaved labor after abolition, carried over a million Indians to Mauritius, the Caribbean, Fiji, and Natal under indenture contracts, while kangani recruitment took Tamil laborers to Malaya with harsh conditions and eventual settlement forming diasporas. Social reformers — Rammohun Roy earlier, then Jyotirao Phule, Pandita Ramabai, and others — attacked caste oppression, child marriage, and women’s exclusion, using print and associations. The Indian National Congress, founded in 1885, petitioned for representation and civil service reform, while partition of Bengal in 1905 provoked swadeshi boycott and radicalized politics toward mass nationalism.',
      canSay: [
        'Railways and commercial agriculture integrated India into world markets while revenue and debt exposed peasants to famine risk.',
        'Indentured migration carried over a million Indians overseas, forming lasting diasporas under harsh contract conditions.',
        'Reform movements and the Congress (1885) built print, association, and petition politics; Bengal partition radicalized them.',
      ],
      shouldNotClaim: [
        'That railways simply developed India or simply extracted wealth — effects varied by region, class, and period.',
        'That famine was purely natural or purely policy-made; drought, markets, revenue, and relief doctrine interacted.',
      ],
      sixtySeconds:
        'Crown rule built railways and export agriculture, governed through revenue and racial hierarchy, and presided over catastrophic famines. Indians migrated as indentured laborers across the empire, reformers challenged caste and gender oppression, and the Congress organized nationalist petitioning — radicalized by Bengal’s partition in 1905. Congress, founded in 1885, and indentured migration overseas both grew from this colonial order.',
      whereThisLands:
        'Petition politics becomes mass nationalism in the next unit.',
    },
    hours: 5,
    accelerated: false,
    period: { primary: 'P6', dateRange: '1858–1914' },
    prerequisites: ['g12'],
    claims: [
      { id: 'C01', claim: 'Railways and telegraph and canals integrated India into world markets.' },
      { id: 'C02', claim: 'Commercial cropping, revenue, and debt exposed peasants to famine risk.' },
      { id: 'C03', claim: 'Major famines killed millions; policy doctrine shaped relief.' },
      { id: 'C04', claim: 'Indentured migration carried over a million Indians overseas.' },
      { id: 'C05', claim: 'Diaspora communities formed in Mauritius, Caribbean, Fiji, Natal, Malaya.' },
      { id: 'C06', claim: 'Reformers attacked caste, child marriage, women’s exclusion via print and associations.' },
      { id: 'C07', claim: 'Congress founded 1885 petitioned for representation and reform.' },
      { id: 'C08', claim: 'Bengal partition 1905 provoked swadeshi boycott and radicalization.' },
      { id: 'C09', claim: 'Racial hierarchy structured colonial institutions and everyday life.' },
    ],
    sections: {
      narrative: [
        B('Railway building from the 1850s, guaranteed returns to British investors paid from Indian revenues, created one of the world’s largest networks by 1900, moving grain, cotton, troops, and pilgrims. Telegraphs, canals in Punjab, and ports at Bombay, Calcutta, and Madras integrated regional markets. Integration cut both ways: grain moved to famine areas and out of them for export, depending on prices and policy.', ['C01', 'C02'], [R('metcalf-concise-history-of-modern-india', 'chapters on railways and integration')], 'Iron roads, world markets'),
        B('Famines struck the Deccan and south in 1876–78, then central and western India in 1896–97 and 1899–1900, killing millions. Drought triggered scarcity; revenue demands, grain exports, price speculation, and relief constrained by laissez-faire and fiscal caution deepened mortality. Famine commissions codified relief codes while Indian critics such as Dadabhai Naoroji argued colonial drain impoverished India.', ['C03', 'C02'], [R('metcalf-concise-history-of-modern-india', 'chapters on famines in colonial society and migration, 1858–1914')], 'Famine and policy'),
        B('Indentured migration began in the 1830s and expanded after 1858: recruits, often deceived or driven by debt and famine, signed contracts for five years on sugar estates in Mauritius, Trinidad, Guyana, Fiji, Natal, and Malaya. Conditions included harsh discipline, low wages, and gender imbalance; many settled permanently, building temples, mosques, and political movements that later produced leaders from Fiji to South Africa, where Gandhi began his career.', ['C04', 'C05'], [R('cambridge-history-of-global-migrations', 'chapters on indentured migration in colonial society and migration, 1858–1914')], 'Indenture and diaspora'),
      ],
      society: [
        B('Social reform used print, schools, and associations: Phule’s Satyashodhak Samaj attacked Brahmanical caste power and educated girls and Shudras; Pandita Ramabai advocated women’s education and widow welfare; Arya Samaj and other movements combined reform with religious revival. Reform was contested — orthodox opponents, colonial legislation, and caste and gender hierarchies limited and reshaped every campaign.', ['C06'], [R('metcalf-concise-history-of-modern-india', 'chapters on social reform in colonial society and migration, 1858–1914')], 'Reform and its opponents'),
        B('The Indian National Congress, founded in 1885 by figures including A. O. Hume, Dadabhai Naoroji, and W. C. Bonnerjee, petitioned for civil service examinations in India, legislative representation, and economic redress. Its early leadership was English-educated and moderate; partition of Bengal in 1905 by Lord Curzon, dividing Hindu-majority west from Muslim-majority east, provoked swadeshi boycott of British goods, national education, and radical factions under Tilak and others.', ['C07', 'C08'], [R('metcalf-concise-history-of-modern-india', 'chapters on Congress and swadeshi')], 'Congress and swadeshi'),
        B('Racial hierarchy ordered colonial life: European clubs, reserved railway compartments, civil service ceilings, and legal inequality symbolized by the Ilbert Bill controversy of 1883, when European opposition blocked Indian judges trying Europeans. Such humiliations politicized educated Indians as effectively as economic grievance, linking status injury to nationalist organization.', ['C09', 'C07'], [R('bayly-birth-of-the-modern-world', 'chapters on race and empire')], 'Hierarchy and humiliation'),
      ],
      evidence: [
        B('Colonial statistics — census, railway, trade, famine reports — document integration and mortality with administrative categories that must be interrogated: caste enumeration hardened identities it claimed to count. Famine commission reports record official reasoning; Indian newspapers, Naoroji’s drain theory, and later scholarship supply critique. Numbers carry the politics of their collection.', ['C03', 'C01'], [R('osterhammel-transformation-of-the-world', 'chapters on colonial statistics in colonial society and migration, 1858–1914')], 'Counting the colony'),
        B('Indenture records — emigration passes, ship lists, plantation reports, and commissions of inquiry — document recruitment and conditions, while diaspora oral histories, letters, and religious institution records preserve migrant perspectives. Reading official passes against family memory exposes deception, adaptation, and community building together. Returnees’ songs and court petitions preserve both the recruiter’s promises and the settlements migrants built anyway.', ['C04', 'C05'], [R('cambridge-history-of-global-migrations', 'chapters on indenture archives in colonial society and migration, 1858–1914')], 'Passes and memories'),
        B('Print culture — newspapers in English and Indian languages, pamphlets, reform association proceedings, Congress resolutions — traces public sphere formation. Circulation was limited by literacy, yet reading aloud and bazaar discussion extended reach. Sedition prosecutions of editors such as Tilak show the state taking print politics seriously.', ['C06', 'C07'], [R('metcalf-concise-history-of-modern-india', 'chapters on print and politics')], 'Print public sphere'),
      ],
      interpretations: [
        B('Railways are read as development modernizing India and as extraction infrastructure paid by Indian revenues for British investors and export. Evidence supports both: market integration, pilgrimage, and famine relief movement alongside guaranteed returns, freight structures favoring ports, and military purposes. Distribution of benefits by class and region decides the judgment locally.', ['C01'], { synthesis: 'Weighs modernisation readings of railways and indenture against extraction readings in Metcalf and Bayly; the combined judgment — integration and coercion together — is original here.' }, 'Development or extraction?'),
        B('Famine causation debates weigh drought against policy: entitlement failures, revenue rigidity, exports during scarcity, and relief doctrine. Current accounts combine climate trigger with colonial political economy shaping who starved. Mortality estimates vary; the policy contribution is documented in relief decisions and export continuation, not assumed.', ['C03', 'C02'], [R('metcalf-concise-history-of-modern-india', 'chapters on famine debate in colonial society and migration, 1858–1914')], 'Why did millions starve?'),
        B('Indenture is read as slavery’s successor, as labor migration with agency, and as both under constraint. Recruitment deception, penal contracts, and plantation discipline support coercion; remittances, settlement, return, and community building show agency within it. Diaspora descendants’ histories hold both truths without resolving into one label.', ['C04', 'C05'], { synthesis: 'Weighs indenture-as-coercion against migrant agency and settlement in Metcalf and the Cambridge History of Global Migrations; the combined verdict is original here.' }, 'Coercion and agency'),
      ],
      limits: [
        B('This unit ends in 1914; reform and nationalism run into wartime transformation covered next. Regional variation is large: Punjab canal colonies, Bengal jute, Bombay cotton mills, and princely states followed distinct paths, and Sri Lanka’s plantation economy differed again. Princely states and regions outside direct British administration followed distinct fiscal and political paths, so all-India generalizations need regional qualification.', ['C01'], [R('metcalf-concise-history-of-modern-india', 'chapters on chronology in colonial society and migration, 1858–1914')], 'Chronology note'),
        B('Famine mortality, migration totals, and living standards carry wide estimate ranges; women, laborers, and low-caste voices are mediated by reformers and officials. Strong claims concern institutions and movements; weak claims concern exact welfare quantification. Famine commissions, migration registers, and reformist writings each count differently, so ranges and definitions must travel with every figure used.', ['C03', 'C04'], [R('osterhammel-transformation-of-the-world', 'chapters on evidence limits for colonial society and migration, 1858–1914')], 'Honest limits'),
      ],
    },
    cards: [
      { id: 'g13-card-1', front: 'How were Indian railways financed, and why does it matter?', back: 'Guaranteed returns to British investors paid from Indian revenues — integration built with colonial fiscal transfer.', claimIds: ['C01'], refs: [R('metcalf-concise-history-of-modern-india', 'chapters on railway finance in colonial society and migration, 1858–1914')] },
      { id: 'g13-card-2', front: 'What combined to make famines catastrophic?', back: 'Drought plus revenue demands, grain exports, speculation, and relief constrained by laissez-faire doctrine and fiscal caution.', claimIds: ['C03', 'C02'], refs: [R('metcalf-concise-history-of-modern-india', 'chapters on famine in colonial society and migration, 1858–1914')] },
      { id: 'g13-card-3', front: 'Where did indentured Indians go?', back: 'Mauritius, Caribbean (Trinidad, Guyana), Fiji, Natal, Malaya — over a million migrants forming lasting diasporas.', claimIds: ['C04', 'C05'], refs: [R('cambridge-history-of-global-migrations', 'chapters on indenture in colonial society and migration, 1858–1914')] },
      { id: 'g13-card-4', front: 'What did Phule and Ramabai challenge?', back: 'Phule: Brahmanical caste power, through Satyashodhak Samaj and education. Ramabai: women’s exclusion, widow welfare, education.', claimIds: ['C06'], refs: [R('metcalf-concise-history-of-modern-india', 'chapters on reformers in colonial society and migration, 1858–1914')] },
      { id: 'g13-card-5', front: 'When was Congress founded, and what did it first demand?', back: '1885; civil service examinations in India, legislative representation, economic redress through petition politics.', claimIds: ['C07'], refs: [R('metcalf-concise-history-of-modern-india', 'chapters on Congress in colonial society and migration, 1858–1914')] },
      { id: 'g13-card-6', front: 'What did Bengal partition (1905) provoke?', back: 'Swadeshi boycott of British goods, national education, and radicalization beyond moderate petitioning.', claimIds: ['C08'], refs: [R('metcalf-concise-history-of-modern-india', 'chapters on swadeshi in colonial society and migration, 1858–1914')] },
      { id: 'g13-card-7', front: 'What was the Ilbert Bill controversy?', back: '1883 proposal for Indian judges to try Europeans, blocked by European opposition — racial hierarchy politicizing educated Indians.', claimIds: ['C09'], refs: [R('bayly-birth-of-the-modern-world', 'chapters on Ilbert Bill in colonial society and migration, 1858–1914')] },
      { id: 'g13-card-8', front: 'What was Naoroji’s drain theory?', back: 'Argument that colonial transfers — salaries, pensions, profits, interest — drained wealth from India, impoverishing it.', claimIds: ['C03'], refs: [R('metcalf-concise-history-of-modern-india', 'chapters on drain theory in colonial society and migration, 1858–1914')] },
    ],
    quiz: [
      { id: 'g13-q1', question: 'Railway guaranteed returns were paid from…', options: ['Indian revenues underwriting investor returns', 'British taxes voted annually', 'railway profits only, with investors bearing all construction losses', 'princely donations from states'], correct: 0, explanation: 'Indian taxpayers underwrote investor returns.', claimIds: ['C01'], refs: [R('metcalf-concise-history-of-modern-india', 'chapters on railways in colonial society and migration, 1858–1914')] },
      { id: 'g13-q2', question: 'Indentured migration primarily supplied labor to…', options: ['British coal mines, where Indian workers replaced local labor', 'sugar estates in Mauritius, Caribbean, Fiji, Natal', 'Tibetan monasteries, which recruited porters for Himalayan trade', 'Mughal armies, which still recruited soldiers'], correct: 1, explanation: 'Plantation colonies received over a million Indian indentured workers.', claimIds: ['C04'], refs: [R('cambridge-history-of-global-migrations', 'chapters on indenture in colonial society and migration, 1858–1914')] },
      { id: 'g13-q3', question: 'Famine mortality was deepened by…', options: ['drought alone, with policy and markets playing no part at all', 'railway absence everywhere, preventing grain from moving', 'revenue demands, exports, and constrained relief', 'Congress boycotts that stopped food imports'], correct: 2, explanation: 'Climate triggered; political economy shaped who starved.', claimIds: ['C03'], refs: [R('metcalf-concise-history-of-modern-india', 'chapters on famine in colonial society and migration, 1858–1914')] },
      { id: 'g13-q4', question: 'Congress in 1885 initially pursued…', options: ['immediate independence achieved by petition alone', 'partition of India into Hindu and Muslim states along religious lines', 'abolition of railways and return to bullock-cart transport everywhere', 'petition for representation and civil service reform'], correct: 3, explanation: 'Moderate petition politics preceded mass nationalism.', claimIds: ['C07'], refs: [R('metcalf-concise-history-of-modern-india', 'chapters on Congress in colonial society and migration, 1858–1914')] },
      { id: 'g13-q5', question: 'Swadeshi meant…', options: ['boycott of British goods and promotion of Indian manufactures', 'support for Bengal’s partition and cooperation', 'indentured recruitment drives supplying labor to Mauritius and Fiji', 'temple building campaigns funded by mill owners'], correct: 0, explanation: 'Partition protest turned economic boycott into mass politics.', claimIds: ['C08'], refs: [R('metcalf-concise-history-of-modern-india', 'chapters on swadeshi in colonial society and migration, 1858–1914')] },
      { id: 'g13-q6', question: 'Phule’s Satyashodhak Samaj attacked…', options: ['Congress petitioning for Indian representation', 'Brahmanical caste power', 'indentured migration only, without criticism of caste or priestly power', 'railway building, which he blamed for spreading caste oppression'], correct: 1, explanation: 'Anti-caste reform and education were its core.', claimIds: ['C06'], refs: [R('metcalf-concise-history-of-modern-india', 'chapters on Phule in colonial society and migration, 1858–1914')] },
    ],
    prompts: [
      {
        id: 'g13-p1',
        title: 'Sources under unequal power: famine reports and Indian critique',
        promptKind: 'unequal-power',
        scenario:
          'Famine commission reports attribute mortality mainly to drought and population; Indian critics blamed revenue, exports, and relief doctrine. Analyze how to adjudicate famine causation from these opposed sources plus trade and revenue data.',
        clarifying: ['What data would each explanation predict about exports and prices?', 'Whose deaths were counted, and how?'],
        outline: ['State official and critical explanations', 'Examine export and price and revenue data', 'Assess relief decisions and doctrine', 'Compare regions and famines', 'Reach a causal judgment'],
        claimIds: ['C02', 'C03'],
        refs: [R('metcalf-concise-history-of-modern-india', 'chapters on famine sources in colonial society and migration, 1858–1914')],
        rubricSourceIds: ['metcalf-concise-history-of-modern-india', 'osterhammel-transformation-of-the-world'],
        criteria: {
          steelman: 'States the strongest official drought explanation — full credit states the natural-disaster account of colonial famine in terms its proponents would recognise, with its best evidence named',
          concession: 'Concedes drought severity and relief efforts that occurred, specifically incomplete mortality registration and large district variation, and lets that concession narrow the conclusion rather than decorating it',
          answer: 'Adjudicates causation with trade, revenue, and relief evidence, carried by district prices, grain exports, relief wages, and mortality patterns rather than by general claims about the period',
          sources: 'Interrogates colonial statistics and categories, tying each load-bearing claim to district prices, grain exports, relief wages, and mortality patterns and stating who produced each source and why',
          limits: 'States mortality estimate uncertainty — incomplete mortality registration and large district variation — rather than offering generic caution about incomplete evidence',
          noOverclaim: 'Avoids single-cause famine explanations; figures stay as ranges with period and category stated, and inference is marked where incomplete mortality registration and large district variation is concerned',
          tone: 'Handles mass mortality with analytical gravity, treating famine victims, relief officials, and grain merchants as historical actors with reasons, without caricature, euphemism, or present-day slogans',
          nextStep: 'Names district-level evidence that would refine causation — district-level price, export, and relief series for one famine — with the result that would change the answer stated in advance',
        },
        modelAnswer: {
          steelman: 'Monsoon failure was real and severe; officials organized relief works and imports in places, and commissions codified famine codes. Monsoon failure was severe and relief organisation existed, so policy failure must be shown in prices and wages, not assumed.',
          answer: 'Yet grain exports continued during scarcity, revenue collection pressed, and relief wages and conditions were set to deter dependence. Entitlement collapse — people unable to buy available food — fits price and mortality patterns better than absolute shortage alone. District price, export, and relief-wage series test entitlement collapse against absolute shortage in each famine.',
          limits: 'Mortality registration was incomplete; district variation was large. The concrete limit is incomplete mortality registration and large district variation, so claims depending on it stay provisional and ranged.',
          tone: 'Drought triggered, policy shaped who died — a causal judgment, not a slogan. District price and export series would refine it. Drought is treated as a trigger whose death toll depended on entitlements and policy.',
        },
      },
      {
        id: 'g13-p2',
        title: 'Cross-region comparison: indenture in Fiji and the Caribbean',
        promptKind: 'cross-region',
        scenario:
          'Compare Indian indentured migration to Fiji and the Caribbean: recruitment, plantation regimes, gender, religion, settlement, and later politics. What was common to the indenture system, and what did local conditions change?',
        clarifying: ['How did colonial land labor regimes differ?', 'How did diaspora institutions form in each place?'],
        outline: ['Sketch indenture system mechanics', 'Compare Fiji case', 'Compare Caribbean case', 'Assess coercion and agency in both', 'Draw comparative conclusions'],
        claimIds: ['C04', 'C05'],
        refs: [R('cambridge-history-of-global-migrations', 'chapters on indenture compared in colonial society and migration, 1858–1914')],
        rubricSourceIds: ['cambridge-history-of-global-migrations', 'metcalf-concise-history-of-modern-india'],
        criteria: {
          steelman: 'States the strongest “slavery successor” reading — full credit states the indenture-as-slavery reading in terms its proponents would recognise, with its best evidence named',
          concession: 'Concedes contracts, wages, and settlement differed from slavery, specifically company and planter records that understate family and religious life, and lets that concession narrow the conclusion rather than decorating it',
          answer: 'Compares recruitment, regime, gender, religion, politics, carried by contracts, estate discipline, gender imbalance, and Fiji against Caribbean outcomes rather than by general claims about the period',
          sources: 'Uses indenture records and diaspora histories, tying each load-bearing claim to contracts, estate discipline, gender imbalance, and Fiji against Caribbean outcomes and stating who produced each source and why',
          limits: 'Notes oral-history mediation and record survival — company and planter records that understate family and religious life — rather than offering generic caution about incomplete evidence',
          noOverclaim: 'Avoids uniform diaspora narrative; figures stay as ranges with period and category stated, and inference is marked where company and planter records that understate family and religious life is concerned',
          tone: 'Treats migrants as agents under constraint, treating indentured migrants, recruiters, and estate managers as historical actors with reasons, without caricature, euphemism, or present-day slogans',
          nextStep: 'Names implications for later diaspora politics — comparing family formation and political incorporation in Fiji and the Caribbean — with the result that would change the answer stated in advance',
        },
        modelAnswer: {
          steelman: 'Penal contracts, deception, harsh discipline, and racial hierarchy make indenture look like slavery reorganized for sugar capital. Penal contracts and racial hierarchy were coercive enough that the slavery comparison arises from evidence, not rhetoric.',
          answer: 'Common mechanics — recruitment, five-year contracts, estate discipline — met different local regimes: Fiji’s company-dominated sugar and later Indo-Fijian political marginalization; Caribbean smallholding, religious diversity, and eventual political incorporation varied by island. Gender imbalance and family formation shaped both. Gender imbalance, family formation, and later political incorporation differed between Fiji and Caribbean islands under similar contracts.',
          limits: 'Estate records over-represent discipline; family strategies survive in memory and institution records. The concrete limit is company and planter records that understate family and religious life, so claims depending on it stay provisional and ranged.',
          tone: 'Coercion and agency together, locally inflected. Diaspora politics in both regions still carries indenture’s legacy. Similar contracts producing different societies keeps both coercion and migrant agency in view.',
        },
      },
    ],
    map: {
      title: 'Colonial integration and indentured migration',
      dateLabel: '1858–1914 (schematic)',
      caveat:
        'Railway and migration routes are corridors; famine impact and migration origins were intensely local.',
      places: [
        { name: 'Bombay', note: 'Cotton port and mill city', certainty: 'attested' },
        { name: 'Calcutta', note: 'Jute, tea, and indenture embarkation port', certainty: 'attested' },
        { name: 'Punjab canal colonies', note: 'Irrigation and commercial agriculture', certainty: 'approximate' },
        { name: 'Deccan famine districts', note: '1876–78 famine core', certainty: 'approximate' },
        { name: 'Mauritius / Fiji / Caribbean', note: 'Indentured diaspora destinations', certainty: 'approximate' },
        { name: 'Bengal', note: 'Partitioned 1905; swadeshi center', certainty: 'attested' },
      ],
      routes: [
        { from: 'Calcutta', to: 'Fiji and Caribbean', note: 'Indentured labor ships' },
        { from: 'Bombay', to: 'Punjab', note: 'Railway integration of grain and cotton' },
      ],
      refs: [R('cambridge-history-of-global-migrations', 'chapters on migration routes in colonial society and migration, 1858–1914')],
    },
    timeline: [
      { dateLabel: '1858', label: 'Crown rule begins', note: 'Railways, telegraph, revenue state expand' },
      { dateLabel: '1876–78', label: 'Deccan famine', note: 'Millions die; famine commissions follow' },
      { dateLabel: '1885', label: 'Congress founded', note: 'Petition politics organized nationally' },
      { dateLabel: '1905', label: 'Bengal partitioned', note: 'Swadeshi boycott radicalizes nationalism' },
      { dateLabel: '1914', label: 'First World War begins', note: 'Next unit: mass nationalism' },
    ],
    reading: [
      ['metcalf-concise-history-of-modern-india', 'Colonial society, famine, reform, Congress'],
      ['cambridge-history-of-global-migrations', 'Indenture and diaspora formation'],
      ['osterhammel-transformation-of-the-world', 'Colonial India in nineteenth-century world'],
      ['bayly-birth-of-the-modern-world', 'Empire, race, and global connections'],
    ],
  }),
  makeUnit({
    id: 'g14',
    sectionId: 'south-asia',
    title: 'Mass nationalism and independence',
    question:
      'How did Gandhian politics, revolutionary organizations, labor movements, and competing visions of sovereignty move South Asia from petition to independence?',
    summary:
      'Non-cooperation, civil disobedience, Quit India; Bose and INA; labor and peasant movements; Muslim League and Pakistan demand; Ambedkar and caste; transfer of power 1947.',
    entry: {
      invitation:
        'In 1930 Gandhi walked to the sea and made salt, defying the empire’s monopoly. Millions followed such acts of civil disobedience — while others organized unions, revolutionary cells, or a separate Muslim state.',
      whyItMatters:
        'Mass nationalism created the political world of modern South Asia: parties, ideologies, and the competing sovereignties that partition would violently sort. Its internal contests — caste, religion, class — remain live.',
      shortAnswer:
        'After the First World War, Rowlatt Acts and the Jallianwala Bagh massacre (1919) radicalized politics; Gandhi’s Non-Cooperation Movement (1920–22) joined Congress with Khilafat Muslims in boycott and mass protest. Civil Disobedience (1930–34), beginning with the Salt March, mobilized peasants, women, and merchants against revenue and salt laws. Revolutionary groups — Bhagat Singh’s HSRA and Bengal’s Chittagong raiders — pursued armed action. Trade unions and peasant associations organized workers and tenants. B. R. Ambedkar challenged Congress claims to represent Dalits, demanding separate electorates and caste annihilation, compromising in the Poona Pact (1932). The Muslim League under Jinnah, after Congress provincial rule (1937–39), demanded Pakistan in the Lahore Resolution (1940). Quit India (1942), wartime famine in Bengal (1943), and Subhas Chandra Bose’s Indian National Army shook British rule. Postwar mutinies and strikes convinced Britain it could not hold India. The Cabinet Mission failed, communal violence grew, and independence came with partition in August 1947.',
      canSay: [
        'Gandhian mass campaigns mobilized peasants, women, and merchants; revolutionaries and unions pursued parallel paths.',
        'Ambedkar contested Congress representation of Dalits; Jinnah’s League demanded Pakistan from 1940.',
        'Quit India, INA, famine, and postwar unrest made British withdrawal unavoidable by 1946–47.',
      ],
      shouldNotClaim: [
        'That independence was Gandhi’s gift or Congress’s alone — multiple movements and British exhaustion mattered.',
        'That partition was inevitable from ancient religious division; it emerged from specific 1937–47 politics.',
      ],
      sixtySeconds:
        'Mass nationalism combined Gandhi’s non-cooperation and civil disobedience, revolutionary and labor organizing, Ambedkar’s anti-caste challenge, and the Muslim League’s Pakistan demand. War, famine, Quit India, and the INA broke British capacity to rule. Independence in 1947 came with partition — sovereignty contested to the end. By 1947 independence arrived with partition, at a cost the next unit examines.',
      whereThisLands:
        'Partition’s migration and violence, and the new states’ constitutional choices, are next.',
    },
    hours: 5,
    accelerated: true,
    period: { primary: 'P7', dateRange: '1914–1947' },
    prerequisites: ['g12'],
    claims: [
      { id: 'C01', claim: 'Jallianwala Bagh and Rowlatt Acts radicalized postwar politics.' },
      { id: 'C02', claim: 'Non-Cooperation joined Congress and Khilafat in mass boycott.' },
      { id: 'C03', claim: 'Civil Disobedience and Salt March mobilized peasants, women, merchants.' },
      { id: 'C04', claim: 'Revolutionary groups and labor and peasant movements pursued parallel paths.' },
      { id: 'C05', claim: 'Ambedkar challenged Congress representation; Poona Pact compromised.' },
      { id: 'C06', claim: 'Muslim League demanded Pakistan in Lahore Resolution 1940.' },
      { id: 'C07', claim: 'Quit India, Bengal famine, INA strained British rule in wartime.' },
      { id: 'C08', claim: 'Postwar mutinies and strikes and Cabinet Mission failure preceded partition.' },
      { id: 'C09', claim: 'Independence 1947 came with partition from specific 1937–47 politics.' },
    ],
    sections: {
      narrative: [
        B('India contributed over a million soldiers to the First World War; promised reform brought the Montagu-Chelmsford dyarchy, Rowlatt detention laws, and the Jallianwala Bagh massacre in Amritsar (1919), where troops killed hundreds of unarmed protesters. Gandhi’s Non-Cooperation (1920–22) allied Congress with the Khilafat movement defending the Ottoman caliph, boycotting schools, courts, and foreign cloth until violence at Chauri Chaura led Gandhi to suspend it.', ['C01', 'C02'], [R('metcalf-concise-history-of-modern-india', 'chapters on postwar radicalization in mass nationalism, 1914–1947')], 'War, massacre, non-cooperation'),
        B('Civil Disobedience began with Gandhi’s Salt March to Dandi (1930), breaking the salt monopoly and inspiring tax refusal, forest-law defiance, and women’s picketing across India. Round Table Conferences in London deadlocked over representation — Ambedkar demanding separate electorates for Dalits, Gandhi fasting against them, Poona Pact (1932) substituting reserved seats. Provincial elections in 1937 gave Congress ministries in most provinces; the League, performing poorly, rebuilt under Jinnah.', ['C03', 'C05'], [R('metcalf-concise-history-of-modern-india', 'chapters on civil disobedience in mass nationalism, 1914–1947')], 'Salt, representation, elections'),
        B('Britain declared India at war in 1939 without consultation; Congress ministries resigned, the League’s Lahore Resolution (1940) demanded Pakistan, and Quit India (1942) brought mass arrests and underground resistance. Bengal famine (1943) killed millions amid wartime procurement and policy failure. Bose’s Indian National Army, recruited from prisoners and diaspora in Southeast Asia, fought alongside Japan and, in postwar trials, became a nationalist symbol. Naval mutiny and strikes in 1946 signaled ungovernability.', ['C06', 'C07', 'C08'], [R('metcalf-concise-history-of-modern-india', 'chapters on war and endgame')], 'War and endgame'),
      ],
      society: [
        B('Mass politics changed who counted: women picketed liquor shops and marched; peasants refused revenue and joined kisan sabhas; workers struck in Bombay mills, Bengal jute, and railways, organizing unions with communist, socialist, and Congress leaderships. Revolutionary organizations — HSRA under Bhagat Singh, executed 1931; Chittagong armoury raiders including women — rejected Gandhian nonviolence while sharing anti-colonial aims.', ['C03', 'C04'], [R('new-cambridge-history-of-india', 'chapters on mass movements in mass nationalism, 1914–1947')], 'Women, peasants, workers, revolutionaries'),
        B('Caste politics contested nationalism’s claim to speak for all: Ambedkar argued political independence without caste annihilation would entrench Brahmanical power, organizing Dalit movements, conversion threats, and constitutional demands. Gandhi’s harijan campaigns sought reform within Hinduism. Their conflict structured representation debates through independence and into constitution-making.', ['C05'], [R('metcalf-concise-history-of-modern-india', 'chapters on Ambedkar and Gandhi')], 'Caste and representation'),
        B('Muslim politics diversified: Khilafat alliance, regional parties in Punjab and Bengal, League revival after 1937, and competing visions — united India with safeguards, federal autonomy, Pakistan as separate state. Jinnah’s two-nation theory gained force as Congress-League negotiation failed and communal riots increased, but Muslim opinion never spoke with one voice, as regional and nationalist Muslims contested the League claim.', ['C06', 'C09'], [R('metcalf-concise-history-of-modern-india', 'chapters on Muslim politics in mass nationalism, 1914–1947')], 'Competing sovereignties'),
      ],
      evidence: [
        B('Sources multiply: Congress and League records, Gandhi’s writings, Ambedkar’s speeches, colonial intelligence and trial records, newspapers, memoirs, and oral histories. Each movement narrated itself; colonial archives surveilled and categorized. Triangulating claims — crowd sizes, violence, support — across opposed records is the basic method. Police estimates and Congress claims for the same march often differ by an order of magnitude; the gap itself is evidence.', ['C02', 'C04'], [R('uk-national-archives-discovery', 'catalogue entries on colonial records in mass nationalism, 1914–1947')], 'Movements narrating themselves'),
        B('Election results (1937, 1945–46), membership figures, strike statistics, and famine mortality data quantify mobilization with caveats: restricted franchise, communal electorates, and wartime registration failures. The League’s 1945–46 sweep of Muslim seats is strong evidence of its claim by then — and of how late that consolidation came.', ['C06', 'C08'], [R('metcalf-concise-history-of-modern-india', 'chapters on elections in mass nationalism, 1914–1947')], 'Counting support'),
        B('Photographs, newsreels, and iconic images — Salt March, Jallianwala Bagh, INA trials — shaped memory and mobilization. Visual evidence requires provenance: staged, cropped, and captioned images served movements and empire alike. Material culture of khadi, salt, and boycott shows politics embodied in everyday goods. Spinning wheels, salt packets, and picketed liquor shops let people join nationalism without attending a meeting.', ['C03'], [R('new-cambridge-history-of-india', 'chapters on visual politics in mass nationalism, 1914–1947')], 'Images and objects'),
      ],
      interpretations: [
        B('Gandhi’s role is read as indispensable mass mobilizer, as constraint on revolutionary and class politics, and as both. Nonviolence widened participation and international sympathy while Congress discipline contained peasant and labor radicalism. Assessments depend on counterfactuals — what armed or class movements might have achieved — that evidence can bound but not settle.', ['C02', 'C03', 'C04'], { synthesis: 'Weighs Congress-centred nationalism against peasant, labour, Dalit, and Muslim political histories in Metcalf; the plural-mobilisation verdict combines them in a form none states alone.' }, 'Gandhi: mobilizer or constraint?'),
        B('Partition’s inevitability is contested: two-nation readings project division backward; political-process readings stress 1937–47 failures — Congress-League distrust, British divide-and-rule and exit haste, provincial ambitions, violence dynamics. Evidence of regional Muslim politics and late League consolidation supports process over destiny. The League’s weak 1937 performance, regional Muslim parties, and negotiable federal alternatives into 1946 are the evidence process readings use against inevitability.', ['C09', 'C06'], [R('metcalf-concise-history-of-modern-india', 'chapters on partition debate in mass nationalism, 1914–1947')], 'Was partition inevitable?'),
        B('British withdrawal is explained by nationalist pressure, wartime exhaustion, Labour government policy, and loss of Indian army and loyalist reliability. Combined accounts fit chronology: Quit India and INA trials delegitimized rule, mutinies signaled coercive failure, and London chose negotiated exit over reconquest it could not afford.', ['C07', 'C08'], { synthesis: 'Weighs nationalist pressure, wartime exhaustion, and imperial calculation in Metcalf; the combined weighting is this unit’s synthesis.' }, 'Why did Britain leave?'),
      ],
      limits: [
        B('P7 begins in 1914; swadeshi and reform roots lie earlier. Regional paths diverged: princely states, Burma’s separation (1937), Sri Lanka’s gradual constitutional advance, and Nepal’s independence frame the Indian story without following it. Burma’s separation in 1937, Sri Lanka’s constitutional path, and Nepal’s independence remind readers that British India was never the whole of South Asia.', ['C01'], [R('metcalf-concise-history-of-modern-india', 'chapters on chronology in mass nationalism, 1914–1947')], 'Chronology note'),
        B('Crowd sizes, famine deaths, and movement support carry estimate ranges; women’s, Dalit, and labor voices are unevenly archived. Strong claims concern organizations and sequences; weak claims concern unified intention behind “the nation.” Organizations and sequences are documented far better than unified intention, which movements themselves contested in print, elections, and streets.', ['C04', 'C05'], [R('new-cambridge-history-of-india', 'chapters on evidence limits for mass nationalism, 1914–1947')], 'Honest limits'),
      ],
    },
    cards: [
      { id: 'g14-card-1', front: 'What radicalized politics in 1919?', back: 'Rowlatt detention laws and Jallianwala Bagh massacre in Amritsar after wartime service and promised reform.', claimIds: ['C01'], refs: [R('metcalf-concise-history-of-modern-india', 'chapters on 1919 in mass nationalism, 1914–1947')] },
      { id: 'g14-card-2', front: 'What alliance powered Non-Cooperation (1920–22)?', back: 'Congress with Khilafat Muslims, boycotting schools, courts, and foreign cloth in mass protest.', claimIds: ['C02'], refs: [R('metcalf-concise-history-of-modern-india', 'chapters on Non-Cooperation in mass nationalism, 1914–1947')] },
      { id: 'g14-card-3', front: 'Why did the Salt March (1930) matter?', back: 'Breaking the salt monopoly mobilized peasants, women, and merchants in Civil Disobedience against revenue and salt laws.', claimIds: ['C03'], refs: [R('metcalf-concise-history-of-modern-india', 'chapters on Salt March in mass nationalism, 1914–1947')] },
      { id: 'g14-card-4', front: 'What did Ambedkar demand, and what was the Poona Pact?', back: 'Separate electorates for Dalits and caste annihilation; 1932 pact substituted reserved seats within joint electorates.', claimIds: ['C05'], refs: [R('metcalf-concise-history-of-modern-india', 'chapters on Poona Pact in mass nationalism, 1914–1947')] },
      { id: 'g14-card-5', front: 'What did the Lahore Resolution (1940) demand?', back: 'Muslim League demand for Pakistan — separate Muslim state(s) in northwest and east.', claimIds: ['C06'], refs: [R('metcalf-concise-history-of-modern-india', 'chapters on Lahore Resolution in mass nationalism, 1914–1947')] },
      { id: 'g14-card-6', front: 'Name parallel paths beyond Gandhian campaigns.', back: 'Revolutionary groups (HSRA, Chittagong), trade unions, peasant sabhas, and later Bose’s Indian National Army.', claimIds: ['C04', 'C07'], refs: [R('new-cambridge-history-of-india', 'chapters on parallel movements in mass nationalism, 1914–1947')] },
      { id: 'g14-card-7', front: 'What signaled ungovernability in 1946?', back: 'Naval mutiny, strikes, INA trial protests, and Cabinet Mission failure amid growing communal violence.', claimIds: ['C08'], refs: [R('metcalf-concise-history-of-modern-india', 'chapters on 1946 in mass nationalism, 1914–1947')] },
      { id: 'g14-card-8', front: 'Why is partition not read as ancient inevitability?', back: 'League consolidation came late; regional Muslim politics varied; 1937–47 negotiation failures and violence dynamics produced it.', claimIds: ['C09'], refs: [R('metcalf-concise-history-of-modern-india', 'chapters on partition debate in mass nationalism, 1914–1947')] },
    ],
    quiz: [
      { id: 'g14-q1', question: 'Non-Cooperation (1920–22) joined Congress with…', options: ['the Muslim League’s Pakistan demand', 'princely states, whose rulers funded Congress boycott campaigns', 'the Khilafat movement in boycott of councils', 'the British Labour Party acting alone'], correct: 2, explanation: 'Khilafat alliance powered mass boycott after 1919 radicalization.', claimIds: ['C02', 'C01'], refs: [R('metcalf-concise-history-of-modern-india', 'chapters on Khilafat in mass nationalism, 1914–1947')] },
      { id: 'g14-q2', question: 'The Salt March defied…', options: ['land revenue in Bengal, which Gandhi refused to pay at Dandi', 'Bengal’s partition, announced', 'indentured migration, which Congress demanded Britain abolish immediately', 'the colonial salt monopoly by making salt at Dandi in 1930'], correct: 3, explanation: 'Making salt at Dandi launched Civil Disobedience in 1930.', claimIds: ['C03'], refs: [R('metcalf-concise-history-of-modern-india', 'chapters on Salt March in mass nationalism, 1914–1947')] },
      { id: 'g14-q3', question: 'Ambedkar’s central challenge to Congress was…', options: ['that independence without caste annihilation entrenched oppression', 'opposition to elections and demand for a hereditary monarchy', 'support for British rule as permanent protection against caste Hindus', 'that independence required alliance with princely states against Congress'], correct: 0, explanation: 'Representation and caste structured his conflict with Gandhi.', claimIds: ['C05'], refs: [R('metcalf-concise-history-of-modern-india', 'chapters on Ambedkar in mass nationalism, 1914–1947')] },
      { id: 'g14-q4', question: 'The Lahore Resolution (1940) was…', options: ['Congress’s independence pledge adopted at Lahore', 'Muslim League demand for Pakistan', 'the Indian National Army’s founding', 'a British reform act expanding provincial legislatures and franchise'], correct: 1, explanation: 'Jinnah’s League formalized the Pakistan demand.', claimIds: ['C06'], refs: [R('metcalf-concise-history-of-modern-india', 'chapters on Lahore in mass nationalism, 1914–1947')] },
      { id: 'g14-q5', question: 'Bose’s Indian National Army mattered because…', options: ['it captured Delhi and forced the British to negotiate withdrawal', 'it allied with Congress ministries to govern provinces', 'its trials became nationalist symbols straining loyalty', 'it ended the Bengal famine by importing rice from occupied Burma'], correct: 2, explanation: 'INA fought with Japan; postwar trials delegitimized British rule.', claimIds: ['C07'], refs: [R('metcalf-concise-history-of-modern-india', 'chapters on INA in mass nationalism, 1914–1947')] },
      { id: 'g14-q6', question: 'British withdrawal by 1947 is best explained by…', options: ['Gandhi alone, whose fasts compelled Britain to leave immediately', 'Congress’s military victory over British forces', 'American invasion threats forcing Britain to abandon its Indian empire', 'nationalist pressure, war exhaustion, and coercive unreliability combined'], correct: 3, explanation: 'Combined pressures made negotiated exit London’s choice.', claimIds: ['C08'], refs: [R('new-cambridge-history-of-india', 'chapters on withdrawal in mass nationalism, 1914–1947')] },
    ],
    prompts: [
      {
        id: 'g14-p1',
        title: 'Conflicting interpretations: was partition inevitable?',
        promptKind: 'conflicting-interpretations',
        scenario:
          'Evaluate inevitability versus political-process explanations of partition against Muslim politics before 1937, Congress-League negotiations, British policy, elections of 1945–46, and violence in 1946–47.',
        clarifying: ['What would inevitability predict about earlier Muslim politics?', 'Which decisions narrowed alternatives, and when?'],
        outline: ['State both explanations fairly', 'Examine pre-1937 Muslim politics', 'Trace 1937–47 negotiation failures', 'Assess elections and violence dynamics', 'Reach a weighted judgment'],
        claimIds: ['C06', 'C08', 'C09'],
        refs: [R('metcalf-concise-history-of-modern-india', 'chapters on partition debate in mass nationalism, 1914–1947')],
        rubricSourceIds: ['metcalf-concise-history-of-modern-india', 'new-cambridge-history-of-india'],
        criteria: {
          steelman: 'Presents two-nation inevitability at full strength — full credit states the inevitability of Partition from two-nation ideology in terms its proponents would recognise, with its best evidence named',
          concession: 'Concedes communal division and distrust were real by 1946, specifically untestable counterfactuals about a surviving federal India, and lets that concession narrow the conclusion rather than decorating it',
          answer: 'Tests explanations against elections, negotiations, violence, carried by 1937 League performance, regional Muslim parties, Cabinet Mission, and 1946 elections rather than by general claims about the period',
          sources: 'Uses League, Congress, regional, and British records, tying each load-bearing claim to 1937 League performance, regional Muslim parties, Cabinet Mission, and 1946 elections and stating who produced each source and why',
          limits: 'Notes counterfactual uncertainty — untestable counterfactuals about a surviving federal India — rather than offering generic caution about incomplete evidence',
          noOverclaim: 'Avoids projecting 1947 categories backward; figures stay as ranges with period and category stated, and inference is marked where untestable counterfactuals about a surviving federal India is concerned',
          tone: 'Handles partition origins without communal blame, treating League, Congress, and regional party politicians as historical actors with reasons, without caricature, euphemism, or present-day slogans',
          nextStep: 'Names evidence that would shift the balance — tracing which options closed, in what order, between 1937 and 1947 — with the result that would change the answer stated in advance',
        },
        modelAnswer: {
          steelman: 'Separate electorates, communal riots, and two-nation ideology made division increasingly thinkable; by 1946 League electoral sweep showed mass support for Pakistan. Separate electorates and communal violence genuinely narrowed the space for shared institutions over time.',
          answer: 'Yet League performed poorly in 1937, regional Muslim parties pursued provincial agendas, and federal alternatives remained negotiable into 1946. Cabinet Mission failure, British exit haste, and violence dynamics closed options sequentially. Process explains timing and form better than destiny. The 1937 League performance and negotiable federal alternatives into 1946 test inevitability against political process.',
          limits: 'Counterfactual united federations cannot be tested; leaders’ private intentions are mediated. The concrete limit is untestable counterfactuals about a surviving federal India, so claims depending on it stay provisional and ranged.',
          tone: 'Partition was made in politics, not written in antiquity — which assigns responsibility without communal essentialism. Provincial archives would refine regional paths. Process and timing replace destiny, without denying that division became likely.',
        },
      },
      {
        id: 'g14-p2',
        title: 'Sources under unequal power: who speaks for the nation?',
        promptKind: 'unequal-power',
        scenario:
          'Congress claimed to speak for India; Ambedkar, the League, labor, and revolutionary movements contested that claim, while colonial records categorized them all. Analyze representation claims in primary sources from at least three movements and how elections and mobilization test them.',
        clarifying: ['What evidence would validate a claim to represent a constituency?', 'How do colonial categories distort movement self-descriptions?'],
        outline: ['Identify representation claims', 'Examine each movement’s sources', 'Test against elections and mobilization', 'Assess colonial archive distortion', 'Construct a plural account'],
        claimIds: ['C04', 'C05', 'C06'],
        refs: [R('new-cambridge-history-of-india', 'chapters on representation in mass nationalism, 1914–1947')],
        rubricSourceIds: ['metcalf-concise-history-of-modern-india', 'new-cambridge-history-of-india'],
        criteria: {
          steelman: 'States Congress’s national claim at full strength — full credit states Congress as sole representative of the nation in terms its proponents would recognise, with its best evidence named',
          concession: 'Concedes Congress mass mobilization was unmatched in scale, specifically restricted franchise and separate electorates distorting every representation claim, and lets that concession narrow the conclusion rather than decorating it',
          answer: 'Tests representation claims across movements with evidence, carried by Ambedkar’s safeguards, League’s 1945–46 sweep, unions, and revolutionary groups rather than by general claims about the period',
          sources: 'Reads movement and colonial sources against each other, tying each load-bearing claim to Ambedkar’s safeguards, League’s 1945–46 sweep, unions, and revolutionary groups and stating who produced each source and why',
          limits: 'Notes restricted franchise distorting electoral tests — restricted franchise and separate electorates distorting every representation claim — rather than offering generic caution about incomplete evidence',
          noOverclaim: 'Avoids treating any movement as sole national voice; figures stay as ranges with period and category stated, and inference is marked where restricted franchise and separate electorates distorting every representation claim is concerned',
          tone: 'Treats competing claims seriously and symmetrically, treating Dalit, Muslim, labour, and Congress constituencies as historical actors with reasons, without caricature, euphemism, or present-day slogans',
          nextStep: 'Names constituency evidence that would refine claims — comparing election results with membership and mobilisation records — with the result that would change the answer stated in advance',
        },
        modelAnswer: {
          steelman: 'Congress campaigns mobilized millions across regions and classes; no rival matched its all-India organization. Congress’s all-India organisation and mass campaigns were unmatched, which any plural account must concede.',
          answer: 'Ambedkar showed Dalit representation required safeguards Congress resisted; League’s 1945–46 Muslim-seat sweep validated its claim by then; unions and revolutionaries represented constituencies Congress disciplined or excluded. Colonial records labeled these as communal, labor, or terrorist problems, distorting self-understanding. Elections under restricted franchise and separate electorates test representation claims imperfectly, so mobilization and membership records matter too.',
          limits: 'Restricted franchise and separate electorates make elections imperfect tests of support. The concrete limit is restricted franchise and separate electorates distorting every representation claim, so claims depending on it stay provisional and ranged.',
          tone: 'The nation had many claimants — plural account, not coronation. Local membership and strike records would test claims constituency by constituency. Rival claims are tested by evidence rather than dismissed as communal or sectional.',
        },
      },
    ],
    map: {
      title: 'Mass nationalism and competing sovereignties',
      dateLabel: '1914–1947 (schematic)',
      caveat:
        'Campaign centers shown; support and opposition varied intensely by district, caste, class, and religion.',
      places: [
        { name: 'Amritsar', note: 'Jallianwala Bagh massacre, 1919', certainty: 'attested' },
        { name: 'Dandi', note: 'Salt March destination, 1930', certainty: 'attested' },
        { name: 'Lahore', note: 'Muslim League Pakistan resolution, 1940', certainty: 'attested' },
        { name: 'Bombay', note: 'Labor, naval mutiny, Quit India center', certainty: 'attested' },
        { name: 'Bengal', note: 'Famine 1943; communal contestation', certainty: 'approximate' },
        { name: 'Delhi', note: 'Transfer of power negotiations', certainty: 'attested' },
      ],
      routes: [{ from: 'Sabarmati', to: 'Dandi', note: 'Gandhi’s Salt March, 1930' }],
      refs: [R('metcalf-concise-history-of-modern-india', 'chapters on movement geography in mass nationalism, 1914–1947')],
    },
    timeline: [
      { dateLabel: '1919', label: 'Jallianwala Bagh', note: 'Massacre radicalizes postwar politics' },
      { dateLabel: '1920–22', label: 'Non-Cooperation', note: 'Congress-Khilafat mass boycott' },
      { dateLabel: '1930', label: 'Salt March', note: 'Civil Disobedience mobilizes millions' },
      { dateLabel: '1940', label: 'Lahore Resolution', note: 'League demands Pakistan' },
      { dateLabel: '1942–47', label: 'Quit India to transfer of power', note: 'War, famine, INA, mutinies, partition' },
    ],
    reading: [
      ['metcalf-concise-history-of-modern-india', 'Mass nationalism, Ambedkar, League, endgame'],
      ['new-cambridge-history-of-india', 'Movements, representation, transfer of power'],
      ['wiesner-hanks-cambridge-world-history', 'World war, empire, and decolonisation in global frame'],
      ['openstax-world-history-volume-2', 'Open textbook orientation (cite and link only)'],
    ],
  }),
  makeUnit({
    id: 'g15',
    sectionId: 'south-asia',
    title: 'Partition and the emergence of new states',
    question:
      'How did partition’s migration and violence shape India and Pakistan, what constitutional choices did the new states make, and how did Bangladesh emerge in 1971?',
    summary:
      'Radcliffe boundaries, mass migration and communal violence, refugee rehabilitation, Indian and Pakistani constitutions, Kashmir dispute, language movements, and Bangladesh liberation war, 1947–1971.',
    entry: {
      invitation:
        'In August 1947, two new states were born amid one of history’s largest migrations. Perhaps 10–15 million people crossed new borders in Punjab and Bengal. Up to a million died in communal violence.',
      whyItMatters:
        'Partition founded modern South Asia’s states, borders, and traumas. Its constitutional choices and unresolved Kashmir dispute, and Bangladesh’s later emergence, still structure regional politics.',
      shortAnswer:
        'The Mountbatten Plan partitioned British India into India and Pakistan in August 1947. Cyril Radcliffe’s boundary awards were announced after independence. They cut Punjab and Bengal along religious-majority lines that left large minorities on both sides. Mass migration and communal violence followed. Hindus and Sikhs fled from west Punjab toward India, and Muslims fled from east Punjab toward Pakistan. Bengal’s movement was slower and prolonged. Estimates run from 200,000 to over a million deaths, with widespread sexual violence. India adopted a secular, federal constitution in 1950 with universal franchise, fundamental rights, and reservations, under Congress and Nehru. Pakistan, lacking a constitution until 1956, cycled through parliamentary instability into military rule from 1958. It defined itself increasingly through Islam. Princely states acceded amid disputes, above all Kashmir, whose maharaja acceded to India as Pakistani-backed forces invaded, leading to war and a divided territory. East Pakistan’s Bengali language movement (1952), economic and political marginalization, and the 1970 election crisis culminated in civil war, Indian intervention, and independent Bangladesh in December 1971.',
      canSay: [
        'Partition displaced 10–15 million and killed hundreds of thousands to over a million; boundaries left minorities on both sides.',
        'India chose secular federal democracy with universal franchise; Pakistan moved toward military rule and Islamic definition.',
        'Bengali language, economic marginalization, and 1970 election denial produced Bangladesh in 1971.',
      ],
      shouldNotClaim: [
        'Precise death tolls or single-community blame for partition violence — estimates vary and violence was multi-directional.',
        'That Bangladesh was inevitable from 1947; it emerged from specific language, economic, and electoral crises.',
      ],
      sixtySeconds:
        'Partition in 1947 displaced millions amid communal violence as Radcliffe lines cut Punjab and Bengal. India built a secular federal democracy; Pakistan slid toward military rule; Kashmir divided by war. East Pakistan’s language and autonomy struggles, denied after the 1970 election, ended in Bangladesh’s independence in 1971. Kashmir, language movements, and the 1971 war then reshaped all three states.',
      whereThisLands:
        'Development, democracy, and conflict across these states to 2000 are the final South Asia unit.',
    },
    hours: 5,
    accelerated: false,
    period: { primary: 'P7', dateRange: '1947–1971' },
    prerequisites: ['g14'],
    claims: [
      { id: 'C01', claim: 'Radcliffe boundaries cut Punjab and Bengal, leaving minorities both sides.' },
      { id: 'C02', claim: 'Migration of 10–15 million accompanied mass communal violence.' },
      { id: 'C03', claim: 'India adopted secular federal constitution with universal franchise, reservations.' },
      { id: 'C04', claim: 'Pakistan delayed constitution, moved to military rule from 1958.' },
      { id: 'C05', claim: 'Kashmir accession and invasion produced war and divided territory.' },
      { id: 'C06', claim: 'Refugee rehabilitation reshaped cities, property, and citizenship.' },
      { id: 'C07', claim: 'Bengali language movement and marginalization fueled East Pakistan autonomy.' },
      { id: 'C08', claim: '1970 election denial, civil war, Indian intervention created Bangladesh 1971.' },
      { id: 'C09', claim: 'Death tolls and blame remain estimated and multi-directional.' },
    ],
    sections: {
      narrative: [
        B('Mountbatten’s plan accelerated transfer of power; Radcliffe, given weeks to draw boundaries with outdated maps and census data, awarded districts by religious majority with other factors invoked inconsistently. Awards announced on 17 August 1947, after independence ceremonies, left populations unsure which state they were in. Punjab’s violence was immediate and reciprocal; Bengal’s migration unfolded over years, with a second wave after 1950 riots.', ['C01', 'C02'], [R('metcalf-concise-history-of-modern-india', 'chapters on partition boundaries in Partition and new states, 1947–1971')], 'Lines drawn in weeks'),
        B('Princely states acceded to India or Pakistan under pressure and negotiation; Junagadh and Hyderabad were absorbed by India, the latter by military action in 1948. Kashmir’s Hindu maharaja ruling a Muslim-majority state acceded to India in October 1947 as tribal forces backed by Pakistan invaded; war followed, ending with a UN-mediated ceasefire line dividing Kashmir — a dispute unresolved through later wars.', ['C05'], [R('metcalf-concise-history-of-modern-india', 'chapters on princely states and Kashmir')], 'Accession and Kashmir'),
        B('East Pakistan, separated from West Pakistan by 1,600 km of Indian territory, experienced Urdu imposition resisted in the 1952 language movement, underinvestment, and political domination by western elites and military. Sheikh Mujibur Rahman’s Awami League won the 1970 election on autonomy; the military regime refused transfer of power, launched crackdown in March 1971, and civil war with Indian intervention produced Bangladesh in December 1971 amid mass atrocities and refugee flight.', ['C07', 'C08'], [R('metcalf-concise-history-of-modern-india', 'chapters on Bangladesh emergence in Partition and new states, 1947–1971')], 'From language movement to Bangladesh'),
      ],
      society: [
        B('Refugees remade cities: Delhi, Karachi, Lahore, Calcutta absorbed millions into camps, colonies, and evacuee property regimes that transferred Muslim property in India and Hindu and Sikh property in Pakistan through state bureaucracies. Citizenship laws, rehabilitation loans, and employment quotas sorted belonging; women abducted during violence were subject to state recovery operations that often overrode their choices.', ['C06', 'C02'], [R('new-cambridge-history-of-india', 'chapters on refugees and rehabilitation')], 'Refugees and property'),
        B('India’s constitution (1950), drafted under Ambedkar’s committee chairmanship, established a federal democracy secular in structure (the word entered the preamble in 1976), universal adult franchise, fundamental rights, directive principles, and reservations for Scheduled Castes and Tribes. Linguistic states reorganization in 1956 accommodated language movements. Nehruvian planning, land reform attempts, and Congress dominance structured the first decades.', ['C03'], [R('metcalf-concise-history-of-modern-india', 'chapters on Indian constitution in Partition and new states, 1947–1971')], 'India’s constitutional choice'),
        B('Pakistan struggled to define itself: Jinnah’s death in 1948, constitutional delay until 1956, One Unit merging western provinces, and Ayub Khan’s military coup in 1958 began recurring army rule. Islamization proceeded unevenly — Objectives Resolution (1949) to later measures — while Bengali, Sindhi, Pashtun, and Baloch regional movements contested Punjabi-dominated centralism.', ['C04', 'C07'], [R('metcalf-concise-history-of-modern-india', 'chapters on Pakistan constitution in Partition and new states, 1947–1971')], 'Pakistan’s contested definition'),
      ],
      evidence: [
        B('Partition evidence includes boundary commission records, refugee registration, property files, newspapers, and oral histories collected decades later. Death tolls range from 200,000 to over a million because registration collapsed amid violence; sexual violence was systematically under-recorded. Ranges and methods, not single numbers, are the honest form of knowledge.', ['C02', 'C09'], [R('metcalf-concise-history-of-modern-india', 'chapters on partition evidence in Partition and new states, 1947–1971')], 'Counting catastrophe'),
        B('Constitutional debates, assembly proceedings, and election data document state-building choices in detail for India and, more fragmentarily, Pakistan. Kashmir evidence — accession instrument, invasion accounts, UN records — remains politically contested, with archives selectively released. Bangladesh war evidence includes refugee records, tribunal findings, and contested atrocity numbers requiring the same range discipline.', ['C03', 'C05', 'C08'], [R('uk-national-archives-discovery', 'catalogue entries on transfer of power records')], 'State papers, contested wars'),
        B('Oral history and literature — Manto’s stories, women’s testimonies, family narratives — preserve experience official records flatten, while memory reshapes over generations and national narratives select. Reading testimony with corroboration, and silence as evidence of trauma or stigma, is the methodological core for partition history.', ['C09', 'C06'], [R('new-cambridge-history-of-india', 'chapters on oral history in Partition and new states, 1947–1971')], 'Testimony and silence'),
      ],
      interpretations: [
        B('Partition violence is explained by elite decisions and boundary haste, by local dynamics of revenge and property, by state collapse, and by communal ideology. Current accounts combine levels: high politics created conditions, local actors and rumors drove massacres, and authorities sometimes protected, sometimes abetted. Single-level blame — British, Congress, League, or crowds alone — fails regional evidence.', ['C02', 'C09'], { synthesis: 'Weighs two-nation inevitability against contingent-decision accounts of 1947 in Metcalf; the combined judgment on Partition and Bangladesh is this unit’s synthesis.' }, 'Explaining the violence'),
        B('India’s secular democracy and Pakistan’s military-Islamic trajectory are read as founding choices and as contingent outcomes of leadership deaths, war, and institutional inheritance. Congress organization and Nehru-Ambedkar constitution-making versus League’s weak organization and Jinnah’s death mattered; neither outcome was written into religious demography alone. India kept competitive elections through Emergency and insurgency; Pakistan’s army intervened within a decade of independence.', ['C03', 'C04'], [R('new-cambridge-history-of-india', 'chapters on divergent states in Partition and new states, 1947–1971')], 'Divergent constitutions'),
        B('Bangladesh is interpreted as Bengali nationalism fulfilled, as Pakistan’s structural impossibility (geography, language, economy), and as contingent on 1970 election denial and military crackdown. Language movement and marginalization made autonomy likely; independence required the specific crisis of 1971 and Indian intervention. The 1970 election gave the Awami League a majority Pakistan’s rulers would not seat; repression then made secession a war.', ['C07', 'C08'], { synthesis: 'Weighs language movement, electoral denial, repression, and Indian intervention in Metcalf; the sequenced judgment is original here.' }, 'Why Bangladesh, why 1971?'),
      ],
      limits: [
        B('P7’s frame contains three state foundings; Sri Lanka’s independence (1948) and Nepal’s transitions follow distinct paths treated in the next unit. Kashmir and Bangladesh chronologies continue past 1971 into later wars and politics. Kashmir and Bangladesh also continue past their founding crises, so 1947 and 1971 are turning points inside longer histories, not endings.', ['C05', 'C08'], [R('metcalf-concise-history-of-modern-india', 'chapters on chronology in Partition and new states, 1947–1971')], 'Chronology note'),
        B('Death tolls, abduction numbers, and atrocity counts remain estimates; archives for Kashmir and 1971 are politically guarded. Strong claims concern sequences and institutions; weak claims concern exact quantities and unified blame. Oral testimony, property files, and boundary records can establish sequence and experience even where exact death and abduction totals remain unrecoverable.', ['C09'], [R('new-cambridge-history-of-india', 'chapters on evidence limits for Partition and new states, 1947–1971')], 'Honest limits'),
      ],
    },
    cards: [
      { id: 'g15-card-1', front: 'Who drew partition boundaries, and under what constraints?', back: 'Cyril Radcliffe, given weeks, outdated maps and census, religious-majority principle inconsistently applied; awards announced after independence.', claimIds: ['C01'], refs: [R('metcalf-concise-history-of-modern-india', 'chapters on Radcliffe in Partition and new states, 1947–1971')] },
      { id: 'g15-card-2', front: 'What scale was partition migration and violence?', back: '10–15 million displaced; deaths estimated 200,000 to over a million, with widespread sexual violence under-recorded.', claimIds: ['C02', 'C09'], refs: [R('metcalf-concise-history-of-modern-india', 'chapters on scale in Partition and new states, 1947–1971')] },
      { id: 'g15-card-3', front: 'What did India’s 1950 constitution establish?', back: 'Secular federal democracy, universal franchise, fundamental rights, directive principles, reservations for Scheduled Castes and Tribes.', claimIds: ['C03'], refs: [R('metcalf-concise-history-of-modern-india', 'chapters on constitution in Partition and new states, 1947–1971')] },
      { id: 'g15-card-4', front: 'How did Pakistan’s early state-building diverge?', back: 'Constitution delayed to 1956, Jinnah’s early death, One Unit, and military coup in 1958 beginning recurring army rule.', claimIds: ['C04'], refs: [R('metcalf-concise-history-of-modern-india', 'chapters on Pakistan in Partition and new states, 1947–1971')] },
      { id: 'g15-card-5', front: 'How did the Kashmir dispute begin?', back: 'Maharaja acceded to India Oct 1947 as Pakistani-backed forces invaded; war and ceasefire line divided the territory.', claimIds: ['C05'], refs: [R('metcalf-concise-history-of-modern-india', 'chapters on Kashmir in Partition and new states, 1947–1971')] },
      { id: 'g15-card-6', front: 'What was the 1952 language movement?', back: 'East Pakistani Bengali resistance to Urdu imposition, foundational to autonomy politics and Bangladesh identity.', claimIds: ['C07'], refs: [R('metcalf-concise-history-of-modern-india', 'chapters on language movement in Partition and new states, 1947–1971')] },
      { id: 'g15-card-7', front: 'What triggered Bangladesh’s creation in 1971?', back: 'Awami League 1970 election victory denied, military crackdown March 1971, civil war, Indian intervention, independence December 1971.', claimIds: ['C08'], refs: [R('metcalf-concise-history-of-modern-india', 'chapters on 1971 in Partition and new states, 1947–1971')] },
      { id: 'g15-card-8', front: 'How did evacuee property regimes work?', back: 'States transferred property left by fleeing minorities to refugees through bureaucracies, sorting citizenship and belonging.', claimIds: ['C06'], refs: [R('new-cambridge-history-of-india', 'chapters on evacuee property in Partition and new states, 1947–1971')] },
    ],
    quiz: [
      { id: 'g15-q1', question: 'Radcliffe boundary awards were announced…', options: ['after independence ceremonies, in August 1947', 'a year before independence', 'by the United Nations in 1948', 'in 1950, when both dominions adopted their first constitutions'], correct: 0, explanation: 'Delay left populations unsure which state they were in.', claimIds: ['C01'], refs: [R('metcalf-concise-history-of-modern-india', 'chapters on Radcliffe in Partition and new states, 1947–1971')] },
      { id: 'g15-q2', question: 'India’s constitution established…', options: ['separate electorates for all religious communities', 'secular federal democracy with universal franchise combining fundamental rights', 'theocratic monarchy with the president ruling as head of religion', 'military rule supervised'], correct: 1, explanation: '1950 constitution combined rights, reservations, and federalism.', claimIds: ['C03'], refs: [R('metcalf-concise-history-of-modern-india', 'chapters on constitution in Partition and new states, 1947–1971')] },
      { id: 'g15-q3', question: 'Pakistan’s first military coup came in…', options: ['1947, when Jinnah appointed Ayub Khan commander-in-chief', '1971, after defeat in Bangladesh destroyed civilian government', '1958 under Ayub Khan', '1988, when Zia-ul-Haq died and Benazir Bhutto took office'], correct: 2, explanation: 'Ayub Khan began recurring army rule.', claimIds: ['C04'], refs: [R('metcalf-concise-history-of-modern-india', 'chapters on Ayub in Partition and new states, 1947–1971')] },
      { id: 'g15-q4', question: 'Kashmir’s division resulted from…', options: ['the Bangladesh war of 1971', 'British purchase of Kashmir from the maharaja', 'the Radcliffe award alone, which assigned the whole state', 'accession to India, invasion, war, ceasefire line'], correct: 3, explanation: '1947–48 war divided the princely state.', claimIds: ['C05'], refs: [R('metcalf-concise-history-of-modern-india', 'chapters on Kashmir in Partition and new states, 1947–1971')] },
      { id: 'g15-q5', question: 'Bangladesh emerged after…', options: ['1970 election denial and 1971 civil war ending in independent Bangladesh', 'a 1947 referendum in which East Bengal chose independence', 'British grant of independence in 1956 under Pakistan’s first constitution', 'the Kashmir war, after which India annexed East Pakistan as Bangladesh'], correct: 0, explanation: 'Crackdown and Indian intervention ended in December 1971 independence.', claimIds: ['C08'], refs: [R('metcalf-concise-history-of-modern-india', 'chapters on 1971 in Partition and new states, 1947–1971')] },
      { id: 'g15-q6', question: 'Partition death tolls should be presented as…', options: ['exact counts compiled from complete death registration', 'ranges with methods, given registration collapse', 'only British estimates, since Indian and Pakistani records are worthless', 'zero deaths in official records'], correct: 1, explanation: 'Estimates vary widely; ranges are the honest form.', claimIds: ['C09'], refs: [R('metcalf-concise-history-of-modern-india', 'chapters on tolls in Partition and new states, 1947–1971')] },
    ],
    prompts: [
      {
        id: 'g15-p1',
        title: 'Sources under unequal power: oral history and partition violence',
        promptKind: 'unequal-power',
        scenario:
          'Oral histories of partition, collected decades later, preserve women’s and refugees’ experience missing from official records, while memory is reshaped by national narratives. Analyze how to use testimony alongside boundary, property, and newspaper records.',
        clarifying: ['What does testimony reveal that files cannot?', 'How do silence and stigma shape the record?'],
        outline: ['Identify testimony strengths', 'Identify memory and narrative shaping', 'Corroborate with administrative records', 'Handle sexual violence evidence ethically', 'State conclusions testimony supports'],
        claimIds: ['C02', 'C06', 'C09'],
        refs: [R('new-cambridge-history-of-india', 'chapters on oral history in Partition and new states, 1947–1971')],
        rubricSourceIds: ['metcalf-concise-history-of-modern-india', 'new-cambridge-history-of-india'],
        criteria: {
          steelman: 'States official records’ strengths before turning to testimony — full credit states state files as the complete record of Partition in terms its proponents would recognise, with its best evidence named',
          concession: 'Concedes memory reshaping and narrative selection, specifically selected survivors who could speak and national narratives shaping testimony, and lets that concession narrow the conclusion rather than decorating it',
          answer: 'Uses testimony with corroboration and ethical care, carried by boundary and property files, testimony, newspapers, and recovery-operation records rather than by general claims about the period',
          sources: 'Triangulates oral, administrative, and press records, tying each load-bearing claim to boundary and property files, testimony, newspapers, and recovery-operation records and stating who produced each source and why',
          limits: 'Names silence and under-recording explicitly — selected survivors who could speak and national narratives shaping testimony — rather than offering generic caution about incomplete evidence',
          noOverclaim: 'Avoids exact tolls or single-community blame; figures stay as ranges with period and category stated, and inference is marked where selected survivors who could speak and national narratives shaping testimony is concerned',
          tone: 'Handles trauma testimony with respect and precision, treating refugees, abducted women, officials, and neighbours as historical actors with reasons, without caricature, euphemism, or present-day slogans',
          nextStep: 'Proposes archive work preserving remaining testimony — corroborating testimony dates and places against property and newspaper records — with the result that would change the answer stated in advance',
        },
        modelAnswer: {
          steelman: 'Boundary, property, and refugee files establish scale, sequence, and state action testimony alone cannot quantify. Files establish scale and sequence that testimony alone cannot quantify, so the archives need each other.',
          answer: 'Testimony reveals abduction, recovery operations overriding women’s choices, neighborhood betrayal and protection, and refugee rebuilding — experience files flatten. Corroborate dates and places with records; treat silence about sexual violence as stigma evidence, not absence. Property, boundary, and newspaper records corroborate testimony on dates and places while testimony preserves experience files flatten.',
          limits: 'Survivors who could speak are selected; national narratives shape recall across generations. The concrete limit is selected survivors who could speak and national narratives shaping testimony, so claims depending on it stay provisional and ranged.',
          tone: 'Testimony is evidence and memorial at once; use it as both, carefully. Urgent recording of remaining survivors preserves what files never held. Silence about sexual violence is read as stigma evidence, never as absence of violence.',
        },
      },
      {
        id: 'g15-p2',
        title: 'Conflicting interpretations: divergent constitutions — founding choice or contingency?',
        promptKind: 'conflicting-interpretations',
        scenario:
          'India became a secular federal democracy; Pakistan moved to military rule and Islamic definition. Evaluate founding-choice versus contingency explanations using leadership, party organization, war, and institutional inheritance.',
        clarifying: ['What did each founding movement actually propose?', 'Which contingencies — deaths, wars — redirected paths?'],
        outline: ['State both explanations fairly', 'Examine founding programs', 'Examine leadership and organization differences', 'Assess war and institutional inheritance', 'Reach a weighted judgment'],
        claimIds: ['C03', 'C04'],
        refs: [R('new-cambridge-history-of-india', 'chapters on divergent states in Partition and new states, 1947–1971')],
        rubricSourceIds: ['metcalf-concise-history-of-modern-india', 'new-cambridge-history-of-india'],
        criteria: {
          steelman: 'Presents founding-choice explanation at full strength — full credit states founding ideology as destiny for India and Pakistan in terms its proponents would recognise, with its best evidence named',
          concession: 'Concedes Congress and League programs genuinely differed, specifically the untestable counterfactual of long Jinnah leadership, and lets that concession narrow the conclusion rather than decorating it',
          answer: 'Tests choice against contingency evidence, carried by Jinnah’s death, League organisation, Kashmir war, and Congress machinery rather than by general claims about the period',
          sources: 'Uses constitutional debates and political records, tying each load-bearing claim to Jinnah’s death, League organisation, Kashmir war, and Congress machinery and stating who produced each source and why',
          limits: 'Notes counterfactual uncertainty — the untestable counterfactual of long Jinnah leadership — rather than offering generic caution about incomplete evidence',
          noOverclaim: 'Avoids religious-determinist explanations; figures stay as ranges with period and category stated, and inference is marked where the untestable counterfactual of long Jinnah leadership is concerned',
          tone: 'Compares states symmetrically, treating Nehru, Ambedkar, Jinnah, and the two new states’ officials as historical actors with reasons, without caricature, euphemism, or present-day slogans',
          nextStep: 'Names later turning points testing the judgment — comparing party organisation and civil-service inheritance at independence — with the result that would change the answer stated in advance',
        },
        modelAnswer: {
          steelman: 'Congress-Nehru-Ambedkar secular federalism and League’s Islamic state idea were real programs, not post-hoc labels. Secular federalism and an Islamic state were real programmes with real supporters, not labels invented afterwards.',
          answer: 'But Jinnah’s death, League organizational weakness, Kashmir war empowering Pakistan’s army, and India’s Congress machine and civil service inheritance redirected both paths. Founding choices set directions; contingency decided how far and how fast. Jinnah’s death, League organization, Kashmir war, and Congress machinery show contingency redirecting founding choices.',
          limits: 'Counterfactual Pakistan under long Jinnah leadership cannot be tested. The concrete limit is the untestable counterfactual of long Jinnah leadership, so claims depending on it stay provisional and ranged.',
          tone: 'Neither destiny nor accident alone. Later coups and Emergency-era India test how deep founding choices ran. Neither destiny nor accident: choices set directions that contingency then redirected.',
        },
      },
    ],
    map: {
      title: 'Partition and new states',
      dateLabel: '1947–1971 (schematic)',
      caveat:
        'Boundaries shown are post-partition states; migration flows and violence varied intensely by district and month.',
      places: [
        { name: 'Punjab', note: 'Partitioned; immediate mass migration and violence', certainty: 'attested' },
        { name: 'Bengal', note: 'Partitioned; prolonged migration', certainty: 'attested' },
        { name: 'Delhi', note: 'Indian capital; refugee influx', certainty: 'attested' },
        { name: 'Karachi', note: 'Pakistan’s first capital; refugee influx', certainty: 'attested' },
        { name: 'Kashmir', note: 'Divided by 1947–48 war ceasefire line', certainty: 'contested' },
        { name: 'Dhaka', note: 'East Pakistan capital; Bangladesh from 1971', certainty: 'attested' },
      ],
      routes: [
        { from: 'West Punjab', to: 'East Punjab / Delhi', note: 'Hindu and Sikh refugee migration 1947' },
        { from: 'East Punjab', to: 'West Punjab', note: 'Muslim refugee migration 1947' },
      ],
      refs: [R('metcalf-concise-history-of-modern-india', 'chapters on partition geography in Partition and new states, 1947–1971')],
    },
    timeline: [
      { dateLabel: 'Aug 1947', label: 'Partition and independence', note: 'India and Pakistan created; Radcliffe awards follow' },
      { dateLabel: '1947–48', label: 'Kashmir war', note: 'Ceasefire line divides the territory' },
      { dateLabel: '1950', label: 'Indian constitution', note: 'Secular federal democracy begins' },
      { dateLabel: '1952', label: 'Bengali language movement', note: 'East Pakistan autonomy politics deepens' },
      { dateLabel: 'Dec 1971', label: 'Bangladesh independent', note: 'After civil war and Indian intervention' },
    ],
    reading: [
      ['metcalf-concise-history-of-modern-india', 'Partition, constitutions, Kashmir, Bangladesh'],
      ['new-cambridge-history-of-india', 'Refugees, oral history, divergent states'],
      ['world-history-commons', 'Annotated partition sources (per-item licences)'],
      ['openstax-world-history-volume-2', 'Open textbook orientation (cite and link only)'],
    ],
  }),
  makeUnit({
    id: 'g16',
    sectionId: 'south-asia',
    title: 'Development, democracy and political conflict',
    question:
      'How did Indian, Pakistani, Sri Lankan, Bangladeshi, and Himalayan trajectories diverge through 2000 in development, democracy, and political conflict?',
    summary:
      'Planning and liberalization, Green Revolution, Emergency and democratic resilience, Pakistan’s military cycles, Sri Lankan civil war, Bangladesh development paradox, Nepal and Bhutan transitions, nuclear tests 1998.',
    entry: {
      invitation:
        'By 2000 South Asia held a billion people, nuclear weapons, software exports, and enduring democracies alongside military coups and civil war. The postcolonial paths diverged sharply.',
      whyItMatters:
        'Comparing these trajectories tests theories of development and democracy: similar inheritances produced different institutions, growth paths, and conflicts, with consequences still unfolding.',
      shortAnswer:
        'India pursued Nehruvian planning, land reform, and heavy industry, then Green Revolution agriculture. Democracy survived the Emergency of 1975 to 1977, when Indira Gandhi suspended civil liberties. It deepened through lower-caste and regional party mobilization. Economic liberalization from 1991 accelerated growth and services exports amid persistent poverty and inequality. Pakistan cycled between military rule (Ayub, Zia, Musharraf) and fragile democracy, Islamization under Zia, and conflict with India including Kargil in 1999 after both tested nuclear weapons in 1998. Sri Lanka’s majoritarian politics marginalized Tamils, producing civil war from 1983 to 2009 beyond this unit’s frame, while maintaining electoral democracy and strong social indicators. Bangladesh combined political instability and military rule with remarkable progress in fertility decline, girls’ education, microfinance, and garment exports. Nepal moved from monarchy toward democracy through the 1990 movement. Bhutan remained a monarchy, with reform and a written constitution still to come after 2000. Himalayan states negotiated dependence on India and China.',
      canSay: [
        'India combined planning, Green Revolution, democratic resilience after Emergency, and 1991 liberalization.',
        'Pakistan cycled military and democratic rule; Sri Lanka combined democracy, social indicators, and civil war.',
        'Bangladesh achieved fertility, education, and garment-export gains amid political instability.',
      ],
      shouldNotClaim: [
        'That liberalization simply succeeded or failed — growth, poverty, and inequality moved differently by region and class.',
        'That democracy’s presence prevented majoritarian violence in any of these states.',
      ],
      sixtySeconds:
        'Postcolonial South Asia diverged. India planned, greened its agriculture, survived the Emergency, and liberalized. Pakistan cycled through military rule. Sri Lanka fought civil war amid strong social indicators, while Bangladesh cut fertility and exported garments amid instability. Nuclear tests in 1998 capped a century of contested development. Caste politics, insurgency, and nuclear weapons tested those democracies without ending them.',
      whereThisLands:
        'This closes the South Asia section; comparative units revisit these trajectories against other regions.',
    },
    hours: 5,
    accelerated: false,
    period: { primary: 'P7', dateRange: '1947–2000' },
    prerequisites: ['g15'],
    claims: [
      { id: 'C01', claim: 'India pursued planning, land reform, Green Revolution, then 1991 liberalization.' },
      { id: 'C02', claim: 'Indian democracy survived Emergency and deepened via caste and regional mobilization.' },
      { id: 'C03', claim: 'Pakistan cycled military and fragile democratic rule with Islamization.' },
      { id: 'C04', claim: 'Sri Lanka combined electoral democracy, social indicators, and civil war.' },
      { id: 'C05', claim: 'Bangladesh progressed on fertility, girls’ education, microfinance, garments.' },
      { id: 'C06', claim: 'Nepal moved from absolute monarchy toward parliamentary democracy after 1990; Bhutan remained a monarchy through 2000.' },
      { id: 'C07', claim: 'India and Pakistan nuclear tests 1998 and Kargil war raised regional stakes.' },
      { id: 'C08', claim: 'Growth, poverty, inequality moved differently by region and class.' },
      { id: 'C09', claim: 'Majoritarian violence persisted within democratic states.' },
    ],
    sections: {
      narrative: [
        B('Nehru’s India built steel plants, dams, IITs, and planning commissions, pursued land reform with uneven state implementation, and kept nonalignment abroad. Food crises in the 1960s drove Green Revolution high-yield wheat and rice in Punjab, Haryana, and western UP, raising output and regional inequality. Indira Gandhi nationalized banks, abolished privy purses, won the 1971 war, then imposed Emergency (1975–77) suspending liberties; voters removed her, and democracy resumed — a resilience test passed electorally.', ['C01', 'C02'], [R('metcalf-concise-history-of-modern-india', 'chapters on Nehru to Emergency')], 'Planning, Green Revolution, Emergency'),
        B('Pakistan under Ayub Khan pursued growth with military rule, lost East Pakistan in 1971, saw Zulfikar Ali Bhutto’s populism and nationalization, then Zia-ul-Haq’s Islamization, Afghan jihad support, and military dominance. Benazir Bhutto and Nawaz Sharif alternated fragile democratic governments in the 1990s until Musharraf’s 1999 coup. Nuclear tests by India and Pakistan in May 1998 and Kargil war in 1999 internationalized their rivalry.', ['C03', 'C07'], [R('metcalf-concise-history-of-modern-india', 'chapters on Pakistan trajectory in development and democracy after 1947')], 'Pakistan’s cycles'),
        B('Sri Lanka, independent in 1948, maintained electoral democracy and achieved strong literacy and health indicators, while Sinhala-majority policies — Sinhala Only Act 1956, standardization in university admissions — marginalized Tamils. Insurgency and civil war from 1983, Indian intervention in 1987, and LTTE suicide campaigns marked the island; war’s end in 2009 lies beyond this unit but its origins are here. Bangladesh after 1971 endured coups, military rule, and democratic restoration in 1991, while NGOs, microfinance, and garments transformed society.', ['C04', 'C05'], [R('metcalf-concise-history-of-modern-india', 'chapters on Sri Lanka and Bangladesh')], 'Island war, delta transformation'),
      ],
      society: [
        B('Development’s social record is mixed: life expectancy, literacy, and food production rose; poverty declined unevenly; caste discrimination, gender inequality, and regional gaps persisted. Mandal Commission reservations for Other Backward Classes (implemented 1990) and Dalit party mobilization deepened democracy’s social base while provoking upper-caste backlash. Liberalization after 1991 expanded services, software, and consumer markets alongside informal labor precarity.', ['C01', 'C02', 'C08'], [R('world-bank-world-development-indicators', 'indicator series on development indicators in development and democracy after 1947')], 'Growth with inequality'),
        B('Bangladesh’s paradox — poor governance indicators with strong social progress — rested on NGO delivery (BRAC, Grameen microfinance), female garment employment, family planning, and girls’ schooling. Fertility fell from over six to near replacement within decades. Women’s labor migration and garment work reshaped households while factory conditions and political violence remained severe.', ['C05'], [R('world-bank-world-development-indicators', 'indicator series on Bangladesh indicators in development and democracy after 1947')], 'Bangladesh paradox'),
        B('Himalayan states negotiated smallness: Nepal’s monarchy conceded multiparty democracy in 1990, then faced Maoist insurgency from 1996; Bhutan under Druk Gyalpo pursued Gross National Happiness rhetoric, expelled ethnic Nepali Lhotshampas in the early 1990s, and prepared gradual democratization. Both balanced India and China while landlocked dependence structured choices.', ['C06', 'C09'], [R('metcalf-concise-history-of-modern-india', 'chapters on Himalayan states in development and democracy after 1947')], 'Himalayan trajectories'),
      ],
      evidence: [
        B('Development data — World Bank indicators, national statistics, census — track growth, poverty, fertility, and education with definitional and political caveats: poverty lines, informal work, and undercounted women’s labor distort comparisons. Triangulating indicators with household surveys and qualitative studies disciplines development claims. National income can rise while child nutrition stagnates, which is why indicators must be read in families, not singly.', ['C08', 'C05'], [R('world-bank-world-development-indicators', 'indicator series on indicators and caveats')], 'Measuring development'),
        B('Electoral records, court judgments, commission reports, and press archives document democratic practice and its violations: Emergency censorship, booth capturing, military coups, civil war atrocities. Truth commissions and human rights reports for Sri Lanka and Bangladesh remain contested, with archives guarded by states. Election commissions publish results promptly; security-force records of the same years often stay closed for decades.', ['C02', 'C04'], [R('metcalf-concise-history-of-modern-india', 'chapters on democratic record in development and democracy after 1947')], 'Democracy documented'),
        B('Nuclear programs are evidenced by tests, satellite imagery, procurement records, and doctrinal statements, while capabilities and command arrangements remain secret. Kargil’s official histories from both sides conflict on infiltration and objectives. Strategic claims require the same source criticism as any state archive. Test yields announced in 1998 were disputed by seismologists abroad, a reminder that states grade their own homework.', ['C07'], [R('new-cambridge-history-of-india', 'chapters on nuclear South Asia')], 'Secret programs, public tests'),
      ],
      interpretations: [
        B('Indian liberalization is read as growth breakthrough, as inequality-deepening abandonment, and as sectorally uneven transformation. Evidence supports acceleration and services dynamism alongside manufacturing weakness, agrarian distress, and regional divergence. Pre-1991 growth and reform roots complicate single-year turning-point stories. Sector and region decide the judgment: services and some manufacturing accelerated after 1991, while agriculture, informal labor, and poorer states shared gains unevenly.', ['C01', 'C08'], { synthesis: 'Weighs developmental-state success stories against emergency, caste, and insurgency records in Metcalf and World Bank indicators; the combined post-1947 verdict is original here.' }, 'Liberalization judged'),
        B('Democratic resilience in India versus Pakistan’s coups is explained by party organization, civil-military institutions, federalism, and founding choices. India’s Congress machine, federal accommodation, and army subordination contrasted with Pakistan’s military-bureaucratic inheritance and security state. Structure and contingency again combine. Kashmir war empowered Pakistan’s army as guardian of the state, while India’s federal politics absorbed language, caste, and regional shocks including the Emergency.', ['C02', 'C03'], [R('metcalf-concise-history-of-modern-india', 'chapters on democracy compared in development and democracy after 1947')], 'Why democracy endured where it did'),
        B('Sri Lanka’s civil war is explained by majoritarian state-building, Tamil political exclusion, LTTE maximalism, and regional intervention. Social indicators success alongside political failure warns against equating development with inclusion. Bangladesh similarly separates social progress from governance quality. Sinhala-only language policy, university admissions changes, and Tamil political exclusion preceded insurgency, so social-indicator success cannot be read as political inclusion.', ['C04', 'C05', 'C09'], { synthesis: 'Weighs growth-first development against caste, gender, and regional exclusion in Metcalf and World Bank indicators; the combined verdict is this unit’s.' }, 'Development without inclusion'),
      ],
      limits: [
        B('The unit ends in 2000 by design; Sri Lankan war’s end, Nepal’s republic, and later liberalization consequences lie beyond. Maldives and smaller Himalayan histories are touched lightly — a named coverage gap of this section for Nepal, Bhutan, and Maldives. Nepal, Bhutan, and the Maldives each need their own sources; India-centred works cannot carry their histories by analogy.', ['C06'], [R('metcalf-concise-history-of-modern-india', 'chapters on chronology in development and democracy after 1947')], 'Chronology and coverage'),
        B('Poverty, inequality, and atrocity figures carry definitional and political uncertainty; nuclear capabilities are secret. Strong claims concern institutional trajectories; weak claims concern exact welfare and strategic balances. Poverty lines, informal work, and contested atrocity counts mean welfare comparisons need definitions stated, and nuclear capabilities remain deliberately secret.', ['C08', 'C07'], [R('world-bank-world-development-indicators', 'chapters on evidence limits for development and democracy after 1947')], 'Honest limits'),
      ],
    },
    cards: [
      { id: 'g16-card-1', front: 'What did Nehruvian planning build, and what were its limits?', back: 'Steel, dams, IITs, planning, land reform attempts; uneven implementation, food crises, and regional inequality persisted.', claimIds: ['C01'], refs: [R('metcalf-concise-history-of-modern-india', 'chapters on planning in development and democracy after 1947')] },
      { id: 'g16-card-2', front: 'What was the Emergency (1975–77), and how did it end?', back: 'Indira Gandhi suspended civil liberties and jailed opponents; voters removed her in 1977 and democracy resumed.', claimIds: ['C02'], refs: [R('metcalf-concise-history-of-modern-india', 'chapters on Emergency in development and democracy after 1947')] },
      { id: 'g16-card-3', front: 'Name Pakistan’s military rulers in this period.', back: 'Ayub Khan (1958), Zia-ul-Haq (1977, Islamization), Musharraf (1999), alternating with fragile democracy.', claimIds: ['C03'], refs: [R('metcalf-concise-history-of-modern-india', 'chapters on military rule in development and democracy after 1947')] },
      { id: 'g16-card-4', front: 'How did Sri Lanka combine social success with civil war?', back: 'Strong literacy and health and elections alongside Sinhala-majority policies marginalizing Tamils, producing war from 1983.', claimIds: ['C04', 'C09'], refs: [R('metcalf-concise-history-of-modern-india', 'chapters on Sri Lanka in development and democracy after 1947')] },
      { id: 'g16-card-5', front: 'What is the Bangladesh development paradox?', back: 'Weak governance with strong progress: fertility decline, girls’ education, microfinance, garment exports via NGOs and women’s labor.', claimIds: ['C05'], refs: [R('world-bank-world-development-indicators', 'indicator series on Bangladesh in development and democracy after 1947')] },
      { id: 'g16-card-6', front: 'What happened in 1998–99 between India and Pakistan?', back: 'Both tested nuclear weapons in May 1998; Kargil war followed in 1999, internationalizing rivalry.', claimIds: ['C07'], refs: [R('new-cambridge-history-of-india', 'chapters on nuclear tests in development and democracy after 1947')] },
      { id: 'g16-card-7', front: 'What did Mandal reservations do politically?', back: 'Implemented 1990 for Other Backward Classes; deepened lower-caste mobilization and provoked upper-caste backlash.', claimIds: ['C02'], refs: [R('metcalf-concise-history-of-modern-india', 'chapters on Mandal in development and democracy after 1947')] },
      { id: 'g16-card-8', front: 'How did Nepal and Bhutan change by 2000?', back: 'Nepal: monarchy conceded multiparty democracy 1990, Maoist insurgency from 1996. Bhutan: monarchy through 2000, Lhotshampa expulsion.', claimIds: ['C06'], refs: [R('metcalf-concise-history-of-modern-india', 'chapters on Himalayas in development and democracy after 1947')] },
    ],
    quiz: [
      { id: 'g16-q1', question: 'The Green Revolution primarily raised…', options: ['garment exports from Bangladesh to European and American markets', 'tea production on Sri Lankan estates', 'wheat and rice yields in irrigated northwest India through high-yield varieties', 'software exports from Bangalore technology parks'], correct: 2, explanation: 'High-yield varieties transformed Punjab and Haryana agriculture.', claimIds: ['C01'], refs: [R('metcalf-concise-history-of-modern-india', 'chapters on Green Revolution in development and democracy after 1947')] },
      { id: 'g16-q2', question: 'India’s Emergency ended when…', options: ['the army seized power and restored civil liberties', 'Pakistan invaded, forcing Indira Gandhi to lift the Emergency', 'the constitution was abolished and India became a presidential republic', 'voters removed Indira Gandhi in 1977'], correct: 3, explanation: 'Electoral removal demonstrated democratic resilience.', claimIds: ['C02'], refs: [R('metcalf-concise-history-of-modern-india', 'chapters on Emergency in development and democracy after 1947')] },
      { id: 'g16-q3', question: 'Zia-ul-Haq’s Pakistan pursued…', options: ['Islamization and Afghan jihad support under military rule', 'secular federalism with provincial autonomy for Sindh and Baluchistan', 'union with Bangladesh to restore the original Pakistan of 1947', 'abolition of the army and transfer of power to elected assemblies'], correct: 0, explanation: 'Military rule and Islamization defined his era.', claimIds: ['C03'], refs: [R('metcalf-concise-history-of-modern-india', 'chapters on Zia in development and democracy after 1947')] },
      { id: 'g16-q4', question: 'Sri Lanka’s civil war grew from…', options: ['nuclear rivalry with India', 'majoritarian policies marginalizing Tamils and insurgency', 'Portuguese invasion of the island’s coastal kingdoms', 'famine alone, which drove Tamil youth into armed insurgency'], correct: 1, explanation: 'Sinhala Only and admissions policies fueled Tamil grievance.', claimIds: ['C04'], refs: [R('metcalf-concise-history-of-modern-india', 'chapters on Sri Lanka in development and democracy after 1947')] },
      { id: 'g16-q5', question: 'Bangladesh’s social progress rested significantly on…', options: ['oil exports from offshore fields discovered', 'military conscription that employed women', 'NGOs, microfinance, girls’ education, garment employment', 'tea monopolies inherited from British plantation companies in Sylhet'], correct: 2, explanation: 'BRAC and Grameen and women’s labor drove indicators.', claimIds: ['C05'], refs: [R('world-bank-world-development-indicators', 'indicator series on Bangladesh in development and democracy after 1947')] },
      { id: 'g16-q6', question: 'In May 1998…', options: ['the Sri Lankan civil war ended', 'Bangladesh was founded after war between India and Pakistan', 'Nepal became a republic after abolishing its monarchy', 'India and Pakistan tested nuclear weapons'], correct: 3, explanation: 'Tests preceded Kargil war in 1999.', claimIds: ['C07'], refs: [R('new-cambridge-history-of-india', 'chapters on 1998 in development and democracy after 1947')] },
    ],
    prompts: [
      {
        id: 'g16-p1',
        title: 'Cross-region comparison: development paths — India, Bangladesh, Sri Lanka',
        promptKind: 'cross-region',
        scenario:
          'Compare development trajectories of India, Bangladesh, and Sri Lanka to 2000: growth strategy, social indicators, democracy, and conflict. What explains social progress without political inclusion in some cases, and growth with inequality in others?',
        clarifying: ['Which indicators compare fairly across the three?', 'How do war and majoritarian politics enter development accounts?'],
        outline: ['Sketch each trajectory', 'Compare growth strategies', 'Compare social indicators', 'Assess democracy and conflict interaction', 'Draw comparative conclusions'],
        claimIds: ['C01', 'C04', 'C05', 'C08'],
        refs: [R('world-bank-world-development-indicators', 'indicator series on comparative indicators in development and democracy after 1947')],
        rubricSourceIds: ['metcalf-concise-history-of-modern-india', 'world-bank-world-development-indicators'],
        criteria: {
          steelman: 'States the strongest single-model development reading — full credit states liberalization as the master key to South Asian development in terms its proponents would recognise, with its best evidence named',
          concession: 'Concedes indicator data limits and definitional issues, specifically poverty lines and informal work that differ across the three countries, and lets that concession narrow the conclusion rather than decorating it',
          answer: 'Compares growth, social indicators, democracy, conflict, carried by social indicators, conflict, democracy, garments, NGOs, and growth timing rather than by general claims about the period',
          sources: 'Uses indicators with caveats plus political history, tying each load-bearing claim to social indicators, conflict, democracy, garments, NGOs, and growth timing and stating who produced each source and why',
          limits: 'Notes war and atrocity data uncertainty — poverty lines and informal work that differ across the three countries — rather than offering generic caution about incomplete evidence',
          noOverclaim: 'Avoids ranking countries on one composite score; figures stay as ranges with period and category stated, and inference is marked where poverty lines and informal work that differ across the three countries is concerned',
          tone: 'Compares symmetrically without civilizational judgment, treating workers, women garment labourers, NGOs, and governments as historical actors with reasons, without caricature, euphemism, or present-day slogans',
          nextStep: 'Names post-2000 developments testing conclusions — comparing India, Bangladesh, and Sri Lanka indicator by indicator without a composite score — with the result that would change the answer stated in advance',
        },
        modelAnswer: {
          steelman: 'Liberalization-led growth might seem the master key: India accelerated after 1991, Bangladesh garments globalized, Sri Lanka opened early. Post-1991 acceleration in India and garment globalisation in Bangladesh are real, so markets cannot be written out.',
          answer: 'Yet Sri Lanka’s social indicators preceded liberalization and coexisted with civil war; Bangladesh social progress rested on NGOs and women’s labor amid instability; India grew with deep regional and caste inequality. Institutions and inclusion mediate markets in each case. Social indicators, conflict, and democracy must be compared separately; no composite score can rank India, Bangladesh, and Sri Lanka honestly.',
          limits: 'Poverty lines and informal work distort indicator comparisons; war deaths are contested. The concrete limit is poverty lines and informal work that differ across the three countries, so claims depending on it stay provisional and ranged.',
          tone: 'No single model wins — mechanisms differ. Post-2000 war end, growth, and democratic backsliding would test these conclusions. No single ranking is imposed on three different development paths.',
        },
      },
      {
        id: 'g16-p2',
        title: 'Conflicting interpretations: why did democracy endure in India but not Pakistan?',
        promptKind: 'conflicting-interpretations',
        scenario:
          'Evaluate explanations — founding choices, party organization, federalism, civil-military institutions, security environment — for divergent democratic trajectories in India and Pakistan to 2000.',
        clarifying: ['What institutional inheritances differed in 1947?', 'How did Kashmir and war affect civil-military balance?'],
        outline: ['State explanations fairly', 'Examine founding institutions', 'Examine party and federal structures', 'Assess security and military factors', 'Reach a weighted judgment'],
        claimIds: ['C02', 'C03'],
        refs: [R('metcalf-concise-history-of-modern-india', 'chapters on democracy compared in development and democracy after 1947')],
        rubricSourceIds: ['metcalf-concise-history-of-modern-india', 'new-cambridge-history-of-india'],
        criteria: {
          steelman: 'Presents founding-choice explanation at full strength — full credit states founding ideology as the explanation of India–Pakistan divergence in terms its proponents would recognise, with its best evidence named',
          concession: 'Concedes India’s Emergency and majoritarian violence, specifically leadership contingency that cannot be rerun or measured, and lets that concession narrow the conclusion rather than decorating it',
          answer: 'Tests explanations against institutional histories, carried by party organisation, federal accommodation, army subordination, and the Kashmir war rather than by general claims about the period',
          sources: 'Uses electoral, constitutional, and military records, tying each load-bearing claim to party organisation, federal accommodation, army subordination, and the Kashmir war and stating who produced each source and why',
          limits: 'Notes contingency of leadership deaths and coups — leadership contingency that cannot be rerun or measured — rather than offering generic caution about incomplete evidence',
          noOverclaim: 'Avoids religious-determinist explanations; figures stay as ranges with period and category stated, and inference is marked where leadership contingency that cannot be rerun or measured is concerned',
          tone: 'Compares symmetrically, treating Congress and League organisations, armies, and federal politicians as historical actors with reasons, without caricature, euphemism, or present-day slogans',
          nextStep: 'Names later episodes testing the judgment — comparing party, federal, and military institutions across the two states — with the result that would change the answer stated in advance',
        },
        modelAnswer: {
          steelman: 'Congress secular federalism versus League Islamic state idea set divergent expectations from founding. Divergent founding expectations shaped what citizens and soldiers thought their states were for.',
          answer: 'Organization mattered more: Congress machine, federal accommodation of language and caste, and army subordination in India; military-bureaucratic inheritance, weak parties, and security-state legitimation in Pakistan. Kashmir war empowered Pakistan’s army while India’s larger federal politics absorbed shocks including Emergency. Party organization, federal accommodation, and army subordination explain divergence better than founding ideology alone.',
          limits: 'Leadership contingency — Jinnah’s death, Nehru’s longevity — resists structural reduction. The concrete limit is leadership contingency that cannot be rerun or measured, so claims depending on it stay provisional and ranged.',
          tone: 'Institutions and choices together, not civilizational essence. Later Indian backsliding debates and Pakistan transitions test durability claims. Institutions are given causal weight without treating ideology as decoration.',
        },
      },
    ],
    map: {
      title: 'South Asian states and trajectories to 2000',
      dateLabel: '1947–2000 (schematic)',
      caveat:
        'State boundaries as of 2000; Kashmir shown as divided and contested, development patterns varied within every state.',
      places: [
        { name: 'Delhi', note: 'Indian capital; planning to liberalization', certainty: 'attested' },
        { name: 'Islamabad', note: 'Pakistan capital; military-democratic cycles', certainty: 'attested' },
        { name: 'Dhaka', note: 'Bangladesh capital; garments and NGOs', certainty: 'attested' },
        { name: 'Colombo', note: 'Sri Lanka; democracy and civil war', certainty: 'attested' },
        { name: 'Kathmandu', note: 'Nepal; monarchy to democracy movement', certainty: 'attested' },
        { name: 'Thimphu', note: 'Bhutan capital; monarchy through 2000', certainty: 'attested' },
        { name: 'Kashmir', note: 'Divided between India and Pakistan; sovereignty contested', certainty: 'contested' },
      ],
      routes: [{ from: 'Punjab', to: 'Delhi', note: 'Green Revolution grain flows' }],
      refs: [R('world-bank-world-development-indicators', 'indicator series on regional geography in development and democracy after 1947')],
    },
    timeline: [
      { dateLabel: '1947–50', label: 'Independence and constitutions', note: 'India, Pakistan, Sri Lanka emerge' },
      { dateLabel: '1960s', label: 'Green Revolution', note: 'Yields rise in irrigated northwest India' },
      { dateLabel: '1975–77', label: 'Indian Emergency', note: 'Liberties suspended; electoral removal follows' },
      { dateLabel: '1983', label: 'Sri Lankan civil war begins', note: 'Majoritarian politics and insurgency' },
      { dateLabel: '1991', label: 'Indian liberalization', note: 'Growth accelerates; Bangladesh democracy restored' },
      { dateLabel: '1998–99', label: 'Nuclear tests and Kargil', note: 'Regional stakes transformed' },
    ],
    reading: [
      ['metcalf-concise-history-of-modern-india', 'Postcolonial trajectories across South Asia'],
      ['world-bank-world-development-indicators', 'Development indicators with caveats (CC BY 4.0)'],
      ['new-cambridge-history-of-india', 'Democracy, war, and nuclear politics'],
      ['allen-global-economic-history', 'Liberalization in global comparison'],
    ],
  }),
]
