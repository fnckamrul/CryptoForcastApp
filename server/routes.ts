import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { 
  insertPredictionSchema,
  insertAccuracyRecordSchema,
  insertActivityLogSchema 
} from "@shared/schema";
import { 
  generateMonthlyPredictions,
  generateDailyPrediction,
  checkDailyAccuracy,
  generateMonthlyReport
} from "./enhancedScheduler";
import { getComprehensiveMarketData } from "./marketData";
import { VolumeTracker } from "./volumeTracker";
import { CoinResearcher } from "./coinResearch";
import { TechnicalAnalyzer } from "./technicalAnalysis";

export async function registerRoutes(app: Express): Promise<Server> {
  
  // Get today's prediction
  app.get("/api/prediction/today", async (req, res) => {
    try {
      const today = new Date().toISOString().split('T')[0];
      let prediction = await storage.getPrediction(today);
      
      // If no prediction exists for today, generate one
      if (!prediction) {
        await generateDailyPrediction(today);
        prediction = await storage.getPrediction(today);
      }
      
      res.json(prediction);
    } catch (error) {
      res.status(500).json({ message: "Failed to get today's prediction" });
    }
  });
  
  // Get monthly predictions
  app.get("/api/predictions/:month", async (req, res) => {
    try {
      const { month } = req.params; // Format: YYYY-MM
      const predictions = await storage.getPredictionsByMonth(month);
      res.json(predictions);
    } catch (error) {
      res.status(500).json({ message: "Failed to get monthly predictions" });
    }
  });
  
  // Generate monthly predictions
  app.post("/api/predictions/generate-monthly", async (req, res) => {
    try {
      await generateMonthlyPredictions();
      res.json({ message: "Monthly predictions generated successfully" });
    } catch (error) {
      res.status(500).json({ message: "Failed to generate monthly predictions" });
    }
  });
  
  // Send daily alert (get today's prediction)
  app.post("/api/predictions/daily-alert", async (req, res) => {
    try {
      const today = new Date().toISOString().split('T')[0];
      await generateDailyPrediction(today);
      const prediction = await storage.getPrediction(today);
      
      // Log activity
      await storage.createActivityLog({
        type: "prediction",
        description: `Daily alert sent for ${today}: ${prediction?.direction} signal`,
      });
      
      res.json({ message: "Daily alert sent", prediction });
    } catch (error) {
      res.status(500).json({ message: "Failed to send daily alert" });
    }
  });
  
  // Check accuracy for yesterday
  app.post("/api/accuracy/check", async (req, res) => {
    try {
      const yesterday = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString().split('T')[0];
      await checkDailyAccuracy(yesterday);
      const record = await storage.getAccuracyRecord(yesterday);
      res.json({ message: "Accuracy check completed", record });
    } catch (error) {
      res.status(500).json({ message: "Failed to check accuracy" });
    }
  });
  
  // Get recent accuracy records
  app.get("/api/accuracy/recent/:limit", async (req, res) => {
    try {
      const limit = parseInt(req.params.limit) || 7;
      const records = await storage.getRecentAccuracyRecords(limit);
      res.json(records);
    } catch (error) {
      res.status(500).json({ message: "Failed to get accuracy records" });
    }
  });
  
  // Get monthly report
  app.get("/api/report/:month", async (req, res) => {
    try {
      const { month } = req.params; // Format: YYYY-MM
      let report = await storage.getMonthlyReport(month);
      
      // If no report exists, generate one
      if (!report) {
        await generateMonthlyReport();
        report = await storage.getMonthlyReport(month);
      }
      
      res.json(report);
    } catch (error) {
      res.status(500).json({ message: "Failed to get monthly report" });
    }
  });
  
  // Generate monthly report
  app.post("/api/report/generate", async (req, res) => {
    try {
      await generateMonthlyReport();
      const month = new Date().toISOString().slice(0, 7);
      const report = await storage.getMonthlyReport(month);
      res.json({ message: "Monthly report generated", report });
    } catch (error) {
      res.status(500).json({ message: "Failed to generate monthly report" });
    }
  });
  
  // Get recent activity logs
  app.get("/api/activity/recent/:limit", async (req, res) => {
    try {
      const limit = parseInt(req.params.limit) || 10;
      const logs = await storage.getRecentActivityLogs(limit);
      res.json(logs);
    } catch (error) {
      res.status(500).json({ message: "Failed to get activity logs" });
    }
  });
  
  // Dashboard summary data
  app.get("/api/dashboard/summary", async (req, res) => {
    try {
      const today = new Date().toISOString().split('T')[0];
      const currentMonth = new Date().toISOString().slice(0, 7);
      
      // Get today's prediction
      let todayPrediction = await storage.getPrediction(today);
      if (!todayPrediction) {
        await generateDailyPrediction(today);
        todayPrediction = await storage.getPrediction(today);
      }
      
      // Get monthly predictions
      const monthlyPredictions = await storage.getPredictionsByMonth(currentMonth);
      
      // Get monthly report
      let monthlyReport = await storage.getMonthlyReport(currentMonth);
      if (!monthlyReport) {
        await generateMonthlyReport();
        monthlyReport = await storage.getMonthlyReport(currentMonth);
      }
      
      // Get recent accuracy records
      const recentAccuracy = await storage.getRecentAccuracyRecords(7);
      
      // Get recent activity
      const recentActivity = await storage.getRecentActivityLogs(5);
      
      // Get comprehensive market data
      const marketData = await getComprehensiveMarketData();
      
      res.json({
        todayPrediction,
        monthlyPredictions,
        monthlyReport,
        recentAccuracy,
        recentActivity,
        marketData,
      });
    } catch (error) {
      res.status(500).json({ message: "Failed to get dashboard summary" });
    }
  });
  
  // Market data endpoint
  app.get("/api/market-data", async (req, res) => {
    try {
      const marketData = await getComprehensiveMarketData();
      res.json(marketData);
    } catch (error) {
      res.status(500).json({ message: "Failed to get market data" });
    }
  });

  // Volume tracking endpoint
  app.get("/api/volume-tracking", async (req, res) => {
    try {
      const volumeTracker = new VolumeTracker();
      const volumeData = await volumeTracker.analyzeVolumeData();
      res.json(volumeData);
    } catch (error) {
      res.status(500).json({ message: "Failed to get volume data" });
    }
  });

  // Coin research endpoint
  app.get("/api/coin-research", async (req, res) => {
    try {
      const { symbols } = req.query;
      const coinResearcher = new CoinResearcher();
      
      if (!symbols) {
        // Default symbols for research
        const defaultSymbols = ['BTC', 'ETH', 'SOL', 'ADA', 'DOT', 'LINK', 'UNI', 'AVAX'];
        const research = await coinResearcher.generateResearchSummary(defaultSymbols);
        res.json(research);
      } else {
        const symbolArray = (symbols as string).split(',');
        const research = await coinResearcher.generateResearchSummary(symbolArray);
        res.json(research);
      }
    } catch (error) {
      res.status(500).json({ message: "Failed to get coin research data" });
    }
  });

  // Individual coin research endpoint
  app.get("/api/coin-research/:symbol", async (req, res) => {
    try {
      const { symbol } = req.params;
      const coinResearcher = new CoinResearcher();
      await coinResearcher.initializeBinanceListings();
      const research = await coinResearcher.researchCoin(symbol.toUpperCase());
      
      if (!research) {
        res.status(404).json({ message: "Coin not found" });
        return;
      }
      
      res.json(research);
    } catch (error) {
      res.status(500).json({ message: "Failed to research coin" });
    }
  });

  // Technical Analysis Routes
  app.get("/api/technical-analysis/:symbol", async (req, res) => {
    try {
      const { symbol } = req.params;
      const technicalAnalyzer = new TechnicalAnalyzer();
      const analysis = await technicalAnalyzer.analyzeCoin(symbol.toUpperCase());
      
      res.json(analysis);
    } catch (error: any) {
      res.status(500).json({ 
        message: "Failed to analyze coin", 
        error: error?.message || 'Unknown error'
      });
    }
  });

  // Batch technical analysis endpoint
  app.get("/api/technical-analysis", async (req, res) => {
    try {
      const { symbols } = req.query;
      const technicalAnalyzer = new TechnicalAnalyzer();
      
      let symbolArray: string[];
      if (!symbols) {
        // Default symbols for analysis
        symbolArray = ['BTC', 'ETH', 'SOL', 'ADA', 'MATIC', 'LINK'];
      } else {
        symbolArray = (symbols as string).split(',').map(s => s.trim().toUpperCase());
      }
      
      // Analyze coins in parallel
      const analyses = await Promise.allSettled(
        symbolArray.map(async (symbol) => {
          try {
            const analysis = await technicalAnalyzer.analyzeCoin(symbol);
            return { symbol, analysis, status: 'success' };
          } catch (error: any) {
            return { 
              symbol, 
              error: error?.message || 'Analysis failed', 
              status: 'error' 
            };
          }
        })
      );
      
      const successful = analyses
        .filter(result => result.status === 'fulfilled' && result.value.status === 'success')
        .map(result => (result as PromiseFulfilledResult<any>).value.analysis);
        
      const failed = analyses
        .filter(result => result.status === 'fulfilled' && result.value.status === 'error')
        .map(result => (result as PromiseFulfilledResult<any>).value);
      
      const summary = {
        totalAnalyzed: successful.length,
        longSignals: successful.filter(a => a.decision === 'LONG').length,
        shortSignals: successful.filter(a => a.decision === 'SHORT').length,
        noTradeSignals: successful.filter(a => a.decision === 'NO_TRADE').length,
        averageConfidence: successful.length > 0 
          ? successful.reduce((sum, a) => sum + a.confidence, 0) / successful.length 
          : 0,
        topSignals: successful
          .filter(a => a.decision !== 'NO_TRADE')
          .sort((a, b) => b.confidence - a.confidence)
          .slice(0, 5),
        errors: failed
      };
      
      res.json({
        summary,
        analyses: successful,
        timestamp: new Date()
      });
    } catch (error: any) {
      res.status(500).json({ 
        message: "Failed to perform technical analysis", 
        error: error?.message || 'Unknown error'
      });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
