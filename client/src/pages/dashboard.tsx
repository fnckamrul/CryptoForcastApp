import { useQuery, useMutation } from "@tanstack/react-query";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";
import { 
  CalendarDays, 
  Bell, 
  CheckCircle, 
  BarChart3, 
  TrendingUp, 
  TrendingDown,
  LineChart,
  Zap,
  Flame,
  Download,
  Eye,
  Activity,
  Gauge,
  DollarSign,
  ArrowUpDown,
  Users,
  Waves,
  Search,
  Shield,
  Target
} from "lucide-react";
import { format, getYear, getMonth, getDaysInMonth } from "date-fns";

interface Prediction {
  id: string;
  date: string;
  direction: "UP" | "DOWN";
  reason: string;
  confidence: number;
  createdAt: Date;
}

interface AccuracyRecord {
  id: string;
  date: string;
  predictedDirection: "UP" | "DOWN";
  actualDirection: "UP" | "DOWN";
  isCorrect: boolean;
  createdAt: Date;
}

interface MonthlyReport {
  id: string;
  month: string;
  totalPredictions: number;
  correctPredictions: number;
  accuracy: number;
  upAccuracy: number;
  downAccuracy: number;
  currentStreak: number;
  bestStreak: number;
  createdAt: Date;
}

interface ActivityLog {
  id: string;
  type: string;
  description: string;
  createdAt: Date;
}

interface MarketData {
  fearGreedIndex: number;
  fundingRates: {
    btc: number;
    eth: number;
  };
  liquidationData: {
    total24h: number;
    longLiquidations: number;
    shortLiquidations: number;
    heatMapData: Array<{
      price: number;
      amount: number;
      type: 'long' | 'short';
    }>;
  };
  etfFlows: {
    btcInflow: number;
    ethInflow: number;
    solInflow: number;
    btcVolume: number;
    ethVolume: number;
    solVolume: number;
  };
  whaleActivity: {
    totalTransfers: number;
    largeTransactions: Array<{
      amount: number;
      asset: string;
      type: 'in' | 'out';
      exchange?: string;
      timestamp: string;
    }>;
  };
  socialSentiment: {
    bullishPercent: number;
    bearishPercent: number;
    neutralPercent: number;
    totalMentions: number;
    trendingTopics: string[];
  };
  economicEvents: Array<{
    title: string;
    impact: 'low' | 'medium' | 'high';
    currency: string;
    date: string;
  }>;
  sentiment: 'bullish' | 'bearish' | 'neutral';
  confidence: number;
}

interface DashboardSummary {
  todayPrediction: Prediction;
  monthlyPredictions: Prediction[];
  monthlyReport: MonthlyReport;
  recentAccuracy: AccuracyRecord[];
  recentActivity: ActivityLog[];
  marketData: MarketData;
}

interface VolumeData {
  trendingTokens: TokenData[];
  stableTokens: TokenData[];
  topGainers: TokenData[];
  topLosers: TokenData[];
  highVolumeTokens: TokenData[];
}

interface TokenData {
  symbol: string;
  oldestVolume: number;
  latestVolume: number;
  avgBuyPrice3d: number;
  latestBuyPrice: number;
  priceChangePct: number;
  buySellRatio: number;
  trendStatus: 'UP' | 'DOWN' | 'STABLE';
  strengthScore: number;
  consistent: boolean;
  volumeChange: number;
}

interface CoinResearchData {
  symbol: string;
  name: string;
  marketCap: number;
  volume24h: number;
  priceChange24h: number;
  binanceListed: boolean;
  overallScore: number;
  verdict: 'BUY' | 'HOLD' | 'SELL' | 'AVOID';
  riskLevel: 'LOW' | 'MEDIUM' | 'HIGH';
  analysis: string[];
}

interface ResearchSummary {
  totalCoins: number;
  buyRecommendations: number;
  sellRecommendations: number;
  averageScore: number;
  topPerformers: CoinResearchData[];
  riskiest: CoinResearchData[];
}

interface TechnicalIndicators {
  rsi14: number;
  stochRsiK: number;
  stochRsiD: number;
  ema10: number;
  ema20: number;
  ema50: number;
  ema200: number;
  vwap: number;
}

interface TradingSignal {
  symbol: string;
  timeframe: string;
  currentPrice: number;
  decision: 'LONG' | 'SHORT' | 'NO_TRADE';
  confidence: number;
  entry: number;
  targets: number[];
  stopLoss: number;
  riskReward: string;
  analysis: {
    technicalIndicators: TechnicalIndicators;
    marketStructure: string;
    candlePattern: string;
    divergence: string;
    bullishScore: number;
    bearishScore: number;
    fgiSentiment: string;
    volumeSignal: string;
    trendDirection: string;
  };
  reasoning: string[];
  lastUpdated: string;
}

interface TechnicalAnalysisSummary {
  totalAnalyzed: number;
  longSignals: number;
  shortSignals: number;
  noTradeSignals: number;
  averageConfidence: number;
  topSignals: TradingSignal[];
}

// Volume Tracking Section Component
function VolumeTrackingSection() {
  const { data: volumeData, isLoading } = useQuery<VolumeData>({
    queryKey: ['/api/volume-tracking'],
    refetchInterval: 30000 // Refresh every 30 seconds
  });

  if (isLoading) {
    return <div className="text-center py-4 text-slate-400">Loading volume data...</div>;
  }

  const formatVolume = (volume: number) => {
    if (volume >= 1_000_000_000) return `${(volume / 1_000_000_000).toFixed(1)}B`;
    if (volume >= 1_000_000) return `${(volume / 1_000_000).toFixed(1)}M`;
    if (volume >= 1_000) return `${(volume / 1_000).toFixed(1)}K`;
    return volume.toFixed(0);
  };

  return (
    <div className="space-y-4" data-testid="volume-tracking">
      <div className="text-xs text-slate-400 mb-3">Top Trending by Volume Change</div>
      {volumeData?.trendingTokens?.slice(0, 8).map((token, index) => (
        <div key={index} className="flex items-center justify-between p-3 bg-slate-700 rounded-lg">
          <div className="flex items-center space-x-3">
            <div className="flex flex-col">
              <div className="flex items-center space-x-2">
                <span className="text-sm font-medium text-white">{token.symbol.replace('USDT', '')}</span>
                {token.consistent && <span className="text-xs">🔥</span>}
              </div>
              <div className="text-xs text-slate-400">
                Vol: {formatVolume(token.oldestVolume)} → {formatVolume(token.latestVolume)}
              </div>
            </div>
          </div>
          <div className="text-right">
            <div className={`text-sm font-medium ${
              (token.volumeChange || 0) > 0 ? 'signal-up' : 'signal-down'
            }`}>
              {(token.volumeChange || 0) > 0 ? '+' : ''}{(token.volumeChange || 0).toFixed(1)}%
            </div>
            <div className={`text-xs ${
              (token.priceChangePct || 0) > 0 ? 'text-green-400' : 'text-red-400'
            }`}>
              Price: {(token.priceChangePct || 0) > 0 ? '+' : ''}{(token.priceChangePct || 0).toFixed(1)}%
            </div>
          </div>
        </div>
      )) || (
        <div className="text-center py-4 text-slate-400 text-sm">
          No volume data available
        </div>
      )}
      <div className="pt-3 border-t border-slate-700">
        <div className="text-xs text-slate-400 mb-2">Quick Stats</div>
        <div className="grid grid-cols-2 gap-4">
          <div className="text-center">
            <div className="text-lg font-bold crypto-teal">{volumeData?.topGainers?.length || 0}</div>
            <div className="text-xs text-slate-400">Gainers</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-bold crypto-blue">{volumeData?.stableTokens?.length || 0}</div>
            <div className="text-xs text-slate-400">Stable</div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Original Coin Research Section Component  
function CoinResearchSection() {
  const [searchSymbols, setSearchSymbols] = useState('');
  const [isCustomDialogOpen, setIsCustomDialogOpen] = useState(false);
  const { toast } = useToast();

  const { data: researchData, refetch } = useQuery<ResearchSummary>({
    queryKey: ['/api/coin-research'],
    refetchInterval: 300000 // Refresh every 5 minutes
  });

  const customResearchMutation = useMutation({
    mutationFn: (symbols: string) => apiRequest("GET", `/api/coin-research?symbols=${symbols}`),
    onSuccess: (data) => {
      queryClient.setQueryData(['/api/coin-research'], data);
      setIsCustomDialogOpen(false);
      setSearchSymbols('');
      toast({
        title: "Custom research completed",
        description: `Analysis completed for ${searchSymbols.split(',').length} coins`,
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to research custom coins",
        variant: "destructive",
      });
    },
  });

  const handleRefresh = () => {
    refetch();
    toast({
      title: "Research refreshed",
      description: "Coin research data has been updated",
    });
  };

  const handleCustomSearch = () => {
    if (!searchSymbols.trim()) {
      toast({
        title: "Enter coin symbols",
        description: "Please enter one or more coin symbols separated by commas",
        variant: "destructive",
      });
      return;
    }
    const symbols = searchSymbols.toUpperCase().replace(/\s+/g, '');
    customResearchMutation.mutate(symbols);
  };

  return (
    <div className="space-y-6" data-testid="coin-research-controls">
      <div className="bg-slate-700 rounded-lg p-4">
        <h3 className="text-sm font-medium text-slate-300 mb-4">Research Summary</h3>
        <div className="grid grid-cols-1 gap-3">
          <div className="text-center p-3 bg-slate-600 rounded-lg">
            <div className="text-lg font-bold text-white">{researchData?.totalCoins || 0}</div>
            <div className="text-xs text-slate-400">Coins Analyzed</div>
          </div>
          <div className="text-center p-3 bg-slate-600 rounded-lg">
            <div className="text-lg font-bold signal-up">{researchData?.buyRecommendations || 0}</div>
            <div className="text-xs text-slate-400">Buy Signals</div>
          </div>
          <div className="text-center p-3 bg-slate-600 rounded-lg">
            <div className="text-lg font-bold crypto-teal">{researchData?.averageScore?.toFixed(0) || 0}</div>
            <div className="text-xs text-slate-400">Avg Score</div>
          </div>
        </div>
      </div>

      <div className="bg-slate-700 rounded-lg p-4">
        <h3 className="text-sm font-medium text-slate-300 mb-4">Quick Actions</h3>
        <div className="space-y-3">
          <Button 
            variant="outline" 
            size="sm" 
            className="w-full text-sm"
            onClick={handleRefresh}
            data-testid="button-refresh-research"
          >
            <Search className="h-4 w-4 mr-2" />
            Refresh Research Data
          </Button>
          
          <Dialog open={isCustomDialogOpen} onOpenChange={setIsCustomDialogOpen}>
            <DialogTrigger asChild>
              <Button 
                variant="outline" 
                size="sm" 
                className="w-full text-sm"
                data-testid="button-research-custom"
              >
                <Target className="h-4 w-4 mr-2" />
                Custom Research
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px] bg-slate-800 border-slate-700">
              <DialogHeader>
                <DialogTitle className="text-white">Custom Coin Research</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-300">
                    Enter coin symbols (comma separated)
                  </label>
                  <Input
                    placeholder="BTC,ETH,SOL,ADA..."
                    value={searchSymbols}
                    onChange={(e) => setSearchSymbols(e.target.value)}
                    className="bg-slate-700 border-slate-600 text-white"
                    data-testid="input-custom-symbols"
                  />
                  <p className="text-xs text-slate-400">
                    Example: BTC,ETH,SOL,ADA,MATIC,LINK
                  </p>
                </div>
                <div className="flex space-x-2">
                  <Button
                    onClick={handleCustomSearch}
                    disabled={customResearchMutation.isPending}
                    className="flex-1 bg-crypto-blue hover:bg-blue-600"
                    data-testid="button-execute-custom-research"
                  >
                    {customResearchMutation.isPending ? 'Researching...' : 'Research Coins'}
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => setIsCustomDialogOpen(false)}
                    className="flex-1"
                  >
                    Cancel
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </div>
  );
}

// Coin Research Results Component
function CoinResearchResults() {
  const { data: researchData, isLoading } = useQuery<ResearchSummary>({
    queryKey: ['/api/coin-research'],
    refetchInterval: 300000 // Refresh every 5 minutes
  });

  if (isLoading) {
    return <div className="text-center py-4 text-slate-400">Loading research data...</div>;
  }

  const getVerdictColor = (verdict: string) => {
    switch (verdict) {
      case 'BUY': return 'text-green-400';
      case 'HOLD': return 'text-blue-400';
      case 'SELL': return 'text-orange-400';
      case 'AVOID': return 'text-red-400';
      default: return 'text-slate-400';
    }
  };

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'LOW': return 'text-green-400';
      case 'MEDIUM': return 'text-yellow-400';
      case 'HIGH': return 'text-red-400';
      default: return 'text-slate-400';
    }
  };

  return (
    <div className="space-y-4" data-testid="coin-research-results">
      <div className="bg-slate-700 rounded-lg p-4">
        <h3 className="text-sm font-medium text-slate-300 mb-4">Top Performers</h3>
        <div className="space-y-3">
          {researchData?.topPerformers?.slice(0, 5).map((coin, index) => (
            <div key={index} className="flex items-center justify-between p-3 bg-slate-600 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-xs font-bold text-white">
                  {coin.symbol.slice(0, 2)}
                </div>
                <div>
                  <div className="text-sm font-medium text-white">{coin.symbol}</div>
                  <div className="text-xs text-slate-400">
                    Risk: <span className={getRiskColor(coin.riskLevel)}>{coin.riskLevel}</span>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <div className={`text-sm font-medium ${getVerdictColor(coin.verdict)}`}>
                  {coin.verdict}
                </div>
                <div className="text-xs text-slate-400">
                  Score: {coin.overallScore.toFixed(0)}/100
                </div>
              </div>
            </div>
          )) || (
            <div className="text-center py-4 text-slate-400 text-sm">
              No research data available
            </div>
          )}
        </div>
      </div>

      <div className="bg-slate-700 rounded-lg p-4">
        <h3 className="text-sm font-medium text-slate-300 mb-4">Research Message Cards</h3>
        <div className="space-y-3">
          {researchData?.topPerformers?.slice(0, 3).map((coin, index) => (
            <div key={index} className="p-3 bg-slate-600 rounded-lg border-l-4 border-crypto-blue">
              <div className="flex items-center justify-between mb-2">
                <div className="text-sm font-medium text-white">{coin.symbol}</div>
                <div className={`text-xs px-2 py-1 rounded ${getVerdictColor(coin.verdict)} bg-slate-500`}>
                  {coin.verdict}
                </div>
              </div>
              <div className="text-xs text-slate-400 leading-relaxed">
                {coin.analysis?.[0] || `${coin.symbol} shows ${coin.verdict.toLowerCase()} potential with ${coin.overallScore.toFixed(0)}/100 score.`}
              </div>
            </div>
          )) || (
            <div className="text-center py-4 text-slate-400 text-sm">
              No message cards available
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// Technical Analysis Controls Component
function TechnicalAnalysisControls() {
  const [searchSymbol, setSearchSymbol] = useState('');
  const [isSearchDialogOpen, setIsSearchDialogOpen] = useState(false);
  const { toast } = useToast();

  const { data: analysisData, refetch } = useQuery<{ summary: TechnicalAnalysisSummary; analyses: TradingSignal[] }>({
    queryKey: ['/api/technical-analysis'],
    refetchInterval: 300000 // Refresh every 5 minutes
  });

  const customAnalysisMutation = useMutation<TradingSignal, Error, string>({
    mutationFn: async (symbol: string) => {
      const response = await apiRequest("GET", `/api/technical-analysis/${symbol}`);
      return response as unknown as TradingSignal;
    },
    onSuccess: (signal: TradingSignal) => {
      setIsSearchDialogOpen(false);
      setSearchSymbol('');
      toast({
        title: "Technical analysis completed",
        description: `${signal.decision} signal detected for ${signal.symbol}`,
      });
    },
    onError: () => {
      toast({
        title: "Analysis failed",
        description: "Unable to analyze this coin. Please try another symbol.",
        variant: "destructive",
      });
    },
  });

  const handleSearch = () => {
    if (!searchSymbol.trim()) {
      toast({
        title: "Enter coin symbol",
        description: "Please enter a coin symbol to analyze",
        variant: "destructive",
      });
      return;
    }
    customAnalysisMutation.mutate(searchSymbol.toUpperCase().replace('USDT', ''));
  };

  const handleRefresh = () => {
    refetch();
    toast({
      title: "Analysis refreshed",
      description: "Technical analysis data has been updated",
    });
  };

  return (
    <div className="space-y-6" data-testid="technical-analysis-controls">
      <div className="bg-slate-700 rounded-lg p-4">
        <h3 className="text-sm font-medium text-slate-300 mb-4">Analysis Summary</h3>
        <div className="grid grid-cols-1 gap-3">
          <div className="text-center p-3 bg-slate-600 rounded-lg">
            <div className="text-lg font-bold text-white">{analysisData?.summary?.totalAnalyzed || 0}</div>
            <div className="text-xs text-slate-400">Analyzed</div>
          </div>
          <div className="text-center p-3 bg-slate-600 rounded-lg">
            <div className="text-lg font-bold signal-up">{analysisData?.summary?.longSignals || 0}</div>
            <div className="text-xs text-slate-400">Long Signals</div>
          </div>
          <div className="text-center p-3 bg-slate-600 rounded-lg">
            <div className="text-lg font-bold signal-down">{analysisData?.summary?.shortSignals || 0}</div>
            <div className="text-xs text-slate-400">Short Signals</div>
          </div>
        </div>
      </div>

      <div className="bg-slate-700 rounded-lg p-4">
        <h3 className="text-sm font-medium text-slate-300 mb-4">Analysis Tools</h3>
        <div className="space-y-3">
          <Button 
            variant="outline" 
            size="sm" 
            className="w-full text-sm"
            onClick={handleRefresh}
            data-testid="button-refresh-analysis"
          >
            <Search className="h-4 w-4 mr-2" />
            Refresh Analysis
          </Button>
          
          <Dialog open={isSearchDialogOpen} onOpenChange={setIsSearchDialogOpen}>
            <DialogTrigger asChild>
              <Button 
                variant="outline" 
                size="sm" 
                className="w-full text-sm"
                data-testid="button-analyze-custom"
              >
                <Target className="h-4 w-4 mr-2" />
                Analyze Coin
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px] bg-slate-800 border-slate-700">
              <DialogHeader>
                <DialogTitle className="text-white">Technical Analysis</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-300">
                    Enter coin symbol for 4H analysis
                  </label>
                  <Input
                    placeholder="BTC, ETH, SOL..."
                    value={searchSymbol}
                    onChange={(e) => setSearchSymbol(e.target.value)}
                    className="bg-slate-700 border-slate-600 text-white"
                    data-testid="input-analysis-symbol"
                  />
                  <p className="text-xs text-slate-400">
                    Enter any coin symbol for long/short technical analysis
                  </p>
                </div>
                <div className="flex space-x-2">
                  <Button
                    onClick={handleSearch}
                    disabled={customAnalysisMutation.isPending}
                    className="flex-1 bg-crypto-blue hover:bg-blue-600"
                    data-testid="button-execute-analysis"
                  >
                    {customAnalysisMutation.isPending ? 'Analyzing...' : 'Analyze'}
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => setIsSearchDialogOpen(false)}
                    className="flex-1"
                  >
                    Cancel
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </div>
  );
}

// Technical Analysis Results Component
function TechnicalAnalysisResults() {
  const [selectedSignal, setSelectedSignal] = useState<TradingSignal | null>(null);
  const [isSignalDialogOpen, setIsSignalDialogOpen] = useState(false);

  const { data: analysisData, isLoading } = useQuery<{ summary: TechnicalAnalysisSummary; analyses: TradingSignal[] }>({
    queryKey: ['/api/technical-analysis'],
    refetchInterval: 300000 // Refresh every 5 minutes
  });

  if (isLoading) {
    return <div className="text-center py-4 text-slate-400">Loading technical analysis...</div>;
  }

  const getDecisionColor = (decision: string) => {
    switch (decision) {
      case 'LONG': return 'text-green-400';
      case 'SHORT': return 'text-red-400';
      case 'NO_TRADE': return 'text-slate-400';
      default: return 'text-slate-400';
    }
  };

  const getDecisionIcon = (decision: string) => {
    switch (decision) {
      case 'LONG': return '🚀';
      case 'SHORT': return '🔻';
      case 'NO_TRADE': return '⛔';
      default: return '📊';
    }
  };

  return (
    <div className="space-y-4" data-testid="technical-analysis-results">
      <div className="bg-slate-700 rounded-lg p-4">
        <h3 className="text-sm font-medium text-slate-300 mb-4">Long/Short Signals</h3>
        <div className="space-y-3">
          {(analysisData?.summary?.topSignals || [])?.slice(0, 4).map((signal, index) => (
            <div key={index} className="flex items-center justify-between p-3 bg-slate-600 rounded-lg cursor-pointer hover:bg-slate-500 transition-colors"
                 onClick={() => { setSelectedSignal(signal); setIsSignalDialogOpen(true); }}>
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-xs font-bold text-white">
                  {signal.symbol.slice(0, 2)}
                </div>
                <div>
                  <div className="text-sm font-medium text-white">{signal.symbol}</div>
                  <div className="text-xs text-slate-400">
                    ${(signal.currentPrice || 0).toFixed(4)} • RR: {signal.riskReward || 'N/A'}
                  </div>
                </div>
              </div>
              <div className="text-right">
                <div className={`text-sm font-medium flex items-center gap-1 ${getDecisionColor(signal.decision)}`}>
                  <span>{getDecisionIcon(signal.decision)}</span>
                  {signal.decision}
                </div>
                <div className="text-xs text-slate-400">
                  {((signal.confidence || 0) * 100).toFixed(0)}% confidence
                </div>
              </div>
            </div>
          )) || (
            <div className="text-center py-4 text-slate-400 text-sm">
              No trading signals available
            </div>
          )}
        </div>
      </div>

      <div className="bg-slate-700 rounded-lg p-4">
        <h3 className="text-sm font-medium text-slate-300 mb-4">Signal Message Cards</h3>
        <div className="space-y-3">
          {(analysisData?.summary?.topSignals || [])?.filter(s => s.decision !== 'NO_TRADE').slice(0, 3).map((signal, index) => (
            <div key={index} className={`p-3 bg-slate-600 rounded-lg border-l-4 ${
              signal.decision === 'LONG' ? 'border-green-400' : 'border-red-400'
            }`}>
              <div className="flex items-center justify-between mb-2">
                <div className="text-sm font-medium text-white">
                  {signal.symbol} {getDecisionIcon(signal.decision)}
                </div>
                <div className={`text-xs px-2 py-1 rounded ${getDecisionColor(signal.decision)} bg-slate-500`}>
                  {signal.decision}
                </div>
              </div>
              <div className="text-xs text-slate-400 leading-relaxed">
                {signal.reasoning?.[0] || `${signal.decision} signal with ${((signal.confidence || 0) * 100).toFixed(0)}% confidence. Entry: $${signal.entry?.toFixed(4)}`}
              </div>
            </div>
          )) || (
            <div className="text-center py-4 text-slate-400 text-sm">
              No signal cards available
            </div>
          )}
        </div>
      </div>

      {/* Signal Detail Dialog */}
      <Dialog open={isSignalDialogOpen} onOpenChange={setIsSignalDialogOpen}>
        <DialogContent className="sm:max-w-[600px] bg-slate-800 border-slate-700">
          <DialogHeader>
            <DialogTitle className="text-white">
              {selectedSignal?.symbol} Technical Analysis
            </DialogTitle>
          </DialogHeader>
          {selectedSignal && (
            <div className="space-y-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <div className="text-sm text-slate-400">Decision</div>
                  <div className={`text-lg font-bold ${getDecisionColor(selectedSignal.decision)}`}>
                    {selectedSignal.decision} {getDecisionIcon(selectedSignal.decision)}
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="text-sm text-slate-400">Confidence</div>
                  <div className="text-lg font-bold text-white">
                    {((selectedSignal.confidence || 0) * 100).toFixed(0)}%
                  </div>
                </div>
              </div>
              
              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-2">
                  <div className="text-sm text-slate-400">Entry</div>
                  <div className="text-sm font-medium text-white">
                    ${selectedSignal.entry?.toFixed(4) || 'N/A'}
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="text-sm text-slate-400">Stop Loss</div>
                  <div className="text-sm font-medium text-red-400">
                    ${selectedSignal.stopLoss?.toFixed(4) || 'N/A'}
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="text-sm text-slate-400">Risk/Reward</div>
                  <div className="text-sm font-medium text-crypto-teal">
                    {selectedSignal.riskReward || 'N/A'}
                  </div>
                </div>
              </div>
              
              <div className="space-y-2">
                <div className="text-sm text-slate-400">Analysis Points</div>
                <div className="space-y-1">
                  {selectedSignal.reasoning?.map((reason, index) => (
                    <div key={index} className="text-xs text-slate-300 bg-slate-700 p-2 rounded">
                      • {reason}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

// Original Technical Analysis Section Component (keeping for compatibility)
function TechnicalAnalysisSection() {
  const [searchSymbol, setSearchSymbol] = useState('');
  const [selectedSignal, setSelectedSignal] = useState<TradingSignal | null>(null);
  const [isSearchDialogOpen, setIsSearchDialogOpen] = useState(false);
  const [isSignalDialogOpen, setIsSignalDialogOpen] = useState(false);
  const { toast } = useToast();

  const { data: analysisData, isLoading, refetch } = useQuery<{ summary: TechnicalAnalysisSummary; analyses: TradingSignal[] }>({
    queryKey: ['/api/technical-analysis'],
    refetchInterval: 300000 // Refresh every 5 minutes
  });

  const customAnalysisMutation = useMutation<TradingSignal, Error, string>({
    mutationFn: async (symbol: string) => {
      const response = await apiRequest("GET", `/api/technical-analysis/${symbol}`);
      return response as unknown as TradingSignal;
    },
    onSuccess: (signal: TradingSignal) => {
      setSelectedSignal(signal);
      setIsSignalDialogOpen(true);
      setIsSearchDialogOpen(false);
      setSearchSymbol('');
      toast({
        title: "Technical analysis completed",
        description: `${signal.decision} signal detected for ${signal.symbol}`,
      });
    },
    onError: () => {
      toast({
        title: "Analysis failed",
        description: "Unable to analyze this coin. Please try another symbol.",
        variant: "destructive",
      });
    },
  });

  const handleSearch = () => {
    if (!searchSymbol.trim()) {
      toast({
        title: "Enter coin symbol",
        description: "Please enter a coin symbol to analyze",
        variant: "destructive",
      });
      return;
    }
    customAnalysisMutation.mutate(searchSymbol.toUpperCase().replace('USDT', ''));
  };

  const handleRefresh = () => {
    refetch();
    toast({
      title: "Analysis refreshed",
      description: "Technical analysis data has been updated",
    });
  };

  if (isLoading) {
    return <div className="text-center py-4 text-slate-400">Loading technical analysis...</div>;
  }

  const getDecisionColor = (decision: string) => {
    switch (decision) {
      case 'LONG': return 'text-green-400';
      case 'SHORT': return 'text-red-400';
      case 'NO_TRADE': return 'text-slate-400';
      default: return 'text-slate-400';
    }
  };

  const getDecisionIcon = (decision: string) => {
    switch (decision) {
      case 'LONG': return '🚀';
      case 'SHORT': return '🔻';
      case 'NO_TRADE': return '⛔';
      default: return '📊';
    }
  };

  return (
    <div className="space-y-4" data-testid="technical-analysis">
      {/* Analysis Summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
        <div className="text-center p-3 bg-slate-700 rounded-lg">
          <div className="text-lg font-bold text-white">{analysisData?.summary?.totalAnalyzed || 0}</div>
          <div className="text-xs text-slate-400">Analyzed</div>
        </div>
        <div className="text-center p-3 bg-slate-700 rounded-lg">
          <div className="text-lg font-bold signal-up">{analysisData?.summary?.longSignals || 0}</div>
          <div className="text-xs text-slate-400">Long Signals</div>
        </div>
        <div className="text-center p-3 bg-slate-700 rounded-lg">
          <div className="text-lg font-bold signal-down">{analysisData?.summary?.shortSignals || 0}</div>
          <div className="text-xs text-slate-400">Short Signals</div>
        </div>
        <div className="text-center p-3 bg-slate-700 rounded-lg">
          <div className="text-lg font-bold crypto-teal">
            {((analysisData?.summary?.averageConfidence || 0) * 100).toFixed(0)}%
          </div>
          <div className="text-xs text-slate-400">Avg Confidence</div>
        </div>
      </div>

      {/* Top Trading Signals */}
      <div className="space-y-3">
        <div className="text-xs text-slate-400 mb-2">Top 4H Trading Signals</div>
        {(analysisData?.summary?.topSignals || [])?.slice(0, 4).map((signal, index) => (
          <div key={index} className="flex items-center justify-between p-3 bg-slate-700 rounded-lg cursor-pointer hover:bg-slate-600 transition-colors"
               onClick={() => { setSelectedSignal(signal); setIsSignalDialogOpen(true); }}>
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-xs font-bold text-white">
                {signal.symbol.slice(0, 2)}
              </div>
              <div>
                <div className="text-sm font-medium text-white">{signal.symbol}</div>
                <div className="text-xs text-slate-400">
                  ${(signal.currentPrice || 0).toFixed(4)} • RR: {signal.riskReward || 'N/A'}
                </div>
              </div>
            </div>
            <div className="text-right">
              <div className={`text-sm font-medium flex items-center gap-1 ${getDecisionColor(signal.decision)}`}>
                <span>{getDecisionIcon(signal.decision)}</span>
                {signal.decision}
              </div>
              <div className="text-xs text-slate-400">
                {((signal.confidence || 0) * 100).toFixed(0)}% confidence
              </div>
            </div>
          </div>
        )) || (
          <div className="text-center py-4 text-slate-400 text-sm">
            No trading signals available
          </div>
        )}
      </div>

      {/* Quick Actions */}
      <div className="pt-3 border-t border-slate-700">
        <div className="flex space-x-2">
          <Button 
            variant="outline" 
            size="sm" 
            className="flex-1 text-xs"
            onClick={handleRefresh}
            data-testid="button-refresh-analysis"
          >
            <Search className="h-3 w-3 mr-1" />
            Refresh
          </Button>
          <Dialog open={isSearchDialogOpen} onOpenChange={setIsSearchDialogOpen}>
            <DialogTrigger asChild>
              <Button 
                variant="outline" 
                size="sm" 
                className="flex-1 text-xs"
                data-testid="button-analyze-custom"
              >
                <Target className="h-3 w-3 mr-1" />
                Analyze Coin
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px] bg-slate-800 border-slate-700">
              <DialogHeader>
                <DialogTitle className="text-white">Technical Analysis</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-300">
                    Enter coin symbol for 4H analysis
                  </label>
                  <Input
                    placeholder="BTC, ETH, SOL..."
                    value={searchSymbol}
                    onChange={(e) => setSearchSymbol(e.target.value)}
                    className="bg-slate-700 border-slate-600 text-white"
                    data-testid="input-analysis-symbol"
                  />
                  <p className="text-xs text-slate-400">
                    Enter any coin symbol for long/short technical analysis
                  </p>
                </div>
                <div className="flex space-x-2">
                  <Button
                    onClick={handleSearch}
                    disabled={customAnalysisMutation.isPending}
                    className="flex-1 bg-crypto-blue hover:bg-blue-600"
                    data-testid="button-execute-analysis"
                  >
                    {customAnalysisMutation.isPending ? 'Analyzing...' : 'Analyze'}
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => setIsSearchDialogOpen(false)}
                    className="flex-1"
                  >
                    Cancel
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Signal Details Dialog */}
      <Dialog open={isSignalDialogOpen} onOpenChange={setIsSignalDialogOpen}>
        <DialogContent className="sm:max-w-[600px] bg-slate-800 border-slate-700 max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-white flex items-center gap-2">
              {selectedSignal && getDecisionIcon(selectedSignal.decision)} {selectedSignal?.symbol} 4H Analysis
            </DialogTitle>
          </DialogHeader>
          {selectedSignal && (
            <div className="space-y-4 py-4">
              {/* Signal Overview */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <div className="text-sm text-slate-400">Decision</div>
                  <div className={`text-lg font-bold ${getDecisionColor(selectedSignal.decision)}`}>
                    {selectedSignal.decision}
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="text-sm text-slate-400">Confidence</div>
                  <div className="text-lg font-bold text-white">
                    {(selectedSignal.confidence * 100).toFixed(0)}%
                  </div>
                </div>
              </div>

              {/* Price Levels */}
              {selectedSignal.decision !== 'NO_TRADE' && (
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <div className="text-sm text-slate-400">Entry Price</div>
                    <div className="text-sm font-medium text-white">${(selectedSignal.entry || 0).toFixed(4)}</div>
                  </div>
                  <div className="space-y-2">
                    <div className="text-sm text-slate-400">Stop Loss</div>
                    <div className="text-sm font-medium text-red-400">${(selectedSignal.stopLoss || 0).toFixed(4)}</div>
                  </div>
                </div>
              )}

              {/* Targets */}
              {selectedSignal.decision !== 'NO_TRADE' && selectedSignal.targets.length > 0 && (
                <div className="space-y-2">
                  <div className="text-sm text-slate-400">Target Levels</div>
                  <div className="grid grid-cols-3 gap-2">
                    {selectedSignal.targets.map((target, index) => (
                      <div key={index} className="text-xs bg-slate-700 p-2 rounded text-center">
                        <div className="text-slate-400">T{index + 1}</div>
                        <div className="text-green-400 font-medium">${(target || 0).toFixed(4)}</div>
                      </div>
                    ))}
                  </div>
                  <div className="text-xs text-slate-400">Risk/Reward: {selectedSignal.riskReward}</div>
                </div>
              )}

              {/* Technical Indicators */}
              <div className="space-y-2">
                <div className="text-sm text-slate-400">Technical Indicators</div>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="bg-slate-700 p-2 rounded">
                    <div className="text-slate-400">RSI (14)</div>
                    <div className="text-white font-medium">{(selectedSignal.analysis.technicalIndicators.rsi14 || 0).toFixed(1)}</div>
                  </div>
                  <div className="bg-slate-700 p-2 rounded">
                    <div className="text-slate-400">Stoch RSI K</div>
                    <div className="text-white font-medium">{(selectedSignal.analysis.technicalIndicators.stochRsiK || 0).toFixed(1)}</div>
                  </div>
                </div>
              </div>

              {/* Analysis Summary */}
              <div className="space-y-2">
                <div className="text-sm text-slate-400">Analysis Summary</div>
                <div className="text-xs space-y-1">
                  <div>Market Structure: <span className="text-white">{selectedSignal.analysis.marketStructure}</span></div>
                  <div>Trend Direction: <span className="text-white">{selectedSignal.analysis.trendDirection}</span></div>
                  <div>Volume Signal: <span className="text-white">{selectedSignal.analysis.volumeSignal}</span></div>
                  <div>FGI Sentiment: <span className="text-white">{selectedSignal.analysis.fgiSentiment}</span></div>
                </div>
              </div>

              {/* Reasoning */}
              <div className="space-y-2">
                <div className="text-sm text-slate-400">Analysis Reasoning</div>
                <div className="space-y-1">
                  {selectedSignal.reasoning.map((reason, index) => (
                    <div key={index} className="text-xs text-slate-300 bg-slate-700 p-2 rounded">
                      {reason}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

// Coin Research Controls Component
function CoinResearchControls() {
  const [searchSymbols, setSearchSymbols] = useState('');
  const [isCustomDialogOpen, setIsCustomDialogOpen] = useState(false);
  const { toast } = useToast();

  const { data: researchData, refetch } = useQuery<ResearchSummary>({
    queryKey: ['/api/coin-research'],
    refetchInterval: 300000
  });

  const customResearchMutation = useMutation({
    mutationFn: (symbols: string) => apiRequest("GET", `/api/coin-research?symbols=${symbols}`),
    onSuccess: (data) => {
      queryClient.setQueryData(['/api/coin-research'], data);
      setIsCustomDialogOpen(false);
      setSearchSymbols('');
      toast({
        title: "Custom research completed",
        description: `Analysis completed for ${searchSymbols.split(',').length} coins`,
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to research custom coins",
        variant: "destructive",
      });
    },
  });

  const handleRefresh = () => {
    refetch();
    toast({
      title: "Research refreshed",
      description: "Coin research data has been updated",
    });
  };

  const handleCustomSearch = () => {
    if (!searchSymbols.trim()) {
      toast({
        title: "Enter coin symbols",
        description: "Please enter one or more coin symbols separated by commas",
        variant: "destructive",
      });
      return;
    }
    const symbols = searchSymbols.toUpperCase().replace(/\s+/g, '');
    customResearchMutation.mutate(symbols);
  };

  return (
    <div className="space-y-6" data-testid="coin-research-controls">
      <div className="bg-slate-700 rounded-lg p-4">
        <h3 className="text-sm font-medium text-slate-300 mb-4">Research Summary</h3>
        <div className="grid grid-cols-1 gap-3">
          <div className="text-center p-3 bg-slate-600 rounded-lg">
            <div className="text-lg font-bold text-white">{researchData?.totalCoins || 0}</div>
            <div className="text-xs text-slate-400">Coins Analyzed</div>
          </div>
          <div className="text-center p-3 bg-slate-600 rounded-lg">
            <div className="text-lg font-bold signal-up">{researchData?.buyRecommendations || 0}</div>
            <div className="text-xs text-slate-400">Buy Signals</div>
          </div>
          <div className="text-center p-3 bg-slate-600 rounded-lg">
            <div className="text-lg font-bold crypto-teal">{researchData?.averageScore?.toFixed(0) || 0}</div>
            <div className="text-xs text-slate-400">Avg Score</div>
          </div>
        </div>
      </div>

      <div className="bg-slate-700 rounded-lg p-4">
        <h3 className="text-sm font-medium text-slate-300 mb-4">Quick Actions</h3>
        <div className="space-y-3">
          <Button 
            variant="outline" 
            size="sm" 
            className="w-full text-sm"
            onClick={handleRefresh}
            data-testid="button-refresh-research"
          >
            <Search className="h-4 w-4 mr-2" />
            Refresh Research Data
          </Button>
          
          <Dialog open={isCustomDialogOpen} onOpenChange={setIsCustomDialogOpen}>
            <DialogTrigger asChild>
              <Button 
                variant="outline" 
                size="sm" 
                className="w-full text-sm"
                data-testid="button-research-custom"
              >
                <Target className="h-4 w-4 mr-2" />
                Custom Research
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px] bg-slate-800 border-slate-700">
              <DialogHeader>
                <DialogTitle className="text-white">Custom Coin Research</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-300">
                    Enter coin symbols (comma separated)
                  </label>
                  <Input
                    placeholder="BTC,ETH,SOL,ADA..."
                    value={searchSymbols}
                    onChange={(e) => setSearchSymbols(e.target.value)}
                    className="bg-slate-700 border-slate-600 text-white"
                    data-testid="input-custom-symbols"
                  />
                  <p className="text-xs text-slate-400">
                    Example: BTC,ETH,SOL,ADA,MATIC,LINK
                  </p>
                </div>
                <div className="flex space-x-2">
                  <Button
                    onClick={handleCustomSearch}
                    disabled={customResearchMutation.isPending}
                    className="flex-1 bg-crypto-blue hover:bg-blue-600"
                    data-testid="button-execute-custom-research"
                  >
                    {customResearchMutation.isPending ? 'Researching...' : 'Research Coins'}
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => setIsCustomDialogOpen(false)}
                    className="flex-1"
                  >
                    Cancel
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </div>
  );
}

// Original Coin Research Section Component (keeping for compatibility)
function CoinResearchSection() {
  const { data: researchData, isLoading } = useQuery<ResearchSummary>({
    queryKey: ['/api/coin-research'],
    refetchInterval: 300000
  });

  if (isLoading) {
    return <div className="text-center py-4 text-slate-400">Loading research data...</div>;
  }

  const getVerdictColor = (verdict: string) => {
    switch (verdict) {
      case 'BUY': return 'text-green-400';
      case 'HOLD': return 'text-blue-400';
      case 'SELL': return 'text-orange-400';
      case 'AVOID': return 'text-red-400';
      default: return 'text-slate-400';
    }
  };

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'LOW': return 'text-green-400';
      case 'MEDIUM': return 'text-yellow-400';
      case 'HIGH': return 'text-red-400';
      default: return 'text-slate-400';
    }
  };

  return (
    <div className="space-y-4" data-testid="coin-research-results">
      <div className="bg-slate-700 rounded-lg p-4">
        <h3 className="text-sm font-medium text-slate-300 mb-4">Top Performers</h3>
        <div className="space-y-3">
          {researchData?.topPerformers?.slice(0, 5).map((coin, index) => (
            <div key={index} className="flex items-center justify-between p-3 bg-slate-600 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-xs font-bold text-white">
                  {coin.symbol.slice(0, 2)}
                </div>
                <div>
                  <div className="text-sm font-medium text-white">{coin.symbol}</div>
                  <div className="text-xs text-slate-400">
                    Risk: <span className={getRiskColor(coin.riskLevel)}>{coin.riskLevel}</span>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <div className={`text-sm font-medium ${getVerdictColor(coin.verdict)}`}>
                  {coin.verdict}
                </div>
                <div className="text-xs text-slate-400">
                  Score: {coin.overallScore.toFixed(0)}/100
                </div>
              </div>
            </div>
          )) || (
            <div className="text-center py-4 text-slate-400 text-sm">
              No research data available
            </div>
          )}
        </div>
      </div>

      <div className="bg-slate-700 rounded-lg p-4">
        <h3 className="text-sm font-medium text-slate-300 mb-4">Research Message Cards</h3>
        <div className="space-y-3">
          {researchData?.topPerformers?.slice(0, 3).map((coin, index) => (
            <div key={index} className="p-3 bg-slate-600 rounded-lg border-l-4 border-crypto-blue">
              <div className="flex items-center justify-between mb-2">
                <div className="text-sm font-medium text-white">{coin.symbol}</div>
                <div className={`text-xs px-2 py-1 rounded ${getVerdictColor(coin.verdict)} bg-slate-500`}>
                  {coin.verdict}
                </div>
              </div>
              <div className="text-xs text-slate-400 leading-relaxed">
                {coin.analysis?.[0] || `${coin.symbol} shows ${coin.verdict.toLowerCase()} potential with ${coin.overallScore.toFixed(0)}/100 score.`}
              </div>
            </div>
          )) || (
            <div className="text-center py-4 text-slate-400 text-sm">
              No message cards available
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// Technical Analysis Controls Component
function TechnicalAnalysisControls() {
  const [searchSymbol, setSearchSymbol] = useState('');
  const [isSearchDialogOpen, setIsSearchDialogOpen] = useState(false);
  const { toast } = useToast();

  const { data: analysisData, refetch } = useQuery<{ summary: TechnicalAnalysisSummary; analyses: TradingSignal[] }>({
    queryKey: ['/api/technical-analysis'],
    refetchInterval: 300000
  });

  const customAnalysisMutation = useMutation<TradingSignal, Error, string>({
    mutationFn: async (symbol: string) => {
      const response = await apiRequest("GET", `/api/technical-analysis/${symbol}`);
      return response as unknown as TradingSignal;
    },
    onSuccess: (signal: TradingSignal) => {
      setIsSearchDialogOpen(false);
      setSearchSymbol('');
      toast({
        title: "Technical analysis completed",
        description: `${signal.decision} signal detected for ${signal.symbol}`,
      });
    },
    onError: () => {
      toast({
        title: "Analysis failed",
        description: "Unable to analyze this coin. Please try another symbol.",
        variant: "destructive",
      });
    },
  });

  const handleSearch = () => {
    if (!searchSymbol.trim()) {
      toast({
        title: "Enter coin symbol",
        description: "Please enter a coin symbol to analyze",
        variant: "destructive",
      });
      return;
    }
    customAnalysisMutation.mutate(searchSymbol.toUpperCase().replace('USDT', ''));
  };

  const handleRefresh = () => {
    refetch();
    toast({
      title: "Analysis refreshed",
      description: "Technical analysis data has been updated",
    });
  };

  return (
    <div className="space-y-6" data-testid="technical-analysis-controls">
      <div className="bg-slate-700 rounded-lg p-4">
        <h3 className="text-sm font-medium text-slate-300 mb-4">Analysis Summary</h3>
        <div className="grid grid-cols-1 gap-3">
          <div className="text-center p-3 bg-slate-600 rounded-lg">
            <div className="text-lg font-bold text-white">{analysisData?.summary?.totalAnalyzed || 0}</div>
            <div className="text-xs text-slate-400">Analyzed</div>
          </div>
          <div className="text-center p-3 bg-slate-600 rounded-lg">
            <div className="text-lg font-bold signal-up">{analysisData?.summary?.longSignals || 0}</div>
            <div className="text-xs text-slate-400">Long Signals</div>
          </div>
          <div className="text-center p-3 bg-slate-600 rounded-lg">
            <div className="text-lg font-bold signal-down">{analysisData?.summary?.shortSignals || 0}</div>
            <div className="text-xs text-slate-400">Short Signals</div>
          </div>
        </div>
      </div>

      <div className="bg-slate-700 rounded-lg p-4">
        <h3 className="text-sm font-medium text-slate-300 mb-4">Analysis Tools</h3>
        <div className="space-y-3">
          <Button 
            variant="outline" 
            size="sm" 
            className="w-full text-sm"
            onClick={handleRefresh}
            data-testid="button-refresh-analysis"
          >
            <Search className="h-4 w-4 mr-2" />
            Refresh Analysis
          </Button>
          
          <Dialog open={isSearchDialogOpen} onOpenChange={setIsSearchDialogOpen}>
            <DialogTrigger asChild>
              <Button 
                variant="outline" 
                size="sm" 
                className="w-full text-sm"
                data-testid="button-analyze-custom"
              >
                <Target className="h-4 w-4 mr-2" />
                Analyze Coin
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px] bg-slate-800 border-slate-700">
              <DialogHeader>
                <DialogTitle className="text-white">Technical Analysis</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-300">
                    Enter coin symbol for 4H analysis
                  </label>
                  <Input
                    placeholder="BTC, ETH, SOL..."
                    value={searchSymbol}
                    onChange={(e) => setSearchSymbol(e.target.value)}
                    className="bg-slate-700 border-slate-600 text-white"
                    data-testid="input-analysis-symbol"
                  />
                  <p className="text-xs text-slate-400">
                    Enter any coin symbol for long/short technical analysis
                  </p>
                </div>
                <div className="flex space-x-2">
                  <Button
                    onClick={handleSearch}
                    disabled={customAnalysisMutation.isPending}
                    className="flex-1 bg-crypto-blue hover:bg-blue-600"
                    data-testid="button-execute-analysis"
                  >
                    {customAnalysisMutation.isPending ? 'Analyzing...' : 'Analyze'}
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => setIsSearchDialogOpen(false)}
                    className="flex-1"
                  >
                    Cancel
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </div>
  );
}

// Technical Analysis Results Component
function TechnicalAnalysisResults() {
  const [selectedSignal, setSelectedSignal] = useState<TradingSignal | null>(null);
  const [isSignalDialogOpen, setIsSignalDialogOpen] = useState(false);

  const { data: analysisData, isLoading } = useQuery<{ summary: TechnicalAnalysisSummary; analyses: TradingSignal[] }>({
    queryKey: ['/api/technical-analysis'],
    refetchInterval: 300000
  });

  if (isLoading) {
    return <div className="text-center py-4 text-slate-400">Loading technical analysis...</div>;
  }

  const getDecisionColor = (decision: string) => {
    switch (decision) {
      case 'LONG': return 'text-green-400';
      case 'SHORT': return 'text-red-400';
      case 'NO_TRADE': return 'text-slate-400';
      default: return 'text-slate-400';
    }
  };

  const getDecisionIcon = (decision: string) => {
    switch (decision) {
      case 'LONG': return '🚀';
      case 'SHORT': return '🔻';
      case 'NO_TRADE': return '⛔';
      default: return '📊';
    }
  };

  return (
    <div className="space-y-4" data-testid="technical-analysis-results">
      <div className="bg-slate-700 rounded-lg p-4">
        <h3 className="text-sm font-medium text-slate-300 mb-4">Long/Short Signals</h3>
        <div className="space-y-3">
          {(analysisData?.summary?.topSignals || [])?.slice(0, 4).map((signal, index) => (
            <div key={index} className="flex items-center justify-between p-3 bg-slate-600 rounded-lg cursor-pointer hover:bg-slate-500 transition-colors"
                 onClick={() => { setSelectedSignal(signal); setIsSignalDialogOpen(true); }}>
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-xs font-bold text-white">
                  {signal.symbol.slice(0, 2)}
                </div>
                <div>
                  <div className="text-sm font-medium text-white">{signal.symbol}</div>
                  <div className="text-xs text-slate-400">
                    ${(signal.currentPrice || 0).toFixed(4)} • RR: {signal.riskReward || 'N/A'}
                  </div>
                </div>
              </div>
              <div className="text-right">
                <div className={`text-sm font-medium flex items-center gap-1 ${getDecisionColor(signal.decision)}`}>
                  <span>{getDecisionIcon(signal.decision)}</span>
                  {signal.decision}
                </div>
                <div className="text-xs text-slate-400">
                  {((signal.confidence || 0) * 100).toFixed(0)}% confidence
                </div>
              </div>
            </div>
          )) || (
            <div className="text-center py-4 text-slate-400 text-sm">
              No trading signals available
            </div>
          )}
        </div>
      </div>

      <div className="bg-slate-700 rounded-lg p-4">
        <h3 className="text-sm font-medium text-slate-300 mb-4">Signal Message Cards</h3>
        <div className="space-y-3">
          {(analysisData?.summary?.topSignals || [])?.filter(s => s.decision !== 'NO_TRADE').slice(0, 3).map((signal, index) => (
            <div key={index} className={`p-3 bg-slate-600 rounded-lg border-l-4 ${
              signal.decision === 'LONG' ? 'border-green-400' : 'border-red-400'
            }`}>
              <div className="flex items-center justify-between mb-2">
                <div className="text-sm font-medium text-white">
                  {signal.symbol} {getDecisionIcon(signal.decision)}
                </div>
                <div className={`text-xs px-2 py-1 rounded ${getDecisionColor(signal.decision)} bg-slate-500`}>
                  {signal.decision}
                </div>
              </div>
              <div className="text-xs text-slate-400 leading-relaxed">
                {signal.reasoning?.[0] || `${signal.decision} signal with ${((signal.confidence || 0) * 100).toFixed(0)}% confidence. Entry: $${signal.entry?.toFixed(4)}`}
              </div>
            </div>
          )) || (
            <div className="text-center py-4 text-slate-400 text-sm">
              No signal cards available
            </div>
          )}
        </div>
      </div>

      {/* Signal Detail Dialog */}
      <Dialog open={isSignalDialogOpen} onOpenChange={setIsSignalDialogOpen}>
        <DialogContent className="sm:max-w-[600px] bg-slate-800 border-slate-700">
          <DialogHeader>
            <DialogTitle className="text-white">
              {selectedSignal?.symbol} Technical Analysis
            </DialogTitle>
          </DialogHeader>
          {selectedSignal && (
            <div className="space-y-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <div className="text-sm text-slate-400">Decision</div>
                  <div className={`text-lg font-bold ${getDecisionColor(selectedSignal.decision)}`}>
                    {selectedSignal.decision} {getDecisionIcon(selectedSignal.decision)}
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="text-sm text-slate-400">Confidence</div>
                  <div className="text-lg font-bold text-white">
                    {((selectedSignal.confidence || 0) * 100).toFixed(0)}%
                  </div>
                </div>
              </div>
              
              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-2">
                  <div className="text-sm text-slate-400">Entry</div>
                  <div className="text-sm font-medium text-white">
                    ${selectedSignal.entry?.toFixed(4) || 'N/A'}
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="text-sm text-slate-400">Stop Loss</div>
                  <div className="text-sm font-medium text-red-400">
                    ${selectedSignal.stopLoss?.toFixed(4) || 'N/A'}
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="text-sm text-slate-400">Risk/Reward</div>
                  <div className="text-sm font-medium text-crypto-teal">
                    {selectedSignal.riskReward || 'N/A'}
                  </div>
                </div>
              </div>
              
              <div className="space-y-2">
                <div className="text-sm text-slate-400">Analysis Points</div>
                <div className="space-y-1">
                  {selectedSignal.reasoning?.map((reason, index) => (
                    <div key={index} className="text-xs text-slate-300 bg-slate-700 p-2 rounded">
                      • {reason}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

export default function Dashboard() {
  const { toast } = useToast();

  const { data: summary, isLoading } = useQuery<DashboardSummary>({
    queryKey: ["/api/dashboard/summary"],
    refetchInterval: 30000, // Refresh every 30 seconds
  });

  const generateMonthlyMutation = useMutation({
    mutationFn: () => apiRequest("POST", "/api/predictions/generate-monthly"),
    onSuccess: () => {
      toast({
        title: "Success",
        description: "Monthly predictions generated successfully",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/dashboard/summary"] });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to generate monthly predictions",
        variant: "destructive",
      });
    },
  });

  const dailyAlertMutation = useMutation({
    mutationFn: () => apiRequest("POST", "/api/predictions/daily-alert"),
    onSuccess: () => {
      toast({
        title: "Success",
        description: "Daily alert sent successfully",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/dashboard/summary"] });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to send daily alert",
        variant: "destructive",
      });
    },
  });

  const checkAccuracyMutation = useMutation({
    mutationFn: () => apiRequest("POST", "/api/accuracy/check"),
    onSuccess: () => {
      toast({
        title: "Success",
        description: "Accuracy check completed successfully",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/dashboard/summary"] });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to check accuracy",
        variant: "destructive",
      });
    },
  });

  const generateReportMutation = useMutation({
    mutationFn: () => apiRequest("POST", "/api/report/generate"),
    onSuccess: () => {
      toast({
        title: "Success",
        description: "Monthly report generated successfully",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/dashboard/summary"] });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to generate monthly report",
        variant: "destructive",
      });
    },
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center">
        <div className="text-white">Loading...</div>
      </div>
    );
  }

  const currentDate = new Date();
  const currentMonth = format(currentDate, "yyyy-MM");
  const currentDay = format(currentDate, "yyyy-MM-dd");

  // Generate calendar days for current month
  const generateCalendarDays = () => {
    const year = getYear(currentDate);
    const month = getMonth(currentDate) + 1;
    const daysInMonth = getDaysInMonth(currentDate);
    const firstDay = new Date(year, month - 1, 1).getDay();
    
    const days = [];
    
    // Empty cells for days before month starts
    for (let i = 0; i < firstDay; i++) {
      days.push(null);
    }
    
    // Days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      const dateStr = `${currentMonth}-${day.toString().padStart(2, '0')}`;
      const prediction = summary?.monthlyPredictions.find(p => p.date === dateStr);
      const isToday = dateStr === currentDay;
      const isPast = dateStr < currentDay;
      
      days.push({
        day,
        dateStr,
        prediction,
        isToday,
        isPast,
      });
    }
    
    return days;
  };

  const calendarDays = generateCalendarDays();
  const upPredictions = summary?.monthlyPredictions.filter(p => p.direction === "UP").length || 0;
  const downPredictions = summary?.monthlyPredictions.filter(p => p.direction === "DOWN").length || 0;

  return (
    <div className="min-h-screen crypto-gradient">
      {/* Header */}
      <header className="bg-slate-800 border-b border-slate-700 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-crypto-blue rounded-lg flex items-center justify-center">
                <LineChart className="text-white text-lg" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-white">CryptoForecast</h1>
                <p className="text-sm text-slate-400">AI Prediction Dashboard</p>
              </div>
            </div>
            
            <div className="hidden sm:flex items-center space-x-6">
              <div className="text-center">
                <div className="text-2xl font-bold signal-up" data-testid="text-monthly-accuracy">
                  {summary?.monthlyReport?.accuracy || 0}%
                </div>
                <div className="text-xs text-slate-400">Monthly Accuracy</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold crypto-teal" data-testid="text-daily-predictions">
                  {summary?.monthlyPredictions?.length || 0}
                </div>
                <div className="text-xs text-slate-400">Daily Predictions</div>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-signal-up rounded-full animate-pulse"></div>
                <span className="text-sm text-slate-300">Live</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Quick Actions */}
        <div className="mb-8">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <Button
              onClick={() => generateMonthlyMutation.mutate()}
              disabled={generateMonthlyMutation.isPending}
              className="bg-crypto-blue hover:bg-blue-600 transition-colors duration-200 rounded-lg p-4 flex flex-col items-center space-y-2 h-auto"
              data-testid="button-generate-monthly"
            >
              <CalendarDays className="text-2xl" />
              <span className="text-sm font-medium">Generate Monthly</span>
            </Button>
            <Button
              onClick={() => dailyAlertMutation.mutate()}
              disabled={dailyAlertMutation.isPending}
              className="bg-crypto-teal hover:bg-teal-600 transition-colors duration-200 rounded-lg p-4 flex flex-col items-center space-y-2 h-auto"
              data-testid="button-daily-alert"
            >
              <Bell className="text-2xl" />
              <span className="text-sm font-medium">Daily Alert</span>
            </Button>
            <Button
              onClick={() => checkAccuracyMutation.mutate()}
              disabled={checkAccuracyMutation.isPending}
              className="bg-amber-600 hover:bg-amber-700 transition-colors duration-200 rounded-lg p-4 flex flex-col items-center space-y-2 h-auto"
              data-testid="button-check-accuracy"
            >
              <CheckCircle className="text-2xl" />
              <span className="text-sm font-medium">Check Accuracy</span>
            </Button>
            <Button
              onClick={() => generateReportMutation.mutate()}
              disabled={generateReportMutation.isPending}
              className="bg-purple-600 hover:bg-purple-700 transition-colors duration-200 rounded-lg p-4 flex flex-col items-center space-y-2 h-auto"
              data-testid="button-generate-report"
            >
              <BarChart3 className="text-2xl" />
              <span className="text-sm font-medium">Monthly Report</span>
            </Button>
          </div>
        </div>

        {/* Top Market Data Row */}
        <div className="mb-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Fear & Greed Index */}
          <Card className="bg-slate-800 border-slate-700">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-medium text-slate-300">Fear & Greed Index</h3>
                <Gauge className="h-4 w-4 text-slate-400" />
              </div>
              <div className="flex items-center justify-center">
                <div className="relative w-32 h-32">
                  <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 100 100">
                    <circle
                      cx="50"
                      cy="50"
                      r="40"
                      stroke="rgb(51, 65, 85)"
                      strokeWidth="8"
                      fill="none"
                    />
                    <circle
                      cx="50"
                      cy="50"
                      r="40"
                      stroke={(summary?.marketData?.fearGreedIndex || 0) > 60 ? "rgb(34, 197, 94)" : 
                             (summary?.marketData?.fearGreedIndex || 0) < 40 ? "rgb(239, 68, 68)" : 
                             "rgb(59, 130, 246)"}
                      strokeWidth="8"
                      fill="none"
                      strokeDasharray={`${(summary?.marketData?.fearGreedIndex || 0) * 2.51} 251.2`}
                      strokeLinecap="round"
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-white" data-testid="text-fear-greed-index">
                        {summary?.marketData?.fearGreedIndex || 0}
                      </div>
                      <div className="text-xs text-slate-400">
                        {(summary?.marketData?.fearGreedIndex || 0) > 60 ? 'Greed' : 
                         (summary?.marketData?.fearGreedIndex || 0) < 40 ? 'Fear' : 'Neutral'}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Liquidation Heat Map Preview */}
          <Card className="bg-slate-800 border-slate-700">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-medium text-slate-300">Liquidation Map</h3>
                <Activity className="h-4 w-4 text-slate-400" />
              </div>
              <div className="space-y-2" data-testid="liquidation-map">
                {summary?.marketData?.liquidationData?.heatMapData?.slice(0, 6).map((item, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <div className={`w-2 h-2 rounded-full ${
                        item.type === 'long' ? 'bg-signal-up' : 'bg-signal-down'
                      }`}></div>
                      <span className="text-xs text-slate-300">${item.price.toLocaleString()}</span>
                    </div>
                    <span className="text-xs text-slate-400">${item.amount.toFixed(1)}M</span>
                  </div>
                )) || (
                  <div className="text-center py-4 text-slate-400 text-sm">
                    No liquidation data available
                  </div>
                )}
              </div>
              <div className="mt-4 pt-3 border-t border-slate-700">
                <div className="text-xs text-slate-400 mb-1">24h Total</div>
                <div className="text-lg font-bold crypto-teal" data-testid="text-total-liquidations">
                  ${(summary?.marketData?.liquidationData?.total24h || 0).toFixed(1)}M</div>
              </div>
            </CardContent>
          </Card>

          {/* ETF Flows */}
          <Card className="bg-slate-800 border-slate-700">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-medium text-slate-300">ETF Flows</h3>
                <DollarSign className="h-4 w-4 text-slate-400" />
              </div>
              <div className="space-y-3" data-testid="etf-flows">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className="w-6 h-6 bg-orange-500 rounded-full flex items-center justify-center text-xs font-bold text-white">
                      B
                    </div>
                    <span className="text-sm text-slate-300">BTC</span>
                  </div>
                  <div className="text-right">
                    <div className={`text-sm font-medium ${
                      (summary?.marketData?.etfFlows?.btcInflow || 0) >= 0 ? 'signal-up' : 'signal-down'
                    }`}>
                      {(summary?.marketData?.etfFlows?.btcInflow || 0) >= 0 ? '+' : ''}
                      ${(summary?.marketData?.etfFlows?.btcInflow || 0).toFixed(1)}M
                    </div>
                    <div className="text-xs text-slate-400">
                      Vol: ${(summary?.marketData?.etfFlows?.btcVolume || 0).toFixed(0)}M
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center text-xs font-bold text-white">
                      E
                    </div>
                    <span className="text-sm text-slate-300">ETH</span>
                  </div>
                  <div className="text-right">
                    <div className={`text-sm font-medium ${
                      (summary?.marketData?.etfFlows?.ethInflow || 0) >= 0 ? 'signal-up' : 'signal-down'
                    }`}>
                      {(summary?.marketData?.etfFlows?.ethInflow || 0) >= 0 ? '+' : ''}
                      ${(summary?.marketData?.etfFlows?.ethInflow || 0).toFixed(1)}M
                    </div>
                    <div className="text-xs text-slate-400">
                      Vol: ${(summary?.marketData?.etfFlows?.ethVolume || 0).toFixed(0)}M
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className="w-6 h-6 bg-purple-500 rounded-full flex items-center justify-center text-xs font-bold text-white">
                      S
                    </div>
                    <span className="text-sm text-slate-300">SOL</span>
                  </div>
                  <div className="text-right">
                    <div className={`text-sm font-medium ${
                      (summary?.marketData?.etfFlows?.solInflow || 0) >= 0 ? 'signal-up' : 'signal-down'
                    }`}>
                      {(summary?.marketData?.etfFlows?.solInflow || 0) >= 0 ? '+' : ''}
                      ${(summary?.marketData?.etfFlows?.solInflow || 0).toFixed(1)}M
                    </div>
                    <div className="text-xs text-slate-400">
                      Vol: ${(summary?.marketData?.etfFlows?.solVolume || 0).toFixed(0)}M
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Today's Prediction */}
          <div className="lg:col-span-1">
            <Card className="bg-slate-800 border-slate-700">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-lg font-semibold text-white">Today's Signal</h2>
                  <div className="text-sm text-slate-400" data-testid="text-current-date">
                    {format(currentDate, "MMM dd, yyyy")}
                  </div>
                </div>
                
                {summary?.todayPrediction && (
                  <div className="text-center space-y-4">
                    <div className={`w-24 h-24 mx-auto rounded-full flex items-center justify-center ${
                      summary.todayPrediction.direction === "UP" ? "bg-signal-up" : "bg-signal-down"
                    }`}>
                      {summary.todayPrediction.direction === "UP" ? (
                        <TrendingUp className="text-3xl text-white" />
                      ) : (
                        <TrendingDown className="text-3xl text-white" />
                      )}
                    </div>
                    <div>
                      <div className={`text-3xl font-bold mb-2 ${
                        summary.todayPrediction.direction === "UP" ? "signal-up" : "signal-down"
                      }`} data-testid="text-today-direction">
                        {summary.todayPrediction.direction}
                      </div>
                      <div className="text-slate-300 text-sm leading-relaxed" data-testid="text-today-reason">
                        {summary.todayPrediction.reason}
                      </div>
                    </div>
                    <div className="pt-4 border-t border-slate-700">
                      <div className="text-xs text-slate-400 mb-1">Confidence Level</div>
                      <div className="w-full bg-slate-700 rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full ${
                            summary.todayPrediction.direction === "UP" ? "bg-signal-up" : "bg-signal-down"
                          }`}
                          style={{ width: `${summary.todayPrediction.confidence}%` }}
                        ></div>
                      </div>
                      <div className="text-sm font-medium text-slate-300 mt-1" data-testid="text-confidence-percentage">
                        {summary.todayPrediction.confidence}%
                      </div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Monthly Predictions Calendar */}
          <div className="lg:col-span-2">
            <Card className="bg-slate-800 border-slate-700">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-lg font-semibold text-white">
                    {format(currentDate, "MMMM yyyy")} Predictions
                  </h2>
                  <div className="flex items-center space-x-2">
                    <div className="flex items-center space-x-1">
                      <div className="w-3 h-3 bg-signal-up rounded-full"></div>
                      <span className="text-xs text-slate-400">UP</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <div className="w-3 h-3 bg-signal-down rounded-full"></div>
                      <span className="text-xs text-slate-400">DOWN</span>
                    </div>
                  </div>
                </div>
                
                {/* Calendar Header */}
                <div className="grid grid-cols-7 gap-2 mb-4">
                  {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(day => (
                    <div key={day} className="text-center text-xs font-medium text-slate-400 py-2">
                      {day}
                    </div>
                  ))}
                </div>
                
                {/* Calendar Grid */}
                <div className="grid grid-cols-7 gap-2" data-testid="calendar-grid">
                  {calendarDays.map((dayData, index) => (
                    <div key={index} className="relative group">
                      {dayData ? (
                        <>
                          <div className={`w-10 h-10 rounded-lg flex items-center justify-center text-sm font-medium cursor-pointer hover:scale-105 transition-transform ${
                            dayData.isToday 
                              ? `ring-2 ring-crypto-blue ring-offset-2 ring-offset-slate-800 ${
                                  dayData.prediction?.direction === "UP" ? "bg-signal-up" : 
                                  dayData.prediction?.direction === "DOWN" ? "bg-signal-down" : "bg-slate-600"
                                }`
                              : dayData.prediction 
                                ? dayData.prediction.direction === "UP" ? "bg-signal-up" : "bg-signal-down"
                                : "bg-slate-600 text-slate-400"
                          }`}>
                            {dayData.day}
                          </div>
                          {dayData.prediction && (
                            <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2 bg-slate-700 text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10">
                              {dayData.prediction.reason.slice(0, 30)}...
                            </div>
                          )}
                        </>
                      ) : (
                        <div className="w-10 h-10"></div>
                      )}
                    </div>
                  ))}
                </div>
                
                <div className="mt-4 pt-4 border-t border-slate-700">
                  <div className="grid grid-cols-3 gap-4 text-center">
                    <div>
                      <div className="text-lg font-bold signal-up" data-testid="text-up-predictions">
                        {upPredictions}
                      </div>
                      <div className="text-xs text-slate-400">UP Days</div>
                    </div>
                    <div>
                      <div className="text-lg font-bold signal-down" data-testid="text-down-predictions">
                        {downPredictions}
                      </div>
                      <div className="text-xs text-slate-400">DOWN Days</div>
                    </div>
                    <div>
                      <div className="text-lg font-bold crypto-teal" data-testid="text-total-predictions">
                        {upPredictions + downPredictions}
                      </div>
                      <div className="text-xs text-slate-400">Total</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Whale Activity and Social Sentiment */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Whale Activity */}
          <Card className="bg-slate-800 border-slate-700">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-semibold text-white">Whale Activity</h2>
                <Waves className="h-5 w-5 text-slate-400" />
              </div>
              
              <div className="space-y-4" data-testid="whale-activity">
                {summary?.marketData?.whaleActivity?.largeTransactions?.slice(0, 5).map((tx, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-slate-700 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white ${
                        tx.asset === 'BTC' ? 'bg-orange-500' :
                        tx.asset === 'ETH' ? 'bg-blue-500' :
                        tx.asset === 'SOL' ? 'bg-purple-500' : 'bg-green-500'
                      }`}>
                        {tx.asset[0]}
                      </div>
                      <div>
                        <div className="text-sm font-medium text-white">
                          {tx.amount.toLocaleString()} {tx.asset}
                        </div>
                        <div className="text-xs text-slate-400">
                          {tx.exchange || 'Unknown'} • {new Date(tx.timestamp).toLocaleTimeString()}
                        </div>
                      </div>
                    </div>
                    <div className={`px-2 py-1 rounded text-xs font-medium ${
                      tx.type === 'in' ? 'bg-signal-up/20 text-green-400' : 'bg-signal-down/20 text-red-400'
                    }`}>
                      {tx.type === 'in' ? 'IN' : 'OUT'}
                    </div>
                  </div>
                )) || (
                  <div className="text-center py-4 text-slate-400 text-sm">
                    No whale activity data available
                  </div>
                )}
              </div>
              
              <div className="mt-4 pt-4 border-t border-slate-700">
                <div className="text-center">
                  <div className="text-2xl font-bold crypto-blue" data-testid="text-total-whale-transfers">
                    {summary?.marketData?.whaleActivity?.totalTransfers || 0}
                  </div>
                  <div className="text-xs text-slate-400">24h Transfers</div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Social Sentiment */}
          <Card className="bg-slate-800 border-slate-700">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-semibold text-white">Social Sentiment</h2>
                <Users className="h-5 w-5 text-slate-400" />
              </div>
              
              <div className="space-y-4">
                {/* Sentiment Distribution */}
                <div className="space-y-3" data-testid="social-sentiment">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-300">Bullish</span>
                    <span className="text-sm font-medium signal-up">
                      {summary?.marketData?.socialSentiment?.bullishPercent?.toFixed(1) || 0}%
                    </span>
                  </div>
                  <div className="w-full bg-slate-700 rounded-full h-2">
                    <div 
                      className="bg-signal-up h-2 rounded-full" 
                      style={{ width: `${summary?.marketData?.socialSentiment?.bullishPercent || 0}%` }}
                    ></div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-300">Bearish</span>
                    <span className="text-sm font-medium signal-down">
                      {summary?.marketData?.socialSentiment?.bearishPercent?.toFixed(1) || 0}%
                    </span>
                  </div>
                  <div className="w-full bg-slate-700 rounded-full h-2">
                    <div 
                      className="bg-signal-down h-2 rounded-full" 
                      style={{ width: `${summary?.marketData?.socialSentiment?.bearishPercent || 0}%` }}
                    ></div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-300">Neutral</span>
                    <span className="text-sm font-medium text-slate-400">
                      {summary?.marketData?.socialSentiment?.neutralPercent?.toFixed(1) || 0}%
                    </span>
                  </div>
                  <div className="w-full bg-slate-700 rounded-full h-2">
                    <div 
                      className="bg-slate-400 h-2 rounded-full" 
                      style={{ width: `${summary?.marketData?.socialSentiment?.neutralPercent || 0}%` }}
                    ></div>
                  </div>
                </div>
                
                {/* Trending Topics */}
                <div className="pt-4 border-t border-slate-700">
                  <div className="text-xs text-slate-400 mb-2">Trending Topics</div>
                  <div className="flex flex-wrap gap-2" data-testid="trending-topics">
                    {summary?.marketData?.socialSentiment?.trendingTopics?.slice(0, 4).map((topic, index) => (
                      <span key={index} className="px-2 py-1 bg-slate-700 rounded text-xs text-slate-300">
                        {topic}
                      </span>
                    )) || (
                      <span className="text-xs text-slate-400">No trending topics</span>
                    )}
                  </div>
                  
                  <div className="mt-3 text-center">
                    <div className="text-lg font-bold crypto-teal" data-testid="text-total-mentions">
                      {(summary?.marketData?.socialSentiment?.totalMentions || 0).toLocaleString()}
                    </div>
                    <div className="text-xs text-slate-400">Total Mentions</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Volume Tracking */}
        <div className="mt-8">
          <Card className="bg-slate-800 border-slate-700">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-semibold text-white">Volume Tracking</h2>
                <ArrowUpDown className="h-5 w-5 text-slate-400" />
              </div>
              
              <VolumeTrackingSection />
            </CardContent>
          </Card>
        </div>

        {/* Coin Research - Split Layout */}
        <div className="mt-8">
          <Card className="bg-slate-800 border-slate-700">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-semibold text-white">Coin Research</h2>
                <Eye className="h-5 w-5 text-slate-400" />
              </div>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Left Side - Controls and Research Tools */}
                <div className="space-y-4">
                  <CoinResearchControls />
                </div>
                
                {/* Right Side - Research Results */}
                <div className="space-y-4">
                  <CoinResearchResults />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Technical Analysis - Split Layout */}
        <div className="mt-8">
          <Card className="bg-slate-800 border-slate-700">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-semibold text-white">Technical Analysis</h2>
                <BarChart3 className="h-5 w-5 text-slate-400" />
              </div>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Left Side - Analysis Controls */}
                <div className="space-y-4">
                  <TechnicalAnalysisControls />
                </div>
                
                {/* Right Side - Long/Short Signals */}
                <div className="space-y-4">
                  <TechnicalAnalysisResults />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Accuracy and Reports Section */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Accuracy Tracking */}
          <Card className="bg-slate-800 border-slate-700">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-semibold text-white">Accuracy Tracking</h2>
                <div className="text-sm text-slate-400">Last 7 Days</div>
              </div>
              
              <div className="space-y-4" data-testid="accuracy-list">
                {summary?.recentAccuracy.map((record) => (
                  <div key={record.id} className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="text-sm text-slate-300">
                        {format(new Date(record.date), "MMM dd")}
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className={`w-3 h-3 rounded-full ${
                          record.predictedDirection === "UP" ? "bg-signal-up" : "bg-signal-down"
                        }`}></div>
                        <span className="text-xs text-slate-400">{record.predictedDirection}</span>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      {record.isCorrect ? (
                        <>
                          <CheckCircle className="signal-up text-sm" />
                          <span className="text-xs signal-up font-medium">Correct</span>
                        </>
                      ) : (
                        <>
                          <Zap className="signal-down text-sm" />
                          <span className="text-xs signal-down font-medium">Wrong</span>
                        </>
                      )}
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="mt-6 pt-4 border-t border-slate-700">
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div>
                    <div className="text-2xl font-bold signal-up" data-testid="text-correct-predictions">
                      {summary?.recentAccuracy.filter(r => r.isCorrect).length || 0}
                    </div>
                    <div className="text-xs text-slate-400">Correct</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold signal-down" data-testid="text-wrong-predictions">
                      {summary?.recentAccuracy.filter(r => !r.isCorrect).length || 0}
                    </div>
                    <div className="text-xs text-slate-400">Wrong</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Monthly Report */}
          <Card className="bg-slate-800 border-slate-700">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-semibold text-white">Monthly Report</h2>
                <div className="text-sm text-slate-400">
                  {format(currentDate, "MMMM yyyy")}
                </div>
              </div>
              
              <div className="space-y-6">
                <div className="text-center">
                  <div className="text-4xl font-bold crypto-teal mb-2" data-testid="text-overall-accuracy">
                    {summary?.monthlyReport?.accuracy || 0}%
                  </div>
                  <div className="text-sm text-slate-400">Overall Accuracy</div>
                  <div className="w-full bg-slate-700 rounded-full h-3 mt-3">
                    <div 
                      className="bg-crypto-teal h-3 rounded-full" 
                      style={{ width: `${summary?.monthlyReport?.accuracy || 0}%` }}
                    ></div>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-slate-700 rounded-lg p-4 text-center">
                    <div className="text-xl font-bold signal-up" data-testid="text-up-accuracy">
                      {summary?.monthlyReport?.upAccuracy || 0}%
                    </div>
                    <div className="text-xs text-slate-400">UP Accuracy</div>
                  </div>
                  <div className="bg-slate-700 rounded-lg p-4 text-center">
                    <div className="text-xl font-bold signal-down" data-testid="text-down-accuracy">
                      {summary?.monthlyReport?.downAccuracy || 0}%
                    </div>
                    <div className="text-xs text-slate-400">DOWN Accuracy</div>
                  </div>
                </div>
                
                <div className="bg-gradient-to-r from-crypto-blue to-crypto-teal rounded-lg p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-lg font-bold text-white" data-testid="text-current-streak">
                        {summary?.monthlyReport?.currentStreak || 0}
                      </div>
                      <div className="text-xs text-blue-200">Current Streak</div>
                    </div>
                    <div>
                      <div className="text-lg font-bold text-white" data-testid="text-best-streak">
                        {summary?.monthlyReport?.bestStreak || 0}
                      </div>
                      <div className="text-xs text-blue-200">Best Streak</div>
                    </div>
                    <Flame className="text-2xl text-orange-400" />
                  </div>
                </div>
                
                <div className="text-center">
                  <Button 
                    className="bg-purple-600 hover:bg-purple-700 transition-colors duration-200 px-4 py-2 rounded-lg text-sm font-medium"
                    data-testid="button-export-report"
                  >
                    <Download className="mr-2 h-4 w-4" />
                    Export Report
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Recent Activity */}
        <div className="mt-8">
          <Card className="bg-slate-800 border-slate-700">
            <CardContent className="p-6">
              <h2 className="text-lg font-semibold text-white mb-6">Recent Activity</h2>
              
              <div className="space-y-4" data-testid="activity-feed">
                {summary?.recentActivity.map((activity) => (
                  <div key={activity.id} className="flex items-center space-x-4 p-3 bg-slate-700 rounded-lg">
                    <div className={`w-2 h-2 rounded-full ${
                      activity.type === "prediction" ? "bg-crypto-teal" :
                      activity.type === "accuracy_check" ? "bg-signal-up" :
                      "bg-crypto-blue"
                    }`}></div>
                    <div className="flex-1">
                      <div className="text-sm text-white">{activity.description}</div>
                    </div>
                    <div className="text-xs text-slate-400">
                      {format(new Date(activity.createdAt), "MMM dd, HH:mm")}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </main>

      {/* Mobile Stats Bar */}
      <div className="sm:hidden fixed bottom-0 left-0 right-0 bg-slate-800 border-t border-slate-700 px-4 py-3">
        <div className="flex justify-around text-center">
          <div>
            <div className="text-lg font-bold signal-up" data-testid="text-mobile-accuracy">
              {summary?.monthlyReport?.accuracy || 0}%
            </div>
            <div className="text-xs text-slate-400">Accuracy</div>
          </div>
          <div>
            <div className="text-lg font-bold crypto-teal" data-testid="text-mobile-predictions">
              {summary?.monthlyPredictions?.length || 0}
            </div>
            <div className="text-xs text-slate-400">Predictions</div>
          </div>
          <div>
            <div className="text-lg font-bold text-amber-400" data-testid="text-mobile-streak">
              {summary?.monthlyReport?.currentStreak || 0}
            </div>
            <div className="text-xs text-slate-400">Streak</div>
          </div>
        </div>
      </div>
    </div>
  );
}
