import axios from 'axios';
import { getFearGreedIndex } from './marketData';

interface OHLCV {
  time: number;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

interface TechnicalIndicators {
  rsi14: number;
  stochRsiK: number;
  stochRsiD: number;
  ema10: number;
  ema20: number;
  ema50: number;
  ema200: number;
  vwap: number;
}

interface TradingSignal {
  symbol: string;
  timeframe: string;
  currentPrice: number;
  decision: 'LONG' | 'SHORT' | 'NO_TRADE';
  confidence: number;
  entry: number;
  targets: number[];
  stopLoss: number;
  riskReward: string;
  analysis: {
    technicalIndicators: TechnicalIndicators;
    marketStructure: string;
    candlePattern: string;
    divergence: string;
    bullishScore: number;
    bearishScore: number;
    fgiSentiment: string;
    volumeSignal: string;
    trendDirection: string;
  };
  reasoning: string[];
  lastUpdated: Date;
}

export class TechnicalAnalyzer {
  private readonly BINANCE_API = 'https://api.binance.com/api/v3/klines';
  private readonly DEFAULT_TIMEFRAME = '4h';
  private readonly INDICATOR_WINDOW = 200;
  
  private signalWeights = {
    rsi: 1.5,
    stochRsi: 1.2,
    divergence: 2.0,
    marketStructure: 1.8,
    candlePattern: 1.5,
    emaTrend: 1.7,
    emaCross: 1.3,
    volume: 1.1,
    fgi: 1.4,
  };

  private minBullishScore = 7.0;
  private minBearishScore = 7.0;

  async analyzeCoin(symbol: string): Promise<TradingSignal> {
    try {
      // Ensure symbol has USDT suffix for Binance API
      const binanceSymbol = symbol.endsWith('USDT') ? symbol : symbol + 'USDT';
      
      // Fetch OHLCV data from Binance
      const ohlcvData = await this.fetchOHLCVData(binanceSymbol);
      
      if (ohlcvData.length < 50) {
        throw new Error('Insufficient data points for analysis');
      }

      // Calculate technical indicators
      const indicators = this.calculateTechnicalIndicators(ohlcvData);
      
      // Get current price and market sentiment
      const currentPrice = ohlcvData[ohlcvData.length - 1].close;
      const fgiValue = await getFearGreedIndex();
      const fgiSentiment = this.getFGISentiment(fgiValue);
      
      // Analyze patterns and structure
      const marketStructure = this.detectMarketStructure(ohlcvData);
      const candlePattern = this.detectCandlePattern(ohlcvData);
      const divergence = this.detectDivergence(ohlcvData, indicators);
      
      // Calculate signal scores
      const { bullishScore, bearishScore } = this.calculateSignalScores(
        ohlcvData, indicators, fgiSentiment
      );
      
      // Generate trading decision
      const decision = this.generateTradingDecision(
        bullishScore, bearishScore, currentPrice, ohlcvData
      );
      
      return {
        symbol: symbol.replace('USDT', ''),
        timeframe: this.DEFAULT_TIMEFRAME,
        currentPrice,
        decision: decision.verdict,
        confidence: decision.confidence,
        entry: decision.entry,
        targets: decision.targets,
        stopLoss: decision.stopLoss,
        riskReward: decision.riskReward,
        analysis: {
          technicalIndicators: {
            rsi14: indicators.rsi[indicators.rsi.length - 1],
            stochRsiK: indicators.stochRsiK[indicators.stochRsiK.length - 1],
            stochRsiD: indicators.stochRsiD[indicators.stochRsiD.length - 1],
            ema10: indicators.ema10[indicators.ema10.length - 1],
            ema20: indicators.ema20[indicators.ema20.length - 1],
            ema50: indicators.ema50[indicators.ema50.length - 1],
            ema200: indicators.ema200[indicators.ema200.length - 1],
            vwap: indicators.vwap[indicators.vwap.length - 1],
          },
          marketStructure,
          candlePattern,
          divergence,
          bullishScore,
          bearishScore,
          fgiSentiment,
          volumeSignal: this.getVolumeSignal(ohlcvData),
          trendDirection: this.getTrendDirection(indicators),
        },
        reasoning: this.generateReasoning(decision.verdict, {
          bullishScore,
          bearishScore,
          fgiSentiment,
          marketStructure,
          candlePattern,
          divergence,
          currentRsi: indicators.rsi[indicators.rsi.length - 1],
          trendDirection: this.getTrendDirection(indicators)
        }),
        lastUpdated: new Date()
      };
      
    } catch (error: any) {
      console.error(`Technical analysis error for ${symbol}:`, error);
      throw new Error(`Failed to analyze ${symbol}: ${error?.message || 'Unknown error'}`);
    }
  }

  private async fetchOHLCVData(symbol: string): Promise<OHLCV[]> {
    try {
      const response = await axios.get(this.BINANCE_API, {
        params: {
          symbol,
          interval: this.DEFAULT_TIMEFRAME,
          limit: this.INDICATOR_WINDOW
        },
        timeout: 10000
      });

      return response.data.map((item: any[]) => ({
        time: item[0],
        open: parseFloat(item[1]),
        high: parseFloat(item[2]),
        low: parseFloat(item[3]),
        close: parseFloat(item[4]),
        volume: parseFloat(item[5])
      }));
    } catch (error: any) {
      throw new Error(`Failed to fetch OHLCV data: ${error?.message || 'Unknown error'}`);
    }
  }

  private calculateRSI(closes: number[], period: number = 14): number[] {
    const rsi = [];
    let gains = 0;
    let losses = 0;

    // Calculate initial RS for first RSI value
    for (let i = 1; i <= period; i++) {
      const change = closes[i] - closes[i - 1];
      if (change >= 0) gains += change;
      else losses += Math.abs(change);
    }

    let avgGain = gains / period;
    let avgLoss = losses / period;
    let rs = avgGain / avgLoss;
    rsi[period - 1] = 100 - (100 / (1 + rs));

    // Calculate remaining RSI values using smoothed averages
    for (let i = period; i < closes.length; i++) {
      const change = closes[i] - closes[i - 1];
      avgGain = (avgGain * (period - 1) + (change >= 0 ? change : 0)) / period;
      avgLoss = (avgLoss * (period - 1) + (change < 0 ? Math.abs(change) : 0)) / period;
      rs = avgGain / avgLoss;
      rsi[i] = 100 - (100 / (1 + rs));
    }

    return rsi;
  }

  private calculateStochRSI(rsi: number[], period: number = 14): { stochRsiK: number[], stochRsiD: number[] } {
    const stochRsiK = [];
    const stochRsiD = [];

    for (let i = period - 1; i < rsi.length; i++) {
      const rsiSlice = rsi.slice(i - period + 1, i + 1);
      const minRsi = Math.min(...rsiSlice);
      const maxRsi = Math.max(...rsiSlice);
      
      const stochRsiValue = maxRsi === minRsi ? 0 : ((rsi[i] - minRsi) / (maxRsi - minRsi)) * 100;
      stochRsiK[i] = stochRsiValue;
    }

    // Calculate %D as 3-period SMA of %K
    for (let i = 2; i < stochRsiK.length; i++) {
      if (stochRsiK[i] !== undefined && stochRsiK[i - 1] !== undefined && stochRsiK[i - 2] !== undefined) {
        stochRsiD[i] = (stochRsiK[i] + stochRsiK[i - 1] + stochRsiK[i - 2]) / 3;
      }
    }

    return { stochRsiK, stochRsiD };
  }

  private calculateEMA(closes: number[], period: number): number[] {
    const k = 2 / (period + 1);
    const ema = [closes[0]];

    for (let i = 1; i < closes.length; i++) {
      ema[i] = closes[i] * k + ema[i - 1] * (1 - k);
    }

    return ema;
  }

  private calculateVWAP(ohlcvData: OHLCV[]): number[] {
    const vwap = [];
    let cumulativePV = 0;
    let cumulativeVolume = 0;

    for (let i = 0; i < ohlcvData.length; i++) {
      const typicalPrice = (ohlcvData[i].high + ohlcvData[i].low + ohlcvData[i].close) / 3;
      cumulativePV += typicalPrice * ohlcvData[i].volume;
      cumulativeVolume += ohlcvData[i].volume;
      vwap[i] = cumulativeVolume === 0 ? typicalPrice : cumulativePV / cumulativeVolume;
    }

    return vwap;
  }

  private calculateTechnicalIndicators(ohlcvData: OHLCV[]): any {
    const closes = ohlcvData.map(d => d.close);
    
    const rsi = this.calculateRSI(closes, 14);
    const { stochRsiK, stochRsiD } = this.calculateStochRSI(rsi, 14);
    const ema10 = this.calculateEMA(closes, 10);
    const ema20 = this.calculateEMA(closes, 20);
    const ema50 = this.calculateEMA(closes, 50);
    const ema200 = this.calculateEMA(closes, 200);
    const vwap = this.calculateVWAP(ohlcvData);

    return {
      rsi,
      stochRsiK,
      stochRsiD,
      ema10,
      ema20,
      ema50,
      ema200,
      vwap
    };
  }

  private detectMarketStructure(ohlcvData: OHLCV[]): string {
    if (ohlcvData.length < 5) return 'Insufficient data';
    
    const last = ohlcvData.length - 1;
    const closes = ohlcvData.map(d => d.close);
    
    if (closes[last] > closes[last - 2] && closes[last - 2] > closes[last - 4]) {
      return 'HH/HL (Bullish)';
    } else if (closes[last] < closes[last - 2] && closes[last - 2] < closes[last - 4]) {
      return 'LL/LH (Bearish)';
    }
    
    return 'ChoCh (Neutral)';
  }

  private detectCandlePattern(ohlcvData: OHLCV[]): string {
    if (ohlcvData.length < 2) return 'Insufficient data';
    
    const last = ohlcvData[ohlcvData.length - 1];
    const prev = ohlcvData[ohlcvData.length - 2];
    
    // Bullish Engulfing
    if (last.close > last.open && last.open < prev.close && 
        prev.open > prev.close && last.close > prev.open) {
      return 'Bullish Engulfing';
    }
    
    // Bearish Engulfing
    if (last.close < last.open && last.open > prev.close && 
        prev.close > prev.open && last.close < prev.open) {
      return 'Bearish Engulfing';
    }
    
    // Hammer
    const bodySize = Math.abs(last.close - last.open);
    const lowerShadow = last.open - last.low;
    if (bodySize * 2 < lowerShadow && last.close > last.open) {
      return 'Hammer';
    }
    
    // Shooting Star
    const upperShadow = last.high - last.open;
    if (bodySize * 2 < upperShadow && last.close < last.open) {
      return 'Shooting Star';
    }
    
    return 'None';
  }

  private detectDivergence(ohlcvData: OHLCV[], indicators: any): string {
    if (ohlcvData.length < 10) return 'None';
    
    const last = ohlcvData.length - 1;
    const closes = ohlcvData.map(d => d.close);
    const rsi = indicators.rsi;
    
    // Check for bullish divergence (price making lower lows, RSI making higher lows)
    if (closes[last] < closes[last - 5] && rsi[last] > rsi[last - 5]) {
      return 'Bullish RSI Divergence';
    }
    
    // Check for bearish divergence (price making higher highs, RSI making lower highs)  
    if (closes[last] > closes[last - 5] && rsi[last] < rsi[last - 5]) {
      return 'Bearish RSI Divergence';
    }
    
    return 'None';
  }

  private getFGISentiment(fgiValue: number): string {
    if (fgiValue <= 20) return 'Extreme Fear';
    if (fgiValue <= 40) return 'Fear';  
    if (fgiValue <= 60) return 'Neutral';
    if (fgiValue <= 80) return 'Greed';
    return 'Extreme Greed';
  }

  private getVolumeSignal(ohlcvData: OHLCV[]): string {
    if (ohlcvData.length < 6) return 'Unknown';
    
    const currentVolume = ohlcvData[ohlcvData.length - 1].volume;
    const avgVolume = ohlcvData.slice(-6, -1).reduce((sum, d) => sum + d.volume, 0) / 5;
    
    return currentVolume > avgVolume ? 'Above Average' : 'Below Average';
  }

  private getTrendDirection(indicators: any): string {
    const last = indicators.ema10.length - 1;
    
    if (indicators.ema10[last] > indicators.ema20[last] && 
        indicators.ema20[last] > indicators.ema50[last] && 
        indicators.ema50[last] > indicators.ema200[last]) {
      return 'Strong Uptrend';
    }
    
    if (indicators.ema10[last] < indicators.ema20[last] && 
        indicators.ema20[last] < indicators.ema50[last] && 
        indicators.ema50[last] < indicators.ema200[last]) {
      return 'Strong Downtrend';
    }
    
    return 'Sideways';
  }

  private calculateSignalScores(ohlcvData: OHLCV[], indicators: any, fgiSentiment: string): {bullishScore: number, bearishScore: number} {
    const last = indicators.rsi.length - 1;
    let bullishScore = 0;
    let bearishScore = 0;

    // RSI signals
    const currentRsi = indicators.rsi[last];
    if (currentRsi < 30) bullishScore += this.signalWeights.rsi;
    if (currentRsi > 70) bearishScore += this.signalWeights.rsi;

    // Stoch RSI signals  
    const stochRsiK = indicators.stochRsiK[last];
    if (stochRsiK < 20) bullishScore += this.signalWeights.stochRsi;
    if (stochRsiK > 80) bearishScore += this.signalWeights.stochRsi;

    // EMA trend
    if (indicators.ema10[last] > indicators.ema20[last] && 
        indicators.ema20[last] > indicators.ema50[last]) {
      bullishScore += this.signalWeights.emaTrend;
    } else if (indicators.ema10[last] < indicators.ema20[last] && 
               indicators.ema20[last] < indicators.ema50[last]) {
      bearishScore += this.signalWeights.emaTrend;
    }

    // Fear & Greed Index
    if (['Fear', 'Extreme Fear'].includes(fgiSentiment)) {
      bullishScore += this.signalWeights.fgi;
    } else if (['Greed', 'Extreme Greed'].includes(fgiSentiment)) {
      bearishScore += this.signalWeights.fgi;
    }

    // Volume
    const volumeSignal = this.getVolumeSignal(ohlcvData);
    if (volumeSignal === 'Above Average') {
      // Volume confirms the current trend
      const trendDirection = this.getTrendDirection(indicators);
      if (trendDirection === 'Strong Uptrend') {
        bullishScore += this.signalWeights.volume;
      } else if (trendDirection === 'Strong Downtrend') {
        bearishScore += this.signalWeights.volume;
      }
    }

    return { bullishScore, bearishScore };
  }

  private generateTradingDecision(bullishScore: number, bearishScore: number, currentPrice: number, ohlcvData: OHLCV[]): any {
    const atr = this.calculateATR(ohlcvData, 14);
    const confidence = Math.min(Math.max((Math.max(bullishScore, bearishScore)) / 15, 0), 1);
    
    let decision = {
      verdict: 'NO_TRADE' as 'LONG' | 'SHORT' | 'NO_TRADE',
      confidence,
      entry: currentPrice,
      targets: [currentPrice, currentPrice, currentPrice],
      stopLoss: currentPrice,
      riskReward: 'N/A'
    };

    if (bullishScore >= this.minBullishScore && bullishScore > bearishScore) {
      const entry = currentPrice * 0.997; // Limit entry 0.3% below current
      const stopLoss = Math.min(currentPrice * 0.985, entry - (atr * 1.5));
      const target1 = entry + (atr * 1.5);
      const target2 = entry + (atr * 3);
      const target3 = entry + (atr * 5);
      
      decision = {
        verdict: 'LONG',
        confidence,
        entry,
        targets: [target1, target2, target3],
        stopLoss,
        riskReward: `1:${((target2 - entry) / Math.abs(entry - stopLoss)).toFixed(1)}`
      };
    } else if (bearishScore >= this.minBearishScore && bearishScore > bullishScore) {
      const entry = currentPrice * 1.003; // Limit entry 0.3% above current  
      const stopLoss = Math.max(currentPrice * 1.015, entry + (atr * 1.5));
      const target1 = entry - (atr * 1.5);
      const target2 = entry - (atr * 3);
      const target3 = entry - (atr * 5);
      
      decision = {
        verdict: 'SHORT',
        confidence,
        entry,
        targets: [target1, target2, target3],
        stopLoss,
        riskReward: `1:${(Math.abs(entry - target2) / Math.abs(stopLoss - entry)).toFixed(1)}`
      };
    }

    return decision;
  }

  private calculateATR(ohlcvData: OHLCV[], period: number): number {
    if (ohlcvData.length < period + 1) return 0;
    
    let atrSum = 0;
    for (let i = ohlcvData.length - period; i < ohlcvData.length; i++) {
      const current = ohlcvData[i];
      const previous = ohlcvData[i - 1];
      
      const tr1 = current.high - current.low;
      const tr2 = Math.abs(current.high - previous.close);
      const tr3 = Math.abs(current.low - previous.close);
      
      atrSum += Math.max(tr1, tr2, tr3);
    }
    
    return atrSum / period;
  }

  private generateReasoning(decision: string, analysis: any): string[] {
    const reasons = [];
    
    if (decision === 'LONG') {
      reasons.push(`🚀 LONG signal with ${(analysis.bullishScore).toFixed(1)}/15 bullish score`);
      
      if (analysis.currentRsi < 30) {
        reasons.push('RSI oversold condition suggests potential bounce');
      }
      if (analysis.fgiSentiment.includes('Fear')) {
        reasons.push('Market fear creates buying opportunity');
      }
      if (analysis.marketStructure.includes('Bullish')) {
        reasons.push('Bullish market structure with higher highs/lows');
      }
      if (analysis.trendDirection === 'Strong Uptrend') {
        reasons.push('Strong uptrend confirmed by EMA alignment');
      }
    } else if (decision === 'SHORT') {
      reasons.push(`🔻 SHORT signal with ${(analysis.bearishScore).toFixed(1)}/15 bearish score`);
      
      if (analysis.currentRsi > 70) {
        reasons.push('RSI overbought condition suggests potential pullback');
      }
      if (analysis.fgiSentiment.includes('Greed')) {
        reasons.push('Market greed indicates potential correction');
      }
      if (analysis.marketStructure.includes('Bearish')) {
        reasons.push('Bearish market structure with lower highs/lows');
      }
      if (analysis.trendDirection === 'Strong Downtrend') {
        reasons.push('Strong downtrend confirmed by EMA alignment');
      }
    } else {
      reasons.push('⛔ No clear trading signal detected');
      reasons.push(`Bullish score: ${analysis.bullishScore.toFixed(1)}, Bearish score: ${analysis.bearishScore.toFixed(1)}`);
      reasons.push('Wait for stronger confluence of signals');
    }
    
    if (analysis.candlePattern !== 'None') {
      reasons.push(`${analysis.candlePattern} pattern detected`);
    }
    
    if (analysis.divergence !== 'None') {
      reasons.push(`${analysis.divergence} spotted`);
    }
    
    return reasons;
  }
}