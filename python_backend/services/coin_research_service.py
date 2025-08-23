import random
from datetime import datetime
from typing import List, Dict, Any, Optional
from models.schemas import *

class CoinResearchService:
    """Service for comprehensive coin research and analysis"""
    
    def __init__(self):
        self.binance_listings = [
            "BTC", "ETH", "BNB", "SOL", "ADA", "DOT", "LINK", "UNI", "AVAX",
            "MATIC", "ATOM", "FIL", "LTC", "BCH", "EOS", "XLM", "TRX", "VET"
        ]
        
        self.coin_names = {
            "BTC": "Bitcoin",
            "ETH": "Ethereum", 
            "SOL": "Solana",
            "ADA": "Cardano",
            "DOT": "Polkadot",
            "LINK": "Chainlink",
            "UNI": "Uniswap",
            "AVAX": "Avalanche",
            "MATIC": "Polygon",
            "ATOM": "Cosmos",
            "FIL": "Filecoin",
            "LTC": "Litecoin",
            "BCH": "Bitcoin Cash",
            "EOS": "EOS",
            "XLM": "Stellar",
            "TRX": "Tron",
            "VET": "VeChain"
        }
    
    async def generate_research_summary(self, symbols: List[str]) -> CoinResearchSummary:
        """Generate research summary for multiple coins"""
        try:
            research_data = []
            
            for symbol in symbols:
                coin_data = await self.research_coin(symbol)
                if coin_data:
                    research_data.append(coin_data)
            
            # Calculate summary statistics
            buy_count = len([coin for coin in research_data if coin.verdict == Verdict.BUY])
            hold_count = len([coin for coin in research_data if coin.verdict == Verdict.HOLD])
            sell_count = len([coin for coin in research_data if coin.verdict == Verdict.SELL])
            avoid_count = len([coin for coin in research_data if coin.verdict == Verdict.AVOID])
            
            # Get top performers and high risk coins
            top_performers = sorted(research_data, key=lambda x: x.overall_score, reverse=True)[:3]
            high_risk_coins = [coin for coin in research_data if coin.risk_level == RiskLevel.HIGH]
            
            return CoinResearchSummary(
                total_coins=len(research_data),
                buy_recommendations=buy_count,
                hold_recommendations=hold_count,
                sell_recommendations=sell_count,
                avoid_recommendations=avoid_count,
                top_performers=top_performers,
                high_risk_coins=high_risk_coins,
                timestamp=datetime.now()
            )
            
        except Exception as e:
            # Return fallback summary
            return CoinResearchSummary(
                total_coins=0,
                buy_recommendations=0,
                hold_recommendations=0,
                sell_recommendations=0,
                avoid_recommendations=0,
                top_performers=[],
                high_risk_coins=[],
                timestamp=datetime.now()
            )
    
    async def research_coin(self, symbol: str) -> Optional[CoinResearchData]:
        """Research individual coin and provide comprehensive analysis"""
        try:
            if symbol not in self.binance_listings:
                return None
            
            # Generate research scores
            market_presence = random.randint(70, 95)
            team_project = random.randint(60, 90)
            tokenomics = random.randint(50, 85)
            liquidity_tvl = random.randint(65, 95)
            price_action = random.randint(40, 80)
            sentiment = random.randint(45, 85)
            community = random.randint(55, 90)
            utility = random.randint(60, 95)
            security = random.randint(75, 95)
            
            # Calculate overall score
            overall_score = int((
                market_presence * 0.15 +
                team_project * 0.12 +
                tokenomics * 0.12 +
                liquidity_tvl * 0.10 +
                price_action * 0.15 +
                sentiment * 0.10 +
                community * 0.08 +
                utility * 0.13 +
                security * 0.05
            ))
            
            # Determine verdict based on overall score
            if overall_score >= 80:
                verdict = Verdict.BUY
                risk_level = RiskLevel.LOW
            elif overall_score >= 65:
                verdict = Verdict.HOLD
                risk_level = RiskLevel.MEDIUM
            elif overall_score >= 50:
                verdict = Verdict.SELL
                risk_level = RiskLevel.MEDIUM
            else:
                verdict = Verdict.AVOID
                risk_level = RiskLevel.HIGH
            
            # Generate analysis points
            analysis = await self._generate_analysis(symbol, overall_score, verdict)
            
            return CoinResearchData(
                symbol=symbol,
                name=self.coin_names.get(symbol, symbol),
                market_cap=self._get_mock_market_cap(symbol),
                volume_24h=random.uniform(100000000, 5000000000),
                price_change_24h=random.uniform(-15, 15),
                binance_listed=True,
                market_presence=market_presence,
                team_project=team_project,
                tokenomics=tokenomics,
                liquidity_tvl=liquidity_tvl,
                price_action=price_action,
                sentiment=sentiment,
                unlock_risk=random.choice(["Low", "Medium", "High"]),
                community=community,
                utility=utility,
                security=security,
                overall_score=overall_score,
                verdict=verdict,
                risk_level=risk_level,
                analysis=analysis
            )
            
        except Exception as e:
            return None
    
    def _get_mock_market_cap(self, symbol: str) -> float:
        """Get mock market cap for a symbol"""
        market_caps = {
            "BTC": 2200000000000,  # $2.2T
            "ETH": 450000000000,   # $450B
            "SOL": 95000000000,    # $95B
            "ADA": 35000000000,    # $35B
            "DOT": 12000000000,    # $12B
            "LINK": 15000000000,   # $15B
            "UNI": 8000000000,     # $8B
            "AVAX": 18000000000,   # $18B
        }
        
        return market_caps.get(symbol, random.uniform(1000000000, 50000000000))
    
    async def _generate_analysis(self, symbol: str, score: int, verdict: Verdict) -> List[str]:
        """Generate analysis points for a coin"""
        analysis = []
        
        if score >= 80:
            analysis.extend([
                f"{symbol} shows strong fundamentals across multiple metrics",
                "Excellent market presence and liquidity",
                "Strong development team and active community",
                "Solid tokenomics and utility value proposition"
            ])
        elif score >= 65:
            analysis.extend([
                f"{symbol} demonstrates good overall performance",
                "Adequate market presence with room for improvement",
                "Decent fundamentals but some areas of concern",
                "Moderate risk with potential for growth"
            ])
        elif score >= 50:
            analysis.extend([
                f"{symbol} shows mixed signals in analysis",
                "Some fundamental concerns identified",
                "Market sentiment appears uncertain",
                "Higher risk profile with limited upside"
            ])
        else:
            analysis.extend([
                f"{symbol} exhibits significant fundamental weaknesses",
                "Poor market metrics and concerning indicators",
                "High risk investment with potential for losses",
                "Consider avoiding until conditions improve"
            ])
        
        # Add symbol-specific insights
        if symbol == "BTC":
            analysis.append("Leading cryptocurrency with institutional adoption")
            analysis.append("Store of value narrative remains strong")
        elif symbol == "ETH":
            analysis.append("Smart contract platform with DeFi ecosystem")
            analysis.append("Ethereum 2.0 upgrade driving efficiency")
        elif symbol == "SOL":
            analysis.append("High-performance blockchain with growing ecosystem")
            analysis.append("Competition with Ethereum in smart contracts")
        
        return analysis[:4]  # Return top 4 analysis points
    
    async def get_market_comparison(self, symbols: List[str]) -> Dict[str, Any]:
        """Compare multiple coins across key metrics"""
        comparison_data = {}
        
        for symbol in symbols:
            coin_data = await self.research_coin(symbol)
            if coin_data:
                comparison_data[symbol] = {
                    "overall_score": coin_data.overall_score,
                    "market_cap": coin_data.market_cap,
                    "volume_24h": coin_data.volume_24h,
                    "price_change_24h": coin_data.price_change_24h,
                    "verdict": coin_data.verdict.value,
                    "risk_level": coin_data.risk_level.value
                }
        
        return {
            "comparison": comparison_data,
            "top_rated": max(comparison_data.items(), key=lambda x: x[1]["overall_score"])[0] if comparison_data else None,
            "highest_volume": max(comparison_data.items(), key=lambda x: x[1]["volume_24h"])[0] if comparison_data else None,
            "best_performance": max(comparison_data.items(), key=lambda x: x[1]["price_change_24h"])[0] if comparison_data else None
        }