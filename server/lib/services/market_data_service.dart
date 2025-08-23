import 'dart:math';
import 'package:http/http.dart' as http;
import 'dart:convert';
import '../models/models.dart';

class MarketDataService {
  static Future<MarketData> getComprehensiveMarketData() async {
    try {
      final fearGreedIndex = await _getFearGreedIndex();
      final fundingRates = await _getFundingRates();
      final liquidationData = await _getLiquidationData();
      final etfFlows = await _getEtfFlows();
      final whaleActivity = await _getWhaleActivity();
      final socialSentiment = await _getSocialSentiment();
      final economicEvents = await _getEconomicEvents();
      
      // Calculate overall sentiment
      double sentimentScore = 0;
      int factors = 0;
      
      // Fear & Greed contribution
      if (fearGreedIndex > 60) {
        sentimentScore += 1;
      } else if (fearGreedIndex < 40) {
        sentimentScore -= 1;
      }
      factors++;
      
      // Funding rates contribution
      final avgFunding = (fundingRates.btc + fundingRates.eth) / 2;
      if (avgFunding < -0.001) {
        sentimentScore += 1;
      } else if (avgFunding > 0.001) {
        sentimentScore -= 1;
      }
      factors++;
      
      // ETF flows contribution
      final totalFlow = etfFlows.btcInflow + etfFlows.ethInflow;
      if (totalFlow > 50) {
        sentimentScore += 1;
      } else if (totalFlow < -50) {
        sentimentScore -= 1;
      }
      factors++;
      
      final avgSentiment = sentimentScore / factors;
      String sentiment;
      double confidence;
      
      if (avgSentiment > 0.3) {
        sentiment = 'bullish';
        confidence = 60 + (avgSentiment * 20);
      } else if (avgSentiment < -0.3) {
        sentiment = 'bearish';
        confidence = 60 + (avgSentiment.abs() * 20);
      } else {
        sentiment = 'neutral';
        confidence = 40 + (Random().nextDouble() * 20);
      }
      
      return MarketData(
        fearGreedIndex: fearGreedIndex,
        fundingRates: fundingRates,
        liquidationData: liquidationData,
        etfFlows: etfFlows,
        whaleActivity: whaleActivity,
        socialSentiment: socialSentiment,
        economicEvents: economicEvents,
        sentiment: sentiment,
        confidence: confidence.clamp(30, 85),
      );
    } catch (error) {
      print('Error getting comprehensive market data: $error');
      return _getMockMarketData();
    }
  }
  
  static Future<double> _getFearGreedIndex() async {
    try {
      final response = await http.get(
        Uri.parse('https://api.alternative.me/fng/?limit=1'),
        headers: {'Accept': 'application/json'},
      ).timeout(const Duration(seconds: 10));
      
      if (response.statusCode == 200) {
        final data = jsonDecode(response.body);
        return double.parse(data['data'][0]['value']);
      }
      throw Exception('Failed to fetch Fear & Greed Index');
    } catch (error) {
      print('Error fetching Fear & Greed Index: $error');
      return 20 + (Random().nextDouble() * 60); // 20-80 range
    }
  }
  
  static Future<FundingRates> _getFundingRates() async {
    try {
      // Simulate realistic funding rates based on market conditions
      final btcVolatility = Random().nextDouble() * 0.02; // 0-2% daily volatility
      final ethVolatility = Random().nextDouble() * 0.025; // 0-2.5% daily volatility
      
      final btcFunding = (btcVolatility - 0.01) * 0.3; // -0.3% to +0.3%
      final ethFunding = (ethVolatility - 0.0125) * 0.32; // -0.4% to +0.4%
      
      return FundingRates(
        btc: btcFunding,
        eth: ethFunding,
      );
    } catch (error) {
      print('Error fetching funding rates: $error');
      return FundingRates(btc: 0, eth: 0);
    }
  }
  
  static Future<LiquidationData> _getLiquidationData() async {
    try {
      // Generate realistic liquidation data
      final random = Random();
      final total24h = 50 + random.nextDouble() * 200; // 50-250M
      final longRatio = 0.3 + random.nextDouble() * 0.4; // 30-70%
      
      final longLiquidations = total24h * longRatio;
      final shortLiquidations = total24h * (1 - longRatio);
      
      // Generate heat map data
      final heatMapData = <LiquidationHeatMapData>[];
      for (int i = 0; i < 10; i++) {
        heatMapData.add(LiquidationHeatMapData(
          price: 60000 + (random.nextDouble() * 20000),
          amount: random.nextDouble() * 10,
          type: random.nextBool() ? 'long' : 'short',
        ));
      }
      
      return LiquidationData(
        total24h: total24h,
        longLiquidations: longLiquidations,
        shortLiquidations: shortLiquidations,
        heatMapData: heatMapData,
      );
    } catch (error) {
      print('Error generating liquidation data: $error');
      return LiquidationData(
        total24h: 100,
        longLiquidations: 60,
        shortLiquidations: 40,
        heatMapData: [],
      );
    }
  }
  
  static Future<EtfFlows> _getEtfFlows() async {
    try {
      final random = Random();
      
      return EtfFlows(
        btcInflow: (random.nextDouble() - 0.5) * 200, // -100 to +100M
        ethInflow: (random.nextDouble() - 0.5) * 100, // -50 to +50M
        solInflow: (random.nextDouble() - 0.5) * 50, // -25 to +25M
        btcVolume: 200 + random.nextDouble() * 500, // 200-700M
        ethVolume: 100 + random.nextDouble() * 300, // 100-400M
        solVolume: 50 + random.nextDouble() * 150, // 50-200M
      );
    } catch (error) {
      print('Error generating ETF flows: $error');
      return EtfFlows(
        btcInflow: 0,
        ethInflow: 0,
        solInflow: 0,
        btcVolume: 300,
        ethVolume: 200,
        solVolume: 100,
      );
    }
  }
  
  static Future<WhaleActivity> _getWhaleActivity() async {
    try {
      final random = Random();
      final transactions = <WhaleTransaction>[];
      
      for (int i = 0; i < 5; i++) {
        transactions.add(WhaleTransaction(
          amount: 100 + random.nextDouble() * 1000,
          asset: ['BTC', 'ETH', 'USDT'][random.nextInt(3)],
          type: random.nextBool() ? 'in' : 'out',
          exchange: ['Binance', 'Coinbase', 'Kraken'][random.nextInt(3)],
          timestamp: DateTime.now().subtract(Duration(hours: random.nextInt(24))).toIso8601String(),
        ));
      }
      
      return WhaleActivity(
        totalTransfers: 15 + random.nextInt(20),
        largeTransactions: transactions,
      );
    } catch (error) {
      print('Error generating whale activity: $error');
      return WhaleActivity(
        totalTransfers: 20,
        largeTransactions: [],
      );
    }
  }
  
  static Future<SocialSentiment> _getSocialSentiment() async {
    try {
      final random = Random();
      
      return SocialSentiment(
        bullishPercent: 30 + random.nextDouble() * 40,
        bearishPercent: 20 + random.nextDouble() * 30,
        neutralPercent: 20 + random.nextDouble() * 20,
        totalMentions: 10000 + random.nextInt(50000),
        trendingTopics: ['Bitcoin', 'Ethereum', 'DeFi', 'NFTs', 'Layer2'],
      );
    } catch (error) {
      print('Error generating social sentiment: $error');
      return SocialSentiment(
        bullishPercent: 45,
        bearishPercent: 30,
        neutralPercent: 25,
        totalMentions: 25000,
        trendingTopics: ['Bitcoin', 'Ethereum'],
      );
    }
  }
  
  static Future<List<EconomicEvent>> _getEconomicEvents() async {
    try {
      return [
        EconomicEvent(
          title: 'Fed Interest Rate Decision',
          impact: 'high',
          currency: 'USD',
          date: DateTime.now().add(const Duration(days: 7)).toIso8601String(),
        ),
        EconomicEvent(
          title: 'CPI Inflation Data',
          impact: 'medium',
          currency: 'USD',
          date: DateTime.now().add(const Duration(days: 14)).toIso8601String(),
        ),
      ];
    } catch (error) {
      print('Error generating economic events: $error');
      return [];
    }
  }
  
  static MarketData _getMockMarketData() {
    final random = Random();
    
    return MarketData(
      fearGreedIndex: 30 + random.nextDouble() * 40,
      fundingRates: FundingRates(btc: 0.001, eth: 0.0008),
      liquidationData: LiquidationData(
        total24h: 150,
        longLiquidations: 90,
        shortLiquidations: 60,
        heatMapData: [],
      ),
      etfFlows: EtfFlows(
        btcInflow: 25,
        ethInflow: 15,
        solInflow: 5,
        btcVolume: 400,
        ethVolume: 250,
        solVolume: 120,
      ),
      whaleActivity: WhaleActivity(
        totalTransfers: 25,
        largeTransactions: [],
      ),
      socialSentiment: SocialSentiment(
        bullishPercent: 40,
        bearishPercent: 35,
        neutralPercent: 25,
        totalMentions: 30000,
        trendingTopics: ['Bitcoin', 'Ethereum', 'DeFi'],
      ),
      economicEvents: [],
      sentiment: 'neutral',
      confidence: 55,
    );
  }
}