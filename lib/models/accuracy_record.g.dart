// GENERATED CODE - DO NOT MODIFY BY HAND

part of 'accuracy_record.dart';

// **************************************************************************
// JsonSerializableGenerator
// **************************************************************************

AccuracyRecord _$AccuracyRecordFromJson(Map<String, dynamic> json) =>
    AccuracyRecord(
      id: json['id'] as String,
      date: json['date'] as String,
      predictedDirection: json['predictedDirection'] as String,
      actualDirection: json['actualDirection'] as String,
      isCorrect: json['isCorrect'] as bool,
      createdAt: DateTime.parse(json['createdAt'] as String),
    );

Map<String, dynamic> _$AccuracyRecordToJson(AccuracyRecord instance) =>
    <String, dynamic>{
      'id': instance.id,
      'date': instance.date,
      'predictedDirection': instance.predictedDirection,
      'actualDirection': instance.actualDirection,
      'isCorrect': instance.isCorrect,
      'createdAt': instance.createdAt.toIso8601String(),
    };

InsertAccuracyRecord _$InsertAccuracyRecordFromJson(
        Map<String, dynamic> json) =>
    InsertAccuracyRecord(
      date: json['date'] as String,
      predictedDirection: json['predictedDirection'] as String,
      actualDirection: json['actualDirection'] as String,
      isCorrect: json['isCorrect'] as bool,
    );

Map<String, dynamic> _$InsertAccuracyRecordToJson(
        InsertAccuracyRecord instance) =>
    <String, dynamic>{
      'date': instance.date,
      'predictedDirection': instance.predictedDirection,
      'actualDirection': instance.actualDirection,
      'isCorrect': instance.isCorrect,
    };
