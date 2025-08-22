import axios from 'axios';

interface MacroData {
  cpi?: {
    actual: number;
    expected: number;
    impact: 'hot' | 'cold' | 'neutral';
  };
  dxy?: {
    current: number;
    trend: 'rising' | 'falling' | 'neutral';
  };
  etfFlows?: {
    amount: number;
    trend: 'positive' | 'negative';
  };
  unemploymentRate?: number;
  gdpGrowth?: number;
  inflationRate?: number;
  fedRate?: number;
}

interface TechnicalIndicators {
  rsi: number;
  ema20: number;
  ema50: number;
  currentPrice: number;
  volume: number;
  macd: number;
  macdSignal: number;
  macdHist: number;
}

export class MacroAnalyzer {
  private async fetchCPIData(): Promise<MacroData['cpi']> {
    try {
      // Simulate CPI data - in production, scrape from investing.com or FRED API
      return {
        actual: 0.4,
        expected: 0.2,
        impact: this.calculateCPIImpact(0.4, 0.2)
      };
    } catch (error) {
      console.error('Error fetching CPI data:', error);
      return undefined;
    }
  }

  private async fetchDXYData(): Promise<MacroData['dxy']> {
    try {
      // Simulate DXY data - in production, use Yahoo Finance API or similar
      const current = 102.5;
      return {
        current,
        trend: this.calculateDXYTrend([101.8, 102.1, 102.5])
      };
    } catch (error) {
      console.error('Error fetching DXY data:', error);
      return undefined;
    }
  }

  private async fetchETFFlowsData(): Promise<MacroData['etfFlows']> {
    try {
      // Simulate ETF flows - in production, scrape from Farside or Bloomberg
      return {
        amount: 1.8,
        trend: 'positive'
      };
    } catch (error) {
      console.error('Error fetching ETF flows:', error);
      return undefined;
    }
  }

  private calculateCPIImpact(actual: number, expected: number): 'hot' | 'cold' | 'neutral' {
    const diff = actual - expected;
    if (diff > 0.1) return 'hot';
    if (diff < -0.1) return 'cold';
    return 'neutral';
  }

  private calculateDXYTrend(prices: number[]): 'rising' | 'falling' | 'neutral' {
    if (prices.length < 3) return 'neutral';
    
    const isRising = prices.every((price, i) => i === 0 || price > prices[i - 1]);
    const isFalling = prices.every((price, i) => i === 0 || price < prices[i - 1]);
    
    if (isRising) return 'rising';
    if (isFalling) return 'falling';
    return 'neutral';
  }

  async fetchCurrentMacroData(): Promise<MacroData> {
    try {
      const [cpi, dxy, etfFlows] = await Promise.all([
        this.fetchCPIData(),
        this.fetchDXYData(),
        this.fetchETFFlowsData()
      ]);

      // Add simulated economic indicators
      return {
        cpi,
        dxy,
        etfFlows,
        unemploymentRate: 3.7,
        gdpGrowth: 2.4,
        inflationRate: 3.2,
        fedRate: 5.25
      };
    } catch (error) {
      console.error('Error fetching macro data:', error);
      return {};
    }
  }

  analyzeMacro(macroData: MacroData): { score: number; analysis: string[] } {
    let score = 0;
    const analysis: string[] = [];

    // CPI Analysis
    if (macroData.cpi) {
      if (macroData.cpi.impact === 'hot') {
        score -= 0.5;
        analysis.push("CPI hotter than expected → 🔴 Bearish for crypto");
      } else if (macroData.cpi.impact === 'cold') {
        score += 0.5;
        analysis.push("CPI cooler than expected → 🟢 Bullish for crypto");
      }
    }

    // DXY Analysis
    if (macroData.dxy) {
      if (macroData.dxy.trend === 'rising') {
        score -= 0.3;
        analysis.push(`DXY rising to ${macroData.dxy.current.toFixed(1)} → Bearish for crypto`);
      } else if (macroData.dxy.trend === 'falling') {
        score += 0.3;
        analysis.push(`DXY falling to ${macroData.dxy.current.toFixed(1)} → Bullish for crypto`);
      }
    }

    // ETF Flows Analysis
    if (macroData.etfFlows) {
      if (macroData.etfFlows.trend === 'positive') {
        score += 0.4;
        analysis.push(`ETF Inflow: +$${macroData.etfFlows.amount}B → 🟢 Bullish institutional sentiment`);
      } else {
        score -= 0.4;
        analysis.push(`ETF Outflow: -$${macroData.etfFlows.amount}B → 🔴 Bearish institutional sentiment`);
      }
    }

    // Unemployment Rate Analysis
    if (macroData.unemploymentRate) {
      if (macroData.unemploymentRate < 4.0) {
        score += 0.2;
        analysis.push(`Low unemployment (${macroData.unemploymentRate}%) → Economic strength`);
      } else if (macroData.unemploymentRate > 5.0) {
        score -= 0.2;
        analysis.push(`High unemployment (${macroData.unemploymentRate}%) → Economic weakness`);
      }
    }

    // Fed Rate Analysis
    if (macroData.fedRate) {
      if (macroData.fedRate > 5.0) {
        score -= 0.3;
        analysis.push(`High Fed rate (${macroData.fedRate}%) → Reduced liquidity`);
      } else if (macroData.fedRate < 2.0) {
        score += 0.3;
        analysis.push(`Low Fed rate (${macroData.fedRate}%) → Increased liquidity`);
      }
    }

    return { score, analysis };
  }
}

// Technical Analysis Functions
export function calculateRSI(prices: number[], period: number = 14): number {
  if (prices.length < period + 1) return 50.0;

  const gains: number[] = [];
  const losses: number[] = [];

  for (let i = 1; i < prices.length; i++) {
    const diff = prices[i] - prices[i - 1];
    gains.push(diff > 0 ? diff : 0);
    losses.push(diff < 0 ? -diff : 0);
  }

  const avgGain = gains.slice(-period).reduce((sum, gain) => sum + gain, 0) / period;
  const avgLoss = losses.slice(-period).reduce((sum, loss) => sum + loss, 0) / period;

  if (avgLoss === 0) return 100.0;

  const rs = avgGain / avgLoss;
  return 100 - (100 / (1 + rs));
}

export function calculateEMA(prices: number[], period: number): number {
  if (prices.length < period) {
    return prices.reduce((sum, price) => sum + price, 0) / prices.length;
  }

  const multiplier = 2 / (period + 1);
  let ema = prices[0];

  for (let i = 1; i < prices.length; i++) {
    ema = (prices[i] * multiplier) + (ema * (1 - multiplier));
  }

  return ema;
}

export function calculateMACD(prices: number[]): { macd: number; signal: number; histogram: number } {
  if (prices.length < 26) {
    return { macd: 0, signal: 0, histogram: 0 };
  }

  const ema12 = calculateEMA(prices, 12);
  const ema26 = calculateEMA(prices, 26);
  const macd = ema12 - ema26;
  
  // Simplified signal calculation
  const signal = calculateEMA(prices.slice(-9), 9);
  const histogram = macd - signal;

  return { macd, signal, histogram };
}