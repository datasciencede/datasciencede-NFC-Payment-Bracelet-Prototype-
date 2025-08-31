import React from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { 
  NfcIcon, 
  Shield, 
  Zap, 
  Smartphone, 
  CreditCard, 
  Globe, 
  CheckCircle,
  ArrowRight,
  Star,
  Users,
  Wallet,
  Clock,
  Play,
  Brain,
  Mic,
  Eye,
  Lightbulb,
  Activity,
  Sparkles
} from 'lucide-react';

interface LandingPageProps {
  onAuth: () => void;
  onQuickStart: () => void;
}

export function LandingPage({ onAuth, onQuickStart }: LandingPageProps) {
  const features = [
    {
      icon: <NfcIcon className="w-6 h-6" />,
      title: "Contactless Payments",
      description: "Tap to pay anywhere with NFC technology"
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: "Secure Transactions",
      description: "Military-grade encryption for every payment"
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: "Lightning Fast",
      description: "Complete transactions in under 2 seconds"
    },
    {
      icon: <Brain className="w-6 h-6" />,
      title: "AI Intelligence",
      description: "Smart fraud detection and spending insights"
    }
  ];

  const benefits = [
    "50% lower transaction fees compared to traditional cards",
    "Works with all NFC-enabled payment terminals",
    "Waterproof and durable design",
    "30-day battery life with fast charging",
    "Real-time spending notifications",
    "Multi-currency support"
  ];

  const stats = [
    { icon: <Users className="w-5 h-5" />, label: "Active Users", value: "10,000+" },
    { icon: <Zap className="w-5 h-5" />, label: "Transactions", value: "500K+" },
    { icon: <Clock className="w-5 h-5" />, label: "Avg Speed", value: "1.8s" },
    { icon: <Wallet className="w-5 h-5" />, label: "Fees Saved", value: "$2M+" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center">
              <NfcIcon className="w-8 h-8 text-white" />
            </div>
          </div>
          
          <h1 className="text-4xl md:text-6xl mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            TapPay Bracelet
          </h1>
          
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            The future of contactless payments is here. AI-powered security, voice commands, and smart insights - all with just a tap of your wrist.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <Button 
              size="lg" 
              onClick={onAuth}
              className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
            >
              Get Started Free
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              onClick={onQuickStart}
              className="border-blue-300 text-blue-600 hover:bg-blue-50 hover:border-blue-400"
            >
              <Play className="w-4 h-4 mr-2" />
              Try Demo Now
            </Button>
          </div>

          <div className="flex justify-center items-center space-x-4 text-sm text-gray-500">
            <div className="flex items-center">
              <Star className="w-4 h-4 text-yellow-500 mr-1" />
              <span>4.9/5 Rating</span>
            </div>
            <span>•</span>
            <span>10,000+ Users</span>
            <span>•</span>
            <span>99.9% Uptime</span>
          </div>

          <div className="flex justify-center mt-4">
            <div className="text-xs text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
              <span className="text-blue-600">Get Started Free:</span> Full authentication • 
              <span className="text-green-600 ml-1">Try Demo:</span> Instant access
            </div>
          </div>
        </div>

        {/* Bracelet Mockup */}
        <div className="flex justify-center mb-16">
          <div className="relative">
            <div className="w-64 h-64 bg-gradient-to-br from-gray-800 to-gray-900 rounded-full flex items-center justify-center shadow-2xl">
              <div className="w-48 h-48 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                <div className="w-32 h-32 bg-black rounded-full flex items-center justify-center">
                  <NfcIcon className="w-12 h-12 text-white animate-pulse" />
                </div>
              </div>
            </div>
            
            {/* Animated rings */}
            <div className="absolute inset-0 rounded-full border-2 border-blue-300 animate-ping opacity-20"></div>
            <div className="absolute inset-4 rounded-full border-2 border-purple-300 animate-ping opacity-30" style={{ animationDelay: '0.5s' }}></div>
          </div>
        </div>

        {/* Quick Demo CTA */}
        <div className="text-center mb-16">
          <Card className="max-w-md mx-auto p-6 border-2 border-dashed border-green-200 hover:border-green-400 transition-colors cursor-pointer" onClick={onQuickStart}>
            <div className="flex items-center justify-center space-x-3 mb-4">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                <Play className="w-6 h-6 text-green-600" />
              </div>
              <div className="text-left">
                <h3 className="font-medium">Instant Demo Access</h3>
                <p className="text-sm text-gray-600">Experience TapPay in under 30 seconds</p>
              </div>
            </div>
            <Button className="w-full bg-green-600 hover:bg-green-700" onClick={onQuickStart}>
              Try Demo Now
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Card>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, index) => (
            <div key={index} className="text-center p-4 bg-white rounded-xl shadow-sm">
              <div className="flex justify-center mb-2 text-blue-600">
                {stat.icon}
              </div>
              <div className="text-2xl mb-1">{stat.value}</div>
              <div className="text-sm text-gray-600">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {features.map((feature, index) => (
            <Card key={index} className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex justify-center mb-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-100 to-purple-100 rounded-lg flex items-center justify-center text-blue-600">
                    {feature.icon}
                  </div>
                </div>
                <CardTitle className="text-lg">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>{feature.description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Benefits Section */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <h2 className="text-3xl mb-6">Why Choose TapPay Bracelet?</h2>
            <div className="space-y-4">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">{benefit}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <Card className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3>Transaction Fees</h3>
                <Badge variant="secondary" className="bg-green-100 text-green-800">
                  50% Less
                </Badge>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Traditional Cards</span>
                  <span>2.9%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-red-500 h-2 rounded-full w-full"></div>
                </div>
                <div className="flex justify-between text-sm">
                  <span>TapPay Bracelet</span>
                  <span>1.4%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-green-500 h-2 rounded-full w-1/2"></div>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <h3 className="mb-4">Payment Speed</h3>
              <div className="flex items-center space-x-4">
                <div className="text-center">
                  <div className="text-2xl text-blue-600 mb-1">1.8s</div>
                  <div className="text-sm text-gray-500">Average time</div>
                </div>
                <div className="flex-1">
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-blue-500 h-2 rounded-full w-1/4 animate-pulse"></div>
                  </div>
                </div>
                <Zap className="w-5 h-5 text-yellow-500" />
              </div>
            </Card>
          </div>
        </div>

        {/* AI Features Section */}
        <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-2xl p-8 mb-16 border border-purple-200">
          <div className="text-center mb-8">
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full flex items-center justify-center">
                <Brain className="w-8 h-8 text-white" />
              </div>
            </div>
            <h2 className="text-3xl mb-4">AI-Powered Intelligence</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Advanced machine learning algorithms enhance security, predict spending patterns, and provide personalized insights.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <Card className="text-center hover:shadow-lg transition-all border-purple-200">
              <CardHeader>
                <div className="flex justify-center mb-3">
                  <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                    <Shield className="w-6 h-6 text-red-600" />
                  </div>
                </div>
                <CardTitle className="text-lg">Fraud Detection</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>Real-time AI analysis identifies suspicious patterns with 97% accuracy</CardDescription>
                <Badge variant="secondary" className="mt-2 bg-red-100 text-red-800">99.7% Accuracy</Badge>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-all border-purple-200">
              <CardHeader>
                <div className="flex justify-center mb-3">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                    <Mic className="w-6 h-6 text-blue-600" />
                  </div>
                </div>
                <CardTitle className="text-lg">Voice Commands</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>Natural language processing for hands-free payment control</CardDescription>
                <Badge variant="secondary" className="mt-2 bg-blue-100 text-blue-800">Multi-language</Badge>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-all border-purple-200">
              <CardHeader>
                <div className="flex justify-center mb-3">
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                    <Eye className="w-6 h-6 text-green-600" />
                  </div>
                </div>
                <CardTitle className="text-lg">Smart Analytics</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>AI-powered spending insights and budget optimization recommendations</CardDescription>
                <Badge variant="secondary" className="mt-2 bg-green-100 text-green-800">Personalized</Badge>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-all border-purple-200">
              <CardHeader>
                <div className="flex justify-center mb-3">
                  <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                    <Lightbulb className="w-6 h-6 text-yellow-600" />
                  </div>
                </div>
                <CardTitle className="text-lg">Predictive AI</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>Machine learning predicts merchants and amounts based on your habits</CardDescription>
                <Badge variant="secondary" className="mt-2 bg-yellow-100 text-yellow-800">85% Accurate</Badge>
              </CardContent>
            </Card>
          </div>

          <div className="bg-white/60 rounded-xl p-6 border border-purple-200">
            <div className="flex items-center justify-center space-x-6 text-sm">
              <div className="flex items-center space-x-2">
                <Brain className="w-4 h-4 text-purple-600" />
                <span>Neural Networks</span>
              </div>
              <div className="flex items-center space-x-2">
                <Activity className="w-4 h-4 text-blue-600" />
                <span>Real-time Processing</span>
              </div>
              <div className="flex items-center space-x-2">
                <Sparkles className="w-4 h-4 text-yellow-600" />
                <span>Continuous Learning</span>
              </div>
            </div>
          </div>
        </div>

        {/* Security Section */}
        <div className="bg-white rounded-2xl p-8 mb-16 shadow-sm">
          <div className="text-center mb-8">
            <h2 className="text-3xl mb-4">Bank-Level Security</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Your payments are protected by the same security standards used by major financial institutions.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="mb-2">256-bit Encryption</h3>
              <p className="text-sm text-gray-600">Military-grade encryption protects all transactions</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Globe className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="mb-2">Web3.auth.in</h3>
              <p className="text-sm text-gray-600">Secure blockchain authentication and wallet integration</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <CreditCard className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="mb-2">PCI Compliant</h3>
              <p className="text-sm text-gray-600">Meets all payment card industry security standards</p>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center p-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl text-white">
          <h2 className="text-3xl mb-4">Ready to revolutionize your payments?</h2>
          <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
            Join thousands of users who have already made the switch to contactless bracelet payments.
          </p>
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                variant="secondary"
                onClick={onAuth}
                className="bg-white text-blue-600 hover:bg-gray-100"
              >
                Sign Up Free
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
              <Button 
                size="lg" 
                variant="outline"
                onClick={onQuickStart}
                className="border-white text-white hover:bg-white hover:text-blue-600"
              >
                <Play className="w-4 h-4 mr-2" />
                Try Demo First
              </Button>
            </div>
            <div className="text-sm text-blue-100">
              ✓ No monthly fees  ✓ 30-day free trial  ✓ Cancel anytime
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}