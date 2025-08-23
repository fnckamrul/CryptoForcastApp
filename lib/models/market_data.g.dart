// GENERATED CODE - DO NOT MODIFY BY HAND

part of 'market_data.dart';

// **************************************************************************
// JsonSerializableGenerator
// **************************************************************************

FundingRates _$FundingRatesFromJson(Map<String, dynamic> json) => FundingRates(
      btc: (json['btc'] as num).toDouble(),
      eth: (json['eth'] as num).toDouble(),
    );

Map<String, dynamic> _$FundingRatesToJson(FundingRates instance) =>
    <String, dynamic>{
      'btc': instance.btc,
      'eth': instance.eth,
    };

LiquidationData _$LiquidationDataFromJson(Map<String, dynamic> json) =>
    LiquidationData(
      total24h: (json['total24h'] as num).toDouble(),
      longLiquidations: (json['longLiquidations'] as num).toDouble(),
      shortLiquidations: (json['shortLiquidations'] as num).toDouble(),
      heatMapData: (json['heatMapData'] as List<dynamic>)
          .map(
              (e) => LiquidationHeatMapData.fromJson(e as Map<String, dynamic>))
          .toList(),
    );

Map<String, dynamic> _$LiquidationDataToJson(LiquidationData instance) =>
    <String, dynamic>{
      'total24h': instance.total24h,
      'longLiquidations': instance.longLiquidations,
      'shortLiquidations': instance.shortLiquidations,
      'heatMapData': instance.heatMapData,
    };

LiquidationHeatMapData _$LiquidationHeatMapDataFromJson(
        Map<String, dynamic> json) =>
    LiquidationHeatMapData(
      price: (json['price'] as num).toDouble(),
      amount: (json['amount'] as num).toDouble(),
      type: json['type'] as String,
    );

Map<String, dynamic> _$LiquidationHeatMapDataToJson(
        LiquidationHeatMapData instance) =>
    <String, dynamic>{
      'price': instance.price,
      'amount': instance.amount,
      'type': instance.type,
    };

EtfFlows _$EtfFlowsFromJson(Map<String, dynamic> json) => EtfFlows(
      btcInflow: (json['btcInflow'] as num).toDouble(),
      ethInflow: (json['ethInflow'] as num).toDouble(),
      solInflow: (json['solInflow'] as num).toDouble(),
      btcVolume: (json['btcVolume'] as num).toDouble(),
      ethVolume: (json['ethVolume'] as num).toDouble(),
      solVolume: (json['solVolume'] as num).toDouble(),
    );

Map<String, dynamic> _$EtfFlowsToJson(EtfFlows instance) => <String, dynamic>{
      'btcInflow': instance.btcInflow,
      'ethInflow': instance.ethInflow,
      'solInflow': instance.solInflow,
      'btcVolume': instance.btcVolume,
      'ethVolume': instance.ethVolume,
      'solVolume': instance.solVolume,
    };

WhaleTransaction _$WhaleTransactionFromJson(Map<String, dynamic> json) =>
    WhaleTransaction(
      amount: (json['amount'] as num).toDouble(),
      asset: json['asset'] as String,
      type: json['type'] as String,
      exchange: json['exchange'] as String?,
      timestamp: json['timestamp'] as String,
    );

Map<String, dynamic> _$WhaleTransactionToJson(WhaleTransaction instance) =>
    <String, dynamic>{
      'amount': instance.amount,
      'asset': instance.asset,
      'type': instance.type,
      'exchange': instance.exchange,
      'timestamp': instance.timestamp,
    };

WhaleActivity _$WhaleActivityFromJson(Map<String, dynamic> json) =>
    WhaleActivity(
      totalTransfers: (json['totalTransfers'] as num).toInt(),
      largeTransactions: (json['largeTransactions'] as List<dynamic>)
          .map((e) => WhaleTransaction.fromJson(e as Map<String, dynamic>))
          .toList(),
    );

Map<String, dynamic> _$WhaleActivityToJson(WhaleActivity instance) =>
    <String, dynamic>{
      'totalTransfers': instance.totalTransfers,
      'largeTransactions': instance.largeTransactions,
    };

SocialSentiment _$SocialSentimentFromJson(Map<String, dynamic> json) =>
    SocialSentiment(
      bullishPercent: (json['bullishPercent'] as num).toDouble(),
      bearishPercent: (json['bearishPercent'] as num).toDouble(),
      neutralPercent: (json['neutralPercent'] as num).toDouble(),
      totalMentions: (json['totalMentions'] as num).toInt(),
      trendingTopics: (json['trendingTopics'] as List<dynamic>)
          .map((e) => e as String)
          .toList(),
    );

Map<String, dynamic> _$SocialSentimentToJson(SocialSentiment instance) =>
    <String, dynamic>{
      'bullishPercent': instance.bullishPercent,
      'bearishPercent': instance.bearishPercent,
      'neutralPercent': instance.neutralPercent,
      'totalMentions': instance.totalMentions,
      'trendingTopics': instance.trendingTopics,
    };

EconomicEvent _$EconomicEventFromJson(Map<String, dynamic> json) =>
    EconomicEvent(
      title: json['title'] as String,
      impact: json['impact'] as String,
      currency: json['currency'] as String,
      date: json['date'] as String,
    );

Map<String, dynamic> _$EconomicEventToJson(EconomicEvent instance) =>
    <String, dynamic>{
      'title': instance.title,
      'impact': instance.impact,
      'currency': instance.currency,
      'date': instance.date,
    };

MarketData _$MarketDataFromJson(Map<String, dynamic> json) => MarketData(
      fearGreedIndex: (json['fearGreedIndex'] as num).toDouble(),
      fundingRates:
          FundingRates.fromJson(json['fundingRates'] as Map<String, dynamic>),
      liquidationData: LiquidationData.fromJson(
          json['liquidationData'] as Map<String, dynamic>),
      etfFlows: EtfFlows.fromJson(json['etfFlows'] as Map<String, dynamic>),
      whaleActivity:
          WhaleActivity.fromJson(json['whaleActivity'] as Map<String, dynamic>),
      socialSentiment: SocialSentiment.fromJson(
          json['socialSentiment'] as Map<String, dynamic>),
      economicEvents: (json['economicEvents'] as List<dynamic>)
          .map((e) => EconomicEvent.fromJson(e as Map<String, dynamic>))
          .toList(),
      sentiment: json['sentiment'] as String,
      confidence: (json['confidence'] as num).toDouble(),
    );

Map<String, dynamic> _$MarketDataToJson(MarketData instance) =>
    <String, dynamic>{
      'fearGreedIndex': instance.fearGreedIndex,
      'fundingRates': instance.fundingRates,
      'liquidationData': instance.liquidationData,
      'etfFlows': instance.etfFlows,
      'whaleActivity': instance.whaleActivity,
      'socialSentiment': instance.socialSentiment,
      'economicEvents': instance.economicEvents,
      'sentiment': instance.sentiment,
      'confidence': instance.confidence,
    };
