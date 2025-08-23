import 'dart:convert';
import 'package:shelf/shelf.dart';
import 'package:shelf_router/shelf_router.dart';
import '../storage/memory_storage.dart';
import '../services/scheduler_service.dart';

class ReportRoutes {
  Router get router {
    final router = Router();

    // Generate monthly report
    router.post('/generate', (Request request) async {
      try {
        await SchedulerService.generateMonthlyReport();
        
        return Response.ok(
          '{"message": "Monthly report generated successfully"}',
          headers: {'content-type': 'application/json'},
        );
      } catch (error) {
        return Response.internalServerError(
          body: '{"message": "Failed to generate monthly report"}',
        );
      }
    });

    // Get monthly report
    router.get('/<month>', (Request request, String month) async {
      try {
        final report = await storage.getMonthlyReport(month);
        
        if (report == null) {
          return Response.notFound('{"message": "Report not found"}');
        }
        
        return Response.ok(
          jsonEncode(report.toJson()),
          headers: {'content-type': 'application/json'},
        );
      } catch (error) {
        return Response.internalServerError(
          body: '{"message": "Failed to get monthly report"}',
        );
      }
    });

    return router;
  }
}