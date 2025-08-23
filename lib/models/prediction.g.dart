// GENERATED CODE - DO NOT MODIFY BY HAND

part of 'prediction.dart';

// **************************************************************************
// JsonSerializableGenerator
// **************************************************************************

Prediction _$PredictionFromJson(Map<String, dynamic> json) => Prediction(
      id: json['id'] as String,
      date: json['date'] as String,
      direction: json['direction'] as String,
      reason: json['reason'] as String,
      confidence: (json['confidence'] as num).toInt(),
      createdAt: DateTime.parse(json['createdAt'] as String),
    );

Map<String, dynamic> _$PredictionToJson(Prediction instance) =>
    <String, dynamic>{
      'id': instance.id,
      'date': instance.date,
      'direction': instance.direction,
      'reason': instance.reason,
      'confidence': instance.confidence,
      'createdAt': instance.createdAt.toIso8601String(),
    };

InsertPrediction _$InsertPredictionFromJson(Map<String, dynamic> json) =>
    InsertPrediction(
      date: json['date'] as String,
      direction: json['direction'] as String,
      reason: json['reason'] as String,
      confidence: (json['confidence'] as num).toInt(),
    );

Map<String, dynamic> _$InsertPredictionToJson(InsertPrediction instance) =>
    <String, dynamic>{
      'date': instance.date,
      'direction': instance.direction,
      'reason': instance.reason,
      'confidence': instance.confidence,
    };
