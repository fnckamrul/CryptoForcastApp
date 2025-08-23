import 'dart:convert';
import 'package:shelf/shelf.dart';
import 'package:shelf_router/shelf_router.dart';
import '../models/models.dart';
import '../storage/memory_storage.dart';
import '../services/scheduler_service.dart';

class PredictionRoutes {
  Router get router {
    final router = Router();

    // Get today's prediction
    router.get('/today', (Request request) async {
      try {
        final today = DateTime.now().toIso8601String().split('T')[0];
        var prediction = await storage.getPrediction(today);
        
        // If no prediction exists for today, generate one
        if (prediction == null) {
          await SchedulerService.generateDailyPrediction(today);
          prediction = await storage.getPrediction(today);
        }
        
        if (prediction == null) {
          return Response.notFound('{"message": "Prediction not found"}');
        }
        
        return Response.ok(
          jsonEncode(prediction.toJson()),
          headers: {'content-type': 'application/json'},
        );
      } catch (error) {
        return Response.internalServerError(
          body: '{"message": "Failed to get today\'s prediction"}',
        );
      }
    });

    // Get monthly predictions
    router.get('/<month>', (Request request, String month) async {
      try {
        final predictions = await storage.getPredictionsByMonth(month);
        
        return Response.ok(
          jsonEncode(predictions.map((p) => p.toJson()).toList()),
          headers: {'content-type': 'application/json'},
        );
      } catch (error) {
        return Response.internalServerError(
          body: '{"message": "Failed to get monthly predictions"}',
        );
      }
    });

    // Generate monthly predictions
    router.post('/generate-monthly', (Request request) async {
      try {
        await SchedulerService.generateMonthlyPredictions();
        
        return Response.ok(
          '{"message": "Monthly predictions generated successfully"}',
          headers: {'content-type': 'application/json'},
        );
      } catch (error) {
        return Response.internalServerError(
          body: '{"message": "Failed to generate monthly predictions"}',
        );
      }
    });

    // Send daily alert (get today's prediction)
    router.post('/daily-alert', (Request request) async {
      try {
        final today = DateTime.now().toIso8601String().split('T')[0];
        await SchedulerService.generateDailyPrediction(today);
        final prediction = await storage.getPrediction(today);
        
        // Log activity
        await storage.createActivityLog(InsertActivityLog(
          type: "prediction",
          description: "Daily alert sent for $today: ${prediction?.direction} signal",
        ));
        
        return Response.ok(
          '{"message": "Daily alert sent successfully"}',
          headers: {'content-type': 'application/json'},
        );
      } catch (error) {
        return Response.internalServerError(
          body: '{"message": "Failed to send daily alert"}',
        );
      }
    });

    return router;
  }
}