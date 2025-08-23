import random
from datetime import datetime
from typing import List, Dict, Any
from models.schemas import *

class TechnicalAnalysisService:
    """Service for technical analysis and predictions"""
    
    def __init__(self):
        self.indicators = [
            "RSI", "MACD", "Bollinger Bands", "Moving Averages", 
            "Volume Profile", "Fibonacci Retracements", "Support/Resistance"
        ]
    
    async def generate_advanced_prediction(self) -> TechnicalAnalysis:
        """Generate advanced technical analysis prediction"""
        try:
            # Simulate technical analysis
            signals = await self._analyze_technical_indicators()
            
            # Determine overall direction based on signals
            bullish_signals = len([s for s in signals if s.signal in ["BUY", "BULLISH"]])
            bearish_signals = len([s for s in signals if s.signal in ["SELL", "BEARISH"]])
            
            if bullish_signals > bearish_signals:
                direction = Direction.UP
                confidence = min(85, 50 + (bullish_signals * 10))
                reason = "Technical indicators show bullish momentum"
            else:
                direction = Direction.DOWN
                confidence = min(85, 50 + (bearish_signals * 10))
                reason = "Technical indicators suggest bearish pressure"
            
            # Generate risk/reward levels
            current_price = 115000  # Simulated current Bitcoin price
            risk_reward = await self._calculate_risk_reward(current_price, direction)
            
            return TechnicalAnalysis(
                direction=direction,
                reason=reason,
                confidence=confidence,
                signals=signals,
                risk_reward=risk_reward
            )
            
        except Exception as e:
            # Fallback prediction
            return TechnicalAnalysis(
                direction=Direction.UP,
                reason="Technical analysis temporarily unavailable",
                confidence=50,
                signals=[],
                risk_reward=RiskReward(entry=115000, targets=[117000, 119000], stop_loss=113000)
            )
    
    async def _analyze_technical_indicators(self) -> List[TechnicalSignal]:
        """Analyze various technical indicators"""
        signals = []
        
        # RSI
        rsi_value = random.uniform(20, 80)
        rsi_signal = "OVERSOLD" if rsi_value < 30 else "OVERBOUGHT" if rsi_value > 70 else "NEUTRAL"
        signals.append(TechnicalSignal(
            name="RSI",
            value=rsi_value,
            signal=rsi_signal,
            strength=int(abs(50 - rsi_value) * 2)
        ))
        
        # MACD
        macd_value = random.uniform(-500, 500)
        macd_signal = "BULLISH" if macd_value > 0 else "BEARISH"
        signals.append(TechnicalSignal(
            name="MACD",
            value=macd_value,
            signal=macd_signal,
            strength=int(min(abs(macd_value) / 10, 100))
        ))
        
        # Moving Averages
        ma_value = random.uniform(0.8, 1.2)
        ma_signal = "BULLISH" if ma_value > 1.0 else "BEARISH"
        signals.append(TechnicalSignal(
            name="Moving Average Cross",
            value=ma_value,
            signal=ma_signal,
            strength=int(abs(1.0 - ma_value) * 100)
        ))
        
        # Volume
        volume_ratio = random.uniform(0.5, 2.0)
        volume_signal = "HIGH" if volume_ratio > 1.2 else "LOW" if volume_ratio < 0.8 else "NORMAL"
        signals.append(TechnicalSignal(
            name="Volume",
            value=volume_ratio,
            signal=volume_signal,
            strength=int(min(abs(1.0 - volume_ratio) * 100, 100))
        ))
        
        # Bollinger Bands
        bb_position = random.uniform(0, 1)
        bb_signal = "OVERBOUGHT" if bb_position > 0.8 else "OVERSOLD" if bb_position < 0.2 else "NEUTRAL"
        signals.append(TechnicalSignal(
            name="Bollinger Bands",
            value=bb_position,
            signal=bb_signal,
            strength=int(abs(0.5 - bb_position) * 200)
        ))
        
        return signals
    
    async def _calculate_risk_reward(self, current_price: float, direction: Direction) -> RiskReward:
        """Calculate risk/reward levels"""
        if direction == Direction.UP:
            entry = current_price
            targets = [
                current_price * 1.02,  # 2% target
                current_price * 1.04,  # 4% target
                current_price * 1.06   # 6% target
            ]
            stop_loss = current_price * 0.98  # 2% stop loss
        else:
            entry = current_price
            targets = [
                current_price * 0.98,  # 2% target
                current_price * 0.96,  # 4% target
                current_price * 0.94   # 6% target
            ]
            stop_loss = current_price * 1.02  # 2% stop loss
        
        return RiskReward(
            entry=round(entry, 2),
            targets=[round(t, 2) for t in targets],
            stop_loss=round(stop_loss, 2)
        )
    
    async def get_market_sentiment(self) -> Dict[str, Any]:
        """Get overall market sentiment"""
        return {
            "sentiment_score": random.uniform(0, 100),
            "sentiment_label": random.choice(["Extreme Fear", "Fear", "Neutral", "Greed", "Extreme Greed"]),
            "social_mentions": random.randint(1000, 10000),
            "news_sentiment": random.uniform(-1, 1),
            "whale_activity": random.choice(["Low", "Medium", "High"])
        }
    
    async def analyze_support_resistance(self, symbol: str = "BTCUSDT") -> Dict[str, Any]:
        """Analyze support and resistance levels"""
        current_price = 115000  # Simulated current price
        
        return {
            "current_price": current_price,
            "support_levels": [
                current_price * 0.98,
                current_price * 0.95,
                current_price * 0.92
            ],
            "resistance_levels": [
                current_price * 1.02,
                current_price * 1.05,
                current_price * 1.08
            ],
            "key_level": current_price * 1.02,
            "strength": "Strong"
        }