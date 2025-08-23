import 'dart:convert';
import 'package:shelf/shelf.dart';
import 'package:shelf_router/shelf_router.dart';
import '../storage/memory_storage.dart';
import '../services/scheduler_service.dart';

class AccuracyRoutes {
  Router get router {
    final router = Router();

    // Check daily accuracy
    router.post('/check', (Request request) async {
      try {
        await SchedulerService.checkDailyAccuracy();
        
        return Response.ok(
          '{"message": "Accuracy check completed successfully"}',
          headers: {'content-type': 'application/json'},
        );
      } catch (error) {
        return Response.internalServerError(
          body: '{"message": "Failed to check accuracy"}',
        );
      }
    });

    // Get accuracy records by month
    router.get('/<month>', (Request request, String month) async {
      try {
        final records = await storage.getAccuracyRecordsByMonth(month);
        
        return Response.ok(
          jsonEncode(records.map((r) => r.toJson()).toList()),
          headers: {'content-type': 'application/json'},
        );
      } catch (error) {
        return Response.internalServerError(
          body: '{"message": "Failed to get accuracy records"}',
        );
      }
    });

    return router;
  }
}