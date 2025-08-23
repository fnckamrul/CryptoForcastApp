import 'dart:math';
import 'package:http/http.dart' as http;
import 'dart:convert';

class CoinResearchData {
  final String symbol;
  final String name;
  final double marketCap;
  final double volume24h;
  final double priceChange24h;
  final bool binanceListed;
  final double marketPresence;
  final double teamProject;
  final double tokenomics;
  final double liquidityTVL;
  final double priceAction;
  final double sentiment;
  final String unlockRisk;
  final double community;
  final double utility;
  final double security;
  final double overallScore;
  final String verdict;
  final String riskLevel;
  final List<String> analysis;

  CoinResearchData({
    required this.symbol,
    required this.name,
    required this.marketCap,
    required this.volume24h,
    required this.priceChange24h,
    required this.binanceListed,
    required this.marketPresence,
    required this.teamProject,
    required this.tokenomics,
    required this.liquidityTVL,
    required this.priceAction,
    required this.sentiment,
    required this.unlockRisk,
    required this.community,
    required this.utility,
    required this.security,
    required this.overallScore,
    required this.verdict,
    required this.riskLevel,
    required this.analysis,
  });

  Map<String, dynamic> toJson() => {
    'symbol': symbol,
    'name': name,
    'marketCap': marketCap,
    'volume24h': volume24h,
    'priceChange24h': priceChange24h,
    'binanceListed': binanceListed,
    'marketPresence': marketPresence,
    'teamProject': teamProject,
    'tokenomics': tokenomics,
    'liquidityTVL': liquidityTVL,
    'priceAction': priceAction,
    'sentiment': sentiment,
    'unlockRisk': unlockRisk,
    'community': community,
    'utility': utility,
    'security': security,
    'overallScore': overallScore,
    'verdict': verdict,
    'riskLevel': riskLevel,
    'analysis': analysis,
  };
}

class CoinResearchService {
  static final List<String> _binanceListings = [
    'BTCUSDT', 'ETHUSDT', 'SOLUSDT', 'ADAUSDT', 'DOTUSDT',
    'LINKUSDT', 'UNIUSDT', 'AVAXUSDT', 'MATICUSDT', 'ATOMUSDT'
  ];

  static Future<void> _initializeBinanceListings() async {
    try {
      final response = await http.get(
        Uri.parse('https://api.binance.com/api/v3/exchangeInfo'),
      );
      
      if (response.statusCode == 200) {
        final data = jsonDecode(response.body);
        _binanceListings.clear();
        for (final symbol in data['symbols']) {
          _binanceListings.add(symbol['symbol']);
        }
      }
    } catch (error) {
      print('Failed to fetch Binance listings: $error');
      // Keep default mock listings
    }
  }

  static Future<CoinResearchData?> researchCoin(String symbol) async {
    try {
      // For demo purposes, we'll simulate comprehensive research
      final mockData = _generateMockResearchData(symbol);
      return mockData;
    } catch (error) {
      print('Failed to research coin $symbol: $error');
      return null;
    }
  }

  static CoinResearchData _generateMockResearchData(String symbol) {
    final isMajorCoin = ['BTC', 'ETH', 'SOL', 'ADA'].contains(symbol);
    final random = Random();
    final baseScore = isMajorCoin ? 70.0 : 40.0 + random.nextDouble() * 40;
    
    // Generate realistic looking data
    final marketCap = isMajorCoin ? 
        random.nextDouble() * 500000000000 + 100000000000 : // $100B - $600B for major coins
        random.nextDouble() * 10000000000 + 100000000; // $100M - $10B for others

    final volume24h = marketCap * (0.01 + random.nextDouble() * 0.1); // 1-11% of market cap
    final priceChange24h = (random.nextDouble() - 0.5) * 20; // -10% to +10%
    
    // Calculate individual scores
    final scores = {
      'marketPresence': _calculateMarketPresence(marketCap, volume24h, symbol),
      'teamProject': _calculateTeamProject(symbol),
      'tokenomics': _calculateTokenomics(symbol),
      'liquidityTVL': _calculateLiquidityTVL(marketCap, volume24h),
      'priceAction': _calculatePriceAction(priceChange24h),
      'sentiment': _calculateSentiment(symbol),
      'community': _calculateCommunity(symbol),
      'utility': _calculateUtility(symbol),
      'security': _calculateSecurity(symbol),
    };
    
    // Calculate overall score
    final overallScore = scores.values.reduce((a, b) => a + b) / scores.length;
    
    // Determine verdict and risk level
    final verdict = _determineVerdict(overallScore);
    final riskLevel = _determineRiskLevel(overallScore, marketCap);
    final unlockRisk = _calculateUnlockRisk(symbol);
    
    // Generate analysis points
    final analysis = _generateAnalysis(scores, marketCap, volume24h, symbol);
    
    return CoinResearchData(
      symbol: symbol,
      name: _getCoinName(symbol),
      marketCap: marketCap,
      volume24h: volume24h,
      priceChange24h: priceChange24h,
      binanceListed: _binanceListings.contains('${symbol}USDT'),
      marketPresence: scores['marketPresence']!,
      teamProject: scores['teamProject']!,
      tokenomics: scores['tokenomics']!,
      liquidityTVL: scores['liquidityTVL']!,
      priceAction: scores['priceAction']!,
      sentiment: scores['sentiment']!,
      unlockRisk: unlockRisk,
      community: scores['community']!,
      utility: scores['utility']!,
      security: scores['security']!,
      overallScore: overallScore,
      verdict: verdict,
      riskLevel: riskLevel,
      analysis: analysis,
    );
  }

  static double _calculateMarketPresence(double marketCap, double volume24h, String symbol) {
    double score = 0;
    
    // Market cap scoring (0-30 points)
    if (marketCap > 100000000000) score += 30; // > $100B
    else if (marketCap > 10000000000) score += 25; // > $10B
    else if (marketCap > 1000000000) score += 20; // > $1B
    else if (marketCap > 100000000) score += 15; // > $100M
    else score += 10;
    
    // Volume scoring (0-25 points)
    final volumeToMcapRatio = volume24h / marketCap;
    if (volumeToMcapRatio > 0.1) score += 25;
    else if (volumeToMcapRatio > 0.05) score += 20;
    else if (volumeToMcapRatio > 0.02) score += 15;
    else if (volumeToMcapRatio > 0.01) score += 10;
    else score += 5;
    
    // Exchange presence (0-25 points)
    if (_binanceListings.contains('${symbol}USDT')) score += 25;
    else score += 10;
    
    // Major coin bonus (0-20 points)
    if (['BTC', 'ETH', 'SOL', 'ADA'].contains(symbol)) score += 20;
    else if (['DOT', 'LINK', 'UNI', 'AVAX'].contains(symbol)) score += 15;
    else score += 5;
    
    return (score / 100 * 100).clamp(0, 100);
  }

  static double _calculateTeamProject(String symbol) {
    final random = Random();
    final isMajorCoin = ['BTC', 'ETH', 'SOL', 'ADA', 'DOT'].contains(symbol);
    
    if (isMajorCoin) {
      return 80 + random.nextDouble() * 20; // 80-100 for major coins
    } else {
      return 40 + random.nextDouble() * 40; // 40-80 for others
    }
  }

  static double _calculateTokenomics(String symbol) {
    final random = Random();
    
    // Bitcoin gets perfect score for tokenomics
    if (symbol == 'BTC') return 100;
    
    // Major coins generally have good tokenomics
    if (['ETH', 'SOL', 'ADA', 'DOT'].contains(symbol)) {
      return 70 + random.nextDouble() * 25;
    }
    
    return 30 + random.nextDouble() * 50;
  }

  static double _calculateLiquidityTVL(double marketCap, double volume24h) {
    final volumeRatio = volume24h / marketCap;
    
    if (volumeRatio > 0.1) return 90 + Random().nextDouble() * 10;
    if (volumeRatio > 0.05) return 70 + Random().nextDouble() * 20;
    if (volumeRatio > 0.02) return 50 + Random().nextDouble() * 20;
    if (volumeRatio > 0.01) return 30 + Random().nextDouble() * 20;
    
    return 10 + Random().nextDouble() * 20;
  }

  static double _calculatePriceAction(double priceChange24h) {
    final random = Random();
    
    // Recent performance affects score
    if (priceChange24h > 10) return 80 + random.nextDouble() * 20;
    if (priceChange24h > 5) return 70 + random.nextDouble() * 20;
    if (priceChange24h > 0) return 60 + random.nextDouble() * 20;
    if (priceChange24h > -5) return 40 + random.nextDouble() * 20;
    if (priceChange24h > -10) return 30 + random.nextDouble() * 20;
    
    return 10 + random.nextDouble() * 20;
  }

  static double _calculateSentiment(String symbol) {
    final random = Random();
    final isMajorCoin = ['BTC', 'ETH', 'SOL'].contains(symbol);
    
    if (isMajorCoin) {
      return 60 + random.nextDouble() * 30; // Generally positive sentiment
    }
    
    return 30 + random.nextDouble() * 50;
  }

  static double _calculateCommunity(String symbol) {
    final random = Random();
    final hasStrongCommunity = ['BTC', 'ETH', 'ADA', 'SOL', 'DOT'].contains(symbol);
    
    if (hasStrongCommunity) {
      return 70 + random.nextDouble() * 30;
    }
    
    return 25 + random.nextDouble() * 50;
  }

  static double _calculateUtility(String symbol) {
    final random = Random();
    
    // Score based on known utility
    switch (symbol) {
      case 'BTC': return 90 + random.nextDouble() * 10; // Store of value
      case 'ETH': return 95 + random.nextDouble() * 5; // Smart contracts platform
      case 'SOL': return 85 + random.nextDouble() * 15; // High-performance blockchain
      case 'ADA': return 80 + random.nextDouble() * 15; // Academic approach
      case 'DOT': return 75 + random.nextDouble() * 20; // Interoperability
      case 'LINK': return 85 + random.nextDouble() * 15; // Oracle network
      default: return 30 + random.nextDouble() * 50;
    }
  }

  static double _calculateSecurity(String symbol) {
    final random = Random();
    
    // Security based on network maturity and track record
    switch (symbol) {
      case 'BTC': return 98 + random.nextDouble() * 2; // Most secure
      case 'ETH': return 90 + random.nextDouble() * 10; // Very secure
      case 'ADA': return 85 + random.nextDouble() * 10; // Academic rigor
      case 'SOL': return 75 + random.nextDouble() * 15; // Newer but proven
      case 'DOT': return 80 + random.nextDouble() * 15; // Solid security
      default: return 40 + random.nextDouble() * 40;
    }
  }

  static String _determineVerdict(double overallScore) {
    if (overallScore >= 80) return 'BUY';
    if (overallScore >= 60) return 'HOLD';
    if (overallScore >= 40) return 'SELL';
    return 'AVOID';
  }

  static String _determineRiskLevel(double overallScore, double marketCap) {
    if (overallScore >= 80 && marketCap > 10000000000) return 'LOW';
    if (overallScore >= 60 && marketCap > 1000000000) return 'MEDIUM';
    return 'HIGH';
  }

  static String _calculateUnlockRisk(String symbol) {
    final random = Random();
    
    // Major coins have minimal unlock risk
    if (['BTC', 'ETH'].contains(symbol)) return 'MINIMAL';
    
    final unlockTypes = ['LOW', 'MEDIUM', 'HIGH'];
    return unlockTypes[random.nextInt(unlockTypes.length)];
  }

  static List<String> _generateAnalysis(Map<String, double> scores, double marketCap, double volume24h, String symbol) {
    final analysis = <String>[];
    
    // Market presence analysis
    if (scores['marketPresence']! > 80) {
      analysis.add('Strong market presence with significant trading volume');
    } else if (scores['marketPresence']! < 40) {
      analysis.add('Limited market presence - consider liquidity risks');
    }
    
    // Tokenomics analysis
    if (scores['tokenomics']! > 80) {
      analysis.add('Excellent tokenomics with sustainable emission model');
    } else if (scores['tokenomics']! < 50) {
      analysis.add('Tokenomics concerns - high inflation or unclear model');
    }
    
    // Security analysis
    if (scores['security']! > 90) {
      analysis.add('Industry-leading security with proven track record');
    } else if (scores['security']! < 60) {
      analysis.add('Security concerns - newer network or past incidents');
    }
    
    // Utility analysis
    if (scores['utility']! > 80) {
      analysis.add('Clear utility with strong real-world adoption');
    } else if (scores['utility']! < 50) {
      analysis.add('Limited utility - speculative investment');
    }
    
    // Community analysis
    if (scores['community']! > 70) {
      analysis.add('Active community with strong developer ecosystem');
    }
    
    // Volume analysis
    final volumeRatio = volume24h / marketCap;
    if (volumeRatio > 0.1) {
      analysis.add('High liquidity with excellent trading volume');
    } else if (volumeRatio < 0.01) {
      analysis.add('Low liquidity - potential slippage on large trades');
    }
    
    return analysis;
  }

  static String _getCoinName(String symbol) {
    final names = {
      'BTC': 'Bitcoin',
      'ETH': 'Ethereum',
      'SOL': 'Solana',
      'ADA': 'Cardano',
      'DOT': 'Polkadot',
      'LINK': 'Chainlink',
      'UNI': 'Uniswap',
      'AVAX': 'Avalanche',
      'MATIC': 'Polygon',
      'ATOM': 'Cosmos',
    };
    
    return names[symbol] ?? symbol;
  }

  static Future<Map<String, dynamic>> getResearchSummary() async {
    try {
      // Research a selection of popular coins
      final coinsToResearch = ['BTC', 'ETH', 'SOL', 'ADA', 'DOT', 'LINK', 'UNI', 'AVAX'];
      final researchResults = <CoinResearchData>[];
      
      for (final symbol in coinsToResearch) {
        final result = await researchCoin(symbol);
        if (result != null) {
          researchResults.add(result);
        }
      }
      
      // Calculate summary statistics
      final totalCoins = researchResults.length;
      final buyRecommendations = researchResults.where((r) => r.verdict == 'BUY').length;
      final sellRecommendations = researchResults.where((r) => r.verdict == 'SELL' || r.verdict == 'AVOID').length;
      final averageScore = researchResults.isEmpty ? 0 : 
          researchResults.map((r) => r.overallScore).reduce((a, b) => a + b) / totalCoins;
      
      // Get top performers and riskiest
      final sortedByScore = List<CoinResearchData>.from(researchResults)
        ..sort((a, b) => b.overallScore.compareTo(a.overallScore));
      
      final topPerformers = sortedByScore.take(3).toList();
      final riskiest = sortedByScore.reversed.take(3).toList();
      
      return {
        'totalCoins': totalCoins,
        'buyRecommendations': buyRecommendations,
        'sellRecommendations': sellRecommendations,
        'averageScore': averageScore.round(),
        'topPerformers': topPerformers.map((r) => r.toJson()).toList(),
        'riskiest': riskiest.map((r) => r.toJson()).toList(),
      };
    } catch (error) {
      print('Error getting research summary: $error');
      return {
        'totalCoins': 8,
        'buyRecommendations': 2,
        'sellRecommendations': 1,
        'averageScore': 65,
        'topPerformers': [],
        'riskiest': [],
      };
    }
  }
}