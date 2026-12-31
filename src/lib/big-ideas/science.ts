import type {
  ArgumentDiagram,
  BarsDiagram,
  CoverageRow,
  CurveDiagram,
  DiagramSpec,
  StackDiagram,
  TimelineDiagram,
  VisualCard,
  VisualLesson,
  VisualQuizItem,
} from './types'

/**
 * Etch Science track (Dec 25, 2026): "how we know" spine —
 * methods first (measurement, controlled experiments), then
 * settled cores with honest frontiers (evolution, central
 * dogma, plate tectonics, relativity, quantum mechanics,
 * climate attribution). Claims graded settled / majority /
 * contested / frontier in card titles, like History. Numbers
 * only as sourced with units and ranges (NIST/GUM, Schulz
 * 1995, Lenski LTEE, NHGRI, USGS, Ashby GPS budget, Nobel
 * 2022 Bell background, IPCC AR6 graded language); schematic
 * stacks say so. Source spine verified live Dec 25, 2026
 * before card copy; registered in src/lib/study/sources.ts.
 */

const SCIENCE_NOTE =
  'A two-minute map of what is settled and what is frontier, not a substitute for the science.'

type Ref = { sourceId: string; locator: string }
const ref = (sourceId: string, locator: string): Ref => ({ sourceId, locator })

function arg(ariaLabel: string, premises: string[], conclusion: string, note?: string): ArgumentDiagram {
  return { kind: 'argument', ariaLabel, premises: premises.map((label) => ({ label })), conclusion: { label: conclusion }, ...(note ? { note } : {}) }
}
function bars(ariaLabel: string, rows: Array<{ label: string; value: number; tone?: BarsDiagram['bars'][number]['tone'] }>, note?: string): BarsDiagram {
  return { kind: 'bars', ariaLabel, valueFormat: 'index', bars: rows.map((r) => ({ tone: 'accent' as const, ...r })), ...(note ? { note } : {}) }
}
function stack(ariaLabel: string, rows: Array<{ label: string; segments: Array<{ label: string; value: number; tone: StackDiagram['bars'][number]['segments'][number]['tone'] }> }>, note: string): StackDiagram {
  return { kind: 'stack', ariaLabel, valueFormat: 'index', bars: rows, note }
}
function timeline(ariaLabel: string, xMax: number, xLabel: string, rows: TimelineDiagram['rows'], note?: string): TimelineDiagram {
  return { kind: 'timeline', ariaLabel, xMax, xLabel, rows, ...(note ? { note } : {}) }
}
function curve(ariaLabel: string, xMax: number, xLabel: string, series: CurveDiagram['series']): CurveDiagram {
  return { kind: 'curve', ariaLabel, xMax, xLabel, yFormat: 'index', series }
}
function card(id: string, title: string, text: string, visual: DiagramSpec, cite: Ref[] | string): VisualCard {
  return { id, title, text, visual, ...(typeof cite === 'string' ? { synthesis: { justification: cite } } : { sourceRefs: cite }) }
}
function quiz(id: string, question: string, options: string[], correct: number, explanation: string, cite: Ref[] | string): VisualQuizItem {
  return { id, question, options, correct, explanation, ...(typeof cite === 'string' ? { synthesis: { justification: cite } } : { sourceRefs: cite }) }
}
const cov = (claim: string, cardId: string, quizItemIds: string[], notAssessedReason?: string): CoverageRow => ({
  claim, cardId, quizItemIds, ...(notAssessedReason ? { notAssessedReason } : {}),
})


export const MEASUREMENT_LESSON: VisualLesson = {
  id: "measurement-error", title: "Measurement and error: numbers with honest ranges", trackId: 'science', topic: 'Science',
  summary: "Every measurement is a value plus an uncertainty; the range is part of the result, not an admission of failure. " + SCIENCE_NOTE,
  sources: [
    { title: "Measurement Uncertainty (NIST)", url: "https://www.nist.gov/itl/sed/topic-areas/measurement-uncertainty", kind: "official-doc" },
    { title: "Evaluation of measurement data — Guide to the expression of uncertainty in measurement (JCGM 100:2008)", url: "https://www.bipm.org/documents/20126/2071204/JCGM_100_2008_E.pdf", kind: "official-doc" },
  ],
  cards: [
    card("value-plus-range", "A result is value plus range (settled)", "Measurement uncertainty characterizes the dispersion of values that could reasonably be attributed to the thing measured. A bare number hides that dispersion.", bars("Same measured value with three uncertainty widths: narrow, medium, wide intervals around one center.", [{ label: "Narrow ±", value: 1, tone: "teal" }, { label: "Medium ±", value: 2, tone: "accent" }, { label: "Wide ±", value: 4, tone: "amber" }], "Schematic widths; definition: NIST/GUM."), [ref("nist-measurement-uncertainty", "GUM definition of measurement uncertainty")]),
    card("error-vs-uncertainty", "Error is unknown; uncertainty is stated", "Error is the unknown gap from the true value. Uncertainty is our stated, quantified incomplete knowledge — the honest part we can publish.", arg("Error versus uncertainty: the true value is not known exactly, so we state a dispersion instead of pretending the error is zero.", ["True value not known exactly", "Dispersion can be quantified"], "Publish value ± uncertainty"), [ref("nist-measurement-uncertainty", "uncertainty expresses incomplete knowledge")]),
    card("standard-uncertainty", "One standard deviation (settled)", "Standard uncertainty expresses uncertainty as a standard deviation. For a normal distribution, about 68% of probability lies within one standard uncertainty.", bars("Normal coverage: about 68 percent within one standard uncertainty, about 95 percent within two.", [{ label: "Within 1u", value: 68, tone: "teal" }, { label: "Within 2u", value: 95, tone: "accent" }], "Percent, normal distribution."), [ref("nist-measurement-uncertainty", "standard uncertainty; 68% within u for Gaussian")]),
    card("expanded", "Expanded uncertainty: k = 2", "Multiply standard uncertainty by a coverage factor. k = 2 gives an interval encompassing a large fraction — about 95% if roughly normal.", bars("Expanded uncertainty U equals k times u: k of 1, 2, and 3 scale the interval width proportionally.", [{ label: "k = 1", value: 1, tone: "dim" }, { label: "k = 2", value: 2, tone: "accent" }, { label: "k = 3", value: 3, tone: "amber" }], "Interval half-width in units of u."), [ref("jcgm-gum-2008", "§2.3.5 expanded uncertainty; Annex G coverage")]),
    card("budget", "Uncertainties add in quadrature", "Independent uncertainty components combine as a square root of squares: components of 3 and 4 combine to 5, not 7. The largest dominates.", bars("Uncertainty budget: components 3 and 4 combine in quadrature to 5, less than their sum 7.", [{ label: "Component A", value: 3, tone: "teal" }, { label: "Component B", value: 4, tone: "amber" }, { label: "Combined", value: 5, tone: "accent" }, { label: "Naive sum", value: 7, tone: "dim" }], "sqrt(3² + 4²) = 5."), "Quadrature arithmetic on stated components."),
    card("averaging", "Averaging beats down random error", "The standard error of a mean falls as 1/√n. Quadrupling readings only halves random uncertainty; systematic bias does not average away.", curve("Standard error versus number of readings: falls as one over square root of n, from 1 at n=1 to 0.1 at n=100.", 100, "Readings n", [{"label": "1/√n", "tone": "accent", "points": [[1, 1], [4, 0.5], [25, 0.2], [100, 0.1]]}]), "Standard-error formula s/√n applied to the stated readings; derived arithmetic, not a quoted result."),
    card("systematic", "Systematic error survives repetition", "A miscalibrated instrument repeats its bias faithfully. Repetition shrinks scatter around the wrong value; calibration and method changes attack bias itself.", arg("Systematic error: repetition reduces scatter but not a fixed calibration bias, so accuracy needs calibration, not just more readings.", ["Bias repeats every reading", "Averaging shrinks scatter only"], "Calibrate to fix bias"), [ref("jcgm-gum-2008", "§3.2 correcting systematic effects")]),
    card("sig-figs", "Digits are claims (settled)", "Reporting 9.8100 claims knowledge to the ten-thousandth. Significant figures must match the uncertainty; extra digits are false precision, not rigor.", bars("Decimal places claimed: 9.81 claims hundredths, 9.8100 claims ten-thousandths — a hundredfold finer claim.", [{ label: "9.81 claim", value: 2, tone: "teal" }, { label: "9.8100 claim", value: 4, tone: "amber" }], "Decimal places reported."), "Reporting convention tied to uncertainty."),
  ],
  quiz: [
    quiz("q1", "What does measurement uncertainty characterize?", ["Dispersion of reasonably attributable values", "The known error in the instrument reading", "The price of the measuring instrument used", "The number of digits in the reported value"], 0, "GUM: dispersion of values reasonably attributed to the measurand.", [ref("nist-measurement-uncertainty", "GUM definition")]),
    quiz("q2", "Components 3 and 4, independent, combine to…", ["7", "5", "12", "1"], 1, "Quadrature: √(9+16)=5.", "Quadrature arithmetic on the stated components; derived here rather than quoted from a source."),
    quiz("q3", "To halve random uncertainty of a mean, multiply readings by…", ["2", "10", "100", "4"], 3, "Standard error scales as 1/√n; √4=2.", "Arithmetic from the standard-error formula s/√n; no source states this exact quiz form."),
    quiz("q4", "Repeating with a miscalibrated instrument…", ["Removes the calibration bias entirely", "Doubles the accuracy of the result", "Shrinks scatter, keeps the bias", "Proves the measured value is correct"], 2, "Systematic bias repeats; averaging cannot remove it.", [ref("jcgm-gum-2008", "§3.2 systematic effects")]),
    quiz("q5", "k = 2 expanded uncertainty covers about…", ["About 50% of the distribution", "About 95% if roughly normal", "About 68% of the distribution", "About 100% of the distribution"], 1, "About 95% for an approximately normal distribution.", [ref("jcgm-gum-2008", "Annex G coverage factor")]),
  ],
  coverage: [
    cov("A result is value plus range (settled)", "value-plus-range", ["q1"]),
    cov("Error is unknown; uncertainty is stated", "error-vs-uncertainty", [], 'Orientation claim; not directly assessed to keep quiz coverage-derived.'),
    cov("One standard deviation (settled)", "standard-uncertainty", [], 'Orientation claim; not directly assessed to keep quiz coverage-derived.'),
    cov("Expanded uncertainty: k = 2", "expanded", ["q5"]),
    cov("Uncertainties add in quadrature", "budget", ["q2"]),
    cov("Averaging beats down random error", "averaging", ["q3"]),
    cov("Systematic error survives repetition", "systematic", ["q4"]),
    cov("Digits are claims (settled)", "sig-figs", [], 'Orientation claim; not directly assessed to keep quiz coverage-derived.'),
  ],
}

export const EXPERIMENTS_LESSON: VisualLesson = {
  id: "controlled-experiments", title: "Controlled experiments: designing away confounding", trackId: 'science', topic: 'Science',
  summary: "Randomization, concealment, and blinding are not rituals; each blocks a named way comparisons lie. " + SCIENCE_NOTE,
  sources: [
    { title: "Empirical evidence of bias (Schulz et al., JAMA 1995)", url: "https://pubmed.ncbi.nlm.nih.gov/7823387/", kind: "paper" },
    { title: "The Design of Experiments (Fisher, 1935)", url: "https://archive.org/details/in.ernet.dli.2015.502684", kind: "academic-book" },
  ],
  cards: [
    card("counterfactual", "The missing counterfactual (settled)", "We never see the same person both treated and untreated. A control group estimates the untreated outcome for comparable people.", arg("Counterfactual logic: one unit cannot show both outcomes, so a comparable control group estimates the missing one.", ["Same unit, one outcome only", "Controls estimate the other"], "Comparison needs a control"), "Potential-outcomes framing of controlled comparison."),
    card("confounding", "Confounders fake effects", "If treated people differ before treatment — sicker, richer, younger — outcome gaps may reflect those differences, not the treatment itself.", stack("Schematic outcome gap decomposed: part treatment effect, part pre-existing group difference labeled confounding.", [{ label: "Observed gap", segments: [{ label: "Treatment", value: 40, tone: "teal" }, { label: "Confounding", value: 60, tone: "red" }] }], "Schematic split, not data."), "Definition of confounding as used in the lesson; no single source states this exact framing."),
    card("randomization", "Randomization balances the unknown", "Assigning by chance balances known and unknown confounders in expectation. No adjustment list can promise that for unmeasured differences.", arg("Randomization: chance assignment balances measured and unmeasured differences in expectation, which covariate adjustment cannot guarantee.", ["Chance assigns treatment", "Groups differ only by luck"], "Confounding broken in expectation"), [ref("fisher-design-experiments-1935", "Ch. II, randomization")]),
    card("concealment", "Concealment matters: +41% (settled)", "In 250 trials, inadequately concealed allocation exaggerated odds ratios by 41%; unclear concealment by 30%, versus adequately concealed trials.", bars("Treatment-effect exaggeration by allocation concealment: adequate 100 index, unclear 130, inadequate 141.", [{ label: "Adequate", value: 100, tone: "teal" }, { label: "Unclear", value: 130, tone: "amber" }, { label: "Inadequate", value: 141, tone: "red" }], "Index; Schulz et al. 1995, 250 trials."), [ref("schulz-bias-1995", "results: 41% and 30% exaggeration")]),
    card("blinding", "Blinding blocks expectation effects", "Trials that were not double-blind exaggerated odds ratios by 17% in the same study. Knowledge of assignment changes care, reporting, and assessment.", bars("Exaggeration index: double-blind 100 versus not double-blind 117.", [{ label: "Double-blind", value: 100, tone: "teal" }, { label: "Not blinded", value: 117, tone: "amber" }], "Index; Schulz et al. 1995."), [ref("schulz-bias-1995", "results: 17% exaggeration without double-blinding")]),
    card("placebo", "Placebo is a control, not a trick", "A placebo control separates the treatment's specific effect from attention, expectation, and natural recovery that accompany any intervention.", stack("Schematic improvement decomposed into natural recovery, expectation effects, and specific treatment effect.", [{ label: "Improvement", segments: [{ label: "Natural course", value: 35, tone: "dim" }, { label: "Expectation", value: 25, tone: "amber" }, { label: "Specific effect", value: 40, tone: "teal" }] }], "Schematic split, not data."), "Rationale for placebo controls."),
    card("limits", "Randomized ≠ automatically true (majority)", "Small samples, selective reporting, and unrepresentative volunteers still mislead. Randomization fixes confounding, not every other failure mode.", arg("Limits of randomization: it breaks confounding but leaves sampling noise, reporting bias, and generalizability untouched.", ["Confounding broken", "Noise and selection remain"], "Design is necessary, not sufficient"), "Scope of what randomization guarantees."),
    card("observational", "When experiments are impossible", "Smoking and lung cancer could not be randomized ethically. Converging observational designs, dose-response, and mechanism carried that conclusion instead.", arg("Observational inference: when randomization is unethical, converging designs plus dose-response and mechanism substitute.", ["Randomizing harm is unethical", "Designs converge instead"], "Causation without an RCT"), "Triangulation across study designs."),
  ],
  quiz: [
    quiz("q1", "Randomization's unique power is balancing…", ["Age and other measured traits of participants", "Outcomes exactly, group by group, in advance", "Sample sizes across the treatment arms used", "Known and unknown confounders in expectation"], 3, "Chance assignment balances unmeasured differences too, in expectation.", [ref("fisher-design-experiments-1935", "Ch. II, randomization")]),
    quiz("q2", "Inadequate allocation concealment exaggerated effects by…", ["4%", "41%", "17%", "140%"], 1, "Schulz 1995: 41% for inadequate, 30% unclear concealment.", [ref("schulz-bias-1995", "results")]),
    quiz("q3", "Not double-blind trials exaggerated by…", ["41%", "0%", "17%", "90%"], 2, "17% in Schulz et al. 1995.", [ref("schulz-bias-1995", "results")]),
    quiz("q4", "A confounder is a pre-treatment difference that…", ["Cannot affect the outcome being measured", "Is measured and adjusted for in analysis", "Randomization creates between the two groups", "Also affects the outcome being measured"], 3, "It correlates with assignment and outcome, faking or masking effects.", "Definition of confounding as used in the lesson; no single source states this exact framing."),
    quiz("q5", "Randomization does not by itself fix…", ["Selective reporting of the trial results", "Confounding between the treatment groups", "Group imbalance in measured baseline traits", "Assignment bias in who gets the treatment"], 0, "Reporting, noise, and generalizability need separate safeguards.", "Scope of what randomization guarantees, synthesized from the design discussion in this lesson."),
  ],
  coverage: [
    cov("The missing counterfactual (settled)", "counterfactual", [], 'Orientation claim; not directly assessed to keep quiz coverage-derived.'),
    cov("Confounders fake effects", "confounding", ["q4"]),
    cov("Randomization balances the unknown", "randomization", ["q1"]),
    cov("Concealment matters: +41% (settled)", "concealment", ["q2"]),
    cov("Blinding blocks expectation effects", "blinding", ["q3"]),
    cov("Placebo is a control, not a trick", "placebo", [], 'Orientation claim; not directly assessed to keep quiz coverage-derived.'),
    cov("Randomized ≠ automatically true (majority)", "limits", ["q5"]),
    cov("When experiments are impossible", "observational", [], 'Orientation claim; not directly assessed to keep quiz coverage-derived.'),
  ],
}

export const EVOLUTION_LESSON: VisualLesson = {
  id: "evolution", title: "Evolution: descent with modification, observed", trackId: 'science', topic: 'Science',
  summary: "Common descent and natural selection are settled science; the open questions concern tempo, pathways, and relative weights. " + SCIENCE_NOTE,
  sources: [
    { title: "Teaching About Evolution and the Nature of Science (National Academy of Sciences, 1998)", url: "https://www.nationalacademies.org/read/5787/chapter/2", kind: "academic-book" },
    { title: "Revisiting the Design of the Long-Term Evolution Experiment (Lenski, J Mol Evol 2023)", url: "https://doi.org/10.1007/s00239-023-10095-3", kind: "paper" },
  ],
  cards: [
    card("descent", "Descent with modification (settled)", "Living things share common ancestors; over generations, heritable differences accumulate and populations diverge into new species. Darwin's phrase still defines it.", arg("Common descent: shared ancestry plus accumulated heritable change explains relatedness and diversity together.", ["Shared common ancestors", "Heritable change accumulates"], "Relatedness with divergence"), [ref("nas-teaching-evolution-1998", "Ch. 1, descent with modification")]),
    card("selection", "Selection needs three ingredients", "More offspring than survive, heritable variation, and differential success. Given those, advantageous traits spread — no foresight required.", arg("Natural selection: overproduction, heritable variation, and differential survival together spread advantageous traits.", ["Overproduction", "Heritable variation", "Differential survival"], "Traits spread without foresight"), [ref("nas-teaching-evolution-1998", "Ch. 1, natural selection mechanism")]),
    card("evidence-lines", "Independent lines converge (settled)", "Fossils, comparative anatomy, biogeography, embryology, biochemistry, and molecular genetics independently support common descent. Consilience, not one proof.", bars("Evidence lines for common descent listed by the National Academy: six independent disciplines.", [{ label: "Fossils", value: 1, tone: "teal" }, { label: "Anatomy", value: 1, tone: "teal" }, { label: "Biogeography", value: 1, tone: "accent" }, { label: "Embryology", value: 1, tone: "accent" }, { label: "Biochemistry", value: 1, tone: "amber" }, { label: "Molecular", value: 1, tone: "amber" }], "One bar per discipline named."), [ref("nas-teaching-evolution-1998", "Ch. 2, supporting evidence disciplines")]),
    card("ltee", "Evolution in flasks: 75,000 generations", "Since 1988, twelve E. coli populations evolved in identical flasks, reaching 75,000 generations by 2022 — adaptation watched, frozen, and replayed.", timeline("Long-term evolution experiment timeline 1988 to 2022: twelve populations, citrate innovation near generation 31000, 75000 generations by transfer.", 34, "Years after 1988", [{"label": "12 populations", "spans": [{"from": 0, "to": 34, "tone": "accent", "label": "continuous"}], "outcome": "75k gen"}, {"label": "Citrate evolves", "spans": [{"from": 11, "to": 19, "tone": "amber", "label": "c.2003"}], "outcome": "1 of 12"}, {"label": "Frozen archive", "spans": [{"from": 0, "to": 34, "tone": "teal", "label": "every 500 gen"}], "outcome": "replay"}], "Lenski 2023; MSU/UT Austin record."), [ref("lenski-ltee-2023", "abstract: 12 populations, 75,000 generations")]),
    card("citrate", "A new function, once in twelve", "Around generation 31,000, one population evolved citrate use; the other eleven never did. Innovation can depend on contingent prior mutations.", bars("Citrate use evolved in one of twelve long-term populations; eleven did not evolve it.", [{ label: "Citrate yes", value: 1, tone: "teal" }, { label: "Did not", value: 11, tone: "dim" }], "Populations of twelve."), [ref("lenski-ltee-2023", "citrate innovation in one population")]),
    card("resistance", "Resistance is selection, fast", "Antibiotic resistance evolves within years because bacterial generations are short and selection is brutal. The mechanism is the same; the clock differs.", arg("Antibiotic resistance: short generations plus strong selection produce observable evolution within years.", ["Short generations", "Brutal selection"], "Evolution on human timescales"), [ref("nas-teaching-evolution-1998", "Ch. 5, antibiotic resistance observed")]),
    card("theory", "'Theory' means framework (settled)", "In science a theory is a well-tested explanatory framework, like germ theory or plate tectonics — not a guess awaiting promotion to fact.", arg("Scientific theory: a tested explanatory framework unifying evidence, not an untested guess.", ["Unifies many observations", "Survived repeated tests"], "Theory ≠ guess"), [ref("nas-teaching-evolution-1998", "Ch. 5, nature of science")]),
    card("frontier", "What remains open (frontier)", "Relative weights of selection, drift, and contingency; pathways of complex traits; origins of life itself. Frontier questions sit atop a settled core.", stack("Schematic knowledge structure: large settled core of common descent and selection, smaller frontier of open mechanisms.", [{ label: "Knowledge", segments: [{ label: "Settled core", value: 75, tone: "teal" }, { label: "Frontier", value: 25, tone: "amber" }] }], "Schematic proportions, not measured."), "Settled core versus open questions."),
  ],
  quiz: [
    quiz("q1", "Natural selection requires…", ["Foresight about future environments", "New species appearing in a single step", "Heritable variation and differential success", "Deliberate breeding by human selection"], 2, "Overproduction, heritable variation, differential survival.", [ref("nas-teaching-evolution-1998", "Ch. 1")]),
    quiz("q2", "The LTEE ran twelve populations to…", ["750 generations in total", "7,500 generations in total", "750,000 generations in total", "75,000 generations in total"], 3, "75,000 generations by 2022 transfer.", [ref("lenski-ltee-2023", "abstract")]),
    quiz("q3", "Citrate use evolved in how many populations?", ["All twelve", "Six", "None", "One"], 3, "One of twelve, around generation 31,000.", [ref("lenski-ltee-2023", "citrate innovation")]),
    quiz("q4", "Common descent rests on…", ["A single well-preserved fossil find", "Darwin's authority as a naturalist", "Independent converging lines of evidence", "A vote among biologists in the field"], 2, "Fossils, anatomy, biogeography, molecular and more converge.", [ref("nas-teaching-evolution-1998", "Ch. 2")]),
    quiz("q5", "A scientific theory is…", ["A tested explanatory framework", "A guess awaiting any real testing", "A law that has not matured yet", "An opinion held by most scientists"], 0, "Well-tested framework, not a hunch.", [ref("nas-teaching-evolution-1998", "Ch. 5")]),
  ],
  coverage: [
    cov("Descent with modification (settled)", "descent", [], 'Orientation claim; not directly assessed to keep quiz coverage-derived.'),
    cov("Selection needs three ingredients", "selection", ["q1"]),
    cov("Independent lines converge (settled)", "evidence-lines", ["q4"]),
    cov("Evolution in flasks: 75,000 generations", "ltee", ["q2"]),
    cov("A new function, once in twelve", "citrate", ["q3"]),
    cov("Resistance is selection, fast", "resistance", [], 'Orientation claim; not directly assessed to keep quiz coverage-derived.'),
    cov("'Theory' means framework (settled)", "theory", ["q5"]),
    cov("What remains open (frontier)", "frontier", [], 'Orientation claim; not directly assessed to keep quiz coverage-derived.'),
  ],
}

export const CENTRAL_DOGMA_LESSON: VisualLesson = {
  id: "central-dogma", title: "DNA to protein: the central dogma, precisely", trackId: 'science', topic: 'Science',
  summary: "Sequence information flows from nucleic acid to protein and never back out of protein — the slogan is narrower than Crick's claim. " + SCIENCE_NOTE,
  sources: [
    { title: "Central Dogma of Molecular Biology (Crick, Nature 1970)", url: "https://doi.org/10.1038/227561a0", kind: "paper" },
    { title: "Talking Glossary of Genetic Terms (NHGRI)", url: "https://www.genome.gov/genetics-glossary", kind: "official-doc" },
  ],
  cards: [
    card("double-helix", "A copyable archive (settled)", "DNA's paired strands template their own copying: each strand specifies its complement. Structure, published 1953, immediately suggested the copying mechanism.", arg("Double helix: complementary strands each template a new partner, so the molecule carries its own copying instructions.", ["Paired complementary strands", "Each templates its partner"], "Copying built into structure"), [ref("watson-crick-1953", "structure and copying suggestion, 1953")]),
    card("dogma-precise", "Crick's actual claim (settled)", "Sequential information cannot be transferred back from protein to protein or nucleic acid. That prohibition — not the slogan — is the dogma.", arg("Central dogma: sequence information may flow into protein but never back out of protein to nucleic acid or protein.", ["Into protein: allowed", "Out of protein: forbidden"], "One-way out of protein"), [ref("crick-central-dogma-1970", "abstract statement of the dogma")]),
    card("general-transfers", "Three general transfers", "DNA→DNA replication, DNA→RNA transcription, RNA→protein translation occur in all cells. These are Crick's general transfers.", bars("Three general transfers occurring in all cells: replication, transcription, translation.", [{ label: "DNA→DNA", value: 1, tone: "teal" }, { label: "DNA→RNA", value: 1, tone: "accent" }, { label: "RNA→protein", value: 1, tone: "amber" }], "One bar per general transfer."), [ref("crick-central-dogma-1970", "classification of transfers")]),
    card("special-transfers", "Reverse transcription fits", "RNA→DNA in retroviruses startled textbook slogans, not Crick: special transfers from nucleic acid were always allowed. Only protein-sourced flow is banned.", arg("Reverse transcription: RNA to DNA starts from nucleic acid, so it fits Crick's scheme; only protein-sourced transfers are prohibited.", ["RNA→DNA observed", "Source is nucleic acid"], "Dogma intact"), [ref("crick-central-dogma-1970", "special transfers discussion")]),
    card("codons", "Why triplets: 4³ = 64", "Four bases in pairs give 16 words — too few for 20 amino acids. Triplets give 64 codons: 61 specify amino acids, 3 stop.", bars("Code capacity by word length: one base 4, two bases 16, three bases 64 codons.", [{ label: "1 base", value: 4, tone: "dim" }, { label: "2 bases", value: 16, tone: "amber" }, { label: "3 bases", value: 64, tone: "teal" }], "Possible words; 20 amino acids needed."), [ref("nhgri-genetic-glossary", "codon: 64 codons, 61 amino acid, 3 stop")]),
    card("redundancy", "Redundant but unambiguous", "Most amino acids have several codons, so some mutations are silent. Each codon still specifies at most one amino acid.", stack("Sixty-four codons split into sixty-one amino-acid codons and three stop codons.", [{ label: "64 codons", segments: [{ label: "Amino acid", value: 61, tone: "teal" }, { label: "Stop", value: 3, tone: "red" }] }], "NHGRI glossary counts."), [ref("nhgri-genetic-glossary", "codon entry counts")]),
    card("regulation", "Flow is not control (majority)", "The dogma governs sequence transfer, not regulation: proteins constantly control which genes are transcribed without rewriting sequence information backward.", arg("Regulation versus dogma: proteins control gene expression without transferring sequence information out of protein.", ["Proteins regulate transcription", "No sequence flows backward"], "Control ≠ information transfer"), "Scope distinction in Crick's formulation."),
    card("prions", "Prions test the boundary", "Prions propagate protein shape, not sequence: no amino-acid order is copied from protein template. The dogma, precisely read, survives them.", arg("Prions: shape propagates between proteins but sequence is not templated, so Crick's prohibition is untouched.", ["Shape propagates", "Sequence not copied"], "Boundary case, dogma intact"), "Prion propagation versus sequence transfer."),
  ],
  quiz: [
    quiz("q1", "The central dogma forbids sequence flow…", ["Out of protein, to nucleic acid", "DNA to RNA, in transcription", "RNA to DNA, in reverse transcription", "DNA to DNA, in replication"], 0, "Protein to protein/nucleic acid is the prohibited class.", [ref("crick-central-dogma-1970", "abstract")]),
    quiz("q2", "Reverse transcription…", ["Is an allowed special transfer", "Breaks Crick's dogma outright", "Does not occur in living cells", "Copies protein sequence into DNA"], 0, "RNA→DNA starts from nucleic acid; Crick allowed special transfers.", [ref("crick-central-dogma-1970", "special transfers")]),
    quiz("q3", "Triplet codons number…", ["16", "64", "20", "61"], 1, "4³=64; 61 sense plus 3 stop.", [ref("nhgri-genetic-glossary", "codon entry")]),
    quiz("q4", "General transfers occur…", ["Only in viruses", "In all cells", "Never", "Only in vitro"], 1, "Replication, transcription, translation in all cells.", [ref("crick-central-dogma-1970", "classification")]),
    quiz("q5", "Proteins regulating transcription…", ["Violates the dogma as Crick stated it", "Rewrites the DNA sequence it regulates", "Is impossible without sequence transfer", "Is control, not sequence transfer"], 3, "Regulation does not move sequence information out of protein.", "Scope distinction drawn from Crick formulation; original quiz wording."),
  ],
  coverage: [
    cov("A copyable archive (settled)", "double-helix", [], 'Orientation claim; not directly assessed to keep quiz coverage-derived.'),
    cov("Crick's actual claim (settled)", "dogma-precise", ["q1"]),
    cov("Three general transfers", "general-transfers", ["q4"]),
    cov("Reverse transcription fits", "special-transfers", ["q2"]),
    cov("Why triplets: 4³ = 64", "codons", ["q3"]),
    cov("Redundant but unambiguous", "redundancy", [], 'Orientation claim; not directly assessed to keep quiz coverage-derived.'),
    cov("Flow is not control (majority)", "regulation", ["q5"]),
    cov("Prions test the boundary", "prions", [], 'Orientation claim; not directly assessed to keep quiz coverage-derived.'),
  ],
}

export const PLATE_TECTONICS_LESSON: VisualLesson = {
  id: "plate-tectonics", title: "Plate tectonics: consilience moves continents", trackId: 'science', topic: 'Science',
  summary: "Continents drift centimeters per year; magnetic stripes, earthquakes, and GPS independently measure the same motion. " + SCIENCE_NOTE,
  sources: [
    { title: "This Dynamic Earth: The Story of Plate Tectonics (USGS)", url: "https://pubs.usgs.gov/gip/dynamic/understanding.html", kind: "official-doc" },
    { title: "Magnetic anomalies over ocean ridges (Vine & Matthews, Nature 1963)", url: "https://doi.org/10.1038/199947a0", kind: "paper" },
  ],
  cards: [
    card("plates", "Rigid plates, moving (settled)", "Earth's rigid outer shell is a mosaic of plates that spread apart, collide, or slide past each other, averaging a few centimeters per year.", bars("Typical plate motion a few centimeters per year, comparable to fingernail growth.", [{ label: "Slow plates", value: 1, tone: "dim" }, { label: "Typical", value: 3, tone: "accent" }, { label: "Fast plates", value: 15, tone: "amber" }], "cm/yr range, USGS."), [ref("usgs-dynamic-earth", "plate motions average a few cm/yr")]),
    card("mid-atlantic", "Atlantic widening: 2.5 cm/yr", "The Mid-Atlantic Ridge spreads about 2.5 centimeters per year — 25 kilometers per million years of ocean opening between the Americas and Europe-Africa.", bars("Mid-Atlantic spreading 2.5 cm per year equals 25 km per million years.", [{ label: "cm/yr", value: 2.5, tone: "teal" }, { label: "km/Myr", value: 25, tone: "accent" }], "USGS rate and its million-year product."), [ref("usgs-dynamic-earth", "Mid-Atlantic Ridge 2.5 cm/yr, 25 km/Myr")]),
    card("stripes", "Magnetic stripes record reversals", "New ocean crust records Earth's magnetic polarity as it cools. Symmetric stripes either side of ridges date the spreading — Vine and Matthews, 1963.", arg("Magnetic stripes: crust records polarity at formation, symmetric stripes around ridges confirm seafloor spreading.", ["Crust records polarity", "Stripes mirror across ridge"], "Spreading confirmed"), [ref("vine-matthews-1963", "magnetic anomalies over ocean ridges")]),
    card("boundaries", "Boundaries explain the map", "Earthquakes, volcanoes, and mountain ranges concentrate at plate boundaries. The theory predicts where geology happens, not just that continents moved.", arg("Plate boundaries: spreading, colliding, and sliding edges localize earthquakes, volcanoes, and mountains.", ["Three boundary types", "Hazards cluster at edges"], "Geography explained"), [ref("usgs-dynamic-earth", "boundary types and associated phenomena")]),
    card("san-andreas", "San Andreas: 5 cm/yr sideways", "Pacific and North American plates slide past each other about 5 centimeters per year along the San Andreas system — transform motion, measured today.", bars("Relative plate rates: Mid-Atlantic spreading 2.5, San Andreas sliding about 5, East Pacific Rise over 15 cm per year.", [{ label: "Mid-Atlantic", value: 2.5, tone: "teal" }, { label: "San Andreas", value: 5, tone: "accent" }, { label: "E Pacific", value: 15, tone: "amber" }], "cm/yr, USGS."), [ref("usgs-dynamic-earth", "San Andreas about 5 cm/yr; fastest spreading >15")]),
    card("gps", "GPS measures it directly (settled)", "Satellite geodesy now measures plate motion within millimeters per year, matching rates inferred from magnetic stripes over geologic time.", arg("Consilience: GPS measures present motion directly and agrees with geologic rates from magnetic stripes.", ["GPS: mm/yr precision", "Stripes: geologic average"], "Independent methods agree"), [ref("usgs-dynamic-earth", "measuring present plate motion")]),
    card("wegener", "Right idea, wrong mechanism", "Wegener's continental drift (1912) fit coastlines and fossils but proposed impossible forces. Seafloor spreading supplied the mechanism decades later.", timeline("Continental drift timeline: Wegener 1912, magnetic stripes 1963, plate tectonics synthesis late 1960s.", 60, "Years after 1912", [{"label": "Drift proposed", "spans": [{"from": 0, "to": 10, "tone": "amber", "label": "1912"}], "outcome": "no mech."}, {"label": "Stripes found", "spans": [{"from": 44, "to": 56, "tone": "teal", "label": "1963"}], "outcome": "mechanism"}, {"label": "Synthesis", "spans": [{"from": 40, "to": 60, "tone": "accent", "label": "late 1960s"}], "outcome": "accepted"}], "USGS historical account."), [ref("usgs-dynamic-earth", "history of plate tectonics theory")]),
    card("frontier", "Driving forces debated (majority)", "Plate motions are measured precisely; the exact balance of slab pull, ridge push, and mantle flow driving them remains actively modeled.", stack("Schematic certainty structure: plate kinematics settled and measured, driving-force balance still modeled.", [{ label: "Knowledge", segments: [{ label: "Kinematics settled", value: 70, tone: "teal" }, { label: "Forces modeled", value: 30, tone: "amber" }] }], "Schematic proportions, not measured."), "Kinematics versus dynamics certainty."),
  ],
  quiz: [
    quiz("q1", "Mid-Atlantic spreading is about…", ["2.5 cm/yr", "2.5 mm/yr", "2.5 m/yr", "25 cm/yr"], 0, "2.5 cm/yr, or 25 km per million years.", [ref("usgs-dynamic-earth", "Mid-Atlantic rate")]),
    quiz("q2", "Magnetic stripes confirmed…", ["Continents fixed in their positions", "Seafloor spreading at ocean ridges", "A young Earth with recent oceans", "An absence of magnetic field reversals"], 1, "Symmetric polarity stripes record spreading crust.", [ref("vine-matthews-1963", "1963 paper")]),
    quiz("q3", "San Andreas motion is mainly…", ["Spreading apart at a ridge", "Colliding head-on at a boundary", "Sinking down into the mantle", "Sliding past (transform motion)"], 3, "Plates slide horizontally past each other.", [ref("usgs-dynamic-earth", "boundary types")]),
    quiz("q4", "Wegener's drift initially failed because…", ["The coastlines did not fit together", "No plausible mechanism was available", "GPS measurements disproved the drift", "Fossil evidence opposed continental drift"], 1, "Fit was suggestive; forces were impossible.", [ref("usgs-dynamic-earth", "history")]),
    quiz("q5", "GPS plate measurements…", ["Contradict the magnetic stripe record", "Show plates are not actually moving", "Match the geologic spreading rates", "Work on land but not on the seafloor"], 2, "Present-day geodesy agrees with stripe-derived rates.", [ref("usgs-dynamic-earth", "measuring motion")]),
  ],
  coverage: [
    cov("Rigid plates, moving (settled)", "plates", [], 'Orientation claim; not directly assessed to keep quiz coverage-derived.'),
    cov("Atlantic widening: 2.5 cm/yr", "mid-atlantic", ["q1"]),
    cov("Magnetic stripes record reversals", "stripes", ["q2"]),
    cov("Boundaries explain the map", "boundaries", [], 'Orientation claim; not directly assessed to keep quiz coverage-derived.'),
    cov("San Andreas: 5 cm/yr sideways", "san-andreas", ["q3"]),
    cov("GPS measures it directly (settled)", "gps", ["q5"]),
    cov("Right idea, wrong mechanism", "wegener", ["q4"]),
    cov("Driving forces debated (majority)", "frontier", [], 'Orientation claim; not directly assessed to keep quiz coverage-derived.'),
  ],
}

export const RELATIVITY_LESSON: VisualLesson = {
  id: "relativity", title: "Relativity: time is local, predictions are exact", trackId: 'science', topic: 'Science',
  summary: "Simultaneity is frame-dependent and gravity curves spacetime — claims tested from eclipse plates to GPS clocks to gravitational waves. " + SCIENCE_NOTE,
  sources: [
    { title: "Relativity in the Global Positioning System (Ashby, Living Reviews in Relativity 2003)", url: "https://doi.org/10.12942/lrr-2003-1", kind: "paper" },
    { title: "Observation of Gravitational Waves from a Binary Black Hole Merger (LIGO/Virgo, PRL 2016)", url: "https://ligo.org/detections/GW150914/", kind: "paper" },
  ],
  cards: [
    card("light-speed", "One speed for everyone (settled)", "Light in vacuum travels at c for every inertial observer. Einstein built special relativity (1905) on that invariance plus frame equivalence.", arg("Special relativity postulates: physical laws and light speed are the same in every inertial frame, forcing time and length to adjust.", ["Laws frame-invariant", "c invariant"], "Time becomes frame-dependent"), [ref("einstein-relativity-1905", "1905 electrodynamics paper postulates")]),
    card("simultaneity", "Simultaneity is relative", "Events simultaneous in one frame occur at different times in another moving frame. 'Now' across distance is a frame choice, not a fact.", arg("Relativity of simultaneity: synchronizing distant clocks depends on frame, so distant 'now' is not absolute.", ["Distant clocks sync by signals", "Frames disagree on sync"], "No universal now"), [ref("einstein-relativity-1905", "1905, simultaneity analysis")]),
    card("time-dilation", "Moving clocks run slow", "A clock moving relative to you ticks slower by the Lorentz factor. At 0.8c, it ticks at 0.6 of your rate — arithmetic, not metaphor.", bars("Clock rate by speed: stationary 1.0, 0.6c gives 0.8, 0.8c gives 0.6 of stationary rate.", [{ label: "At rest", value: 1, tone: "dim" }, { label: "0.6c", value: 0.8, tone: "accent" }, { label: "0.8c", value: 0.6, tone: "teal" }], "Lorentz factor reciprocal."), "Lorentz factor arithmetic at the stated speed; computed here from the standard formula."),
    card("gravity-curvature", "Gravity as curvature (1915)", "General relativity replaces gravitational force with curved spacetime: mass-energy tells spacetime how to curve; curvature tells matter how to move.", arg("General relativity: mass-energy curves spacetime and objects follow curved paths, replacing force at a distance.", ["Mass-energy curves spacetime", "Matter follows curvature"], "Gravity geometrized"), "Einstein field-equation summary."),
    card("gps", "GPS needs Einstein daily", "Satellite clocks gain about 45 μs/day from weaker gravity, lose about 7 from motion: net +38 μs/day, corrected before launch.", bars("GPS clock budget microseconds per day: gravity gain about 45, motion loss about 7, net gain about 38.", [{ label: "Gravity gain", value: 45, tone: "teal" }, { label: "Motion loss", value: 7, tone: "red" }, { label: "Net gain", value: 38, tone: "accent" }], "μs/day, Ashby 2003."), [ref("ashby-gps-relativity-2003", "GPS relativistic frequency shifts")]),
    card("eclipse-mercury", "Early tests: Mercury and starlight", "General relativity explained Mercury's anomalous perihelion precession — the slow swivel of its orbit's closest point to the Sun, beyond Newton's prediction — and predicted starlight bending, confirmed in 1919.", timeline("Relativity tests timeline: special relativity 1905, general relativity 1915, eclipse confirmation 1919, gravitational waves 2015.", 110, "Years after 1905", [{"label": "Special relativity", "spans": [{"from": 0, "to": 14, "tone": "accent", "label": "1905"}], "outcome": "SR"}, {"label": "General relativity", "spans": [{"from": 8, "to": 22, "tone": "teal", "label": "1915"}], "outcome": "GR"}, {"label": "Eclipse test", "spans": [{"from": 14, "to": 28, "tone": "amber", "label": "1919"}], "outcome": "confirmed"}, {"label": "Grav waves", "spans": [{"from": 94, "to": 110, "tone": "teal", "label": "2015"}], "outcome": "detected"}], "Historical record."), "Dated test milestones assembled from the historical record; the selection is the lesson framing."),
    card("ligo", "Gravitational waves detected (settled)", "On 14 September 2015 LIGO detected ripples from two ~30-solar-mass black holes merging 1.3 billion light-years away — a 1916 prediction, directly observed.", bars("GW150914 black hole masses about 36 and 29 solar masses, merging 1.3 billion light-years away.", [{ label: "Black hole 1", value: 36, tone: "accent" }, { label: "Black hole 2", value: 29, tone: "teal" }], "Solar masses, LIGO 2016."), [ref("ligo-gw150914-2016", "GW150914 masses and distance")]),
    card("frontier", "Where relativity strains (frontier)", "Singularities, dark energy, and reconciliation with quantum mechanics remain open. The theory is exact where tested and incomplete where extremes meet.", stack("Schematic certainty: relativistic predictions settled across tested regimes, quantum-gravity frontier unresolved.", [{ label: "Knowledge", segments: [{ label: "Tested regimes", value: 80, tone: "teal" }, { label: "Frontier", value: 20, tone: "amber" }] }], "Schematic proportions, not measured."), "Tested domain versus open problems."),
  ],
  quiz: [
    quiz("q1", "GPS satellite clocks net gain about…", ["38 μs/day net", "7 μs/day net", "45 μs/day net", "0 μs/day net"], 0, "+45 gravity minus 7 motion ≈ +38 μs/day.", [ref("ashby-gps-relativity-2003", "frequency shifts")]),
    quiz("q2", "At 0.8c a moving clock ticks at…", ["0.8 rate", "1.25 rate", "0.6 rate", "Same rate"], 2, "√(1−0.64)=0.6.", "Lorentz arithmetic at 0.8c; computed here from the standard time-dilation formula."),
    quiz("q3", "Simultaneity of distant events is…", ["Absolute", "Illusory entirely", "Set by gravity", "Frame-dependent"], 3, "Frames disagree on distant 'now'.", [ref("einstein-relativity-1905", "simultaneity")]),
    quiz("q4", "GW150914 was detected in…", ["1919", "2015", "1974", "2022"], 1, "14 September 2015, announced 2016.", [ref("ligo-gw150914-2016", "detection date")]),
    quiz("q5", "General relativity describes gravity as…", ["A pull acting at a distance", "A form of magnetism in matter", "Curved spacetime geometry", "Flow through a luminiferous ether"], 2, "Mass-energy curves spacetime; matter follows curvature.", "Standard summary of general relativity; original quiz wording."),
  ],
  coverage: [
    cov("One speed for everyone (settled)", "light-speed", [], 'Orientation claim; not directly assessed to keep quiz coverage-derived.'),
    cov("Simultaneity is relative", "simultaneity", ["q3"]),
    cov("Moving clocks run slow", "time-dilation", ["q2"]),
    cov("Gravity as curvature (1915)", "gravity-curvature", ["q5"]),
    cov("GPS needs Einstein daily", "gps", ["q1"]),
    cov("Early tests: Mercury and starlight", "eclipse-mercury", [], 'Orientation claim; not directly assessed to keep quiz coverage-derived.'),
    cov("Gravitational waves detected (settled)", "ligo", ["q4"]),
    cov("Where relativity strains (frontier)", "frontier", [], 'Orientation claim; not directly assessed to keep quiz coverage-derived.'),
  ],
}

export const QUANTUM_LESSON: VisualLesson = {
  id: "quantum", title: "Quantum mechanics: exact predictions, contested meaning", trackId: 'science', topic: 'Science',
  summary: "Superposition and entanglement are experimentally settled; what the wavefunction is remains genuinely contested among interpretations. " + SCIENCE_NOTE,
  sources: [
    { title: "The Nobel Prize in Physics 2022: entangled photons and Bell inequalities", url: "https://www.nobelprize.org/prizes/physics/2022/popular-information/", kind: "official-doc" },
    { title: "Copenhagen Interpretation of Quantum Mechanics (Stanford Encyclopedia of Philosophy)", url: "https://plato.stanford.edu/archives/sum2019/entries/qm-copenhagen/", kind: "university encyclopedia" },
  ],
  cards: [
    card("superposition", "Superposition is not ignorance", "A quantum system can be in a superposition of states; interference proves both amplitudes contribute, unlike classical uncertainty about a definite state.", arg("Superposition: interference between amplitudes shows the system is not merely in one unknown definite state.", ["Amplitudes interfere", "Classical ignorance cannot"], "Superposition is physical"), "Interference as superposition evidence."),
    card("born-rule", "Probabilities from amplitudes", "Measurement outcomes occur with probability given by squared amplitude — the Born rule. Individual outcomes are unpredictable; distributions are exact.", bars("Born rule example: amplitudes 0.6 and 0.8 give probabilities 36 and 64 percent.", [{ label: "Outcome A", value: 36, tone: "teal" }, { label: "Outcome B", value: 64, tone: "accent" }], "Percent; squares of amplitudes."), "Born-rule arithmetic on the stated amplitudes; derived by squaring, not quoted from a source."),
    card("entanglement", "Entanglement: joint states", "Entangled particles behave as a single unit even when separated; neither has its own definite state, only the pair does.", arg("Entanglement: the pair has a definite joint state while individual particles lack definite states of their own.", ["Joint state definite", "Individual states indefinite"], "Wholes before parts"), [ref("nobel-physics-2022", "entangled states behave as single unit")]),
    card("bell", "Bell made it testable (1964)", "Bell derived an inequality any local hidden-variable theory must obey. Quantum mechanics predicts violations — philosophy became an experiment.", arg("Bell inequality: local hidden variables bound correlations; quantum predictions exceed the bound, so experiment can decide.", ["Local realism bounds S", "Quantum exceeds bound"], "Testable at last"), [ref("bell-epr-1964", "1964 inequality derivation")]),
    card("violations", "Violations observed (settled)", "Clauser (1972) and Aspect (1982) violated Bell inequalities; Zeilinger's group reached S = 2.508 ± 0.037 over 144 km — local realism fails.", bars("CHSH statistic S: local-realist bound 2.0 versus measured 2.508 plus or minus 0.037.", [{ label: "Local bound", value: 2, tone: "dim" }, { label: "Measured S", value: 2.508, tone: "teal" }], "S value; Nobel scientific background."), [ref("nobel-physics-2022", "S = 2.508±0.037, 144 km link")]),
    card("no-signaling", "Entanglement cannot signal", "Correlations are stronger than local realism allows, yet outcomes stay random locally: no usable faster-than-light message hides in entanglement.", arg("No-signaling: entangled outcomes are locally random, so correlations cannot carry a controllable message.", ["Local outcomes random", "Correlations only in comparison"], "No FTL telephone"), "No-signaling property of quantum mechanics, stated here in the lesson's own framing."),
    card("interpretations", "Interpretations contested", "Copenhagen, many-worlds, Bohmian, and collapse accounts reproduce the same predictions while disagreeing on what exists. Experiment has not chosen among them.", bars("Four major interpretation families share predictions: Copenhagen, many-worlds, Bohmian, collapse — none experimentally selected.", [{ label: "Copenhagen", value: 1, tone: "accent" }, { label: "Many-worlds", value: 1, tone: "teal" }, { label: "Bohmian", value: 1, tone: "amber" }, { label: "Collapse", value: 1, tone: "dim" }], "One bar per family named."), [ref("sep-qm-copenhagen", "alternative interpretations after Copenhagen")]),
    card("frontier", "Quantum gravity frontier", "Reconciling quantum mechanics with general relativity, and why measurement yields one outcome, remain open. Predictions settle; ontology does not.", stack("Schematic certainty: quantum predictions settled to extreme precision, interpretation and quantum gravity contested.", [{ label: "Knowledge", segments: [{ label: "Predictions settled", value: 85, tone: "teal" }, { label: "Meaning contested", value: 15, tone: "amber" }] }], "Schematic proportions, not measured."), "Predictive versus interpretive certainty."),
  ],
  quiz: [
    quiz("q1", "Bell inequalities test…", ["Local hidden variable theories", "Gravity at microscopic scales", "Relativity of distant simultaneity", "Thermodynamics of small systems"], 0, "Local realist theories must obey the bound.", [ref("bell-epr-1964", "1964")]),
    quiz("q2", "Measured S = 2.508 versus bound 2.0 means…", ["Local realism holds within the bound", "Experimental error in the measurement", "Violation; local realism fails here", "Faster-than-light signaling is possible"], 2, "Exceeding 2 violates the CHSH bound.", [ref("nobel-physics-2022", "scientific background")]),
    quiz("q3", "Entanglement allows…", ["Correlations without any signaling", "Faster-than-light messaging between parties", "Cloning of unknown quantum states", "Definite local states for each particle"], 0, "Local outcomes random; no controllable signal.", "No-signaling property of quantum mechanics; original quiz wording."),
    quiz("q4", "Amplitudes 0.6 and 0.8 give probabilities…", ["60/80", "36/64", "50/50", "6/8"], 1, "Born rule squares amplitudes.", "Arithmetic applying the Born rule to stated amplitudes."),
    quiz("q5", "Interpretations of quantum mechanics are…", ["Settled by Bell test experiments", "Disproven, apart from one survivor", "Experimentally indistinguishable so far", "Identical claims in different words"], 2, "Same predictions, different ontology.", [ref("sep-qm-copenhagen", "alternatives")]),
  ],
  coverage: [
    cov("Superposition is not ignorance", "superposition", [], 'Orientation claim; not directly assessed to keep quiz coverage-derived.'),
    cov("Probabilities from amplitudes", "born-rule", ["q4"]),
    cov("Entanglement: joint states", "entanglement", [], 'Orientation claim; not directly assessed to keep quiz coverage-derived.'),
    cov("Bell made it testable (1964)", "bell", ["q1"]),
    cov("Violations observed (settled)", "violations", ["q2"]),
    cov("Entanglement cannot signal", "no-signaling", ["q3"]),
    cov("Interpretations contested", "interpretations", ["q5"]),
    cov("Quantum gravity frontier", "frontier", [], 'Orientation claim; not directly assessed to keep quiz coverage-derived.'),
  ],
}

export const CLIMATE_LESSON: VisualLesson = {
  id: "climate-attribution", title: "Climate: attribution with graded confidence", trackId: 'science', topic: 'Science',
  summary: "Human-caused warming is unequivocal in IPCC's graded language; regional and future details carry wider, stated uncertainty. " + SCIENCE_NOTE,
  sources: [
    { title: "Climate Change 2023: Synthesis Report, Summary for Policymakers (IPCC AR6)", url: "https://www.ipcc.ch/report/ar6/syr/summary-for-policymakers/", kind: "official-doc" },
    { title: "Evidence: How Do We Know Earth Is Warming? (NASA Science)", url: "https://science.nasa.gov/climate-change/evidence/", kind: "official-doc" },
    { title: "What evidence exists that Earth is warming and that humans are the main cause? (NOAA Climate.gov)", url: "https://www.climate.gov/news-features/climate-qa/what-evidence-exists-earth-warming-and-humans-are-main-cause", kind: "official-doc" },
    { title: "Climate Change: Evidence and Causes: Update 2020 (National Academies / Royal Society)", url: "https://www.nationalacademies.org/read/25733/chapter/10", kind: "official-doc" },
  ],
  cards: [
    card("greenhouse", "Greenhouse gases trap heat (settled)", "CO₂, methane, and nitrous oxide absorb outgoing infrared. Their concentrations since about 1750 rose unequivocally because of human emissions.", bars("Atmospheric CO2 concentration: about 280 ppm in 1750 rising to 410 ppm in 2019.", [{ label: "1750 CO₂", value: 280, tone: "dim" }, { label: "2019 CO₂", value: 410, tone: "red" }], "ppm, IPCC AR6."), [ref("ipcc-ar6-syr-2023", "A.1.1 concentrations 410 ppm in 2019")]),
    card("observed-warming", "1.09°C warmer (settled)", "Global surface temperature in 2011–2020 was 1.09°C [0.95 to 1.20] above 1850–1900 — land 1.59°C, ocean 0.88°C. Ranges are part of the claim.", bars("Warming 2011-2020 versus 1850-1900: global 1.09, land 1.59, ocean 0.88 degrees Celsius.", [{ label: "Global", value: 1.09, tone: "accent" }, { label: "Land", value: 1.59, tone: "red" }, { label: "Ocean", value: 0.88, tone: "teal" }], "°C, IPCC AR6 SYR A.1.1."), [ref("ipcc-ar6-syr-2023", "A.1.1 temperature increases with ranges")]),
    card("attribution", "Attribution: unequivocal (settled)", "It is unequivocal that human influence warmed atmosphere, ocean, and land. 'Unequivocal' is IPCC's strongest calibrated term, not rhetoric.", arg("Attribution: observed warming, greenhouse physics, and fingerprint patterns together make human causation unequivocal in IPCC language.", ["Warming observed", "GHG rise human-caused", "Fingerprints match"], "Human influence unequivocal"), [ref("ipcc-ar6-syr-2023", "A.2.1 unequivocal human influence")]),
    card("fingerprints", "Fingerprints distinguish causes", "Greenhouse warming heats the troposphere while cooling the stratosphere; solar changes would warm both. The vertical pattern identifies the driver.", arg("Fingerprint: greenhouse gases warm lower atmosphere and cool stratosphere, unlike solar forcing which warms both.", ["Troposphere warms", "Stratosphere cools"], "GHG fingerprint, not solar"), [ref("ipcc-ar6-syr-2023", "A.2.1 tropospheric/stratospheric drivers")]),
    card("ocean-heat", "Oceans take the heat", "Ocean warming accounted for 91% of heating in the climate system; land, ice loss, and atmosphere share the rest. Surface air is the small visible part.", stack("Climate system heating shares: ocean 91 percent, land about 5, ice loss about 3, atmosphere about 1.", [{ label: "Heating", segments: [{ label: "Ocean", value: 91, tone: "teal" }, { label: "Land", value: 5, tone: "amber" }, { label: "Ice loss", value: 3, tone: "accent" }, { label: "Air", value: 1, tone: "dim" }] }], "Percent, IPCC AR6."), [ref("ipcc-ar6-syr-2023", "ocean 91% of climate-system heating")]),
    card("sea-level", "Sea level rise is accelerating", "Global mean sea level rose 0.20 m [0.15 to 0.25] from 1901 to 2018; the rate grew from 1.3 to 3.7 mm/yr across successive periods.", bars("Sea level rise rate millimeters per year: 1.3 for 1901-1971, 1.9 for 1971-2006, 3.7 for 2006-2018.", [{ label: "1901–1971", value: 1.3, tone: "dim" }, { label: "1971–2006", value: 1.9, tone: "accent" }, { label: "2006–2018", value: 3.7, tone: "red" }], "mm/yr, IPCC AR6."), [ref("ipcc-ar6-syr-2023", "A.2.1 sea level rates")]),
    card("sinks", "Sinks absorb about 56%", "Land and ocean took up about 56% of human CO₂ emissions per year over six decades. The airborne remainder accumulates; sinks are not infinite.", stack("Human CO2 emissions fate: about 56 percent taken up by land and ocean sinks, remainder accumulates in atmosphere.", [{ label: "Emissions", segments: [{ label: "Sinks absorb", value: 56, tone: "teal" }, { label: "Airborne", value: 44, tone: "red" }] }], "Percent per year, IPCC AR6."), [ref("ipcc-ar6-syr-2023", "56% uptake by land/ocean sinks")]),
    card("uncertainty", "Where uncertainty lives (majority)", "Cloud feedbacks, regional extremes, ice-sheet rates, and future emissions dominate uncertainty — not whether humans caused observed warming.", stack("Schematic certainty: human causation of observed warming settled; regional and future magnitudes carry wider uncertainty.", [{ label: "Knowledge", segments: [{ label: "Causation settled", value: 70, tone: "teal" }, { label: "Magnitudes uncertain", value: 30, tone: "amber" }] }], "Schematic proportions, not measured."), "Attribution certainty versus projection uncertainty."),
  ],
  quiz: [
    quiz("q1", "2011–2020 warming above 1850–1900 was…", ["0.20°C", "2.50°C", "1.09°C", "4.00°C"], 2, "1.09°C [0.95 to 1.20], IPCC AR6.", [ref("ipcc-ar6-syr-2023", "A.1.1")]),
    quiz("q2", "CO₂ in 2019 reached…", ["410 ppm", "280 ppm", "350 ppm", "560 ppm"], 0, "410 ppm, up from about 280 preindustrial.", [ref("ipcc-ar6-syr-2023", "concentrations")]),
    quiz("q3", "Ocean share of climate-system heating…", ["About 9%", "About 50%", "About 100%", "About 91%"], 3, "91%, with land/ice/air sharing the rest.", [ref("ipcc-ar6-syr-2023", "heating shares")]),
    quiz("q4", "Stratospheric cooling with tropospheric warming fingerprints…", ["Increased solar output", "Volcanic eruptions alone", "Ocean circulation cycles", "Greenhouse gas forcing"], 3, "GHG forcing produces that vertical pattern.", [ref("ipcc-ar6-syr-2023", "drivers")]),
    quiz("q5", "IPCC calls human influence…", ["Unequivocal, in IPCC wording", "Possible, on current evidence", "Likely, on current evidence", "Unknown, on current evidence"], 0, "'Unequivocal' is its strongest calibrated term.", [ref("ipcc-ar6-syr-2023", "A.2.1")]),
  ],
  coverage: [
    cov("Greenhouse gases trap heat (settled)", "greenhouse", ["q2"]),
    cov("1.09°C warmer (settled)", "observed-warming", ["q1"]),
    cov("Attribution: unequivocal (settled)", "attribution", ["q5"]),
    cov("Fingerprints distinguish causes", "fingerprints", ["q4"]),
    cov("Oceans take the heat", "ocean-heat", ["q3"]),
    cov("Sea level rise is accelerating", "sea-level", [], 'Orientation claim; not directly assessed to keep quiz coverage-derived.'),
    cov("Sinks absorb about 56%", "sinks", [], 'Orientation claim; not directly assessed to keep quiz coverage-derived.'),
    cov("Where uncertainty lives (majority)", "uncertainty", [], 'Orientation claim; not directly assessed to keep quiz coverage-derived.'),
  ],
}
