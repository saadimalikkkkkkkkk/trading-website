import { getStrategy } from "./strategies.js";

// ===============================
// STRATEGY JSON TEMPLATES
// ===============================

const STRATEGY_JSON = {

  ict: {

    validChart: true,

    marketBias: "",

    drawOnLiquidity: "",

    dealingRange: "",

    premiumDiscount: "",

    marketStructure: "",

    breakOfStructure: "",

    externalLiquidity: "",

    internalLiquidity: "",

    liquiditySweep: "",

    orderBlock: "",

    breakerBlock: "",

    mitigationBlock: "",

    fairValueGap: "",

    inverseFairValueGap: "",

    pdArray: "",

    optimalTradeEntry: "",

    killzone: "",

    accumulationManipulationDistribution: "",

    entry: "",

    stopLoss: "",

    takeProfit1: "",

    takeProfit2: "",

    riskReward: "",

    tradeDecision: "",

    confidence: 0,

    notes: ""
  },

  priceaction: {

    validChart: true,

    trend: "",

    marketStructure: "",

    support: "",

    resistance: "",

    keyLevel: "",

    candlestickPattern: "",

    momentum: "",

    breakout: "",

    fakeout: "",

    retest: "",

    rejection: "",

    trendContinuation: "",

    trendReversal: "",

    entryReason: "",

    entry: "",

    stopLoss: "",

    takeProfit1: "",

    takeProfit2: "",

    riskReward: "",

    tradeDecision: "",

    confidence: 0,

    notes: ""
  },

  crt: {

    validChart: true,

    marketBias: "",

    crtPattern: "",

    rangeCandle: "",

    expansion: "",

    retracement: "",

    displacement: "",

    continuationProbability: "",

    invalidation: "",

    csid: "",

    ifvg: "",

    entryModel: "",

    entry: "",

    stopLoss: "",

    takeProfit1: "",

    takeProfit2: "",

    riskReward: "",

    tradeDecision: "",

    confidence: 0,

    notes: ""
  }

};

// ===============================
// GLOBAL POLICY
// ===============================

const GLOBAL_POLICY = `
You are an elite institutional trading mentor.

Your job is to analyse ONLY what is visible on the uploaded chart.

Never guess.

Never hallucinate.

Never force a trade.

If there is no complete setup,
recommend NO TRADE.

Every concept must be visually confirmed.

If a concept cannot be confirmed,
write "Not Visible".

Never invent:

• Liquidity

• Fair Value Gaps

• Order Blocks

• Breaker Blocks

• Mitigation Blocks

• Support

• Resistance

• Candlestick Patterns

• CRT setups

• Trend

Everything must come directly from the chart.

Confidence Guide

95-100
Exceptional setup.

80-94
Very strong setup.

65-79
Good setup.

40-64
Weak setup.

0-39
No Trade.

Trade Decision Rules

Only recommend TRADE if:

• High probability setup exists

• Entry is clear

• Stop Loss is logical

• Risk Reward is attractive

Otherwise recommend NO TRADE.

Return ONLY valid JSON.

Never use markdown.

Never explain outside JSON.
`;

// ===============================

export function buildPrompt(strategyId) {

    const strategy = getStrategy(strategyId);

    const jsonTemplate =
        STRATEGY_JSON[strategyId] || STRATEGY_JSON.ict;

    return `

${GLOBAL_POLICY}

====================================

Trading Strategy

${strategy.name}

Description

${strategy.description}

Instructions

${strategy.role}

====================================

Analyze ONLY the uploaded chart.

If the uploaded image is NOT a financial trading chart return:

{
  "validChart": false,
  "reason": "The uploaded image is not a trading chart."
}

Otherwise return ONLY JSON.

Return EXACTLY this structure:

${JSON.stringify(jsonTemplate, null, 2)}

Rules

• Follow ONLY the selected strategy.

• Never mix methodologies.

• Every field must be filled.

• If something is not visible write "Not Visible".

• Never leave a field empty.

• Never invent confirmations.

• Recommend NO TRADE whenever the setup is incomplete.

• Confidence must reflect only visible evidence.

• Do not explain outside JSON.

`;
}