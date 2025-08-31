// TapPay Bracelet Demo Configuration
// This replaces the Supabase functions for hackathon demo

export const demoConfig = {
  name: "TapPay Bracelet",
  version: "1.0.0-demo",
  mode: "demo",
  features: {
    nfcPayments: true,
    web3Integration: true,
    biometricAuth: true,
    lowFees: true
  },
  mockData: {
    users: 10000,
    transactions: 500000,
    avgSpeed: "1.8s",
    feesSaved: "$2M+"
  }
};

export const generateMockTransaction = () => ({
  id: 'TXN-' + new Date().getFullYear() + '-' + Math.random().toString(36).substr(2, 6).toUpperCase(),
  timestamp: new Date().toISOString(),
  status: 'completed'
});

export const generateWalletAddress = () => {
  return "0x" + 
         Math.random().toString(16).substr(2, 8) + 
         "..." + 
         Math.random().toString(16).substr(2, 4);
};