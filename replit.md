# Crypto Forecast Dashboard

## Overview

This is a full-stack crypto forecast application that has been **completely converted from TypeScript/React to Dart/Flutter** for unified language development. The application generates daily cryptocurrency market predictions (UP/DOWN) with reasoning, tracks prediction accuracy, and provides detailed analytics through a comprehensive dashboard interface.

## User Preferences

Preferred communication style: Simple, everyday language.

## Current Status: Dart/Flutter Conversion Complete ✅

**Architecture Migration Summary:**
- ✅ **TypeScript → Dart Models**: All schemas converted to Dart classes with JSON serialization
- ✅ **Express.js → Dart Shelf Server**: Complete backend conversion with all API endpoints
- ✅ **React → Flutter Web**: Full frontend conversion with responsive design
- ✅ **Node.js → Dart Services**: All business logic migrated to Dart
- ✅ **State Management**: React Query → Flutter Riverpod
- ✅ **Routing**: React Router → Go Router
- ✅ **UI Components**: React/shadcn → Flutter Material Design 3

## New Dart/Flutter Architecture

### Frontend Architecture
- **Framework**: Flutter Web with Material Design 3
- **State Management**: Riverpod for reactive state management
- **Routing**: Go Router for declarative routing
- **Theme System**: Material 3 theming with dark/light mode support
- **HTTP Client**: Dart http package for API communication
- **Responsive Design**: LayoutBuilder for adaptive layouts

### Backend Architecture
- **Framework**: Dart Shelf framework for HTTP server
- **Language**: Pure Dart with strong typing
- **API Design**: RESTful API with identical endpoints as original Express version
- **Error Handling**: Structured error responses with proper HTTP status codes
- **Middleware**: Custom logging and CORS middleware
- **JSON Handling**: Built-in Dart JSON serialization

### Shared Code Architecture
- **Models Package**: Shared Dart models used by both frontend and backend
- **JSON Serialization**: Automated code generation with json_serializable
- **Type Safety**: Full compile-time type checking across the entire stack
- **Code Reuse**: Single model definitions shared between client and server

### Core Features (Preserved from Original)
- **Intelligent Prediction Generation**: Advanced market analysis using real-time data
- **Real Market Data Integration**: Comprehensive data from multiple sources
- **Enhanced Macro Analysis**: Economic indicators and sentiment analysis  
- **Volume Tracking System**: Real-time Binance market analysis
- **Coin Research Tools**: 10-factor comprehensive coin evaluation
- **Whale Activity Monitoring**: Large transaction tracking
- **Social Sentiment Analysis**: Community sentiment across platforms
- **Accuracy Tracking**: Daily verification against actual market movements
- **Analytics Dashboard**: Real-time performance metrics
- **Smart Confidence Scoring**: Dynamic confidence based on market conditions

### Database Schema (Unchanged)
- **predictions**: Daily market predictions with direction, reason, and confidence
- **accuracy_records**: Actual vs predicted outcomes for accuracy calculation
- **monthly_reports**: Aggregated monthly statistics
- **activity_logs**: System activity tracking

### Project Structure
```
/
├── lib/                          # Flutter Web application
│   ├── main.dart                 # Application entry point
│   ├── pages/                    # Page components
│   ├── widgets/                  # Reusable UI widgets
│   ├── providers/                # Riverpod state providers
│   ├── services/                 # API service layer
│   └── routing/                  # Go Router configuration
├── server/                       # Dart backend server
│   ├── lib/
│   │   ├── main.dart            # Server entry point
│   │   ├── routes/              # API route handlers
│   │   ├── services/            # Business logic services
│   │   ├── storage/             # Data storage abstraction
│   │   └── middleware/          # HTTP middleware
│   └── pubspec.yaml             # Server dependencies
├── shared/                       # Shared Dart models
│   ├── lib/
│   │   ├── models/              # Data model classes
│   │   └── shared.dart          # Public API
│   └── pubspec.yaml             # Shared dependencies
└── pubspec.yaml                 # Flutter Web dependencies
```

### Market Data Analysis System (Dart Services)
- **TechnicalAnalysisService**: Advanced prediction algorithms with multi-factor analysis
- **MarketDataService**: Real-time market data aggregation and sentiment scoring
- **VolumeTrackerService**: Binance market data processing and trending analysis
- **CoinResearchService**: Comprehensive 10-factor coin evaluation system
- **SchedulerService**: Automated prediction and accuracy checking

### API Endpoints (Identical to Original)
- `GET /api/dashboard/summary` - Dashboard overview data
- `GET /api/predictions/today` - Today's market prediction
- `POST /api/predictions/generate-monthly` - Generate monthly predictions
- `POST /api/predictions/daily-alert` - Send daily prediction alert
- `GET /api/volume-tracking` - Volume analysis data
- `GET /api/coin-research` - Coin research summary
- `POST /api/accuracy/check` - Check prediction accuracy
- `POST /api/report/generate` - Generate monthly report

### Development Benefits Achieved
1. **Single Language**: Dart across frontend, backend, and shared code
2. **Type Safety**: Compile-time error checking throughout the stack
3. **Code Sharing**: Models and utilities shared between client and server
4. **Performance**: Dart's performance benefits on both web and server
5. **Maintainability**: Unified development experience and tooling
6. **Hot Reload**: Fast development iteration with Flutter's hot reload
7. **Production Ready**: Flutter Web's mature compilation to optimized JavaScript

### External Dependencies (Dart Packages)
- **shelf**: HTTP server framework
- **flutter_riverpod**: State management
- **go_router**: Declarative routing
- **http**: HTTP client for API calls
- **json_serializable**: Automated JSON serialization
- **shared_preferences**: Local storage
- **intl**: Internationalization and date formatting

### Deployment Architecture
- **Frontend**: Flutter Web compiled to optimized JavaScript/HTML/CSS
- **Backend**: Dart server executable with native performance
- **Database**: PostgreSQL with Drizzle ORM patterns translated to Dart
- **Static Assets**: Served directly by Dart Shelf server

## Migration Notes
- All original functionality preserved with identical API contracts
- Responsive design maintained across all screen sizes
- Dark/light theme support implemented using Material 3
- Real-time data refresh and error handling preserved
- All business logic converted while maintaining algorithmic accuracy
- Complete feature parity with original TypeScript/React implementation

The conversion provides a modern, maintainable, and unified development experience while preserving all the sophisticated market analysis and prediction capabilities of the original application.