// GENERATED CODE - DO NOT MODIFY BY HAND

part of 'activity_log.dart';

// **************************************************************************
// JsonSerializableGenerator
// **************************************************************************

ActivityLog _$ActivityLogFromJson(Map<String, dynamic> json) => ActivityLog(
      id: json['id'] as String,
      type: json['type'] as String,
      description: json['description'] as String,
      createdAt: DateTime.parse(json['createdAt'] as String),
    );

Map<String, dynamic> _$ActivityLogToJson(ActivityLog instance) =>
    <String, dynamic>{
      'id': instance.id,
      'type': instance.type,
      'description': instance.description,
      'createdAt': instance.createdAt.toIso8601String(),
    };

InsertActivityLog _$InsertActivityLogFromJson(Map<String, dynamic> json) =>
    InsertActivityLog(
      type: json['type'] as String,
      description: json['description'] as String,
    );

Map<String, dynamic> _$InsertActivityLogToJson(InsertActivityLog instance) =>
    <String, dynamic>{
      'type': instance.type,
      'description': instance.description,
    };
