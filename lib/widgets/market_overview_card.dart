import 'package:flutter/material.dart';
import '../providers/dashboard_provider.dart';

class MarketOverviewCard extends StatelessWidget {
  final MarketOverview overview;

  const MarketOverviewCard({
    Key? key,
    required this.overview,
  }) : super(key: key);

  @override
  Widget build(BuildContext context) {
    return Card(
      child: Padding(
        padding: const EdgeInsets.all(20),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Row(
              children: [
                Icon(
                  Icons.trending_up,
                  color: Theme.of(context).colorScheme.primary,
                  size: 20,
                ),
                const SizedBox(width: 8),
                Text(
                  'Market Overview',
                  style: Theme.of(context).textTheme.titleMedium?.copyWith(
                    fontWeight: FontWeight.bold,
                  ),
                ),
              ],
            ),
            const SizedBox(height: 20),
            
            // Fear & Greed Index
            Row(
              mainAxisAlignment: MainAxisAlignment.spaceBetween,
              children: [
                Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(
                      'Fear & Greed',
                      style: Theme.of(context).textTheme.bodySmall?.copyWith(
                        color: Theme.of(context).colorScheme.onSurface.withOpacity(0.7),
                      ),
                    ),
                    const SizedBox(height: 4),
                    Text(
                      overview.fearGreedIndex.round().toString(),
                      style: Theme.of(context).textTheme.headlineSmall?.copyWith(
                        fontWeight: FontWeight.bold,
                        color: _getFearGreedColor(overview.fearGreedIndex),
                      ),
                    ),
                    Text(
                      _getFearGreedLabel(overview.fearGreedIndex),
                      style: Theme.of(context).textTheme.bodySmall?.copyWith(
                        color: _getFearGreedColor(overview.fearGreedIndex),
                        fontWeight: FontWeight.w500,
                      ),
                    ),
                  ],
                ),
                Container(
                  width: 60,
                  height: 60,
                  decoration: BoxDecoration(
                    shape: BoxShape.circle,
                    border: Border.all(
                      color: _getFearGreedColor(overview.fearGreedIndex),
                      width: 4,
                    ),
                  ),
                  child: Center(
                    child: Text(
                      overview.fearGreedIndex.round().toString(),
                      style: Theme.of(context).textTheme.labelLarge?.copyWith(
                        fontWeight: FontWeight.bold,
                        color: _getFearGreedColor(overview.fearGreedIndex),
                      ),
                    ),
                  ),
                ),
              ],
            ),
            const SizedBox(height: 20),
            
            // Sentiment
            Container(
              width: double.infinity,
              padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 8),
              decoration: BoxDecoration(
                color: _getSentimentColor(overview.sentiment).withOpacity(0.1),
                borderRadius: BorderRadius.circular(8),
                border: Border.all(
                  color: _getSentimentColor(overview.sentiment).withOpacity(0.3),
                ),
              ),
              child: Row(
                mainAxisAlignment: MainAxisAlignment.spaceBetween,
                children: [
                  Text(
                    'Sentiment: ${_capitalizeSentiment(overview.sentiment)}',
                    style: Theme.of(context).textTheme.bodyMedium?.copyWith(
                      fontWeight: FontWeight.w600,
                      color: _getSentimentColor(overview.sentiment),
                    ),
                  ),
                  Text(
                    '${overview.confidence.round()}%',
                    style: Theme.of(context).textTheme.bodyMedium?.copyWith(
                      fontWeight: FontWeight.w600,
                      color: _getSentimentColor(overview.sentiment),
                    ),
                  ),
                ],
              ),
            ),
          ],
        ),
      ),
    );
  }

  Color _getFearGreedColor(double index) {
    if (index <= 25) {
      return const Color(0xFFEF4444); // red - extreme fear
    } else if (index <= 45) {
      return const Color(0xFFF97316); // orange - fear
    } else if (index <= 55) {
      return const Color(0xFFF59E0B); // yellow - neutral
    } else if (index <= 75) {
      return const Color(0xFF84CC16); // lime - greed
    } else {
      return const Color(0xFF10B981); // green - extreme greed
    }
  }

  String _getFearGreedLabel(double index) {
    if (index <= 25) {
      return 'Extreme Fear';
    } else if (index <= 45) {
      return 'Fear';
    } else if (index <= 55) {
      return 'Neutral';
    } else if (index <= 75) {
      return 'Greed';
    } else {
      return 'Extreme Greed';
    }
  }

  Color _getSentimentColor(String sentiment) {
    switch (sentiment.toLowerCase()) {
      case 'bullish':
        return const Color(0xFF10B981); // green
      case 'bearish':
        return const Color(0xFFEF4444); // red
      case 'neutral':
      default:
        return const Color(0xFF6B7280); // gray
    }
  }

  String _capitalizeSentiment(String sentiment) {
    if (sentiment.isEmpty) return sentiment;
    return sentiment[0].toUpperCase() + sentiment.substring(1);
  }
}