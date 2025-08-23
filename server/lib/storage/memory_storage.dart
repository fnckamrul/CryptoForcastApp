import 'package:uuid/uuid.dart';
import '../models/models.dart';
import 'storage_interface.dart';

class MemoryStorage implements IStorage {
  final Map<String, User> _users = {};
  final Map<String, Prediction> _predictions = {};
  final Map<String, AccuracyRecord> _accuracyRecords = {};
  final Map<String, MonthlyReport> _monthlyReports = {};
  final List<ActivityLog> _activityLogs = [];
  
  final _uuid = const Uuid();

  // User methods
  @override
  Future<User?> getUser(String id) async {
    return _users[id];
  }

  @override
  Future<User?> getUserByUsername(String username) async {
    return _users.values
        .where((user) => user.username == username)
        .firstOrNull;
  }

  @override
  Future<User> createUser(InsertUser insertUser) async {
    final id = _uuid.v4();
    final user = User(
      id: id,
      username: insertUser.username,
      password: insertUser.password,
    );
    _users[id] = user;
    return user;
  }

  // Prediction methods
  @override
  Future<Prediction> createPrediction(InsertPrediction insertPrediction) async {
    final id = _uuid.v4();
    final prediction = Prediction(
      id: id,
      date: insertPrediction.date,
      direction: insertPrediction.direction,
      reason: insertPrediction.reason,
      confidence: insertPrediction.confidence,
      createdAt: DateTime.now(),
    );
    _predictions[insertPrediction.date] = prediction;
    return prediction;
  }

  @override
  Future<Prediction?> getPrediction(String date) async {
    return _predictions[date];
  }

  @override
  Future<List<Prediction>> getPredictionsByMonth(String month) async {
    return _predictions.values
        .where((prediction) => prediction.date.startsWith(month))
        .toList()
      ..sort((a, b) => a.date.compareTo(b.date));
  }

  @override
  Future<List<Prediction>> getAllPredictions() async {
    return _predictions.values.toList()
      ..sort((a, b) => a.date.compareTo(b.date));
  }

  @override
  Future<void> clearMonthlyPredictions(String month) async {
    _predictions.removeWhere((date, prediction) => date.startsWith(month));
  }

  // Accuracy methods
  @override
  Future<AccuracyRecord> createAccuracyRecord(InsertAccuracyRecord insertRecord) async {
    final id = _uuid.v4();
    final record = AccuracyRecord(
      id: id,
      date: insertRecord.date,
      predictedDirection: insertRecord.predictedDirection,
      actualDirection: insertRecord.actualDirection,
      isCorrect: insertRecord.isCorrect,
      createdAt: DateTime.now(),
    );
    _accuracyRecords[insertRecord.date] = record;
    return record;
  }

  @override
  Future<AccuracyRecord?> getAccuracyRecord(String date) async {
    return _accuracyRecords[date];
  }

  @override
  Future<List<AccuracyRecord>> getAccuracyRecordsByMonth(String month) async {
    return _accuracyRecords.values
        .where((record) => record.date.startsWith(month))
        .toList()
      ..sort((a, b) => a.date.compareTo(b.date));
  }

  @override
  Future<List<AccuracyRecord>> getRecentAccuracyRecords(int limit) async {
    final records = _accuracyRecords.values.toList()
      ..sort((a, b) => b.createdAt.compareTo(a.createdAt));
    return records.take(limit).toList();
  }

  // Monthly report methods
  @override
  Future<MonthlyReport> createMonthlyReport(InsertMonthlyReport insertReport) async {
    final id = _uuid.v4();
    final report = MonthlyReport(
      id: id,
      month: insertReport.month,
      totalPredictions: insertReport.totalPredictions,
      correctPredictions: insertReport.correctPredictions,
      accuracy: insertReport.accuracy,
      upAccuracy: insertReport.upAccuracy,
      downAccuracy: insertReport.downAccuracy,
      currentStreak: insertReport.currentStreak,
      bestStreak: insertReport.bestStreak,
      createdAt: DateTime.now(),
    );
    _monthlyReports[insertReport.month] = report;
    return report;
  }

  @override
  Future<MonthlyReport?> getMonthlyReport(String month) async {
    return _monthlyReports[month];
  }

  @override
  Future<MonthlyReport?> updateMonthlyReport(String month, InsertMonthlyReport insertReport) async {
    final existing = _monthlyReports[month];
    if (existing == null) return null;
    
    final updated = MonthlyReport(
      id: existing.id,
      month: insertReport.month,
      totalPredictions: insertReport.totalPredictions,
      correctPredictions: insertReport.correctPredictions,
      accuracy: insertReport.accuracy,
      upAccuracy: insertReport.upAccuracy,
      downAccuracy: insertReport.downAccuracy,
      currentStreak: insertReport.currentStreak,
      bestStreak: insertReport.bestStreak,
      createdAt: existing.createdAt,
    );
    _monthlyReports[month] = updated;
    return updated;
  }

  // Activity log methods
  @override
  Future<ActivityLog> createActivityLog(InsertActivityLog insertLog) async {
    final id = _uuid.v4();
    final log = ActivityLog(
      id: id,
      type: insertLog.type,
      description: insertLog.description,
      createdAt: DateTime.now(),
    );
    _activityLogs.add(log);
    return log;
  }

  @override
  Future<List<ActivityLog>> getRecentActivityLogs(int limit) async {
    final sortedLogs = List<ActivityLog>.from(_activityLogs)
      ..sort((a, b) => b.createdAt.compareTo(a.createdAt));
    return sortedLogs.take(limit).toList();
  }
}

// Global storage instance
final storage = MemoryStorage();