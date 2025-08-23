import '../models/models.dart';

abstract class IStorage {
  // User methods
  Future<User?> getUser(String id);
  Future<User?> getUserByUsername(String username);
  Future<User> createUser(InsertUser user);
  
  // Prediction methods
  Future<Prediction> createPrediction(InsertPrediction prediction);
  Future<Prediction?> getPrediction(String date);
  Future<List<Prediction>> getPredictionsByMonth(String month);
  Future<List<Prediction>> getAllPredictions();
  Future<void> clearMonthlyPredictions(String month);
  
  // Accuracy methods
  Future<AccuracyRecord> createAccuracyRecord(InsertAccuracyRecord record);
  Future<AccuracyRecord?> getAccuracyRecord(String date);
  Future<List<AccuracyRecord>> getAccuracyRecordsByMonth(String month);
  Future<List<AccuracyRecord>> getRecentAccuracyRecords(int limit);
  
  // Monthly report methods
  Future<MonthlyReport> createMonthlyReport(InsertMonthlyReport report);
  Future<MonthlyReport?> getMonthlyReport(String month);
  Future<MonthlyReport?> updateMonthlyReport(String month, InsertMonthlyReport report);
  
  // Activity log methods
  Future<ActivityLog> createActivityLog(InsertActivityLog log);
  Future<List<ActivityLog>> getRecentActivityLogs(int limit);
}