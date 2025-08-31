import React, { useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from './ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Separator } from './ui/separator';
import { Badge } from './ui/badge';
import { 
  Mail, 
  Phone, 
  Lock, 
  User, 
  Eye, 
  EyeOff,
  Chrome,
  Smartphone,
  Shield,
  Zap,
  CheckCircle,
  AlertCircle
} from 'lucide-react';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAuth: (user: any) => void;
}

export function AuthModal({ isOpen, onClose, onAuth }: AuthModalProps) {
  const [authMode, setAuthMode] = useState<'signin' | 'signup'>('signin');
  const [authMethod, setAuthMethod] = useState<'email' | 'phone'>('email');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: ''
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    setError(''); // Clear error when user types
  };

  const validateForm = () => {
    if (authMode === 'signup' && !formData.name.trim()) {
      setError('Please enter your full name');
      return false;
    }

    if (authMethod === 'email') {
      if (!formData.email.trim()) {
        setError('Please enter your email address');
        return false;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
        setError('Please enter a valid email address');
        return false;
      }
    } else {
      if (!formData.phone.trim()) {
        setError('Please enter your phone number');
        return false;
      }
      if (!/^[\+]?[1-9][\d]{0,15}$/.test(formData.phone.replace(/\s/g, ''))) {
        setError('Please enter a valid phone number');
        return false;
      }
    }

    if (!formData.password) {
      setError('Please enter a password');
      return false;
    }

    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters long');
      return false;
    }

    if (authMode === 'signup' && formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return false;
    }

    return true;
  };

  const handleGoogleAuth = async () => {
    setIsLoading(true);
    setError('');
    
    try {
      // Simulate Google OAuth process
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const user = {
        name: 'John Doe',
        email: 'john@gmail.com',
        wallet: '0x742d...5b4c',
        avatar: null,
        provider: 'google'
      };
      
      onAuth(user);
      onClose();
    } catch (error) {
      setError('Google authentication failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleEmailAuth = async () => {
    if (!validateForm()) return;

    setIsLoading(true);
    setError('');
    
    try {
      // Simulate email authentication
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      const userData = {
        name: formData.name || 'User',
        email: formData.email,
        password: formData.password,
        isSignUp: authMode === 'signup',
        provider: 'email'
      };
      
      onAuth(userData);
      onClose();
    } catch (error) {
      setError('Authentication failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handlePhoneAuth = async () => {
    if (!validateForm()) return;

    setIsLoading(true);
    setError('');
    
    try {
      // Simulate phone authentication
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      const userData = {
        name: formData.name || 'User',
        phone: formData.phone,
        password: formData.password,
        isSignUp: authMode === 'signup',
        provider: 'phone'
      };
      
      onAuth(userData);
      onClose();
    } catch (error) {
      setError('Phone authentication failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const benefits = [
    { icon: <Shield className="w-4 h-4" />, text: "Military-grade encryption" },
    { icon: <Zap className="w-4 h-4" />, text: "Lightning fast transactions" },
    { icon: <CheckCircle className="w-4 h-4" />, text: "50% lower fees" }
  ];

  const resetForm = () => {
    setFormData({
      name: '',
      email: '',
      phone: '',
      password: '',
      confirmPassword: ''
    });
    setError('');
  };

  const handleModeChange = (mode: 'signin' | 'signup') => {
    setAuthMode(mode);
    resetForm();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-center">
            {authMode === 'signin' ? 'Welcome Back' : 'Create Account'}
          </DialogTitle>
          <DialogDescription className="text-center">
            {authMode === 'signin' 
              ? 'Sign in to access your TapPay bracelet' 
              : 'Join thousands of users with contactless payments'
            }
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          {/* Error Display */}
          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-3 flex items-center space-x-2 text-red-800">
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              <span className="text-sm">{error}</span>
            </div>
          )}

          {/* Auth Mode Toggle */}
          <div className="flex rounded-lg bg-gray-100 p-1">
            <button
              className={`flex-1 rounded-md py-2 text-sm transition-colors ${
                authMode === 'signin' 
                  ? 'bg-white text-gray-900 shadow-sm' 
                  : 'text-gray-600 hover:text-gray-900'
              }`}
              onClick={() => handleModeChange('signin')}
            >
              Sign In
            </button>
            <button
              className={`flex-1 rounded-md py-2 text-sm transition-colors ${
                authMode === 'signup' 
                  ? 'bg-white text-gray-900 shadow-sm' 
                  : 'text-gray-600 hover:text-gray-900'
              }`}
              onClick={() => handleModeChange('signup')}
            >
              Sign Up
            </button>
          </div>

          {/* Google Auth */}
          <Button 
            variant="outline" 
            className="w-full h-12"
            onClick={handleGoogleAuth}
            disabled={isLoading}
          >
            <Chrome className="w-5 h-5 mr-3 text-red-500" />
            {isLoading ? 'Connecting...' : `${authMode === 'signin' ? 'Sign in' : 'Sign up'} with Google`}
          </Button>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <Separator className="w-full" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-white px-2 text-gray-500">Or continue with</span>
            </div>
          </div>

          {/* Auth Method Toggle */}
          <div className="flex space-x-2">
            <Button
              variant={authMethod === 'email' ? 'default' : 'outline'}
              size="sm"
              className="flex-1"
              onClick={() => setAuthMethod('email')}
            >
              <Mail className="w-4 h-4 mr-2" />
              Email
            </Button>
            <Button
              variant={authMethod === 'phone' ? 'default' : 'outline'}
              size="sm"
              className="flex-1"
              onClick={() => setAuthMethod('phone')}
            >
              <Phone className="w-4 h-4 mr-2" />
              Phone
            </Button>
          </div>

          {/* Form Fields */}
          <div className="space-y-3">
            {authMode === 'signup' && (
              <div>
                <Label htmlFor="name">Full Name</Label>
                <div className="relative">
                  <User className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <Input
                    id="name"
                    placeholder="Enter your full name"
                    value={formData.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    className="pl-10"
                    disabled={isLoading}
                  />
                </div>
              </div>
            )}

            {authMethod === 'email' ? (
              <div>
                <Label htmlFor="email">Email Address</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    className="pl-10"
                    disabled={isLoading}
                  />
                </div>
              </div>
            ) : (
              <div>
                <Label htmlFor="phone">Phone Number</Label>
                <div className="relative">
                  <Phone className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="+1 (555) 000-0000"
                    value={formData.phone}
                    onChange={(e) => handleInputChange('phone', e.target.value)}
                    className="pl-10"
                    disabled={isLoading}
                  />
                </div>
              </div>
            )}

            <div>
              <Label htmlFor="password">Password</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={(e) => handleInputChange('password', e.target.value)}
                  className="pl-10 pr-10"
                  disabled={isLoading}
                />
                <button
                  type="button"
                  className="absolute right-3 top-3 text-gray-400 hover:text-gray-600"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {authMode === 'signup' && (
              <div>
                <Label htmlFor="confirmPassword">Confirm Password</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <Input
                    id="confirmPassword"
                    type="password"
                    placeholder="Confirm your password"
                    value={formData.confirmPassword}
                    onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
                    className="pl-10"
                    disabled={isLoading}
                  />
                </div>
              </div>
            )}
          </div>

          {/* Submit Button */}
          <Button 
            className="w-full h-12 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
            onClick={authMethod === 'email' ? handleEmailAuth : handlePhoneAuth}
            disabled={isLoading}
          >
            {isLoading ? (
              <div className="flex items-center">
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                Processing...
              </div>
            ) : (
              `${authMode === 'signin' ? 'Sign In' : 'Create Account'}`
            )}
          </Button>

          {/* Benefits */}
          {authMode === 'signup' && (
            <div className="bg-blue-50 rounded-lg p-4 space-y-2">
              <p className="text-sm text-blue-900 mb-2">What you get:</p>
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-center space-x-2 text-sm text-blue-800">
                  <div className="text-blue-600">{benefit.icon}</div>
                  <span>{benefit.text}</span>
                </div>
              ))}
            </div>
          )}

          {/* Footer */}
          <div className="text-center text-xs text-gray-500">
            {authMode === 'signin' ? (
              <p>
                Don't have an account?{' '}
                <button 
                  className="text-blue-600 hover:underline"
                  onClick={() => handleModeChange('signup')}
                >
                  Sign up here
                </button>
              </p>
            ) : (
              <p>
                Already have an account?{' '}
                <button 
                  className="text-blue-600 hover:underline"
                  onClick={() => handleModeChange('signin')}
                >
                  Sign in here
                </button>
              </p>
            )}
          </div>

          <div className="text-center text-xs text-gray-400">
            Protected by Web3.auth.in • End-to-end encrypted
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}