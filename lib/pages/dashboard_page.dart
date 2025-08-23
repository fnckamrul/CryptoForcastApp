import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../providers/dashboard_provider.dart';
import '../widgets/prediction_card.dart';
import '../widgets/accuracy_card.dart';
import '../widgets/market_overview_card.dart';
import '../widgets/volume_overview_card.dart';
import '../widgets/coin_research_card.dart';
import '../widgets/activity_logs_card.dart';
import '../widgets/action_buttons.dart';

class DashboardPage extends ConsumerWidget {
  const DashboardPage({Key? key}) : super(key: key);

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final dashboardState = ref.watch(dashboardProvider);

    return Scaffold(
      backgroundColor: Theme.of(context).colorScheme.background,
      body: SafeArea(
        child: dashboardState.when(
          loading: () => const Center(
            child: Column(
              mainAxisAlignment: MainAxisAlignment.center,
              children: [
                CircularProgressIndicator(),
                SizedBox(height: 16),
                Text('Loading dashboard...'),
              ],
            ),
          ),
          error: (error, stack) => Center(
            child: Column(
              mainAxisAlignment: MainAxisAlignment.center,
              children: [
                Icon(
                  Icons.error_outline,
                  size: 48,
                  color: Theme.of(context).colorScheme.error,
                ),
                const SizedBox(height: 16),
                Text(
                  'Error loading dashboard',
                  style: Theme.of(context).textTheme.headlineSmall,
                ),
                const SizedBox(height: 8),
                Text(
                  error.toString(),
                  style: Theme.of(context).textTheme.bodyMedium,
                  textAlign: TextAlign.center,
                ),
                const SizedBox(height: 16),
                ElevatedButton(
                  onPressed: () {
                    ref.read(dashboardProvider.notifier).loadDashboard();
                  },
                  child: const Text('Retry'),
                ),
              ],
            ),
          ),
          data: (summary) => SingleChildScrollView(
            padding: const EdgeInsets.all(24),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                // Header
                Row(
                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
                  children: [
                    Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text(
                          'Crypto Forecast Pro',
                          style: Theme.of(context).textTheme.headlineMedium?.copyWith(
                            fontWeight: FontWeight.bold,
                            color: Theme.of(context).colorScheme.onBackground,
                          ),
                        ),
                        const SizedBox(height: 4),
                        Text(
                          'Advanced AI-powered cryptocurrency market predictions',
                          style: Theme.of(context).textTheme.bodyLarge?.copyWith(
                            color: Theme.of(context).colorScheme.onBackground.withOpacity(0.7),
                          ),
                        ),
                      ],
                    ),
                    ActionButtons(),
                  ],
                ),
                const SizedBox(height: 32),

                // Main Content Grid
                LayoutBuilder(
                  builder: (context, constraints) {
                    final isWideScreen = constraints.maxWidth > 1200;
                    
                    if (isWideScreen) {
                      return _buildWideLayout(summary);
                    } else {
                      return _buildNarrowLayout(summary);
                    }
                  },
                ),
              ],
            ),
          ),
        ),
      ),
    );
  }

  Widget _buildWideLayout(DashboardSummary summary) {
    return Column(
      children: [
        // Top Row - Main cards
        Row(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Expanded(
              flex: 2,
              child: PredictionCard(prediction: summary.todayPrediction),
            ),
            const SizedBox(width: 24),
            Expanded(
              child: AccuracyCard(accuracy: summary.currentAccuracy),
            ),
            const SizedBox(width: 24),
            Expanded(
              child: MarketOverviewCard(overview: summary.marketOverview),
            ),
          ],
        ),
        const SizedBox(height: 24),

        // Middle Row - Volume and Research
        Row(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Expanded(
              child: VolumeOverviewCard(overview: summary.volumeOverview),
            ),
            const SizedBox(width: 24),
            Expanded(
              child: CoinResearchCard(overview: summary.coinResearchOverview),
            ),
          ],
        ),
        const SizedBox(height: 24),

        // Bottom Row - Activity Logs
        ActivityLogsCard(logs: summary.recentActivity),
      ],
    );
  }

  Widget _buildNarrowLayout(DashboardSummary summary) {
    return Column(
      children: [
        PredictionCard(prediction: summary.todayPrediction),
        const SizedBox(height: 24),
        
        Row(
          children: [
            Expanded(
              child: AccuracyCard(accuracy: summary.currentAccuracy),
            ),
            const SizedBox(width: 16),
            Expanded(
              child: MarketOverviewCard(overview: summary.marketOverview),
            ),
          ],
        ),
        const SizedBox(height: 24),
        
        Row(
          children: [
            Expanded(
              child: VolumeOverviewCard(overview: summary.volumeOverview),
            ),
            const SizedBox(width: 16),
            Expanded(
              child: CoinResearchCard(overview: summary.coinResearchOverview),
            ),
          ],
        ),
        const SizedBox(height: 24),
        
        ActivityLogsCard(logs: summary.recentActivity),
      ],
    );
  }
}