from pydantic import BaseModel
from datetime import datetime
from typing import List, Optional, Any, Dict
from enum import Enum

class Direction(str, Enum):
    UP = "UP"
    DOWN = "DOWN"

class Verdict(str, Enum):
    BUY = "BUY"
    HOLD = "HOLD"
    SELL = "SELL"
    AVOID = "AVOID"

class RiskLevel(str, Enum):
    LOW = "LOW"
    MEDIUM = "MEDIUM"
    HIGH = "HIGH"

# Base models for database entities
class PredictionBase(BaseModel):
    date: str
    direction: Direction
    reason: str
    confidence: int = 50

class PredictionCreate(PredictionBase):
    pass

class PredictionResponse(PredictionBase):
    id: str
    created_at: datetime

class AccuracyRecordBase(BaseModel):
    date: str
    predicted_direction: Direction
    actual_direction: Direction
    is_correct: bool

class AccuracyRecordCreate(AccuracyRecordBase):
    pass

class AccuracyRecordResponse(AccuracyRecordBase):
    id: str
    created_at: datetime

class MonthlyReportBase(BaseModel):
    month: str
    total_predictions: int = 0
    correct_predictions: int = 0
    accuracy: int = 0
    up_accuracy: int = 0
    down_accuracy: int = 0
    current_streak: int = 0
    best_streak: int = 0

class MonthlyReportCreate(MonthlyReportBase):
    pass

class MonthlyReportResponse(MonthlyReportBase):
    id: str
    created_at: datetime

class ActivityLogBase(BaseModel):
    type: str
    description: str

class ActivityLogCreate(ActivityLogBase):
    pass

class ActivityLogResponse(ActivityLogBase):
    id: str
    created_at: datetime

# Market data models
class MarketData(BaseModel):
    symbol: str
    price: float
    change_24h: float
    volume_24h: float
    market_cap: Optional[float] = None

class TechnicalSignal(BaseModel):
    name: str
    value: float
    signal: str
    strength: int

class RiskReward(BaseModel):
    entry: float
    targets: List[float]
    stop_loss: float

class TechnicalAnalysis(BaseModel):
    direction: Direction
    reason: str
    confidence: int
    signals: List[TechnicalSignal]
    risk_reward: RiskReward

class VolumeData(BaseModel):
    trending_tokens: List[Dict[str, Any]]
    volume_alerts: List[Dict[str, Any]]
    unusual_activity: List[Dict[str, Any]]

class CoinResearchData(BaseModel):
    symbol: str
    name: str
    market_cap: float
    volume_24h: float
    price_change_24h: float
    binance_listed: bool
    market_presence: int
    team_project: int
    tokenomics: int
    liquidity_tvl: int
    price_action: int
    sentiment: int
    unlock_risk: str
    community: int
    utility: int
    security: int
    overall_score: int
    verdict: Verdict
    risk_level: RiskLevel
    analysis: List[str]

class CoinResearchSummary(BaseModel):
    total_coins: int
    buy_recommendations: int
    hold_recommendations: int
    sell_recommendations: int
    avoid_recommendations: int
    top_performers: List[CoinResearchData]
    high_risk_coins: List[CoinResearchData]
    timestamp: datetime

class EconomicIndicator(BaseModel):
    name: str
    value: Optional[float]
    previous_value: Optional[float]
    change: Optional[float]
    unit: str
    last_updated: datetime

class EconomicData(BaseModel):
    cpi_data: Optional[EconomicIndicator]
    nfp_data: Optional[EconomicIndicator]
    fed_funds_rate: Optional[EconomicIndicator]
    unemployment_rate: Optional[EconomicIndicator]
    gdp_growth: Optional[EconomicIndicator]
    pmi: Optional[EconomicIndicator]
    retail_sales: Optional[EconomicIndicator]

class OHLCVData(BaseModel):
    timestamp: int
    open: float
    high: float
    low: float
    close: float
    volume: float

class CalendarEvent(BaseModel):
    date: str
    event: str
    impact: str
    forecast: Optional[str]
    previous: Optional[str]

class ComprehensiveMarketData(BaseModel):
    bitcoin_data: MarketData
    major_coins: List[MarketData]
    market_summary: Dict[str, Any]
    fear_greed_index: Optional[int]
    total_market_cap: Optional[float]
    btc_dominance: Optional[float]
    timestamp: datetime