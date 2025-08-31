// TapPay Demo Helper Functions
// Replaces Supabase utilities for hackathon demonstration

export const isDemoMode = true;

export const demoAuth = {
  signIn: async (credentials: any) => {
    // Simulate authentication delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    return {
      user: {
        id: 'demo_user_' + Date.now(),
        name: credentials.name || 'Demo User',
        email: credentials.email || 'demo@tappay.com',
        wallet: generateWalletAddress()
      },
      token: 'demo_token_' + Date.now()
    };
  },
  
  signUp: async (userData: any) => {
    // Simulate registration delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    return {
      user: {
        id: 'demo_user_' + Date.now(),
        name: userData.name,
        email: userData.email || userData.phone,
        wallet: generateWalletAddress()
      },
      token: 'demo_token_' + Date.now()
    };
  }
};

export const generateWalletAddress = () => {
  return "0x" + 
         Math.random().toString(16).substr(2, 8) + 
         "..." + 
         Math.random().toString(16).substr(2, 4);
};

export const mockPaymentProcess = async (paymentData: any) => {
  // Simulate payment processing
  await new Promise(resolve => setTimeout(resolve, 2000));
  
  return {
    success: true,
    transactionId: 'TXN-' + new Date().getFullYear() + '-' + Math.random().toString(36).substr(2, 6).toUpperCase(),
    amount: paymentData.amount,
    merchant: paymentData.merchant,
    fee: paymentData.amount * 0.014,
    timestamp: new Date().toISOString()
  };
};