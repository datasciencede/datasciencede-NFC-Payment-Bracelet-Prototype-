import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Switch } from './ui/switch';
import { Label } from './ui/label';
import { Input } from './ui/input';
import { Progress } from './ui/progress';
import { Separator } from './ui/separator';
import { Alert, AlertDescription } from './ui/alert';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { 
  Battery, 
  Shield, 
  Bluetooth, 
  Wifi, 
  Bell, 
  Lock, 
  RefreshCw,
  Smartphone,
  Globe,
  ZapIcon,
  Settings,
  AlertTriangle,
  CheckCircle,
  Users,
  CreditCard,
  Vibrate,
  Loader2,
  QrCode,
  X,
  Search
} from 'lucide-react';
import { toast } from 'sonner@2.0.3';

interface DeviceSettingsProps {
  user: any;
  accessToken: string;
}

export function DeviceSettings({ user, accessToken }: DeviceSettingsProps) {
  const [settings, setSettings] = useState({
    notifications: true,
    biometricAuth: true,
    autoLock: true,
    vibrationFeedback: true,
    lowBatteryAlert: true,
    transactionLimits: true,
    web3Sync: true,
    bluetooth: true
  });

  const [isLoading, setIsLoading] = useState<string | null>(null);
  const [dailyLimit, setDailyLimit] = useState('500.00');
  const [transactionLimit, setTransactionLimit] = useState('100.00');

  // Modal states
  const [showPairModal, setShowPairModal] = useState(false);
  const [showResetModal, setShowResetModal] = useState(false);
  const [showShareModal, setShowShareModal] = useState(false);
  const [showPaymentMethodModal, setShowPaymentMethodModal] = useState(false);

  // Bluetooth pairing state
  const [pairingStep, setPairingStep] = useState(1); // 1: scanning, 2: found, 3: connecting, 4: success
  const [foundDevices] = useState([
    { name: 'TapPay Bracelet Pro', id: 'TP-PRO-001', signal: 95 },
    { name: 'TapPay Bracelet Lite', id: 'TP-LITE-002', signal: 78 },
    { name: 'TapPay Bracelet Max', id: 'TP-MAX-003', signal: 85 }
  ]);

  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState('');

  const toggleSetting = (key: string) => {
    setSettings(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
    
    const setting = key.replace(/([A-Z])/g, ' $1').toLowerCase();
    toast.success(`${setting.charAt(0).toUpperCase() + setting.slice(1)} ${settings[key] ? 'disabled' : 'enabled'}`);
  };

  const deviceInfo = {
    model: "TapPay Pro X1",
    firmware: "v2.4.1",
    serialNumber: "TPX1-2024-7891",
    batteryLevel: 78,
    lastSync: "2 minutes ago",
    pairingCode: "TP-7891",
    connectionStatus: "Connected"
  };

  const handleDeviceAction = async (action: string) => {
    setIsLoading(action);
    
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    switch (action) {
      case 'sync':
        toast.success('Device synchronized successfully!');
        break;
      case 'update':
        toast.success('Firmware is up to date!');
        break;
      default:
        toast.success('Action completed successfully!');
    }
    
    setIsLoading(null);
  };

  const handleBluetoothPair = async (deviceId: string) => {
    setPairingStep(3);
    await new Promise(resolve => setTimeout(resolve, 3000));
    setPairingStep(4);
    toast.success('Device paired successfully!');
    setTimeout(() => {
      setShowPairModal(false);
      setPairingStep(1);
    }, 2000);
  };

  const handleFactoryReset = () => {
    toast.success('Factory reset initiated. Device will restart in demo mode.');
    setShowResetModal(false);
  };

  const handleShareAccess = (permission: boolean) => {
    if (permission) {
      toast.success('Contact access granted. You can now share your TapPay with trusted contacts.');
    } else {
      toast.info('Contact access denied. You can enable this later in settings.');
    }
    setShowShareModal(false);
  };

  const handlePaymentMethodSelect = (method: string) => {
    setSelectedPaymentMethod(method);
    toast.success(`${method} selected as your preferred payment method!`);
    setShowPaymentMethodModal(false);
  };

  const saveLimits = () => {
    toast.success('Transaction limits updated successfully!');
  };

  return (
    <div className="space-y-6">
      {/* Device Status Overview */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Settings className="w-5 h-5" />
            <span>Device Overview</span>
          </CardTitle>
          <CardDescription>
            Current status and information about your TapPay bracelet
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Model</span>
                <span>{deviceInfo.model}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Firmware</span>
                <Badge variant="secondary">{deviceInfo.firmware}</Badge>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Serial Number</span>
                <span className="font-mono text-sm">{deviceInfo.serialNumber}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Connection</span>
                <Badge className="bg-green-100 text-green-800">
                  <div className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></div>
                  {deviceInfo.connectionStatus}
                </Badge>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-600 flex items-center">
                    <Battery className="w-4 h-4 mr-2" />
                    Battery Level
                  </span>
                  <span>{deviceInfo.batteryLevel}%</span>
                </div>
                <Progress value={deviceInfo.batteryLevel} className="h-2" />
                <p className="text-xs text-gray-500 mt-1">Estimated 12 days remaining</p>
              </div>

              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Last Sync</span>
                <span className="text-sm text-green-600">{deviceInfo.lastSync}</span>
              </div>

              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Pairing Code</span>
                <span className="font-mono text-sm bg-gray-100 px-2 py-1 rounded">
                  {deviceInfo.pairingCode}
                </span>
              </div>
            </div>
          </div>

          <div className="flex space-x-2">
            <Button 
              variant="outline" 
              className="flex-1" 
              onClick={() => handleDeviceAction('sync')}
              disabled={isLoading === 'sync'}
            >
              {isLoading === 'sync' ? (
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              ) : (
                <RefreshCw className="w-4 h-4 mr-2" />
              )}
              Sync Now
            </Button>
            <Button 
              variant="outline" 
              className="flex-1"
              onClick={() => handleDeviceAction('update')}
              disabled={isLoading === 'update'}
            >
              {isLoading === 'update' ? (
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              ) : (
                <ZapIcon className="w-4 h-4 mr-2" />
              )}
              Check Updates
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Security Settings */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Shield className="w-5 h-5" />
            <span>Security & Authentication</span>
          </CardTitle>
          <CardDescription>
            Manage security features and authentication methods
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <Label htmlFor="biometric">Biometric Authentication</Label>
                <p className="text-sm text-gray-600">Use fingerprint or heartbeat pattern for authentication</p>
              </div>
              <Switch 
                id="biometric"
                checked={settings.biometricAuth}
                onCheckedChange={() => toggleSetting('biometricAuth')}
              />
            </div>

            <Separator />

            <div className="flex items-center justify-between">
              <div>
                <Label htmlFor="autolock">Auto-Lock</Label>
                <p className="text-sm text-gray-600">Automatically lock the device when removed</p>
              </div>
              <Switch 
                id="autolock"
                checked={settings.autoLock}
                onCheckedChange={() => toggleSetting('autoLock')}
              />
            </div>

            <Separator />

            <div className="flex items-center justify-between">
              <div>
                <Label htmlFor="limits">Transaction Limits</Label>
                <p className="text-sm text-gray-600">Require additional auth for large transactions</p>
              </div>
              <Switch 
                id="limits"
                checked={settings.transactionLimits}
                onCheckedChange={() => toggleSetting('transactionLimits')}
              />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="daily-limit">Daily Spending Limit</Label>
              <Input 
                id="daily-limit" 
                value={`$${dailyLimit}`}
                onChange={(e) => setDailyLimit(e.target.value.replace('$', ''))}
              />
            </div>
            <div>
              <Label htmlFor="transaction-limit">Single Transaction Limit</Label>
              <Input 
                id="transaction-limit" 
                value={`$${transactionLimit}`}
                onChange={(e) => setTransactionLimit(e.target.value.replace('$', ''))}
              />
            </div>
          </div>

          <Button onClick={saveLimits} className="w-full">
            Save Transaction Limits
          </Button>
        </CardContent>
      </Card>

      {/* Connectivity Settings */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Wifi className="w-5 h-5" />
            <span>Connectivity</span>
          </CardTitle>
          <CardDescription>
            Manage device connectivity and synchronization
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Bluetooth className="w-5 h-5 text-blue-600" />
              <div>
                <Label>Bluetooth</Label>
                <p className="text-sm text-gray-600">Connected to iPhone 14 Pro</p>
              </div>
            </div>
            <Switch 
              checked={settings.bluetooth}
              onCheckedChange={() => toggleSetting('bluetooth')}
            />
          </div>

          <Separator />

          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Globe className="w-5 h-5 text-purple-600" />
              <div>
                <Label>Web3 Sync</Label>
                <p className="text-sm text-gray-600">Sync with blockchain networks</p>
              </div>
            </div>
            <Switch 
              checked={settings.web3Sync}
              onCheckedChange={() => toggleSetting('web3Sync')}
            />
          </div>

          <div className="bg-blue-50 rounded-lg p-4 mt-4">
            <div className="flex items-start space-x-3">
              <Globe className="w-5 h-5 text-blue-600 mt-0.5" />
              <div>
                <h4 className="text-blue-900">Web3.auth.in Connected</h4>
                <p className="text-sm text-blue-700">
                  Your wallet is securely connected through Web3.auth.in for seamless blockchain interactions.
                </p>
                <p className="text-sm text-blue-600 mt-1">
                  Connected as: {user?.email || 'demo@tappay.com'}
                </p>
                <Button variant="outline" size="sm" className="mt-2 text-blue-700 border-blue-300">
                  Manage Web3 Settings
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Notifications */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Bell className="w-5 h-5" />
            <span>Notifications</span>
          </CardTitle>
          <CardDescription>
            Control how and when you receive notifications
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <Label htmlFor="notifications">Push Notifications</Label>
              <p className="text-sm text-gray-600">Receive transaction and security alerts</p>
            </div>
            <Switch 
              id="notifications"
              checked={settings.notifications}
              onCheckedChange={() => toggleSetting('notifications')}
            />
          </div>

          <Separator />

          <div className="flex items-center justify-between">
            <div>
              <Label htmlFor="vibration">Vibration Feedback</Label>
              <p className="text-sm text-gray-600">Vibrate on successful transactions</p>
            </div>
            <Switch 
              id="vibration"
              checked={settings.vibrationFeedback}
              onCheckedChange={() => toggleSetting('vibrationFeedback')}
            />
          </div>

          <Separator />

          <div className="flex items-center justify-between">
            <div>
              <Label htmlFor="battery-alert">Low Battery Alerts</Label>
              <p className="text-sm text-gray-600">Notify when battery is below 20%</p>
            </div>
            <Switch 
              id="battery-alert"
              checked={settings.lowBatteryAlert}
              onCheckedChange={() => toggleSetting('lowBatteryAlert')}
            />
          </div>
        </CardContent>
      </Card>

      {/* Device Management Actions */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Settings className="w-5 h-5" />
            <span>Device Management</span>
          </CardTitle>
          <CardDescription>
            Advanced device management and troubleshooting
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            {/* Pair New Device */}
            <Dialog open={showPairModal} onOpenChange={setShowPairModal}>
              <DialogTrigger asChild>
                <Button variant="outline" className="h-16 flex flex-col space-y-1">
                  <Smartphone className="w-5 h-5" />
                  <span className="text-sm">Pair New Device</span>
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-md">
                <DialogHeader>
                  <DialogTitle className="flex items-center space-x-2">
                    <Bluetooth className="w-5 h-5 text-blue-600" />
                    <span>Bluetooth Device Pairing</span>
                  </DialogTitle>
                  <DialogDescription>
                    Connect your TapPay bracelet via Bluetooth
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                  {pairingStep === 1 && (
                    <div className="text-center space-y-4">
                      <div className="flex justify-center">
                        <Search className="w-12 h-12 text-blue-600 animate-pulse" />
                      </div>
                      <p>Scanning for TapPay devices...</p>
                      <Button onClick={() => setPairingStep(2)} className="w-full">
                        <Search className="w-4 h-4 mr-2" />
                        Start Scanning
                      </Button>
                    </div>
                  )}
                  
                  {pairingStep === 2 && (
                    <div className="space-y-3">
                      <p className="text-sm text-gray-600">Available devices:</p>
                      {foundDevices.map(device => (
                        <div key={device.id} className="flex items-center justify-between p-3 border rounded-lg hover:bg-gray-50">
                          <div>
                            <p className="font-medium">{device.name}</p>
                            <p className="text-sm text-gray-600">{device.id}</p>
                          </div>
                          <div className="flex items-center space-x-2">
                            <div className="flex space-x-1">
                              {[...Array(4)].map((_, i) => (
                                <div
                                  key={i}
                                  className={`w-1 h-3 rounded-full ${
                                    i < Math.floor(device.signal / 25) ? 'bg-green-500' : 'bg-gray-300'
                                  }`}
                                />
                              ))}
                            </div>
                            <Button size="sm" onClick={() => handleBluetoothPair(device.id)}>
                              Connect
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                  
                  {pairingStep === 3 && (
                    <div className="text-center space-y-4">
                      <Loader2 className="w-12 h-12 mx-auto text-blue-600 animate-spin" />
                      <p>Connecting to TapPay Bracelet Pro...</p>
                      <p className="text-sm text-gray-600">Please confirm pairing on your device</p>
                    </div>
                  )}
                  
                  {pairingStep === 4 && (
                    <div className="text-center space-y-4">
                      <CheckCircle className="w-12 h-12 mx-auto text-green-600" />
                      <p className="text-green-600">Successfully connected!</p>
                      <p className="text-sm text-gray-600">Your TapPay bracelet is now paired and ready to use.</p>
                    </div>
                  )}
                  
                  {pairingStep !== 4 && (
                    <Button variant="outline" onClick={() => setShowPairModal(false)} className="w-full">
                      Cancel
                    </Button>
                  )}
                </div>
              </DialogContent>
            </Dialog>
            
            {/* Factory Reset */}
            <Dialog open={showResetModal} onOpenChange={setShowResetModal}>
              <DialogTrigger asChild>
                <Button variant="outline" className="h-16 flex flex-col space-y-1">
                  <RefreshCw className="w-5 h-5" />
                  <span className="text-sm">Factory Reset</span>
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-md">
                <DialogHeader>
                  <DialogTitle className="flex items-center space-x-2">
                    <AlertTriangle className="w-5 h-5 text-red-600" />
                    <span>Factory Reset Confirmation</span>
                  </DialogTitle>
                  <DialogDescription>
                    This action will permanently delete all data from your device
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                  <Alert>
                    <AlertTriangle className="h-4 w-4" />
                    <AlertDescription>
                      <div className="space-y-2">
                        <p className="text-red-800">This will permanently delete:</p>
                        <ul className="text-sm text-red-700 space-y-1">
                          <li>• All payment methods and cards</li>
                          <li>• Transaction history and preferences</li>
                          <li>• Biometric authentication data</li>
                          <li>• Device settings and configurations</li>
                          <li>• Web3 wallet connections</li>
                        </ul>
                      </div>
                    </AlertDescription>
                  </Alert>
                  <div className="bg-yellow-50 p-3 rounded-lg">
                    <p className="text-sm text-yellow-800">
                      <strong>Note:</strong> This action cannot be undone. Your device will restart in demo mode and require complete setup.
                    </p>
                  </div>
                  <div className="flex space-x-2">
                    <Button variant="destructive" onClick={handleFactoryReset} className="flex-1">
                      Yes, Reset Device
                    </Button>
                    <Button variant="outline" onClick={() => setShowResetModal(false)} className="flex-1">
                      Cancel
                    </Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
            
            {/* Share Access */}
            <Dialog open={showShareModal} onOpenChange={setShowShareModal}>
              <DialogTrigger asChild>
                <Button variant="outline" className="h-16 flex flex-col space-y-1">
                  <Users className="w-5 h-5" />
                  <span className="text-sm">Share Access</span>
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-md">
                <DialogHeader>
                  <DialogTitle className="flex items-center space-x-2">
                    <Users className="w-5 h-5 text-blue-600" />
                    <span>Contact Access Permission</span>
                  </DialogTitle>
                  <DialogDescription>
                    Allow TapPay to access your contacts for sharing payment access
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <h4 className="font-medium text-blue-900 mb-2">Why do we need contact access?</h4>
                    <ul className="text-sm text-blue-800 space-y-1">
                      <li>• Share payment access with family members</li>
                      <li>• Send secure payment invitations</li>
                      <li>• Create shared payment groups</li>
                      <li>• Emergency contact notifications</li>
                    </ul>
                  </div>
                  <div className="bg-gray-50 p-3 rounded-lg">
                    <p className="text-sm text-gray-700">
                      <strong>Privacy:</strong> Your contact information is encrypted and never shared with third parties. You can revoke this permission at any time.
                    </p>
                  </div>
                  <div className="flex space-x-2">
                    <Button onClick={() => handleShareAccess(true)} className="flex-1">
                      Allow Access
                    </Button>
                    <Button variant="outline" onClick={() => handleShareAccess(false)} className="flex-1">
                      Don't Allow
                    </Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
            
            {/* Payment Methods */}
            <Dialog open={showPaymentMethodModal} onOpenChange={setShowPaymentMethodModal}>
              <DialogTrigger asChild>
                <Button variant="outline" className="h-16 flex flex-col space-y-1">
                  <CreditCard className="w-5 h-5" />
                  <span className="text-sm">Payment Methods</span>
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-md">
                <DialogHeader>
                  <DialogTitle className="flex items-center space-x-2">
                    <CreditCard className="w-5 h-5 text-green-600" />
                    <span>Choose Payment Method</span>
                  </DialogTitle>
                  <DialogDescription>
                    Select your preferred payment method for TapPay transactions
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-3">
                  {[
                    { id: 'apple', name: 'Apple Pay', icon: Smartphone, color: 'text-gray-800', desc: 'Use Touch ID/Face ID for secure payments' },
                    { id: 'google', name: 'Google Pay', icon: Wifi, color: 'text-green-600', desc: 'Fast fingerprint authentication' },
                    { id: 'mastercard', name: 'Mastercard', icon: CreditCard, color: 'text-red-600', desc: 'Traditional card with contactless features' },
                    { id: 'visa', name: 'Visa Pay', icon: CreditCard, color: 'text-blue-600', desc: 'Secure chip and PIN technology' }
                  ].map(method => (
                    <div
                      key={method.id}
                      className={`p-4 border rounded-lg cursor-pointer transition-colors hover:bg-gray-50 ${
                        selectedPaymentMethod === method.id ? 'border-blue-500 bg-blue-50' : 'border-gray-200'
                      }`}
                      onClick={() => handlePaymentMethodSelect(method.name)}
                    >
                      <div className="flex items-center space-x-3">
                        <method.icon className={`w-6 h-6 ${method.color}`} />
                        <div className="flex-1">
                          <p className="font-medium">{method.name}</p>
                          <p className="text-sm text-gray-600">{method.desc}</p>
                        </div>
                        {selectedPaymentMethod === method.id && (
                          <CheckCircle className="w-5 h-5 text-blue-600" />
                        )}
                      </div>
                    </div>
                  ))}
                  <div className="pt-4">
                    <Button variant="outline" onClick={() => setShowPaymentMethodModal(false)} className="w-full">
                      Close
                    </Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </div>

          <Alert>
            <AlertTriangle className="h-4 w-4" />
            <AlertDescription>
              <h4 className="text-yellow-900 mb-2">Troubleshooting Tips</h4>
              <ul className="text-sm text-yellow-700 space-y-1">
                <li>• Ensure the device is charged above 20%</li>
                <li>• Check Bluetooth connection with your phone</li>
                <li>• Restart the TapPay mobile app</li>
                <li>• Contact support if issues persist</li>
              </ul>
            </AlertDescription>
          </Alert>

          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <div className="flex items-start space-x-3">
              <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
              <div>
                <h4 className="text-green-900">Demo Mode Active</h4>
                <p className="text-sm text-green-700">
                  Your TapPay bracelet is running in demo mode for hackathon presentation. 
                  All device management functions are simulated and will show success responses.
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}