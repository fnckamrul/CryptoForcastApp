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
} from "./scheduler";
import { getComprehensiveMarketData } from "./marketData";
import { VolumeTracker } from "./volumeTracker";
import { CoinResearcher } from "./coinResearch";
import { AdvancedTechnicalAnalyzer } from "./technicalAnalysis";
import { RealDataIntegration } from "./realDataIntegration";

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

  // Enhanced Technical Analysis endpoint with real data
  app.get("/api/enhanced-technical-analysis", async (req, res) => {
    try {
      const analyzer = new AdvancedTechnicalAnalyzer();
      
      // Get comprehensive technical analysis
      const advancedPrediction = await analyzer.generateAdvancedPrediction();
      
      res.json({
        prediction: advancedPrediction,
        timestamp: new Date().toISOString()
      });
    } catch (error) {
      console.error('Error in enhanced technical analysis:', error);
      res.status(500).json({ 
        error: 'Enhanced technical analysis failed',
        prediction: {
          direction: "UP",
          reason: "Analysis temporarily unavailable",
          confidence: 50,
          signals: [],
          riskReward: { entry: 0, targets: [], stopLoss: 0 }
        }
      });
    }
  });

  // Real market data endpoint with economic context
  app.get("/api/enhanced-market-data", async (req, res) => {
    try {
      const [marketData, economicData, cryptoMarketData] = await Promise.all([
        getComprehensiveMarketData(),
        RealDataIntegration.getEconomicIndicators(),
        RealDataIntegration.getCryptoMarketData()
      ]);
      
      res.json({
        marketData,
        economicContext: {
          cpi: economicData.cpiData,
          nfp: economicData.nfpData,
          fedRate: economicData.fedFundsRate,
          unemployment: economicData.unemploymentRate,
          gdpGrowth: economicData.gdpGrowth,
          pmi: economicData.pmi,
          retailSales: economicData.retailSales
        },
        cryptoGlobalData: cryptoMarketData,
        timestamp: new Date().toISOString()
      });
    } catch (error) {
      console.error('Error fetching enhanced market data:', error);
      res.status(500).json({ error: 'Enhanced market data fetch failed' });
    }
  });

  // Real Bitcoin OHLCV data endpoint
  app.get("/api/bitcoin-data", async (req, res) => {
    try {
      const { interval = '4h', limit = '200' } = req.query;
      const ohlcvData = await RealDataIntegration.getBitcoinOHLCV(interval as string, parseInt(limit as string));
      
      res.json({
        symbol: 'BTCUSDT',
        interval,
        limit: ohlcvData.length,
        data: ohlcvData,
        currentPrice: ohlcvData[ohlcvData.length - 1]?.close || 0,
        timestamp: new Date().toISOString()
      });
    } catch (error) {
      console.error('Error fetching Bitcoin data:', error);
      res.status(500).json({ error: 'Failed to fetch Bitcoin data' });
    }
  });

  // Economic calendar events endpoint
  app.get("/api/economic-calendar", async (req, res) => {
    try {
      const calendarEvents = await RealDataIntegration.getMarketCalendarEvents();
      const economicData = await RealDataIntegration.getEconomicIndicators();
      
      res.json({
        todaysEvents: calendarEvents,
        currentIndicators: {
          cpi: economicData.cpiData,
          nfp: economicData.nfpData,
          fedRate: economicData.fedFundsRate,
          unemployment: economicData.unemploymentRate,
          gdp: economicData.gdpGrowth,
          pmi: economicData.pmi
        },
        timestamp: new Date().toISOString()
      });
    } catch (error) {
      console.error('Error fetching economic calendar:', error);
      res.status(500).json({ error: 'Failed to fetch economic calendar' });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
