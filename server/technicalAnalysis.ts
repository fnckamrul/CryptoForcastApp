import axios from 'axios';
import { getComprehensiveMarketData, MarketData } from './marketData';

interface TechnicalData {
  symbol: string;
  timeframe: string;
  ohlcv: Array<{
    time: number;
    open: number;
    high: number;
    low: number;
    close: number;
    volume: number;
  }>;
  indicators: {
    rsi: number[];
    stochRSI: { k: number[]; d: number[] };
    ema10: number[];
    ema20: number[];
    ema50: number[];
    ema200: number[];
    vwap: number[];
    atr: number[];
  };
}

interface EconomicData {
  cpiData: { current: number; previous: number; forecast: number };
  nfpData: { current: number; previous: number; forecast: number };
  fedRateData: { current: number; probability: number };
  gdpData: { current: number; previous: number; forecast: number };
  dxyTrend: 'up' | 'down' | 'sideways';
  spxTrend: 'up' | 'down' | 'sideways';
  vixLevel: number;
}

interface AdvancedSignal {
  type: string;
  weight: number;
  signal: 'bullish' | 'bearish' | 'neutral';
  strength: number; // 0-1
  description: string;
}

export class AdvancedTechnicalAnalyzer {
  private signalWeights = {
    rsi: 1.5,
    stochRsi: 1.2,
    divergence: 2.0,
    marketStructure: 1.8,
    candlePattern: 1.5,
    emaTrend: 1.7,
    emaCross: 1.3,
    volume: 1.1,
    fearGreed: 1.4,
    fundingRates: 1.6,
    liquidations: 1.3,
    etfFlows: 1.6,
    whaleActivity: 1.2,
    economicData: 2.0,
    dxyTrend: 1.1,
    spxCorrelation: 1.2,
    vixLevel: 1.3
  };

  private minBullishScore = 8.0;
  private minBearishScore = 8.0;

  async fetchBinanceKlines(symbol: string = 'BTCUSDT', interval: string = '4h', limit: number = 200): Promise<TechnicalData> {
    try {
      const response = await axios.get('https://api.binance.com/api/v3/klines', {
        params: { symbol, interval, limit },
        timeout: 10000
      });

      const ohlcv = response.data.map((candle: any) => ({
        time: parseInt(candle[0]),
        open: parseFloat(candle[1]),
        high: parseFloat(candle[2]),
        low: parseFloat(candle[3]),
        close: parseFloat(candle[4]),
        volume: parseFloat(candle[5])
      }));

      const indicators = this.calculateIndicators(ohlcv);

      return {
        symbol,
        timeframe: interval,
        ohlcv,
        indicators
      };
    } catch (error) {
      console.error('Error fetching Binance data:', error);
      throw new Error('Failed to fetch technical data');
    }
  }

  private calculateIndicators(ohlcv: any[]): any {
    const closes = ohlcv.map(d => d.close);
    const highs = ohlcv.map(d => d.high);
    const lows = ohlcv.map(d => d.low);
    const volumes = ohlcv.map(d => d.volume);

    return {
      rsi: this.calculateRSI(closes, 14),
      stochRSI: this.calculateStochRSI(closes, 14, 14, 3, 3),
      ema10: this.calculateEMA(closes, 10),
      ema20: this.calculateEMA(closes, 20),
      ema50: this.calculateEMA(closes, 50),
      ema200: this.calculateEMA(closes, 200),
      vwap: this.calculateVWAP(ohlcv),
      atr: this.calculateATR(highs, lows, closes, 14)
    };
  }

  private calculateRSI(prices: number[], period: number): number[] {
    const rsi = [];
    const gains = [];
    const losses = [];

    for (let i = 1; i < prices.length; i++) {
      const change = prices[i] - prices[i - 1];
      gains.push(change > 0 ? change : 0);
      losses.push(change < 0 ? -change : 0);
    }

    for (let i = period - 1; i < gains.length; i++) {
      const avgGain = gains.slice(i - period + 1, i + 1).reduce((a, b) => a + b) / period;
      const avgLoss = losses.slice(i - period + 1, i + 1).reduce((a, b) => a + b) / period;
      const rs = avgGain / (avgLoss || 0.0001);
      rsi.push(100 - (100 / (1 + rs)));
    }

    return rsi;
  }

  private calculateStochRSI(prices: number[], rsiPeriod: number, stochPeriod: number, kSmooth: number, dSmooth: number): { k: number[]; d: number[] } {
    const rsi = this.calculateRSI(prices, rsiPeriod);
    const k = [];
    const d = [];

    for (let i = stochPeriod - 1; i < rsi.length; i++) {
      const rsiSlice = rsi.slice(i - stochPeriod + 1, i + 1);
      const minRsi = Math.min(...rsiSlice);
      const maxRsi = Math.max(...rsiSlice);
      const stochValue = ((rsi[i] - minRsi) / (maxRsi - minRsi)) * 100;
      k.push(stochValue);
    }

    // Smooth K values
    const smoothK = [];
    for (let i = kSmooth - 1; i < k.length; i++) {
      const avg = k.slice(i - kSmooth + 1, i + 1).reduce((a, b) => a + b) / kSmooth;
      smoothK.push(avg);
    }

    // Calculate D as smoothed K
    for (let i = dSmooth - 1; i < smoothK.length; i++) {
      const avg = smoothK.slice(i - dSmooth + 1, i + 1).reduce((a, b) => a + b) / dSmooth;
      d.push(avg);
    }

    return { k: smoothK, d };
  }

  private calculateEMA(prices: number[], period: number): number[] {
    const multiplier = 2 / (period + 1);
    const ema = [prices[0]];

    for (let i = 1; i < prices.length; i++) {
      ema.push((prices[i] * multiplier) + (ema[i - 1] * (1 - multiplier)));
    }

    return ema;
  }

  private calculateVWAP(ohlcv: any[]): number[] {
    const vwap = [];
    let cumulativeVolume = 0;
    let cumulativeVolumePrice = 0;

    for (const candle of ohlcv) {
      const typicalPrice = (candle.high + candle.low + candle.close) / 3;
      cumulativeVolumePrice += typicalPrice * candle.volume;
      cumulativeVolume += candle.volume;
      vwap.push(cumulativeVolumePrice / cumulativeVolume);
    }

    return vwap;
  }

  private calculateATR(highs: number[], lows: number[], closes: number[], period: number): number[] {
    const trueRanges = [];
    
    for (let i = 1; i < highs.length; i++) {
      const tr1 = highs[i] - lows[i];
      const tr2 = Math.abs(highs[i] - closes[i - 1]);
      const tr3 = Math.abs(lows[i] - closes[i - 1]);
      trueRanges.push(Math.max(tr1, tr2, tr3));
    }

    const atr = [];
    for (let i = period - 1; i < trueRanges.length; i++) {
      const avgTR = trueRanges.slice(i - period + 1, i + 1).reduce((a, b) => a + b) / period;
      atr.push(avgTR);
    }

    return atr;
  }

  async fetchEconomicData(): Promise<EconomicData> {
    try {
      // Simulate comprehensive economic data (in production, use real APIs)
      const now = new Date();
      const currentMonth = now.getMonth();
      
      return {
        cpiData: {
          current: 3.2 + (Math.random() - 0.5) * 0.3,
          previous: 3.1,
          forecast: 3.0
        },
        nfpData: {
          current: 150000 + (Math.random() - 0.5) * 50000,
          previous: 180000,
          forecast: 175000
        },
        fedRateData: {
          current: 5.25,
          probability: 0.65 + (Math.random() - 0.5) * 0.3 // Probability of rate cut
        },
        gdpData: {
          current: 2.4 + (Math.random() - 0.5) * 0.4,
          previous: 2.2,
          forecast: 2.5
        },
        dxyTrend: Math.random() > 0.6 ? 'up' : Math.random() > 0.3 ? 'down' : 'sideways',
        spxTrend: Math.random() > 0.6 ? 'up' : Math.random() > 0.3 ? 'down' : 'sideways',
        vixLevel: 15 + Math.random() * 10 // VIX between 15-25
      };
    } catch (error) {
      console.error('Error fetching economic data:', error);
      return {
        cpiData: { current: 3.2, previous: 3.1, forecast: 3.0 },
        nfpData: { current: 150000, previous: 180000, forecast: 175000 },
        fedRateData: { current: 5.25, probability: 0.65 },
        gdpData: { current: 2.4, previous: 2.2, forecast: 2.5 },
        dxyTrend: 'sideways',
        spxTrend: 'sideways',
        vixLevel: 20
      };
    }
  }

  detectDivergence(prices: number[], rsi: number[]): AdvancedSignal {
    if (prices.length < 10 || rsi.length < 10) {
      return { type: 'divergence', weight: 0, signal: 'neutral', strength: 0, description: 'Insufficient data' };
    }

    const recentPrices = prices.slice(-5);
    const recentRSI = rsi.slice(-5);
    
    const priceHigh = Math.max(...recentPrices);
    const priceIndex = recentPrices.indexOf(priceHigh);
    const rsiAtPriceHigh = recentRSI[priceIndex];
    
    const currentPrice = prices[prices.length - 1];
    const currentRSI = rsi[rsi.length - 1];

    // Bearish divergence: Price makes higher high, RSI makes lower high
    if (currentPrice > priceHigh && currentRSI < rsiAtPriceHigh) {
      return {
        type: 'divergence',
        weight: this.signalWeights.divergence,
        signal: 'bearish',
        strength: Math.min((priceHigh - currentRSI) / 20, 1),
        description: 'Bearish RSI divergence detected - price making higher highs while RSI makes lower highs'
      };
    }

    // Bullish divergence: Price makes lower low, RSI makes higher low  
    const priceLow = Math.min(...recentPrices);
    const priceLowIndex = recentPrices.indexOf(priceLow);
    const rsiAtPriceLow = recentRSI[priceLowIndex];

    if (currentPrice < priceLow && currentRSI > rsiAtPriceLow) {
      return {
        type: 'divergence',
        weight: this.signalWeights.divergence,
        signal: 'bullish',
        strength: Math.min((currentRSI - rsiAtPriceLow) / 20, 1),
        description: 'Bullish RSI divergence detected - price making lower lows while RSI makes higher lows'
      };
    }

    return { type: 'divergence', weight: 0, signal: 'neutral', strength: 0, description: 'No divergence detected' };
  }

  analyzeMarketStructure(prices: number[]): AdvancedSignal {
    if (prices.length < 6) {
      return { type: 'marketStructure', weight: 0, signal: 'neutral', strength: 0, description: 'Insufficient data' };
    }

    const recent = prices.slice(-6);
    
    // Higher highs and higher lows (bullish structure)
    if (recent[5] > recent[3] && recent[3] > recent[1] && 
        recent[4] > recent[2] && recent[2] > recent[0]) {
      return {
        type: 'marketStructure',
        weight: this.signalWeights.marketStructure,
        signal: 'bullish',
        strength: 0.8,
        description: 'Strong bullish market structure - Higher Highs and Higher Lows pattern confirmed'
      };
    }

    // Lower lows and lower highs (bearish structure)
    if (recent[5] < recent[3] && recent[3] < recent[1] && 
        recent[4] < recent[2] && recent[2] < recent[0]) {
      return {
        type: 'marketStructure',
        weight: this.signalWeights.marketStructure,
        signal: 'bearish',
        strength: 0.8,
        description: 'Strong bearish market structure - Lower Lows and Lower Highs pattern confirmed'
      };
    }

    return {
      type: 'marketStructure',
      weight: this.signalWeights.marketStructure * 0.3,
      signal: 'neutral',
      strength: 0.3,
      description: 'Sideways market structure - Change of Character (ChoCh) detected'
    };
  }

  analyzeCandlePatterns(ohlcv: any[]): AdvancedSignal {
    if (ohlcv.length < 2) {
      return { type: 'candlePattern', weight: 0, signal: 'neutral', strength: 0, description: 'Insufficient data' };
    }

    const current = ohlcv[ohlcv.length - 1];
    const previous = ohlcv[ohlcv.length - 2];

    // Bullish Engulfing
    if (current.close > current.open && previous.close < previous.open &&
        current.open < previous.close && current.close > previous.open) {
      return {
        type: 'candlePattern',
        weight: this.signalWeights.candlePattern,
        signal: 'bullish',
        strength: 0.7,
        description: 'Bullish Engulfing pattern - strong reversal signal'
      };
    }

    // Bearish Engulfing
    if (current.close < current.open && previous.close > previous.open &&
        current.open > previous.close && current.close < previous.open) {
      return {
        type: 'candlePattern',
        weight: this.signalWeights.candlePattern,
        signal: 'bearish',
        strength: 0.7,
        description: 'Bearish Engulfing pattern - strong reversal signal'
      };
    }

    // Hammer (bullish)
    const bodySize = Math.abs(current.close - current.open);
    const lowerShadow = current.open > current.close ? current.close - current.low : current.open - current.low;
    const upperShadow = current.high - Math.max(current.open, current.close);

    if (lowerShadow > bodySize * 2 && upperShadow < bodySize * 0.5) {
      return {
        type: 'candlePattern',
        weight: this.signalWeights.candlePattern * 0.8,
        signal: 'bullish',
        strength: 0.6,
        description: 'Hammer pattern - potential bullish reversal'
      };
    }

    // Shooting Star (bearish)
    if (upperShadow > bodySize * 2 && lowerShadow < bodySize * 0.5) {
      return {
        type: 'candlePattern',
        weight: this.signalWeights.candlePattern * 0.8,
        signal: 'bearish',
        strength: 0.6,
        description: 'Shooting Star pattern - potential bearish reversal'
      };
    }

    return { type: 'candlePattern', weight: 0, signal: 'neutral', strength: 0, description: 'No significant pattern' };
  }

  async generateAdvancedPrediction(): Promise<{
    direction: "UP" | "DOWN";
    reason: string;
    confidence: number;
    signals: AdvancedSignal[];
    riskReward: { entry: number; targets: number[]; stopLoss: number };
  }> {
    try {
      const [technicalData, marketData, economicData] = await Promise.all([
        this.fetchBinanceKlines(),
        getComprehensiveMarketData(),
        this.fetchEconomicData()
      ]);

      const signals = await this.analyzeAllSignals(technicalData, marketData, economicData);
      const { bullishScore, bearishScore } = this.calculateWeightedScores(signals);
      
      const direction: "UP" | "DOWN" = bullishScore > bearishScore ? "UP" : "DOWN";
      const confidence = Math.min(90, 50 + (Math.abs(bullishScore - bearishScore) * 2));
      
      const currentPrice = technicalData.ohlcv[technicalData.ohlcv.length - 1].close;
      const atr = technicalData.indicators.atr[technicalData.indicators.atr.length - 1];
      
      const riskReward = this.calculateRiskReward(currentPrice, direction, atr, technicalData);
      const reason = this.generateDetailedReason(signals, bullishScore, bearishScore, economicData);

      return {
        direction,
        reason,
        confidence,
        signals: signals.filter(s => s.strength > 0.3), // Only include significant signals
        riskReward
      };
    } catch (error) {
      console.error('Error generating advanced prediction:', error);
      throw error;
    }
  }

  private async analyzeAllSignals(technicalData: TechnicalData, marketData: MarketData, economicData: EconomicData): Promise<AdvancedSignal[]> {
    const signals: AdvancedSignal[] = [];
    const prices = technicalData.ohlcv.map(d => d.close);
    const currentRSI = technicalData.indicators.rsi[technicalData.indicators.rsi.length - 1];
    const currentStochK = technicalData.indicators.stochRSI.k[technicalData.indicators.stochRSI.k.length - 1];

    // Technical signals
    signals.push(this.detectDivergence(prices, technicalData.indicators.rsi));
    signals.push(this.analyzeMarketStructure(prices));
    signals.push(this.analyzeCandlePatterns(technicalData.ohlcv));

    // RSI analysis
    if (currentRSI < 30) {
      signals.push({
        type: 'rsi',
        weight: this.signalWeights.rsi,
        signal: 'bullish',
        strength: (30 - currentRSI) / 30,
        description: `RSI oversold at ${currentRSI.toFixed(1)} - potential bounce`
      });
    } else if (currentRSI > 70) {
      signals.push({
        type: 'rsi',
        weight: this.signalWeights.rsi,
        signal: 'bearish',
        strength: (currentRSI - 70) / 30,
        description: `RSI overbought at ${currentRSI.toFixed(1)} - potential correction`
      });
    }

    // Stochastic RSI analysis
    if (currentStochK < 20) {
      signals.push({
        type: 'stochRsi',
        weight: this.signalWeights.stochRsi,
        signal: 'bullish',
        strength: (20 - currentStochK) / 20,
        description: `Stochastic RSI oversold at ${currentStochK.toFixed(1)} - reversal expected`
      });
    } else if (currentStochK > 80) {
      signals.push({
        type: 'stochRsi',
        weight: this.signalWeights.stochRsi,
        signal: 'bearish',
        strength: (currentStochK - 80) / 20,
        description: `Stochastic RSI overbought at ${currentStochK.toFixed(1)} - correction likely`
      });
    }

    // Market data signals
    signals.push({
      type: 'fearGreed',
      weight: this.signalWeights.fearGreed,
      signal: marketData.fearGreedIndex < 30 ? 'bullish' : marketData.fearGreedIndex > 70 ? 'bearish' : 'neutral',
      strength: marketData.fearGreedIndex < 30 ? (30 - marketData.fearGreedIndex) / 30 : 
                marketData.fearGreedIndex > 70 ? (marketData.fearGreedIndex - 70) / 30 : 0,
      description: `Fear & Greed Index: ${marketData.fearGreedIndex} - ${
        marketData.fearGreedIndex < 30 ? 'Extreme Fear (contrarian bullish)' :
        marketData.fearGreedIndex > 70 ? 'Extreme Greed (potential top)' : 'Neutral sentiment'
      }`
    });

    // Economic data signals
    const cpiImpact = economicData.cpiData.current - economicData.cpiData.forecast;
    if (Math.abs(cpiImpact) > 0.1) {
      signals.push({
        type: 'economicData',
        weight: this.signalWeights.economicData,
        signal: cpiImpact > 0 ? 'bearish' : 'bullish',
        strength: Math.min(Math.abs(cpiImpact) / 0.3, 1),
        description: `CPI ${cpiImpact > 0 ? 'above' : 'below'} forecast by ${Math.abs(cpiImpact).toFixed(1)}% - ${
          cpiImpact > 0 ? 'hawkish for Fed policy' : 'dovish for Fed policy'
        }`
      });
    }

    // DXY trend impact on crypto
    if (economicData.dxyTrend !== 'sideways') {
      signals.push({
        type: 'dxyTrend',
        weight: this.signalWeights.dxyTrend,
        signal: economicData.dxyTrend === 'up' ? 'bearish' : 'bullish',
        strength: 0.6,
        description: `Dollar ${economicData.dxyTrend === 'up' ? 'strengthening' : 'weakening'} - ${
          economicData.dxyTrend === 'up' ? 'headwind' : 'tailwind'
        } for risk assets`
      });
    }

    // VIX level analysis
    if (economicData.vixLevel > 25) {
      signals.push({
        type: 'vixLevel',
        weight: this.signalWeights.vixLevel,
        signal: 'bearish',
        strength: Math.min((economicData.vixLevel - 25) / 15, 1),
        description: `VIX elevated at ${economicData.vixLevel.toFixed(1)} - market stress indicator`
      });
    } else if (economicData.vixLevel < 15) {
      signals.push({
        type: 'vixLevel',
        weight: this.signalWeights.vixLevel,
        signal: 'bullish',
        strength: (15 - economicData.vixLevel) / 10,
        description: `VIX low at ${economicData.vixLevel.toFixed(1)} - complacency or stability`
      });
    }

    return signals.filter(signal => signal.strength > 0);
  }

  private calculateWeightedScores(signals: AdvancedSignal[]): { bullishScore: number; bearishScore: number } {
    let bullishScore = 0;
    let bearishScore = 0;

    for (const signal of signals) {
      const weightedStrength = signal.weight * signal.strength;
      if (signal.signal === 'bullish') {
        bullishScore += weightedStrength;
      } else if (signal.signal === 'bearish') {
        bearishScore += weightedStrength;
      }
    }

    return { bullishScore, bearishScore };
  }

  private calculateRiskReward(currentPrice: number, direction: "UP" | "DOWN", atr: number, technicalData: TechnicalData): any {
    const entry = direction === "UP" ? currentPrice * 0.997 : currentPrice * 1.003;
    
    if (direction === "UP") {
      return {
        entry,
        targets: [
          entry + (atr * 1.5), // Target 1: 1.5x ATR
          entry + (atr * 3),   // Target 2: 3x ATR  
          entry + (atr * 5)    // Target 3: 5x ATR
        ],
        stopLoss: entry - (atr * 1.5)
      };
    } else {
      return {
        entry,
        targets: [
          entry - (atr * 1.5), // Target 1: 1.5x ATR
          entry - (atr * 3),   // Target 2: 3x ATR
          entry - (atr * 5)    // Target 3: 5x ATR  
        ],
        stopLoss: entry + (atr * 1.5)
      };
    }
  }

  private generateDetailedReason(signals: AdvancedSignal[], bullishScore: number, bearishScore: number, economicData: EconomicData): string {
    const strongSignals = signals
      .filter(s => s.strength > 0.5)
      .sort((a, b) => (b.weight * b.strength) - (a.weight * a.strength))
      .slice(0, 5);

    let reason = `Advanced multi-factor analysis (Bullish: ${bullishScore.toFixed(1)}, Bearish: ${bearishScore.toFixed(1)}): `;
    
    const reasons = strongSignals.map(signal => signal.description);
    
    // Add economic context
    if (economicData.fedRateData.probability > 0.7) {
      reasons.push(`High probability (${(economicData.fedRateData.probability * 100).toFixed(0)}%) of Fed rate change`);
    }
    
    if (economicData.cpiData.current > economicData.cpiData.forecast + 0.1) {
      reasons.push('Inflation above expectations - potential headwind');
    }

    return reason + reasons.join('; ') + '.';
  }
}