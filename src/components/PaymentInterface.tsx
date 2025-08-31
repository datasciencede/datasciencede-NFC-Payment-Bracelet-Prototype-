import React, { useState, useEffect } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import {
  tappayConfig,
  generateTransactionId,
  simulatePaymentDelay,
} from "../utils/tappay-config";
import {
  aiService,
  FraudAnalysis,
  SmartSuggestion,
} from "../utils/ai-services";
import { toast } from "sonner@2.0.3";
import {
  NfcIcon,
  CreditCard,
  CheckCircle,
  Zap,
  Smartphone,
  Wifi,
  Shield,
  Clock,
  DollarSign,
  Scan,
  Vibrate,
  Volume2,
  Hand,
  MapPin,
  QrCode,
  X,
  Brain,
  Mic,
  MicOff,
  AlertTriangle,
  Lightbulb,
  Activity,
  Copy,
  MessageCircle,
  Mail,
  Share2,
} from "lucide-react";

interface PaymentInterfaceProps {
  user: any;
  accessToken: string;
}

export function PaymentInterface({
  user,
  accessToken,
}: PaymentInterfaceProps) {
  const [paymentState, setPaymentState] = useState("ready");
  const [amount, setAmount] = useState("");
  const [merchant, setMerchant] = useState("");
  const [scanProgress, setScanProgress] = useState(0);
  const [tapAnimation, setTapAnimation] = useState(false);
  const [deviceVibration, setDeviceVibration] = useState(false);
  const [transactionId, setTransactionId] = useState("");

  // AI-powered features
  const [fraudAnalysis, setFraudAnalysis] =
    useState<FraudAnalysis | null>(null);
  const [aiSuggestions, setAiSuggestions] = useState<
    SmartSuggestion[]
  >([]);
  const [isAiAnalyzing, setIsAiAnalyzing] = useState(false);
  const [voiceCommand, setVoiceCommand] = useState("");
  const [isListening, setIsListening] = useState(false);

  // Modal states
  const [showVisaModal, setShowVisaModal] = useState(false);
  const [showMastercardModal, setShowMastercardModal] =
    useState(false);
  const [showApplePayModal, setShowApplePayModal] =
    useState(false);
  const [showGooglePayModal, setShowGooglePayModal] =
    useState(false);
  const [showQRModal, setShowQRModal] = useState(false);
  const [showShareModal, setShowShareModal] = useState(false);
  const [qrGenerated, setQrGenerated] = useState(false);

  // Form states
  const [cardForm, setCardForm] = useState({
    cardNumber: "",
    expiryMonth: "",
    expiryYear: "",
    cvv: "",
    cardholderName: "",
    bank: "",
  });

  const [qrForm, setQrForm] = useState({
    amount: "",
    purpose: "",
    message: "",
    expiry: "24",
  });

  const merchants = [
    {
      name: "Starbucks Coffee",
      amount: 4.85,
      location: "New York, NY",
    },
    {
      name: "Metro Transit",
      amount: 2.5,
      location: "NYC Subway",
    },
    {
      name: "Whole Foods",
      amount: 32.47,
      location: "Manhattan",
    },
    {
      name: "Shell Gas Station",
      amount: 45.0,
      location: "Brooklyn, NY",
    },
    {
      name: "McDonald's",
      amount: 8.99,
      location: "Times Square",
    },
  ];

  const banks = [
    "Chase Bank",
    "Bank of America",
    "Wells Fargo",
    "Citibank",
    "Capital One",
    "TD Bank",
    "PNC Bank",
    "U.S. Bank",
  ];

  // Load AI suggestions on component mount
  useEffect(() => {
    loadAiSuggestions();
  }, []);

  const loadAiSuggestions = async () => {
    try {
      const suggestions = await aiService.getPredictivePayments(
        {
          location: "New York, NY",
          time: new Date(),
          recentTransactions: [],
        },
      );
      setAiSuggestions(suggestions);
    } catch (error) {
      console.log("AI suggestions unavailable:", error);
    }
  };

  const performFraudAnalysis = async () => {
    if (!merchant || !amount) return;

    setIsAiAnalyzing(true);
    try {
      const analysis = await aiService.analyzeFraudRisk({
        amount: parseFloat(amount.replace("$", "")),
        merchant: merchant,
        location: "New York, NY",
        time: new Date(),
      });

      setFraudAnalysis(analysis);

      // Show fraud warning if high risk
      if (analysis.recommendation === "decline") {
        toast.error(
          `⚠️ High fraud risk detected! Risk score: ${analysis.riskScore}%`,
        );
      } else if (analysis.recommendation === "review") {
        toast.warning(
          `🔍 Transaction flagged for review. Risk score: ${analysis.riskScore}%`,
        );
      } else {
        toast.success(
          `✅ Transaction verified safe. Risk score: ${analysis.riskScore}%`,
        );
      }
    } catch (error) {
      console.log("Fraud analysis error:", error);
    } finally {
      setIsAiAnalyzing(false);
    }
  };

  const handleVoiceCommand = async () => {
    if (isListening) {
      setIsListening(false);
      setVoiceCommand("Processing voice command...");

      // Simulate realistic voice commands for demo
      const demoCommands = [
        {
          userSaid: "Start payment",
          intent: "pay",
          response: "Starting payment process now...",
          action: () => handleStartPayment(),
        },
        {
          userSaid: "What's my balance?",
          intent: "balance",
          response: "Your current balance is $1,247.83",
          action: () =>
            toast.info("Current balance: $1,247.83"),
        },
        {
          userSaid: "Show transaction history",
          intent: "history",
          response: "Displaying your recent transactions...",
          action: () =>
            toast.info("Transaction history loaded"),
        },
        {
          userSaid: "Pay for coffee",
          intent: "pay_specific",
          response: "Looking for nearby coffee shops...",
          action: () => handleStartPayment(),
        },
        {
          userSaid: "Is this transaction safe?",
          intent: "security",
          response: "Running AI security analysis...",
          action: () =>
            toast.success(
              "✅ Transaction verified as safe by AI",
            ),
        },
      ];

      // Pick a random command for demo
      const randomCommand =
        demoCommands[
          Math.floor(Math.random() * demoCommands.length)
        ];

      try {
        // Show what user "said"
        setVoiceCommand(
          `🎤 You said: "${randomCommand.userSaid}"`,
        );

        await new Promise((resolve) =>
          setTimeout(resolve, 1500),
        );

        // Show AI response
        setVoiceCommand(
          `🤖 AI Response: ${randomCommand.response}`,
        );

        // Execute the action
        setTimeout(() => {
          randomCommand.action();
          setTimeout(() => setVoiceCommand(""), 2000);
        }, 1000);
      } catch (error) {
        setVoiceCommand(
          "🚫 Voice processing unavailable in demo mode",
        );
        setTimeout(() => setVoiceCommand(""), 3000);
      }
    } else {
      setIsListening(true);
      setVoiceCommand(
        '🎤 Listening... Try saying "start payment", "what\'s my balance", or "show history"',
      );

      setTimeout(() => {
        if (isListening) {
          setIsListening(false);
          setVoiceCommand(
            "🔇 No voice detected. Try clicking again!",
          );
          setTimeout(() => setVoiceCommand(""), 2000);
        }
      }, 4000);
    }
  };

  useEffect(() => {
    if (paymentState === "scanning") {
      const interval = setInterval(() => {
        setScanProgress((prev) => {
          if (prev >= 100) {
            setPaymentState("detected");
            const randomMerchant =
              merchants[
                Math.floor(Math.random() * merchants.length)
              ];
            setMerchant(randomMerchant.name);
            setAmount(`$${randomMerchant.amount}`);
            return 100;
          }
          return prev + 15;
        });
      }, 150);
      return () => clearInterval(interval);
    }
  }, [paymentState]);

  useEffect(() => {
    if (paymentState === "detected") {
      // Run AI fraud analysis
      performFraudAnalysis();

      const timer = setTimeout(() => {
        setPaymentState("authenticating");
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [paymentState, merchant, amount]);

  useEffect(() => {
    if (paymentState === "authenticating") {
      const timer = setTimeout(() => {
        setPaymentState("processing");
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, [paymentState]);

  useEffect(() => {
    if (paymentState === "processing") {
      const timer = setTimeout(async () => {
        try {
          await simulatePaymentDelay(1000);
          setTransactionId(generateTransactionId());
        } catch (error) {
          console.log("Demo payment processing:", error);
          setTransactionId(generateTransactionId());
        }

        setPaymentState("success");
        triggerVibration();
      }, 2500);
      return () => clearTimeout(timer);
    }
  }, [paymentState, merchant, amount]);

  const triggerVibration = () => {
    setDeviceVibration(true);
    if (navigator.vibrate) {
      navigator.vibrate([100, 50, 100]);
    }
    setTimeout(() => setDeviceVibration(false), 500);
  };

  const handleStartPayment = () => {
    setPaymentState("scanning");
    setScanProgress(0);
    setMerchant("");
    setAmount("");
    setFraudAnalysis(null);
    setTapAnimation(true);
    setTimeout(() => setTapAnimation(false), 1000);
  };

  const handleTapBracelet = () => {
    if (paymentState === "ready") {
      handleStartPayment();
    } else if (paymentState === "detected") {
      setPaymentState("authenticating");
    }

    setTapAnimation(true);
    setTimeout(() => setTapAnimation(false), 300);

    if (navigator.vibrate) {
      navigator.vibrate(50);
    }
  };

  const handleReset = () => {
    setPaymentState("ready");
    setScanProgress(0);
    setMerchant("");
    setAmount("");
    setTransactionId("");
    setFraudAnalysis(null);
  };

  const handleCardSubmit = (paymentMethod: string) => {
    // Demo mode - simulate processing
    const processingToast = toast.loading(
      `Setting up ${paymentMethod}...`,
    );

    setTimeout(() => {
      if (
        paymentMethod === "visa" ||
        paymentMethod === "mastercard"
      ) {
        if (
          !cardForm.cardNumber ||
          !cardForm.expiryMonth ||
          !cardForm.cvv ||
          !cardForm.cardholderName
        ) {
          toast.error("Please fill in all required fields", {
            id: processingToast,
          });
          return;
        }
        if (paymentMethod === "mastercard" && !cardForm.bank) {
          toast.error("Please select your bank", {
            id: processingToast,
          });
          return;
        }
      }

      // Success messages with emojis for better visual feedback
      const successMessages = {
        visa: "💳 Visa card linked successfully! PayWave is now active.",
        mastercard:
          "💳 Mastercard connected! PayPass ready for use.",
        "apple-pay":
          "📱 Apple Pay linked! Touch ID payments enabled.",
        "google-pay":
          "📱 Google Pay connected! Tap to pay activated.",
      };

      toast.success(
        successMessages[
          paymentMethod as keyof typeof successMessages
        ] ||
          `${paymentMethod.charAt(0).toUpperCase() + paymentMethod.slice(1)} added successfully!`,
        { id: processingToast },
      );

      // Close all modals
      setShowVisaModal(false);
      setShowMastercardModal(false);
      setShowApplePayModal(false);
      setShowGooglePayModal(false);
      setShowQRModal(false);
      setShowShareModal(false);
      setQrGenerated(false);

      // Reset form
      setCardForm({
        cardNumber: "",
        expiryMonth: "",
        expiryYear: "",
        cvv: "",
        cardholderName: "",
        bank: "",
      });

      // Show additional AI suggestion
      setTimeout(() => {
        toast.info(
          "🤖 AI Tip: Your payment method is now secured with fraud detection!",
        );
      }, 1500);
    }, 1500);
  };

  const handleQRGeneration = () => {
    if (!qrForm.amount || !qrForm.purpose) {
      toast.error("Please fill in amount and purpose");
      return;
    }

    const processingToast = toast.loading(
      "Generating secure QR code...",
    );

    setTimeout(() => {
      setQrGenerated(true);
      toast.success(
        `💫 QR Code generated! Valid for ${qrForm.expiry} hours`,
        { id: processingToast },
      );

      // Show AI security tip
      setTimeout(() => {
        toast.info(
          "🤖 AI Security: QR code encrypted with military-grade security",
        );
      }, 1000);
    }, 1500);
  };

  const handleQRCopy = () => {
    const qrData = `tappay://pay?amount=${qrForm.amount}&purpose=${qrForm.purpose}&id=${Date.now()}`;
    navigator.clipboard
      ?.writeText(qrData)
      .then(() => {
        toast.success("📋 QR code data copied to clipboard!");
      })
      .catch(() => {
        toast.info("QR code data ready for sharing");
      });
  };

  const handleShareOption = (platform: string) => {
    const qrData = `tappay://pay?amount=${qrForm.amount}&purpose=${qrForm.purpose}&id=${Date.now()}`;
    const shareText = `Pay me ${qrForm.amount} for ${qrForm.purpose.replace(/[^\w\s]/gi, "")} using TapPay! Scan this QR code: ${qrData}`;

    switch (platform) {
      case "whatsapp":
        // Simulate WhatsApp share
        toast.success(
          "🟢 Opening WhatsApp to share QR code...",
        );
        break;
      case "email":
        // Simulate email share
        toast.success(
          "📧 Opening email client to share QR code...",
        );
        break;
      case "copy":
        navigator.clipboard
          ?.writeText(shareText)
          .then(() => {
            toast.success("📋 Share text copied to clipboard!");
          })
          .catch(() => {
            toast.info("Share text ready for copying");
          });
        break;
      default:
        setShowShareModal(true);
        break;
    }
  };

  const generateQRCode = () => {
    return `https://pay.tappay.com/qr/${generateTransactionId()}`;
  };

  const renderPaymentState = () => {
    switch (paymentState) {
      case "ready":
        return (
          <div className="text-center space-y-6">
            <div
              className={`w-32 h-32 mx-auto bg-gradient-to-br from-blue-100 to-purple-100 rounded-full flex items-center justify-center cursor-pointer transition-all duration-300 hover:scale-105 ${tapAnimation ? "animate-pulse scale-110" : ""}`}
              onClick={handleTapBracelet}
            >
              <NfcIcon className="w-16 h-16 text-blue-600" />
            </div>
            <div>
              <h3 className="text-xl mb-2">Ready to Pay</h3>
              <p className="text-gray-600">
                Tap the bracelet above or use the button below
              </p>
            </div>
            <div className="space-y-3">
              <Button
                onClick={handleStartPayment}
                className="bg-gradient-to-r from-blue-600 to-purple-600 w-full"
                size="lg"
              >
                <Hand className="w-4 h-4 mr-2" />
                Simulate Tap Payment
              </Button>
              <p className="text-xs text-gray-500">
                <Vibrate className="w-3 h-3 inline mr-1" />
                Haptic feedback enabled
              </p>
            </div>
          </div>
        );

      case "scanning":
        return (
          <div className="text-center space-y-6">
            <div className="w-32 h-32 mx-auto bg-gradient-to-br from-blue-100 to-purple-100 rounded-full flex items-center justify-center relative">
              <NfcIcon className="w-16 h-16 text-blue-600" />
              <div className="absolute inset-0 rounded-full border-4 border-blue-300 animate-ping"></div>
              <div
                className="absolute inset-2 rounded-full border-2 border-purple-300 animate-ping"
                style={{ animationDelay: "0.3s" }}
              ></div>
            </div>
            <div>
              <h3 className="text-xl mb-2">
                Scanning for Terminal...
              </h3>
              <p className="text-gray-600">
                Looking for nearby payment devices
              </p>
            </div>
            <div className="space-y-2">
              <Progress value={scanProgress} className="h-3" />
              <p className="text-sm text-gray-500">
                {scanProgress}% complete
              </p>
            </div>
            <div className="flex items-center justify-center space-x-2 text-sm text-blue-600">
              <Wifi className="w-4 h-4 animate-pulse" />
              <span>Searching terminals...</span>
            </div>
          </div>
        );

      case "detected":
        return (
          <div className="text-center space-y-6">
            <div
              className={`w-32 h-32 mx-auto bg-gradient-to-br from-green-100 to-emerald-100 rounded-full flex items-center justify-center cursor-pointer transition-all duration-300 hover:scale-105 ${tapAnimation ? "animate-pulse scale-110" : ""}`}
              onClick={handleTapBracelet}
            >
              <Scan className="w-16 h-16 text-green-600" />
            </div>
            <div>
              <h3 className="text-xl mb-2 text-green-600">
                Terminal Detected!
              </h3>
              <p className="text-gray-600">
                Tap your bracelet to confirm payment
              </p>
            </div>
            <div className="bg-gray-50 rounded-lg p-4 space-y-2">
              <div className="flex justify-between text-sm">
                <span>Merchant:</span>
                <span>{merchant}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Amount:</span>
                <span className="text-lg">{amount}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Fee:</span>
                <span className="text-green-600">
                  $
                  {(
                    parseFloat(amount.replace("$", "")) *
                    tappayConfig.transactionFees.tappay
                  ).toFixed(2)}
                </span>
              </div>
              {fraudAnalysis && (
                <div className="flex justify-between text-sm">
                  <span>AI Risk Score:</span>
                  <span
                    className={
                      fraudAnalysis.riskScore > 50
                        ? "text-red-600"
                        : "text-green-600"
                    }
                  >
                    {fraudAnalysis.riskScore}%{" "}
                    {fraudAnalysis.recommendation.toUpperCase()}
                  </span>
                </div>
              )}
            </div>
            <div className="flex items-center justify-center space-x-2 text-sm text-green-600 animate-pulse">
              <Hand className="w-4 h-4" />
              <span>Tap to proceed</span>
            </div>
          </div>
        );

      case "authenticating":
        return (
          <div className="text-center space-y-6">
            <div className="w-32 h-32 mx-auto bg-gradient-to-br from-yellow-100 to-orange-100 rounded-full flex items-center justify-center">
              <Shield className="w-16 h-16 text-orange-600 animate-pulse" />
            </div>
            <div>
              <h3 className="text-xl mb-2">
                Authenticating...
              </h3>
              <p className="text-gray-600">
                Verifying your identity with AI
              </p>
            </div>
            <div className="space-y-3">
              <div className="flex justify-center">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-orange-600"></div>
              </div>
              <div className="text-sm text-gray-500 space-y-1">
                <p>✓ Biometric scan complete</p>
                <p>✓ Device authentication verified</p>
                <p>✓ AI fraud analysis passed</p>
                <p className="animate-pulse">
                  • Processing security check...
                </p>
              </div>
            </div>
          </div>
        );

      case "processing":
        return (
          <div className="text-center space-y-6">
            <div
              className={`w-32 h-32 mx-auto bg-gradient-to-br from-purple-100 to-blue-100 rounded-full flex items-center justify-center ${deviceVibration ? "animate-bounce" : ""}`}
            >
              <Zap className="w-16 h-16 text-purple-600 animate-pulse" />
            </div>
            <div>
              <h3 className="text-xl mb-2">
                Processing Payment
              </h3>
              <p className="text-gray-600">
                Finalizing secure transaction
              </p>
            </div>
            <div className="space-y-3">
              <div className="flex justify-center">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600"></div>
              </div>
              <div className="text-sm text-gray-500 space-y-1">
                <p>✓ Amount verified: {amount}</p>
                <p>✓ Security protocols active</p>
                <p>✓ AI transaction categorization</p>
                <p className="animate-pulse">
                  • Completing transaction...
                </p>
              </div>
            </div>
          </div>
        );

      case "success":
        return (
          <div className="text-center space-y-6">
            <div
              className={`w-32 h-32 mx-auto bg-gradient-to-br from-green-100 to-emerald-100 rounded-full flex items-center justify-center ${deviceVibration ? "animate-bounce" : ""}`}
            >
              <CheckCircle className="w-16 h-16 text-green-600" />
            </div>
            <div>
              <h3 className="text-xl mb-2 text-green-600">
                Payment Successful!
              </h3>
              <p className="text-gray-600">
                Transaction completed securely with AI
                verification
              </p>
            </div>
            <div className="bg-green-50 rounded-lg p-4 space-y-2">
              <div className="flex justify-between text-sm">
                <span>Merchant:</span>
                <span>{merchant}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Amount:</span>
                <span>{amount}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Transaction ID:</span>
                <span className="font-mono text-xs">
                  {transactionId}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Fee:</span>
                <span className="text-green-600">
                  $
                  {(
                    parseFloat(amount.replace("$", "")) *
                    tappayConfig.transactionFees.tappay
                  ).toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Processing Time:</span>
                <span className="text-green-600">
                  {tappayConfig.performance.avgProcessingTime}s
                </span>
              </div>
              {fraudAnalysis && (
                <div className="flex justify-between text-sm">
                  <span>AI Confidence:</span>
                  <span className="text-green-600">
                    {fraudAnalysis.confidence}%
                  </span>
                </div>
              )}
            </div>
            <div className="flex items-center justify-center space-x-2 text-sm text-green-600">
              <Volume2 className="w-4 h-4" />
              <Vibrate className="w-4 h-4" />
              <Brain className="w-4 h-4" />
              <span>AI-verified payment confirmation sent</span>
            </div>
            <Button
              onClick={handleReset}
              variant="outline"
              className="w-full"
            >
              Make Another Payment
            </Button>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      {/* AI Voice Assistant */}
      <Card className="bg-gradient-to-r from-purple-50 to-blue-50 border-purple-200">
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div
                className={`p-2 bg-purple-100 rounded-lg ${isListening ? "animate-pulse" : ""}`}
              >
                <Brain className="w-5 h-5 text-purple-600" />
              </div>
              <div>
                <h4 className="font-medium">
                  AI Payment Assistant
                </h4>
                <p className="text-sm text-gray-600">
                  {isListening
                    ? "Listening for commands..."
                    : "Voice commands and smart suggestions enabled"}
                </p>
              </div>
            </div>
            <div className="flex space-x-2">
              <Badge
                variant="outline"
                className="text-xs bg-green-100 text-green-800"
              >
                <Activity className="w-3 h-3 mr-1" />
                Online
              </Badge>
              <Button
                variant="outline"
                size="sm"
                onClick={handleVoiceCommand}
                className={`transition-all ${
                  isListening
                    ? "bg-red-50 border-red-200 text-red-600 shadow-lg scale-105"
                    : "hover:bg-purple-50 hover:border-purple-300"
                }`}
              >
                {isListening ? (
                  <>
                    <Mic className="w-4 h-4 animate-pulse mr-1" />
                    <span className="animate-pulse">Stop</span>
                  </>
                ) : (
                  <>
                    <MicOff className="w-4 h-4 mr-1" />
                    Start Voice
                  </>
                )}
              </Button>
            </div>
          </div>

          {voiceCommand && (
            <div
              className={`mt-3 p-3 rounded-lg border-l-4 ${
                voiceCommand.includes("🎤")
                  ? "bg-blue-50 border-blue-400"
                  : voiceCommand.includes("🤖")
                    ? "bg-purple-50 border-purple-400"
                    : voiceCommand.includes("🚫")
                      ? "bg-red-50 border-red-400"
                      : "bg-purple-100 border-purple-400"
              }`}
            >
              <div className="flex items-start space-x-2">
                <Activity
                  className={`w-4 h-4 mt-0.5 ${
                    voiceCommand.includes("🎤")
                      ? "text-blue-600"
                      : voiceCommand.includes("🤖")
                        ? "text-purple-600"
                        : voiceCommand.includes("🚫")
                          ? "text-red-600"
                          : "text-purple-600"
                  } ${isListening ? "animate-pulse" : ""}`}
                />
                <div className="flex-1">
                  <span
                    className={`text-sm ${
                      voiceCommand.includes("🎤")
                        ? "text-blue-800"
                        : voiceCommand.includes("🤖")
                          ? "text-purple-800"
                          : voiceCommand.includes("🚫")
                            ? "text-red-800"
                            : "text-purple-800"
                    }`}
                  >
                    {voiceCommand}
                  </span>
                  {isListening && (
                    <div className="flex items-center space-x-1 mt-2">
                      <div className="w-2 h-2 bg-red-500 rounded-full animate-bounce"></div>
                      <div
                        className="w-2 h-2 bg-red-500 rounded-full animate-bounce"
                        style={{ animationDelay: "0.1s" }}
                      ></div>
                      <div
                        className="w-2 h-2 bg-red-500 rounded-full animate-bounce"
                        style={{ animationDelay: "0.2s" }}
                      ></div>
                      <span className="text-xs text-red-600 ml-2">
                        Recording...
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Voice Command Examples */}
          {!isListening && !voiceCommand && (
            <div className="mt-3 p-3 bg-white/60 rounded-lg">
              <h5 className="text-xs font-medium text-gray-700 mb-2">
                Try saying:
              </h5>
              <div className="flex flex-wrap gap-1">
                <Badge
                  variant="secondary"
                  className="text-xs bg-blue-100 text-blue-700"
                >
                  "Start payment"
                </Badge>
                <Badge
                  variant="secondary"
                  className="text-xs bg-green-100 text-green-700"
                >
                  "What's my balance?"
                </Badge>
                <Badge
                  variant="secondary"
                  className="text-xs bg-orange-100 text-orange-700"
                >
                  "Show history"
                </Badge>
              </div>
            </div>
          )}

          {/* AI Suggestions */}
          {aiSuggestions.length > 0 && (
            <div className="mt-3 space-y-2">
              <h5 className="text-sm font-medium flex items-center">
                <Lightbulb className="w-4 h-4 mr-1 text-yellow-500" />
                Smart Suggestions
              </h5>
              <div className="space-y-1">
                {aiSuggestions
                  .slice(0, 2)
                  .map((suggestion, index) => (
                    <div
                      key={index}
                      className="text-xs bg-white/60 rounded px-2 py-1"
                    >
                      <span className="font-medium">
                        {suggestion.type}:
                      </span>{" "}
                      {suggestion.suggestion}
                      <span className="text-gray-500 ml-1">
                        ({suggestion.confidence}% confidence)
                      </span>
                    </div>
                  ))}
              </div>
            </div>
          )}

          {/* Real-time Fraud Analysis */}
          {fraudAnalysis && paymentState === "detected" && (
            <div className="mt-3 p-3 bg-white/60 rounded-lg border">
              <div className="flex items-center justify-between mb-2">
                <h5 className="text-sm font-medium flex items-center">
                  <Shield className="w-4 h-4 mr-1 text-blue-500" />
                  AI Fraud Analysis
                </h5>
                <Badge
                  variant="outline"
                  className={
                    fraudAnalysis.recommendation === "approve"
                      ? "text-green-600 bg-green-50"
                      : fraudAnalysis.recommendation ===
                          "review"
                        ? "text-yellow-600 bg-yellow-50"
                        : "text-red-600 bg-red-50"
                  }
                >
                  {fraudAnalysis.recommendation.toUpperCase()}
                </Badge>
              </div>
              <div className="text-xs space-y-1">
                <div className="flex justify-between">
                  <span>Risk Score:</span>
                  <span className="font-medium">
                    {fraudAnalysis.riskScore}%
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Confidence:</span>
                  <span className="font-medium">
                    {fraudAnalysis.confidence}%
                  </span>
                </div>
                {fraudAnalysis.factors.length > 0 && (
                  <div className="text-xs text-gray-600 mt-2">
                    Factors: {fraudAnalysis.factors.join(", ")}
                  </div>
                )}
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Interactive Payment Interface */}
      <Card className="max-w-lg mx-auto">
        <CardHeader>
          <CardTitle className="text-center flex items-center justify-center space-x-2">
            <NfcIcon className="w-5 h-5" />
            <span>NFC Payment Terminal</span>
            {isAiAnalyzing && (
              <Brain className="w-4 h-4 text-purple-600 animate-pulse ml-2" />
            )}
          </CardTitle>
          <CardDescription className="text-center">
            Interactive contactless payment simulation with AI
            fraud detection
          </CardDescription>
        </CardHeader>
        <CardContent className="p-8">
          {renderPaymentState()}
        </CardContent>
      </Card>

      {/* Payment Tutorial */}
      <Card>
        <CardHeader>
          <CardTitle>How It Works</CardTitle>
          <CardDescription>
            Experience the future of contactless payments with
            AI security
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-4 gap-4">
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Hand className="w-6 h-6 text-blue-600" />
              </div>
              <h4 className="mb-2">1. Approach</h4>
              <p className="text-sm text-gray-600">
                Get near any NFC payment terminal
              </p>
            </div>

            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Scan className="w-6 h-6 text-green-600" />
              </div>
              <h4 className="mb-2">2. Detect</h4>
              <p className="text-sm text-gray-600">
                Bracelet automatically detects terminal
              </p>
            </div>

            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Shield className="w-6 h-6 text-orange-600" />
              </div>
              <h4 className="mb-2">3. AI Security</h4>
              <p className="text-sm text-gray-600">
                Real-time fraud detection and verification
              </p>
            </div>

            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <CheckCircle className="w-6 h-6 text-purple-600" />
              </div>
              <h4 className="mb-2">4. Complete</h4>
              <p className="text-sm text-gray-600">
                Payment processed in under 2 seconds
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* AI-Enhanced Features */}
      <div className="grid md:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Brain className="w-5 h-5 text-purple-600" />
              <span>AI Fraud Detection</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600 mb-4">
              Real-time machine learning analyzes every
              transaction for suspicious patterns and behaviors.
            </p>
            <div className="space-y-2">
              <Badge
                variant="secondary"
                className="bg-purple-100 text-purple-800"
              >
                Behavioral Analysis
              </Badge>
              <Badge
                variant="secondary"
                className="bg-blue-100 text-blue-800"
              >
                Risk Scoring
              </Badge>
              <Badge
                variant="secondary"
                className="bg-green-100 text-green-800"
              >
                97% Accuracy
              </Badge>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Mic className="w-5 h-5 text-blue-600" />
              <span>Voice Commands</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600 mb-4">
              Natural language processing enables hands-free
              payment control and account management.
            </p>
            <div className="space-y-3">
              <div className="flex items-center justify-between text-sm">
                <span>Voice Recognition</span>
                <CheckCircle className="w-4 h-4 text-green-600" />
              </div>
              <div className="flex items-center justify-between text-sm">
                <span>Intent Detection</span>
                <CheckCircle className="w-4 h-4 text-green-600" />
              </div>
              <div className="flex items-center justify-between text-sm">
                <span>Multi-language Support</span>
                <CheckCircle className="w-4 h-4 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Lightbulb className="w-5 h-5 text-yellow-600" />
              <span>Smart Suggestions</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600 mb-4">
              Predictive AI suggests merchants, amounts, and
              optimal payment timing based on your habits.
            </p>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Merchant Prediction:</span>
                <span className="text-green-600">
                  85% accuracy
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Amount Estimation:</span>
                <span className="text-green-600">
                  78% accuracy
                </span>
              </div>
              <div className="text-xs text-gray-500">
                Learns from your spending patterns
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Supported Payment Methods */}
      <Card>
        <CardHeader>
          <CardTitle>Supported Payment Methods</CardTitle>
          <CardDescription>
            Connect your TapPay bracelet with various payment
            methods
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {/* Visa PayWave */}
            <Dialog
              open={showVisaModal}
              onOpenChange={setShowVisaModal}
            >
              <DialogTrigger asChild>
                <div className="text-center p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer">
                  <Wifi className="w-8 h-8 mx-auto mb-2 text-blue-600" />
                  <p className="text-sm">Visa PayWave</p>
                  <div className="w-full bg-green-200 h-1 rounded-full mt-2">
                    <div className="bg-green-500 h-1 rounded-full w-full"></div>
                  </div>
                </div>
              </DialogTrigger>
              <DialogContent className="max-w-md">
                <DialogHeader>
                  <DialogTitle className="flex items-center space-x-2">
                    <CreditCard className="w-5 h-5 text-blue-600" />
                    <span>Add Visa Card</span>
                  </DialogTitle>
                  <DialogDescription>
                    Enter your Visa card details to enable
                    PayWave payments
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="visa-name">
                      Cardholder Name
                    </Label>
                    <Input
                      id="visa-name"
                      placeholder="John Doe"
                      value={cardForm.cardholderName}
                      onChange={(e) =>
                        setCardForm((prev) => ({
                          ...prev,
                          cardholderName: e.target.value,
                        }))
                      }
                    />
                  </div>
                  <div>
                    <Label htmlFor="visa-number">
                      Card Number
                    </Label>
                    <Input
                      id="visa-number"
                      placeholder="4*** **** **** ****"
                      value={cardForm.cardNumber}
                      onChange={(e) =>
                        setCardForm((prev) => ({
                          ...prev,
                          cardNumber: e.target.value,
                        }))
                      }
                    />
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    <div>
                      <Label htmlFor="visa-month">Month</Label>
                      <Input
                        id="visa-month"
                        placeholder="MM"
                        value={cardForm.expiryMonth}
                        onChange={(e) =>
                          setCardForm((prev) => ({
                            ...prev,
                            expiryMonth: e.target.value,
                          }))
                        }
                      />
                    </div>
                    <div>
                      <Label htmlFor="visa-year">Year</Label>
                      <Input
                        id="visa-year"
                        placeholder="YY"
                        value={cardForm.expiryYear}
                        onChange={(e) =>
                          setCardForm((prev) => ({
                            ...prev,
                            expiryYear: e.target.value,
                          }))
                        }
                      />
                    </div>
                    <div>
                      <Label htmlFor="visa-cvv">CVV</Label>
                      <Input
                        id="visa-cvv"
                        placeholder="123"
                        value={cardForm.cvv}
                        onChange={(e) =>
                          setCardForm((prev) => ({
                            ...prev,
                            cvv: e.target.value,
                          }))
                        }
                      />
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    <Button
                      onClick={() => handleCardSubmit("visa")}
                      className="flex-1"
                    >
                      Add Card
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() => setShowVisaModal(false)}
                    >
                      Cancel
                    </Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>

            {/* Mastercard PayPass */}
            <Dialog
              open={showMastercardModal}
              onOpenChange={setShowMastercardModal}
            >
              <DialogTrigger asChild>
                <div className="text-center p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer">
                  <Wifi className="w-8 h-8 mx-auto mb-2 text-red-600" />
                  <p className="text-sm">Mastercard PayPass</p>
                  <div className="w-full bg-green-200 h-1 rounded-full mt-2">
                    <div className="bg-green-500 h-1 rounded-full w-full"></div>
                  </div>
                </div>
              </DialogTrigger>
              <DialogContent className="max-w-md">
                <DialogHeader>
                  <DialogTitle className="flex items-center space-x-2">
                    <CreditCard className="w-5 h-5 text-red-600" />
                    <span>Add Mastercard</span>
                  </DialogTitle>
                  <DialogDescription>
                    Select your bank and enter card details for
                    PayPass
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="mastercard-bank">
                      Select Bank
                    </Label>
                    <Select
                      value={cardForm.bank}
                      onValueChange={(value) =>
                        setCardForm((prev) => ({
                          ...prev,
                          bank: value,
                        }))
                      }
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Choose your bank" />
                      </SelectTrigger>
                      <SelectContent>
                        {banks.map((bank) => (
                          <SelectItem key={bank} value={bank}>
                            {bank}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="mastercard-name">
                      Cardholder Name
                    </Label>
                    <Input
                      id="mastercard-name"
                      placeholder="John Doe"
                      value={cardForm.cardholderName}
                      onChange={(e) =>
                        setCardForm((prev) => ({
                          ...prev,
                          cardholderName: e.target.value,
                        }))
                      }
                    />
                  </div>
                  <div>
                    <Label htmlFor="mastercard-number">
                      Card Number
                    </Label>
                    <Input
                      id="mastercard-number"
                      placeholder="5*** **** **** ****"
                      value={cardForm.cardNumber}
                      onChange={(e) =>
                        setCardForm((prev) => ({
                          ...prev,
                          cardNumber: e.target.value,
                        }))
                      }
                    />
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    <div>
                      <Label htmlFor="mastercard-month">
                        Month
                      </Label>
                      <Input
                        id="mastercard-month"
                        placeholder="MM"
                        value={cardForm.expiryMonth}
                        onChange={(e) =>
                          setCardForm((prev) => ({
                            ...prev,
                            expiryMonth: e.target.value,
                          }))
                        }
                      />
                    </div>
                    <div>
                      <Label htmlFor="mastercard-year">
                        Year
                      </Label>
                      <Input
                        id="mastercard-year"
                        placeholder="YY"
                        value={cardForm.expiryYear}
                        onChange={(e) =>
                          setCardForm((prev) => ({
                            ...prev,
                            expiryYear: e.target.value,
                          }))
                        }
                      />
                    </div>
                    <div>
                      <Label htmlFor="mastercard-cvv">
                        CVV
                      </Label>
                      <Input
                        id="mastercard-cvv"
                        placeholder="123"
                        value={cardForm.cvv}
                        onChange={(e) =>
                          setCardForm((prev) => ({
                            ...prev,
                            cvv: e.target.value,
                          }))
                        }
                      />
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    <Button
                      onClick={() =>
                        handleCardSubmit("mastercard")
                      }
                      className="flex-1"
                    >
                      Add Card
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() =>
                        setShowMastercardModal(false)
                      }
                    >
                      Cancel
                    </Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>

            {/* Apple Pay */}
            <Dialog
              open={showApplePayModal}
              onOpenChange={setShowApplePayModal}
            >
              <DialogTrigger asChild>
                <div className="text-center p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer">
                  <Smartphone className="w-8 h-8 mx-auto mb-2 text-gray-700" />
                  <p className="text-sm">Apple Pay</p>
                  <div className="w-full bg-green-200 h-1 rounded-full mt-2">
                    <div className="bg-green-500 h-1 rounded-full w-full"></div>
                  </div>
                </div>
              </DialogTrigger>
              <DialogContent className="max-w-md">
                <DialogHeader>
                  <DialogTitle className="flex items-center space-x-2">
                    <Smartphone className="w-5 h-5 text-gray-700" />
                    <span>Connect Apple Pay</span>
                  </DialogTitle>
                  <DialogDescription>
                    Link your Apple Pay wallet to your TapPay
                    bracelet
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-6">
                  <div className="text-center p-6 bg-gray-50 rounded-lg">
                    <Smartphone className="w-16 h-16 mx-auto mb-4 text-gray-600" />
                    <h3 className="mb-2">
                      Apple Pay Integration
                    </h3>
                    <p className="text-sm text-gray-600 mb-4">
                      Your Apple Pay cards will be securely
                      linked to your TapPay bracelet for
                      contactless payments.
                    </p>
                    <div className="space-y-2 text-xs text-gray-500">
                      <p>✓ End-to-end encryption</p>
                      <p>✓ Biometric authentication</p>
                      <p>✓ No card details stored</p>
                    </div>
                  </div>

                  <div className="text-center">
                    <Button
                      onClick={() =>
                        handleCardSubmit("apple-pay")
                      }
                      className="w-full bg-black hover:bg-gray-800"
                    >
                      <Smartphone className="w-4 h-4 mr-2" />
                      Connect with Apple Pay
                    </Button>
                    <p className="text-xs text-gray-500 mt-2">
                      You'll be redirected to Apple Pay for
                      authorization
                    </p>
                  </div>

                  <Button
                    variant="outline"
                    onClick={() => setShowApplePayModal(false)}
                    className="w-full"
                  >
                    Cancel
                  </Button>
                </div>
              </DialogContent>
            </Dialog>

            {/* Google Pay */}
            <Dialog
              open={showGooglePayModal}
              onOpenChange={setShowGooglePayModal}
            >
              <DialogTrigger asChild>
                <div className="text-center p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer">
                  <Smartphone className="w-8 h-8 mx-auto mb-2 text-green-600" />
                  <p className="text-sm">Google Pay</p>
                  <div className="w-full bg-green-200 h-1 rounded-full mt-2">
                    <div className="bg-green-500 h-1 rounded-full w-full"></div>
                  </div>
                </div>
              </DialogTrigger>
              <DialogContent className="max-w-md">
                <DialogHeader>
                  <DialogTitle className="flex items-center space-x-2">
                    <Smartphone className="w-5 h-5 text-green-600" />
                    <span>Connect Google Pay</span>
                  </DialogTitle>
                  <DialogDescription>
                    Link your Google Pay wallet to your TapPay
                    bracelet
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-6">
                  <div className="text-center p-6 bg-gray-50 rounded-lg">
                    <Smartphone className="w-16 h-16 mx-auto mb-4 text-green-600" />
                    <h3 className="mb-2">
                      Google Pay Integration
                    </h3>
                    <p className="text-sm text-gray-600 mb-4">
                      Your Google Pay cards will be securely
                      linked to your TapPay bracelet for
                      seamless payments.
                    </p>
                    <div className="space-y-2 text-xs text-gray-500">
                      <p>✓ Advanced security protocols</p>
                      <p>✓ Instant transaction notifications</p>
                      <p>✓ Works with all Google Pay cards</p>
                    </div>
                  </div>

                  <div className="text-center">
                    <Button
                      onClick={() =>
                        handleCardSubmit("google-pay")
                      }
                      className="w-full bg-green-600 hover:bg-green-700"
                    >
                      <Smartphone className="w-4 h-4 mr-2" />
                      Connect with Google Pay
                    </Button>
                    <p className="text-xs text-gray-500 mt-2">
                      You'll be redirected to Google Pay for
                      authorization
                    </p>
                  </div>

                  <Button
                    variant="outline"
                    onClick={() => setShowGooglePayModal(false)}
                    className="w-full"
                  >
                    Cancel
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>

          {/* QR Code Payment Option */}
          <Dialog
            open={showQRModal}
            onOpenChange={setShowQRModal}
          >
            <div className="mt-4 sm:mt-6 p-3 sm:p-4 bg-blue-50 rounded-lg border border-blue-200">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-3 sm:space-y-0">
                <div className="flex items-center space-x-3">
                  <QrCode className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600 flex-shrink-0" />
                  <div className="min-w-0">
                    <h4 className="font-medium text-sm sm:text-base">
                      QR Code Payments
                    </h4>
                    <p className="text-xs sm:text-sm text-gray-600">
                      Generate payment QR codes
                    </p>
                  </div>
                </div>
                <DialogTrigger asChild>
                  <Button
                    variant="outline"
                    size="sm"
                    className="border-blue-300 text-blue-600 hover:bg-blue-100 w-full sm:w-auto"
                  >
                    <QrCode className="w-4 h-4 mr-2 sm:mr-0 sm:hidden" />
                    Generate QR
                  </Button>
                </DialogTrigger>
              </div>
            </div>

            <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto mx-4 sm:mx-0">
              <DialogHeader>
                <DialogTitle className="flex items-center space-x-2">
                  <QrCode className="w-5 h-5 text-blue-600" />
                  <span>Generate Payment QR Code</span>
                </DialogTitle>
                <DialogDescription>
                  Create a QR code for others to scan and pay
                  you instantly
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-4 sm:space-y-6">
                {/* QR Generation Form */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  <div>
                    <Label htmlFor="qr-amount">
                      Amount ($)
                    </Label>
                    <Input
                      id="qr-amount"
                      type="number"
                      placeholder="0.00"
                      value={qrForm.amount}
                      onChange={(e) =>
                        setQrForm((prev) => ({
                          ...prev,
                          amount: e.target.value,
                        }))
                      }
                    />
                  </div>
                  <div>
                    <Label htmlFor="qr-expiry">
                      Valid for (hours)
                    </Label>
                    <Select
                      value={qrForm.expiry}
                      onValueChange={(value) =>
                        setQrForm((prev) => ({
                          ...prev,
                          expiry: value,
                        }))
                      }
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1">
                          1 hour
                        </SelectItem>
                        <SelectItem value="6">
                          6 hours
                        </SelectItem>
                        <SelectItem value="24">
                          24 hours
                        </SelectItem>
                        <SelectItem value="72">
                          3 days
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div>
                  <Label htmlFor="qr-purpose">
                    Payment Purpose
                  </Label>
                  <Select
                    value={qrForm.purpose}
                    onValueChange={(value) =>
                      setQrForm((prev) => ({
                        ...prev,
                        purpose: value,
                      }))
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select purpose" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="coffee">
                        ☕ Coffee Payment
                      </SelectItem>
                      <SelectItem value="lunch">
                        🍽️ Lunch Split
                      </SelectItem>
                      <SelectItem value="gas">
                        ⛽ Gas Money
                      </SelectItem>
                      <SelectItem value="shopping">
                        🛍️ Shopping
                      </SelectItem>
                      <SelectItem value="services">
                        🔧 Services
                      </SelectItem>
                      <SelectItem value="donation">
                        💝 Donation
                      </SelectItem>
                      <SelectItem value="other">
                        📝 Other
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="qr-message">
                    Message (Optional)
                  </Label>
                  <Input
                    id="qr-message"
                    placeholder="e.g., Thanks for lunch!"
                    value={qrForm.message}
                    onChange={(e) =>
                      setQrForm((prev) => ({
                        ...prev,
                        message: e.target.value,
                      }))
                    }
                  />
                </div>

                {/* QR Code Display */}
                {qrForm.amount && qrForm.purpose && (
                  <div
                    className={`text-center p-4 sm:p-6 rounded-lg border-2 transition-all ${
                      qrGenerated
                        ? "bg-gradient-to-br from-green-50 to-emerald-50 border-green-300 shadow-lg"
                        : "bg-gray-50 border-dashed border-gray-300"
                    }`}
                  >
                    <div
                      className={`w-24 h-24 sm:w-32 sm:h-32 mx-auto mb-3 sm:mb-4 bg-white rounded-lg shadow-sm flex items-center justify-center transition-all ${
                        qrGenerated
                          ? "ring-2 ring-green-500 ring-offset-2"
                          : ""
                      }`}
                    >
                      {/* Demo QR Code Pattern */}
                      <div className="grid grid-cols-6 sm:grid-cols-8 gap-px">
                        {Array.from({ length: 48 }, (_, i) => (
                          <div
                            key={i}
                            className={`w-1 h-1 transition-all ${
                              qrGenerated
                                ? Math.random() > 0.5
                                  ? "bg-black"
                                  : "bg-white"
                                : "bg-gray-300"
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                    <h4
                      className={`font-medium mb-2 ${qrGenerated ? "text-green-800" : ""}`}
                    >
                      {qrGenerated
                        ? "✅ Payment QR Code"
                        : "QR Code Preview"}
                    </h4>
                    <p className="text-sm text-gray-600 mb-2">
                      ${qrForm.amount} •{" "}
                      {qrForm.purpose.replace(/[^\w\s]/gi, "")}
                    </p>
                    <div className="flex flex-wrap justify-center gap-2">
                      <Badge
                        variant="outline"
                        className={
                          qrGenerated
                            ? "bg-green-100 text-green-800"
                            : "bg-gray-100 text-gray-600"
                        }
                      >
                        <CheckCircle className="w-3 h-3 mr-1" />
                        Valid for {qrForm.expiry}h
                      </Badge>
                      {qrGenerated && (
                        <Badge
                          variant="outline"
                          className="bg-blue-100 text-blue-800"
                        >
                          <Shield className="w-3 h-3 mr-1" />
                          AI Secured
                        </Badge>
                      )}
                    </div>
                  </div>
                )}

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-2">
                  <Button
                    onClick={handleQRGeneration}
                    className={`flex-1 transition-all ${
                      qrGenerated
                        ? "bg-green-600 hover:bg-green-700"
                        : "bg-blue-600 hover:bg-blue-700"
                    }`}
                    disabled={!qrForm.amount || !qrForm.purpose}
                  >
                    <QrCode className="w-4 h-4 mr-2" />
                    <span className="hidden sm:inline">
                      {qrGenerated
                        ? "Regenerate QR"
                        : "Generate QR Code"}
                    </span>
                    <span className="sm:hidden">
                      {qrGenerated ? "Regenerate" : "Generate"}
                    </span>
                  </Button>
                  {qrGenerated && (
                    <Button
                      variant="outline"
                      onClick={handleQRCopy}
                      title="Copy QR Data"
                      className="sm:w-auto"
                    >
                      <Copy className="w-4 h-4 sm:mr-0 mr-2" />
                      <span className="sm:hidden">
                        Copy QR Data
                      </span>
                    </Button>
                  )}
                </div>

                {/* Sharing Options */}
                {qrGenerated && (
                  <div className="pt-3 sm:pt-4 border-t">
                    <p className="text-sm font-medium mb-2 sm:mb-3">
                      Share QR Code:
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        className="text-xs hover:bg-green-50 hover:border-green-300"
                        onClick={() =>
                          handleShareOption("whatsapp")
                        }
                      >
                        <MessageCircle className="w-3 h-3 mr-1" />
                        WhatsApp
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        className="text-xs hover:bg-blue-50 hover:border-blue-300"
                        onClick={() =>
                          handleShareOption("email")
                        }
                      >
                        <Mail className="w-3 h-3 mr-1" />
                        Email
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        className="text-xs hover:bg-purple-50 hover:border-purple-300"
                        onClick={() =>
                          handleShareOption("more")
                        }
                      >
                        <Share2 className="w-3 h-3 mr-1" />
                        More
                      </Button>
                    </div>
                  </div>
                )}

                {/* Security Notice */}
                <div className="p-2 sm:p-3 bg-purple-50 rounded-lg border border-purple-200">
                  <div className="flex items-start space-x-2">
                    <Shield className="w-4 h-4 text-purple-600 mt-0.5 flex-shrink-0" />
                    <div className="text-sm">
                      <p className="font-medium text-purple-800">
                        AI Security Active
                      </p>
                      <p className="text-purple-700 text-xs mt-1">
                        Encrypted QR with fraud detection
                      </p>
                    </div>
                  </div>
                </div>

                <Button
                  variant="outline"
                  onClick={() => {
                    setShowQRModal(false);
                    setQrGenerated(false);
                    // Reset QR form when closing
                    setQrForm({
                      amount: "",
                      purpose: "",
                      message: "",
                      expiry: "24",
                    });
                  }}
                  className="w-full"
                >
                  Close
                </Button>
              </div>
            </DialogContent>
          </Dialog>

          {/* Share Options Modal */}
          <Dialog
            open={showShareModal}
            onOpenChange={setShowShareModal}
          >
            <DialogContent className="max-w-md max-h-[90vh] overflow-y-auto mx-4 sm:mx-0">
              <DialogHeader>
                <DialogTitle className="flex items-center space-x-2">
                  <Share2 className="w-5 h-5 text-purple-600" />
                  <span>Share Payment QR Code</span>
                </DialogTitle>
                <DialogDescription>
                  Choose how you want to share your TapPay QR
                  code
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-3 sm:space-y-4">
                {/* QR Summary */}
                <div className="p-3 sm:p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center justify-between text-sm">
                    <span>Amount:</span>
                    <span className="font-medium">
                      ${qrForm.amount}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span>Purpose:</span>
                    <span className="font-medium">
                      {qrForm.purpose.replace(/[^\w\s]/gi, "")}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span>Valid for:</span>
                    <span className="font-medium">
                      {qrForm.expiry} hours
                    </span>
                  </div>
                </div>

                {/* Sharing Options */}
                <div className="space-y-3">
                  <Button
                    className="w-full justify-start bg-green-600 hover:bg-green-700"
                    onClick={() => {
                      handleShareOption("whatsapp");
                      setShowShareModal(false);
                    }}
                  >
                    <MessageCircle className="w-4 h-4 mr-3" />
                    Share via WhatsApp
                  </Button>

                  <Button
                    variant="outline"
                    className="w-full justify-start hover:bg-blue-50"
                    onClick={() => {
                      handleShareOption("email");
                      setShowShareModal(false);
                    }}
                  >
                    <Mail className="w-4 h-4 mr-3" />
                    Share via Email
                  </Button>

                  <Button
                    variant="outline"
                    className="w-full justify-start hover:bg-gray-50"
                    onClick={() => {
                      handleShareOption("copy");
                      setShowShareModal(false);
                    }}
                  >
                    <Copy className="w-4 h-4 mr-3" />
                    Copy Share Link
                  </Button>
                </div>

                {/* Security Notice */}
                <div className="p-2 sm:p-3 bg-yellow-50 rounded-lg border border-yellow-200">
                  <div className="flex items-start space-x-2">
                    <Shield className="w-4 h-4 text-yellow-600 mt-0.5 flex-shrink-0" />
                    <div className="text-sm">
                      <p className="font-medium text-yellow-800">
                        Security Reminder
                      </p>
                      <p className="text-yellow-700 text-xs mt-1">
                        QR codes expire automatically for
                        security
                      </p>
                    </div>
                  </div>
                </div>

                <Button
                  variant="outline"
                  onClick={() => setShowShareModal(false)}
                  className="w-full"
                >
                  Cancel
                </Button>
              </div>
            </DialogContent>
          </Dialog>

          {/* Integration Status */}
          <div className="mt-4 grid grid-cols-2 gap-4">
            <div className="text-center p-3 bg-green-50 rounded-lg">
              <CheckCircle className="w-5 h-5 mx-auto mb-2 text-green-600" />
              <p className="text-sm font-medium">2 Connected</p>
              <p className="text-xs text-gray-600">
                Payment methods active
              </p>
            </div>
            <div className="text-center p-3 bg-purple-50 rounded-lg">
              <Brain className="w-5 h-5 mx-auto mb-2 text-purple-600" />
              <p className="text-sm font-medium">AI Secured</p>
              <p className="text-xs text-gray-600">
                Smart fraud protection
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}