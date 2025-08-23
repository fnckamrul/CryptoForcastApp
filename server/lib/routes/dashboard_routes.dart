import 'dart:convert';
import 'package:shelf/shelf.dart';
import 'package:shelf_router/shelf_router.dart';
import '../models/models.dart';
import '../storage/memory_storage.dart';
import '../services/market_data_service.dart';
import '../services/volume_tracker_service.dart';
import '../services/coin_research_service.dart';

class DashboardRoutes {
  Router get router {
    final router = Router();

    // Get dashboard summary
    router.get('/summary', (Request request) async {
      try {
        final today = DateTime.now().toIso8601String().split('T')[0];
        final currentMonth = today.substring(0, 7); // YYYY-MM
        
        // Get today's prediction
        final todayPrediction = await storage.getPrediction(today);
        
        // Get current month's accuracy
        final monthlyRecords = await storage.getAccuracyRecordsByMonth(currentMonth);
        final totalPredictions = monthlyRecords.length;
        final correctPredictions = monthlyRecords.where((r) => r.isCorrect).length;
        final accuracy = totalPredictions > 0 ? 
            ((correctPredictions / totalPredictions) * 100).round() : 0;
        
        // Get current streak
        final recentRecords = await storage.getRecentAccuracyRecords(10);
        int currentStreak = 0;
        for (final record in recentRecords) {
          if (record.isCorrect) {
            currentStreak++;
          } else {
            break;
          }
        }
        
        // Get market data
        final marketData = await MarketDataService.getComprehensiveMarketData();
        
        // Get volume analysis
        final volumeAnalysis = await VolumeTrackerService.analyzeVolumeData();
        
        // Get coin research summary
        final coinResearch = await CoinResearchService.getResearchSummary();
        
        // Get recent activity logs
        final activityLogs = await storage.getRecentActivityLogs(5);
        
        final summary = {
          'todayPrediction': todayPrediction?.toJson(),
          'currentAccuracy': {
            'month': currentMonth,
            'totalPredictions': totalPredictions,
            'correctPredictions': correctPredictions,
            'accuracy': accuracy,
            'currentStreak': currentStreak,
          },
          'marketOverview': {
            'fearGreedIndex': marketData.fearGreedIndex,
            'sentiment': marketData.sentiment,
            'confidence': marketData.confidence,
          },
          'volumeOverview': {
            'trendingTokensCount': volumeAnalysis['trendingTokens'].length,
            'topGainersCount': volumeAnalysis['topGainers'].length,
          },
          'coinResearchOverview': coinResearch,
          'recentActivity': activityLogs.map((log) => log.toJson()).toList(),
        };
        
        return Response.ok(
          jsonEncode(summary),
          headers: {'content-type': 'application/json'},
        );
      } catch (error) {
        return Response.internalServerError(
          body: '{"message": "Failed to get dashboard summary"}',
        );
      }
    });

    return router;
  }
}