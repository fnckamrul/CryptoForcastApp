import 'package:json_annotation/json_annotation.dart';

part 'prediction.g.dart';

@JsonSerializable()
class Prediction {
  final String id;
  final String date; // YYYY-MM-DD format
  final String direction; // "UP" or "DOWN"
  final String reason;
  final int confidence; // 0-100
  final DateTime createdAt;

  Prediction({
    required this.id,
    required this.date,
    required this.direction,
    required this.reason,
    required this.confidence,
    required this.createdAt,
  });

  factory Prediction.fromJson(Map<String, dynamic> json) =>
      _$PredictionFromJson(json);

  Map<String, dynamic> toJson() => _$PredictionToJson(this);
}

@JsonSerializable()
class InsertPrediction {
  final String date;
  final String direction;
  final String reason;
  final int confidence;

  InsertPrediction({
    required this.date,
    required this.direction,
    required this.reason,
    required this.confidence,
  });

  factory InsertPrediction.fromJson(Map<String, dynamic> json) =>
      _$InsertPredictionFromJson(json);

  Map<String, dynamic> toJson() => _$InsertPredictionToJson(this);
}