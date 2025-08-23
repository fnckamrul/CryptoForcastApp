import 'package:shelf/shelf.dart';
import 'package:logging/logging.dart';

Middleware loggingMiddleware() {
  final logger = Logger('HTTP');
  
  return (Handler handler) {
    return (Request request) async {
      final stopwatch = Stopwatch()..start();
      
      final response = await handler(request);
      
      stopwatch.stop();
      
      if (request.url.path.startsWith('api/')) {
        final duration = stopwatch.elapsedMilliseconds;
        String logLine = '${request.method} /${request.url.path} ${response.statusCode} in ${duration}ms';
        
        if (logLine.length > 80) {
          logLine = '${logLine.substring(0, 79)}…';
        }
        
        logger.info(logLine);
      }
      
      return response;
    };
  };
}