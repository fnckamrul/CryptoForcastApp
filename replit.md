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
- **Prediction Generation**: Automated daily and monthly crypto market predictions with confidence scores
- **Accuracy Tracking**: Daily verification of predictions against actual market movements
- **Analytics Dashboard**: Real-time display of prediction accuracy, streaks, and historical performance
- **Scheduler System**: Background tasks for generating predictions and checking accuracy
- **Activity Logging**: Comprehensive logging of all system activities

### Database Schema
- **predictions**: Stores daily market predictions with direction, reason, and confidence
- **accuracy_records**: Tracks actual vs predicted outcomes for accuracy calculation
- **monthly_reports**: Aggregated monthly statistics including accuracy percentages and streaks
- **activity_logs**: System activity tracking for monitoring and debugging

### External Dependencies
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