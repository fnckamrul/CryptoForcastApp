import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'pages/dashboard_page.dart';
import 'pages/not_found_page.dart';
import 'providers/theme_provider.dart';
import 'routing/app_router.dart';

void main() {
  runApp(
    const ProviderScope(
      child: CryptoForecastApp(),
    ),
  );
}

class CryptoForecastApp extends ConsumerWidget {
  const CryptoForecastApp({Key? key}) : super(key: key);

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final themeMode = ref.watch(themeModeProvider);

    return MaterialApp.router(
      title: 'Crypto Forecast Pro',
      debugShowCheckedModeBanner: false,
      themeMode: themeMode,
      theme: _buildLightTheme(),
      darkTheme: _buildDarkTheme(),
      routerConfig: AppRouter.router,
    );
  }

  ThemeData _buildLightTheme() {
    return ThemeData(
      useMaterial3: true,
      brightness: Brightness.light,
      colorScheme: const ColorScheme.light(
        primary: Color(0xFF10B981), // emerald-500
        secondary: Color(0xFF6B7280), // gray-500
        surface: Color(0xFFFFFFFF), // white
        background: Color(0xFFF8FAFC), // slate-50
        error: Color(0xFFEF4444), // red-500
        onPrimary: Color(0xFFFFFFFF),
        onSecondary: Color(0xFFFFFFFF),
        onSurface: Color(0xFF1F2937), // gray-800
        onBackground: Color(0xFF1F2937),
        onError: Color(0xFFFFFFFF),
      ),
      cardTheme: const CardTheme(
        elevation: 1,
        shadowColor: Color(0x1A000000),
      ),
      appBarTheme: const AppBarTheme(
        elevation: 0,
        centerTitle: false,
        backgroundColor: Color(0xFFF8FAFC),
        foregroundColor: Color(0xFF1F2937),
      ),
    );
  }

  ThemeData _buildDarkTheme() {
    return ThemeData(
      useMaterial3: true,
      brightness: Brightness.dark,
      colorScheme: const ColorScheme.dark(
        primary: Color(0xFF10B981), // emerald-500
        secondary: Color(0xFF9CA3AF), // gray-400
        surface: Color(0xFF1E293B), // slate-800
        background: Color(0xFF0F172A), // slate-900
        error: Color(0xFFEF4444), // red-500
        onPrimary: Color(0xFF000000),
        onSecondary: Color(0xFF000000),
        onSurface: Color(0xFFF1F5F9), // slate-100
        onBackground: Color(0xFFF1F5F9),
        onError: Color(0xFFFFFFFF),
      ),
      cardTheme: const CardTheme(
        elevation: 4,
        shadowColor: Color(0x3D000000),
      ),
      appBarTheme: const AppBarTheme(
        elevation: 0,
        centerTitle: false,
        backgroundColor: Color(0xFF0F172A),
        foregroundColor: Color(0xFFF1F5F9),
      ),
    );
  }
}