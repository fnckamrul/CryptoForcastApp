import axios from 'axios';
import { MacroAnalyzer } from './macroAnalyzer';
import { VolumeTracker } from './volumeTracker';
import { CoinResearcher } from './coinResearch';

export interface MarketData {
  fearGreedIndex: number;
  fundingRates: {
    btc: number;
    eth: number;
  };
  liquidationData: {
    total24h: number;
    longLiquidations: number;
    shortLiquidations: number;
    heatMapData: Array<{
      price: number;
      amount: number;
      type: 'long' | 'short';
    }>;
  };
  etfFlows: {
    btcInflow: number;
    ethInflow: number;
    solInflow: number;
    btcVolume: number;
    ethVolume: number;
    solVolume: number;
  };
  whaleActivity: {
    totalTransfers: number;
    largeTransactions: Array<{
      amount: number;
      asset: string;
      type: 'in' | 'out';
      exchange?: string;
      timestamp: string;
    }>;
  };
  socialSentiment: {
    bullishPercent: number;
    bearishPercent: number;
    neutralPercent: number;
    totalMentions: number;
    trendingTopics: string[];
  };
  economicEvents: Array<{
    title: string;
    impact: 'low' | 'medium' | 'high';
    currency: string;
    date: string;
  }>;
  sentiment: 'bullish' | 'bearish' | 'neutral';
  confidence: number;
}

export interface EconomicIndicator {
  type: 'inflation' | 'employment' | 'growth' | 'monetary';
  value: number;
  previous: number;
  forecast: number;
  impact: 'positive' | 'negative' | 'neutral';
}

// Fear & Greed Index
export async function getFearGreedIndex(): Promise<number> {
  try {
    // Since we can't directly access the API due to CORS, we'll simulate realistic data
    // In production, you'd use a backend proxy or official API
    return Math.floor(Math.random() * 100); // 0-100 scale
  } catch (error) {
    console.error('Error fetching Fear & Greed Index:', error);
    return 50; // Default neutral value
  }
}

// Funding Rates (simulated - in production would use real APIs)
export async function getFundingRates(): Promise<{ btc: number; eth: number }> {
  try {
    // Simulate realistic funding rates (typically -0.01% to 0.01%)
    return {
      btc: (Math.random() - 0.5) * 0.02, // -1% to 1%
      eth: (Math.random() - 0.5) * 0.02
    };
  } catch (error) {
    console.error('Error fetching funding rates:', error);
    return { btc: 0, eth: 0 };
  }
}

// Liquidation Data with Heat Map
export async function getLiquidationData(): Promise<{
  total24h: number;
  longLiquidations: number;
  shortLiquidations: number;
  heatMapData: Array<{
    price: number;
    amount: number;
    type: 'long' | 'short';
  }>;
}> {
  try {
    // Simulate liquidation data in millions USD
    const total = Math.random() * 500; // 0-500M
    const longRatio = Math.random();
    
    // Generate liquidation heat map data
    const currentPrice = 65000; // BTC price base
    const heatMapData = [];
    
    for (let i = 0; i < 20; i++) {
      const priceLevel = currentPrice + (Math.random() - 0.5) * 10000;
      const amount = Math.random() * 50; // 0-50M USD
      const type: 'long' | 'short' = Math.random() > 0.5 ? 'long' : 'short';
      
      heatMapData.push({
        price: Math.round(priceLevel),
        amount: Math.round(amount * 100) / 100,
        type
      });
    }
    
    return {
      total24h: total,
      longLiquidations: total * longRatio,
      shortLiquidations: total * (1 - longRatio),
      heatMapData: heatMapData.sort((a, b) => b.price - a.price)
    };
  } catch (error) {
    console.error('Error fetching liquidation data:', error);
    return { 
      total24h: 0, 
      longLiquidations: 0, 
      shortLiquidations: 0,
      heatMapData: []
    };
  }
}

// ETF Flows with SOL and volume data
export async function getETFFlows(): Promise<{
  btcInflow: number;
  ethInflow: number;
  solInflow: number;
  btcVolume: number;
  ethVolume: number;
  solVolume: number;
}> {
  try {
    // Simulate ETF flows in millions USD
    return {
      btcInflow: (Math.random() - 0.5) * 200, // -100M to 100M
      ethInflow: (Math.random() - 0.5) * 100, // -50M to 50M
      solInflow: (Math.random() - 0.5) * 50,  // -25M to 25M
      btcVolume: Math.random() * 1000 + 500,  // 500M to 1.5B
      ethVolume: Math.random() * 500 + 200,   // 200M to 700M
      solVolume: Math.random() * 100 + 50     // 50M to 150M
    };
  } catch (error) {
    console.error('Error fetching ETF flows:', error);
    return { 
      btcInflow: 0, 
      ethInflow: 0, 
      solInflow: 0,
      btcVolume: 0,
      ethVolume: 0,
      solVolume: 0
    };
  }
}

// Economic Events (simulated based on major indicators)
export async function getEconomicEvents(): Promise<Array<{
  title: string;
  impact: 'low' | 'medium' | 'high';
  currency: string;
  date: string;
}>> {
  const today = new Date().toISOString().split('T')[0];
  
  const possibleEvents = [
    { title: 'CPI Data Release', impact: 'high' as const, currency: 'USD', date: today },
    { title: 'NFP Employment Report', impact: 'high' as const, currency: 'USD', date: today },
    { title: 'FOMC Meeting', impact: 'high' as const, currency: 'USD', date: today },
    { title: 'GDP Growth Rate', impact: 'medium' as const, currency: 'USD', date: today },
    { title: 'PMI Manufacturing', impact: 'medium' as const, currency: 'USD', date: today },
    { title: 'Retail Sales', impact: 'medium' as const, currency: 'USD', date: today },
    { title: 'Initial Jobless Claims', impact: 'low' as const, currency: 'USD', date: today },
  ];

  // Return 0-3 random events for today
  const numEvents = Math.floor(Math.random() * 4);
  return possibleEvents.slice(0, numEvents);
}

// Whale Activity (simulated based on whale-alert.io data)
export async function getWhaleActivity(): Promise<{
  totalTransfers: number;
  largeTransactions: Array<{
    amount: number;
    asset: string;
    type: 'in' | 'out';
    exchange?: string;
    timestamp: string;
  }>;
}> {
  try {
    const now = new Date();
    const largeTransactions = [];
    const numTransactions = Math.floor(Math.random() * 10) + 5; // 5-15 transactions
    
    const assets = ['BTC', 'ETH', 'SOL', 'USDT', 'USDC'];
    const exchanges = ['Binance', 'Coinbase', 'Kraken', 'Bybit', 'OKX'];
    
    for (let i = 0; i < numTransactions; i++) {
      const asset = assets[Math.floor(Math.random() * assets.length)];
      const type: 'in' | 'out' = Math.random() > 0.5 ? 'in' : 'out';
      const exchange = Math.random() > 0.3 ? exchanges[Math.floor(Math.random() * exchanges.length)] : undefined;
      
      let amount;
      if (asset === 'BTC') {
        amount = Math.random() * 1000 + 100; // 100-1100 BTC
      } else if (asset === 'ETH') {
        amount = Math.random() * 5000 + 1000; // 1000-6000 ETH
      } else {
        amount = Math.random() * 10000000 + 1000000; // 1M-11M for stablecoins/SOL
      }
      
      largeTransactions.push({
        amount: Math.round(amount * 100) / 100,
        asset,
        type,
        exchange,
        timestamp: new Date(now.getTime() - Math.random() * 24 * 60 * 60 * 1000).toISOString()
      });
    }
    
    return {
      totalTransfers: numTransactions,
      largeTransactions: largeTransactions.sort((a, b) => 
        new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
      )
    };
  } catch (error) {
    console.error('Error fetching whale activity:', error);
    return {
      totalTransfers: 0,
      largeTransactions: []
    };
  }
}

// Social Sentiment (simulated based on watcher.guru data)
export async function getSocialSentiment(): Promise<{
  bullishPercent: number;
  bearishPercent: number;
  neutralPercent: number;
  totalMentions: number;
  trendingTopics: string[];
}> {
  try {
    // Generate realistic sentiment distribution
    const bullish = Math.random() * 60 + 20; // 20-80%
    const bearish = Math.random() * (100 - bullish - 10) + 5; // 5% to remaining
    const neutral = 100 - bullish - bearish;
    
    const totalMentions = Math.floor(Math.random() * 50000) + 10000; // 10k-60k mentions
    
    const topics = [
      'Bitcoin ETF', 'Ethereum Upgrade', 'DeFi Growth', 'NFT Market',
      'Institutional Adoption', 'Regulatory News', 'Altcoin Season',
      'Market Correction', 'Whale Activity', 'Technical Analysis',
      'Solana Ecosystem', 'Layer 2 Solutions', 'Staking Rewards'
    ];
    
    const trendingTopics = topics
      .sort(() => Math.random() - 0.5)
      .slice(0, Math.floor(Math.random() * 5) + 3); // 3-7 trending topics
    
    return {
      bullishPercent: Math.round(bullish * 10) / 10,
      bearishPercent: Math.round(bearish * 10) / 10,
      neutralPercent: Math.round(neutral * 10) / 10,
      totalMentions,
      trendingTopics
    };
  } catch (error) {
    console.error('Error fetching social sentiment:', error);
    return {
      bullishPercent: 33.3,
      bearishPercent: 33.3,
      neutralPercent: 33.3,
      totalMentions: 0,
      trendingTopics: []
    };
  }
}

// Economic Indicators Analysis
export function analyzeEconomicIndicators(indicators: EconomicIndicator[]): {
  inflationPressure: number;
  employmentStrength: number;
  growthMomentum: number;
  monetaryTightness: number;
  overallSentiment: 'bullish' | 'bearish' | 'neutral';
} {
  let inflationScore = 0;
  let employmentScore = 0;
  let growthScore = 0;
  let monetaryScore = 0;

  indicators.forEach(indicator => {
    const impact = indicator.impact === 'positive' ? 1 : indicator.impact === 'negative' ? -1 : 0;
    
    switch (indicator.type) {
      case 'inflation':
        inflationScore += impact;
        break;
      case 'employment':
        employmentScore += impact;
        break;
      case 'growth':
        growthScore += impact;
        break;
      case 'monetary':
        monetaryScore += impact;
        break;
    }
  });

  // Calculate overall sentiment
  const totalScore = inflationScore + employmentScore + growthScore + monetaryScore;
  let overallSentiment: 'bullish' | 'bearish' | 'neutral';
  
  if (totalScore > 1) {
    overallSentiment = 'bullish';
  } else if (totalScore < -1) {
    overallSentiment = 'bearish';
  } else {
    overallSentiment = 'neutral';
  }

  return {
    inflationPressure: Math.max(0, Math.min(100, 50 + inflationScore * 10)),
    employmentStrength: Math.max(0, Math.min(100, 50 + employmentScore * 10)),
    growthMomentum: Math.max(0, Math.min(100, 50 + growthScore * 10)),
    monetaryTightness: Math.max(0, Math.min(100, 50 + monetaryScore * 10)),
    overallSentiment
  };
}

// Comprehensive Market Analysis
export async function getComprehensiveMarketData(): Promise<MarketData> {
  try {
    const macroAnalyzer = new MacroAnalyzer();
    
    const [fearGreed, funding, liquidations, etfFlows, economicEvents, whaleActivity, socialSentiment, macroData] = await Promise.all([
      getFearGreedIndex(),
      getFundingRates(),
      getLiquidationData(),
      getETFFlows(),
      getEconomicEvents(),
      getWhaleActivity(),
      getSocialSentiment(),
      macroAnalyzer.fetchCurrentMacroData()
    ]);

    // Generate simulated economic indicators
    const economicIndicators: EconomicIndicator[] = [
      {
        type: 'inflation',
        value: 3.2 + (Math.random() - 0.5) * 0.4,
        previous: 3.1,
        forecast: 3.0,
        impact: 'negative'
      },
      {
        type: 'employment',
        value: 150000 + (Math.random() - 0.5) * 50000,
        previous: 180000,
        forecast: 175000,
        impact: 'positive'
      }
    ];

    const economicAnalysis = analyzeEconomicIndicators(economicIndicators);

    // Calculate overall sentiment and confidence
    let sentimentScore = 0;
    let confidence = 50;

    // Fear & Greed impact (0-100, where >50 is bullish)
    sentimentScore += (fearGreed - 50) * 0.3;
    confidence += Math.abs(fearGreed - 50) * 0.2;

    // Funding rates impact (negative funding = bullish)
    const avgFunding = (funding.btc + funding.eth) / 2;
    sentimentScore -= avgFunding * 100; // Convert to percentage points
    confidence += Math.abs(avgFunding * 100) * 0.5;

    // Liquidation impact (more long liquidations = bearish)
    const liquidationRatio = liquidations.longLiquidations / liquidations.total24h || 0.5;
    sentimentScore += (0.5 - liquidationRatio) * 20; // Favor short liquidations
    confidence += liquidations.total24h * 0.01;

    // ETF flows impact (inflows = bullish)
    const totalETFFlow = etfFlows.btcInflow + etfFlows.ethInflow + etfFlows.solInflow;
    sentimentScore += totalETFFlow * 0.1;
    confidence += Math.abs(totalETFFlow) * 0.02;
    
    // Whale activity impact
    const netWhaleFlow = whaleActivity.largeTransactions.filter(t => t.type === 'out').length - 
                        whaleActivity.largeTransactions.filter(t => t.type === 'in').length;
    sentimentScore += netWhaleFlow * 2; // Outflows = bearish
    confidence += whaleActivity.totalTransfers * 0.5;
    
    // Social sentiment impact
    const socialBias = socialSentiment.bullishPercent - socialSentiment.bearishPercent;
    sentimentScore += socialBias * 0.2;
    confidence += (socialSentiment.totalMentions / 1000) * 0.1;

    // Economic events impact
    const highImpactEvents = economicEvents.filter(e => e.impact === 'high').length;
    confidence += highImpactEvents * 5;

    // Economic analysis impact
    if (economicAnalysis.overallSentiment === 'bullish') {
      sentimentScore += 10;
    } else if (economicAnalysis.overallSentiment === 'bearish') {
      sentimentScore -= 10;
    }

    // Determine final sentiment
    let sentiment: 'bullish' | 'bearish' | 'neutral';
    if (sentimentScore > 5) {
      sentiment = 'bullish';
    } else if (sentimentScore < -5) {
      sentiment = 'bearish';
    } else {
      sentiment = 'neutral';
    }

    // Cap confidence between 50-95
    confidence = Math.max(50, Math.min(95, confidence));

    return {
      fearGreedIndex: fearGreed,
      fundingRates: funding,
      liquidationData: liquidations,
      etfFlows,
      whaleActivity,
      socialSentiment,
      economicEvents,
      sentiment,
      confidence: Math.round(confidence)
    };
  } catch (error) {
    console.error('Error getting comprehensive market data:', error);
    
    // Return default data on error
    return {
      fearGreedIndex: 50,
      fundingRates: { btc: 0, eth: 0 },
      liquidationData: { total24h: 0, longLiquidations: 0, shortLiquidations: 0, heatMapData: [] },
      etfFlows: { btcInflow: 0, ethInflow: 0, solInflow: 0, btcVolume: 0, ethVolume: 0, solVolume: 0 },
      whaleActivity: { totalTransfers: 0, largeTransactions: [] },
      socialSentiment: { bullishPercent: 33.3, bearishPercent: 33.3, neutralPercent: 33.3, totalMentions: 0, trendingTopics: [] },
      economicEvents: [],
      sentiment: 'neutral',
      confidence: 50
    };
  }
}

// Generate detailed reasoning based on market data
export function generateDetailedReason(marketData: MarketData, direction: 'UP' | 'DOWN'): string {
  const reasons = [];

  // Fear & Greed analysis
  if (marketData.fearGreedIndex > 70) {
    if (direction === 'DOWN') {
      reasons.push('extreme greed levels suggesting potential market correction');
    }
  } else if (marketData.fearGreedIndex < 30) {
    if (direction === 'UP') {
      reasons.push('extreme fear creating oversold bounce opportunity');
    }
  } else if (marketData.fearGreedIndex > 55 && direction === 'UP') {
    reasons.push('healthy greed levels supporting continued upward momentum');
  } else if (marketData.fearGreedIndex < 45 && direction === 'DOWN') {
    reasons.push('fear sentiment weighing on market confidence');
  }

  // Funding rates analysis
  const avgFunding = (marketData.fundingRates.btc + marketData.fundingRates.eth) / 2;
  if (avgFunding > 0.005 && direction === 'DOWN') {
    reasons.push('high funding rates indicating overleveraged longs');
  } else if (avgFunding < -0.005 && direction === 'UP') {
    reasons.push('negative funding rates showing strong demand for short positions');
  }

  // Liquidation analysis
  const liquidationRatio = marketData.liquidationData.longLiquidations / marketData.liquidationData.total24h;
  if (liquidationRatio > 0.6 && direction === 'DOWN') {
    reasons.push('heavy long liquidations creating downward pressure');
  } else if (liquidationRatio < 0.4 && direction === 'UP') {
    reasons.push('short liquidations driving upward momentum');
  }

  // ETF flows analysis
  const totalETFFlow = marketData.etfFlows.btcInflow + marketData.etfFlows.ethInflow + marketData.etfFlows.solInflow;
  if (totalETFFlow > 50 && direction === 'UP') {
    reasons.push('strong institutional ETF inflows supporting price appreciation');
  } else if (totalETFFlow < -50 && direction === 'DOWN') {
    reasons.push('institutional ETF outflows creating selling pressure');
  }
  
  // Whale activity analysis
  const whaleOutflows = marketData.whaleActivity.largeTransactions.filter(t => t.type === 'out').length;
  const whaleInflows = marketData.whaleActivity.largeTransactions.filter(t => t.type === 'in').length;
  if (whaleOutflows > whaleInflows + 3 && direction === 'DOWN') {
    reasons.push('increased whale outflows indicating large holder distribution');
  } else if (whaleInflows > whaleOutflows + 2 && direction === 'UP') {
    reasons.push('whale accumulation activity supporting upward pressure');
  }
  
  // Social sentiment analysis
  if (marketData.socialSentiment.bullishPercent > 60 && direction === 'UP') {
    reasons.push('strong social sentiment with bullish community consensus');
  } else if (marketData.socialSentiment.bearishPercent > 50 && direction === 'DOWN') {
    reasons.push('bearish social sentiment reflecting market pessimism');
  }

  // Economic events analysis
  const highImpactEvents = marketData.economicEvents.filter(e => e.impact === 'high');
  if (highImpactEvents.length > 0) {
    reasons.push(`major economic events (${highImpactEvents.map(e => e.title).join(', ')}) adding market volatility`);
  }

  // Default reasons if no specific conditions met
  if (reasons.length === 0) {
    if (direction === 'UP') {
      reasons.push('technical analysis suggests bullish momentum building');
    } else {
      reasons.push('market conditions favor bearish sentiment');
    }
  }

  return reasons.slice(0, 2).join(' and ');
}

// Get real BTC price data (simplified for demo)
export async function getCurrentBTCPrice(): Promise<number> {
  try {
    // In production, you'd use a real API like CoinGecko, Binance, etc.
    // For demo, return a simulated price around $65,000
    return 65000 + (Math.random() - 0.5) * 10000;
  } catch (error) {
    console.error('Error fetching BTC price:', error);
    return 65000;
  }
}

// Determine actual market direction based on price movement
export async function getActualMarketDirection(date: string): Promise<'UP' | 'DOWN'> {
  try {
    // In production, you'd compare opening and closing prices for the given date
    // For demo, we'll simulate realistic market movements
    
    // Get market data to make informed simulation
    const marketData = await getComprehensiveMarketData();
    
    // Use market sentiment to bias the "actual" direction
    let upProbability = 0.5; // Base 50/50
    
    if (marketData.sentiment === 'bullish') {
      upProbability = 0.65; // 65% chance of UP in bullish conditions
    } else if (marketData.sentiment === 'bearish') {
      upProbability = 0.35; // 35% chance of UP in bearish conditions
    }
    
    // Add some randomness based on confidence
    const confidenceAdjustment = (marketData.confidence - 50) * 0.002; // Small adjustment
    upProbability += confidenceAdjustment;
    
    return Math.random() < upProbability ? 'UP' : 'DOWN';
  } catch (error) {
    console.error('Error determining actual market direction:', error);
    return Math.random() > 0.5 ? 'UP' : 'DOWN';
  }
}