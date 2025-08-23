import 'dart:convert';
import 'package:http/http.dart' as http;
import '../providers/dashboard_provider.dart';

class ApiService {
  static const String baseUrl = '/api';

  Future<DashboardSummary> getDashboardSummary() async {
    final response = await http.get(
      Uri.parse('$baseUrl/dashboard/summary'),
      headers: {'Content-Type': 'application/json'},
    );

    if (response.statusCode == 200) {
      final json = jsonDecode(response.body);
      return DashboardSummary.fromJson(json);
    } else {
      throw Exception('Failed to load dashboard summary');
    }
  }

  Future<void> generateMonthlyPredictions() async {
    final response = await http.post(
      Uri.parse('$baseUrl/predictions/generate-monthly'),
      headers: {'Content-Type': 'application/json'},
    );

    if (response.statusCode != 200) {
      throw Exception('Failed to generate monthly predictions');
    }
  }

  Future<void> sendDailyAlert() async {
    final response = await http.post(
      Uri.parse('$baseUrl/predictions/daily-alert'),
      headers: {'Content-Type': 'application/json'},
    );

    if (response.statusCode != 200) {
      throw Exception('Failed to send daily alert');
    }
  }

  Future<void> checkAccuracy() async {
    final response = await http.post(
      Uri.parse('$baseUrl/accuracy/check'),
      headers: {'Content-Type': 'application/json'},
    );

    if (response.statusCode != 200) {
      throw Exception('Failed to check accuracy');
    }
  }

  Future<void> generateReport() async {
    final response = await http.post(
      Uri.parse('$baseUrl/report/generate'),
      headers: {'Content-Type': 'application/json'},
    );

    if (response.statusCode != 200) {
      throw Exception('Failed to generate report');
    }
  }

  Future<Map<String, dynamic>> getVolumeTracking() async {
    final response = await http.get(
      Uri.parse('$baseUrl/volume-tracking'),
      headers: {'Content-Type': 'application/json'},
    );

    if (response.statusCode == 200) {
      return jsonDecode(response.body);
    } else {
      throw Exception('Failed to load volume tracking data');
    }
  }

  Future<Map<String, dynamic>> getCoinResearch() async {
    final response = await http.get(
      Uri.parse('$baseUrl/coin-research'),
      headers: {'Content-Type': 'application/json'},
    );

    if (response.statusCode == 200) {
      return jsonDecode(response.body);
    } else {
      throw Exception('Failed to load coin research data');
    }
  }
}