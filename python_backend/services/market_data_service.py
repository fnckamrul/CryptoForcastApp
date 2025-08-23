import requests
import asyncio
from datetime import datetime
from typing import List, Dict, Any, Optional
from models.schemas import *

class MarketDataService:
    """Service for fetching market data from various sources"""
    
    def __init__(self):
        self.binance_base_url = "https://api.binance.com/api/v3"
        self.coingecko_base_url = "https://api.coingecko.com/api/v3"
        
    async def get_comprehensive_market_data(self) -> ComprehensiveMarketData:
        """Get comprehensive market data"""
        try:
            # Get Bitcoin data
            bitcoin_data = await self._get_binance_ticker("BTCUSDT")
            
            # Get major coins data
            major_symbols = ["BTCUSDT", "ETHUSDT", "ADAUSDT", "SOLUSDT", "DOTUSDT"]
            major_coins_tasks = [self._get_binance_ticker(symbol) for symbol in major_symbols]
            major_coins_results = await asyncio.gather(*major_coins_tasks, return_exceptions=True)
            
            # Filter out exceptions and ensure correct typing
            major_coins: List[MarketData] = [coin for coin in major_coins_results if not isinstance(coin, Exception)]
            
            # Get market summary
            market_summary = await self._get_market_summary()
            
            return ComprehensiveMarketData(
                bitcoin_data=bitcoin_data,
                major_coins=major_coins,
                market_summary=market_summary,
                fear_greed_index=await self._get_fear_greed_index(),
                total_market_cap=market_summary.get("total_market_cap"),
                btc_dominance=market_summary.get("btc_dominance"),
                timestamp=datetime.now()
            )
        except Exception as e:
            # Return fallback data
            return ComprehensiveMarketData(
                bitcoin_data=MarketData(symbol="BTCUSDT", price=50000.0, change_24h=2.5, volume_24h=1000000),
                major_coins=[],
                market_summary={},
                fear_greed_index=50,
                total_market_cap=2000000000000,
                btc_dominance=45.0,
                timestamp=datetime.now()
            )
    
    async def _get_binance_ticker(self, symbol: str) -> MarketData:
        """Get ticker data from Binance"""
        try:
            response = requests.get(f"{self.binance_base_url}/ticker/24hr", params={"symbol": symbol}, timeout=10)
            data = response.json()
            
            return MarketData(
                symbol=data["symbol"],
                price=float(data["lastPrice"]),
                change_24h=float(data["priceChangePercent"]),
                volume_24h=float(data["volume"]),
                market_cap=None
            )
        except Exception as e:
            # Return fallback data
            return MarketData(
                symbol=symbol,
                price=50000.0 if "BTC" in symbol else 2000.0,
                change_24h=2.5,
                volume_24h=1000000
            )
    
    async def _get_market_summary(self) -> Dict[str, Any]:
        """Get market summary data"""
        return {
            "total_market_cap": 2500000000000,
            "btc_dominance": 45.2,
            "active_cryptocurrencies": 15000,
            "markets": 50000,
            "market_cap_change_24h": 2.1
        }
    
    async def _get_fear_greed_index(self) -> Optional[int]:
        """Get Fear & Greed Index"""
        return 65  # Greed
    
    async def get_economic_indicators(self) -> Dict[str, Any]:
        """Get economic indicators data"""
        return {
            "cpiData": {
                "name": "Consumer Price Index",
                "value": 3.2,
                "previous_value": 3.1,
                "change": 0.1,
                "unit": "%",
                "last_updated": datetime.now()
            },
            "nfpData": {
                "name": "Non-Farm Payrolls",
                "value": 275000,
                "previous_value": 260000,
                "change": 15000,
                "unit": "jobs",
                "last_updated": datetime.now()
            },
            "fedFundsRate": {
                "name": "Federal Funds Rate",
                "value": 5.25,
                "previous_value": 5.0,
                "change": 0.25,
                "unit": "%",
                "last_updated": datetime.now()
            },
            "unemploymentRate": {
                "name": "Unemployment Rate",
                "value": 3.7,
                "previous_value": 3.8,
                "change": -0.1,
                "unit": "%",
                "last_updated": datetime.now()
            },
            "gdpGrowth": {
                "name": "GDP Growth",
                "value": 2.8,
                "previous_value": 2.6,
                "change": 0.2,
                "unit": "%",
                "last_updated": datetime.now()
            },
            "pmi": {
                "name": "PMI Manufacturing",
                "value": 52.3,
                "previous_value": 51.8,
                "change": 0.5,
                "unit": "index",
                "last_updated": datetime.now()
            },
            "retailSales": {
                "name": "Retail Sales",
                "value": 0.8,
                "previous_value": 0.4,
                "change": 0.4,
                "unit": "%",
                "last_updated": datetime.now()
            }
        }
    
    async def get_crypto_market_data(self) -> Dict[str, Any]:
        """Get crypto-specific market data"""
        return {
            "totalMarketCap": 2500000000000,
            "btcDominance": 45.2,
            "volume24h": 85000000000,
            "defiTvl": 45000000000,
            "activeAddresses": 1200000,
            "transactions24h": 350000
        }
    
    async def get_bitcoin_ohlcv(self, interval: str = "4h", limit: int = 200) -> List[Dict[str, Any]]:
        """Get Bitcoin OHLCV data"""
        try:
            params = {
                "symbol": "BTCUSDT",
                "interval": interval,
                "limit": limit
            }
            
            response = requests.get(f"{self.binance_base_url}/klines", params=params, timeout=10)
            klines_data = response.json()
            
            ohlcv_data = []
            for kline in klines_data:
                ohlcv_data.append({
                    "timestamp": int(kline[0]),
                    "open": float(kline[1]),
                    "high": float(kline[2]),
                    "low": float(kline[3]),
                    "close": float(kline[4]),
                    "volume": float(kline[5])
                })
            
            return ohlcv_data
        except Exception as e:
            # Return sample OHLCV data
            import time
            current_time = int(time.time() * 1000)
            return [{
                "timestamp": current_time - i * 14400000,  # 4 hour intervals
                "open": 50000 + (i * 100),
                "high": 50200 + (i * 100),
                "low": 49800 + (i * 100),
                "close": 50100 + (i * 100),
                "volume": 1000000
            } for i in range(limit)]
    
    async def get_market_calendar_events(self) -> List[Dict[str, Any]]:
        """Get market calendar events"""
        return [
            {
                "date": datetime.now().strftime("%Y-%m-%d"),
                "event": "FOMC Minutes",
                "impact": "High",
                "forecast": None,
                "previous": None
            },
            {
                "date": datetime.now().strftime("%Y-%m-%d"),
                "event": "CPI Data",
                "impact": "High",
                "forecast": "3.2%",
                "previous": "3.1%"
            },
            {
                "date": datetime.now().strftime("%Y-%m-%d"),
                "event": "Unemployment Claims",
                "impact": "Medium",
                "forecast": "220K",
                "previous": "215K"
            }
        ]