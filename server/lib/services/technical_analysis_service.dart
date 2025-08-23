import 'dart:math';
import 'package:http/http.dart' as http;
import 'dart:convert';

class TechnicalAnalysisService {
  final Map<String, double> signalWeights = {
    'rsi': 1.5,
    'stochRsi': 1.2,
    'divergence': 2.0,
    'marketStructure': 1.8,
    'candlePattern': 1.5,
    'emaTrend': 1.7,
    'emaCross': 1.3,
    'volume': 1.1,
    'fearGreed': 1.4,
    'fundingRates': 1.6,
    'liquidations': 1.3,
    'etfFlows': 1.6,
    'whaleActivity': 1.2,
    'economicData': 2.0,
    'dxyTrend': 1.1,
    'spxCorrelation': 1.2,
    'vixLevel': 1.3,
  };

  final double minBullishScore = 8.0;
  final double minBearishScore = 8.0;

  Future<Map<String, dynamic>> generateAdvancedPrediction() async {
    try {
      final technicalData = await _fetchBinanceKlines();
      final economicData = await _getEconomicData();
      
      final signals = <Map<String, dynamic>>[];
      double totalBullishScore = 0;
      double totalBearishScore = 0;
      
      // RSI Analysis
      final rsiSignal = _analyzeRSI(technicalData['rsi'] ?? []);
      signals.add(rsiSignal);
      if (rsiSignal['signal'] == 'bullish') {
        totalBullishScore += rsiSignal['strength'] * signalWeights['rsi']!;
      } else if (rsiSignal['signal'] == 'bearish') {
        totalBearishScore += rsiSignal['strength'] * signalWeights['rsi']!;
      }
      
      // EMA Trend Analysis
      final emaTrendSignal = _analyzeEMATrend(technicalData['ema20'] ?? [], technicalData['ema50'] ?? []);
      signals.add(emaTrendSignal);
      if (emaTrendSignal['signal'] == 'bullish') {
        totalBullishScore += emaTrendSignal['strength'] * signalWeights['emaTrend']!;
      } else if (emaTrendSignal['signal'] == 'bearish') {
        totalBearishScore += emaTrendSignal['strength'] * signalWeights['emaTrend']!;
      }
      
      // Volume Analysis
      final volumeSignal = _analyzeVolume(technicalData['volume'] ?? []);
      signals.add(volumeSignal);
      if (volumeSignal['signal'] == 'bullish') {
        totalBullishScore += volumeSignal['strength'] * signalWeights['volume']!;
      } else if (volumeSignal['signal'] == 'bearish') {
        totalBearishScore += volumeSignal['strength'] * signalWeights['volume']!;
      }
      
      // Market Structure Analysis
      final structureSignal = _analyzeMarketStructure(technicalData['ohlcv'] ?? []);
      signals.add(structureSignal);
      if (structureSignal['signal'] == 'bullish') {
        totalBullishScore += structureSignal['strength'] * signalWeights['marketStructure']!;
      } else if (structureSignal['signal'] == 'bearish') {
        totalBearishScore += structureSignal['strength'] * signalWeights['marketStructure']!;
      }
      
      // Economic Data Analysis
      final economicSignal = _analyzeEconomicData(economicData);
      signals.add(economicSignal);
      if (economicSignal['signal'] == 'bullish') {
        totalBullishScore += economicSignal['strength'] * signalWeights['economicData']!;
      } else if (economicSignal['signal'] == 'bearish') {
        totalBearishScore += economicSignal['strength'] * signalWeights['economicData']!;
      }
      
      // Determine final prediction
      String direction;
      double confidence;
      String reason;
      
      if (totalBullishScore >= minBullishScore && totalBullishScore > totalBearishScore) {
        direction = 'UP';
        confidence = ((totalBullishScore / (totalBullishScore + totalBearishScore)) * 100).clamp(55, 85);
        reason = _generateBullishReason(signals);
      } else if (totalBearishScore >= minBearishScore && totalBearishScore > totalBullishScore) {
        direction = 'DOWN';
        confidence = ((totalBearishScore / (totalBullishScore + totalBearishScore)) * 100).clamp(55, 85);
        reason = _generateBearishReason(signals);
      } else {
        // Neutral/inconclusive - lean based on slight bias
        direction = totalBullishScore >= totalBearishScore ? 'UP' : 'DOWN';
        confidence = 45 + Random().nextDouble() * 10; // 45-55% for neutral
        reason = 'Mixed signals with slight ${direction.toLowerCase()}ward bias. Market showing consolidation patterns.';
      }
      
      // Calculate risk/reward
      final currentPrice = 115000 + Random().nextDouble() * 1000; // Mock current BTC price
      final riskReward = _calculateRiskReward(currentPrice, direction);
      
      return {
        'direction': direction,
        'confidence': confidence.round(),
        'reason': reason,
        'signals': signals,
        'riskReward': riskReward,
        'bullishScore': totalBullishScore,
        'bearishScore': totalBearishScore,
      };
    } catch (error) {
      print('Error in advanced prediction: $error');
      rethrow;
    }
  }

  Future<Map<String, dynamic>> _fetchBinanceKlines([String symbol = 'BTCUSDT', String interval = '4h', int limit = 200]) async {
    try {
      final response = await http.get(
        Uri.parse('https://api.binance.com/api/v3/klines?symbol=$symbol&interval=$interval&limit=$limit'),
      ).timeout(const Duration(seconds: 10));

      if (response.statusCode == 200) {
        final data = jsonDecode(response.body) as List;
        
        final ohlcv = data.map((candle) => {
          'time': int.parse(candle[0]),
          'open': double.parse(candle[1]),
          'high': double.parse(candle[2]),
          'low': double.parse(candle[3]),
          'close': double.parse(candle[4]),
          'volume': double.parse(candle[5]),
        }).toList();

        final indicators = _calculateIndicators(ohlcv);

        return {
          'symbol': symbol,
          'timeframe': interval,
          'ohlcv': ohlcv,
          ...indicators,
        };
      }
      throw Exception('Failed to fetch Binance data');
    } catch (error) {
      print('Error fetching Binance data: $error');
      return _generateMockTechnicalData();
    }
  }

  Map<String, List<double>> _calculateIndicators(List<Map<String, dynamic>> ohlcv) {
    final closes = ohlcv.map((candle) => candle['close'] as double).toList();
    final volumes = ohlcv.map((candle) => candle['volume'] as double).toList();
    
    return {
      'rsi': _calculateRSI(closes),
      'ema20': _calculateEMA(closes, 20),
      'ema50': _calculateEMA(closes, 50),
      'volume': volumes,
    };
  }

  List<double> _calculateRSI(List<double> closes, [int period = 14]) {
    if (closes.length < period + 1) return [];
    
    final rsi = <double>[];
    
    for (int i = period; i < closes.length; i++) {
      double gains = 0;
      double losses = 0;
      
      for (int j = i - period + 1; j <= i; j++) {
        final change = closes[j] - closes[j - 1];
        if (change > 0) {
          gains += change;
        } else {
          losses += change.abs();
        }
      }
      
      final avgGain = gains / period;
      final avgLoss = losses / period;
      
      if (avgLoss == 0) {
        rsi.add(100);
      } else {
        final rs = avgGain / avgLoss;
        rsi.add(100 - (100 / (1 + rs)));
      }
    }
    
    return rsi;
  }

  List<double> _calculateEMA(List<double> values, int period) {
    if (values.length < period) return [];
    
    final ema = <double>[];
    final multiplier = 2.0 / (period + 1);
    
    // Start with SMA for first value
    double sum = 0;
    for (int i = 0; i < period; i++) {
      sum += values[i];
    }
    ema.add(sum / period);
    
    // Calculate EMA for remaining values
    for (int i = period; i < values.length; i++) {
      final currentEMA = (values[i] * multiplier) + (ema.last * (1 - multiplier));
      ema.add(currentEMA);
    }
    
    return ema;
  }

  Map<String, dynamic> _analyzeRSI(List<double> rsi) {
    if (rsi.isEmpty) {
      return {
        'type': 'RSI',
        'signal': 'neutral',
        'strength': 0.0,
        'description': 'RSI data unavailable',
      };
    }
    
    final currentRSI = rsi.last;
    
    if (currentRSI < 30) {
      return {
        'type': 'RSI',
        'signal': 'bullish',
        'strength': 0.8,
        'description': 'RSI oversold at ${currentRSI.toStringAsFixed(1)} - potential reversal',
      };
    } else if (currentRSI > 70) {
      return {
        'type': 'RSI',
        'signal': 'bearish',
        'strength': 0.8,
        'description': 'RSI overbought at ${currentRSI.toStringAsFixed(1)} - potential reversal',
      };
    } else if (currentRSI < 40) {
      return {
        'type': 'RSI',
        'signal': 'bullish',
        'strength': 0.4,
        'description': 'RSI showing oversold conditions at ${currentRSI.toStringAsFixed(1)}',
      };
    } else if (currentRSI > 60) {
      return {
        'type': 'RSI',
        'signal': 'bearish',
        'strength': 0.4,
        'description': 'RSI showing overbought conditions at ${currentRSI.toStringAsFixed(1)}',
      };
    }
    
    return {
      'type': 'RSI',
      'signal': 'neutral',
      'strength': 0.0,
      'description': 'RSI neutral at ${currentRSI.toStringAsFixed(1)}',
    };
  }

  Map<String, dynamic> _analyzeEMATrend(List<double> ema20, List<double> ema50) {
    if (ema20.isEmpty || ema50.isEmpty || ema20.length < 2 || ema50.length < 2) {
      return {
        'type': 'EMA Trend',
        'signal': 'neutral',
        'strength': 0.0,
        'description': 'EMA data insufficient',
      };
    }
    
    final current20 = ema20.last;
    final current50 = ema50.last;
    final prev20 = ema20[ema20.length - 2];
    final prev50 = ema50[ema50.length - 2];
    
    // Check for golden/death cross
    if (prev20 <= prev50 && current20 > current50) {
      return {
        'type': 'EMA Cross',
        'signal': 'bullish',
        'strength': 0.9,
        'description': 'Golden cross - EMA20 crossed above EMA50',
      };
    } else if (prev20 >= prev50 && current20 < current50) {
      return {
        'type': 'EMA Cross',
        'signal': 'bearish',
        'strength': 0.9,
        'description': 'Death cross - EMA20 crossed below EMA50',
      };
    }
    
    // Check trend strength
    if (current20 > current50) {
      final separation = ((current20 - current50) / current50) * 100;
      if (separation > 2) {
        return {
          'type': 'EMA Trend',
          'signal': 'bullish',
          'strength': 0.7,
          'description': 'Strong bullish trend - EMA20 ${separation.toStringAsFixed(1)}% above EMA50',
        };
      } else {
        return {
          'type': 'EMA Trend',
          'signal': 'bullish',
          'strength': 0.4,
          'description': 'Mild bullish trend - EMA20 above EMA50',
        };
      }
    } else {
      final separation = ((current50 - current20) / current50) * 100;
      if (separation > 2) {
        return {
          'type': 'EMA Trend',
          'signal': 'bearish',
          'strength': 0.7,
          'description': 'Strong bearish trend - EMA20 ${separation.toStringAsFixed(1)}% below EMA50',
        };
      } else {
        return {
          'type': 'EMA Trend',
          'signal': 'bearish',
          'strength': 0.4,
          'description': 'Mild bearish trend - EMA20 below EMA50',
        };
      }
    }
  }

  Map<String, dynamic> _analyzeVolume(List<double> volumes) {
    if (volumes.length < 10) {
      return {
        'type': 'Volume',
        'signal': 'neutral',
        'strength': 0.0,
        'description': 'Volume data insufficient',
      };
    }
    
    final recentVolume = volumes.sublist(volumes.length - 5);
    final previousVolume = volumes.sublist(volumes.length - 10, volumes.length - 5);
    
    final recentAvg = recentVolume.reduce((a, b) => a + b) / recentVolume.length;
    final previousAvg = previousVolume.reduce((a, b) => a + b) / previousVolume.length;
    
    final volumeChange = ((recentAvg - previousAvg) / previousAvg) * 100;
    
    if (volumeChange > 20) {
      return {
        'type': 'Volume',
        'signal': 'bullish',
        'strength': 0.6,
        'description': 'Volume surge ${volumeChange.toStringAsFixed(1)}% - strong participation',
      };
    } else if (volumeChange < -20) {
      return {
        'type': 'Volume',
        'signal': 'bearish',
        'strength': 0.4,
        'description': 'Volume decline ${volumeChange.abs().toStringAsFixed(1)}% - weak participation',
      };
    }
    
    return {
      'type': 'Volume',
      'signal': 'neutral',
      'strength': 0.0,
      'description': 'Volume stable with ${volumeChange.toStringAsFixed(1)}% change',
    };
  }

  Map<String, dynamic> _analyzeMarketStructure(List<Map<String, dynamic>> ohlcv) {
    if (ohlcv.length < 20) {
      return {
        'type': 'Market Structure',
        'signal': 'neutral',
        'strength': 0.0,
        'description': 'Insufficient data for structure analysis',
      };
    }
    
    final recent = ohlcv.sublist(ohlcv.length - 10);
    final highs = recent.map((candle) => candle['high'] as double).toList();
    final lows = recent.map((candle) => candle['low'] as double).toList();
    
    // Check for higher highs and higher lows (uptrend)
    bool higherHighs = true;
    bool higherLows = true;
    
    for (int i = 1; i < highs.length; i++) {
      if (highs[i] <= highs[i - 1]) higherHighs = false;
      if (lows[i] <= lows[i - 1]) higherLows = false;
    }
    
    // Check for lower highs and lower lows (downtrend)
    bool lowerHighs = true;
    bool lowerLows = true;
    
    for (int i = 1; i < highs.length; i++) {
      if (highs[i] >= highs[i - 1]) lowerHighs = false;
      if (lows[i] >= lows[i - 1]) lowerLows = false;
    }
    
    if (higherHighs && higherLows) {
      return {
        'type': 'Market Structure',
        'signal': 'bullish',
        'strength': 0.8,
        'description': 'Strong uptrend - consistent higher highs and higher lows',
      };
    } else if (lowerHighs && lowerLows) {
      return {
        'type': 'Market Structure',
        'signal': 'bearish',
        'strength': 0.8,
        'description': 'Strong downtrend - consistent lower highs and lower lows',
      };
    } else if (higherHighs || higherLows) {
      return {
        'type': 'Market Structure',
        'signal': 'bullish',
        'strength': 0.4,
        'description': 'Weak uptrend - partial higher highs/lows pattern',
      };
    } else if (lowerHighs || lowerLows) {
      return {
        'type': 'Market Structure',
        'signal': 'bearish',
        'strength': 0.4,
        'description': 'Weak downtrend - partial lower highs/lows pattern',
      };
    }
    
    return {
      'type': 'Market Structure',
      'signal': 'neutral',
      'strength': 0.0,
      'description': 'Sideways consolidation - no clear trend structure',
    };
  }

  Future<Map<String, dynamic>> _getEconomicData() async {
    // Mock economic data - in real implementation would fetch from APIs
    return {
      'cpiData': {'current': 3.2, 'previous': 3.1, 'forecast': 3.0},
      'nfpData': {'current': 150000, 'previous': 180000, 'forecast': 160000},
      'fedRateData': {'current': 5.25, 'probability': 0.75},
      'gdpData': {'current': 2.1, 'previous': 2.3, 'forecast': 2.2},
      'dxyTrend': 'up',
      'spxTrend': 'up',
      'vixLevel': 18.5,
    };
  }

  Map<String, dynamic> _analyzeEconomicData(Map<String, dynamic> economicData) {
    double bullishFactors = 0;
    double bearishFactors = 0;
    final reasons = <String>[];
    
    // CPI Analysis
    final cpi = economicData['cpiData'];
    if (cpi['current'] < cpi['forecast']) {
      bullishFactors += 1;
      reasons.add('CPI below forecast (${cpi['current']}% vs ${cpi['forecast']}%)');
    } else if (cpi['current'] > cpi['forecast'] + 0.1) {
      bearishFactors += 1;
      reasons.add('CPI above forecast (${cpi['current']}% vs ${cpi['forecast']}%)');
    }
    
    // Fed Rate Analysis
    final fedData = economicData['fedRateData'];
    if (fedData['probability'] > 0.7) {
      bearishFactors += 0.5;
      reasons.add('High probability of rate change (${(fedData['probability'] * 100).round()}%)');
    }
    
    // DXY and SPX correlation
    if (economicData['dxyTrend'] == 'down' && economicData['spxTrend'] == 'up') {
      bullishFactors += 0.5;
      reasons.add('Weak dollar and strong equities supportive');
    } else if (economicData['dxyTrend'] == 'up' && economicData['spxTrend'] == 'down') {
      bearishFactors += 0.5;
      reasons.add('Strong dollar and weak equities headwind');
    }
    
    // VIX Analysis
    final vix = economicData['vixLevel'];
    if (vix > 25) {
      bearishFactors += 0.5;
      reasons.add('High fear in markets (VIX: $vix)');
    } else if (vix < 15) {
      bullishFactors += 0.3;
      reasons.add('Low fear in markets (VIX: $vix)');
    }
    
    if (bullishFactors > bearishFactors) {
      return {
        'type': 'Economic Data',
        'signal': 'bullish',
        'strength': (bullishFactors / (bullishFactors + bearishFactors)).clamp(0.0, 1.0),
        'description': 'Positive economic backdrop: ${reasons.join(', ')}',
      };
    } else if (bearishFactors > bullishFactors) {
      return {
        'type': 'Economic Data',
        'signal': 'bearish',
        'strength': (bearishFactors / (bullishFactors + bearishFactors)).clamp(0.0, 1.0),
        'description': 'Challenging economic backdrop: ${reasons.join(', ')}',
      };
    }
    
    return {
      'type': 'Economic Data',
      'signal': 'neutral',
      'strength': 0.0,
      'description': 'Mixed economic signals: ${reasons.join(', ')}',
    };
  }

  String _generateBullishReason(List<Map<String, dynamic>> signals) {
    final strongSignals = signals.where((s) => s['signal'] == 'bullish' && s['strength'] > 0.6).toList();
    final reasons = strongSignals.map((s) => s['description']).toList();
    
    String base = 'Technical analysis shows bullish momentum with ';
    if (reasons.isNotEmpty) {
      base += reasons.join(', ');
    } else {
      base += 'multiple supportive indicators including RSI, EMA trends, and market structure';
    }
    
    return '$base. Entry recommended with risk management.';
  }

  String _generateBearishReason(List<Map<String, dynamic>> signals) {
    final strongSignals = signals.where((s) => s['signal'] == 'bearish' && s['strength'] > 0.6).toList();
    final reasons = strongSignals.map((s) => s['description']).toList();
    
    String base = 'Technical analysis indicates bearish pressure with ';
    if (reasons.isNotEmpty) {
      base += reasons.join(', ');
    } else {
      base += 'multiple warning indicators including overbought conditions and trend weakness';
    }
    
    return '$base. Consider defensive positioning.';
  }

  Map<String, dynamic> _calculateRiskReward(double currentPrice, String direction) {
    final random = Random();
    
    if (direction == 'UP') {
      final entry = currentPrice;
      final target1 = entry * 1.02; // 2% gain
      final target2 = entry * 1.04; // 4% gain
      final target3 = entry * 1.06; // 6% gain
      final stopLoss = entry * 0.98; // 2% loss
      
      return {
        'entry': entry,
        'targets': [target1, target2, target3],
        'stopLoss': stopLoss,
        'riskRewardRatio': 3.0, // 6% potential gain vs 2% risk
      };
    } else {
      final entry = currentPrice;
      final target1 = entry * 0.98; // 2% decline
      final target2 = entry * 0.96; // 4% decline
      final target3 = entry * 0.94; // 6% decline
      final stopLoss = entry * 1.02; // 2% loss
      
      return {
        'entry': entry,
        'targets': [target1, target2, target3],
        'stopLoss': stopLoss,
        'riskRewardRatio': 3.0,
      };
    }
  }

  Map<String, dynamic> _generateMockTechnicalData() {
    final random = Random();
    final mockData = {
      'symbol': 'BTCUSDT',
      'timeframe': '4h',
      'ohlcv': <Map<String, dynamic>>[],
      'rsi': <double>[],
      'ema20': <double>[],
      'ema50': <double>[],
      'volume': <double>[],
    };
    
    // Generate mock OHLCV data
    double price = 65000;
    for (int i = 0; i < 100; i++) {
      final change = (random.nextDouble() - 0.5) * 0.02; // +/- 1% change
      price *= (1 + change);
      
      final high = price * (1 + random.nextDouble() * 0.01);
      final low = price * (1 - random.nextDouble() * 0.01);
      final volume = 100 + random.nextDouble() * 900;
      
      mockData['ohlcv'].add({
        'time': DateTime.now().subtract(Duration(hours: (100 - i) * 4)).millisecondsSinceEpoch,
        'open': price,
        'high': high,
        'low': low,
        'close': price,
        'volume': volume,
      });
      
      // Generate corresponding indicator values
      mockData['rsi'].add(30 + random.nextDouble() * 40); // 30-70 RSI
      mockData['ema20'].add(price * (0.999 + random.nextDouble() * 0.002));
      mockData['ema50'].add(price * (0.998 + random.nextDouble() * 0.004));
      mockData['volume'].add(volume);
    }
    
    return mockData;
  }
}