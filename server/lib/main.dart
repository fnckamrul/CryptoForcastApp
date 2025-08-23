import 'dart:io';
import 'package:shelf/shelf.dart';
import 'package:shelf/shelf_io.dart';
import 'package:shelf_router/shelf_router.dart';
import 'package:shelf_cors_headers/shelf_cors_headers.dart';
import 'package:shelf_static/shelf_static.dart';
import 'package:logging/logging.dart';

import 'routes/prediction_routes.dart';
import 'routes/accuracy_routes.dart';
import 'routes/report_routes.dart';
import 'routes/dashboard_routes.dart';
import 'routes/volume_routes.dart';
import 'routes/coin_research_routes.dart';
import 'middleware/logging_middleware.dart';

void main() async {
  // Set up logging
  Logger.root.level = Level.ALL;
  Logger.root.onRecord.listen((record) {
    print('${record.level.name}: ${record.time}: ${record.message}');
  });

  final logger = Logger('CryptoForecastServer');

  // Create the router
  final router = Router();
  
  // Register API routes
  router.mount('/api/predictions/', PredictionRoutes().router);
  router.mount('/api/accuracy/', AccuracyRoutes().router);
  router.mount('/api/report/', ReportRoutes().router);
  router.mount('/api/dashboard/', DashboardRoutes().router);
  router.mount('/api/volume-tracking/', VolumeRoutes().router);
  router.mount('/api/coin-research/', CoinResearchRoutes().router);

  // Serve static files for Flutter Web
  final staticHandler = createStaticHandler('../build/web', defaultDocument: 'index.html');
  
  // Create the request handler
  final handler = Pipeline()
      .addMiddleware(corsHeaders())
      .addMiddleware(loggingMiddleware())
      .addMiddleware((handler) {
        return (request) async {
          // Handle API routes
          if (request.url.path.startsWith('api/')) {
            return await router(request);
          }
          // Handle static files and Flutter Web
          return await staticHandler(request);
        };
      })
      .addHandler(router);

  // Start the server
  final port = int.parse(Platform.environment['PORT'] ?? '5000');
  final server = await serve(handler, '0.0.0.0', port);
  
  logger.info('Server serving on port ${server.port}');
}