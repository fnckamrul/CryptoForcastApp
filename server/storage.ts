import { 
  type Prediction, 
  type InsertPrediction,
  type AccuracyRecord,
  type InsertAccuracyRecord,
  type MonthlyReport,
  type InsertMonthlyReport,
  type ActivityLog,
  type InsertActivityLog,
  type User,
  type InsertUser
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // User methods
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Prediction methods
  createPrediction(prediction: InsertPrediction): Promise<Prediction>;
  getPrediction(date: string): Promise<Prediction | undefined>;
  getPredictionsByMonth(month: string): Promise<Prediction[]>;
  getAllPredictions(): Promise<Prediction[]>;
  clearMonthlyPredictions(month: string): Promise<void>;
  
  // Accuracy methods
  createAccuracyRecord(record: InsertAccuracyRecord): Promise<AccuracyRecord>;
  getAccuracyRecord(date: string): Promise<AccuracyRecord | undefined>;
  getAccuracyRecordsByMonth(month: string): Promise<AccuracyRecord[]>;
  getRecentAccuracyRecords(limit: number): Promise<AccuracyRecord[]>;
  
  // Monthly report methods
  createMonthlyReport(report: InsertMonthlyReport): Promise<MonthlyReport>;
  getMonthlyReport(month: string): Promise<MonthlyReport | undefined>;
  updateMonthlyReport(month: string, report: Partial<InsertMonthlyReport>): Promise<MonthlyReport | undefined>;
  
  // Activity log methods
  createActivityLog(log: InsertActivityLog): Promise<ActivityLog>;
  getRecentActivityLogs(limit: number): Promise<ActivityLog[]>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private predictions: Map<string, Prediction>;
  private accuracyRecords: Map<string, AccuracyRecord>;
  private monthlyReports: Map<string, MonthlyReport>;
  private activityLogs: ActivityLog[];

  constructor() {
    this.users = new Map();
    this.predictions = new Map();
    this.accuracyRecords = new Map();
    this.monthlyReports = new Map();
    this.activityLogs = [];
  }

  // User methods
  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.username === username);
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  // Prediction methods
  async createPrediction(insertPrediction: InsertPrediction): Promise<Prediction> {
    const id = randomUUID();
    const prediction: Prediction = {
      ...insertPrediction,
      id,
      confidence: insertPrediction.confidence ?? 50,
      createdAt: new Date(),
    };
    this.predictions.set(insertPrediction.date, prediction);
    return prediction;
  }

  async getPrediction(date: string): Promise<Prediction | undefined> {
    return this.predictions.get(date);
  }

  async getPredictionsByMonth(month: string): Promise<Prediction[]> {
    return Array.from(this.predictions.values()).filter(p => 
      p.date.startsWith(month)
    ).sort((a, b) => a.date.localeCompare(b.date));
  }

  async getAllPredictions(): Promise<Prediction[]> {
    return Array.from(this.predictions.values()).sort((a, b) => 
      a.date.localeCompare(b.date)
    );
  }

  async clearMonthlyPredictions(month: string): Promise<void> {
    const toDelete = Array.from(this.predictions.keys()).filter(date => 
      date.startsWith(month)
    );
    toDelete.forEach(date => this.predictions.delete(date));
  }

  // Accuracy methods
  async createAccuracyRecord(insertRecord: InsertAccuracyRecord): Promise<AccuracyRecord> {
    const id = randomUUID();
    const record: AccuracyRecord = {
      ...insertRecord,
      id,
      createdAt: new Date(),
    };
    this.accuracyRecords.set(insertRecord.date, record);
    return record;
  }

  async getAccuracyRecord(date: string): Promise<AccuracyRecord | undefined> {
    return this.accuracyRecords.get(date);
  }

  async getAccuracyRecordsByMonth(month: string): Promise<AccuracyRecord[]> {
    return Array.from(this.accuracyRecords.values()).filter(r => 
      r.date.startsWith(month)
    ).sort((a, b) => a.date.localeCompare(b.date));
  }

  async getRecentAccuracyRecords(limit: number): Promise<AccuracyRecord[]> {
    return Array.from(this.accuracyRecords.values())
      .sort((a, b) => b.date.localeCompare(a.date))
      .slice(0, limit);
  }

  // Monthly report methods
  async createMonthlyReport(insertReport: InsertMonthlyReport): Promise<MonthlyReport> {
    const id = randomUUID();
    const report: MonthlyReport = {
      ...insertReport,
      id,
      totalPredictions: insertReport.totalPredictions ?? 0,
      correctPredictions: insertReport.correctPredictions ?? 0,
      accuracy: insertReport.accuracy ?? 0,
      upAccuracy: insertReport.upAccuracy ?? 0,
      downAccuracy: insertReport.downAccuracy ?? 0,
      currentStreak: insertReport.currentStreak ?? 0,
      bestStreak: insertReport.bestStreak ?? 0,
      createdAt: new Date(),
    };
    this.monthlyReports.set(insertReport.month, report);
    return report;
  }

  async getMonthlyReport(month: string): Promise<MonthlyReport | undefined> {
    return this.monthlyReports.get(month);
  }

  async updateMonthlyReport(month: string, updateData: Partial<InsertMonthlyReport>): Promise<MonthlyReport | undefined> {
    const existing = this.monthlyReports.get(month);
    if (!existing) return undefined;
    
    const updated = { ...existing, ...updateData };
    this.monthlyReports.set(month, updated);
    return updated;
  }

  // Activity log methods
  async createActivityLog(insertLog: InsertActivityLog): Promise<ActivityLog> {
    const id = randomUUID();
    const log: ActivityLog = {
      ...insertLog,
      id,
      createdAt: new Date(),
    };
    this.activityLogs.push(log);
    return log;
  }

  async getRecentActivityLogs(limit: number): Promise<ActivityLog[]> {
    return this.activityLogs
      .sort((a, b) => b.createdAt!.getTime() - a.createdAt!.getTime())
      .slice(0, limit);
  }
}

export const storage = new MemStorage();
