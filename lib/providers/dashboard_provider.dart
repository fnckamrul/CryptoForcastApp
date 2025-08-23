import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../services/api_service.dart';
import '../models/models.dart';

class DashboardSummary {
  final Prediction? todayPrediction;
  final CurrentAccuracy currentAccuracy;
  final MarketOverview marketOverview;
  final VolumeOverview volumeOverview;
  final Map<String, dynamic> coinResearchOverview;
  final List<ActivityLog> recentActivity;

  DashboardSummary({
    this.todayPrediction,
    required this.currentAccuracy,
    required this.marketOverview,
    required this.volumeOverview,
    required this.coinResearchOverview,
    required this.recentActivity,
  });

  factory DashboardSummary.fromJson(Map<String, dynamic> json) {
    return DashboardSummary(
      todayPrediction: json['todayPrediction'] != null 
          ? Prediction.fromJson(json['todayPrediction'])
          : null,
      currentAccuracy: CurrentAccuracy.fromJson(json['currentAccuracy']),
      marketOverview: MarketOverview.fromJson(json['marketOverview']),
      volumeOverview: VolumeOverview.fromJson(json['volumeOverview']),
      coinResearchOverview: json['coinResearchOverview'],
      recentActivity: (json['recentActivity'] as List)
          .map((item) => ActivityLog.fromJson(item))
          .toList(),
    );
  }
}

class CurrentAccuracy {
  final String month;
  final int totalPredictions;
  final int correctPredictions;
  final int accuracy;
  final int currentStreak;

  CurrentAccuracy({
    required this.month,
    required this.totalPredictions,
    required this.correctPredictions,
    required this.accuracy,
    required this.currentStreak,
  });

  factory CurrentAccuracy.fromJson(Map<String, dynamic> json) {
    return CurrentAccuracy(
      month: json['month'],
      totalPredictions: json['totalPredictions'],
      correctPredictions: json['correctPredictions'],
      accuracy: json['accuracy'],
      currentStreak: json['currentStreak'],
    );
  }
}

class MarketOverview {
  final double fearGreedIndex;
  final String sentiment;
  final double confidence;

  MarketOverview({
    required this.fearGreedIndex,
    required this.sentiment,
    required this.confidence,
  });

  factory MarketOverview.fromJson(Map<String, dynamic> json) {
    return MarketOverview(
      fearGreedIndex: json['fearGreedIndex'].toDouble(),
      sentiment: json['sentiment'],
      confidence: json['confidence'].toDouble(),
    );
  }
}

class VolumeOverview {
  final int trendingTokensCount;
  final int topGainersCount;

  VolumeOverview({
    required this.trendingTokensCount,
    required this.topGainersCount,
  });

  factory VolumeOverview.fromJson(Map<String, dynamic> json) {
    return VolumeOverview(
      trendingTokensCount: json['trendingTokensCount'],
      topGainersCount: json['topGainersCount'],
    );
  }
}

class DashboardNotifier extends StateNotifier<AsyncValue<DashboardSummary>> {
  DashboardNotifier(this._apiService) : super(const AsyncValue.loading()) {
    loadDashboard();
  }

  final ApiService _apiService;

  Future<void> loadDashboard() async {
    try {
      state = const AsyncValue.loading();
      final summary = await _apiService.getDashboardSummary();
      state = AsyncValue.data(summary);
    } catch (error, stackTrace) {
      state = AsyncValue.error(error, stackTrace);
    }
  }

  Future<void> generateMonthlyPredictions() async {
    try {
      await _apiService.generateMonthlyPredictions();
      await loadDashboard(); // Refresh data
    } catch (error) {
      // Handle error
      rethrow;
    }
  }

  Future<void> sendDailyAlert() async {
    try {
      await _apiService.sendDailyAlert();
      await loadDashboard(); // Refresh data
    } catch (error) {
      // Handle error
      rethrow;
    }
  }

  Future<void> checkAccuracy() async {
    try {
      await _apiService.checkAccuracy();
      await loadDashboard(); // Refresh data
    } catch (error) {
      // Handle error
      rethrow;
    }
  }

  Future<void> generateReport() async {
    try {
      await _apiService.generateReport();
      await loadDashboard(); // Refresh data
    } catch (error) {
      // Handle error
      rethrow;
    }
  }
}

final apiServiceProvider = Provider<ApiService>((ref) {
  return ApiService();
});

final dashboardProvider = StateNotifierProvider<DashboardNotifier, AsyncValue<DashboardSummary>>((ref) {
  final apiService = ref.watch(apiServiceProvider);
  return DashboardNotifier(apiService);
});