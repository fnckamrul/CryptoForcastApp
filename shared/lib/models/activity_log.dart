import 'package:json_annotation/json_annotation.dart';

part 'activity_log.g.dart';

@JsonSerializable()
class ActivityLog {
  final String id;
  final String type; // "prediction", "accuracy_check", "report"
  final String description;
  final DateTime createdAt;

  ActivityLog({
    required this.id,
    required this.type,
    required this.description,
    required this.createdAt,
  });

  factory ActivityLog.fromJson(Map<String, dynamic> json) =>
      _$ActivityLogFromJson(json);

  Map<String, dynamic> toJson() => _$ActivityLogToJson(this);
}

@JsonSerializable()
class InsertActivityLog {
  final String type;
  final String description;

  InsertActivityLog({
    required this.type,
    required this.description,
  });

  factory InsertActivityLog.fromJson(Map<String, dynamic> json) =>
      _$InsertActivityLogFromJson(json);

  Map<String, dynamic> toJson() => _$InsertActivityLogToJson(this);
}