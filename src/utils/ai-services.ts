// TapPay AI Services
// Simulates real AI API integrations for hackathon demo

export interface AIInsight {
  id: string;
  type: 'spending' | 'fraud' | 'suggestion' | 'budget' | 'security';
  title: string;
  description: string;
  confidence: number;
  actionable: boolean;
  priority: 'low' | 'medium' | 'high';
  category?: string;
  amount?: number;
  timestamp: Date;
}

export interface FraudAnalysis {
  riskScore: number;
  factors: string[];
  recommendation: 'approve' | 'review' | 'decline';
  confidence: number;
  reasoning: string;
}

export interface SpendingPrediction {
  category: string;
  predictedAmount: number;
  confidence: number;
  timeframe: string;
  trend: 'increasing' | 'decreasing' | 'stable';
}

export interface SmartSuggestion {
  type: 'merchant' | 'amount' | 'category' | 'timing';
  suggestion: string;
  confidence: number;
  reasoning: string;
}

// Mock AI API endpoints
class TapPayAIService {
  private apiKey = "tappay_ai_demo_key_2024";
  private baseUrl = "https://api.tappay-ai.com/v1";

  // Simulate API delay
  private async simulateDelay(ms: number = 800): Promise<void> {
    await new Promise(resolve => setTimeout(resolve, ms));
  }

  // Fraud Detection AI
  async analyzeFraudRisk(transaction: {
    amount: number;
    merchant: string;
    location?: string;
    time?: Date;
    userHistory?: any[];
  }): Promise<FraudAnalysis> {
    await this.simulateDelay(1200);

    // Simulate AI analysis
    const riskFactors = [];
    let riskScore = 0;

    // Amount analysis
    if (transaction.amount > 500) {
      riskFactors.push("High transaction amount");
      riskScore += 30;
    } else if (transaction.amount > 100) {
      riskScore += 10;
    }

    // Time analysis
    const hour = transaction.time?.getHours() || new Date().getHours();
    if (hour < 6 || hour > 22) {
      riskFactors.push("Unusual transaction time");
      riskScore += 25;
    }

    // Location analysis (simulated)
    if (transaction.location && Math.random() > 0.8) {
      riskFactors.push("New geographic location");
      riskScore += 20;
    }

    // Merchant analysis
    const suspiciousMerchants = ['Unknown Terminal', 'Cash Advance', 'ATM Withdrawal'];
    if (suspiciousMerchants.some(merchant => transaction.merchant.includes(merchant))) {
      riskFactors.push("High-risk merchant category");
      riskScore += 35;
    }

    // Add random variation for demo
    riskScore += Math.random() * 15;

    let recommendation: 'approve' | 'review' | 'decline' = 'approve';
    if (riskScore > 60) recommendation = 'decline';
    else if (riskScore > 35) recommendation = 'review';

    const confidence = Math.min(95, 75 + Math.random() * 20);

    return {
      riskScore: Math.min(100, Math.round(riskScore)),
      factors: riskFactors,
      recommendation,
      confidence: Math.round(confidence),
      reasoning: this.generateFraudReasoning(riskScore, riskFactors)
    };
  }

  // Smart Spending Analytics
  async analyzeSpendingPatterns(transactions: any[]): Promise<AIInsight[]> {
    await this.simulateDelay(1000);

    const insights: AIInsight[] = [];
    const categories = ['Food & Dining', 'Transportation', 'Shopping', 'Entertainment', 'Utilities'];
    
    // Generate spending insights
    categories.forEach((category, index) => {
      const baseAmount = 150 + (index * 75) + (Math.random() * 100);
      const trend = Math.random() > 0.5 ? 'increasing' : 'decreasing';
      
      insights.push({
        id: `insight_${category.toLowerCase().replace(/\s/g, '_')}_${Date.now()}`,
        type: 'spending',
        title: `${category} Analysis`,
        description: `Your ${category.toLowerCase()} spending is ${trend}. Average: $${baseAmount.toFixed(0)}/month`,
        confidence: Math.round(80 + Math.random() * 15),
        actionable: true,
        priority: trend === 'increasing' ? 'medium' : 'low',
        category,
        amount: baseAmount,
        timestamp: new Date()
      });
    });

    // Budget recommendations
    insights.push({
      id: `budget_recommendation_${Date.now()}`,
      type: 'budget',
      title: 'Budget Optimization Opportunity',
      description: 'You could save $127/month by optimizing your dining and entertainment expenses',
      confidence: 87,
      actionable: true,
      priority: 'high',
      amount: 127,
      timestamp: new Date()
    });

    return insights;
  }

  // Predictive Payment Suggestions
  async getPredictivePayments(userContext: {
    location?: string;
    time?: Date;
    recentTransactions?: any[];
  }): Promise<SmartSuggestion[]> {
    await this.simulateDelay(600);

    const suggestions: SmartSuggestion[] = [];
    const currentHour = userContext.time?.getHours() || new Date().getHours();

    // Time-based suggestions
    if (currentHour >= 7 && currentHour <= 10) {
      suggestions.push({
        type: 'merchant',
        suggestion: 'Starbucks Coffee',
        confidence: 85,
        reasoning: 'Based on your morning routine patterns'
      });
    } else if (currentHour >= 12 && currentHour <= 14) {
      suggestions.push({
        type: 'merchant',
        suggestion: 'Subway or similar lunch spot',
        confidence: 78,
        reasoning: 'Lunch time prediction from your habits'
      });
    }

    // Amount predictions
    suggestions.push({
      type: 'amount',
      suggestion: '$' + (8.50 + Math.random() * 15).toFixed(2),
      confidence: 72,
      reasoning: 'Average amount for this merchant category'
    });

    // Location-based suggestions
    if (userContext.location) {
      suggestions.push({
        type: 'merchant',
        suggestion: 'Nearby popular merchant',
        confidence: 65,
        reasoning: 'Popular choice in your current area'
      });
    }

    return suggestions;
  }

  // Smart Transaction Categorization
  async categorizeTransaction(transaction: {
    merchant: string;
    amount: number;
    description?: string;
  }): Promise<{
    category: string;
    subcategory: string;
    confidence: number;
    suggestedTags: string[];
  }> {
    await this.simulateDelay(400);

    const merchant = transaction.merchant.toLowerCase();
    let category = 'Other';
    let subcategory = 'General';
    let confidence = 70;
    const suggestedTags: string[] = [];

    // AI categorization logic
    if (merchant.includes('starbucks') || merchant.includes('coffee') || merchant.includes('cafe')) {
      category = 'Food & Dining';
      subcategory = 'Coffee & Cafes';
      confidence = 95;
      suggestedTags.push('coffee', 'beverages');
    } else if (merchant.includes('uber') || merchant.includes('lyft') || merchant.includes('taxi')) {
      category = 'Transportation';
      subcategory = 'Rideshare';
      confidence = 92;
      suggestedTags.push('rideshare', 'transport');
    } else if (merchant.includes('amazon') || merchant.includes('walmart') || merchant.includes('target')) {
      category = 'Shopping';
      subcategory = 'Online/Retail';
      confidence = 88;
      suggestedTags.push('retail', 'shopping');
    } else if (merchant.includes('netflix') || merchant.includes('spotify') || merchant.includes('cinema')) {
      category = 'Entertainment';
      subcategory = 'Streaming & Media';
      confidence = 90;
      suggestedTags.push('entertainment', 'subscription');
    } else if (merchant.includes('gas') || merchant.includes('shell') || merchant.includes('exxon')) {
      category = 'Transportation';
      subcategory = 'Gas & Fuel';
      confidence = 94;
      suggestedTags.push('fuel', 'gas');
    }

    // Add confidence boost for exact matches
    if (confidence > 85) {
      confidence = Math.min(98, confidence + Math.random() * 8);
    }

    return {
      category,
      subcategory,
      confidence: Math.round(confidence),
      suggestedTags
    };
  }

  // Voice Command Processing (Simulated)
  async processVoiceCommand(audioData: string): Promise<{
    intent: string;
    entities: Record<string, any>;
    confidence: number;
    response: string;
  }> {
    await this.simulateDelay(800);

    // Simulate voice processing
    const commands = [
      { intent: 'pay', response: 'Initiating payment process...' },
      { intent: 'balance', response: 'Your current balance is $1,247.83' },
      { intent: 'history', response: 'Showing your recent transactions...' },
      { intent: 'help', response: 'I can help you with payments, balance checks, and transaction history.' }
    ];

    const randomCommand = commands[Math.floor(Math.random() * commands.length)];

    return {
      intent: randomCommand.intent,
      entities: { amount: 25.50, merchant: 'Starbucks' },
      confidence: Math.round(85 + Math.random() * 10),
      response: randomCommand.response
    };
  }

  // Smart Budget Assistant
  async getBudgetInsights(spendingData: any[]): Promise<{
    monthlyBudgetSuggestion: number;
    categoryAllocations: Record<string, number>;
    savingsOpportunities: string[];
    riskAreas: string[];
  }> {
    await this.simulateDelay(1500);

    return {
      monthlyBudgetSuggestion: 2850,
      categoryAllocations: {
        'Food & Dining': 600,
        'Transportation': 400,
        'Shopping': 500,
        'Entertainment': 300,
        'Utilities': 350,
        'Other': 200,
        'Savings': 500
      },
      savingsOpportunities: [
        'Reduce dining out by 20% to save $120/month',
        'Switch to annual subscriptions for 15% savings',
        'Use cashback credit cards for recurring expenses'
      ],
      riskAreas: [
        'Entertainment spending increased 35% this month',
        'Impulse purchases detected in shopping category'
      ]
    };
  }

  // Generate fraud reasoning
  private generateFraudReasoning(riskScore: number, factors: string[]): string {
    if (riskScore < 20) {
      return "Transaction appears normal based on your spending patterns and behavior.";
    } else if (riskScore < 40) {
      return `Low risk detected. Factors: ${factors.join(', ')}. Transaction likely legitimate.`;
    } else if (riskScore < 70) {
      return `Moderate risk detected. Factors: ${factors.join(', ')}. Recommend additional verification.`;
    } else {
      return `High risk detected. Multiple risk factors: ${factors.join(', ')}. Recommend declining or manual review.`;
    }
  }

  // Health check for AI services
  async healthCheck(): Promise<{ status: string; latency: number; services: string[] }> {
    const start = Date.now();
    await this.simulateDelay(200);
    const latency = Date.now() - start;

    return {
      status: 'operational',
      latency,
      services: [
        'fraud-detection',
        'spending-analytics',
        'predictive-payments',
        'transaction-categorization',
        'voice-processing',
        'budget-assistant'
      ]
    };
  }
}

// Singleton instance
export const aiService = new TapPayAIService();

// Utility functions for AI integration
export const formatConfidence = (confidence: number): string => {
  if (confidence >= 90) return 'Very High';
  if (confidence >= 80) return 'High';
  if (confidence >= 70) return 'Medium';
  if (confidence >= 60) return 'Moderate';
  return 'Low';
};

export const getInsightIcon = (type: AIInsight['type']): string => {
  switch (type) {
    case 'spending': return '📊';
    case 'fraud': return '🛡️';
    case 'suggestion': return '💡';
    case 'budget': return '💰';
    case 'security': return '🔒';
    default: return '🤖';
  }
};

export const getInsightColor = (priority: AIInsight['priority']): string => {
  switch (priority) {
    case 'high': return 'text-red-600 bg-red-50 border-red-200';
    case 'medium': return 'text-yellow-600 bg-yellow-50 border-yellow-200';
    case 'low': return 'text-blue-600 bg-blue-50 border-blue-200';
    default: return 'text-gray-600 bg-gray-50 border-gray-200';
  }
};

// Demo data for AI insights
export const generateDemoInsights = (): AIInsight[] => {
  return [
    {
      id: 'demo_insight_1',
      type: 'spending',
      title: 'Coffee Spending Trend',
      description: 'Your coffee expenses increased 23% this month. Consider setting a monthly coffee budget.',
      confidence: 89,
      actionable: true,
      priority: 'medium',
      category: 'Food & Dining',
      amount: 67.50,
      timestamp: new Date()
    },
    {
      id: 'demo_insight_2',
      type: 'fraud',
      title: 'Security Alert Cleared',
      description: 'Recent large transaction was verified as legitimate through behavioral analysis.',
      confidence: 96,
      actionable: false,
      priority: 'low',
      category: 'Security',
      timestamp: new Date()
    },
    {
      id: 'demo_insight_3',
      type: 'suggestion',
      title: 'Smart Savings Opportunity',
      description: 'Switch to annual subscriptions for streaming services to save $156/year.',
      confidence: 84,
      actionable: true,
      priority: 'high',
      amount: 156,
      timestamp: new Date()
    }
  ];
};