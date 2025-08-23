import 'package:flutter/material.dart';
import '../providers/dashboard_provider.dart';

class AccuracyCard extends StatelessWidget {
  final CurrentAccuracy accuracy;

  const AccuracyCard({
    Key? key,
    required this.accuracy,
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
                  Icons.analytics,
                  color: Theme.of(context).colorScheme.primary,
                  size: 20,
                ),
                const SizedBox(width: 8),
                Text(
                  'Current Accuracy',
                  style: Theme.of(context).textTheme.titleMedium?.copyWith(
                    fontWeight: FontWeight.bold,
                  ),
                ),
              ],
            ),
            const SizedBox(height: 20),
            
            // Accuracy Percentage
            Row(
              crossAxisAlignment: CrossAxisAlignment.baseline,
              textBaseline: TextBaseline.alphabetic,
              children: [
                Text(
                  '${accuracy.accuracy}',
                  style: Theme.of(context).textTheme.headlineLarge?.copyWith(
                    fontWeight: FontWeight.bold,
                    color: _getAccuracyColor(accuracy.accuracy),
                  ),
                ),
                Text(
                  '%',
                  style: Theme.of(context).textTheme.titleLarge?.copyWith(
                    color: _getAccuracyColor(accuracy.accuracy),
                  ),
                ),
              ],
            ),
            const SizedBox(height: 4),
            Text(
              '${accuracy.correctPredictions}/${accuracy.totalPredictions} correct',
              style: Theme.of(context).textTheme.bodySmall?.copyWith(
                color: Theme.of(context).colorScheme.onSurface.withOpacity(0.6),
              ),
            ),
            const SizedBox(height: 16),
            
            // Progress Bar
            ClipRRect(
              borderRadius: BorderRadius.circular(4),
              child: LinearProgressIndicator(
                value: accuracy.accuracy / 100,
                backgroundColor: Theme.of(context).colorScheme.outline.withOpacity(0.2),
                valueColor: AlwaysStoppedAnimation<Color>(
                  _getAccuracyColor(accuracy.accuracy),
                ),
                minHeight: 6,
              ),
            ),
            const SizedBox(height: 16),
            
            // Current Streak
            Container(
              padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 6),
              decoration: BoxDecoration(
                color: Theme.of(context).colorScheme.primaryContainer.withOpacity(0.3),
                borderRadius: BorderRadius.circular(16),
              ),
              child: Row(
                mainAxisSize: MainAxisSize.min,
                children: [
                  Icon(
                    Icons.local_fire_department,
                    size: 16,
                    color: Colors.orange[600],
                  ),
                  const SizedBox(width: 4),
                  Text(
                    '${accuracy.currentStreak} streak',
                    style: Theme.of(context).textTheme.bodySmall?.copyWith(
                      fontWeight: FontWeight.w600,
                      color: Colors.orange[600],
                    ),
                  ),
                ],
              ),
            ),
            const SizedBox(height: 8),
            
            // Month info
            Text(
              'For ${accuracy.month}',
              style: Theme.of(context).textTheme.bodySmall?.copyWith(
                color: Theme.of(context).colorScheme.onSurface.withOpacity(0.6),
              ),
            ),
          ],
        ),
      ),
    );
  }

  Color _getAccuracyColor(int accuracy) {
    if (accuracy >= 70) {
      return const Color(0xFF10B981); // green
    } else if (accuracy >= 50) {
      return const Color(0xFFF59E0B); // yellow
    } else {
      return const Color(0xFFEF4444); // red
    }
  }
}