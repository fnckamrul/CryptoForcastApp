import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../providers/dashboard_provider.dart';
import '../providers/theme_provider.dart';

class ActionButtons extends ConsumerWidget {
  const ActionButtons({Key? key}) : super(key: key);

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    return Row(
      children: [
        // Theme Toggle Button
        IconButton(
          onPressed: () {
            ref.read(themeModeProvider.notifier).toggleTheme();
          },
          icon: Icon(
            ref.watch(themeModeProvider) == ThemeMode.dark
                ? Icons.light_mode
                : Icons.dark_mode,
          ),
          tooltip: 'Toggle theme',
        ),
        const SizedBox(width: 8),
        
        // Refresh Button
        IconButton(
          onPressed: () {
            ref.read(dashboardProvider.notifier).loadDashboard();
          },
          icon: const Icon(Icons.refresh),
          tooltip: 'Refresh dashboard',
        ),
        const SizedBox(width: 8),
        
        // Actions Dropdown
        PopupMenuButton<String>(
          onSelected: (value) => _handleAction(context, ref, value),
          icon: const Icon(Icons.more_vert),
          tooltip: 'More actions',
          itemBuilder: (context) => [
            const PopupMenuItem(
              value: 'generate_predictions',
              child: Row(
                children: [
                  Icon(Icons.auto_awesome, size: 16),
                  SizedBox(width: 8),
                  Text('Generate Monthly Predictions'),
                ],
              ),
            ),
            const PopupMenuItem(
              value: 'send_alert',
              child: Row(
                children: [
                  Icon(Icons.notifications, size: 16),
                  SizedBox(width: 8),
                  Text('Send Daily Alert'),
                ],
              ),
            ),
            const PopupMenuItem(
              value: 'check_accuracy',
              child: Row(
                children: [
                  Icon(Icons.fact_check, size: 16),
                  SizedBox(width: 8),
                  Text('Check Accuracy'),
                ],
              ),
            ),
            const PopupMenuItem(
              value: 'generate_report',
              child: Row(
                children: [
                  Icon(Icons.assessment, size: 16),
                  SizedBox(width: 8),
                  Text('Generate Report'),
                ],
              ),
            ),
          ],
        ),
      ],
    );
  }

  Future<void> _handleAction(BuildContext context, WidgetRef ref, String action) async {
    final messenger = ScaffoldMessenger.of(context);
    
    try {
      switch (action) {
        case 'generate_predictions':
          await ref.read(dashboardProvider.notifier).generateMonthlyPredictions();
          messenger.showSnackBar(
            const SnackBar(
              content: Text('Monthly predictions generated successfully'),
              backgroundColor: Color(0xFF10B981),
            ),
          );
          break;
          
        case 'send_alert':
          await ref.read(dashboardProvider.notifier).sendDailyAlert();
          messenger.showSnackBar(
            const SnackBar(
              content: Text('Daily alert sent successfully'),
              backgroundColor: Color(0xFF10B981),
            ),
          );
          break;
          
        case 'check_accuracy':
          await ref.read(dashboardProvider.notifier).checkAccuracy();
          messenger.showSnackBar(
            const SnackBar(
              content: Text('Accuracy check completed'),
              backgroundColor: Color(0xFF10B981),
            ),
          );
          break;
          
        case 'generate_report':
          await ref.read(dashboardProvider.notifier).generateReport();
          messenger.showSnackBar(
            const SnackBar(
              content: Text('Monthly report generated successfully'),
              backgroundColor: Color(0xFF10B981),
            ),
          );
          break;
      }
    } catch (error) {
      messenger.showSnackBar(
        SnackBar(
          content: Text('Error: ${error.toString()}'),
          backgroundColor: Theme.of(context).colorScheme.error,
        ),
      );
    }
  }
}