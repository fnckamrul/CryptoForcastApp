class Prediction {
  final String id;
  final String date;
  final String direction;
  final String reason;
  final int confidence;
  final DateTime createdAt;

  Prediction({
    required this.id,
    required this.date,
    required this.direction,
    required this.reason,
    required this.confidence,
    required this.createdAt,
  });

  factory Prediction.fromJson(Map<String, dynamic> json) {
    return Prediction(
      id: json['id'] as String,
      date: json['date'] as String,
      direction: json['direction'] as String,
      reason: json['reason'] as String,
      confidence: json['confidence'] as int,
      createdAt: DateTime.parse(json['created_at'] as String),
    );
  }

  Map<String, dynamic> toJson() {
    return {
      'id': id,
      'date': date,
      'direction': direction,
      'reason': reason,
      'confidence': confidence,
      'created_at': createdAt.toIso8601String(),
    };
  }
}

class MarketData {
  final String symbol;
  final double price;
  final double change24h;
  final double volume24h;
  final double? marketCap;

  MarketData({
    required this.symbol,
    required this.price,
    required this.change24h,
    required this.volume24h,
    this.marketCap,
  });

  factory MarketData.fromJson(Map<String, dynamic> json) {
    return MarketData(
      symbol: json['symbol'] as String,
      price: (json['price'] as num).toDouble(),
      change24h: (json['change_24h'] as num).toDouble(),
      volume24h: (json['volume_24h'] as num).toDouble(),
      marketCap: json['market_cap'] != null 
          ? (json['market_cap'] as num).toDouble() 
          : null,
    );
  }
}

class DashboardSummary {
  final Prediction todayPrediction;
  final List<Prediction> monthlyPredictions;
  final MonthlyReport monthlyReport;
  final List<AccuracyRecord> recentAccuracy;
  final List<ActivityLog> recentActivity;
  final ComprehensiveMarketData marketData;

  DashboardSummary({
    required this.todayPrediction,
    required this.monthlyPredictions,
    required this.monthlyReport,
    required this.recentAccuracy,
    required this.recentActivity,
    required this.marketData,
  });

  factory DashboardSummary.fromJson(Map<String, dynamic> json) {
    return DashboardSummary(
      todayPrediction: Prediction.fromJson(json['todayPrediction']),
      monthlyPredictions: (json['monthlyPredictions'] as List)
          .map((e) => Prediction.fromJson(e))
          .toList(),
      monthlyReport: MonthlyReport.fromJson(json['monthlyReport']),
      recentAccuracy: (json['recentAccuracy'] as List)
          .map((e) => AccuracyRecord.fromJson(e))
          .toList(),
      recentActivity: (json['recentActivity'] as List)
          .map((e) => ActivityLog.fromJson(e))
          .toList(),
      marketData: ComprehensiveMarketData.fromJson(json['marketData']),
    );
  }
}

class AccuracyRecord {
  final String id;
  final String date;
  final String predictedDirection;
  final String actualDirection;
  final bool isCorrect;
  final DateTime createdAt;

  AccuracyRecord({
    required this.id,
    required this.date,
    required this.predictedDirection,
    required this.actualDirection,
    required this.isCorrect,
    required this.createdAt,
  });

  factory AccuracyRecord.fromJson(Map<String, dynamic> json) {
    return AccuracyRecord(
      id: json['id'] as String,
      date: json['date'] as String,
      predictedDirection: json['predicted_direction'] as String,
      actualDirection: json['actual_direction'] as String,
      isCorrect: json['is_correct'] as bool,
      createdAt: DateTime.parse(json['created_at'] as String),
    );
  }
}

class MonthlyReport {
  final String id;
  final String month;
  final int totalPredictions;
  final int correctPredictions;
  final int accuracy;
  final int upAccuracy;
  final int downAccuracy;
  final int currentStreak;
  final int bestStreak;
  final DateTime createdAt;

  MonthlyReport({
    required this.id,
    required this.month,
    required this.totalPredictions,
    required this.correctPredictions,
    required this.accuracy,
    required this.upAccuracy,
    required this.downAccuracy,
    required this.currentStreak,
    required this.bestStreak,
    required this.createdAt,
  });

  factory MonthlyReport.fromJson(Map<String, dynamic> json) {
    return MonthlyReport(
      id: json['id'] as String,
      month: json['month'] as String,
      totalPredictions: json['total_predictions'] as int,
      correctPredictions: json['correct_predictions'] as int,
      accuracy: json['accuracy'] as int,
      upAccuracy: json['up_accuracy'] as int,
      downAccuracy: json['down_accuracy'] as int,
      currentStreak: json['current_streak'] as int,
      bestStreak: json['best_streak'] as int,
      createdAt: DateTime.parse(json['created_at'] as String),
    );
  }
}

class ActivityLog {
  final String id;
  final String type;
  final String description;
  final DateTime createdAt;

  ActivityLog({
    required this.id,
    required this.type,
    required this.description,
    required this.createdAt,
  });

  factory ActivityLog.fromJson(Map<String, dynamic> json) {
    return ActivityLog(
      id: json['id'] as String,
      type: json['type'] as String,
      description: json['description'] as String,
      createdAt: DateTime.parse(json['created_at'] as String),
    );
  }
}

class ComprehensiveMarketData {
  final MarketData bitcoinData;
  final List<MarketData> majorCoins;
  final Map<String, dynamic> marketSummary;
  final int? fearGreedIndex;
  final double? totalMarketCap;
  final double? btcDominance;
  final DateTime timestamp;

  ComprehensiveMarketData({
    required this.bitcoinData,
    required this.majorCoins,
    required this.marketSummary,
    this.fearGreedIndex,
    this.totalMarketCap,
    this.btcDominance,
    required this.timestamp,
  });

  factory ComprehensiveMarketData.fromJson(Map<String, dynamic> json) {
    return ComprehensiveMarketData(
      bitcoinData: MarketData.fromJson(json['bitcoin_data']),
      majorCoins: (json['major_coins'] as List)
          .map((e) => MarketData.fromJson(e))
          .toList(),
      marketSummary: json['market_summary'] as Map<String, dynamic>,
      fearGreedIndex: json['fear_greed_index'] as int?,
      totalMarketCap: json['total_market_cap'] != null 
          ? (json['total_market_cap'] as num).toDouble() 
          : null,
      btcDominance: json['btc_dominance'] != null 
          ? (json['btc_dominance'] as num).toDouble() 
          : null,
      timestamp: DateTime.parse(json['timestamp'] as String),
    );
  }
}