#!/bin/bash

echo "🚀 Starting Crypto Forecast Pro - Full Dart/Flutter Stack"
echo "========================================================="

# Start Dart backend server in background
echo "📊 Starting Dart backend server..."
cd server
dart run lib/main.dart &
DART_SERVER_PID=$!
cd ..

# Wait a moment for server to start
sleep 3

# Serve Flutter Web build
echo "🌐 Starting Flutter Web frontend..."
echo "Access the application at: http://localhost:5000"
echo ""
echo "📈 Backend API running on port 5000"
echo "🖥️  Frontend served from Flutter Web build"
echo ""
echo "Press Ctrl+C to stop both servers"
echo "=========================================="

# Function to cleanup background processes
cleanup() {
    echo ""
    echo "🛑 Stopping servers..."
    kill $DART_SERVER_PID 2>/dev/null
    exit 0
}

# Trap Ctrl+C
trap cleanup INT

# Keep script running
wait $DART_SERVER_PID