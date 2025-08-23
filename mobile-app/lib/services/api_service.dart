import 'dart:convert';
import 'package:http/http.dart' as http;
import '../models/prediction.dart';

class ApiService {
  // Python FastAPI backend running on port 8001  
  static const String baseUrl = 'http://localhost:8001/api';
  
  static const Map<String, String> _headers = {
    'Content-Type': 'application/json',
  };

  // Dashboard endpoints
  static Future<DashboardSummary> getDashboardSummary() async {
    final response = await http.get(
      Uri.parse('$baseUrl/dashboard/summary'),
      headers: _headers,
    );

    if (response.statusCode == 200) {
      final data = json.decode(response.body);
      return DashboardSummary.fromJson(data);
    } else {
      throw Exception('Failed to load dashboard summary');
    }
  }

  // Prediction endpoints
  static Future<Prediction> getTodayPrediction() async {
    final response = await http.get(
      Uri.parse('$baseUrl/prediction/today'),
      headers: _headers,
    );

    if (response.statusCode == 200) {
      final data = json.decode(response.body);
      return Prediction.fromJson(data);
    } else {
      throw Exception('Failed to load today\'s prediction');
    }
  }

  static Future<List<Prediction>> getMonthlyPredictions(String month) async {
    final response = await http.get(
      Uri.parse('$baseUrl/predictions/$month'),
      headers: _headers,
    );

    if (response.statusCode == 200) {
      final List<dynamic> data = json.decode(response.body);
      return data.map((json) => Prediction.fromJson(json)).toList();
    } else {
      throw Exception('Failed to load monthly predictions');
    }
  }

  static Future<Map<String, dynamic>> generateMonthlyPredictions() async {
    final response = await http.post(
      Uri.parse('$baseUrl/predictions/generate-monthly'),
      headers: _headers,
    );

    if (response.statusCode == 200) {
      return json.decode(response.body);
    } else {
      throw Exception('Failed to generate monthly predictions');
    }
  }

  static Future<Map<String, dynamic>> sendDailyAlert() async {
    final response = await http.post(
      Uri.parse('$baseUrl/predictions/daily-alert'),
      headers: _headers,
    );

    if (response.statusCode == 200) {
      return json.decode(response.body);
    } else {
      throw Exception('Failed to send daily alert');
    }
  }

  // Accuracy endpoints
  static Future<Map<String, dynamic>> checkAccuracy() async {
    final response = await http.post(
      Uri.parse('$baseUrl/accuracy/check'),
      headers: _headers,
    );

    if (response.statusCode == 200) {
      return json.decode(response.body);
    } else {
      throw Exception('Failed to check accuracy');
    }
  }

  static Future<List<AccuracyRecord>> getRecentAccuracy({int limit = 7}) async {
    final response = await http.get(
      Uri.parse('$baseUrl/accuracy/recent/$limit'),
      headers: _headers,
    );

    if (response.statusCode == 200) {
      final List<dynamic> data = json.decode(response.body);
      return data.map((json) => AccuracyRecord.fromJson(json)).toList();
    } else {
      throw Exception('Failed to load accuracy records');
    }
  }

  // Report endpoints
  static Future<MonthlyReport> getMonthlyReport(String month) async {
    final response = await http.get(
      Uri.parse('$baseUrl/report/$month'),
      headers: _headers,
    );

    if (response.statusCode == 200) {
      final data = json.decode(response.body);
      return MonthlyReport.fromJson(data);
    } else {
      throw Exception('Failed to load monthly report');
    }
  }

  static Future<Map<String, dynamic>> generateMonthlyReport() async {
    final response = await http.post(
      Uri.parse('$baseUrl/report/generate'),
      headers: _headers,
    );

    if (response.statusCode == 200) {
      return json.decode(response.body);
    } else {
      throw Exception('Failed to generate monthly report');
    }
  }

  // Activity endpoints
  static Future<List<ActivityLog>> getRecentActivity({int limit = 10}) async {
    final response = await http.get(
      Uri.parse('$baseUrl/activity/recent/$limit'),
      headers: _headers,
    );

    if (response.statusCode == 200) {
      final List<dynamic> data = json.decode(response.body);
      return data.map((json) => ActivityLog.fromJson(json)).toList();
    } else {
      throw Exception('Failed to load activity logs');
    }
  }

  // Market data endpoints
  static Future<ComprehensiveMarketData> getMarketData() async {
    final response = await http.get(
      Uri.parse('$baseUrl/market-data'),
      headers: _headers,
    );

    if (response.statusCode == 200) {
      final data = json.decode(response.body);
      return ComprehensiveMarketData.fromJson(data);
    } else {
      throw Exception('Failed to load market data');
    }
  }

  static Future<Map<String, dynamic>> getVolumeTracking() async {
    final response = await http.get(
      Uri.parse('$baseUrl/volume-tracking'),
      headers: _headers,
    );

    if (response.statusCode == 200) {
      return json.decode(response.body);
    } else {
      throw Exception('Failed to load volume tracking data');
    }
  }

  static Future<Map<String, dynamic>> getCoinResearch({String? symbols}) async {
    final uri = symbols != null
        ? Uri.parse('$baseUrl/coin-research?symbols=$symbols')
        : Uri.parse('$baseUrl/coin-research');

    final response = await http.get(uri, headers: _headers);

    if (response.statusCode == 200) {
      return json.decode(response.body);
    } else {
      throw Exception('Failed to load coin research data');
    }
  }

  static Future<Map<String, dynamic>> getIndividualCoinResearch(String symbol) async {
    final response = await http.get(
      Uri.parse('$baseUrl/coin-research/$symbol'),
      headers: _headers,
    );

    if (response.statusCode == 200) {
      return json.decode(response.body);
    } else {
      throw Exception('Failed to load coin research for $symbol');
    }
  }

  static Future<Map<String, dynamic>> getEnhancedTechnicalAnalysis() async {
    final response = await http.get(
      Uri.parse('$baseUrl/enhanced-technical-analysis'),
      headers: _headers,
    );

    if (response.statusCode == 200) {
      return json.decode(response.body);
    } else {
      throw Exception('Failed to load technical analysis');
    }
  }

  static Future<Map<String, dynamic>> getEnhancedMarketData() async {
    final response = await http.get(
      Uri.parse('$baseUrl/enhanced-market-data'),
      headers: _headers,
    );

    if (response.statusCode == 200) {
      return json.decode(response.body);
    } else {
      throw Exception('Failed to load enhanced market data');
    }
  }

  static Future<Map<String, dynamic>> getBitcoinData({String interval = '4h', int limit = 200}) async {
    final response = await http.get(
      Uri.parse('$baseUrl/bitcoin-data?interval=$interval&limit=$limit'),
      headers: _headers,
    );

    if (response.statusCode == 200) {
      return json.decode(response.body);
    } else {
      throw Exception('Failed to load Bitcoin data');
    }
  }

  static Future<Map<String, dynamic>> getEconomicCalendar() async {
    final response = await http.get(
      Uri.parse('$baseUrl/economic-calendar'),
      headers: _headers,
    );

    if (response.statusCode == 200) {
      return json.decode(response.body);
    } else {
      throw Exception('Failed to load economic calendar');
    }
  }

  // Health check
  static Future<Map<String, dynamic>> healthCheck() async {
    final response = await http.get(
      Uri.parse('$baseUrl/../health'),
      headers: _headers,
    );

    if (response.statusCode == 200) {
      return json.decode(response.body);
    } else {
      throw Exception('Health check failed');
    }
  }
}