import { sql } from "drizzle-orm";
import { pgTable, text, varchar, boolean, timestamp, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const predictions = pgTable("predictions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  date: varchar("date").notNull(), // YYYY-MM-DD format
  direction: varchar("direction").notNull(), // "UP" or "DOWN"
  reason: text("reason").notNull(),
  confidence: integer("confidence").notNull().default(50), // 0-100
  createdAt: timestamp("created_at").defaultNow(),
});

export const accuracyRecords = pgTable("accuracy_records", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  date: varchar("date").notNull(), // YYYY-MM-DD format
  predictedDirection: varchar("predicted_direction").notNull(),
  actualDirection: varchar("actual_direction").notNull(),
  isCorrect: boolean("is_correct").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const monthlyReports = pgTable("monthly_reports", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  month: varchar("month").notNull(), // YYYY-MM format
  totalPredictions: integer("total_predictions").notNull().default(0),
  correctPredictions: integer("correct_predictions").notNull().default(0),
  accuracy: integer("accuracy").notNull().default(0), // percentage
  upAccuracy: integer("up_accuracy").notNull().default(0),
  downAccuracy: integer("down_accuracy").notNull().default(0),
  currentStreak: integer("current_streak").notNull().default(0),
  bestStreak: integer("best_streak").notNull().default(0),
  createdAt: timestamp("created_at").defaultNow(),
});

export const activityLogs = pgTable("activity_logs", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  type: varchar("type").notNull(), // "prediction", "accuracy_check", "report"
  description: text("description").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertPredictionSchema = createInsertSchema(predictions).pick({
  date: true,
  direction: true,
  reason: true,
  confidence: true,
});

export const insertAccuracyRecordSchema = createInsertSchema(accuracyRecords).pick({
  date: true,
  predictedDirection: true,
  actualDirection: true,
  isCorrect: true,
});

export const insertMonthlyReportSchema = createInsertSchema(monthlyReports).pick({
  month: true,
  totalPredictions: true,
  correctPredictions: true,
  accuracy: true,
  upAccuracy: true,
  downAccuracy: true,
  currentStreak: true,
  bestStreak: true,
});

export const insertActivityLogSchema = createInsertSchema(activityLogs).pick({
  type: true,
  description: true,
});

export type InsertPrediction = z.infer<typeof insertPredictionSchema>;
export type Prediction = typeof predictions.$inferSelect;
export type InsertAccuracyRecord = z.infer<typeof insertAccuracyRecordSchema>;
export type AccuracyRecord = typeof accuracyRecords.$inferSelect;
export type InsertMonthlyReport = z.infer<typeof insertMonthlyReportSchema>;
export type MonthlyReport = typeof monthlyReports.$inferSelect;
export type InsertActivityLog = z.infer<typeof insertActivityLogSchema>;
export type ActivityLog = typeof activityLogs.$inferSelect;

export type User = {
  id: string;
  username: string;
  password: string;
};

export type InsertUser = {
  username: string;
  password: string;
};
