import 'package:flutter/foundation.dart';
import '../models/prediction.dart';
import '../services/api_service.dart';

class DashboardProvider with ChangeNotifier {
  DashboardSummary? _dashboardSummary;
  bool _isLoading = false;
  String? _error;

  DashboardSummary? get dashboardSummary => _dashboardSummary;
  bool get isLoading => _isLoading;
  String? get error => _error;

  Future<void> loadDashboard() async {
    _isLoading = true;
    _error = null;
    notifyListeners();

    try {
      _dashboardSummary = await ApiService.getDashboardSummary();
      _error = null;
    } catch (e) {
      _error = 'Failed to load dashboard: ${e.toString()}';
      _dashboardSummary = null;
    } finally {
      _isLoading = false;
      notifyListeners();
    }
  }

  Future<void> refreshPrediction() async {
    try {
      final prediction = await ApiService.getTodayPrediction();
      if (_dashboardSummary != null) {
        _dashboardSummary = DashboardSummary(
          todayPrediction: prediction,
          monthlyPredictions: _dashboardSummary!.monthlyPredictions,
          monthlyReport: _dashboardSummary!.monthlyReport,
          recentAccuracy: _dashboardSummary!.recentAccuracy,
          recentActivity: _dashboardSummary!.recentActivity,
          marketData: _dashboardSummary!.marketData,
        );
        notifyListeners();
      }
    } catch (e) {
      _error = 'Failed to refresh prediction: ${e.toString()}';
      notifyListeners();
    }
  }

  Future<void> generateDailyAlert() async {
    try {
      await ApiService.sendDailyAlert();
      await loadDashboard(); // Refresh after generating alert
    } catch (e) {
      _error = 'Failed to generate daily alert: ${e.toString()}';
      notifyListeners();
    }
  }

  Future<void> checkAccuracy() async {
    try {
      await ApiService.checkAccuracy();
      await loadDashboard(); // Refresh after checking accuracy
    } catch (e) {
      _error = 'Failed to check accuracy: ${e.toString()}';
      notifyListeners();
    }
  }

  void clearError() {
    _error = null;
    notifyListeners();
  }
}