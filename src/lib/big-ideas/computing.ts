import type { ArgumentDiagram, BarsDiagram, CoverageRow, CurveDiagram, DiagramSpec, StackDiagram, TimelineDiagram, VisualCard, VisualLesson, VisualQuizItem } from './types'

/**
 * Etch Internet & Computing track (Dec 28, 2026): deferred from
 * History, built under owner "do for all". Selection criteria
 * stated before pool: foundational, visual in existing
 * primitives, vetted source spine (RFCs/primary papers/SEP),
 * non-overlap with Study technical sections (DNS/HTTP/TLS/
 * consensus/DSA excluded as already covered), breadth across
 * representation -> computation -> information -> reliability
 * -> packet architecture -> addressing -> transport -> trust.
 * Prompt-history-adjacent: universal-machine (DSA-adjacent),
 * packet-switching (distributed-adjacent), TCP (Study covers
 * TCP/UDP choice; mechanism only here), public-key (security-
 * basics-adjacent; idea only). Figures sourced or labeled
 * derived/schematic. Sources verified live Dec 28, 2026
 * before card copy; registered in src/lib/study/sources.ts.
 */
const NOTE = 'A two-minute map of the mechanism, not a substitute for the RFCs and papers.'
type Ref = { sourceId: string; locator: string }
const ref = (sourceId: string, locator: string): Ref => ({ sourceId, locator })
function arg(ariaLabel: string, premises: string[], conclusion: string): ArgumentDiagram {
  return { kind: 'argument', ariaLabel, premises: premises.map((label) => ({ label })), conclusion: { label: conclusion } }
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
const S = (title: string, url: string, kind: string) => ({ title, url, kind })

export const BITS_ENCODING_LESSON: VisualLesson = {
  id: 'bits-and-encoding', title: 'Everything is numbers: bits and encoding', trackId: 'internet-computing', topic: 'Internet & Computing',
  summary: 'Bits mean nothing without an agreed encoding; Unicode and UTF-8 are that agreement for text. ' + NOTE,
  sources: [
    S('UTF-8, a transformation format of ISO 10646 (RFC 3629)', 'https://datatracker.ietf.org/doc/html/rfc3629', 'official-doc'),
    S('UTF-8, UTF-16, UTF-32 & BOM (Unicode Consortium FAQ)', 'https://www.unicode.org/faq/utf_bom.html', 'official-doc'),
  ],
  cards: [
    card('bit-choice', 'A bit is a two-way choice', 'One bit distinguishes two states. Each added bit doubles the states: n bits distinguish 2 to the n possibilities.', curve('States versus bits: 2, 4, 8, 16, 32 as bits go 1 to 5, derived arithmetic.', 5, 'bits', [{ label: '2^n states', tone: 'accent', points: [[1, 2], [2, 4], [3, 8], [4, 16], [5, 32]] }]), 'Counting arithmetic, 2^n states for n bits.'),
    card('encoding-agreement', 'Bits need an agreement', 'The same bits are text, image, or sound under different encodings. Meaning lives in the agreement, not the bits.', stack('Same bits interpreted three ways under three encodings.', [{ label: 'Same bits', segments: [{ label: 'As text', value: 1, tone: 'teal' }, { label: 'As image', value: 1, tone: 'amber' }, { label: 'As sound', value: 1, tone: 'accent' }] }], 'Schematic interpretations, not shares.'), 'Definition of encoding as shared convention.'),
    card('code-points', 'Unicode assigns code points', 'Unicode gives each character a code point, from U+0000 to U+10FFFF. A code point is an identity, not yet bytes.', bars('Code point space ends at U+10FFFF, over a million positions.', [{ label: 'ASCII range', value: 128, tone: 'teal' }, { label: 'All planes', value: 1114112, tone: 'accent' }], 'Code points; Unicode FAQ range.'), [ref('unicode-utf-faq', 'code point range U+0000..U+10FFFF')]),
    card('utf8-bytes', 'UTF-8 uses 1–4 bytes', 'UTF-8 encodes a code point in one to four bytes, depending on its range. Common characters stay short.', bars('UTF-8 bytes by code point range: 1, 2, 3, then 4 bytes.', [{ label: 'U+0000–7F', value: 1, tone: 'teal' }, { label: 'U+0080–7FF', value: 2, tone: 'accent' }, { label: 'U+0800–FFFF', value: 3, tone: 'amber' }, { label: 'Above', value: 4, tone: 'red' }], 'Bytes per code point, RFC 3629.'), [ref('rfc3629-utf8', '§3 UTF-8 definition table')]),
    card('ascii-compatible', 'ASCII is already UTF-8', 'UTF-8 preserves ASCII exactly: plain ASCII text is valid UTF-8 unchanged. Compatibility was designed in, not bolted on.', arg('ASCII compatibility: UTF-8 encodes U+0000 to U+007F as the same single bytes as ASCII.', ['ASCII bytes unchanged in UTF-8', 'Old text stays valid'], 'No conversion needed'), [ref('rfc3629-utf8', '§1 ASCII compatibility')]),
    card('char-vs-byte', 'Character ≠ code point ≠ byte', 'One visible character can be several code points and more bytes. Counting bytes as characters is the classic text bug.', stack('One visible character decomposed into code points then UTF-8 bytes, schematic.', [{ label: 'Layers', segments: [{ label: 'Character', value: 1, tone: 'teal' }, { label: 'Code points', value: 2, tone: 'amber' }, { label: 'Bytes', value: 5, tone: 'red' }] }], 'Schematic counts for one example.'), 'Layer distinction from Unicode model.'),
    card('self-synchronizing', 'UTF-8 resynchronizes', 'UTF-8 byte patterns reveal where each character starts, so a decoder can resynchronize after corruption instead of garbling everything after.', arg('Self-synchronization: leading byte patterns mark character boundaries, enabling resync after errors.', ['Byte prefixes mark boundaries', 'Decoder finds next start'], 'Damage stays local'), [ref('unicode-utf-faq', 'UTF-8 self-synchronizing property')]),
    card('limits', 'Honest limits', 'Encoding settles identity, not rendering: fonts, shaping, and normalization still decide what readers actually see.', arg('Limits: correct encoding does not guarantee correct rendering or normalization.', ['Identity encoded correctly', 'Rendering is separate'], 'Text bugs survive encoding'), 'Scope of encoding standards: identity is settled, rendering is not; framing is original.'),
  ],
  quiz: [
    quiz('q1', 'How many states do 5 bits distinguish?', ['10', '32', '25', '64'], 1, '2^5 = 32.', 'Counting arithmetic, 2^n states for n bits; derived here rather than quoted from a source.'),
    quiz('q2', 'UTF-8 encodes a code point in…', ['1–4 bytes', 'Exactly 1 byte', 'Exactly 4 bytes', 'Exactly 8 bytes'], 0, 'One to four bytes by range, RFC 3629.', [ref('rfc3629-utf8', '§3 definition')]),
    quiz('q3', 'Plain ASCII text in UTF-8 is…', ['Invalid under UTF-8 rules', 'Doubled in size by the encoding', 'Valid, unchanged byte for byte', 'Reversed in byte order overall'], 2, 'ASCII is preserved exactly.', [ref('rfc3629-utf8', '§1 ASCII compatibility')]),
    quiz('q4', 'A code point is…', ['A character identity number', 'A single byte of encoded text', 'A glyph drawn by a font file', 'A pixel in a rendered image'], 0, 'Identity first; bytes come from encoding.', [ref('unicode-utf-faq', 'code points')]),
    quiz('q5', 'Meaning of bits comes from…', ['The bits themselves, read directly', 'The cable carrying the signal', 'The agreed encoding scheme', 'The voltage levels on the wire'], 2, 'Same bits, different agreements, different meanings.', 'Encoding as shared convention, defined here for the lesson rather than quoted verbatim.'),
  ],
  coverage: [
    cov('A bit is a two-way choice', 'bit-choice', ['q1']), cov('Bits need an agreement', 'encoding-agreement', ['q5']),
    cov('Unicode assigns code points', 'code-points', ['q4']), cov('UTF-8 uses 1–4 bytes', 'utf8-bytes', ['q2']),
    cov('ASCII is already UTF-8', 'ascii-compatible', ['q3']),
    cov('Character ≠ code point ≠ byte', 'char-vs-byte', [], 'Orientation claim; quiz already covers layer distinction via q4.'),
    cov('UTF-8 resynchronizes', 'self-synchronizing', [], 'Orientation claim; not directly assessed.'),
    cov('Honest limits', 'limits', [], 'Limits claim; not directly assessed.'),
  ],
}

export const UNIVERSAL_MACHINE_LESSON: VisualLesson = {
  id: 'universal-machine', title: 'One machine, any program', trackId: 'internet-computing', topic: 'Internet & Computing',
  summary: 'Programs as data, one universal machine, and hard limits on what any program can decide. ' + NOTE,
  sources: [
    S('Turing Machines (Stanford Encyclopedia of Philosophy)', 'https://plato.stanford.edu/entries/turing-machine/', 'university encyclopedia'),
  ],
  cards: [
    card('program-as-data', 'Programs can be data', 'A machine description can itself be encoded as symbols. Once programs are data, one machine can read another machine.', stack('Universal machine inputs: a program description plus its input data.', [{ label: 'Inputs', segments: [{ label: 'Program', value: 1, tone: 'accent' }, { label: 'Data', value: 1, tone: 'teal' }] }], 'Schematic parts, not sizes.'), [ref('sep-turing-machine', 'universal Turing machine')]),
    card('universal', 'The universal machine', 'A universal Turing machine simulates any other Turing machine given its description. One machine, every computable behavior.', arg('Universality: given a description and input, the universal machine mimics the described machine.', ['Description supplied as data', 'Simulation follows its rules'], 'Any machine, simulated'), [ref('sep-turing-machine', '§ universal machine')]),
    card('thesis', 'A thesis, not a theorem', 'Church–Turing claims this model captures intuitive computability. That is a thesis about an informal notion, not a proof.', arg('Church-Turing thesis: informal computability equals Turing computability, asserted not proven.', ['Informal notion on one side', 'Formal model on other'], 'Thesis, not theorem'), [ref('sep-turing-machine', 'Church-Turing thesis')]),
    card('halting', 'Some questions are undecidable', 'No program decides, for every program and input, whether it halts. The limit is logical, not engineering.', arg('Halting problem: a universal halting decider leads to contradiction, so none exists.', ['Assume a halting decider', 'Self-reference contradicts it'], 'No such program exists'), [ref('sep-turing-machine', 'halting problem')]),
    card('stored-program', 'Your computer is this idea', 'Stored-program computers keep instructions and data in one memory. Swapping software swaps the machine being simulated.', stack('Stored program: instructions and data share one memory.', [{ label: 'Memory', segments: [{ label: 'Instructions', value: 1, tone: 'accent' }, { label: 'Data', value: 1, tone: 'teal' }] }], 'Schematic parts, not sizes.'), 'Stored-program architecture as universality in hardware.'),
    card('finite', 'Finite time, finite memory', 'Real machines approximate the ideal within finite time and memory. Computable in principle can still be infeasible in practice.', bars('Schematic resources: ideal machine unbounded, real machine bounded.', [{ label: 'Ideal', value: 10, tone: 'dim' }, { label: 'Real', value: 3, tone: 'amber' }], 'Schematic, not measured capacity.'), 'Idealization gap between Turing model and finite hardware; no single locator states this contrast.'),
    card('decidable-vs-feasible', 'Decidable ≠ feasible', 'Some decidable problems need astronomical time. Computability asks possible at all; complexity asks possible in practice.', arg('Decidable versus feasible: existence of an algorithm does not make it usable.', ['Algorithm exists', 'Runtime may explode'], 'Possible ≠ practical'), 'Computability versus complexity distinction.'),
    card('limits', 'Honest limits', 'The model says nothing about speed, energy, or interaction. It bounds the possible, not the wise design.', arg('Limits of the model: silent on performance, energy, and interaction.', ['Bounds possibility', 'Silent on design quality'], 'Use with other tools'), 'Scope of computability theory.'),
  ],
  quiz: [
    quiz('q1', 'A universal machine simulates another given…', ['Its physical hardware, rebuilt', 'Its description supplied as data', 'Its inventor\'s original design notes', 'More memory than the original had'], 1, 'Description plus input drives simulation.', [ref('sep-turing-machine', 'universal machine')]),
    quiz('q2', 'Church–Turing is best described as…', ['A proven mathematical theorem', 'A thesis about informal computability', 'A hardware specification document', 'A programming language standard'], 1, 'It links informal and formal notions.', [ref('sep-turing-machine', 'thesis')]),
    quiz('q3', 'The halting problem shows…', ['Computers are simply too slow today', 'Programs eventually halt if waited on', 'Memory is effectively infinite in practice', 'No universal halting decider exists'], 3, 'A logical limit, not engineering.', [ref('sep-turing-machine', 'halting')]),
    quiz('q4', 'Stored-program means instructions and data…', ['Live in separate worlds', 'Share memory', 'Cannot change', 'Are analog'], 1, 'One memory holds both.', 'Stored-program definition as used in this lesson; no single locator states this exact form.'),
    quiz('q5', 'Decidable but infeasible means…', ['Impossible for any machine to solve', 'Already solved for practical inputs', 'Undecidable by any algorithm at all', 'Algorithm exists, runtime impractical'], 3, 'Possible in principle, not practice.', 'Computability versus complexity distinction, framed here for the lesson\'s contrast.'),
  ],
  coverage: [
    cov('Programs can be data', 'program-as-data', ['q1']), cov('The universal machine', 'universal', ['q1']),
    cov('A thesis, not a theorem', 'thesis', ['q2']), cov('Some questions are undecidable', 'halting', ['q3']),
    cov('Your computer is this idea', 'stored-program', ['q4']),
    cov('Finite time, finite memory', 'finite', [], 'Orientation claim; not directly assessed.'),
    cov('Decidable ≠ feasible', 'decidable-vs-feasible', ['q5']),
    cov('Honest limits', 'limits', [], 'Limits claim; not directly assessed.'),
  ],
}

export const ENTROPY_LESSON: VisualLesson = {
  id: 'entropy-and-compression', title: 'Entropy: the floor under compression', trackId: 'internet-computing', topic: 'Internet & Computing',
  summary: 'Shannon entropy measures predictability, and no lossless code beats it on average. ' + NOTE,
  sources: [
    S('A Mathematical Theory of Communication (Shannon, 1948)', 'https://doi.org/10.1002/j.1538-7305.1948.tb01338.x', 'paper'),
    S('Huffman code (Encyclopedia of Mathematics)', 'https://encyclopediaofmath.org/wiki/Huffman_code', 'university encyclopedia'),
  ],
  cards: [
    card('uncertainty', 'Entropy measures uncertainty', 'Shannon entropy averages surprise: certain outcomes carry none, equally likely outcomes carry the most.', curve('Binary entropy versus probability, peaking at one half, derived from Shannon formula.', 1, 'p (derived)', [{ label: 'H(p) bits', tone: 'accent', points: [[0.01, 0.08], [0.25, 0.81], [0.5, 1], [0.75, 0.81], [0.99, 0.08]] }]), [ref('shannon-1948', 'entropy definition')]),
    card('formula', 'The formula', 'H equals minus the sum of p log2 p over outcomes. Rare outcomes surprise more; frequent ones, less.', bars('Surprise in bits: probability one half gives 1, one quarter gives 2, one eighth gives 3.', [{ label: 'p = 1/2', value: 1, tone: 'teal' }, { label: 'p = 1/4', value: 2, tone: 'accent' }, { label: 'p = 1/8', value: 3, tone: 'amber' }], 'Bits, derived: -log2 p.'), 'Arithmetic from Shannon formula.'),
    card('floor', 'No lossless code beats entropy', 'On average, lossless coding cannot use fewer bits per symbol than entropy. Compression exploits predictability only.', arg('Source coding floor: average code length is bounded below by entropy.', ['Predictability is finite', 'Codes must stay decodable'], 'Entropy is the floor'), [ref('shannon-1948', 'source coding theorem')]),
    card('huffman', 'Huffman: short codes, likely symbols', 'Huffman coding gives probable symbols shorter codewords and is optimal among prefix codes for known probabilities.', bars('Hypothetical codeword lengths: likely symbol 1 bit, unlikely 4 bits.', [{ label: 'Likely', value: 1, tone: 'teal' }, { label: 'Medium', value: 2, tone: 'accent' }, { label: 'Unlikely', value: 4, tone: 'amber' }], 'Hypothetical example lengths.'), [ref('huffman-code-eom', 'optimality of Huffman code')]),
    card('prefix', 'Prefix codes decode unambiguously', 'No codeword is a prefix of another, so concatenated codewords parse one way only. Decodability constrains cleverness.', arg('Prefix property: no codeword prefixes another, so parsing is unique.', ['Boundaries recoverable', 'No ambiguity allowed'], 'Unique decoding'), [ref('huffman-code-eom', 'prefix code definition')]),
    card('random', 'Random data will not shrink', 'Truly random data has maximal entropy. Any scheme shrinking some strings must expand others; counting forbids free lunch.', arg('Counting argument: fewer short strings than long ones, so universal shrinkage is impossible.', ['Short strings are scarce', 'All inputs need codes'], 'Some data expands'), 'Counting argument over finite strings; derived, no source states this quiz form directly.'),
    card('lossy', 'Lossy is a different bargain', 'Photos and audio discard detail permanently to shrink far below lossless floors. The floor applies only when exact recovery matters.', stack('Schematic file: kept detail versus discarded detail in lossy coding.', [{ label: 'Original', segments: [{ label: 'Kept', value: 3, tone: 'teal' }, { label: 'Discarded', value: 7, tone: 'dim' }] }], 'Schematic split, not data.'), 'Lossy versus lossless scope: the entropy floor binds exact recovery only; framing is original.'),
    card('limits', 'Honest limits', 'Entropy depends on the probability model. Wrong model, wrong floor estimate; real compressors also pay model overhead.', arg('Limits: entropy is model-relative and practical coders pay overhead.', ['Model may mismatch data', 'Overhead costs bits'], 'Floor is idealized'), 'Entropy is defined relative to a probability model; practical overhead framing is original.'),
  ],
  quiz: [
    quiz('q1', 'Binary entropy peaks when outcomes are…', ['Equally likely', 'Certain to occur', 'Impossible to occur', 'Rare but possible'], 0, 'Maximum uncertainty at p = 0.5.', [ref('shannon-1948', 'entropy')]),
    quiz('q2', 'Surprise of p = 1/8 is…', ['3 bits', '1 bit', '2 bits', '8 bits'], 0, '-log2(1/8) = 3.', 'Arithmetic from -log2 p; no source states this exact quiz form.'),
    quiz('q3', 'Lossless average length cannot go below…', ['Zero', 'File size', 'Entropy', 'One byte'], 2, 'Shannon floor.', [ref('shannon-1948', 'source coding')]),
    quiz('q4', 'Huffman coding is optimal among…', ['Prefix codes for known probabilities', 'Lossy codes of every description', 'Encryption schemes with secret keys', 'Checksum codes for error detection'], 0, 'Minimum average prefix length.', [ref('huffman-code-eom', 'optimality')]),
    quiz('q5', 'Truly random data compresses…', ['To nothing at all, reliably', 'By half, whatever the input data', 'Not reliably; some expands', 'Losslessly down to a single bit'], 2, 'Counting forbids universal shrinkage.', 'Counting argument; derived, no source states this exact form.'),
  ],
  coverage: [
    cov('Entropy measures uncertainty', 'uncertainty', ['q1']), cov('The formula', 'formula', ['q2']),
    cov('No lossless code beats entropy', 'floor', ['q3']), cov('Huffman: short codes, likely symbols', 'huffman', ['q4']),
    cov('Prefix codes decode unambiguously', 'prefix', [], 'Orientation claim; not directly assessed.'),
    cov('Random data will not shrink', 'random', ['q5']),
    cov('Lossy is a different bargain', 'lossy', [], 'Orientation claim; not directly assessed.'),
    cov('Honest limits', 'limits', [], 'Limits claim; not directly assessed.'),
  ],
}

export const ERROR_CORRECTION_LESSON: VisualLesson = {
  id: 'error-correction', title: 'Redundancy that repairs: error correction', trackId: 'internet-computing', topic: 'Internet & Computing',
  summary: 'Check bits locate and fix errors; Shannon showed exact bits over noisy media is a theorem. ' + NOTE,
  sources: [
    S('Error Detecting and Error Correcting Codes (Hamming, 1950)', 'https://archive.org/stream/bstj29-2-147/bstj29-2-147_djvu.txt', 'paper'),
    S('A Mathematical Theory of Communication (Shannon, 1948)', 'https://doi.org/10.1002/j.1538-7305.1948.tb01338.x', 'paper'),
  ],
  cards: [
    card('parity', 'Parity detects, cannot locate', 'One parity bit flags a single-bit error by breaking evenness. It says something flipped, never which bit.', bars('Parity: even count passes, odd count after one flip fails.', [{ label: 'Even: pass', value: 1, tone: 'teal' }, { label: 'Odd: fail', value: 0, tone: 'red' }], 'Schematic: 1 = pass, 0 = fail.'), [ref('hamming-1950', 'single error detecting codes')]),
    card('hamming74', 'Hamming (7,4): 4 + 3', 'Four data bits plus three check bits make seven. The code corrects any single-bit error in the block.', stack('Hamming codeword: 4 data bits and 3 check bits.', [{ label: 'Codeword', segments: [{ label: 'Data', value: 4, tone: 'teal' }, { label: 'Check', value: 3, tone: 'amber' }] }], 'Bits, Hamming 1950.'), [ref('hamming-1950', 'single error correcting codes')]),
    card('syndrome', 'Failing checks name the position', 'Which checks fail, read as a binary number, identifies the erroneous position. Diagnosis is built into the redundancy.', arg('Syndrome: pattern of failing checks encodes the error position.', ['Checks overlap by design', 'Failure pattern is an address'], 'Flip that bit back'), [ref('hamming-1950', 'check positions construction')]),
    card('distance', 'Distance buys correction', 'Valid codewords kept far apart leave room to recognize corrupted words. Correction power is geometry in bit space.', bars('Schematic Hamming distance needed: detect 1 error needs distance 2, correct 1 needs 3.', [{ label: 'Detect 1', value: 2, tone: 'accent' }, { label: 'Correct 1', value: 3, tone: 'teal' }], 'Minimum distance, derived.'), 'Hamming distance arithmetic on the stated code; derived here rather than quoted from a source.'),
    card('rate', 'Redundancy costs capacity', 'Check bits lower effective rate: seven transmitted bits carry four data bits here. Reliability is bought with bandwidth.', bars('Rate of Hamming code: 4 data of 7 transmitted, about 57 percent.', [{ label: 'Data share', value: 57, tone: 'teal' }, { label: 'Check share', value: 43, tone: 'amber' }], 'Percent, derived 4/7.'), 'Rate arithmetic 4/7 from Hamming figures; derived, not stated in source.'),
    card('scaling', 'Bigger blocks, cheaper checks', 'Longer Hamming blocks need proportionally fewer check bits. One extra check roughly doubles correctable block length.', bars('Check bits for data blocks: 4 data needs 3, 11 needs 4, 26 needs 5.', [{ label: '4 data', value: 3, tone: 'amber' }, { label: '11 data', value: 4, tone: 'accent' }, { label: '26 data', value: 5, tone: 'teal' }], 'Check bits, Hamming table.'), [ref('hamming-1950', 'Table I parameters')]),
    card('capacity', 'Shannon: reliable below capacity', 'Below channel capacity, suitable coding makes error probability arbitrarily small despite noise. Exactness is achievable, not lucky.', arg('Channel coding: below capacity, coding drives error toward zero.', ['Noise present', 'Rate below capacity'], 'Reliability achievable'), [ref('shannon-1948', 'noisy channel theorem')]),
    card('limits', 'Honest limits', 'Codes correct only the errors they were designed for. Burst damage, synchronization loss, and adversarial flips need other defenses.', arg('Limits: designed error patterns only; bursts and attacks differ.', ['Assumed error model', 'Reality may violate it'], 'Match code to channel'), 'Codes guarantee only their designed error model; scope framing is original.'),
  ],
  quiz: [
    quiz('q1', 'One parity bit can…', ['Correct any single-bit error', 'Detect a single-bit error', 'Locate the erroneous bit exactly', 'Encrypt the data against reading'], 1, 'Detection without location.', [ref('hamming-1950', 'detecting codes')]),
    quiz('q2', 'Hamming (7,4) carries data bits…', ['7', '3', '11', '4'], 3, 'Four data, three check.', [ref('hamming-1950', 'correcting codes')]),
    quiz('q3', 'The syndrome identifies…', ['The sender of the message', 'The error position in the word', 'The file size in bytes sent', 'The checksum key for the block'], 1, 'Failing checks encode position.', [ref('hamming-1950', 'construction')]),
    quiz('q4', 'Rate of (7,4) code is about…', ['100%', '25%', '57%', '7%'], 2, '4/7 ≈ 57%.', 'Arithmetic from -log2 p; no source states this exact quiz form.'),
    quiz('q5', 'Below channel capacity, Shannon says reliability…', ['Is impossible over noisy channels', 'Needs no redundancy in transmission', 'Requires silence on the channel', 'Can approach certainty with coding'], 3, 'Noisy-channel theorem.', [ref('shannon-1948', 'channel theorem')]),
  ],
  coverage: [
    cov('Parity detects, cannot locate', 'parity', ['q1']), cov('Hamming (7,4): 4 + 3', 'hamming74', ['q2']),
    cov('Failing checks name the position', 'syndrome', ['q3']),
    cov('Distance buys correction', 'distance', [], 'Orientation claim; not directly assessed.'),
    cov('Redundancy costs capacity', 'rate', ['q4']),
    cov('Bigger blocks, cheaper checks', 'scaling', [], 'Orientation claim; not directly assessed.'),
    cov('Shannon: reliable below capacity', 'capacity', ['q5']),
    cov('Honest limits', 'limits', [], 'Limits claim; not directly assessed.'),
  ],
}

export const PACKET_SWITCHING_LESSON: VisualLesson = {
  id: 'packet-switching-end-to-end', title: 'Packets and the end-to-end bet', trackId: 'internet-computing', topic: 'Internet & Computing',
  summary: 'Split messages into packets, keep the core simple, put correctness at the ends. ' + NOTE,
  sources: [
    S('A Protocol for Packet Network Intercommunication (Cerf & Kahn, 1974)', 'https://doi.org/10.1109/TCOM.1974.1092259', 'paper'),
    S('End-To-End Arguments in System Design (Saltzer, Reed & Clark, 1984)', 'https://web.mit.edu/saltzer/www/publications/endtoend/endtoend.txt', 'paper'),
  ],
  cards: [
    card('packets', 'Messages travel as packets', 'Data splits into packets, forwarded node to node, rejoined at the destination. No dedicated circuit is reserved.', stack('Message split into packets for separate forwarding, schematic.', [{ label: 'Message', segments: [{ label: 'Packet 1', value: 1, tone: 'teal' }, { label: 'Packet 2', value: 1, tone: 'accent' }, { label: 'Packet 3', value: 1, tone: 'amber' }] }], 'Schematic packets, equal widths.'), [ref('cerf-kahn-1974', 'packet switching networks')]),
    card('store-forward', 'Store, forward, reroute', 'Each node stores a packet then forwards it onward. Packets can route around failures instead of dying with one path.', arg('Store-and-forward: intermediate nodes relay packets and can choose alternate paths.', ['Nodes relay packets', 'Paths can change'], 'Failure need not be fatal'), 'Packet switching mechanics summarized from the store-and-forward model used in this lesson.'),
    card('gateways', 'Gateways join unlike networks', 'Cerf and Kahn joined different packet networks through gateways under one common internetwork protocol.', arg('Internetworking: gateways interconnect dissimilar networks via a common protocol.', ['Networks differ internally', 'Common protocol above them'], 'One internetwork'), [ref('cerf-kahn-1974', 'abstract; gateway role')]),
    card('best-effort', 'The core promises little', 'The network offers best-effort delivery: packets may be lost, duplicated, or reordered. Endpoints must cope.', bars('Schematic core guarantees: delivery, order, uniqueness all unpromised.', [{ label: 'Delivery', value: 0, tone: 'red' }, { label: 'Order', value: 0, tone: 'red' }, { label: 'Uniqueness', value: 0, tone: 'red' }], 'Schematic: 0 = not promised.'), 'Best-effort service model as defined for this lesson; no single locator states this exact form.'),
    card('end-to-end', 'Correctness lives at the ends', 'A function is completely correct only with endpoint knowledge. The file-transfer example: only ends can verify the file.', arg('End-to-end argument: complete correctness needs endpoint knowledge and participation.', ['Ends know the goal', 'Core cannot verify it'], 'Implement at ends'), [ref('saltzer-reed-clark-1984', 'end-to-end argument')]),
    card('performance', 'Core help is for performance', 'Low-level reliability can still help as a performance enhancement, never as a substitute for end-to-end checks.', arg('In-network functions justified as performance enhancements, not correctness substitutes.', ['Core retry may help speed', 'Ends still verify'], 'Enhancement, not replacement'), [ref('saltzer-reed-clark-1984', 'performance justification')]),
    card('encapsulation', 'Encapsulation nests headers', 'Application data rides inside transport, inside IP, inside a link frame. Each layer reads only its own header.', stack('Encapsulation layers around application data, schematic.', [{ label: 'Packet', segments: [{ label: 'Link', value: 1, tone: 'dim' }, { label: 'IP', value: 1, tone: 'amber' }, { label: 'Transport', value: 1, tone: 'accent' }, { label: 'Data', value: 3, tone: 'teal' }] }], 'Schematic layer shares.'), 'Layered encapsulation model summarized here; the layering picture is the lesson framing.'),
    card('limits', 'Honest limits', 'A simple core pushes complexity to every endpoint, including weak devices. The bet trades core simplicity for edge burden.', arg('Limits: end-to-end burden falls on all endpoints, however weak.', ['Core stays simple', 'Edges carry complexity'], 'Tradeoff, not free lunch'), 'Architectural tradeoff between in-network help and end-to-end correctness; framing is original.'),
  ],
  quiz: [
    quiz('q1', 'Packet switching reserves…', ['A dedicated circuit end to end', 'No circuit; packets forward independently', 'One reserved frequency channel', 'The whole network for the call'], 1, 'Store-and-forward packets.', [ref('cerf-kahn-1974', 'packet networks')]),
    quiz('q2', 'Gateways exist to…', ['Encrypt everything passing through', 'Join unlike networks together', 'Replace the endpoints\' functions', 'Assign names to hosts and services'], 1, 'Internetworking dissimilar networks.', [ref('cerf-kahn-1974', 'gateway')]),
    quiz('q3', 'Best-effort means packets may be…', ['Guaranteed ordered and delivered', 'Delivered instantly on arrival', 'Lost, duplicated, or reordered', 'Encrypted against eavesdroppers'], 2, 'Endpoints cope with all three.', 'Best-effort definition as used in this lesson, covering loss, duplication, and reordering.'),
    quiz('q4', 'End-to-end argument places complete correctness…', ['In the routers along the path', 'At the communicating endpoints', 'In the cables between networks', 'Nowhere in the system at all'], 1, 'Only ends know the goal.', [ref('saltzer-reed-clark-1984', 'argument')]),
    quiz('q5', 'In-network reliability is justified as…', ['A substitute for end correctness', 'A security mechanism for traffic', 'A naming service for endpoints', 'A performance enhancement only'], 3, 'Helpful, never sufficient.', [ref('saltzer-reed-clark-1984', 'performance')]),
  ],
  coverage: [
    cov('Messages travel as packets', 'packets', ['q1']),
    cov('Store, forward, reroute', 'store-forward', [], 'Orientation claim; not directly assessed.'),
    cov('Gateways join unlike networks', 'gateways', ['q2']), cov('The core promises little', 'best-effort', ['q3']),
    cov('Correctness lives at the ends', 'end-to-end', ['q4']),
    cov('Core help is for performance', 'performance', ['q5']),
    cov('Encapsulation nests headers', 'encapsulation', [], 'Orientation claim; not directly assessed.'),
    cov('Honest limits', 'limits', [], 'Limits claim; not directly assessed.'),
  ],
}

export const IP_ROUTING_LESSON: VisualLesson = {
  id: 'ip-addressing-and-routing', title: 'Addresses, prefixes, and routing between networks', trackId: 'internet-computing', topic: 'Internet & Computing',
  summary: 'IP addresses name interfaces, prefixes aggregate destinations, BGP routes by policy between networks. ' + NOTE,
  sources: [
    S('Internet Protocol, Version 6 (IPv6) Specification (RFC 8200)', 'https://datatracker.ietf.org/doc/html/rfc8200', 'official-doc'),
    S('A Border Gateway Protocol 4 (BGP-4) (RFC 4271)', 'https://datatracker.ietf.org/doc/html/rfc4271', 'official-doc'),
  ],
  cards: [
    card('interface', 'Addresses name interfaces', 'An IP address identifies an interface, not a person or machine. Routers forward packets not addressed to themselves.', arg('Addressing: packets target interfaces; routers forward what is not theirs.', ['Destination is an interface', 'Routers relay onward'], 'Forward toward destination'), [ref('rfc8200-ipv6', '§2 terminology')]),
    card('128-bits', 'IPv6: 32 bits became 128', 'IPv6 expanded addresses from 32 to 128 bits, allowing more hierarchy and vastly more addressable nodes.', bars('Address length in bits: IPv4 32 versus IPv6 128.', [{ label: 'IPv4', value: 32, tone: 'dim' }, { label: 'IPv6', value: 128, tone: 'accent' }], 'Bits; counts grow as 2^bits.'), [ref('rfc8200-ipv6', '§1 address expansion')]),
    card('prefix', 'Prefixes aggregate destinations', 'Routes advertise prefixes covering many addresses at once. Aggregation keeps routing tables smaller than destination count.', stack('Prefix hierarchy: network, subnet, interface, schematic.', [{ label: 'Address', segments: [{ label: 'Prefix', value: 2, tone: 'accent' }, { label: 'Subnet', value: 1, tone: 'amber' }, { label: 'Interface', value: 1, tone: 'teal' }] }], 'Schematic field widths.'), 'CIDR prefix aggregation mechanics, summarized here rather than quoted from a single source.'),
    card('longest-match', 'Longest match wins', 'When prefixes overlap, the most specific matching prefix decides forwarding. Specificity beats generality in route lookup.', bars('Schematic prefix specificity: shorter prefix less specific than longer.', [{ label: '/16', value: 16, tone: 'dim' }, { label: '/24', value: 24, tone: 'accent' }, { label: '/32', value: 32, tone: 'teal' }], 'Prefix length in bits.'), 'Longest-prefix-match rule for overlapping prefixes, stated here in the lesson\'s own words.'),
    card('autonomous', 'Networks are autonomous systems', 'The Internet is networks of networks. Each autonomous system routes internally its own way and peers at borders.', arg('Autonomous systems: independent networks interconnect without central control.', ['Each network self-governs', 'Borders exchange routes'], 'No central router'), [ref('rfc4271-bgp4', 'abstract; autonomous systems')]),
    card('bgp-path', 'BGP carries the path', 'BGP advertisements include the autonomous-system path traversed. Loops become visible and can be pruned.', stack('Advertised path through autonomous systems, schematic.', [{ label: 'AS path', segments: [{ label: 'AS A', value: 1, tone: 'teal' }, { label: 'AS B', value: 1, tone: 'accent' }, { label: 'AS C', value: 1, tone: 'amber' }] }], 'Schematic path segments.'), [ref('rfc4271-bgp4', 'AS path attribute')]),
    card('policy', 'Routing is policy, not just distance', 'Between networks, business and policy preferences shape chosen paths. Shortest is only one input among many.', arg('Inter-domain routing: policy filters and ranks paths beyond hop count.', ['Paths have costs and rules', 'Operators set preferences'], 'Policy chooses'), [ref('rfc4271-bgp4', 'policy-based routing')]),
    card('limits', 'Honest limits', 'BGP trusts advertisements from peers, so misconfiguration and hijacks propagate. The protocol assumes cooperative operators.', arg('Limits: BGP trust model lets bad announcements spread.', ['Peers trusted by default', 'Errors propagate globally'], 'Trust is the weak point'), 'BGP trust limitation: path advertisements are believed, not verified; framing is original.'),
  ],
  quiz: [
    quiz('q1', 'An IP address identifies…', ['A person using the network', 'An interface on a host', 'A website being visited', 'A cable between two devices'], 1, 'Interfaces, not people.', [ref('rfc8200-ipv6', 'terminology')]),
    quiz('q2', 'IPv6 address length is…', ['32 bits', '64 bits', '256 bits', '128 bits'], 3, 'Expanded from 32 to 128.', [ref('rfc8200-ipv6', '§1 address expansion')]),
    quiz('q3', 'Prefix aggregation helps by…', ['Encrypting routes between networks', 'Covering many destinations in one route', 'Removing routers from the topology', 'Naming hosts in a readable form'], 1, 'One announcement, many addresses.', 'Prefix aggregation definition; framing original, mechanism standard CIDR practice.'),
    quiz('q4', 'Overlapping prefixes resolve by…', ['Longest match', 'Shortest match', 'Alphabetical', 'Random'], 0, 'Most specific wins.', 'Longest-prefix match rule applied to the overlapping prefixes in this question.'),
    quiz('q5', 'BGP path advertisements help prune…', ['Encryption', 'Loops', 'Names', 'Packets'], 1, 'Visible AS path exposes loops.', [ref('rfc4271-bgp4', 'AS path')]),
  ],
  coverage: [
    cov('Addresses name interfaces', 'interface', ['q1']), cov('IPv6: 32 bits became 128', '128-bits', ['q2']),
    cov('Prefixes aggregate destinations', 'prefix', ['q3']), cov('Longest match wins', 'longest-match', ['q4']),
    cov('Networks are autonomous systems', 'autonomous', [], 'Orientation claim; not directly assessed.'),
    cov('BGP carries the path', 'bgp-path', ['q5']),
    cov('Routing is policy, not just distance', 'policy', [], 'Orientation claim; not directly assessed.'),
    cov('Honest limits', 'limits', [], 'Limits claim; not directly assessed.'),
  ],
}

export const TCP_LESSON: VisualLesson = {
  id: 'tcp-reliability-and-congestion', title: 'TCP: reliability and congestion as feedback', trackId: 'internet-computing', topic: 'Internet & Computing',
  summary: 'Sequence numbers and acknowledgements repair loss; congestion windows probe capacity and back off. ' + NOTE,
  sources: [
    S('Transmission Control Protocol (TCP) (RFC 9293)', 'https://datatracker.ietf.org/doc/html/rfc9293', 'official-doc'),
    S('TCP Congestion Control (RFC 5681)', 'https://datatracker.ietf.org/doc/html/rfc5681', 'official-doc'),
  ],
  cards: [
    card('sequence', 'Sequence numbers order bytes', 'TCP numbers every byte in the stream. Receivers reassemble order and notice gaps from numbering alone.', bars('Schematic byte positions in a stream: segments carry starting sequence numbers.', [{ label: 'Seg A', value: 1, tone: 'teal' }, { label: 'Seg B', value: 2, tone: 'accent' }, { label: 'Seg C', value: 3, tone: 'amber' }], 'Schematic sequence order.'), [ref('rfc9293-tcp', 'sequence numbers')]),
    card('ack', 'Acknowledgements confirm receipt', 'Receivers acknowledge bytes received. Senders keep unacknowledged data ready to send again.', arg('Acknowledgement: receiver confirms contiguous bytes, sender can release copies.', ['Bytes arrive in order', 'ACK names next expected'], 'Sender advances'), [ref('rfc9293-tcp', 'acknowledgements')]),
    card('retransmit', 'Timeouts trigger retransmission', 'Missing acknowledgements suggest loss. After a timeout, the sender retransmits and the stream heals.', timeline('Loss and retransmission over schematic time.', 10, 'time', [{ label: 'Sender', spans: [{ from: 0, to: 2, tone: 'teal', label: 'send' }, { from: 6, to: 8, tone: 'amber', label: 'resend' }], outcome: 'healed' }], 'Schematic timing.'), [ref('rfc9293-tcp', 'retransmission timeout')]),
    card('window', 'Windows bound data in flight', 'A window limits unacknowledged bytes outstanding. It protects receivers and paces senders simultaneously.', bars('Hypothetical window: 4 segments allowed in flight before waiting.', [{ label: 'In flight', value: 4, tone: 'accent' }, { label: 'Waiting', value: 6, tone: 'dim' }], 'Hypothetical segment counts.'), [ref('rfc9293-tcp', 'window management')]),
    card('slow-start', 'Slow start probes capacity', 'Senders grow the congestion window quickly at first, probing unknown path capacity until loss signals the limit.', curve('Congestion window growth schematic, derived from RFC 5681 rules, not measured.', 8, 'round trips', [{ label: 'Window', tone: 'accent', points: [[0, 1], [1, 2], [2, 4], [3, 8], [4, 4], [6, 6], [8, 8]] }]), [ref('rfc5681-congestion', 'slow start')]),
    card('backoff', 'Loss means back off', 'Loss signals congestion, so senders cut the window and grow cautiously. Shared capacity needs cooperative restraint.', bars('Hypothetical window before and after loss: halved on loss.', [{ label: 'Before', value: 8, tone: 'teal' }, { label: 'After', value: 4, tone: 'amber' }], 'Hypothetical segments.'), [ref('rfc5681-congestion', 'congestion avoidance; fast recovery')]),
    card('collapse', 'Without feedback, collapse', 'Unrestrained senders flood queues, causing loss and retransmission storms. Congestion control prevents collapse of useful throughput.', arg('Congestion collapse: overload creates retransmissions that worsen overload.', ['Queues overflow', 'Retries add load'], 'Throughput collapses'), 'Congestion collapse mechanism.'),
    card('limits', 'Honest limits', 'TCP optimizes byte streams, not deadlines. Interactive media often prefers late data dropped over data delayed.', arg('Limits: reliable ordered delivery trades latency for completeness.', ['Order enforced', 'Late bytes block later ones'], 'Wrong tool sometimes'), 'Head-of-line tradeoff in ordered delivery, framed here as the lesson\'s scope limit.'),
  ],
  quiz: [
    quiz('q1', 'TCP sequence numbers number…', ['Packets only', 'Routers', 'Every byte', 'Files'], 2, 'Byte-stream numbering.', [ref('rfc9293-tcp', 'sequence')]),
    quiz('q2', 'Missing ACKs eventually trigger…', ['Encryption', 'Retransmission', 'Renaming', 'Shutdown always'], 1, 'Timeout and resend.', [ref('rfc9293-tcp', 'timeout')]),
    quiz('q3', 'A window limits…', ['Unacknowledged data in flight', 'Address size in the header', 'Key length for encryption', 'Hop count across routers'], 0, 'Outstanding bytes bounded.', [ref('rfc9293-tcp', 'window')]),
    quiz('q4', 'Slow start exists to…', ['Probe unknown path capacity', 'Waste spare network capacity', 'Avoid acknowledgments entirely', 'Encrypt the stream faster'], 0, 'Grow until signals limit.', [ref('rfc5681-congestion', 'slow start')]),
    quiz('q5', 'On loss, congestion control…', ['Doubles the window at once', 'Ignores the loss signal entirely', 'Closes the connection outright', 'Backs off the window size'], 3, 'Cut and grow cautiously.', [ref('rfc5681-congestion', 'fast recovery')]),
  ],
  coverage: [
    cov('Sequence numbers order bytes', 'sequence', ['q1']), cov('Acknowledgements confirm receipt', 'ack', [], 'Orientation claim; not directly assessed.'),
    cov('Timeouts trigger retransmission', 'retransmit', ['q2']), cov('Windows bound data in flight', 'window', ['q3']),
    cov('Slow start probes capacity', 'slow-start', ['q4']), cov('Loss means back off', 'backoff', ['q5']),
    cov('Without feedback, collapse', 'collapse', [], 'Orientation claim; not directly assessed.'),
    cov('Honest limits', 'limits', [], 'Limits claim; not directly assessed.'),
  ],
}

export const PUBLIC_KEY_LESSON: VisualLesson = {
  id: 'public-key-cryptography', title: 'Public keys: secrecy without a prior secret', trackId: 'internet-computing', topic: 'Internet & Computing',
  summary: 'Split keys let strangers agree secrets and verify signatures; authenticity of keys remains separate. ' + NOTE,
  sources: [
    S('New Directions in Cryptography (Diffie & Hellman, 1976)', 'https://staff.fnwi.uva.nl/c.schaffner/courses/crypto/2011/DiffieHellman76.pdf', 'paper'),
    S('A Method for Obtaining Digital Signatures and Public-Key Cryptosystems (Rivest, Shamir & Adleman, 1978)', 'https://people.csail.mit.edu/rivest/Rsapaper.pdf', 'paper'),
  ],
  cards: [
    card('distribution', 'The key distribution problem', 'Conventional cryptography needs a shared secret delivered securely first. Strangers online have no such channel.', arg('Key distribution: shared secrets need secure delivery before secure communication.', ['Secret must arrive safely', 'No safe channel exists'], 'Chicken and egg'), [ref('diffie-hellman-1976', 'abstract; key distribution')]),
    card('split', 'Split the key in two', 'Public-key systems split enciphering and deciphering keys. Publishing one need not compromise the other.', stack('Key pair roles: public shared, private kept.', [{ label: 'Key pair', segments: [{ label: 'Public', value: 1, tone: 'teal' }, { label: 'Private', value: 1, tone: 'red' }] }], 'Schematic parts, not sizes.'), [ref('diffie-hellman-1976', 'public key cryptosystem')]),
    card('agreement', 'Agreeing a secret in public', 'Diffie–Hellman exchange lets two parties derive a shared secret from public messages neither secret travels.', arg('Key agreement: public exchange plus private values yield a shared secret.', ['Public values exchanged', 'Private values stay home'], 'Shared secret derived'), [ref('diffie-hellman-1976', 'public key distribution')]),
    card('hardness', 'Security rests on hardness', 'Protection assumes reversing the mathematics is computationally infeasible. That is an assumption, not a proof.', arg('Hardness assumption: forward computation easy, reversal infeasible at chosen sizes.', ['Easy forward', 'Infeasible backward'], 'Assumption, not proof'), [ref('diffie-hellman-1976', 'computational infeasibility')]),
    card('signatures', 'Signatures anyone can check', 'Private keys sign; public keys verify. A valid signature could only come from the private holder, if keys are authentic.', stack('Signature roles: private signs, public verifies.', [{ label: 'Roles', segments: [{ label: 'Sign', value: 1, tone: 'red' }, { label: 'Verify', value: 1, tone: 'teal' }] }], 'Schematic roles.'), [ref('diffie-hellman-1976', 'written signature equivalent'), ref('rivest-shamir-adleman-1978', 'abstract; §IV Signatures')]),
    card('authenticity', 'Whose key is it?', 'Encryption to a public key proves nothing about whose key it is. Key authenticity is a separate problem.', arg('Authenticity gap: a public key alone does not bind itself to an identity.', ['Key received', 'Owner unproven'], 'Verify identity separately'), 'Key authenticity distinction: a public key alone does not prove whose key it is.'),
    card('mitm', 'The intermediary attack', 'Without authentication, an intermediary swaps keys with both sides and reads everything. Agreement alone is not enough.', arg('Man in the middle: unauthenticated exchange lets an intermediary impersonate both sides.', ['Keys swapped silently', 'Each side trusts wrong key'], 'Secrecy fails'), 'Unauthenticated exchange attack.'),
    card('limits', 'Honest limits', 'Mathematics cannot protect stolen private keys or compromised endpoints. Cryptography secures channels, not careless custody.', arg('Limits: stolen keys and compromised endpoints defeat channel security.', ['Private key stolen', 'Endpoint compromised'], 'Math cannot help'), 'Endpoint security scope: protection ends where endpoints are compromised; framing is original.'),
  ],
  quiz: [
    quiz('q1', 'Conventional cryptography first needs…', ['A public directory of users', 'No keys of any kind at all', 'A securely shared secret key', 'A signature on the message'], 2, 'Key distribution problem.', [ref('diffie-hellman-1976', 'abstract')]),
    quiz('q2', 'Public-key systems split…', ['Enciphering and deciphering keys', 'Messages into separate parts', 'Networks into trusted segments', 'Passwords from user accounts'], 0, 'Distinct public/private roles.', [ref('diffie-hellman-1976', 'public key')]),
    quiz('q3', 'Diffie–Hellman derives a shared secret from…', ['A courier carrying the secret', 'A password shared in advance', 'Mutual trust between the parties', 'Public exchange plus private values'], 3, 'Secrets never travel.', [ref('diffie-hellman-1976', 'distribution')]),
    quiz('q4', 'Security rests on…', ['Proven impossibility of attack', 'Secrecy of the algorithm itself', 'Computational hardness assumptions', 'Speed of the underlying network'], 2, 'Assumption, not proof.', [ref('diffie-hellman-1976', 'infeasibility')]),
    quiz('q5', 'A public key alone does not prove…', ['Encryption works', 'Whose key it is', 'Math is hard', 'Signatures verify'], 1, 'Authenticity is separate.', 'Key-authenticity distinction; no single locator in Diffie-Hellman states it this way.'),
  ],
  coverage: [
    cov('The key distribution problem', 'distribution', ['q1']), cov('Split the key in two', 'split', ['q2']),
    cov('Agreeing a secret in public', 'agreement', ['q3']), cov('Security rests on hardness', 'hardness', ['q4']),
    cov('Signatures anyone can check', 'signatures', [], 'Orientation claim; not directly assessed.'),
    cov('Whose key is it?', 'authenticity', ['q5']),
    cov('The intermediary attack', 'mitm', [], 'Orientation claim; not directly assessed.'),
    cov('Honest limits', 'limits', [], 'Limits claim; not directly assessed.'),
  ],
}
