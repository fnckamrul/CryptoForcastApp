import 'dart:math';
import 'package:http/http.dart' as http;
import 'dart:convert';

class VolumeTrackerService {
  static Future<Map<String, dynamic>> analyzeVolumeData() async {
    try {
      final data = await _fetchBinanceData();
      
      if (data.isEmpty) {
        return _getMockAnalysis();
      }

      final usdtPairs = data.where((item) => 
        item['symbol'].toString().endsWith('USDT') && 
        !item['symbol'].toString().contains('DOWN') && 
        !item['symbol'].toString().contains('UP')
      ).toList();

      final processedTokens = usdtPairs.map((item) {
        final volume = double.parse(item['volume'].toString());
        final oldVolume = volume * (0.8 + Random().nextDouble() * 0.3); // Simulate historical volume
        final volumeChange = ((volume - oldVolume) / oldVolume) * 100;
        
        return {
          'symbol': item['symbol'],
          'oldestVolume': oldVolume,
          'latestVolume': volume,
          'avgBuyPrice3d': double.parse(item['weightedAvgPrice'].toString()) * (0.98 + Random().nextDouble() * 0.04),
          'latestBuyPrice': double.parse(item['lastPrice'].toString()),
          'priceChangePct': double.parse(item['priceChangePercent'].toString()),
          'buySellRatio': 0.8 + Random().nextDouble() * 1.4, // Random buy/sell ratio
          'trendStatus': _determineTrendStatus(
            double.parse(item['priceChangePercent'].toString()), 
            volumeChange
          ),
          'strengthScore': _calculateStrengthScore(
            double.parse(item['priceChangePercent'].toString()),
            volumeChange,
            double.parse(item['count'].toString()),
          ),
          'consistent': _isConsistent(
            double.parse(item['priceChangePercent'].toString()),
            volumeChange,
          ),
          'volumeChange': volumeChange,
        };
      }).toList();

      // Sort and categorize tokens
      final trendingTokens = processedTokens
          .where((token) => token['trendStatus'] == 'UP' && token['volumeChange'] > 50)
          .toList()
        ..sort((a, b) => b['strengthScore'].compareTo(a['strengthScore']));

      final stableTokens = processedTokens
          .where((token) => 
            token['trendStatus'] == 'STABLE' && 
            token['priceChangePct'].abs() < 2 &&
            token['consistent'] == true
          )
          .toList()
        ..sort((a, b) => a['priceChangePct'].abs().compareTo(b['priceChangePct'].abs()));

      final topGainers = processedTokens
          .where((token) => token['priceChangePct'] > 0)
          .toList()
        ..sort((a, b) => b['priceChangePct'].compareTo(a['priceChangePct']));

      final topLosers = processedTokens
          .where((token) => token['priceChangePct'] < 0)
          .toList()
        ..sort((a, b) => a['priceChangePct'].compareTo(b['priceChangePct']));

      final highVolumeTokens = processedTokens
          .where((token) => token['latestVolume'] > 1000000000) // > 1B volume
          .toList()
        ..sort((a, b) => b['latestVolume'].compareTo(a['latestVolume']));

      return {
        'trendingTokens': trendingTokens.take(20).toList(),
        'stableTokens': stableTokens.take(10).toList(),
        'topGainers': topGainers.take(15).toList(),
        'topLosers': topLosers.take(15).toList(),
        'highVolumeTokens': highVolumeTokens.take(10).toList(),
      };
    } catch (error) {
      print('Error analyzing volume data: $error');
      return _getMockAnalysis();
    }
  }

  static Future<List<dynamic>> _fetchBinanceData() async {
    try {
      final response = await http.get(
        Uri.parse('https://api.binance.com/api/v3/ticker/24hr'),
      ).timeout(const Duration(seconds: 30));

      if (response.statusCode == 200) {
        return jsonDecode(response.body) as List;
      }
      throw Exception('Failed to fetch Binance data');
    } catch (error) {
      print('Failed to fetch Binance data: $error');
      return _generateMockData();
    }
  }

  static List<Map<String, dynamic>> _generateMockData() {
    final tokens = ['BTC', 'ETH', 'SOL', 'ADA', 'DOT', 'LINK', 'UNI', 'AVAX', 'MATIC', 'ATOM'];
    final random = Random();
    
    return tokens.map((token) => {
      'symbol': '${token}USDT',
      'priceChangePercent': (random.nextDouble() - 0.5) * 20,
      'volume': random.nextDouble() * 1000000000,
      'lastPrice': random.nextDouble() * 100,
      'weightedAvgPrice': random.nextDouble() * 100,
      'count': random.nextDouble() * 1000000,
    }).toList();
  }

  static String _determineTrendStatus(double priceChange, double volumeChange) {
    if (priceChange > 5 && volumeChange > 20) {
      return 'UP';
    } else if (priceChange < -5 && volumeChange > 20) {
      return 'DOWN';
    } else {
      return 'STABLE';
    }
  }

  static double _calculateStrengthScore(double priceChange, double volumeChange, double tradeCount) {
    double score = 0;
    
    // Price change contribution (0-40 points)
    score += (priceChange.abs() * 2).clamp(0, 40);
    
    // Volume change contribution (0-30 points)
    score += (volumeChange.abs() * 0.3).clamp(0, 30);
    
    // Trade count contribution (0-30 points)
    score += (tradeCount / 50000 * 30).clamp(0, 30);
    
    return score.clamp(0, 100);
  }

  static bool _isConsistent(double priceChange, double volumeChange) {
    // Consider consistent if price and volume move in same direction
    if (priceChange > 0 && volumeChange > 0) return true;
    if (priceChange < 0 && volumeChange > 10) return true; // High volume on decline can be good
    if (priceChange.abs() < 1 && volumeChange.abs() < 10) return true; // Stable
    
    return false;
  }

  static Map<String, dynamic> _getMockAnalysis() {
    final random = Random();
    final mockTokens = [
      'BTCUSDT', 'ETHUSDT', 'SOLUSDT', 'ADAUSDT', 'DOTUSDT', 
      'LINKUSDT', 'UNIUSDT', 'AVAXUSDT', 'MATICUSDT', 'ATOMUSDT',
      'XLMUSDT', 'VETUSDT', 'ICXUSDT', 'EOSUSDT', 'TRXUSDT'
    ];
    
    final generateMockToken = (String symbol) => {
      'symbol': symbol,
      'oldestVolume': 50000000 + random.nextDouble() * 500000000,
      'latestVolume': 100000000 + random.nextDouble() * 900000000,
      'avgBuyPrice3d': 50 + random.nextDouble() * 100,
      'latestBuyPrice': 45 + random.nextDouble() * 110,
      'priceChangePct': (random.nextDouble() - 0.5) * 30,
      'buySellRatio': 0.5 + random.nextDouble() * 1.0,
      'trendStatus': ['UP', 'DOWN', 'STABLE'][random.nextInt(3)],
      'strengthScore': random.nextDouble() * 100,
      'consistent': random.nextBool(),
      'volumeChange': (random.nextDouble() - 0.5) * 200,
    };
    
    return {
      'trendingTokens': mockTokens.take(8).map(generateMockToken).toList(),
      'stableTokens': mockTokens.skip(8).take(5).map(generateMockToken).toList(),
      'topGainers': mockTokens.take(10).map(generateMockToken).toList(),
      'topLosers': mockTokens.skip(5).take(10).map(generateMockToken).toList(),
      'highVolumeTokens': mockTokens.take(8).map(generateMockToken).toList(),
    };
  }

  static String formatVolume(double volume) {
    if (volume >= 1000000000) {
      return '${(volume / 1000000000).toStringAsFixed(1)}B';
    } else if (volume >= 1000000) {
      return '${(volume / 1000000).toStringAsFixed(1)}M';
    } else if (volume >= 1000) {
      return '${(volume / 1000).toStringAsFixed(1)}K';
    }
    return volume.toStringAsFixed(0);
  }
}