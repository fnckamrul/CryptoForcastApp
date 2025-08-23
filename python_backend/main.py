from fastapi import FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from datetime import datetime, timedelta
import asyncio
import logging
from typing import List, Optional
import uvicorn

from models.schemas import *
from services.storage_service import StorageService
from services.market_data_service import MarketDataService
from services.technical_analysis_service import TechnicalAnalysisService
from services.volume_tracker_service import VolumeTrackerService
from services.coin_research_service import CoinResearchService
from services.prediction_service import PredictionService

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

app = FastAPI(title="Crypto Forecast API", version="1.0.0")

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize services
storage = StorageService()
market_data_service = MarketDataService()
technical_analysis_service = TechnicalAnalysisService()
volume_tracker_service = VolumeTrackerService()
coin_research_service = CoinResearchService()
prediction_service = PredictionService(storage, market_data_service, technical_analysis_service)

@app.get("/api/prediction/today", response_model=PredictionResponse)
async def get_today_prediction():
    """Get today's prediction"""
    try:
        today = datetime.now().strftime('%Y-%m-%d')
        prediction = await storage.get_prediction(today)
        
        if not prediction:
            prediction = await prediction_service.generate_daily_prediction(today)
            
        return prediction
    except Exception as e:
        logger.error(f"Error getting today's prediction: {e}")
        raise HTTPException(status_code=500, detail="Failed to get today's prediction")

@app.get("/api/predictions/{month}", response_model=List[PredictionResponse])
async def get_monthly_predictions(month: str):
    """Get monthly predictions (format: YYYY-MM)"""
    try:
        predictions = await storage.get_predictions_by_month(month)
        return predictions
    except Exception as e:
        logger.error(f"Error getting monthly predictions: {e}")
        raise HTTPException(status_code=500, detail="Failed to get monthly predictions")

@app.post("/api/predictions/generate-monthly")
async def generate_monthly_predictions():
    """Generate monthly predictions"""
    try:
        await prediction_service.generate_monthly_predictions()
        return {"message": "Monthly predictions generated successfully"}
    except Exception as e:
        logger.error(f"Error generating monthly predictions: {e}")
        raise HTTPException(status_code=500, detail="Failed to generate monthly predictions")

@app.post("/api/predictions/daily-alert")
async def send_daily_alert():
    """Send daily alert (get today's prediction)"""
    try:
        today = datetime.now().strftime('%Y-%m-%d')
        prediction = await prediction_service.generate_daily_prediction(today)
        
        # Log activity
        await storage.create_activity_log(ActivityLogCreate(
            type="prediction",
            description=f"Daily alert sent for {today}: {prediction.direction} signal"
        ))
        
        return {"message": "Daily alert sent", "prediction": prediction}
    except Exception as e:
        logger.error(f"Error sending daily alert: {e}")
        raise HTTPException(status_code=500, detail="Failed to send daily alert")

@app.post("/api/accuracy/check")
async def check_accuracy():
    """Check accuracy for yesterday"""
    try:
        yesterday = (datetime.now() - timedelta(days=1)).strftime('%Y-%m-%d')
        record = await prediction_service.check_daily_accuracy(yesterday)
        return {"message": "Accuracy check completed", "record": record}
    except Exception as e:
        logger.error(f"Error checking accuracy: {e}")
        raise HTTPException(status_code=500, detail="Failed to check accuracy")

@app.get("/api/accuracy/recent/{limit}", response_model=List[AccuracyRecordResponse])
async def get_recent_accuracy(limit: int = 7):
    """Get recent accuracy records"""
    try:
        records = await storage.get_recent_accuracy_records(limit)
        return records
    except Exception as e:
        logger.error(f"Error getting accuracy records: {e}")
        raise HTTPException(status_code=500, detail="Failed to get accuracy records")

@app.get("/api/report/{month}", response_model=MonthlyReportResponse)
async def get_monthly_report(month: str):
    """Get monthly report (format: YYYY-MM)"""
    try:
        report = await storage.get_monthly_report(month)
        
        if not report:
            report = await prediction_service.generate_monthly_report()
            
        return report
    except Exception as e:
        logger.error(f"Error getting monthly report: {e}")
        raise HTTPException(status_code=500, detail="Failed to get monthly report")

@app.post("/api/report/generate")
async def generate_monthly_report():
    """Generate monthly report"""
    try:
        report = await prediction_service.generate_monthly_report()
        return {"message": "Monthly report generated", "report": report}
    except Exception as e:
        logger.error(f"Error generating monthly report: {e}")
        raise HTTPException(status_code=500, detail="Failed to generate monthly report")

@app.get("/api/activity/recent/{limit}", response_model=List[ActivityLogResponse])
async def get_recent_activity(limit: int = 10):
    """Get recent activity logs"""
    try:
        logs = await storage.get_recent_activity_logs(limit)
        return logs
    except Exception as e:
        logger.error(f"Error getting activity logs: {e}")
        raise HTTPException(status_code=500, detail="Failed to get activity logs")

@app.get("/api/dashboard/summary")
async def get_dashboard_summary():
    """Get comprehensive dashboard summary"""
    try:
        today = datetime.now().strftime('%Y-%m-%d')
        current_month = datetime.now().strftime('%Y-%m')
        
        # Get today's prediction
        today_prediction = await storage.get_prediction(today)
        if not today_prediction:
            today_prediction = await prediction_service.generate_daily_prediction(today)
        
        # Get monthly predictions
        monthly_predictions = await storage.get_predictions_by_month(current_month)
        
        # Get monthly report
        monthly_report = await storage.get_monthly_report(current_month)
        if not monthly_report:
            monthly_report = await prediction_service.generate_monthly_report()
        
        # Get recent accuracy and activity
        recent_accuracy = await storage.get_recent_accuracy_records(7)
        recent_activity = await storage.get_recent_activity_logs(5)
        
        # Get market data
        market_data = await market_data_service.get_comprehensive_market_data()
        
        return {
            "todayPrediction": today_prediction,
            "monthlyPredictions": monthly_predictions,
            "monthlyReport": monthly_report,
            "recentAccuracy": recent_accuracy,
            "recentActivity": recent_activity,
            "marketData": market_data
        }
    except Exception as e:
        logger.error(f"Error getting dashboard summary: {e}")
        raise HTTPException(status_code=500, detail="Failed to get dashboard summary")

@app.get("/api/market-data")
async def get_market_data():
    """Get comprehensive market data"""
    try:
        market_data = await market_data_service.get_comprehensive_market_data()
        return market_data
    except Exception as e:
        logger.error(f"Error getting market data: {e}")
        raise HTTPException(status_code=500, detail="Failed to get market data")

@app.get("/api/volume-tracking")
async def get_volume_tracking():
    """Get volume tracking data"""
    try:
        volume_data = await volume_tracker_service.analyze_volume_data()
        return volume_data
    except Exception as e:
        logger.error(f"Error getting volume data: {e}")
        raise HTTPException(status_code=500, detail="Failed to get volume data")

@app.get("/api/coin-research")
async def get_coin_research(symbols: Optional[str] = None):
    """Get coin research data"""
    try:
        if not symbols:
            default_symbols = ['BTC', 'ETH', 'SOL', 'ADA', 'DOT', 'LINK', 'UNI', 'AVAX']
            research = await coin_research_service.generate_research_summary(default_symbols)
        else:
            symbol_array = symbols.split(',')
            research = await coin_research_service.generate_research_summary(symbol_array)
        
        return research
    except Exception as e:
        logger.error(f"Error getting coin research data: {e}")
        raise HTTPException(status_code=500, detail="Failed to get coin research data")

@app.get("/api/coin-research/{symbol}")
async def get_coin_research_individual(symbol: str):
    """Get individual coin research"""
    try:
        research = await coin_research_service.research_coin(symbol.upper())
        
        if not research:
            raise HTTPException(status_code=404, detail="Coin not found")
            
        return research
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error researching coin: {e}")
        raise HTTPException(status_code=500, detail="Failed to research coin")

@app.get("/api/enhanced-technical-analysis")
async def get_enhanced_technical_analysis():
    """Get enhanced technical analysis"""
    try:
        prediction = await technical_analysis_service.generate_advanced_prediction()
        
        return {
            "prediction": prediction,
            "timestamp": datetime.now().isoformat()
        }
    except Exception as e:
        logger.error(f"Error in enhanced technical analysis: {e}")
        return {
            "error": "Enhanced technical analysis failed",
            "prediction": {
                "direction": "UP",
                "reason": "Analysis temporarily unavailable",
                "confidence": 50,
                "signals": [],
                "riskReward": {"entry": 0, "targets": [], "stopLoss": 0}
            }
        }

@app.get("/api/enhanced-market-data")
async def get_enhanced_market_data():
    """Get enhanced market data with economic context"""
    try:
        market_data = await market_data_service.get_comprehensive_market_data()
        economic_data = await market_data_service.get_economic_indicators()
        crypto_market_data = await market_data_service.get_crypto_market_data()
        
        return {
            "marketData": market_data,
            "economicContext": {
                "cpi": economic_data.get("cpiData"),
                "nfp": economic_data.get("nfpData"),
                "fedRate": economic_data.get("fedFundsRate"),
                "unemployment": economic_data.get("unemploymentRate"),
                "gdpGrowth": economic_data.get("gdpGrowth"),
                "pmi": economic_data.get("pmi"),
                "retailSales": economic_data.get("retailSales")
            },
            "cryptoGlobalData": crypto_market_data,
            "timestamp": datetime.now().isoformat()
        }
    except Exception as e:
        logger.error(f"Error fetching enhanced market data: {e}")
        raise HTTPException(status_code=500, detail="Enhanced market data fetch failed")

@app.get("/api/bitcoin-data")
async def get_bitcoin_data(interval: str = "4h", limit: int = 200):
    """Get real Bitcoin OHLCV data"""
    try:
        ohlcv_data = await market_data_service.get_bitcoin_ohlcv(interval, limit)
        
        return {
            "symbol": "BTCUSDT",
            "interval": interval,
            "limit": len(ohlcv_data),
            "data": ohlcv_data,
            "currentPrice": ohlcv_data[-1].get("close", 0) if ohlcv_data else 0,
            "timestamp": datetime.now().isoformat()
        }
    except Exception as e:
        logger.error(f"Error fetching Bitcoin data: {e}")
        raise HTTPException(status_code=500, detail="Failed to fetch Bitcoin data")

@app.get("/api/economic-calendar")
async def get_economic_calendar():
    """Get economic calendar events"""
    try:
        calendar_events = await market_data_service.get_market_calendar_events()
        economic_data = await market_data_service.get_economic_indicators()
        
        return {
            "todaysEvents": calendar_events,
            "currentIndicators": {
                "cpi": economic_data.get("cpiData"),
                "nfp": economic_data.get("nfpData"),
                "fedRate": economic_data.get("fedFundsRate"),
                "unemployment": economic_data.get("unemploymentRate"),
                "gdp": economic_data.get("gdpGrowth"),
                "pmi": economic_data.get("pmi")
            },
            "timestamp": datetime.now().isoformat()
        }
    except Exception as e:
        logger.error(f"Error fetching economic calendar: {e}")
        raise HTTPException(status_code=500, detail="Failed to fetch economic calendar")

# Health check endpoint
@app.get("/health")
async def health_check():
    return {"status": "healthy", "timestamp": datetime.now().isoformat()}

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)