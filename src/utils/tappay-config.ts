// TapPay Bracelet Configuration
// Replaces Supabase configuration for demo mode

export const tappayConfig = {
  appName: "TapPay Bracelet",
  version: "1.0.0-demo",
  mode: "demo",
  
  features: {
    nfcPayments: true,
    web3Integration: true,
    biometricAuth: true,
    multiFactorAuth: true,
    lowFees: true,
    fastProcessing: true
  },
  
  demoData: {
    users: "10,000+",
    transactions: "500K+", 
    avgSpeed: "1.8s",
    feesSaved: "$2M+",
    rating: "4.9/5",
    uptime: "99.9%"
  },
  
  transactionFees: {
    tappay: 0.014, // 1.4%
    traditional: 0.029 // 2.9%
  },
  
  performance: {
    avgProcessingTime: 1.8, // seconds
    maxProcessingTime: 3.0,
    successRate: 0.999
  }
};

export const generateDemoWallet = (): string => {
  return "0x" + 
         Math.random().toString(16).substr(2, 8) + 
         "..." + 
         Math.random().toString(16).substr(2, 4);
};

export const generateTransactionId = (): string => {
  return 'TXN-' + new Date().getFullYear() + '-' + 
         Math.random().toString(36).substr(2, 6).toUpperCase();
};

export const simulatePaymentDelay = async (ms: number = 1500): Promise<void> => {
  await new Promise(resolve => setTimeout(resolve, ms));
};