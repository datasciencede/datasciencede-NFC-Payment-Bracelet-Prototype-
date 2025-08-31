import React, { useState, useEffect } from "react";
import { Button } from "./components/ui/button";
import { Badge } from "./components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./components/ui/tabs";
import { Avatar, AvatarFallback } from "./components/ui/avatar";
import { LandingPage } from "./components/LandingPage";
import { Dashboard } from "./components/Dashboard";
import { PaymentInterface } from "./components/PaymentInterface";
import { TransactionHistory } from "./components/TransactionHistory";
import { DeviceSettings } from "./components/DeviceSettings";
import { AuthModal } from "./components/AuthModal";
import { AIAssistant } from "./components/AIAssistant";
import { tappayConfig, generateDemoWallet } from "./utils/tappay-config";
import { NfcIcon, Wallet, CreditCard, Settings, History, LogOut, Brain } from "lucide-react";

// TapPay Bracelet Demo Application
// Built for hackathon presentation - runs in full demo mode

interface User {
  name: string;
  email: string;
  wallet: string;
  avatar?: string;
  provider: string;
}

export default function App() {
  const [currentView, setCurrentView] = useState("landing");
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [accessToken, setAccessToken] = useState("");
  const [isDemoMode, setIsDemoMode] = useState(false);

  const handleAuthModalOpen = () => {
    setShowAuthModal(true);
  };

  const handleQuickStart = () => {
    // Create instant demo user without authentication
    const quickDemoUser: User = {
      name: "Demo User",
      email: "demo@tappay.com",
      wallet: generateDemoWallet(),
      provider: "quick-demo",
    };

    setUser(quickDemoUser);
    setAccessToken('quick_demo_token_' + Date.now());
    setIsAuthenticated(true);
    setIsDemoMode(true);
    setCurrentView("payment"); // Go directly to payment interface for quick demo
  };

  const handleAuth = async (userData: any) => {
    try {
      // Create demo user based on auth method
      let demoUser: User;
      
      if (userData.provider === "google") {
        demoUser = {
          name: userData.name || "Google User",
          email: userData.email || "user@gmail.com",
          wallet: generateDemoWallet(),
          avatar: userData.avatar,
          provider: "google",
        };
      } else {
        // Handle email/phone demo auth
        demoUser = {
          name: userData.name || "Demo User",
          email: userData.email || userData.phone || "demo@tappay.com",
          wallet: generateDemoWallet(),
          avatar: undefined,
          provider: userData.provider || "demo",
        };
      }

      // Store user data in localStorage for persistence
      try {
        localStorage.setItem('tappay_user', JSON.stringify(demoUser));
        localStorage.setItem('tappay_access_token', 'demo_token_' + Date.now());
      } catch (e) {
        console.log("localStorage not available, using session storage");
      }

      setUser(demoUser);
      setAccessToken('demo_token_' + Date.now());
      setIsAuthenticated(true);
      setIsDemoMode(false);
      setCurrentView("dashboard");
      setShowAuthModal(false);
    } catch (error) {
      console.error("Authentication error:", error);
      
      // Even if there's an error, still allow demo access
      const fallbackUser: User = {
        name: "Demo User",
        email: "demo@tappay.com",
        wallet: generateDemoWallet(),
        provider: "demo",
      };
      
      setUser(fallbackUser);
      setIsAuthenticated(true);
      setIsDemoMode(false);
      setCurrentView("dashboard");
      setShowAuthModal(false);
    }
  };

  const handleLogout = () => {
    // Clear storage
    try {
      localStorage.removeItem('tappay_user');
      localStorage.removeItem('tappay_access_token');
    } catch (e) {
      console.log("localStorage not available");
    }
    
    setIsAuthenticated(false);
    setUser(null);
    setAccessToken("");
    setIsDemoMode(false);
    setCurrentView("landing");
  };

  const handleNavigate = (view: string) => {
    setCurrentView(view);
  };

  // Check for existing session on app load
  useEffect(() => {
    const checkLocalSession = () => {
      try {
        const storedUser = localStorage.getItem('tappay_user');
        const storedToken = localStorage.getItem('tappay_access_token');
        
        if (storedUser && storedToken) {
          const userData = JSON.parse(storedUser);
          setUser(userData);
          setAccessToken(storedToken);
          setIsAuthenticated(true);
          setIsDemoMode(false);
          setCurrentView("dashboard");
        }
      } catch (error) {
        console.log("No existing session found or localStorage unavailable");
        // Clear corrupted data if possible
        try {
          localStorage.removeItem('tappay_user');
          localStorage.removeItem('tappay_access_token');
        } catch (e) {
          // Ignore if localStorage is not available
        }
      }
    };

    checkLocalSession();
  }, []);

  if (!isAuthenticated) {
    return (
      <>
        <LandingPage 
          onAuth={handleAuthModalOpen} 
          onQuickStart={handleQuickStart}
        />
        <AuthModal
          isOpen={showAuthModal}
          onClose={() => setShowAuthModal(false)}
          onAuth={handleAuth}
        />
      </>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md border-b sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center">
                <NfcIcon className="w-4 h-4 text-white" />
              </div>
              <span className="font-semibold text-xl">{tappayConfig.appName}</span>
              <Badge variant="outline" className="text-xs bg-yellow-100 text-yellow-800">
                {tappayConfig.mode.toUpperCase()}
              </Badge>
              {isDemoMode && (
                <Badge variant="outline" className="text-xs bg-green-100 text-green-800">
                  QUICK DEMO
                </Badge>
              )}
            </div>

            <div className="flex items-center space-x-4">
              <Badge variant="secondary" className="bg-green-100 text-green-800">
                <div className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></div>
                Connected
              </Badge>

              <div className="flex items-center space-x-2">
                <Avatar className="w-8 h-8">
                  <AvatarFallback className="bg-blue-100 text-blue-800">
                    {user?.name?.split(" ").map((n) => n[0]).join("") || "U"}
                  </AvatarFallback>
                </Avatar>
                <span className="text-sm">{user?.name}</span>
              </div>

              <Button variant="ghost" size="sm" onClick={handleLogout} title="Logout">
                <LogOut className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Demo Mode Banner */}
      {isDemoMode && (
        <div className="bg-gradient-to-r from-green-500 to-emerald-600 text-white text-center py-2 text-sm">
          <div className="container mx-auto px-4">
            🚀 <strong>Quick Demo Mode:</strong> Experience TapPay instantly! Want full features? 
            <Button 
              variant="link" 
              size="sm" 
              onClick={handleLogout}
              className="text-white underline hover:text-green-100 ml-1"
            >
              Sign up here
            </Button>
          </div>
        </div>
      )}

      {/* Navigation */}
      <div className="container mx-auto px-4 py-6">
        <Tabs value={currentView} onValueChange={setCurrentView} className="w-full">
          <TabsList className="grid w-full grid-cols-5 mb-6">
            <TabsTrigger value="dashboard" className="flex items-center space-x-2">
              <Wallet className="w-4 h-4" />
              <span>Dashboard</span>
            </TabsTrigger>
            <TabsTrigger value="payment" className="flex items-center space-x-2">
              <CreditCard className="w-4 h-4" />
              <span>Pay</span>
            </TabsTrigger>
            <TabsTrigger value="ai" className="flex items-center space-x-2">
              <Brain className="w-4 h-4" />
              <span>AI</span>
            </TabsTrigger>
            <TabsTrigger value="history" className="flex items-center space-x-2">
              <History className="w-4 h-4" />
              <span>History</span>
            </TabsTrigger>
            <TabsTrigger value="settings" className="flex items-center space-x-2">
              <Settings className="w-4 h-4" />
              <span>Settings</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="dashboard">
            <Dashboard
              user={user}
              accessToken={accessToken || "demo_token"}
              onNavigate={handleNavigate}
            />
          </TabsContent>

          <TabsContent value="payment">
            <PaymentInterface
              user={user}
              accessToken={accessToken || "demo_token"}
            />
          </TabsContent>

          <TabsContent value="ai">
            <AIAssistant
              user={user}
              accessToken={accessToken || "demo_token"}
            />
          </TabsContent>

          <TabsContent value="history">
            <TransactionHistory
              user={user}
              accessToken={accessToken || "demo_token"}
            />
          </TabsContent>

          <TabsContent value="settings">
            <DeviceSettings
              user={user}
              accessToken={accessToken || "demo_token"}
            />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}