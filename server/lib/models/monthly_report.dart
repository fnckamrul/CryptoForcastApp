import 'package:json_annotation/json_annotation.dart';

part 'monthly_report.g.dart';

@JsonSerializable()
class MonthlyReport {
  final String id;
  final String month; // YYYY-MM format
  final int totalPredictions;
  final int correctPredictions;
  final int accuracy; // percentage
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

  factory MonthlyReport.fromJson(Map<String, dynamic> json) =>
      _$MonthlyReportFromJson(json);

  Map<String, dynamic> toJson() => _$MonthlyReportToJson(this);
}

@JsonSerializable()
class InsertMonthlyReport {
  final String month;
  final int totalPredictions;
  final int correctPredictions;
  final int accuracy;
  final int upAccuracy;
  final int downAccuracy;
  final int currentStreak;
  final int bestStreak;

  InsertMonthlyReport({
    required this.month,
    required this.totalPredictions,
    required this.correctPredictions,
    required this.accuracy,
    required this.upAccuracy,
    required this.downAccuracy,
    required this.currentStreak,
    required this.bestStreak,
  });

  factory InsertMonthlyReport.fromJson(Map<String, dynamic> json) =>
      _$InsertMonthlyReportFromJson(json);

  Map<String, dynamic> toJson() => _$InsertMonthlyReportToJson(this);
}