import axios from 'axios';

interface CoinResearchData {
  symbol: string;
  name: string;
  marketCap: number;
  volume24h: number;
  priceChange24h: number;
  binanceListed: boolean;
  marketPresence: number;
  teamProject: number;
  tokenomics: number;
  liquidityTVL: number;
  priceAction: number;
  sentiment: number;
  unlockRisk: string;
  community: number;
  utility: number;
  security: number;
  overallScore: number;
  verdict: 'BUY' | 'HOLD' | 'SELL' | 'AVOID';
  riskLevel: 'LOW' | 'MEDIUM' | 'HIGH';
  analysis: string[];
}

interface ResearchSummary {
  totalCoins: number;
  buyRecommendations: number;
  sellRecommendations: number;
  averageScore: number;
  topPerformers: CoinResearchData[];
  riskiest: CoinResearchData[];
}

export class CoinResearcher {
  private coinGeckoBaseUrl = 'https://api.coingecko.com/api/v3';
  private binanceListings: string[] = [];

  async initializeBinanceListings(): Promise<void> {
    try {
      const response = await axios.get('https://api.binance.com/api/v3/exchangeInfo');
      this.binanceListings = response.data.symbols.map((s: any) => s.symbol);
    } catch (error) {
      console.error('Failed to fetch Binance listings:', error);
      // Mock some popular listings
      this.binanceListings = ['BTCUSDT', 'ETHUSDT', 'SOLUSDT', 'ADAUSDT', 'DOTUSDT'];
    }
  }

  async researchCoin(symbol: string): Promise<CoinResearchData | null> {
    try {
      // For demo purposes, we'll simulate comprehensive research
      const mockData = this.generateMockResearchData(symbol);
      return mockData;
    } catch (error) {
      console.error(`Failed to research coin ${symbol}:`, error);
      return null;
    }
  }

  private generateMockResearchData(symbol: string): CoinResearchData {
    const isMajorCoin = ['BTC', 'ETH', 'SOL', 'ADA'].includes(symbol);
    const baseScore = isMajorCoin ? 70 : 40 + Math.random() * 40;
    
    // Generate realistic looking data
    const marketCap = isMajorCoin ? 
      Math.random() * 500_000_000_000 + 100_000_000_000 : // $100B - $600B for major coins
      Math.random() * 10_000_000_000 + 100_000_000; // $100M - $10B for others

    const volume24h = marketCap * (0.01 + Math.random() * 0.1); // 1-11% of market cap
    const priceChange24h = (Math.random() - 0.5) * 20; // -10% to +10%
    
    // Calculate individual scores
    const scores = {
      marketPresence: this.calculateMarketPresence(marketCap, volume24h, symbol),
      teamProject: isMajorCoin ? 80 + Math.random() * 20 : 50 + Math.random() * 40,
      tokenomics: 60 + Math.random() * 30,
      liquidityTVL: this.calculateLiquidityScore(marketCap),
      priceAction: this.calculatePriceActionScore(priceChange24h),
      sentiment: 40 + Math.random() * 50,
      community: isMajorCoin ? 80 + Math.random() * 20 : 30 + Math.random() * 50,
      utility: isMajorCoin ? 85 + Math.random() * 15 : 40 + Math.random() * 40,
      security: isMajorCoin ? 90 + Math.random() * 10 : 50 + Math.random() * 30
    };

    const overallScore = Object.values(scores).reduce((sum, score) => sum + score, 0) / Object.keys(scores).length;
    
    return {
      symbol,
      name: this.getCoinName(symbol),
      marketCap,
      volume24h,
      priceChange24h,
      binanceListed: this.binanceListings.includes(`${symbol}USDT`),
      marketPresence: scores.marketPresence,
      teamProject: scores.teamProject,
      tokenomics: scores.tokenomics,
      liquidityTVL: scores.liquidityTVL,
      priceAction: scores.priceAction,
      sentiment: scores.sentiment,
      unlockRisk: this.calculateUnlockRisk(),
      community: scores.community,
      utility: scores.utility,
      security: scores.security,
      overallScore,
      verdict: this.determineVerdict(overallScore),
      riskLevel: this.determineRiskLevel(overallScore, scores.security),
      analysis: this.generateAnalysis(symbol, scores, overallScore)
    };
  }

  private calculateMarketPresence(marketCap: number, volume24h: number, symbol: string): number {
    let score = 0;
    
    // Market cap score
    if (marketCap > 10_000_000_000) score += 30; // $10B+
    else if (marketCap > 1_000_000_000) score += 20; // $1B+
    else if (marketCap > 100_000_000) score += 10; // $100M+
    
    // Volume score
    const volumeRatio = volume24h / marketCap;
    if (volumeRatio > 0.1) score += 25; // High turnover
    else if (volumeRatio > 0.05) score += 15;
    else if (volumeRatio > 0.01) score += 10;
    
    // Exchange listing bonus
    if (this.binanceListings.includes(`${symbol}USDT`)) score += 20;
    
    return Math.min(100, score);
  }

  private calculateLiquidityScore(marketCap: number): number {
    // Simulate TVL based on market cap
    const estimatedTVL = marketCap * (0.1 + Math.random() * 0.3);
    const tvlRatio = estimatedTVL / marketCap;
    
    if (tvlRatio > 0.3) return 80 + Math.random() * 20;
    if (tvlRatio > 0.2) return 60 + Math.random() * 20;
    if (tvlRatio > 0.1) return 40 + Math.random() * 20;
    return 20 + Math.random() * 20;
  }

  private calculatePriceActionScore(priceChange: number): number {
    const baseScore = 50;
    const changeImpact = Math.min(30, Math.abs(priceChange) * 2);
    return priceChange > 0 ? baseScore + changeImpact : baseScore - changeImpact;
  }

  private calculateUnlockRisk(): string {
    const risks = ['Low', 'Medium', 'High'];
    return risks[Math.floor(Math.random() * risks.length)];
  }

  private getCoinName(symbol: string): string {
    const names: Record<string, string> = {
      'BTC': 'Bitcoin',
      'ETH': 'Ethereum',
      'SOL': 'Solana',
      'ADA': 'Cardano',
      'DOT': 'Polkadot',
      'LINK': 'Chainlink',
      'UNI': 'Uniswap',
      'AVAX': 'Avalanche',
      'MATIC': 'Polygon',
      'ATOM': 'Cosmos'
    };
    return names[symbol] || `${symbol} Token`;
  }

  private determineVerdict(score: number): 'BUY' | 'HOLD' | 'SELL' | 'AVOID' {
    if (score >= 80) return 'BUY';
    if (score >= 60) return 'HOLD';
    if (score >= 40) return 'SELL';
    return 'AVOID';
  }

  private determineRiskLevel(score: number, securityScore: number): 'LOW' | 'MEDIUM' | 'HIGH' {
    if (score >= 70 && securityScore >= 80) return 'LOW';
    if (score >= 50 && securityScore >= 60) return 'MEDIUM';
    return 'HIGH';
  }

  private generateAnalysis(symbol: string, scores: any, overallScore: number): string[] {
    const analysis: string[] = [];
    
    if (scores.marketPresence > 70) {
      analysis.push("✅ Strong market presence with good liquidity");
    } else if (scores.marketPresence < 40) {
      analysis.push("⚠️ Limited market presence and liquidity concerns");
    }
    
    if (scores.utility > 75) {
      analysis.push("✅ Strong fundamental utility and use case");
    }
    
    if (scores.security < 50) {
      analysis.push("🔴 Security concerns identified");
    }
    
    if (overallScore > 80) {
      analysis.push("🎯 High confidence investment opportunity");
    } else if (overallScore < 40) {
      analysis.push("⛔ High risk - proceed with caution");
    }
    
    return analysis;
  }

  async generateResearchSummary(symbols: string[]): Promise<ResearchSummary> {
    await this.initializeBinanceListings();
    
    const researches = await Promise.all(
      symbols.map(symbol => this.researchCoin(symbol))
    );
    
    const validResearches = researches.filter(r => r !== null) as CoinResearchData[];
    
    const buyCount = validResearches.filter(r => r.verdict === 'BUY').length;
    const sellCount = validResearches.filter(r => r.verdict === 'SELL' || r.verdict === 'AVOID').length;
    const avgScore = validResearches.reduce((sum, r) => sum + r.overallScore, 0) / validResearches.length;
    
    const topPerformers = [...validResearches]
      .sort((a, b) => b.overallScore - a.overallScore)
      .slice(0, 5);
    
    const riskiest = [...validResearches]
      .filter(r => r.riskLevel === 'HIGH')
      .sort((a, b) => a.overallScore - b.overallScore)
      .slice(0, 3);
    
    return {
      totalCoins: validResearches.length,
      buyRecommendations: buyCount,
      sellRecommendations: sellCount,
      averageScore: avgScore,
      topPerformers,
      riskiest
    };
  }
}