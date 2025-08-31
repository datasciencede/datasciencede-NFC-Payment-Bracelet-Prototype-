import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { ScrollArea } from './ui/scroll-area';
import { aiService, AIInsight, formatConfidence, getInsightIcon, getInsightColor, generateDemoInsights } from '../utils/ai-services';
import { toast } from 'sonner@2.0.3';
import { 
  Brain, 
  Mic, 
  MicOff, 
  Sparkles, 
  TrendingUp, 
  Shield, 
  Lightbulb,
  AlertTriangle,
  CheckCircle,
  Activity,
  Zap,
  Eye,
  Settings
} from 'lucide-react';

interface AIAssistantProps {
  user: any;
  accessToken: string;
}

export function AIAssistant({ user, accessToken }: AIAssistantProps) {
  const [insights, setInsights] = useState<AIInsight[]>([]);
  const [isListening, setIsListening] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [aiStatus, setAiStatus] = useState<'loading' | 'ready' | 'error'>('loading');
  const [voiceCommand, setVoiceCommand] = useState('');
  const [analysisProgress, setAnalysisProgress] = useState(0);

  useEffect(() => {
    initializeAI();
  }, []);

  const initializeAI = async () => {
    try {
      setIsAnalyzing(true);
      setAnalysisProgress(0);

      // Simulate AI initialization
      const interval = setInterval(() => {
        setAnalysisProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval);
            return 100;
          }
          return prev + 15;
        });
      }, 150);

      // Check AI service health
      const healthCheck = await aiService.healthCheck();
      
      // Load demo insights first
      setInsights(generateDemoInsights());
      
      // Get personalized insights
      const personalizedInsights = await aiService.analyzeSpendingPatterns([]);
      setInsights(prev => [...prev, ...personalizedInsights.slice(0, 3)]);
      
      setAiStatus('ready');
      setIsAnalyzing(false);
      
      toast.success('AI Assistant initialized successfully');
    } catch (error) {
      console.error('AI initialization error:', error);
      setAiStatus('error');
      setIsAnalyzing(false);
      
      // Still show demo insights even if AI fails
      setInsights(generateDemoInsights());
      toast.error('AI services limited - using offline mode');
    }
  };

  const handleVoiceCommand = async () => {
    if (isListening) {
      setIsListening(false);
      setVoiceCommand('Processing voice command...');
      
      try {
        const result = await aiService.processVoiceCommand('demo_audio_data');
        setVoiceCommand(result.response);
        
        toast.success(`Voice command recognized: ${result.intent}`);
        
        // Clear after 3 seconds
        setTimeout(() => setVoiceCommand(''), 3000);
      } catch (error) {
        setVoiceCommand('Voice processing unavailable in demo mode');
        setTimeout(() => setVoiceCommand(''), 3000);
      }
    } else {
      setIsListening(true);
      setVoiceCommand('Listening... Speak your command');
      
      // Simulate listening timeout
      setTimeout(() => {
        if (isListening) {
          setIsListening(false);
          setVoiceCommand('No command detected');
          setTimeout(() => setVoiceCommand(''), 2000);
        }
      }, 5000);
    }
  };

  const handleRunAnalysis = async () => {
    setIsAnalyzing(true);
    setAnalysisProgress(0);
    
    try {
      const interval = setInterval(() => {
        setAnalysisProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval);
            return 100;
          }
          return prev + 12;
        });
      }, 200);

      // Run AI analysis
      const newInsights = await aiService.analyzeSpendingPatterns([]);
      const budgetInsights = await aiService.getBudgetInsights([]);
      
      // Add new insights
      const freshInsights: AIInsight[] = [
        {
          id: `analysis_${Date.now()}`,
          type: 'budget',
          title: 'Budget Optimization Complete',
          description: `AI analysis suggests optimizing your budget could save $${budgetInsights.savingsOpportunities.length * 45}/month`,
          confidence: 91,
          actionable: true,
          priority: 'high',
          amount: budgetInsights.savingsOpportunities.length * 45,
          timestamp: new Date()
        },
        ...newInsights.slice(0, 2)
      ];
      
      setInsights(prev => [...freshInsights, ...prev.slice(0, 5)]);
      setIsAnalyzing(false);
      
      toast.success('AI analysis completed successfully');
    } catch (error) {
      setIsAnalyzing(false);
      toast.error('Analysis failed - please try again');
    }
  };

  const dismissInsight = (insightId: string) => {
    setInsights(prev => prev.filter(insight => insight.id !== insightId));
    toast.success('Insight dismissed');
  };

  const getStatusColor = () => {
    switch (aiStatus) {
      case 'ready': return 'text-green-600 bg-green-50 border-green-200';
      case 'error': return 'text-red-600 bg-red-50 border-red-200';
      case 'loading': return 'text-blue-600 bg-blue-50 border-blue-200';
      default: return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  const priorityInsights = insights.filter(i => i.priority === 'high');
  const actionableInsights = insights.filter(i => i.actionable);

  return (
    <div className="space-y-6">
      {/* AI Status Header */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-gradient-to-r from-purple-100 to-blue-100 rounded-lg">
                <Brain className="w-6 h-6 text-purple-600" />
              </div>
              <div>
                <CardTitle className="flex items-center space-x-2">
                  <span>AI Assistant</span>
                  <Badge className={getStatusColor()}>
                    {aiStatus === 'ready' && <><Activity className="w-3 h-3 mr-1" />Ready</>}
                    {aiStatus === 'loading' && <><Activity className="w-3 h-3 mr-1 animate-pulse" />Initializing</>}
                    {aiStatus === 'error' && <><AlertTriangle className="w-3 h-3 mr-1" />Limited</>}
                  </Badge>
                </CardTitle>
                <CardDescription>
                  Powered by machine learning and behavioral analysis
                </CardDescription>
              </div>
            </div>
            
            <div className="flex space-x-2">
              <Button
                variant="outline"
                size="sm"
                onClick={handleVoiceCommand}
                disabled={isAnalyzing}
                className={isListening ? 'bg-red-50 border-red-200 text-red-600' : ''}
              >
                {isListening ? <Mic className="w-4 h-4 animate-pulse" /> : <MicOff className="w-4 h-4" />}
                {isListening ? 'Listening...' : 'Voice'}
              </Button>
              
              <Button
                variant="outline"
                size="sm"
                onClick={handleRunAnalysis}
                disabled={isAnalyzing}
              >
                <Sparkles className="w-4 h-4 mr-1" />
                {isAnalyzing ? 'Analyzing...' : 'Analyze'}
              </Button>
            </div>
          </div>
          
          {/* Voice Command Display */}
          {voiceCommand && (
            <div className="mt-3 p-3 bg-purple-50 border border-purple-200 rounded-lg">
              <div className="flex items-center space-x-2">
                <Mic className="w-4 h-4 text-purple-600" />
                <span className="text-sm text-purple-800">{voiceCommand}</span>
              </div>
            </div>
          )}
          
          {/* Analysis Progress */}
          {isAnalyzing && (
            <div className="mt-3 space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">Running AI analysis...</span>
                <span className="text-gray-600">{analysisProgress}%</span>
              </div>
              <Progress value={analysisProgress} className="h-2" />
            </div>
          )}
        </CardHeader>
      </Card>

      {/* AI Insights */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Eye className="w-5 h-5 text-blue-600" />
            <span>Smart Insights</span>
            <Badge variant="secondary">{insights.length}</Badge>
          </CardTitle>
          <CardDescription>
            AI-powered analysis of your spending patterns and behaviors
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="all" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="all">All Insights ({insights.length})</TabsTrigger>
              <TabsTrigger value="priority">Priority ({priorityInsights.length})</TabsTrigger>
              <TabsTrigger value="actionable">Actionable ({actionableInsights.length})</TabsTrigger>
            </TabsList>
            
            <TabsContent value="all">
              <ScrollArea className="h-96">
                <div className="space-y-3">
                  {insights.length === 0 ? (
                    <div className="text-center py-8 text-gray-500">
                      <Brain className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                      <p>No insights available yet</p>
                      <p className="text-sm">Run an analysis to get started</p>
                    </div>
                  ) : (
                    insights.map((insight) => (
                      <div
                        key={insight.id}
                        className={`p-4 rounded-lg border ${getInsightColor(insight.priority)}`}
                      >
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center space-x-2 mb-2">
                              <span className="text-lg">{getInsightIcon(insight.type)}</span>
                              <h4 className="font-medium">{insight.title}</h4>
                              <Badge variant="outline" className="text-xs">
                                {formatConfidence(insight.confidence)}
                              </Badge>
                            </div>
                            <p className="text-sm mb-2">{insight.description}</p>
                            <div className="flex items-center space-x-4 text-xs">
                              <span>Type: {insight.type}</span>
                              <span>Priority: {insight.priority}</span>
                              {insight.amount && <span>Amount: ${insight.amount}</span>}
                            </div>
                          </div>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => dismissInsight(insight.id)}
                            className="ml-2"
                          >
                            ×
                          </Button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </ScrollArea>
            </TabsContent>
            
            <TabsContent value="priority">
              <ScrollArea className="h-96">
                <div className="space-y-3">
                  {priorityInsights.map((insight) => (
                    <div
                      key={insight.id}
                      className={`p-4 rounded-lg border ${getInsightColor(insight.priority)}`}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-2">
                            <span className="text-lg">{getInsightIcon(insight.type)}</span>
                            <h4 className="font-medium">{insight.title}</h4>
                            <Badge variant="outline" className="text-xs">
                              High Priority
                            </Badge>
                          </div>
                          <p className="text-sm mb-2">{insight.description}</p>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => dismissInsight(insight.id)}
                        >
                          ×
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </TabsContent>
            
            <TabsContent value="actionable">
              <ScrollArea className="h-96">
                <div className="space-y-3">
                  {actionableInsights.map((insight) => (
                    <div
                      key={insight.id}
                      className={`p-4 rounded-lg border ${getInsightColor(insight.priority)}`}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-2">
                            <span className="text-lg">{getInsightIcon(insight.type)}</span>
                            <h4 className="font-medium">{insight.title}</h4>
                            <Badge variant="outline" className="text-xs">
                              Actionable
                            </Badge>
                          </div>
                          <p className="text-sm mb-3">{insight.description}</p>
                          <Button size="sm" variant="outline">
                            <Lightbulb className="w-3 h-3 mr-1" />
                            Take Action
                          </Button>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => dismissInsight(insight.id)}
                        >
                          ×
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* AI Capabilities */}
      <div className="grid md:grid-cols-3 gap-4">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2 text-sm">
              <Shield className="w-4 h-4 text-green-600" />
              <span>Fraud Detection</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Real-time Analysis</span>
                <CheckCircle className="w-4 h-4 text-green-600" />
              </div>
              <div className="flex justify-between text-sm">
                <span>Behavioral Learning</span>
                <CheckCircle className="w-4 h-4 text-green-600" />
              </div>
              <div className="flex justify-between text-sm">
                <span>Risk Scoring</span>
                <CheckCircle className="w-4 h-4 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2 text-sm">
              <TrendingUp className="w-4 h-4 text-blue-600" />
              <span>Smart Analytics</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Spending Patterns</span>
                <CheckCircle className="w-4 h-4 text-blue-600" />
              </div>
              <div className="flex justify-between text-sm">
                <span>Budget Optimization</span>
                <CheckCircle className="w-4 h-4 text-blue-600" />
              </div>
              <div className="flex justify-between text-sm">
                <span>Trend Prediction</span>
                <CheckCircle className="w-4 h-4 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2 text-sm">
              <Zap className="w-4 h-4 text-purple-600" />
              <span>Voice Commands</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Natural Language</span>
                <CheckCircle className="w-4 h-4 text-purple-600" />
              </div>
              <div className="flex justify-between text-sm">
                <span>Intent Recognition</span>
                <CheckCircle className="w-4 h-4 text-purple-600" />
              </div>
              <div className="flex justify-between text-sm">
                <span>Context Awareness</span>
                <CheckCircle className="w-4 h-4 text-purple-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}