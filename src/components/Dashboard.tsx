import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Button } from './ui/button';
import { aiService, AIInsight, generateDemoInsights } from '../utils/ai-services';
import { toast } from 'sonner@2.0.3';
import { 
  Wallet, 
  TrendingUp, 
  Battery, 
  Shield, 
  NfcIcon,
  CreditCard,
  Globe,
  Zap,
  DollarSign,
  Activity,
  Users,
  Calendar,
  Settings,
  History,
  Brain,
  Eye,
  Lightbulb,
  AlertCircle,
  CheckCircle,
  Sparkles
} from 'lucide-react';

interface DashboardProps {
  user: any;
  accessToken: string;
  onNavigate?: (view: string) => void;
}

export function Dashboard({ user, accessToken, onNavigate }: DashboardProps) {
  const [aiInsights, setAiInsights] = useState<AIInsight[]>([]);
  const [isLoadingInsights, setIsLoadingInsights] = useState(true);
  const [spendingCategories, setSpendingCategories] = useState<any[]>([]);

  useEffect(() => {
    loadAiInsights();
    loadSpendingAnalysis();
  }, []);

  const loadAiInsights = async () => {
    try {
      setIsLoadingInsights(true);
      // Load demo insights first
      const demoInsights = generateDemoInsights();
      setAiInsights(demoInsights);

      // Get AI-powered insights
      const insights = await aiService.analyzeSpendingPatterns([]);
      setAiInsights(prev => [...prev, ...insights.slice(0, 3)]);
    } catch (error) {
      console.log('AI insights unavailable:', error);
      setAiInsights(generateDemoInsights());
    } finally {
      setIsLoadingInsights(false);
    }
  };

  const loadSpendingAnalysis = async () => {
    try {
      const categories = [
        { name: 'Food & Dining', amount: 487, percentage: 32, trend: 'up', color: 'text-orange-600' },
        { name: 'Transportation', amount: 156, percentage: 21, trend: 'stable', color: 'text-blue-600' },
        { name: 'Shopping', amount: 234, percentage: 24, trend: 'down', color: 'text-purple-600' },
        { name: 'Entertainment', amount: 89, percentage: 15, trend: 'up', color: 'text-green-600' },
        { name: 'Other', amount: 67, percentage: 8, trend: 'stable', color: 'text-gray-600' }
      ];
      setSpendingCategories(categories);
    } catch (error) {
      console.log('Spending analysis error:', error);
    }
  };

  const handleRunAiAnalysis = async () => {
    try {
      setIsLoadingInsights(true);
      toast.info('Running AI analysis...');
      
      const freshInsights = await aiService.analyzeSpendingPatterns([]);
      setAiInsights(freshInsights);
      
      toast.success('AI analysis completed');
    } catch (error) {
      toast.error('AI analysis failed');
    } finally {
      setIsLoadingInsights(false);
    }
  };

  const stats = [
    {
      title: "Total Balance",
      value: "$2,847.50",
      change: "+12.5%",
      icon: <Wallet className="w-4 h-4" />,
      trend: "up"
    },
    {
      title: "This Month",
      value: "$1,234.00",
      change: "+8.2%",
      icon: <TrendingUp className="w-4 h-4" />,
      trend: "up"
    },
    {
      title: "Transactions",
      value: "47",
      change: "+23%",
      icon: <CreditCard className="w-4 h-4" />,
      trend: "up"
    },
    {
      title: "Saved Fees",
      value: "$156.20",
      change: "+45%",
      icon: <DollarSign className="w-4 h-4" />,
      trend: "up"
    }
  ];

  const recentTransactions = [
    { id: 1, merchant: "Starbucks Coffee", amount: "-$4.85", time: "2 hours ago", status: "completed" },
    { id: 2, merchant: "Metro Transit", amount: "-$2.50", time: "1 day ago", status: "completed" },
    { id: 3, merchant: "Amazon", amount: "-$89.99", time: "2 days ago", status: "completed" },
    { id: 4, merchant: "Grocery Store", amount: "-$47.32", time: "3 days ago", status: "completed" },
    { id: 5, merchant: "Gas Station", amount: "-$65.00", time: "4 days ago", status: "completed" }
  ];

  const handleQuickAction = (action: string) => {
    switch (action) {
      case 'quick-pay':
        onNavigate?.('payment');
        break;
      case 'send-money':
        // For now, navigate to payment with a note
        onNavigate?.('payment');
        break;
      case 'analytics':
        onNavigate?.('history');
        break;
      case 'schedule':
        onNavigate?.('settings');
        break;
      default:
        break;
    }
  };

  const handleDeviceSettings = () => {
    onNavigate?.('settings');
  };

  const handleViewAllTransactions = () => {
    onNavigate?.('history');
  };

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl mb-2">Welcome back, {user?.name?.split(' ')[0]}!</h2>
            <p className="text-blue-100">Your TapPay bracelet is ready for secure payments</p>
          </div>
          <div className="text-right">
            <div className="text-sm text-blue-100">Wallet Address</div>
            <div className="font-mono text-sm">{user?.wallet}</div>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <Card key={index} className="hover:shadow-md transition-shadow cursor-pointer">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm">{stat.title}</CardTitle>
              <div className="text-blue-600">{stat.icon}</div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl mb-1">{stat.value}</div>
              <div className="flex items-center text-xs text-green-600">
                <TrendingUp className="w-3 h-3 mr-1" />
                {stat.change} from last month
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* AI Insights Section */}
      <Card className="bg-gradient-to-r from-purple-50 to-blue-50 border-purple-200">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center space-x-2">
              <Brain className="w-5 h-5 text-purple-600" />
              <span>AI Insights</span>
              <Badge variant="secondary" className="bg-purple-100 text-purple-800">
                {aiInsights.length} Active
              </Badge>
            </CardTitle>
            <Button
              variant="outline"
              size="sm"
              onClick={handleRunAiAnalysis}
              disabled={isLoadingInsights}
              className="hover:bg-purple-100"
            >
              <Sparkles className="w-4 h-4 mr-1" />
              {isLoadingInsights ? 'Analyzing...' : 'Refresh'}
            </Button>
          </div>
          <CardDescription>
            AI-powered spending analysis and personalized recommendations
          </CardDescription>
        </CardHeader>
        <CardContent>
          {isLoadingInsights ? (
            <div className="space-y-3">
              {[1, 2, 3].map(i => (
                <div key={i} className="h-16 bg-purple-100 rounded-lg animate-pulse"></div>
              ))}
            </div>
          ) : (
            <div className="space-y-3">
              {aiInsights.slice(0, 3).map((insight) => (
                <div key={insight.id} className="bg-white/60 rounded-lg p-3 border">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-1">
                        <span className="text-sm">{insight.type === 'spending' ? '📊' : insight.type === 'fraud' ? '🛡️' : insight.type === 'suggestion' ? '💡' : '💰'}</span>
                        <h4 className="text-sm font-medium">{insight.title}</h4>
                        <Badge variant="outline" className="text-xs">
                          {insight.confidence}% confident
                        </Badge>
                      </div>
                      <p className="text-xs text-gray-600 mb-2">{insight.description}</p>
                      <div className="flex items-center space-x-3 text-xs">
                        <span className={`px-2 py-1 rounded text-xs ${
                          insight.priority === 'high' ? 'bg-red-100 text-red-800' :
                          insight.priority === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-blue-100 text-blue-800'
                        }`}>
                          {insight.priority} priority
                        </span>
                        {insight.amount && <span className="text-green-600">${insight.amount}</span>}
                      </div>
                    </div>
                    {insight.actionable && (
                      <Button variant="ghost" size="sm" className="ml-2">
                        <Lightbulb className="w-3 h-3" />
                      </Button>
                    )}
                  </div>
                </div>
              ))}
              
              {aiInsights.length === 0 && (
                <div className="text-center py-6">
                  <Brain className="w-12 h-12 mx-auto text-purple-300 mb-3" />
                  <p className="text-sm text-gray-500">No insights available yet</p>
                  <p className="text-xs text-gray-400">Make some transactions to get AI recommendations</p>
                </div>
              )}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Spending Categories with AI Analysis */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Eye className="w-5 h-5 text-blue-600" />
            <span>AI Spending Analysis</span>
          </CardTitle>
          <CardDescription>
            Smart categorization and trend analysis
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {spendingCategories.map((category, index) => (
              <div key={index} className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className={`w-3 h-3 rounded-full bg-gradient-to-r ${
                      category.name === 'Food & Dining' ? 'from-orange-400 to-orange-600' :
                      category.name === 'Transportation' ? 'from-blue-400 to-blue-600' :
                      category.name === 'Shopping' ? 'from-purple-400 to-purple-600' :
                      category.name === 'Entertainment' ? 'from-green-400 to-green-600' :
                      'from-gray-400 to-gray-600'
                    }`}></div>
                    <span className="text-sm font-medium">{category.name}</span>
                    <Badge variant="outline" className="text-xs">
                      AI {category.trend === 'up' ? '📈' : category.trend === 'down' ? '📉' : '➡️'}
                    </Badge>
                  </div>
                  <div className="text-right">
                    <span className="text-sm font-medium">${category.amount}</span>
                    <span className="text-xs text-gray-500 ml-2">{category.percentage}%</span>
                  </div>
                </div>
                <Progress value={category.percentage} className="h-2" />
              </div>
            ))}
            
            <div className="mt-4 p-3 bg-blue-50 rounded-lg">
              <div className="flex items-center space-x-2 mb-2">
                <Brain className="w-4 h-4 text-blue-600" />
                <span className="text-sm font-medium text-blue-800">AI Recommendation</span>
              </div>
              <p className="text-xs text-blue-700">
                Your dining expenses increased 23% this month. Consider setting a $400 monthly budget to save ~$87.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Device Status */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <NfcIcon className="w-5 h-5" />
              <span>Device Status</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm">Connection</span>
              <Badge className="bg-green-100 text-green-800">Connected</Badge>
            </div>
            
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm flex items-center">
                  <Battery className="w-4 h-4 mr-2" />
                  Battery
                </span>
                <span className="text-sm">78%</span>
              </div>
              <Progress value={78} className="h-2" />
              <p className="text-xs text-gray-500 mt-1">Estimated 12 days remaining</p>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-sm flex items-center">
                <Shield className="w-4 h-4 mr-2" />
                Security
              </span>
              <Badge variant="secondary" className="bg-blue-100 text-blue-800">Active</Badge>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-sm flex items-center">
                <Globe className="w-4 h-4 mr-2" />
                Web3 Sync
              </span>
              <Badge variant="secondary" className="bg-purple-100 text-purple-800">Synced</Badge>
            </div>

            <Button 
              variant="outline" 
              className="w-full mt-4"
              onClick={handleDeviceSettings}
            >
              <Settings className="w-4 h-4 mr-2" />
              Device Settings
            </Button>
          </CardContent>
        </Card>

        {/* Recent Transactions */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>Recent Transactions</span>
              <Button 
                variant="ghost" 
                size="sm"
                onClick={handleViewAllTransactions}
                className="hover:bg-blue-100"
              >
                <History className="w-4 h-4 mr-1" />
                View All
              </Button>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentTransactions.map((transaction) => (
                <div 
                  key={transaction.id} 
                  className="flex items-center justify-between p-3 rounded-lg bg-gray-50 hover:bg-gray-100 cursor-pointer transition-colors"
                  onClick={handleViewAllTransactions}
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                      <CreditCard className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <div className="flex items-center space-x-2">
                        <p className="font-medium text-sm">{transaction.merchant}</p>
                        {transaction.merchant === 'Starbucks Coffee' && (
                          <Badge variant="outline" className="text-xs bg-yellow-50 text-yellow-600">
                            🤖 Predicted
                          </Badge>
                        )}
                      </div>
                      <p className="text-xs text-gray-500">{transaction.time}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm">{transaction.amount}</p>
                    <div className="flex items-center space-x-1">
                      <Badge variant="secondary" className="text-xs bg-green-100 text-green-800">
                        {transaction.status}
                      </Badge>
                      <CheckCircle className="w-3 h-3 text-green-600" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mt-4 p-3 bg-purple-50 rounded-lg">
              <div className="flex items-center space-x-2 mb-2">
                <Brain className="w-4 h-4 text-purple-600" />
                <span className="text-sm font-medium text-purple-800">Smart Pattern Detection</span>
              </div>
              <p className="text-xs text-purple-700">
                You typically spend at Starbucks around 9:30 AM on weekdays. AI suggests pre-loading $25 for convenience.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
          <CardDescription>Manage your bracelet and payments</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Button 
              variant="outline" 
              className="h-20 flex flex-col space-y-2 hover:bg-blue-50 hover:border-blue-300 transition-all"
              onClick={() => handleQuickAction('quick-pay')}
            >
              <Zap className="w-5 h-5 text-blue-600" />
              <span className="text-xs">Quick Pay</span>
            </Button>
            
            <Button 
              variant="outline" 
              className="h-20 flex flex-col space-y-2 hover:bg-green-50 hover:border-green-300 transition-all"
              onClick={() => handleQuickAction('send-money')}
            >
              <Users className="w-5 h-5 text-green-600" />
              <span className="text-xs">Send Money</span>
            </Button>
            
            <Button 
              variant="outline" 
              className="h-20 flex flex-col space-y-2 hover:bg-purple-50 hover:border-purple-300 transition-all"
              onClick={() => handleQuickAction('analytics')}
            >
              <Activity className="w-5 h-5 text-purple-600" />
              <span className="text-xs">Analytics</span>
            </Button>
            
            <Button 
              variant="outline" 
              className="h-20 flex flex-col space-y-2 hover:bg-orange-50 hover:border-orange-300 transition-all"
              onClick={() => handleQuickAction('schedule')}
            >
              <Calendar className="w-5 h-5 text-orange-600" />
              <span className="text-xs">Schedule</span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}