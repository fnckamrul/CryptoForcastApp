import 'package:json_annotation/json_annotation.dart';

part 'accuracy_record.g.dart';

@JsonSerializable()
class AccuracyRecord {
  final String id;
  final String date; // YYYY-MM-DD format
  final String predictedDirection;
  final String actualDirection;
  final bool isCorrect;
  final DateTime createdAt;

  AccuracyRecord({
    required this.id,
    required this.date,
    required this.predictedDirection,
    required this.actualDirection,
    required this.isCorrect,
    required this.createdAt,
  });

  factory AccuracyRecord.fromJson(Map<String, dynamic> json) =>
      _$AccuracyRecordFromJson(json);

  Map<String, dynamic> toJson() => _$AccuracyRecordToJson(this);
}

@JsonSerializable()
class InsertAccuracyRecord {
  final String date;
  final String predictedDirection;
  final String actualDirection;
  final bool isCorrect;

  InsertAccuracyRecord({
    required this.date,
    required this.predictedDirection,
    required this.actualDirection,
    required this.isCorrect,
  });

  factory InsertAccuracyRecord.fromJson(Map<String, dynamic> json) =>
      _$InsertAccuracyRecordFromJson(json);

  Map<String, dynamic> toJson() => _$InsertAccuracyRecordToJson(this);
}