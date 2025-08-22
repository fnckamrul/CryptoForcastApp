import { storage } from "./storage";

const POSITIVE_REASONS = [
  "Strong institutional buying pressure expected with positive market sentiment",
  "Technical indicators showing bullish momentum and breakout patterns",
  "Regulatory clarity bringing increased investor confidence",
  "Major partnerships and adoption driving market optimism",
  "Positive whale activity and reduced selling pressure",
  "Market oversold conditions suggest potential bounce",
  "Increasing trading volume indicating renewed interest",
  "Favorable macroeconomic conditions supporting risk assets",
];

const NEGATIVE_REASONS = [
  "Profit-taking activities expected after recent gains",
  "Technical resistance levels likely to trigger selling",
  "Market uncertainty due to regulatory concerns",
  "Overbought conditions suggesting potential correction",
  "Weak trading volume indicating lack of conviction",
  "Macroeconomic headwinds affecting risk appetite",
  "Large holders showing signs of distribution",
  "Market consolidation phase with bearish sentiment",
];

function getRandomDirection(): "UP" | "DOWN" {
  return Math.random() > 0.5 ? "UP" : "DOWN";
}

function getRandomReason(direction: "UP" | "DOWN"): string {
  const reasons = direction === "UP" ? POSITIVE_REASONS : NEGATIVE_REASONS;
  return reasons[Math.floor(Math.random() * reasons.length)];
}

function getRandomConfidence(): number {
  return Math.floor(Math.random() * 30) + 60; // 60-90% confidence
}

function formatDate(date: Date): string {
  return date.toISOString().split('T')[0];
}

function formatMonth(date: Date): string {
  return date.toISOString().slice(0, 7); // YYYY-MM
}

function getDaysInMonth(year: number, month: number): number {
  return new Date(year, month, 0).getDate();
}

export async function generateMonthlyPredictions(): Promise<void> {
  const now = new Date();
  const month = formatMonth(now);
  const year = now.getFullYear();
  const monthNum = now.getMonth() + 1;
  
  // Clear existing predictions for this month
  await storage.clearMonthlyPredictions(month);
  
  // Generate predictions for each day of the month
  const daysInMonth = getDaysInMonth(year, monthNum);
  const predictions = [];
  
  for (let day = 1; day <= daysInMonth; day++) {
    const date = `${month}-${day.toString().padStart(2, '0')}`;
    const direction = getRandomDirection();
    const reason = getRandomReason(direction);
    const confidence = getRandomConfidence();
    
    const prediction = await storage.createPrediction({
      date,
      direction,
      reason,
      confidence,
    });
    
    predictions.push(prediction);
  }
  
  // Log activity
  await storage.createActivityLog({
    type: "prediction",
    description: `Monthly predictions generated for ${month} (${predictions.length} days)`,
  });
}

export async function generateDailyPrediction(date?: string): Promise<void> {
  const targetDate = date || formatDate(new Date());
  
  // Check if prediction already exists
  const existing = await storage.getPrediction(targetDate);
  if (existing) {
    return; // Already have prediction for this date
  }
  
  const direction = getRandomDirection();
  const reason = getRandomReason(direction);
  const confidence = getRandomConfidence();
  
  await storage.createPrediction({
    date: targetDate,
    direction,
    reason,
    confidence,
  });
  
  // Log activity
  await storage.createActivityLog({
    type: "prediction",
    description: `Daily prediction generated for ${targetDate}: ${direction} - ${reason.slice(0, 50)}...`,
  });
}

export async function checkDailyAccuracy(date?: string): Promise<void> {
  const targetDate = date || formatDate(new Date(Date.now() - 24 * 60 * 60 * 1000)); // Yesterday
  
  // Get prediction for the date
  const prediction = await storage.getPrediction(targetDate);
  if (!prediction) {
    return; // No prediction to check
  }
  
  // Check if accuracy record already exists
  const existingRecord = await storage.getAccuracyRecord(targetDate);
  if (existingRecord) {
    return; // Already checked
  }
  
  // Generate random actual direction (in real implementation, this would come from actual market data)
  const actualDirection = getRandomDirection();
  const isCorrect = prediction.direction === actualDirection;
  
  await storage.createAccuracyRecord({
    date: targetDate,
    predictedDirection: prediction.direction,
    actualDirection,
    isCorrect,
  });
  
  // Update monthly report
  await updateMonthlyAccuracy(targetDate);
  
  // Log activity
  await storage.createActivityLog({
    type: "accuracy_check",
    description: `Accuracy check completed for ${targetDate}: ${isCorrect ? 'Correct' : 'Wrong'} (${prediction.direction} vs ${actualDirection})`,
  });
}

async function updateMonthlyAccuracy(date: string): Promise<void> {
  const month = date.slice(0, 7); // YYYY-MM
  
  // Get all accuracy records for the month
  const records = await storage.getAccuracyRecordsByMonth(month);
  if (records.length === 0) return;
  
  const totalPredictions = records.length;
  const correctPredictions = records.filter(r => r.isCorrect).length;
  const accuracy = Math.round((correctPredictions / totalPredictions) * 100);
  
  // Calculate UP and DOWN accuracy separately
  const upRecords = records.filter(r => r.predictedDirection === "UP");
  const downRecords = records.filter(r => r.predictedDirection === "DOWN");
  
  const upCorrect = upRecords.filter(r => r.isCorrect).length;
  const downCorrect = downRecords.filter(r => r.isCorrect).length;
  
  const upAccuracy = upRecords.length > 0 ? Math.round((upCorrect / upRecords.length) * 100) : 0;
  const downAccuracy = downRecords.length > 0 ? Math.round((downCorrect / downRecords.length) * 100) : 0;
  
  // Calculate streaks
  const sortedRecords = records.sort((a, b) => a.date.localeCompare(b.date));
  let currentStreak = 0;
  let bestStreak = 0;
  let tempStreak = 0;
  
  for (let i = sortedRecords.length - 1; i >= 0; i--) {
    if (sortedRecords[i].isCorrect) {
      tempStreak++;
      if (i === sortedRecords.length - 1) {
        currentStreak = tempStreak;
      }
    } else {
      if (i === sortedRecords.length - 1) {
        currentStreak = 0;
      }
      tempStreak = 0;
    }
    bestStreak = Math.max(bestStreak, tempStreak);
  }
  
  // Update or create monthly report
  const existingReport = await storage.getMonthlyReport(month);
  if (existingReport) {
    await storage.updateMonthlyReport(month, {
      totalPredictions,
      correctPredictions,
      accuracy,
      upAccuracy,
      downAccuracy,
      currentStreak,
      bestStreak,
    });
  } else {
    await storage.createMonthlyReport({
      month,
      totalPredictions,
      correctPredictions,
      accuracy,
      upAccuracy,
      downAccuracy,
      currentStreak,
      bestStreak,
    });
  }
}

export async function generateMonthlyReport(): Promise<void> {
  const now = new Date();
  const month = formatMonth(now);
  
  // Force update of monthly accuracy
  const records = await storage.getAccuracyRecordsByMonth(month);
  if (records.length > 0) {
    // Use the latest record date to trigger update
    await updateMonthlyAccuracy(records[records.length - 1].date);
  }
  
  // Log activity
  await storage.createActivityLog({
    type: "report",
    description: `Monthly accuracy report generated for ${month}`,
  });
}
