import { curvePoints, futureValue } from './content'
import type { VisualLesson } from './types'

/**
 * Etch Finance track, Phase 1 (Dec 25, 2026): seven lessons
 * joining the Phase 0 compounding lesson for a full track of
 * eight. Order is pedagogical, not alphabetical: what you can
 * own (asset classes) -> what can hurt you (risk) -> how to
 * measure outcomes (inflation) -> vehicles and their costs
 * (index funds) -> what prices already know (efficient markets)
 * -> bond mechanics -> assembling a portfolio (allocation).
 *
 * Source spine verified live Dec 25, 2026 before card copy:
 * - Investor.gov (SEC) Introduction to Investing, Asset
 *   Allocation and Diversification, Beginners' Guide to Asset
 *   Allocation/Diversification/Rebalancing, Mutual Fund and ETF
 *   Fees bulletin, Fixed Income bonds bulletin (official-doc).
 * - Brealey, Myers, Allen & Edmans, Principles of Corporate
 *   Finance (textbook) — present value, risk, market efficiency
 *   chapters; already registered for Phase 0.
 * - Sharpe, "The Arithmetic of Active Management", Financial
 *   Analysts Journal 47(1), 1991 (paper; Stanford reprint).
 * - Fama, "Efficient Capital Markets: A Review of Theory and
 *   Empirical Work", Journal of Finance 25(2), 1970, and
 *   "Efficient Capital Markets: II", Journal of Finance 46(5),
 *   1991 (papers).
 * - U.S. Treasury Daily Par Yield Curve Rates (official-doc) —
 *   go-deeper data source; no dated market yields in cards.
 * - Federal Reserve FAQs (official-doc) — inflation, already
 *   registered for Phase 0.
 *
 * Deliberately NOT used: SPIVA scorecard percentages. They stale
 * every year and their methodology is contested; Sharpe's
 * arithmetic identity plus SEC fee guidance carry the same
 * lesson without a perishable statistic.
 *
 * Every figure is computed below from stated hypothetical
 * assumptions, never hand-typed into a diagram, and re-derived
 * in tests/big-ideas.spec.ts. Nothing here is financial advice;
 * each lesson summary says so.
 */

/** Portfolio volatility of two equal-weight assets, same vol. */
export function twoAssetVolatility(vol: number, correlation: number): number {
  return vol * Math.sqrt((1 + correlation) / 2)
}

/** Volatility of n equal-weight uncorrelated assets, same vol. */
export function diversifiedVolatility(vol: number, holdings: number): number {
  return vol / Math.sqrt(holdings)
}

/** Exact real return from nominal return and inflation (Fisher). */
export function realReturn(nominal: number, inflation: number): number {
  return (1 + nominal) / (1 + inflation) - 1
}

/** Terminal value with an annual fee taken out of the return. */
export function feeDragValue(
  principal: number,
  grossRate: number,
  fee: number,
  years: number,
): number {
  return futureValue(principal, grossRate - fee, years)
}

/**
 * Price of a fixed-rate bond: discounted coupons + face value.
 * Annual coupons for legibility; the SEC bulletin example uses
 * semiannual payments and lands on the same seesaw.
 */
export function bondPrice(
  couponRate: number,
  yieldRate: number,
  years: number,
  face = 1000,
): number {
  let price = face / (1 + yieldRate) ** years
  for (let t = 1; t <= years; t++) {
    price += (couponRate * face) / (1 + yieldRate) ** t
  }
  return price
}

const FINANCE_NOTE =
  'Hypothetical illustrations, not financial advice and not a return promise.'

export const ASSET_CLASSES_LESSON: VisualLesson = {
  id: 'asset-classes',
  title: 'Asset classes: stocks, bonds, cash',
  trackId: 'finance',
  topic: 'Finance',
  summary: `A two-minute orientation to the three basic things a portfolio can own, and what each one actually is. ${FINANCE_NOTE}`,
  sources: [
    {
      title: 'Introduction to Investing (Investor.gov, U.S. SEC)',
      url: 'https://www.investor.gov/introduction-investing',
      kind: 'official documentation',
    },
    {
      title:
        "Beginners' Guide to Asset Allocation, Diversification, and Rebalancing (Investor.gov, U.S. SEC)",
      url: 'https://www.investor.gov/additional-resources/general-resources/publications-research/info-sheets/beginners-guide-asset',
      kind: 'official documentation',
    },
    {
      title:
        'Principles of Corporate Finance, 2025 Release (Brealey, Myers, Allen & Edmans, McGraw Hill)',
      url: 'https://www.mheducation.com/highered/product/principles-of-corporate-finance-brealey.html',
      kind: 'canonical textbook',
    },
  ],
  cards: [
    {
      id: 'three-things',
      title: 'Three basic things to own',
      text: 'Most portfolios mix three asset classes: stocks, bonds, and cash. Allocation is just the proportions of each.',
      visual: {
        kind: 'stack',
        ariaLabel:
          'One stacked bar showing a hypothetical portfolio split into 60 percent stocks, 30 percent bonds, and 10 percent cash.',
        valueFormat: 'percent',
        bars: [
          {
            label: 'One portfolio',
            segments: [
              { label: 'Stocks', value: 0.6, tone: 'accent' },
              { label: 'Bonds', value: 0.3, tone: 'teal' },
              { label: 'Cash', value: 0.1, tone: 'dim' },
            ],
          },
        ],
        note: 'Hypothetical mix; proportions are the decision.',
      },
      sourceRefs: [
        { sourceId: 'investor-gov-introduction-investing', locator: 'Asset Allocation and Diversification' },
      ],
    },
    {
      id: 'stock-is-ownership',
      title: 'A stock is ownership',
      text: 'A share is a slice of a company: a residual claim on whatever is left after everyone else is paid. No promised payment.',
      visual: {
        kind: 'stack',
        ariaLabel:
          'Stacked bar of a hypothetical company payout order: lenders and costs are paid first, shareholders receive only the residual that remains.',
        valueFormat: 'percent',
        bars: [
          {
            label: 'Paid first',
            segments: [
              { label: 'Costs + lenders', value: 0.8, tone: 'dim' },
              { label: 'Shareholders', value: 0.2, tone: 'accent' },
            ],
          },
        ],
        note: 'Hypothetical split; the residual can be zero.',
      },
      sourceRefs: [
        { sourceId: 'brealey-principles-corporate-finance', locator: 'Ch. 1, corporations and financial markets' },
      ],
    },
    {
      id: 'bond-is-a-loan',
      title: 'A bond is a loan',
      text: 'A bond is a contract: fixed coupon payments, face value back at maturity — if the borrower does not default.',
      visual: {
        kind: 'timeline',
        ariaLabel:
          'Timeline of a hypothetical 10-year bond: coupon payments each year, then the face value returned at maturity in year 10.',
        xMax: 10,
        xLabel: 'Years',
        rows: [
          {
            label: 'Bond cash flows',
            spans: [
              { from: 0, to: 10, tone: 'teal', label: 'coupons yearly' },
            ],
            outcome: 'face back',
          },
        ],
        note: 'Contractual, subject to default risk.',
      },
      sourceRefs: [
        { sourceId: 'investor-gov-fixed-income-bonds', locator: 'coupon rate and face value' },
      ],
    },
    {
      id: 'cash-is-optionality',
      title: 'Cash is optionality',
      text: 'Cash barely moves in nominal terms and spends instantly. Its risk is quieter: inflation erodes what it buys.',
      visual: {
        kind: 'curve',
        ariaLabel:
          'Curve of $1,000 held as cash for 10 years at a hypothetical 3 percent inflation: nominal value stays $1,000 while purchasing power falls to about $744.',
        xMax: 10,
        xLabel: 'Years',
        yFormat: 'money',
        series: [
          {
            label: 'Nominal $',
            tone: 'dim',
            dashed: true,
            points: curvePoints(10, () => 1000),
          },
          {
            label: 'Purchasing power',
            tone: 'amber',
            points: curvePoints(10, (t) => 1000 / 1.03 ** t),
          },
        ],
      },
      sourceRefs: [
        { sourceId: 'federal-reserve-faqs', locator: 'inflation and purchasing power' },
        { sourceId: 'investor-gov-introduction-investing', locator: 'Savings and Short-Term Investments' },
      ],
    },
    {
      id: 'risk-reward-order',
      title: 'The historical ordering',
      text: 'Historically, stocks have carried the greatest risk and highest returns of the three; bonds sit between stocks and cash.',
      visual: {
        kind: 'bars',
        ariaLabel:
          'Qualitative bars ranking the three classes by historical risk and return: stocks highest, bonds in the middle, cash lowest. Ordering only, not measured values.',
        valueFormat: 'index',
        bars: [
          { label: 'Stocks', value: 3, tone: 'accent' },
          { label: 'Bonds', value: 2, tone: 'teal' },
          { label: 'Cash', value: 1, tone: 'dim' },
        ],
        note: 'Rank ordering from SEC guidance, not data.',
      },
      sourceRefs: [
        { sourceId: 'investor-gov-beginners-guide-allocation', locator: 'Stocks: greatest risk and highest returns' },
      ],
    },
    {
      id: 'within-class-spread',
      title: 'Classes are not uniform',
      text: 'Inside each class the spread is wide: a Treasury bill and a junk bond are both "bonds" with very different risk.',
      visual: {
        kind: 'bars',
        ariaLabel:
          'Qualitative risk ranking inside the bond class: Treasury bills lowest, investment-grade bonds higher, high-yield junk bonds highest, approaching stock-like risk.',
        valueFormat: 'index',
        bars: [
          { label: 'Treasury bill', value: 1, tone: 'teal' },
          { label: 'Invest-grade', value: 2, tone: 'amber' },
          { label: 'High-yield', value: 3, tone: 'red' },
        ],
        note: 'Rank ordering only; labels hide big spreads.',
      },
      synthesis: {
        justification:
          'Qualitative ordering synthesized from SEC fixed-income guidance on credit quality and interest-rate risk; no source publishes this exact rank chart.',
      },
    },
    {
      id: 'horizon-match',
      title: 'Horizon picks the class',
      text: 'Money needed soon cannot wait out a stock drop. Money not needed for decades can. Horizon comes before return-chasing.',
      visual: {
        kind: 'timeline',
        ariaLabel:
          'Two timelines: a goal two years away matched to cash-like holdings, and a goal thirty years away able to hold stocks through fluctuations.',
        xMax: 30,
        xLabel: 'Years',
        rows: [
          {
            label: 'Goal in 2 yrs',
            spans: [{ from: 0, to: 2, tone: 'dim', label: '' }],
            outcome: 'cash',
          },
          {
            label: 'Goal in 30 yrs',
            spans: [{ from: 0, to: 30, tone: 'accent', label: 'stocks can ride out drops' }],
            outcome: 'spend',
          },
        ],
      },
      sourceRefs: [
        { sourceId: 'investor-gov-introduction-investing', locator: 'Managing Risk: time horizon' },
      ],
    },
    {
      id: 'no-free-class',
      title: 'No class is safe, full stop',
      text: 'Stocks can crash, bonds can default or lose to rates, cash loses to inflation. "Safe" only means safe from a named risk.',
      visual: {
        kind: 'argument',
        ariaLabel:
          'Argument map: stocks carry market risk, bonds carry rate and default risk, cash carries inflation risk; therefore no asset class is safe from every risk.',
        premises: [
          { label: 'Stocks: market drops', tone: 'accent' },
          { label: 'Bonds: rates, default', tone: 'teal' },
          { label: 'Cash: inflation', tone: 'amber' },
        ],
        conclusion: { label: 'Safety is always safety from a named risk' },
      },
      synthesis: {
        justification:
          'Synthesis of the risk descriptions in SEC investor guidance for each class; the conclusion is the lesson framing, not a quoted claim.',
      },
    },
  ],
  quiz: [
    {
      id: 'q-residual-claim',
      question: 'A share of stock is best described as…',
      options: [
        'A residual ownership claim, paid after lenders and costs',
        'A loan the company must repay with interest on schedule',
        'A deposit insured against loss by a government agency',
      ],
      correct: 0,
      explanation:
        'Shareholders own what is left. That residual position is why stock returns are not promised.',
      sourceRefs: [
        { sourceId: 'brealey-principles-corporate-finance', locator: 'Ch. 1, corporations and financial markets' },
      ],
    },
    {
      id: 'q-bond-contract',
      question: 'A bond held to maturity pays its stated coupons and face value unless…',
      options: ['Stock prices fall sharply', 'The borrower defaults on it', 'Inflation rises faster'],
      correct: 1,
      explanation:
        'The payments are contractual; default is the failure mode. Inflation changes what they buy, not what is paid.',
      sourceRefs: [
        { sourceId: 'investor-gov-fixed-income-bonds', locator: 'hold to maturity: stated interest and face value' },
      ],
    },
    {
      id: 'q-cash-risk',
      question: '$1,000 cash sits untouched for 10 years at 3% inflation. Its purchasing power is roughly…',
      options: ['$1,000 — cash does not move', 'About $1,344', 'About $744'],
      correct: 2,
      explanation: '$1,000 / 1.03^10 ≈ $744 in today’s dollars. Nominal calm, real erosion.',
      sourceRefs: [
        { sourceId: 'federal-reserve-faqs', locator: 'inflation and purchasing power' },
      ],
    },
    {
      id: 'q-historical-order',
      question: 'In SEC guidance, which class has historically had the greatest risk and highest returns?',
      options: ['Cash equivalents', 'Stocks', 'Bonds'],
      correct: 1,
      explanation:
        'Stocks top both orderings historically — a statement about the past, not a promise about any future decade.',
      sourceRefs: [
        { sourceId: 'investor-gov-beginners-guide-allocation', locator: 'Stocks: greatest risk and highest returns' },
      ],
    },
    {
      id: 'q-horizon',
      question: 'Why does a two-year goal argue against holding mostly stocks?',
      options: [
        'Stocks rarely recover from sharp drops at all',
        'Stocks are restricted for goals under five years',
        'A drop may not recover before the money is needed',
      ],
      correct: 2,
      explanation:
        'The risk is timing: being forced to sell during a drop. A long horizon can wait; a short one cannot.',
      sourceRefs: [
        { sourceId: 'investor-gov-introduction-investing', locator: 'Managing Risk: time horizon' },
      ],
    },
  ],
  coverage: [
    { claim: 'Portfolios mix stocks, bonds, cash; allocation is the proportions', cardId: 'three-things', quizItemIds: [], notAssessedReason: 'Orientation framing; assessed in depth by the asset-allocation lesson quiz.' },
    { claim: 'Stock is a residual ownership claim with no promised payment', cardId: 'stock-is-ownership', quizItemIds: ['q-residual-claim'] },
    { claim: 'Bond is a loan contract: coupons plus face, subject to default', cardId: 'bond-is-a-loan', quizItemIds: ['q-bond-contract'] },
    { claim: 'Cash is nominally calm but loses purchasing power to inflation', cardId: 'cash-is-optionality', quizItemIds: ['q-cash-risk'] },
    { claim: 'Historical risk/return ordering: stocks > bonds > cash', cardId: 'risk-reward-order', quizItemIds: ['q-historical-order'] },
    { claim: 'Within-class risk spread is wide; labels hide it', cardId: 'within-class-spread', quizItemIds: [], notAssessedReason: 'Qualitative ordering; the discriminating idea (named risks) is assessed by q-cash-risk and q-bond-contract.' },
    { claim: 'Time horizon should drive class choice', cardId: 'horizon-match', quizItemIds: ['q-horizon'] },
    { claim: 'Every class carries some risk; safety is risk-specific', cardId: 'no-free-class', quizItemIds: [], notAssessedReason: 'Synthesis framing assessed indirectly across q-bond-contract, q-cash-risk, q-horizon.' },
  ],
}

export const RISK_DIVERSIFICATION_LESSON: VisualLesson = {
  id: 'risk-diversification',
  title: 'Risk and diversification',
  trackId: 'finance',
  topic: 'Finance',
  summary: `A two-minute orientation to risk as spread, correlation as the lever, and what diversification can and cannot remove. ${FINANCE_NOTE}`,
  sources: [
    {
      title: 'Asset Allocation and Diversification (Investor.gov, U.S. SEC)',
      url: 'https://www.investor.gov/introduction-investing/getting-started/asset-allocation',
      kind: 'official documentation',
    },
    {
      title:
        "Beginners' Guide to Asset Allocation, Diversification, and Rebalancing (Investor.gov, U.S. SEC)",
      url: 'https://www.investor.gov/additional-resources/general-resources/publications-research/info-sheets/beginners-guide-asset',
      kind: 'official documentation',
    },
    {
      title:
        'Principles of Corporate Finance, 2025 Release (Brealey, Myers, Allen & Edmans, McGraw Hill)',
      url: 'https://www.mheducation.com/highered/product/principles-of-corporate-finance-brealey.html',
      kind: 'canonical textbook',
    },
  ],
  cards: [
    {
      id: 'risk-is-spread',
      title: 'Risk is spread, not just loss',
      text: 'Risk here means how widely outcomes scatter — volatility. A certain small loss is low-risk; a coin flip between doubling and halving is high-risk.',
      visual: {
        kind: 'bars',
        ariaLabel:
          'Bars of hypothetical annual volatility: a calm holding at 5 percent, a typical single stock illustration at 20 percent, a wild holding at 40 percent.',
        valueFormat: 'percent',
        bars: [
          { label: 'Calm', value: 0.05, tone: 'teal' },
          { label: 'Single stock', value: 0.2, tone: 'amber' },
          { label: 'Wild', value: 0.4, tone: 'red' },
        ],
        note: 'Hypothetical volatilities, for scale only.',
      },
      sourceRefs: [
        { sourceId: 'brealey-principles-corporate-finance', locator: 'Ch. 7, risk and return' },
      ],
    },
    {
      id: 'one-basket',
      title: 'One basket, one fate',
      text: 'Hold one company and your result is that company: management, product, lawsuit, luck. Nothing offsets a bad draw.',
      visual: {
        kind: 'bars',
        ariaLabel:
          'Bars showing portfolio impact if a holding halves: a single-stock portfolio loses 50 percent; one of thirty equal holdings halving costs about 1.7 percent.',
        valueFormat: 'percent',
        bars: [
          { label: 'Only holding', value: 0.5, tone: 'red' },
          { label: '1 of 30', value: 0.5 / 30, tone: 'teal' },
        ],
        note: 'Loss if that holding halves; equal weights.',
      },
      sourceRefs: [
        { sourceId: 'investor-gov-introduction-investing', locator: 'Asset Allocation and Diversification: single company' },
      ],
    },
    {
      id: 'correlation-lever',
      title: 'Correlation is the lever',
      text: 'Two equally volatile holdings, half each: portfolio volatility depends on whether they move together. Less lockstep, less spread.',
      visual: {
        kind: 'bars',
        ariaLabel:
          'Bars of portfolio volatility for two equal holdings each 20 percent volatile: 20 percent if perfectly correlated, about 17 percent at 0.5 correlation, about 14 percent uncorrelated, 10 percent at negative 0.5.',
        valueFormat: 'percent',
        bars: [1, 0.5, 0, -0.5].map((rho) => ({
          label: `corr ${rho}`,
          value: twoAssetVolatility(0.2, rho),
          tone: 'accent' as const,
        })),
        note: 'Each holding 20% volatile, equal weights.',
      },
      synthesis: {
        justification:
          'Worked arithmetic from the two-asset portfolio variance formula (Brealey et al., Ch. 7) with stated hypothetical inputs.',
      },
    },
    {
      id: 'many-holdings',
      title: 'More holdings, less idiosyncratic risk',
      text: 'With uncorrelated equal holdings, volatility falls as 1/√n. Most of the benefit arrives early; the curve flattens fast.',
      visual: {
        kind: 'curve',
        ariaLabel:
          'Curve of portfolio volatility against number of uncorrelated equal holdings each 20 percent volatile: 20 percent at one holding, about 6 percent at ten, about 2 percent at one hundred.',
        xMax: 100,
        xLabel: 'Holdings',
        yFormat: 'percent',
        series: [
          {
            label: 'Portfolio vol',
            tone: 'accent',
            points: [1, 2, 3, 5, 10, 20, 30, 50, 100].map(
              (n) => [n, diversifiedVolatility(0.2, n)] as [number, number],
            ),
          },
        ],
      },
      synthesis: {
        justification:
          'Worked arithmetic from portfolio variance for uncorrelated equal-weight holdings (Brealey et al., Ch. 7), hypothetical inputs.',
      },
    },
    {
      id: 'two-levels',
      title: 'Diversify at two levels',
      text: 'SEC guidance: spread within each asset class and between classes. Thirty tech stocks is one bet wearing thirty tickers.',
      visual: {
        kind: 'stack',
        ariaLabel:
          'Two stacked bars: thirty stocks in one sector still one concentrated bet, versus holdings spread across sectors and asset classes.',
        valueFormat: 'percent',
        bars: [
          {
            label: 'One sector',
            segments: [{ label: 'Tech stocks', value: 1, tone: 'red' }],
          },
          {
            label: 'Spread out',
            segments: [
              { label: 'Stocks', value: 0.6, tone: 'accent' },
              { label: 'Bonds', value: 0.3, tone: 'teal' },
              { label: 'Cash', value: 0.1, tone: 'dim' },
            ],
          },
        ],
        note: 'Hypothetical mixes.',
      },
      sourceRefs: [
        { sourceId: 'investor-gov-beginners-guide-allocation', locator: 'Diversification 101: two levels' },
      ],
    },
    {
      id: 'what-remains',
      title: 'What diversification cannot remove',
      text: 'Market-wide drops hit most holdings together — correlations rise in crashes. Diversification removes company risk, not market risk.',
      visual: {
        kind: 'stack',
        ariaLabel:
          'Stacked bars of risk composition: a single stock carries market risk plus large company-specific risk; a diversified portfolio keeps mainly the market risk.',
        valueFormat: 'index',
        bars: [
          {
            label: 'Single stock',
            segments: [
              { label: 'Market risk', value: 2, tone: 'amber' },
              { label: 'Company risk', value: 3, tone: 'red' },
            ],
          },
          {
            label: 'Diversified',
            segments: [
              { label: 'Market risk', value: 2, tone: 'amber' },
              { label: 'Company risk', value: 0.3, tone: 'red' },
            ],
          },
        ],
        note: 'Schematic split, not measured values.',
      },
      sourceRefs: [
        { sourceId: 'brealey-principles-corporate-finance', locator: 'Ch. 7, diversification and market risk' },
      ],
    },
    {
      id: 'no-guarantee',
      title: 'Reduction is not a guarantee',
      text: 'Diversification can soften losses; it does not promise profit or prevent loss. A diversified portfolio can still fall hard.',
      visual: {
        kind: 'argument',
        ariaLabel:
          'Argument map: diversification spreads company-specific risk and softens single-name shocks, but market risk remains; therefore it reduces risk without guaranteeing outcomes.',
        premises: [
          { label: 'Spreads company risk', tone: 'teal' },
          { label: 'Market risk remains', tone: 'amber' },
        ],
        conclusion: { label: 'Less spread, never a promise' },
      },
      sourceRefs: [
        { sourceId: 'investor-gov-asset-allocation', locator: 'What is diversification?' },
      ],
    },
    {
      id: 'risk-you-choose',
      title: 'Choose risk you can hold',
      text: 'The right volatility is the one you will not panic-sell at the bottom. Tolerance and horizon set the budget; diversification spends it efficiently.',
      visual: {
        kind: 'bars',
        ariaLabel:
          'Bars comparing hypothetical portfolio volatility at three mixes: mostly cash about 2 percent, balanced about 10 percent, mostly stocks about 18 percent.',
        valueFormat: 'percent',
        bars: [
          { label: 'Mostly cash', value: 0.02, tone: 'dim' },
          { label: 'Balanced', value: 0.1, tone: 'teal' },
          { label: 'Mostly stocks', value: 0.18, tone: 'accent' },
        ],
        note: 'Hypothetical volatilities, for scale only.',
      },
      sourceRefs: [
        { sourceId: 'investor-gov-asset-allocation', locator: 'risk tolerance and time horizon' },
      ],
    },
  ],
  quiz: [
    {
      id: 'q-correlation-effect',
      question:
        'Two holdings are each 20% volatile, held half and half. If they are uncorrelated, portfolio volatility is about…',
      options: ['20% — averaging changes nothing', 'About 2%', 'About 14%'],
      correct: 2,
      explanation:
        '0.20 × √((1+0)/2) ≈ 14.1%. Imperfect correlation is exactly where the reduction comes from.',
      synthesis: {
        justification:
          'Worked arithmetic from the two-asset portfolio variance formula (Brealey et al., Ch. 7), hypothetical inputs.',
      },
    },
    {
      id: 'q-one-of-many',
      question: 'One of 30 equal holdings halves in value; the rest are flat. The portfolio loses about…',
      options: ['About 1.7% of the portfolio', 'About 50% of the portfolio', 'About 17% of the portfolio'],
      correct: 0,
      explanation: 'The holding is 1/30 of the portfolio, so a 50% loss there costs 50/30 ≈ 1.7% overall.',
      synthesis: {
        justification: 'Worked arithmetic on equal weights; no source states this exact example.',
      },
    },
    {
      id: 'q-what-remains',
      question: 'Diversification mainly removes which risk?',
      options: [
        'Market-wide risk hitting every holding',
        'Inflation risk eroding purchasing power',
        'Company-specific (idiosyncratic) risk',
      ],
      correct: 2,
      explanation:
        'Company shocks average out across holdings. Market-wide moves hit the whole portfolio at once.',
      sourceRefs: [
        { sourceId: 'brealey-principles-corporate-finance', locator: 'Ch. 7, diversification and market risk' },
      ],
    },
    {
      id: 'q-two-levels',
      question: 'Holding 30 stocks, all in one industry sector, is…',
      options: [
        'Fully diversified — 30 holdings is plenty of spread',
        'Not diversified in any meaningful sense at all here',
        'Diversified within a class but concentrated by sector',
      ],
      correct: 2,
      explanation:
        'SEC guidance separates within-class spread from between-class and sector spread. One sector is still one shared shock.',
      sourceRefs: [
        { sourceId: 'investor-gov-beginners-guide-allocation', locator: 'Diversification 101: two levels' },
      ],
    },
    {
      id: 'q-no-guarantee',
      question: 'A well-diversified stock portfolio in a market crash will…',
      options: [
        'Still fall, roughly with the market',
        'Be protected from loss',
        'Rise, because diversification inverts losses',
      ],
      correct: 0,
      explanation:
        'Diversification removes company risk, not market risk. It softens; it does not shield.',
      sourceRefs: [
        { sourceId: 'investor-gov-asset-allocation', locator: 'What is diversification?' },
      ],
    },
  ],
  coverage: [
    { claim: 'Risk as outcome spread (volatility), not only loss', cardId: 'risk-is-spread', quizItemIds: [], notAssessedReason: 'Definition card; applied by q-correlation-effect.' },
    { claim: 'Single holding = single fate; weight determines shock size', cardId: 'one-basket', quizItemIds: ['q-one-of-many'] },
    { claim: 'Lower correlation lowers portfolio volatility at equal weights', cardId: 'correlation-lever', quizItemIds: ['q-correlation-effect'] },
    { claim: 'Idiosyncratic volatility falls as 1/√n, flattening fast', cardId: 'many-holdings', quizItemIds: [], notAssessedReason: 'Curve-reading orientation; mechanism assessed by q-correlation-effect and q-one-of-many.' },
    { claim: 'Diversify within and between asset classes/sectors', cardId: 'two-levels', quizItemIds: ['q-two-levels'] },
    { claim: 'Market risk remains after diversification', cardId: 'what-remains', quizItemIds: ['q-what-remains'] },
    { claim: 'Diversification reduces risk without guaranteeing outcomes', cardId: 'no-guarantee', quizItemIds: ['q-no-guarantee'] },
    { claim: 'Risk budget set by tolerance and horizon', cardId: 'risk-you-choose', quizItemIds: [], notAssessedReason: 'Judgment framing, assessed in asset-classes q-horizon; no recall item would discriminate.' },
  ],
}

export const INFLATION_REAL_RETURNS_LESSON: VisualLesson = {
  id: 'inflation-real-returns',
  title: 'Inflation and real returns',
  trackId: 'finance',
  topic: 'Finance',
  summary: `A two-minute orientation to measuring returns in purchasing power, not just dollars. ${FINANCE_NOTE}`,
  sources: [
    {
      title: 'Federal Reserve Board FAQs — inflation and purchasing power',
      url: 'https://www.federalreserve.gov/faqs/economy_14419.htm',
      kind: 'official documentation',
    },
    {
      title:
        'Principles of Corporate Finance, 2025 Release (Brealey, Myers, Allen & Edmans, McGraw Hill)',
      url: 'https://www.mheducation.com/highered/product/principles-of-corporate-finance-brealey.html',
      kind: 'canonical textbook',
    },
    {
      title: 'Daily Treasury Par Yield Curve Rates (U.S. Department of the Treasury)',
      url: 'https://home.treasury.gov/resource-center/data-chart-center/interest-rates/TextView?type=daily_treasury_yield_curve',
      kind: 'official data',
    },
  ],
  cards: [
    {
      id: 'prices-compound',
      title: 'Prices compound too',
      text: 'Inflation is a general rise in prices. At a steady 3%, the price level doubles in about 23 years — the Rule of 72 in reverse.',
      visual: {
        kind: 'curve',
        ariaLabel:
          'Curve of a price index starting at 100 rising at a hypothetical steady 3 percent inflation, reaching about 203 after 24 years.',
        xMax: 24,
        xLabel: 'Years',
        yFormat: 'index',
        series: [
          {
            label: 'Price index',
            tone: 'amber',
            points: curvePoints(24, (t) => 100 * 1.03 ** t),
          },
        ],
      },
      sourceRefs: [
        { sourceId: 'federal-reserve-faqs', locator: 'what is inflation' },
      ],
    },
    {
      id: 'nominal-vs-real',
      title: 'Nominal is not real',
      text: 'Nominal return counts dollars. Real return counts purchasing power: (1 + nominal) ÷ (1 + inflation) − 1.',
      visual: {
        kind: 'bars',
        ariaLabel:
          'Bars for a hypothetical year: 5 percent nominal return, 2 percent inflation, and the resulting real return of about 2.9 percent.',
        valueFormat: 'percent',
        bars: [
          { label: 'Nominal', value: 0.05, tone: 'accent' },
          { label: 'Inflation', value: 0.02, tone: 'amber' },
          { label: 'Real', value: realReturn(0.05, 0.02), tone: 'teal' },
        ],
        note: 'Hypothetical one-year figures.',
      },
      sourceRefs: [
        { sourceId: 'brealey-principles-corporate-finance', locator: 'Ch. 2, nominal and real rates' },
      ],
    },
    {
      id: 'approximation',
      title: 'Subtraction is an approximation',
      text: 'Real ≈ nominal − inflation works when both are small. At 8% nominal and 3% inflation, exact real is 4.9%, not 5%.',
      visual: {
        kind: 'bars',
        ariaLabel:
          'Bars comparing the subtraction approximation of 5 percent real return against the exact Fisher result of about 4.9 percent at 8 percent nominal and 3 percent inflation.',
        valueFormat: 'percent',
        bars: [
          { label: 'Approx 8−3', value: 0.05, tone: 'dim' },
          { label: 'Exact', value: realReturn(0.08, 0.03), tone: 'teal' },
        ],
        note: 'Gap grows as rates rise.',
      },
      synthesis: {
        justification:
          'Worked arithmetic from the Fisher relation (Brealey et al., Ch. 2) with stated hypothetical inputs.',
      },
    },
    {
      id: 'negative-real',
      title: 'A gain can be a real loss',
      text: 'Earn 3% while prices rise 5% and the statement shows growth — purchasing power fell about 1.9%.',
      visual: {
        kind: 'curve',
        ariaLabel:
          'Two curves over 10 years from $1,000: nominal value at 3 percent reaches about $1,344 while purchasing power under 5 percent inflation falls to about $826.',
        xMax: 10,
        xLabel: 'Years',
        yFormat: 'money',
        series: [
          {
            label: 'Nominal $',
            tone: 'accent',
            points: curvePoints(10, (t) => futureValue(1000, 0.03, t)),
          },
          {
            label: 'Purchasing power',
            tone: 'red',
            points: curvePoints(10, (t) => 1000 * ((1.03 / 1.05) ** t)),
          },
        ],
      },
      synthesis: {
        justification:
          'Worked arithmetic from the Fisher relation (Brealey et al., Ch. 2) with stated hypothetical inputs.',
      },
    },
    {
      id: 'cash-drag',
      title: 'Cash drag, measured',
      text: 'Idle cash at 0% with 3% inflation keeps every dollar and loses about a quarter of its buying power in a decade.',
      visual: {
        kind: 'bars',
        ariaLabel:
          'Bars of $1,000 cash purchasing power at a hypothetical 3 percent inflation: $1,000 today, about $744 after ten years, about $554 after twenty.',
        valueFormat: 'money',
        bars: [0, 10, 20].map((t) => ({
          label: t === 0 ? 'Today' : `${t} years`,
          value: 1000 / 1.03 ** t,
          tone: 'amber' as const,
        })),
        note: 'Hypothetical steady 3% inflation.',
      },
      sourceRefs: [
        { sourceId: 'federal-reserve-faqs', locator: 'inflation and purchasing power' },
      ],
    },
    {
      id: 'borrower-lender',
      title: 'Surprise inflation redistributes',
      text: 'Unexpected inflation helps borrowers repay in cheaper dollars and hurts lenders. Expected inflation is already priced into rates.',
      visual: {
        kind: 'argument',
        ariaLabel:
          'Argument map: a fixed-rate loan repaid after surprise inflation returns cheaper dollars to the lender; therefore surprise inflation transfers purchasing power from lender to borrower.',
        premises: [
          { label: 'Fixed nominal payments', tone: 'dim' },
          { label: 'Prices jump unexpectedly', tone: 'amber' },
        ],
        conclusion: { label: 'Borrower gains, lender loses purchasing power' },
      },
      sourceRefs: [
        { sourceId: 'brealey-principles-corporate-finance', locator: 'Ch. 2, nominal and real rates' },
      ],
    },
    {
      id: 'goal-in-real-terms',
      title: 'State goals in real terms',
      text: '"Double my money in 20 years" at 3% inflation is barely ahead in purchasing power. Goals should name the real target.',
      visual: {
        kind: 'bars',
        ariaLabel:
          'Bars for $1,000 after 20 years: doubled nominally to $2,000, but worth about $1,107 in today purchasing power at a hypothetical 3 percent inflation.',
        valueFormat: 'money',
        bars: [
          { label: 'Nominal', value: 2000, tone: 'accent' },
          { label: 'Real value', value: 2000 / 1.03 ** 20, tone: 'teal' },
        ],
        note: 'Hypothetical steady 3% inflation.',
      },
      synthesis: {
        justification:
          'Worked arithmetic discounting by a stated hypothetical inflation rate; framing is the lesson synthesis.',
      },
    },
    {
      id: 'inflation-uncertain',
      title: 'Inflation itself is uncertain',
      text: 'The Fed targets 2% over the longer run, but realized inflation wanders. Real returns are only known after the fact.',
      visual: {
        kind: 'curve',
        ariaLabel:
          'Fan of price-index curves over 20 years at hypothetical steady inflation of 1, 2, and 4 percent, ending near 122, 149, and 219 from a start of 100.',
        xMax: 20,
        xLabel: 'Years',
        yFormat: 'index',
        series: [0.01, 0.02, 0.04].map((rate, i) => ({
          label: `${Math.round(rate * 100)}%/yr`,
          tone: (['dim', 'amber', 'red'] as const)[i],
          dashed: i !== 1,
          points: curvePoints(20, (t) => 100 * (1 + rate) ** t),
        })),
      },
      sourceRefs: [
        { sourceId: 'federal-reserve-faqs', locator: '2 percent longer-run inflation goal' },
      ],
    },
  ],
  quiz: [
    {
      id: 'q-real-exact',
      question: 'Nominal return 5%, inflation 2%. The exact real return is about…',
      options: ['3.0% exactly', 'About 2.9%', 'About 7%'],
      correct: 1,
      explanation: '(1.05 / 1.02) − 1 ≈ 2.94%. Subtraction (3%) is the small-rate approximation.',
      sourceRefs: [
        { sourceId: 'brealey-principles-corporate-finance', locator: 'Ch. 2, nominal and real rates' },
      ],
    },
    {
      id: 'q-negative-real',
      question: 'An account earns 3% in a year when inflation is 5%. Purchasing power…',
      options: ['Fell about 1.9% in real terms', 'Rose about 3% in real terms', 'Stayed exactly unchanged overall'],
      correct: 0,
      explanation: '(1.03 / 1.05) − 1 ≈ −1.9%. A nominal gain can be a real loss.',
      synthesis: {
        justification: 'Worked arithmetic from the Fisher relation with stated hypothetical inputs.',
      },
    },
    {
      id: 'q-price-doubling',
      question: 'At a steady 3% inflation, the price level doubles in roughly…',
      options: ['About 12 years', 'About 33 years', 'About 23 years'],
      correct: 2,
      explanation: 'Rule of 72: 72 ÷ 3 = 24, exact ln2/ln1.03 ≈ 23.4 years.',
      sourceRefs: [
        { sourceId: 'federal-reserve-faqs', locator: 'what is inflation' },
      ],
    },
    {
      id: 'q-surprise-inflation',
      question: 'Inflation comes in far above what was expected. For an existing fixed-rate loan, that…',
      options: [
        'Helps the lender, whose claim grows in real value',
        'Changes nothing real for lender or borrower either',
        'Helps the borrower, who repays in cheaper dollars',
      ],
      correct: 2,
      explanation:
        'Payments are fixed in nominal terms; surprise inflation shrinks their purchasing power.',
      sourceRefs: [
        { sourceId: 'brealey-principles-corporate-finance', locator: 'Ch. 2, nominal and real rates' },
      ],
    },
    {
      id: 'q-cash-decade',
      question: '$1,000 cash, 0% interest, 3% inflation for 10 years. Purchasing power left is about…',
      options: ['$1,000', 'About $744', 'About $970'],
      correct: 1,
      explanation: '$1,000 / 1.03^10 ≈ $744. Every dollar remains; a quarter of the buying power does not.',
      sourceRefs: [
        { sourceId: 'federal-reserve-faqs', locator: 'inflation and purchasing power' },
      ],
    },
  ],
  coverage: [
    { claim: 'Inflation compounds; price level doubles ~72/rate years', cardId: 'prices-compound', quizItemIds: ['q-price-doubling'] },
    { claim: 'Real return = (1+nominal)/(1+inflation) − 1', cardId: 'nominal-vs-real', quizItemIds: ['q-real-exact'] },
    { claim: 'Subtraction is a small-rate approximation', cardId: 'approximation', quizItemIds: [], notAssessedReason: 'Assessed indirectly by q-real-exact, whose distractor is the subtraction answer.' },
    { claim: 'Nominal gain can be a real loss', cardId: 'negative-real', quizItemIds: ['q-negative-real'] },
    { claim: 'Idle cash loses purchasing power at the inflation rate', cardId: 'cash-drag', quizItemIds: ['q-cash-decade'] },
    { claim: 'Surprise inflation transfers lender to borrower', cardId: 'borrower-lender', quizItemIds: ['q-surprise-inflation'] },
    { claim: 'Goals should be stated in real terms', cardId: 'goal-in-real-terms', quizItemIds: [], notAssessedReason: 'Framing card; computation assessed by q-cash-decade and q-negative-real.' },
    { claim: 'Inflation is uncertain around the 2% longer-run goal', cardId: 'inflation-uncertain', quizItemIds: [], notAssessedReason: 'Context card; no discriminating recall item beyond q-price-doubling.' },
  ],
}

export const INDEX_FUNDS_LESSON: VisualLesson = {
  id: 'index-funds-fee-drag',
  title: 'Index funds and fee drag',
  trackId: 'finance',
  topic: 'Finance',
  summary: `A two-minute orientation to what an index fund is, why small fees compound into large gaps, and the arithmetic behind active vs passive. ${FINANCE_NOTE}`,
  sources: [
    {
      title: 'Introduction to Investing (Investor.gov, U.S. SEC)',
      url: 'https://www.investor.gov/introduction-investing',
      kind: 'official documentation',
    },
    {
      title: 'Mutual Fund and ETF Fees and Expenses — Investor Bulletin (Investor.gov, U.S. SEC)',
      url: 'https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins/mutual-fund-and-etf-fees-and-expenses-investor-bulletin',
      kind: 'official documentation',
    },
    {
      title:
        'William F. Sharpe, "The Arithmetic of Active Management", Financial Analysts Journal 47(1), 1991 (Stanford reprint)',
      url: 'https://web.stanford.edu/~wfsharpe/art/active/active.htm',
      kind: 'peer-reviewed paper',
    },
  ],
  cards: [
    {
      id: 'index-is-a-basket',
      title: 'An index is a basket rule',
      text: 'A market index measures a defined basket of securities. An index fund holds that basket to track its return, minus costs.',
      visual: {
        kind: 'stack',
        ariaLabel:
          'Stacked bar of a hypothetical index basket: a few large companies dominate the weight, with many smaller companies making up the rest.',
        valueFormat: 'percent',
        bars: [
          {
            label: 'Index weight',
            segments: [
              { label: 'Largest few', value: 0.35, tone: 'accent' },
              { label: 'Next tier', value: 0.35, tone: 'teal' },
              { label: 'Long tail', value: 0.3, tone: 'dim' },
            ],
          },
        ],
        note: 'Hypothetical weights; cap-weighted baskets concentrate.',
      },
      sourceRefs: [
        { sourceId: 'investor-gov-introduction-investing', locator: 'Asset Allocation and Diversification: index fund' },
      ],
    },
    {
      id: 'expense-ratio',
      title: 'The expense ratio',
      text: 'Total annual operating expenses, as a percent of fund assets, paid out of the fund itself — in good years and bad.',
      visual: {
        kind: 'bars',
        ariaLabel:
          'Bars of annual cost on a hypothetical $10,000 fund holding at expense ratios of 0.05, 0.5, and 1 percent: $5, $50, and $100 a year.',
        valueFormat: 'money',
        bars: [0.0005, 0.005, 0.01].map((fee) => ({
          label: `${fee * 100}%/yr`,
          value: 10000 * fee,
          tone: 'amber' as const,
        })),
        note: 'On a hypothetical $10,000 holding.',
      },
      sourceRefs: [
        { sourceId: 'investor-gov-fund-fees', locator: 'expense ratio; paid out of fund assets' },
      ],
    },
    {
      id: 'fees-compound',
      title: 'Fees compound against you',
      text: 'Same hypothetical 6% gross return, 30 years: a 1% fee ends about $13,400 behind a 0.05% fee on $10,000.',
      visual: {
        kind: 'bars',
        ariaLabel:
          'Bars of $10,000 after 30 years at a hypothetical 6 percent gross return with fees of 0.05, 0.5, and 1 percent: about $56,628, $49,840, and $43,219.',
        valueFormat: 'money',
        bars: [0.0005, 0.005, 0.01].map((fee) => ({
          label: `fee ${fee * 100}%`,
          value: feeDragValue(10000, 0.06, fee, 30),
          tone: 'accent' as const,
        })),
        note: 'Hypothetical constant 6% gross return.',
      },
      synthesis: {
        justification:
          'Worked arithmetic compounding a stated hypothetical gross return minus fee; SEC guidance states the direction, not these figures.',
      },
    },
    {
      id: 'sharpe-arithmetic',
      title: "Sharpe's arithmetic",
      text: 'Before costs, the average actively managed dollar must earn the market return — passive holds the market, so active in aggregate is the market.',
      visual: {
        kind: 'argument',
        ariaLabel:
          'Argument map: passive investors hold the market in market proportions and everyone else is active by definition; therefore before costs the average active dollar earns the market return.',
        premises: [
          { label: 'Passive = market weights', tone: 'teal' },
          { label: 'Active = everyone else', tone: 'amber' },
        ],
        conclusion: { label: 'Average active dollar = market, before costs' },
      },
      sourceRefs: [
        { sourceId: 'sharpe-arithmetic-active-management', locator: 'assertions (1) and (2); definitions' },
      ],
    },
    {
      id: 'after-costs',
      title: 'After costs, arithmetic bites',
      text: 'If active costs more than passive, the average active dollar must trail after costs. Some managers win; the average cannot.',
      visual: {
        kind: 'bars',
        ariaLabel:
          'Bars of a hypothetical 6 percent market return minus costs: passive at 0.05 percent cost nets 5.95 percent, average active at 1 percent cost nets 5 percent.',
        valueFormat: 'percent',
        bars: [
          { label: 'Passive net', value: 0.06 - 0.0005, tone: 'teal' },
          { label: 'Active net', value: 0.06 - 0.01, tone: 'amber' },
        ],
        note: 'Hypothetical 6% market return before costs.',
      },
      sourceRefs: [
        { sourceId: 'sharpe-arithmetic-active-management', locator: 'assertion (2): after costs' },
      ],
    },
    {
      id: 'tracking-difference',
      title: 'Tracking is not identity',
      text: 'The index itself has no costs; the fund does. Fees, trading, and sampling make fund return trail the index slightly.',
      visual: {
        kind: 'curve',
        ariaLabel:
          'Two nearly overlapping curves over 30 years from $10,000 at a hypothetical 6 percent: the index ends near $57,435 and a fund charging 0.05 percent ends near $56,628.',
        xMax: 30,
        xLabel: 'Years',
        yFormat: 'money',
        series: [
          {
            label: 'Index (no costs)',
            tone: 'dim',
            dashed: true,
            points: curvePoints(30, (t) => futureValue(10000, 0.06, t)),
          },
          {
            label: 'Fund, 0.05% fee',
            tone: 'accent',
            points: curvePoints(30, (t) => feeDragValue(10000, 0.06, 0.0005, t)),
          },
        ],
      },
      sourceRefs: [
        { sourceId: 'investor-gov-fund-fees', locator: 'fees and expenses reduce returns' },
      ],
    },
    {
      id: 'costs-beyond-ratio',
      title: 'Costs beyond the ratio',
      text: 'The expense ratio excludes trading costs inside the fund, spreads, and taxes. "Zero fee" marketing rarely means zero cost.',
      visual: {
        kind: 'stack',
        ariaLabel:
          'Stacked bar of total cost layers: expense ratio, internal trading costs, bid-ask spread, and taxes stacked beyond the headline fee.',
        valueFormat: 'index',
        bars: [
          {
            label: 'Total cost',
            segments: [
              { label: 'Expense ratio', value: 2, tone: 'amber' },
              { label: 'Trading', value: 1, tone: 'red' },
              { label: 'Spread + tax', value: 1, tone: 'dim' },
            ],
          },
        ],
        note: 'Schematic layers, not measured values.',
      },
      sourceRefs: [
        { sourceId: 'investor-gov-fund-fees', locator: 'costs not in the expense ratio; zero-expense funds' },
      ],
    },
    {
      id: 'index-choice-remains',
      title: 'Choosing an index is still a choice',
      text: 'A single-country stock index is still one asset class, one country, cap-weighted toward its giants. Indexing ≠ total diversification.',
      visual: {
        kind: 'argument',
        ariaLabel:
          'Argument map: an index fund faithfully tracks its chosen basket, and the basket choice fixes asset class, country, and concentration; therefore indexing does not by itself diversify everything.',
        premises: [
          { label: 'Fund tracks its basket', tone: 'teal' },
          { label: 'Basket = one class/country', tone: 'amber' },
        ],
        conclusion: { label: 'The allocation decision remains yours' },
      },
      synthesis: {
        justification:
          'Synthesis of SEC index-fund definition with the diversification two-levels guidance; conclusion is lesson framing.',
      },
    },
  ],
  quiz: [
    {
      id: 'q-expense-ratio',
      question: 'A fund’s expense ratio is…',
      options: [
        'A performance fee charged in profitable years for the fund',
        'Annual operating expenses as a percent of fund assets',
        'The manager\'s bonus rate, paid out of fund profits',
      ],
      correct: 1,
      explanation:
        'It is deducted from fund assets continuously, so it applies in down years too.',
      sourceRefs: [
        { sourceId: 'investor-gov-fund-fees', locator: 'expense ratio; paid out of fund assets' },
      ],
    },
    {
      id: 'q-fee-gap',
      question:
        '$10,000, hypothetical 6% gross, 30 years. A 1% fee vs a 0.05% fee ends roughly how far behind?',
      options: ['About $13,400', 'About $950 — 0.95% of the deposit', 'About $134,000'],
      correct: 0,
      explanation:
        'About $43,219 vs $56,628. The fee compounds: each year it also removes money that would have grown.',
      synthesis: {
        justification: 'Worked arithmetic compounding stated hypothetical return minus fee.',
      },
    },
    {
      id: 'q-sharpe-average',
      question: "Sharpe's arithmetic says the average actively managed dollar, after higher costs, must…",
      options: [
        'Trail the average passive dollar',
        'Beat the average passive dollar',
        'Exactly match it after all costs',
      ],
      correct: 0,
      explanation:
        'Before costs the averages are equal by identity; higher active costs then force the after-cost average below.',
      sourceRefs: [
        { sourceId: 'sharpe-arithmetic-active-management', locator: 'assertions (1) and (2)' },
      ],
    },
    {
      id: 'q-some-managers',
      question: 'Does Sharpe’s arithmetic prove no active manager can beat an index fund?',
      options: [
        'Yes — Sharpe\'s identity makes it impossible in principle',
        'Yes, unless the active managers charge zero fees at all',
        'No — it constrains the average dollar, not every manager',
      ],
      correct: 2,
      explanation:
        'Sharpe is explicit: some managers can win; they must manage a minority of active dollars.',
      sourceRefs: [
        { sourceId: 'sharpe-arithmetic-active-management', locator: 'some active managers can beat passive' },
      ],
    },
    {
      id: 'q-index-diversification',
      question: 'Buying one single-country stock index fund gives you…',
      options: [
        'Complete diversification across asset classes and countries',
        'No real diversification, since it is a single fund',
        'Broad diversification inside that one basket of stocks',
      ],
      correct: 2,
      explanation:
        'The fund diversifies within its basket. Asset class, country, and cap-weight concentration remain your choices.',
      synthesis: {
        justification:
          'Synthesis of SEC index-fund definition with diversification two-levels guidance.',
      },
    },
  ],
  coverage: [
    { claim: 'Index = defined basket; index fund tracks it minus costs', cardId: 'index-is-a-basket', quizItemIds: ['q-index-diversification'] },
    { claim: 'Expense ratio: annual % of assets, paid from fund always', cardId: 'expense-ratio', quizItemIds: ['q-expense-ratio'] },
    { claim: 'Fees compound into large terminal gaps', cardId: 'fees-compound', quizItemIds: ['q-fee-gap'] },
    { claim: 'Before costs, average active dollar = market return', cardId: 'sharpe-arithmetic', quizItemIds: ['q-sharpe-average'] },
    { claim: 'After higher costs, average active trails; some can still win', cardId: 'after-costs', quizItemIds: ['q-sharpe-average', 'q-some-managers'] },
    { claim: 'Fund trails its index by costs (tracking difference)', cardId: 'tracking-difference', quizItemIds: [], notAssessedReason: 'Mechanism assessed by q-expense-ratio and q-fee-gap.' },
    { claim: 'Total cost exceeds expense ratio (trading, spread, tax)', cardId: 'costs-beyond-ratio', quizItemIds: [], notAssessedReason: 'Orientation list; no discriminating misconception beyond q-expense-ratio.' },
    { claim: 'Index choice leaves allocation/concentration decisions', cardId: 'index-choice-remains', quizItemIds: ['q-index-diversification'] },
  ],
}

export const EFFICIENT_MARKETS_LESSON: VisualLesson = {
  id: 'efficient-markets',
  title: 'Efficient markets, honestly',
  trackId: 'finance',
  topic: 'Finance',
  summary: `A two-minute orientation to what market efficiency claims, what it does not, and why it is hard to test. ${FINANCE_NOTE}`,
  sources: [
    {
      title:
        'Eugene F. Fama, "Efficient Capital Markets: A Review of Theory and Empirical Work", Journal of Finance 25(2), 1970',
      url: 'https://doi.org/10.1111/j.1540-6261.1970.tb00518.x',
      kind: 'peer-reviewed paper',
    },
    {
      title:
        'Eugene F. Fama, "Efficient Capital Markets: II", Journal of Finance 46(5), 1991',
      url: 'https://onlinelibrary.wiley.com/doi/full/10.1111/j.1540-6261.1991.tb04636.x',
      kind: 'peer-reviewed paper',
    },
    {
      title:
        'Principles of Corporate Finance, 2025 Release (Brealey, Myers, Allen & Edmans, McGraw Hill)',
      url: 'https://www.mheducation.com/highered/product/principles-of-corporate-finance-brealey.html',
      kind: 'canonical textbook',
    },
  ],
  cards: [
    {
      id: 'price-reflects-info',
      title: 'The claim: prices reflect information',
      text: 'Fama’s hypothesis: security prices fully reflect available information. News moves prices because traders compete to act on it first.',
      visual: {
        kind: 'argument',
        ariaLabel:
          'Argument map: traders compete to profit from information and their trades move prices; therefore prices tend to reflect available information.',
        premises: [
          { label: 'Traders chase profit', tone: 'accent' },
          { label: 'Trades move prices', tone: 'teal' },
        ],
        conclusion: { label: 'Prices reflect available information' },
      },
      sourceRefs: [
        { sourceId: 'fama-efficient-capital-markets-1991', locator: '§I, The Theme' },
      ],
    },
    {
      id: 'three-forms',
      title: 'Three nested information sets',
      text: 'Weak form: past prices. Semi-strong: all public information. Strong: even private information. Each form contains the last.',
      visual: {
        kind: 'stack',
        ariaLabel:
          'Stacked bar of nested information sets: past prices inside public information inside all information including private.',
        valueFormat: 'index',
        bars: [
          {
            label: 'Information',
            segments: [
              { label: 'Past prices', value: 1, tone: 'dim' },
              { label: 'Public info', value: 1, tone: 'teal' },
              { label: 'Private info', value: 1, tone: 'red' },
            ],
          },
        ],
        note: 'Weak ⊂ semi-strong ⊂ strong form.',
      },
      sourceRefs: [
        { sourceId: 'fama-efficient-capital-markets-1970', locator: 'weak, semi-strong, strong form tests' },
      ],
    },
    {
      id: 'event-adjustment',
      title: 'News lands fast',
      text: 'Event studies find prices adjust to public announcements quickly, mostly before or at the announcement — little drift left to harvest.',
      visual: {
        kind: 'curve',
        ariaLabel:
          'Schematic price path around a public announcement: price jumps at the announcement and then moves sideways, with no predictable drift afterward.',
        xMax: 10,
        xLabel: 'Days',
        yFormat: 'index',
        series: [
          {
            label: 'Price (schematic)',
            tone: 'accent',
            points: [
              [0, 100],
              [4, 100],
              [5, 108],
              [6, 108.4],
              [10, 108.2],
            ],
          },
        ],
      },
      sourceRefs: [
        { sourceId: 'fama-efficient-capital-markets-1991', locator: 'event studies' },
      ],
    },
    {
      id: 'costs-limit',
      title: 'Perfect efficiency is impossible',
      text: 'Gathering information costs money. Prices can only reflect information to the point where acting on it still pays its costs.',
      visual: {
        kind: 'argument',
        ariaLabel:
          'Argument map: information and trading cost money, and nobody pays costs for zero expected gain; therefore prices reflect information only up to marginal cost.',
        premises: [
          { label: 'Information costs money', tone: 'amber' },
          { label: 'No gain, no research', tone: 'dim' },
        ],
        conclusion: { label: 'Efficiency stops at marginal cost' },
      },
      sourceRefs: [
        { sourceId: 'fama-efficient-capital-markets-1991', locator: '§I, weaker version (Jensen 1978)' },
      ],
    },
    {
      id: 'joint-hypothesis',
      title: 'The joint-hypothesis problem',
      text: 'Efficiency alone is untestable: every test also assumes a model of correct prices. An anomaly may indict either one.',
      visual: {
        kind: 'argument',
        ariaLabel:
          'Argument map: a test of efficiency needs a pricing model to define correct prices, and anomalous returns can blame the model or the market; therefore efficiency is only tested jointly.',
        premises: [
          { label: 'Tests need a price model', tone: 'accent' },
          { label: 'Anomaly: model or market?', tone: 'amber' },
        ],
        conclusion: { label: 'Efficiency is tested jointly, never alone' },
      },
      sourceRefs: [
        { sourceId: 'fama-efficient-capital-markets-1991', locator: '§I, joint-hypothesis problem' },
      ],
    },
    {
      id: 'private-info',
      title: 'Private information exists',
      text: 'Strong form fails: corporate insiders demonstrably trade on information not in prices. Evidence on professional managers is murkier.',
      visual: {
        kind: 'bars',
        ariaLabel:
          'Qualitative bars of evidence strength: insider private information clearly supported, professional manager private information murky and contested.',
        valueFormat: 'index',
        bars: [
          { label: 'Insiders', value: 3, tone: 'red' },
          { label: 'Managers', value: 1, tone: 'dim' },
        ],
        note: 'Evidence-strength ranking per Fama 1991.',
      },
      sourceRefs: [
        { sourceId: 'fama-efficient-capital-markets-1991', locator: 'tests for private information' },
      ],
    },
    {
      id: 'not-always-right',
      title: 'Efficient ≠ price is "right"',
      text: 'Efficiency is about information in prices, not prices matching some true value. Bubbles and crashes do not by themselves refute it.',
      visual: {
        kind: 'argument',
        ariaLabel:
          'Argument map: efficiency claims information is reflected in price, not that price equals fundamental value; therefore a crash alone does not refute efficiency.',
        premises: [
          { label: 'Claim: info in prices', tone: 'teal' },
          { label: 'Not claimed: price = truth', tone: 'amber' },
        ],
        conclusion: { label: 'A crash alone refutes nothing' },
      },
      synthesis: {
        justification:
          'Synthesis distinguishing Fama 1991 information-reflection claim from fundamental-value correctness; framing is lesson synthesis.',
      },
    },
    {
      id: 'practical-upshot',
      title: 'The practical upshot',
      text: 'Beating the market after costs, persistently, is hard because competitors already priced the obvious. Hard is not impossible — costs decide.',
      visual: {
        kind: 'bars',
        ariaLabel:
          'Bars of a hypothetical gross edge of 1 percent against research and trading costs of 0.4 and 0.8 percent, leaving a thin net edge.',
        valueFormat: 'percent',
        bars: [
          { label: 'Gross edge', value: 0.01, tone: 'teal' },
          { label: 'Costs', value: 0.008, tone: 'red' },
          { label: 'Net edge', value: 0.002, tone: 'accent' },
        ],
        note: 'Hypothetical edge and costs.',
      },
      synthesis: {
        justification:
          'Illustrative arithmetic applying the Fama 1991 marginal-cost version of efficiency; figures are hypothetical.',
      },
    },
  ],
  quiz: [
    {
      id: 'q-three-forms',
      question: 'Semi-strong form efficiency says prices reflect…',
      options: [
        'All public information',
        'Only past prices',
        'Even private insider information',
      ],
      correct: 0,
      explanation:
        'Weak = past prices, semi-strong = public information, strong = everything including private.',
      sourceRefs: [
        { sourceId: 'fama-efficient-capital-markets-1970', locator: 'weak, semi-strong, strong form tests' },
      ],
    },
    {
      id: 'q-joint-hypothesis',
      question: 'A study finds returns a pricing model cannot explain. The joint-hypothesis problem says…',
      options: [
        'Market efficiency stands disproven by the anomaly alone',
        'The return data behind the study must be faulty somehow',
        'Either markets are inefficient or the pricing model is wrong',
      ],
      correct: 2,
      explanation:
        'Efficiency is only testable jointly with a model of correct prices, so anomalies indict the pair.',
      sourceRefs: [
        { sourceId: 'fama-efficient-capital-markets-1991', locator: '§I, joint-hypothesis problem' },
      ],
    },
    {
      id: 'q-costs-limit',
      question: 'Why can prices never reflect information perfectly?',
      options: [
        'Traders are too irrational to price information correctly in markets',
        'Costly information stops reflection where acting stops paying',
        'Exchanges close overnight, so prices lag the news by a full day',
      ],
      correct: 1,
      explanation:
        'Fama’s weaker, economically sensible version: reflection up to marginal benefit equals marginal cost.',
      sourceRefs: [
        { sourceId: 'fama-efficient-capital-markets-1991', locator: '§I, weaker version (Jensen 1978)' },
      ],
    },
    {
      id: 'q-strong-form',
      question: 'Evidence on strong-form efficiency (private information in prices) shows…',
      options: [
        'It holds fully — private information is already in prices',
        'Insiders clearly hold unreflected information; managers, murkier',
        'Nobody actually holds private information worth trading on',
      ],
      correct: 1,
      explanation: 'That is Fama’s 1991 summary of the private-information tests.',
      sourceRefs: [
        { sourceId: 'fama-efficient-capital-markets-1991', locator: 'tests for private information' },
      ],
    },
    {
      id: 'q-efficient-not-right',
      question: 'A market crash, by itself, shows that…',
      options: [
        'Markets must be inefficient for prices to fall that far that fast',
        'Neither — efficiency is about information, not price correctness',
        'Prices were simply wrong before the crash revealed the error to all',
      ],
      correct: 1,
      explanation:
        'Bad news efficiently reflected also produces crashes. The claim and the crash are compatible.',
      synthesis: {
        justification:
          'Synthesis distinguishing Fama 1991 information-reflection claim from fundamental-value correctness.',
      },
    },
  ],
  coverage: [
    { claim: 'Efficiency claim: prices reflect available information', cardId: 'price-reflects-info', quizItemIds: ['q-three-forms'] },
    { claim: 'Weak/semi-strong/strong are nested information sets', cardId: 'three-forms', quizItemIds: ['q-three-forms'] },
    { claim: 'Prices adjust quickly to public announcements', cardId: 'event-adjustment', quizItemIds: [], notAssessedReason: 'Schematic card; claim assessed via q-three-forms semi-strong definition.' },
    { claim: 'Costs bound how far reflection goes', cardId: 'costs-limit', quizItemIds: ['q-costs-limit'] },
    { claim: 'Joint-hypothesis: efficiency untestable alone', cardId: 'joint-hypothesis', quizItemIds: ['q-joint-hypothesis'] },
    { claim: 'Strong form fails for insiders; manager evidence murky', cardId: 'private-info', quizItemIds: ['q-strong-form'] },
    { claim: 'Efficient does not mean price equals true value', cardId: 'not-always-right', quizItemIds: ['q-efficient-not-right'] },
    { claim: 'Persistent after-cost outperformance is hard, not impossible', cardId: 'practical-upshot', quizItemIds: [], notAssessedReason: 'Synthesis upshot; assessed by index-funds q-sharpe-average in the same track.' },
  ],
}

export const BONDS_LESSON: VisualLesson = {
  id: 'bonds-interest-rates',
  title: 'Bonds and interest rates',
  trackId: 'finance',
  topic: 'Finance',
  summary: `A two-minute orientation to the price–yield seesaw, maturity sensitivity, and the yield curve. ${FINANCE_NOTE}`,
  sources: [
    {
      title:
        'Investor Bulletin: Fixed Income Investments — When Interest Rates Go Up, Prices of Fixed-Rate Bonds Fall (Investor.gov, U.S. SEC)',
      url: 'https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins-86',
      kind: 'official documentation',
    },
    {
      title:
        'Principles of Corporate Finance, 2025 Release (Brealey, Myers, Allen & Edmans, McGraw Hill)',
      url: 'https://www.mheducation.com/highered/product/principles-of-corporate-finance-brealey.html',
      kind: 'canonical textbook',
    },
    {
      title: 'Daily Treasury Par Yield Curve Rates (U.S. Department of the Treasury)',
      url: 'https://home.treasury.gov/resource-center/data-chart-center/interest-rates/TextView?type=daily_treasury_yield_curve',
      kind: 'official data',
    },
  ],
  cards: [
    {
      id: 'price-is-present-value',
      title: 'Price is discounted cash flows',
      text: 'A bond’s price is its coupons plus face value, discounted at the market yield. Change the yield, change the price.',
      visual: {
        kind: 'timeline',
        ariaLabel:
          'Timeline of a hypothetical 10-year bond paying 40 dollar annual coupons on 1,000 dollar face, discounted back to a price today.',
        xMax: 10,
        xLabel: 'Years',
        rows: [
          {
            label: '$40/yr coupons',
            spans: [{ from: 0, to: 10, tone: 'teal', label: 'coupons' }],
            outcome: '$1,000',
          },
        ],
        note: 'Hypothetical 4% coupon, $1,000 face.',
      },
      sourceRefs: [
        { sourceId: 'brealey-principles-corporate-finance', locator: 'Ch. 3, valuing bonds' },
      ],
    },
    {
      id: 'seesaw',
      title: 'The price–yield seesaw',
      text: 'Market rates up, existing bond prices down — and vice versa. The coupon never changes; the price does the adjusting.',
      visual: {
        kind: 'bars',
        ariaLabel:
          'Bars of price for a hypothetical 10-year 4 percent coupon bond at market yields of 2, 3, 4, 5, and 6 percent: about $1,180, $1,085, $1,000, $923, and $853.',
        valueFormat: 'money',
        bars: [0.02, 0.03, 0.04, 0.05, 0.06].map((y) => ({
          label: `yield ${Math.round(y * 100)}%`,
          value: bondPrice(0.04, y, 10),
          tone: 'accent' as const,
        })),
        note: 'Hypothetical 10-yr, 4% coupon, annual pay.',
      },
      sourceRefs: [
        { sourceId: 'investor-gov-fixed-income-bonds', locator: 'market rates and bond prices move opposite' },
      ],
    },
    {
      id: 'coupon-vs-yield',
      title: 'Coupon is not yield',
      text: 'Coupon is fixed by contract. Yield to maturity is what a buyer at today’s price earns if held to maturity.',
      visual: {
        kind: 'bars',
        ariaLabel:
          'Bars comparing a fixed 4 percent coupon against yield to maturity at three prices: buying below face yields above 4 percent, at face exactly 4, above face below 4.',
        valueFormat: 'percent',
        bars: [
          { label: 'Coupon', value: 0.04, tone: 'dim' },
          { label: 'Yield @ $923', value: 0.05, tone: 'teal' },
          { label: 'Yield @$1,085', value: 0.03, tone: 'amber' },
        ],
        note: 'Same bond, three purchase prices.',
      },
      sourceRefs: [
        { sourceId: 'investor-gov-fixed-income-bonds', locator: 'yield to maturity if held to maturity' },
      ],
    },
    {
      id: 'maturity-sensitivity',
      title: 'Longer maturity, bigger swings',
      text: 'Same 1-point yield rise: a 2-year bond loses about 2%, a 10-year about 8%, a 30-year about 15%.',
      visual: {
        kind: 'bars',
        ariaLabel:
          'Bars of price after yields rise from 4 to 5 percent for 4 percent coupon bonds: 2-year about $981, 10-year about $923, 30-year about $846, from $1,000 face.',
        valueFormat: 'money',
        bars: [2, 10, 30].map((n) => ({
          label: `${n}-year`,
          value: bondPrice(0.04, 0.05, n),
          tone: 'red' as const,
        })),
        note: 'Yield 4% → 5%; hypothetical 4% coupons.',
      },
      sourceRefs: [
        { sourceId: 'investor-gov-fixed-income-bonds', locator: 'longer maturity, higher interest rate risk' },
      ],
    },
    {
      id: 'coupon-cushion',
      title: 'Higher coupons cushion',
      text: 'Bigger coupons return cash sooner, so price swings less when yields move. Low-coupon long bonds are the twitchiest.',
      visual: {
        kind: 'bars',
        ariaLabel:
          'Bars of 10-year bond prices after yields rise one point: a 2 percent coupon bond falls further than a 6 percent coupon bond from their starting prices.',
        valueFormat: 'money',
        bars: [
          { label: '2% coupon', value: bondPrice(0.02, 0.03, 10), tone: 'red' },
          { label: '6% coupon', value: bondPrice(0.06, 0.07, 10), tone: 'teal' },
        ],
        note: 'Each priced at par before a 1-pt rise.',
      },
      sourceRefs: [
        { sourceId: 'investor-gov-fixed-income-bonds', locator: 'lower coupon, higher interest rate risk' },
      ],
    },
    {
      id: 'yield-curve',
      title: 'The yield curve',
      text: 'Plot yield against maturity and you get the yield curve. Its shape mixes rate expectations with compensation for locking money up.',
      visual: {
        kind: 'curve',
        ariaLabel:
          'Schematic yield curves: an upward-sloping curve from 3 percent short-term to 5 percent long-term, and a flat curve at 4 percent.',
        xMax: 30,
        xLabel: 'Maturity',
        yFormat: 'percent',
        series: [
          {
            label: 'Upward (schematic)',
            tone: 'accent',
            points: [
              [0, 0.03],
              [2, 0.036],
              [10, 0.046],
              [30, 0.05],
            ],
          },
          {
            label: 'Flat (schematic)',
            tone: 'dim',
            dashed: true,
            points: [
              [0, 0.04],
              [30, 0.04],
            ],
          },
        ],
      },
      sourceRefs: [
        { sourceId: 'treasury-daily-par-yield-curve', locator: 'daily par yield curve rates by maturity' },
      ],
    },
    {
      id: 'hold-to-maturity',
      title: 'Holding to maturity',
      text: 'Price swings only bite if you sell early. Hold to maturity and you receive the stated coupons and face — default aside.',
      visual: {
        kind: 'argument',
        ariaLabel:
          'Argument map: contractual coupons and face are paid at maturity regardless of interim prices, barring default; therefore interim price swings matter only if you sell early.',
        premises: [
          { label: 'Contract pays at maturity', tone: 'teal' },
          { label: 'Interim price floats', tone: 'amber' },
        ],
        conclusion: { label: 'Swings bite only if you sell early' },
      },
      sourceRefs: [
        { sourceId: 'investor-gov-fixed-income-bonds', locator: 'hold to maturity: stated interest and face value' },
      ],
    },
    {
      id: 'other-risks',
      title: 'Rates are not the only risk',
      text: 'Credit risk (default), inflation risk (fixed payments shrink in real terms), and reinvestment risk ride along with every bond.',
      visual: {
        kind: 'stack',
        ariaLabel:
          'Stacked bar of bond risk layers: interest-rate risk, credit risk, and inflation risk combined in one holding.',
        valueFormat: 'index',
        bars: [
          {
            label: 'Bond risks',
            segments: [
              { label: 'Rate risk', value: 2, tone: 'amber' },
              { label: 'Credit risk', value: 1, tone: 'red' },
              { label: 'Inflation risk', value: 1, tone: 'dim' },
            ],
          },
        ],
        note: 'Schematic layers, not measured values.',
      },
      synthesis: {
        justification:
          'Synthesis of SEC fixed-income risk descriptions across its bond bulletins; layer sizes are schematic.',
      },
    },
  ],
  quiz: [
    {
      id: 'q-seesaw',
      question: 'Market yields rise from 4% to 5%. A 10-year bond with a 4% coupon now prices at about…',
      options: ['$1,085 — above face', '$1,000 — unchanged', '$923 — below face'],
      correct: 2,
      explanation:
        'New bonds pay 5%, so the old 4% bond must discount to compete: about $923 per $1,000 face.',
      synthesis: {
        justification: 'Worked present-value arithmetic (Brealey et al., Ch. 3), hypothetical inputs.',
      },
    },
    {
      id: 'q-coupon-vs-yield',
      question: 'You buy that bond at $923 and hold to maturity. Your yield to maturity is…',
      options: ['4% — exactly the stated coupon rate', '5% — above the stated coupon rate', 'Below 4% — under the coupon rate'],
      correct: 1,
      explanation:
        'Yield reflects purchase price: discount to face plus coupons earns 5%, even though the coupon stays 4%.',
      sourceRefs: [
        { sourceId: 'investor-gov-fixed-income-bonds', locator: 'yield to maturity if held to maturity' },
      ],
    },
    {
      id: 'q-maturity-swing',
      question: 'Yields rise one point. Which bond’s price falls most?',
      options: ['2-year, high coupon', '10-year, mid coupon', '30-year, low coupon'],
      correct: 2,
      explanation:
        'Longer maturity and lower coupons push cash flows further out, so discounting hits harder.',
      sourceRefs: [
        { sourceId: 'investor-gov-fixed-income-bonds', locator: 'maturity and coupon effects on interest rate risk' },
      ],
    },
    {
      id: 'q-hold-maturity',
      question: 'A government bond’s market price falls below face. The government guarantee covers…',
      options: [
        'The market price whenever you choose to sell it',
        'Coupons and face value at maturity, not interim price',
        'Protection of purchasing power against rising inflation',
      ],
      correct: 1,
      explanation:
        'SEC guidance is explicit: the guarantee is payment at maturity, not resale value before it.',
      sourceRefs: [
        { sourceId: 'investor-gov-fixed-income-bonds', locator: 'government guarantee does not cover market price' },
      ],
    },
    {
      id: 'q-yield-curve',
      question: 'A yield curve plots…',
      options: [
        'Bond prices plotted across calendar time',
        'Yield against maturity at a point in time',
        'Inflation plotted against economic growth',
      ],
      correct: 1,
      explanation:
        'One curve, one date: par yields read across maturities, as Treasury publishes daily.',
      sourceRefs: [
        { sourceId: 'treasury-daily-par-yield-curve', locator: 'daily par yield curve rates by maturity' },
      ],
    },
  ],
  coverage: [
    { claim: 'Bond price = discounted coupons + face', cardId: 'price-is-present-value', quizItemIds: ['q-seesaw'] },
    { claim: 'Price and yield move in opposite directions', cardId: 'seesaw', quizItemIds: ['q-seesaw'] },
    { claim: 'Coupon fixed; yield depends on purchase price', cardId: 'coupon-vs-yield', quizItemIds: ['q-coupon-vs-yield'] },
    { claim: 'Longer maturity means larger price swings', cardId: 'maturity-sensitivity', quizItemIds: ['q-maturity-swing'] },
    { claim: 'Higher coupons cushion rate sensitivity', cardId: 'coupon-cushion', quizItemIds: ['q-maturity-swing'] },
    { claim: 'Yield curve: yield vs maturity, shape mixes expectations/premium', cardId: 'yield-curve', quizItemIds: ['q-yield-curve'] },
    { claim: 'Hold to maturity: stated payments, interim price aside', cardId: 'hold-to-maturity', quizItemIds: ['q-hold-maturity'] },
    { claim: 'Credit, inflation, reinvestment risks accompany bonds', cardId: 'other-risks', quizItemIds: [], notAssessedReason: 'Orientation list; default assessed in asset-classes q-bond-contract.' },
  ],
}

export const ALLOCATION_LESSON: VisualLesson = {
  id: 'asset-allocation-rebalancing',
  title: 'Asset allocation and rebalancing',
  trackId: 'finance',
  topic: 'Finance',
  summary: `A two-minute orientation to choosing a mix, watching it drift, and restoring it on purpose. ${FINANCE_NOTE}`,
  sources: [
    {
      title: 'Asset Allocation and Diversification (Investor.gov, U.S. SEC)',
      url: 'https://www.investor.gov/introduction-investing/getting-started/asset-allocation',
      kind: 'official documentation',
    },
    {
      title:
        "Beginners' Guide to Asset Allocation, Diversification, and Rebalancing (Investor.gov, U.S. SEC)",
      url: 'https://www.investor.gov/additional-resources/general-resources/publications-research/info-sheets/beginners-guide-asset',
      kind: 'official documentation',
    },
    {
      title: 'Introduction to Investing (Investor.gov, U.S. SEC)',
      url: 'https://www.investor.gov/introduction-investing',
      kind: 'official documentation',
    },
  ],
  cards: [
    {
      id: 'allocation-is-policy',
      title: 'Allocation is a policy',
      text: 'Asset allocation is the target mix across classes — a policy chosen from horizon and risk tolerance, before markets move.',
      visual: {
        kind: 'stack',
        ariaLabel:
          'Two stacked bars of hypothetical target mixes: a growth mix of 80 percent stocks and 20 percent bonds, and a conservative mix of 40 percent stocks, 50 percent bonds, 10 percent cash.',
        valueFormat: 'percent',
        bars: [
          {
            label: 'Growth mix',
            segments: [
              { label: 'Stocks', value: 0.8, tone: 'accent' },
              { label: 'Bonds', value: 0.2, tone: 'teal' },
            ],
          },
          {
            label: 'Conservative',
            segments: [
              { label: 'Stocks', value: 0.4, tone: 'accent' },
              { label: 'Bonds', value: 0.5, tone: 'teal' },
              { label: 'Cash', value: 0.1, tone: 'dim' },
            ],
          },
        ],
        note: 'Hypothetical targets, not recommendations.',
      },
      sourceRefs: [
        { sourceId: 'investor-gov-asset-allocation', locator: 'What is asset allocation?' },
      ],
    },
    {
      id: 'drift',
      title: 'Markets drift your mix',
      text: 'Stocks rise 50%, bonds flat: a 60/40 portfolio becomes about 69/31 without a single trade. Risk crept up silently.',
      visual: {
        kind: 'stack',
        ariaLabel:
          'Stacked bars before and after drift: 60 percent stocks and 40 percent bonds becomes about 69 percent stocks and 31 percent bonds after stocks rise 50 percent.',
        valueFormat: 'percent',
        bars: [
          {
            label: 'Target 60/40',
            segments: [
              { label: 'Stocks', value: 0.6, tone: 'accent' },
              { label: 'Bonds', value: 0.4, tone: 'teal' },
            ],
          },
          {
            label: 'After drift',
            segments: [
              { label: 'Stocks', value: 90 / 130, tone: 'accent' },
              { label: 'Bonds', value: 40 / 130, tone: 'teal' },
            ],
          },
        ],
        note: 'Hypothetical: stocks +50%, bonds flat.',
      },
      sourceRefs: [
        { sourceId: 'investor-gov-asset-allocation', locator: 'Rebalancing: holdings out of alignment' },
      ],
    },
    {
      id: 'rebalance-act',
      title: 'Rebalancing restores the policy',
      text: 'Sell some of what outgrew its target, add to what lagged. On $130,000 drifted 69/31, restoring 60/40 moves $12,000.',
      visual: {
        kind: 'bars',
        ariaLabel:
          'Bars of stock holdings in a hypothetical $130,000 portfolio: $90,000 after drift against a $78,000 target at 60 percent, a $12,000 sale to rebalance.',
        valueFormat: 'money',
        bars: [
          { label: 'Stocks now', value: 90000, tone: 'accent' },
          { label: 'Target 60%', value: 78000, tone: 'teal' },
        ],
        note: 'Hypothetical $130,000 portfolio.',
      },
      synthesis: {
        justification:
          'Worked arithmetic on stated hypothetical drift; SEC guidance describes the sell-winners/add-losers mechanism.',
      },
    },
    {
      id: 'risk-control-not-boost',
      title: 'Risk control, not a return trick',
      text: 'Rebalancing’s job is keeping risk at the chosen level. It forces buy-low/sell-high mechanically, but guarantees no extra return.',
      visual: {
        kind: 'argument',
        ariaLabel:
          'Argument map: rebalancing restores target weights and therefore target risk, while future returns remain uncertain; therefore it is risk control, not a return guarantee.',
        premises: [
          { label: 'Restores target weights', tone: 'teal' },
          { label: 'Future returns uncertain', tone: 'amber' },
        ],
        conclusion: { label: 'Risk control, not a return promise' },
      },
      sourceRefs: [
        { sourceId: 'investor-gov-asset-allocation', locator: 'Rebalancing: buy low and sell high' },
      ],
    },
    {
      id: 'when-to-rebalance',
      title: 'Calendar or threshold',
      text: 'Common rules: check every 6–12 months, or when a class drifts past a set band. Infrequent beats constant tinkering.',
      visual: {
        kind: 'timeline',
        ariaLabel:
          'Timeline of rebalancing checks every twelve months over five years, with a threshold band triggering action only on large drift.',
        xMax: 5,
        xLabel: 'Years',
        rows: [
          {
            label: 'Annual check',
            spans: [{ from: 0, to: 5, tone: 'teal', label: 'check yearly' }],
            outcome: 'act if off',
          },
        ],
        note: 'SEC-cited conventions: 6–12 months or bands.',
      },
      sourceRefs: [
        { sourceId: 'investor-gov-asset-allocation', locator: 'Rebalancing: intervals and preset percentage' },
      ],
    },
    {
      id: 'costs-of-rebalancing',
      title: 'Rebalancing has costs',
      text: 'Selling winners can trigger taxes and spreads. New contributions can rebalance without selling — often the cheapest route.',
      visual: {
        kind: 'argument',
        ariaLabel:
          'Argument map: selling appreciated holdings can realize taxes and spreads, while directing new contributions to lagging classes restores weights without selling; therefore contributions are often the cheaper rebalancing route.',
        premises: [
          { label: 'Selling may trigger tax', tone: 'amber' },
          { label: 'New money can top up laggards', tone: 'teal' },
        ],
        conclusion: { label: 'Rebalance with contributions first' },
      },
      synthesis: {
        justification:
          'Synthesis of SEC rebalancing methods (sell, add, redirect contributions) with tax-cost framing; ordering is lesson judgment.',
      },
    },
    {
      id: 'glidepath',
      title: 'Targets move with horizon',
      text: 'As a goal nears, target mixes typically shift conservative — target-date funds automate that glidepath and the rebalancing.',
      visual: {
        kind: 'curve',
        ariaLabel:
          'Curve of hypothetical stock allocation gliding from 90 percent thirty years before a goal down to 40 percent at the goal date.',
        xMax: 30,
        xLabel: 'Years',
        yFormat: 'percent',
        series: [
          {
            label: 'Stock share',
            tone: 'accent',
            points: curvePoints(30, (t) => 0.9 - (0.5 * t) / 30),
          },
        ],
      },
      sourceRefs: [
        { sourceId: 'investor-gov-introduction-investing', locator: 'target date funds shift conservative' },
      ],
    },
    {
      id: 'allocation-vs-diversification',
      title: 'Allocation ≠ diversification',
      text: 'Allocation sets proportions between classes; diversification spreads within them. A portfolio needs both decisions, separately.',
      visual: {
        kind: 'argument',
        ariaLabel:
          'Argument map: allocation chooses proportions between asset classes and diversification spreads holdings within classes; therefore they are separate decisions and both are needed.',
        premises: [
          { label: 'Allocation: between classes', tone: 'accent' },
          { label: 'Diversification: within', tone: 'teal' },
        ],
        conclusion: { label: 'Two decisions, both required' },
      },
      sourceRefs: [
        { sourceId: 'investor-gov-beginners-guide-allocation', locator: 'allocation and diversification at two levels' },
      ],
    },
  ],
  quiz: [
    {
      id: 'q-drift-math',
      question: 'A 60/40 stock/bond portfolio: stocks rise 50%, bonds flat. Stock weight is now about…',
      options: ['60% — no trades happened', 'About 90%', 'About 69%'],
      correct: 2,
      explanation: '$60k becomes $90k of a $130k portfolio: 90/130 ≈ 69%. Drift needs no trades.',
      synthesis: {
        justification: 'Worked arithmetic on stated hypothetical returns and weights.',
      },
    },
    {
      id: 'q-rebalance-purpose',
      question: 'The primary purpose of rebalancing is to…',
      options: [
        'Guarantee higher returns than buy-and-hold',
        'Restore the portfolio\'s chosen risk level',
        'Avoid taxes on gains inside the portfolio',
      ],
      correct: 1,
      explanation:
        'It restores target weights and risk. Any return effect is incidental, not promised.',
      sourceRefs: [
        { sourceId: 'investor-gov-asset-allocation', locator: 'Rebalancing: risk level of portfolio' },
      ],
    },
    {
      id: 'q-rebalance-direction',
      question: 'Rebalancing a drifted portfolio mechanically means…',
      options: [
        'Buying more of whatever has risen the most lately',
        'Selling the whole portfolio and rebuilding it yearly',
        'Trimming relative winners, adding to relative losers',
      ],
      correct: 2,
      explanation: 'That is the SEC’s buy-low/sell-high description of restoring target weights.',
      sourceRefs: [
        { sourceId: 'investor-gov-asset-allocation', locator: 'Rebalancing: buy low and sell high' },
      ],
    },
    {
      id: 'q-rebalance-cadence',
      question: 'SEC guidance cites which rebalancing conventions?',
      options: [
        'Daily, to keep weights exact at every close',
        'Every 6–12 months, or past a preset drift band',
        'At retirement, when the horizon finally shortens',
      ],
      correct: 1,
      explanation: 'Relatively infrequent rebalancing tends to work best, per the guidance.',
      sourceRefs: [
        { sourceId: 'investor-gov-asset-allocation', locator: 'Rebalancing: intervals and preset percentage' },
      ],
    },
    {
      id: 'q-allocation-vs-div',
      question: 'Choosing 60% stocks / 40% bonds is allocation. Holding hundreds of stocks inside the 60% is…',
      options: ['Also allocation', 'Diversification', 'Rebalancing'],
      correct: 1,
      explanation: 'Between classes is allocation; within classes is diversification.',
      sourceRefs: [
        { sourceId: 'investor-gov-beginners-guide-allocation', locator: 'allocation and diversification at two levels' },
      ],
    },
  ],
  coverage: [
    { claim: 'Allocation is a target-mix policy from horizon/tolerance', cardId: 'allocation-is-policy', quizItemIds: ['q-allocation-vs-div'] },
    { claim: 'Returns drift weights and risk without trades', cardId: 'drift', quizItemIds: ['q-drift-math'] },
    { claim: 'Rebalancing moves money winners to losers to restore target', cardId: 'rebalance-act', quizItemIds: ['q-rebalance-direction'] },
    { claim: 'Rebalancing is risk control, not a return guarantee', cardId: 'risk-control-not-boost', quizItemIds: ['q-rebalance-purpose'] },
    { claim: 'Calendar (6–12mo) or threshold-band rebalancing rules', cardId: 'when-to-rebalance', quizItemIds: ['q-rebalance-cadence'] },
    { claim: 'Rebalancing costs; contributions can avoid selling', cardId: 'costs-of-rebalancing', quizItemIds: [], notAssessedReason: 'Judgment ordering; mechanism assessed by q-rebalance-direction.' },
    { claim: 'Targets glide conservative as horizon shortens', cardId: 'glidepath', quizItemIds: [], notAssessedReason: 'Orientation; horizon principle assessed in asset-classes q-horizon.' },
    { claim: 'Allocation (between) vs diversification (within) are distinct', cardId: 'allocation-vs-diversification', quizItemIds: ['q-allocation-vs-div'] },
  ],
}
