import 'package:flutter/material.dart';

class CoinResearchCard extends StatelessWidget {
  final Map<String, dynamic> overview;

  const CoinResearchCard({
    Key? key,
    required this.overview,
  }) : super(key: key);

  @override
  Widget build(BuildContext context) {
    final totalCoins = overview['totalCoins'] ?? 0;
    final buyRecommendations = overview['buyRecommendations'] ?? 0;
    final sellRecommendations = overview['sellRecommendations'] ?? 0;
    final averageScore = overview['averageScore'] ?? 0;

    return Card(
      child: Padding(
        padding: const EdgeInsets.all(20),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Row(
              children: [
                Icon(
                  Icons.science,
                  color: Theme.of(context).colorScheme.primary,
                  size: 20,
                ),
                const SizedBox(width: 8),
                Text(
                  'Coin Research',
                  style: Theme.of(context).textTheme.titleMedium?.copyWith(
                    fontWeight: FontWeight.bold,
                  ),
                ),
              ],
            ),
            const SizedBox(height: 20),
            
            // Total Coins Analyzed
            Row(
              mainAxisAlignment: MainAxisAlignment.spaceBetween,
              children: [
                Text(
                  'Coins Analyzed',
                  style: Theme.of(context).textTheme.bodyMedium,
                ),
                Text(
                  '$totalCoins',
                  style: Theme.of(context).textTheme.bodyMedium?.copyWith(
                    fontWeight: FontWeight.bold,
                  ),
                ),
              ],
            ),
            const SizedBox(height: 12),
            
            // Average Score
            Row(
              mainAxisAlignment: MainAxisAlignment.spaceBetween,
              children: [
                Text(
                  'Average Score',
                  style: Theme.of(context).textTheme.bodyMedium,
                ),
                Text(
                  '$averageScore/100',
                  style: Theme.of(context).textTheme.bodyMedium?.copyWith(
                    fontWeight: FontWeight.bold,
                    color: _getScoreColor(averageScore),
                  ),
                ),
              ],
            ),
            const SizedBox(height: 16),
            
            // Recommendations Row
            Row(
              children: [
                Expanded(
                  child: _buildRecommendationChip(
                    context,
                    'BUY',
                    buyRecommendations,
                    const Color(0xFF10B981),
                    Icons.trending_up,
                  ),
                ),
                const SizedBox(width: 8),
                Expanded(
                  child: _buildRecommendationChip(
                    context,
                    'SELL',
                    sellRecommendations,
                    const Color(0xFFEF4444),
                    Icons.trending_down,
                  ),
                ),
              ],
            ),
            const SizedBox(height: 16),
            
            // View Details Button
            SizedBox(
              width: double.infinity,
              child: OutlinedButton.icon(
                onPressed: () {
                  // TODO: Navigate to coin research page
                },
                icon: const Icon(Icons.science_outlined, size: 16),
                label: const Text('View Research Details'),
                style: OutlinedButton.styleFrom(
                  padding: const EdgeInsets.symmetric(vertical: 12),
                ),
              ),
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildRecommendationChip(
    BuildContext context,
    String label,
    int count,
    Color color,
    IconData icon,
  ) {
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 8),
      decoration: BoxDecoration(
        color: color.withOpacity(0.1),
        borderRadius: BorderRadius.circular(8),
        border: Border.all(
          color: color.withOpacity(0.3),
        ),
      ),
      child: Column(
        children: [
          Row(
            mainAxisAlignment: MainAxisAlignment.center,
            children: [
              Icon(
                icon,
                color: color,
                size: 16,
              ),
              const SizedBox(width: 4),
              Text(
                label,
                style: Theme.of(context).textTheme.bodySmall?.copyWith(
                  color: color,
                  fontWeight: FontWeight.w600,
                ),
              ),
            ],
          ),
          const SizedBox(height: 4),
          Text(
            '$count',
            style: Theme.of(context).textTheme.headlineSmall?.copyWith(
              color: color,
              fontWeight: FontWeight.bold,
            ),
          ),
        ],
      ),
    );
  }

  Color _getScoreColor(int score) {
    if (score >= 70) {
      return const Color(0xFF10B981); // green
    } else if (score >= 50) {
      return const Color(0xFFF59E0B); // yellow
    } else {
      return const Color(0xFFEF4444); // red
    }
  }
}