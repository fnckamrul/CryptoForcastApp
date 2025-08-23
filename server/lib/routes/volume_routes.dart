import 'dart:convert';
import 'package:shelf/shelf.dart';
import 'package:shelf_router/shelf_router.dart';
import '../services/volume_tracker_service.dart';

class VolumeRoutes {
  Router get router {
    final router = Router();

    // Get volume tracking data
    router.get('', (Request request) async {
      try {
        final volumeAnalysis = await VolumeTrackerService.analyzeVolumeData();
        
        return Response.ok(
          jsonEncode(volumeAnalysis),
          headers: {'content-type': 'application/json'},
        );
      } catch (error) {
        return Response.internalServerError(
          body: '{"message": "Failed to get volume tracking data"}',
        );
      }
    });

    return router;
  }
}