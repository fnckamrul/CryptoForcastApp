// GENERATED CODE - DO NOT MODIFY BY HAND

part of 'monthly_report.dart';

// **************************************************************************
// JsonSerializableGenerator
// **************************************************************************

MonthlyReport _$MonthlyReportFromJson(Map<String, dynamic> json) =>
    MonthlyReport(
      id: json['id'] as String,
      month: json['month'] as String,
      totalPredictions: (json['totalPredictions'] as num).toInt(),
      correctPredictions: (json['correctPredictions'] as num).toInt(),
      accuracy: (json['accuracy'] as num).toInt(),
      upAccuracy: (json['upAccuracy'] as num).toInt(),
      downAccuracy: (json['downAccuracy'] as num).toInt(),
      currentStreak: (json['currentStreak'] as num).toInt(),
      bestStreak: (json['bestStreak'] as num).toInt(),
      createdAt: DateTime.parse(json['createdAt'] as String),
    );

Map<String, dynamic> _$MonthlyReportToJson(MonthlyReport instance) =>
    <String, dynamic>{
      'id': instance.id,
      'month': instance.month,
      'totalPredictions': instance.totalPredictions,
      'correctPredictions': instance.correctPredictions,
      'accuracy': instance.accuracy,
      'upAccuracy': instance.upAccuracy,
      'downAccuracy': instance.downAccuracy,
      'currentStreak': instance.currentStreak,
      'bestStreak': instance.bestStreak,
      'createdAt': instance.createdAt.toIso8601String(),
    };

InsertMonthlyReport _$InsertMonthlyReportFromJson(Map<String, dynamic> json) =>
    InsertMonthlyReport(
      month: json['month'] as String,
      totalPredictions: (json['totalPredictions'] as num).toInt(),
      correctPredictions: (json['correctPredictions'] as num).toInt(),
      accuracy: (json['accuracy'] as num).toInt(),
      upAccuracy: (json['upAccuracy'] as num).toInt(),
      downAccuracy: (json['downAccuracy'] as num).toInt(),
      currentStreak: (json['currentStreak'] as num).toInt(),
      bestStreak: (json['bestStreak'] as num).toInt(),
    );

Map<String, dynamic> _$InsertMonthlyReportToJson(
        InsertMonthlyReport instance) =>
    <String, dynamic>{
      'month': instance.month,
      'totalPredictions': instance.totalPredictions,
      'correctPredictions': instance.correctPredictions,
      'accuracy': instance.accuracy,
      'upAccuracy': instance.upAccuracy,
      'downAccuracy': instance.downAccuracy,
      'currentStreak': instance.currentStreak,
      'bestStreak': instance.bestStreak,
    };
