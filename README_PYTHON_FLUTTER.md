# Crypto Forecast Pro - Python & Flutter

A complete cross-platform cryptocurrency forecasting application with Python FastAPI backend and Flutter frontend.

## 🏗️ Architecture

- **Backend**: Python FastAPI (port 8000)
- **Frontend**: Flutter/Dart (cross-platform: Android, iOS, Web, Desktop)
- **Data**: In-memory storage for predictions, market data, and analytics

## 🚀 Quick Start

### 1. Start Python Backend

```bash
./start_python_backend.sh
```

Or manually:
```bash
cd python_backend
python start.py
```

The API will be available at `http://localhost:8000`

### 2. Run Flutter App

#### For Development
```bash
cd mobile-app
flutter pub get
flutter run
```

#### For Different Platforms
```bash
# Android
flutter run -d android

# iOS (macOS only)
flutter run -d ios

# Web
flutter run -d chrome

# Desktop (Windows)
flutter run -d windows

# Desktop (macOS)
flutter run -d macos

# Desktop (Linux)
flutter run -d linux
```

## 📱 Features

### Backend API Endpoints

- **Dashboard**: `GET /api/dashboard/summary` - Complete dashboard data
- **Predictions**: 
  - `GET /api/prediction/today` - Today's prediction
  - `GET /api/predictions/{month}` - Monthly predictions
  - `POST /api/predictions/generate-monthly` - Generate monthly predictions
- **Market Data**: 
  - `GET /api/market-data` - Comprehensive market data
  - `GET /api/volume-tracking` - Volume analysis
  - `GET /api/coin-research` - Coin research data
- **Analysis**: 
  - `GET /api/enhanced-technical-analysis` - Advanced TA
  - `GET /api/bitcoin-data` - Bitcoin OHLCV data
  - `GET /api/economic-calendar` - Economic events

### Flutter App Features

- **Responsive Dashboard**: Works on all screen sizes
- **Real-time Market Data**: Live price updates and market overview
- **Interactive Charts**: Accuracy tracking and market visualization
- **Cross-platform**: Runs on Android, iOS, Web, Windows, macOS, Linux
- **Dark Theme**: Modern crypto-focused dark interface
- **State Management**: Provider pattern for efficient state handling

## 🛠️ Development

### Backend Structure
```
python_backend/
├── main.py              # FastAPI app entry point
├── start.py             # Development server starter
├── models/
│   └── schemas.py       # Pydantic models
└── services/
    ├── api_service.py   # API service layer
    ├── storage_service.py # In-memory storage
    ├── market_data_service.py # Market data fetching
    ├── technical_analysis_service.py # TA algorithms
    ├── volume_tracker_service.py # Volume analysis
    ├── coin_research_service.py # Coin research
    └── prediction_service.py # Prediction logic
```

### Flutter Structure
```
mobile-app/lib/
├── main.dart            # App entry point
├── models/
│   └── prediction.dart  # Data models
├── services/
│   └── api_service.dart # HTTP API calls
├── providers/
│   └── dashboard_provider.dart # State management
├── screens/
│   └── dashboard_screen.dart # Main dashboard
└── widgets/
    ├── prediction_card.dart # Today's prediction
    ├── market_overview_card.dart # Market data
    ├── accuracy_chart.dart # Performance charts
    └── recent_activity_list.dart # Activity feed
```

## 🔧 Configuration

### Backend Configuration

Update `python_backend/services/api_service.py` to modify:
- API endpoints and external data sources
- Market data providers
- Analysis algorithms

### Flutter Configuration

Update `mobile-app/lib/services/api_service.dart`:
```dart
static const String baseUrl = 'http://localhost:8000/api';
```

For production, change to your deployed backend URL.

## 📊 API Documentation

Once the backend is running, visit:
- Interactive Docs: `http://localhost:8000/docs`
- Alternative Docs: `http://localhost:8000/redoc`
- Health Check: `http://localhost:8000/health`

## 🚢 Deployment

### Backend Deployment
The FastAPI backend can be deployed to:
- Railway, Render, or Heroku (with Procfile)
- Docker containers
- VPS with systemd service

### Flutter Deployment
- **Web**: `flutter build web` → Deploy to Netlify/Vercel
- **Android**: `flutter build apk` → Google Play Store
- **iOS**: `flutter build ios` → App Store
- **Desktop**: `flutter build windows/macos/linux` → Direct distribution

## 🔄 Migration from Node.js

This replaces the previous Node.js/Express backend with Python FastAPI, providing:
- ✅ Better performance for data processing
- ✅ Rich data science ecosystem integration
- ✅ More maintainable codebase
- ✅ Native async/await support
- ✅ Automatic API documentation
- ✅ Type safety with Pydantic models

The Flutter frontend replaces the WebView approach with:
- ✅ Native performance on all platforms
- ✅ Better offline support
- ✅ Platform-specific optimizations
- ✅ Responsive design system
- ✅ Modern state management

## 🧪 Testing

### Backend Tests
```bash
cd python_backend
python -m pytest
```

### Flutter Tests
```bash
cd mobile-app
flutter test
```

## 📝 License

This project is licensed under the MIT License.