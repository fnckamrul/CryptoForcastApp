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
}

interface DashboardSummary {
  monthlyPredictions: Prediction[];
  monthlyReport: MonthlyReport | null;
  recentActivity: ActivityLog[];
  marketData: MarketData | null;
}

interface TradingSignal {
  symbol: string;
  decision: 'LONG' | 'SHORT' | 'NO_TRADE';
  confidence: number;
  currentPrice: number;
  entry: number;
  stopLoss: number;
  takeProfit: number;
  riskReward: string;
  reasoning: string[];
}

interface TechnicalAnalysisSummary {
  totalAnalyzed: number;
  longSignals: number;
  shortSignals: number;
  topSignals: TradingSignal[];
}

function TechnicalAnalysisControls() {
  const { toast } = useToast();
  const [searchSymbol, setSearchSymbol] = useState("");
  const [isSearchDialogOpen, setIsSearchDialogOpen] = useState(false);

  const { data: analysisData } = useQuery<{ summary: TechnicalAnalysisSummary; analyses: TradingSignal[] }>({
    queryKey: ['/api/technical-analysis'],
    refetchInterval: 300000 // Refresh every 5 minutes
  });

  const customAnalysisMutation = useMutation({
    mutationFn: (symbol: string) => apiRequest("POST", "/api/technical-analysis/custom", { symbol }),
    onSuccess: () => {
      toast({
        title: "Success",
        description: "Custom analysis completed successfully",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/technical-analysis"] });
      setIsSearchDialogOpen(false);
      setSearchSymbol("");
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to perform custom analysis",
        variant: "destructive",
      });
    },
  });

  const handleRefresh = () => {
    queryClient.invalidateQueries({ queryKey: ["/api/technical-analysis"] });
    toast({
      title: "Refreshed",
      description: "Technical analysis data refreshed",
    });
  };

  const handleSearch = () => {
    if (!searchSymbol.trim()) {
      toast({
        title: "Error",
        description: "Please enter a symbol",
        variant: "destructive",
      });
      return;
    }
    customAnalysisMutation.mutate(searchSymbol.toUpperCase());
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
                  <div className="text-sm font-medium text-crypto-blue">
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
    refetchInterval: 30000,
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
    return <div className="min-h-screen bg-slate-900 text-white flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-crypto-teal mx-auto mb-4"></div>
        <p className="text-slate-400">Loading dashboard...</p>
      </div>
    </div>;
  }

  return (
    <div className="min-h-screen bg-slate-900 text-white p-4 md:p-6" data-testid="dashboard-page">
      <main className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-crypto-teal to-crypto-purple bg-clip-text text-transparent mb-2" data-testid="title-dashboard">
            Crypto Analysis Dashboard
          </h1>
          <p className="text-slate-400 text-sm md:text-base">
            Real-time insights powered by technical analysis and market data
          </p>
        </div>

        {/* Main Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {/* Monthly Accuracy */}
          <Card className="bg-gradient-to-br from-slate-800 to-slate-700 border-slate-600 hover:border-signal-up transition-all duration-300">
            <CardContent className="p-4 md:p-6">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-sm font-medium text-slate-300">Monthly Accuracy</h3>
                <Gauge className="h-5 w-5 text-signal-up" />
              </div>
              <div className="space-y-1">
                <div className="text-2xl md:text-3xl font-bold signal-up" data-testid="text-monthly-accuracy">
                  {summary?.monthlyReport?.accuracy || 0}%
                </div>
                <div className="text-xs text-slate-400">
                  {summary?.monthlyReport?.correctPredictions || 0}/{summary?.monthlyReport?.totalPredictions || 0} correct
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Current Streak */}
          <Card className="bg-gradient-to-br from-slate-800 to-slate-700 border-slate-600 hover:border-amber-400 transition-all duration-300">
            <CardContent className="p-4 md:p-6">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-sm font-medium text-slate-300">Current Streak</h3>
                <Flame className="h-5 w-5 text-amber-400" />
              </div>
              <div className="space-y-1">
                <div className="text-2xl md:text-3xl font-bold text-amber-400" data-testid="text-current-streak">
                  {summary?.monthlyReport?.currentStreak || 0}
                </div>
                <div className="text-xs text-slate-400">
                  Best: {summary?.monthlyReport?.bestStreak || 0} days
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Monthly Predictions */}
          <Card className="bg-gradient-to-br from-slate-800 to-slate-700 border-slate-600 hover:border-crypto-teal transition-all duration-300">
            <CardContent className="p-4 md:p-6">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-sm font-medium text-slate-300">Predictions</h3>
                <BarChart3 className="h-5 w-5 text-crypto-teal" />
              </div>
              <div className="space-y-1">
                <div className="text-2xl md:text-3xl font-bold crypto-teal" data-testid="text-monthly-predictions">
                  {summary?.monthlyPredictions?.length || 0}
                </div>
                <div className="text-xs text-slate-400">
                  This month
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Market Sentiment */}
          <Card className="bg-gradient-to-br from-slate-800 to-slate-700 border-slate-600 hover:border-crypto-purple transition-all duration-300">
            <CardContent className="p-4 md:p-6">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-sm font-medium text-slate-300">Fear & Greed</h3>
                <Activity className="h-5 w-5 text-crypto-purple" />
              </div>
              <div className="space-y-1">
                <div className="text-2xl md:text-3xl font-bold crypto-purple" data-testid="text-fear-greed">
                  {summary?.marketData?.fearGreedIndex || 0}
                </div>
                <div className="text-xs text-slate-400">
                  {(summary?.marketData?.fearGreedIndex || 0) < 20 ? 'Extreme Fear' : 
                   (summary?.marketData?.fearGreedIndex || 0) < 40 ? 'Fear' :
                   (summary?.marketData?.fearGreedIndex || 0) < 60 ? 'Neutral' : 
                   (summary?.marketData?.fearGreedIndex || 0) < 80 ? 'Greed' : 'Extreme Greed'}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Button
            onClick={() => generateMonthlyMutation.mutate()}
            disabled={generateMonthlyMutation.isPending}
            className="bg-crypto-teal hover:bg-teal-600 transition-colors duration-200 px-4 py-2 h-auto"
            data-testid="button-generate-predictions"
          >
            <CalendarDays className="mr-2 h-4 w-4" />
            {generateMonthlyMutation.isPending ? 'Generating...' : 'Generate Monthly'}
          </Button>

          <Button
            onClick={() => dailyAlertMutation.mutate()}
            disabled={dailyAlertMutation.isPending}
            className="bg-blue-600 hover:bg-blue-700 transition-colors duration-200 px-4 py-2 h-auto"
            data-testid="button-send-alert"
          >
            <Bell className="mr-2 h-4 w-4" />
            {dailyAlertMutation.isPending ? 'Sending...' : 'Send Daily Alert'}
          </Button>

          <Button
            onClick={() => checkAccuracyMutation.mutate()}
            disabled={checkAccuracyMutation.isPending}
            className="bg-green-600 hover:bg-green-700 transition-colors duration-200 px-4 py-2 h-auto"
            data-testid="button-check-accuracy"
          >
            <CheckCircle className="mr-2 h-4 w-4" />
            {checkAccuracyMutation.isPending ? 'Checking...' : 'Check Accuracy'}
          </Button>

          <Button
            onClick={() => generateReportMutation.mutate()}
            disabled={generateReportMutation.isPending}
            className="bg-purple-600 hover:bg-purple-700 transition-colors duration-200 px-4 py-2 h-auto"
            data-testid="button-generate-report"
          >
            <BarChart3 className="mr-2 h-4 w-4" />
            {generateReportMutation.isPending ? 'Generating...' : 'Generate Report'}
          </Button>
        </div>

        {/* Technical Analysis Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left: Analysis Controls */}
          <div className="lg:col-span-1">
            <TechnicalAnalysisControls />
          </div>
          
          {/* Right: Analysis Results */}
          <div className="lg:col-span-2">
            <TechnicalAnalysisResults />
          </div>
        </div>

        {/* Up/Down Direction Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* UP Accuracy */}
          <Card className="bg-slate-800 border-slate-700">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-white">UP Direction</h2>
                <TrendingUp className="h-6 w-6 signal-up" />
              </div>
              
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-slate-400">Accuracy</span>
                  <span className="text-xl font-bold signal-up" data-testid="text-up-accuracy">
                    {summary?.monthlyReport?.upAccuracy || 0}%
                  </span>
                </div>
                
                <div className="w-full bg-slate-700 rounded-full h-2">
                  <div 
                    className="bg-signal-up h-2 rounded-full transition-all duration-500"
                    style={{ width: `${summary?.monthlyReport?.upAccuracy || 0}%` }}
                  ></div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* DOWN Accuracy */}
          <Card className="bg-slate-800 border-slate-700">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-white">DOWN Direction</h2>
                <TrendingDown className="h-6 w-6 signal-down" />
              </div>
              
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-slate-400">Accuracy</span>
                  <span className="text-xl font-bold signal-down" data-testid="text-down-accuracy">
                    {summary?.monthlyReport?.downAccuracy || 0}%
                  </span>
                </div>
                
                <div className="w-full bg-slate-700 rounded-full h-2">
                  <div 
                    className="bg-signal-down h-2 rounded-full transition-all duration-500"
                    style={{ width: `${summary?.monthlyReport?.downAccuracy || 0}%` }}
                  ></div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Market Data */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Funding Rates */}
          <Card className="bg-slate-800 border-slate-700">
            <CardContent className="p-6">
              <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                <DollarSign className="h-5 w-5" />
                Funding Rates
              </h2>
              
              <div className="space-y-3">
                <div className="flex justify-between items-center p-3 bg-slate-700 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center text-xs font-bold">
                      BTC
                    </div>
                    <span className="text-white font-medium">Bitcoin</span>
                  </div>
                  <span className={`font-bold ${(summary?.marketData?.fundingRates?.btc || 0) >= 0 ? 'text-green-400' : 'text-red-400'}`} data-testid="text-btc-funding">
                    {((summary?.marketData?.fundingRates?.btc || 0) * 100).toFixed(3)}%
                  </span>
                </div>
                
                <div className="flex justify-between items-center p-3 bg-slate-700 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-xs font-bold">
                      ETH
                    </div>
                    <span className="text-white font-medium">Ethereum</span>
                  </div>
                  <span className={`font-bold ${(summary?.marketData?.fundingRates?.eth || 0) >= 0 ? 'text-green-400' : 'text-red-400'}`} data-testid="text-eth-funding">
                    {((summary?.marketData?.fundingRates?.eth || 0) * 100).toFixed(3)}%
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Export Actions */}
          <Card className="bg-slate-800 border-slate-700">
            <CardContent className="p-6">
              <h2 className="text-lg font-semibold text-white mb-6">Export & Reports</h2>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-slate-700 rounded-lg">
                  <div>
                    <div className="text-white font-medium">Monthly Report</div>
                    <div className="text-xs text-slate-400">Detailed accuracy analysis</div>
                  </div>
                  <Button 
                    size="sm" 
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
                {summary?.recentActivity?.map((activity) => (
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
                )) || (
                  <div className="text-center py-4 text-slate-400">
                    No recent activity
                  </div>
                )}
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