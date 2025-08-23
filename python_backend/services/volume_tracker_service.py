import random
from datetime import datetime, timedelta
from typing import List, Dict, Any
from models.schemas import VolumeData

class VolumeTrackerService:
    """Service for tracking and analyzing volume data"""
    
    def __init__(self):
        self.tracked_symbols = [
            "BTCUSDT", "ETHUSDT", "SOLUSDT", "ADAUSDT", "DOTUSDT",
            "LINKUSDT", "UNIUSDT", "AVAXUSDT", "MATICUSDT", "ATOMUSDT"
        ]
    
    async def analyze_volume_data(self) -> VolumeData:
        """Analyze volume data and return trending tokens"""
        try:
            trending_tokens = await self._get_trending_tokens()
            volume_alerts = await self._get_volume_alerts()
            unusual_activity = await self._detect_unusual_activity()
            
            return VolumeData(
                trending_tokens=trending_tokens,
                volume_alerts=volume_alerts,
                unusual_activity=unusual_activity
            )
            
        except Exception as e:
            # Return fallback data
            return VolumeData(
                trending_tokens=[],
                volume_alerts=[],
                unusual_activity=[]
            )
    
    async def _get_trending_tokens(self) -> List[Dict[str, Any]]:
        """Get trending tokens by volume"""
        trending = []
        
        # Simulate trending tokens with realistic data
        symbols_pool = [
            "BTCUSDT", "ETHUSDT", "SOLUSDT", "ADAUSDT", "DOTUSDT",
            "LINKUSDT", "AVAXUSDT", "MATICUSDT", "ATOMUSDT", "UNIUSDT",
            "FILUSDT", "LTCUSDT", "BCHUSDT", "EOSUSDT", "XLMUSDT"
        ]
        
        selected_symbols = random.sample(symbols_pool, min(5, len(symbols_pool)))
        
        for symbol in selected_symbols:
            volume_24h = random.uniform(1000000, 50000000)
            volume_change = random.uniform(-50, 200)
            price_change = random.uniform(-15, 25)
            
            trending.append({
                "symbol": symbol,
                "volume_24h": volume_24h,
                "volume_change_24h": volume_change,
                "price_change_24h": price_change,
                "price": self._get_mock_price(symbol),
                "market_cap": random.uniform(1000000000, 500000000000)
            })
        
        # Sort by volume change
        trending.sort(key=lambda x: x["volume_change_24h"], reverse=True)
        return trending
    
    async def _get_volume_alerts(self) -> List[Dict[str, Any]]:
        """Get volume-based alerts"""
        alerts = []
        
        # Generate some volume alerts
        alert_types = ["Volume Spike", "Volume Drop", "Unusual Pattern"]
        
        for _ in range(random.randint(1, 3)):
            symbol = random.choice(self.tracked_symbols)
            alert_type = random.choice(alert_types)
            
            alerts.append({
                "symbol": symbol,
                "type": alert_type,
                "message": f"{symbol} showing {alert_type.lower()}",
                "severity": random.choice(["Low", "Medium", "High"]),
                "timestamp": datetime.now().isoformat(),
                "volume_change": random.uniform(50, 500)
            })
        
        return alerts
    
    async def _detect_unusual_activity(self) -> List[Dict[str, Any]]:
        """Detect unusual volume activity"""
        unusual = []
        
        # Generate unusual activity patterns
        for _ in range(random.randint(0, 2)):
            symbol = random.choice(self.tracked_symbols)
            
            unusual.append({
                "symbol": symbol,
                "pattern": random.choice(["Whale Movement", "Accumulation", "Distribution", "Breakout Volume"]),
                "description": f"Unusual {random.choice(['buying', 'selling'])} pressure detected",
                "volume_multiplier": random.uniform(2, 10),
                "timeframe": random.choice(["1h", "4h", "1d"]),
                "confidence": random.uniform(0.7, 0.95),
                "timestamp": datetime.now().isoformat()
            })
        
        return unusual
    
    def _get_mock_price(self, symbol: str) -> float:
        """Get mock price for a symbol"""
        price_map = {
            "BTCUSDT": random.uniform(110000, 120000),
            "ETHUSDT": random.uniform(3500, 4500),
            "SOLUSDT": random.uniform(180, 250),
            "ADAUSDT": random.uniform(0.8, 1.2),
            "DOTUSDT": random.uniform(8, 12),
            "LINKUSDT": random.uniform(15, 25),
            "AVAXUSDT": random.uniform(35, 55),
            "MATICUSDT": random.uniform(0.9, 1.5),
            "ATOMUSDT": random.uniform(8, 15),
            "UNIUSDT": random.uniform(10, 18)
        }
        
        return price_map.get(symbol, random.uniform(1, 100))
    
    async def get_volume_profile(self, symbol: str = "BTCUSDT") -> Dict[str, Any]:
        """Get volume profile analysis"""
        return {
            "symbol": symbol,
            "volume_by_price": [
                {"price": 114000, "volume": 1250000},
                {"price": 115000, "volume": 2100000},
                {"price": 116000, "volume": 1800000},
                {"price": 117000, "volume": 950000},
            ],
            "poc": 115000,  # Point of Control
            "value_area_high": 116500,
            "value_area_low": 113500,
            "volume_nodes": ["Strong Support", "Resistance Zone"],
            "analysis_timeframe": "24h"
        }
    
    async def get_market_depth(self, symbol: str = "BTCUSDT") -> Dict[str, Any]:
        """Get market depth analysis"""
        current_price = self._get_mock_price(symbol)
        
        bids = []
        asks = []
        
        # Generate bid orders
        for i in range(10):
            price = current_price - (i + 1) * 10
            volume = random.uniform(0.1, 5.0)
            bids.append({"price": round(price, 2), "volume": round(volume, 4)})
        
        # Generate ask orders
        for i in range(10):
            price = current_price + (i + 1) * 10
            volume = random.uniform(0.1, 5.0)
            asks.append({"price": round(price, 2), "volume": round(volume, 4)})
        
        return {
            "symbol": symbol,
            "bids": bids,
            "asks": asks,
            "bid_ask_spread": round(asks[0]["price"] - bids[0]["price"], 2),
            "market_depth_ratio": random.uniform(0.8, 1.2),
            "liquidity_score": random.randint(70, 95)
        }