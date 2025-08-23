import 'dart:convert';
import 'package:shelf/shelf.dart';
import 'package:shelf_router/shelf_router.dart';
import '../services/coin_research_service.dart';

class CoinResearchRoutes {
  Router get router {
    final router = Router();

    // Get coin research data
    router.get('', (Request request) async {
      try {
        final researchSummary = await CoinResearchService.getResearchSummary();
        
        return Response.ok(
          jsonEncode(researchSummary),
          headers: {'content-type': 'application/json'},
        );
      } catch (error) {
        return Response.internalServerError(
          body: '{"message": "Failed to get coin research data"}',
        );
      }
    });

    // Research specific coin
    router.get('/<symbol>', (Request request, String symbol) async {
      try {
        final coinData = await CoinResearchService.researchCoin(symbol);
        
        if (coinData == null) {
          return Response.notFound('{"message": "Coin not found"}');
        }
        
        return Response.ok(
          jsonEncode(coinData),
          headers: {'content-type': 'application/json'},
        );
      } catch (error) {
        return Response.internalServerError(
          body: '{"message": "Failed to research coin"}',
        );
      }
    });

    return router;
  }
}