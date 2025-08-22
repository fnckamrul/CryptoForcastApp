# Crypto Forecast Dashboard

## Overview

This is a full-stack crypto forecast application built with React, Express, and TypeScript. The application generates daily cryptocurrency market predictions (UP/DOWN) with reasoning, tracks prediction accuracy, and provides detailed analytics through a dashboard interface. The system is designed to work with both in-memory storage for development and PostgreSQL for production.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript and Vite for build tooling
- **UI Library**: shadcn/ui components built on Radix UI primitives
- **Styling**: Tailwind CSS with CSS variables for theming
- **State Management**: TanStack Query (React Query) for server state management
- **Routing**: Wouter for lightweight client-side routing
- **Form Handling**: React Hook Form with Zod validation via @hookform/resolvers

### Backend Architecture
- **Runtime**: Node.js with Express framework
- **Language**: TypeScript with ES modules
- **API Design**: RESTful API with structured endpoints for predictions, accuracy tracking, and reports
- **Error Handling**: Centralized error middleware with proper HTTP status codes
- **Request Logging**: Custom middleware for API request logging and response time tracking

### Data Storage Solutions
- **ORM**: Drizzle ORM for type-safe database operations
- **Database**: PostgreSQL (configured via Neon serverless driver)
- **Schema Management**: Drizzle Kit for migrations and schema generation
- **Development Storage**: In-memory storage implementation for development/testing
- **Production Storage**: PostgreSQL with connection pooling

### Core Features
- **Intelligent Prediction Generation**: Advanced market analysis using real-time data from multiple sources including Fear & Greed Index, funding rates, liquidation data, ETF flows, and economic indicators
- **Real Market Data Integration**: Comprehensive data analysis from sources like Forex Factory, Farside UK, Coinglass, Alternative.me, Coinank, and Coinalyze
- **Enhanced Macro Analysis**: Integrated comprehensive macroeconomic data analysis including CPI, DXY, ETF flows, unemployment rates, GDP growth, inflation rates, and Fed rates with intelligent sentiment scoring
- **Volume Tracking System**: Real-time volume analysis of trending tokens showing volume changes, price movements, buy/sell ratios, and consistency indicators across Binance markets
- **Coin Research Tools**: 10-factor comprehensive coin analysis including market presence, team evaluation, tokenomics, liquidity/TVL, price action, sentiment, unlock risk, community strength, utility assessment, and security scoring
- **Whale Activity Monitoring**: Large transaction tracking with in/out flow analysis from major exchanges and wallet addresses
- **Social Sentiment Analysis**: Community sentiment tracking across multiple platforms with bullish/bearish/neutral percentages and trending topic identification
- **Accuracy Tracking**: Daily verification of predictions against actual market movements using real market data
- **Analytics Dashboard**: Real-time display of prediction accuracy, streaks, and historical performance
- **Smart Confidence Scoring**: Dynamic confidence levels based on market conditions and data quality
- **Activity Logging**: Comprehensive logging of all system activities including market data sources used

### Database Schema
- **predictions**: Stores daily market predictions with direction, reason, and confidence
- **accuracy_records**: Tracks actual vs predicted outcomes for accuracy calculation
- **monthly_reports**: Aggregated monthly statistics including accuracy percentages and streaks
- **activity_logs**: System activity tracking for monitoring and debugging

### Market Data Analysis System
- **Data Sources**: Integration with multiple real-time market data providers
  - Fear & Greed Index for market sentiment analysis
  - Funding rates from major exchanges (BTC/ETH)
  - Liquidation data and heat maps from Coinglass
  - ETF flows from Farside UK for institutional sentiment
  - Economic calendar events from Forex Factory
  - Long/short ratios and funding data from Coinank and Coinalyze
- **Economic Indicators**: Comprehensive macroeconomic data analysis
  - Inflation metrics: CPI, Core CPI, PPI, PCE Price Index
  - Employment data: NFP, unemployment rate, jobless claims, JOLTS, ADP
  - Growth indicators: GDP, PMI, durable goods, retail sales, industrial production
  - Monetary policy: FOMC statements, Fed rates, meeting minutes
- **Prediction Algorithm**: Multi-factor analysis combining:
  - Market sentiment scoring (Fear & Greed, funding rates)
  - Institutional flow analysis (ETF inflows/outflows)
  - Liquidation pressure assessment
  - Economic event impact evaluation
  - Confidence scoring based on data quality and consensus

### System Components

#### Market Analysis Engine
- **MacroAnalyzer**: Advanced macroeconomic data analysis with CPI impact calculation, DXY trend analysis, ETF flow evaluation, and multi-factor sentiment scoring
- **VolumeTracker**: Real-time Binance market data processing with volume change detection, price correlation analysis, and trending token identification
- **CoinResearcher**: Comprehensive 10-factor coin evaluation system with market presence scoring, risk assessment, and investment verdict generation

#### Dashboard Features
- **Fear & Greed Index**: Circular gauge visualization with real-time sentiment indicators
- **Liquidation Heat Map**: Preview of liquidation pressure points with long/short distribution
- **ETF Flows Tracker**: BTC/ETH/SOL institutional flow monitoring with volume metrics
- **Whale Activity Feed**: Large transaction monitoring with exchange flow analysis
- **Social Sentiment Display**: Community sentiment distribution with trending topics
- **Volume Tracking Section**: Real-time trending token analysis with consistency indicators
- **Coin Research Panel**: Multi-factor analysis results with buy/sell/hold recommendations

### External Dependencies
- **axios**: HTTP client for fetching market data from external APIs
- **@neondatabase/serverless**: PostgreSQL connection driver for serverless environments
- **@radix-ui/react-***: Component primitives for accessible UI components
- **@tanstack/react-query**: Server state management and caching
- **drizzle-orm**: Type-safe ORM for database operations
- **class-variance-authority**: Utility for managing CSS class variants
- **date-fns**: Date manipulation and formatting utilities
- **lucide-react**: Icon library for UI components
- **wouter**: Lightweight routing library for React
- **tailwindcss**: Utility-first CSS framework
- **zod**: TypeScript-first schema validation