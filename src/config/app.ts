// TapPay Bracelet Configuration
// Hackathon Demo Version

export const appConfig = {
  name: "TapPay Bracelet",
  version: "1.0.0-demo",
  mode: "demo",
  
  features: {
    nfcPayments: true,
    web3Integration: true,
    biometricAuth: true,
    lowTransactionFees: true,
    fastProcessing: true
  },
  
  demoData: {
    users: "10,000+",
    transactions: "500K+",
    avgSpeed: "1.8s",
    feesSaved: "$2M+",
    rating: "4.9/5"
  },
  
  branding: {
    primaryColor: "#3b82f6",
    secondaryColor: "#8b5cf6",
    gradientFrom: "#3b82f6",
    gradientTo: "#8b5cf6"
  }
};

export const isDemoMode = true;