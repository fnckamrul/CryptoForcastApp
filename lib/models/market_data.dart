import 'package:json_annotation/json_annotation.dart';

part 'market_data.g.dart';

@JsonSerializable()
class FundingRates {
  final double btc;
  final double eth;

  FundingRates({
    required this.btc,
    required this.eth,
  });

  factory FundingRates.fromJson(Map<String, dynamic> json) =>
      _$FundingRatesFromJson(json);

  Map<String, dynamic> toJson() => _$FundingRatesToJson(this);
}

@JsonSerializable()
class LiquidationData {
  final double total24h;
  final double longLiquidations;
  final double shortLiquidations;
  final List<LiquidationHeatMapData> heatMapData;

  LiquidationData({
    required this.total24h,
    required this.longLiquidations,
    required this.shortLiquidations,
    required this.heatMapData,
  });

  factory LiquidationData.fromJson(Map<String, dynamic> json) =>
      _$LiquidationDataFromJson(json);

  Map<String, dynamic> toJson() => _$LiquidationDataToJson(this);
}

@JsonSerializable()
class LiquidationHeatMapData {
  final double price;
  final double amount;
  final String type; // 'long' | 'short'

  LiquidationHeatMapData({
    required this.price,
    required this.amount,
    required this.type,
  });

  factory LiquidationHeatMapData.fromJson(Map<String, dynamic> json) =>
      _$LiquidationHeatMapDataFromJson(json);

  Map<String, dynamic> toJson() => _$LiquidationHeatMapDataToJson(this);
}

@JsonSerializable()
class EtfFlows {
  final double btcInflow;
  final double ethInflow;
  final double solInflow;
  final double btcVolume;
  final double ethVolume;
  final double solVolume;

  EtfFlows({
    required this.btcInflow,
    required this.ethInflow,
    required this.solInflow,
    required this.btcVolume,
    required this.ethVolume,
    required this.solVolume,
  });

  factory EtfFlows.fromJson(Map<String, dynamic> json) =>
      _$EtfFlowsFromJson(json);

  Map<String, dynamic> toJson() => _$EtfFlowsToJson(this);
}

@JsonSerializable()
class WhaleTransaction {
  final double amount;
  final String asset;
  final String type; // 'in' | 'out'
  final String? exchange;
  final String timestamp;

  WhaleTransaction({
    required this.amount,
    required this.asset,
    required this.type,
    this.exchange,
    required this.timestamp,
  });

  factory WhaleTransaction.fromJson(Map<String, dynamic> json) =>
      _$WhaleTransactionFromJson(json);

  Map<String, dynamic> toJson() => _$WhaleTransactionToJson(this);
}

@JsonSerializable()
class WhaleActivity {
  final int totalTransfers;
  final List<WhaleTransaction> largeTransactions;

  WhaleActivity({
    required this.totalTransfers,
    required this.largeTransactions,
  });

  factory WhaleActivity.fromJson(Map<String, dynamic> json) =>
      _$WhaleActivityFromJson(json);

  Map<String, dynamic> toJson() => _$WhaleActivityToJson(this);
}

@JsonSerializable()
class SocialSentiment {
  final double bullishPercent;
  final double bearishPercent;
  final double neutralPercent;
  final int totalMentions;
  final List<String> trendingTopics;

  SocialSentiment({
    required this.bullishPercent,
    required this.bearishPercent,
    required this.neutralPercent,
    required this.totalMentions,
    required this.trendingTopics,
  });

  factory SocialSentiment.fromJson(Map<String, dynamic> json) =>
      _$SocialSentimentFromJson(json);

  Map<String, dynamic> toJson() => _$SocialSentimentToJson(this);
}

@JsonSerializable()
class EconomicEvent {
  final String title;
  final String impact; // 'low' | 'medium' | 'high'
  final String currency;
  final String date;

  EconomicEvent({
    required this.title,
    required this.impact,
    required this.currency,
    required this.date,
  });

  factory EconomicEvent.fromJson(Map<String, dynamic> json) =>
      _$EconomicEventFromJson(json);

  Map<String, dynamic> toJson() => _$EconomicEventToJson(this);
}

@JsonSerializable()
class MarketData {
  final double fearGreedIndex;
  final FundingRates fundingRates;
  final LiquidationData liquidationData;
  final EtfFlows etfFlows;
  final WhaleActivity whaleActivity;
  final SocialSentiment socialSentiment;
  final List<EconomicEvent> economicEvents;
  final String sentiment; // 'bullish' | 'bearish' | 'neutral'
  final double confidence;

  MarketData({
    required this.fearGreedIndex,
    required this.fundingRates,
    required this.liquidationData,
    required this.etfFlows,
    required this.whaleActivity,
    required this.socialSentiment,
    required this.economicEvents,
    required this.sentiment,
    required this.confidence,
  });

  factory MarketData.fromJson(Map<String, dynamic> json) =>
      _$MarketDataFromJson(json);

  Map<String, dynamic> toJson() => _$MarketDataToJson(this);
}