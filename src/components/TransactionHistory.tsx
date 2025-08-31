import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { 
  Search, 
  Filter, 
  Download, 
  CreditCard, 
  ArrowUpRight, 
  ArrowDownLeft,
  Calendar,
  TrendingUp,
  DollarSign,
  Receipt
} from 'lucide-react';

export function TransactionHistory() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterPeriod, setFilterPeriod] = useState('all');
  const [filterType, setFilterType] = useState('all');

  const transactions = [
    {
      id: 'TXN-2024-047',
      merchant: 'Starbucks Coffee',
      amount: -4.85,
      fee: 0.07,
      date: '2024-08-23',
      time: '14:30',
      status: 'completed',
      type: 'payment',
      category: 'Food & Drink',
      location: 'New York, NY'
    },
    {
      id: 'TXN-2024-046',
      merchant: 'Metro Transit',
      amount: -2.50,
      fee: 0.04,
      date: '2024-08-22',
      time: '08:15',
      status: 'completed',
      type: 'payment',
      category: 'Transportation',
      location: 'New York, NY'
    },
    {
      id: 'TXN-2024-045',
      merchant: 'Amazon Purchase',
      amount: -89.99,
      fee: 1.26,
      date: '2024-08-21',
      time: '16:45',
      status: 'completed',
      type: 'payment',
      category: 'Shopping',
      location: 'Online'
    },
    {
      id: 'TXN-2024-044',
      merchant: 'Wallet Top-up',
      amount: 500.00,
      fee: 0.00,
      date: '2024-08-21',
      time: '09:00',
      status: 'completed',
      type: 'credit',
      category: 'Transfer',
      location: 'Web3 Wallet'
    },
    {
      id: 'TXN-2024-043',
      merchant: 'Whole Foods Market',
      amount: -47.32,
      fee: 0.66,
      date: '2024-08-20',
      time: '18:20',
      status: 'completed',
      type: 'payment',
      category: 'Groceries',
      location: 'New York, NY'
    },
    {
      id: 'TXN-2024-042',
      merchant: 'Shell Gas Station',
      amount: -65.00,
      fee: 0.91,
      date: '2024-08-19',
      time: '12:10',
      status: 'completed',
      type: 'payment',
      category: 'Gas',
      location: 'Brooklyn, NY'
    },
    {
      id: 'TXN-2024-041',
      merchant: 'Netflix Subscription',
      amount: -15.99,
      fee: 0.22,
      date: '2024-08-18',
      time: '00:01',
      status: 'completed',
      type: 'payment',
      category: 'Entertainment',
      location: 'Online'
    },
    {
      id: 'TXN-2024-040',
      merchant: 'Friend Transfer',
      amount: 25.00,
      fee: 0.00,
      date: '2024-08-17',
      time: '19:30',
      status: 'completed',
      type: 'credit',
      category: 'P2P Transfer',
      location: 'TapPay Network'
    }
  ];

  const monthlyStats = {
    totalSpent: 775.65,
    totalTransactions: 23,
    avgTransaction: 33.72,
    feesaved: 18.45
  };

  const filteredTransactions = transactions.filter(transaction => {
    const matchesSearch = transaction.merchant.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         transaction.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === 'all' || transaction.type === filterType;
    return matchesSearch && matchesType;
  });

  const formatCurrency = (amount: number) => {
    const prefix = amount >= 0 ? '+' : '';
    return `${prefix}$${Math.abs(amount).toFixed(2)}`;
  };

  const getTransactionIcon = (type: string) => {
    return type === 'credit' ? 
      <ArrowDownLeft className="w-4 h-4 text-green-600" /> : 
      <ArrowUpRight className="w-4 h-4 text-red-600" />;
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'completed':
        return <Badge className="bg-green-100 text-green-800">Completed</Badge>;
      case 'pending':
        return <Badge variant="secondary">Pending</Badge>;
      case 'failed':
        return <Badge variant="destructive">Failed</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  return (
    <div className="space-y-6">
      {/* Monthly Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Total Spent</CardTitle>
            <DollarSign className="w-4 h-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">${monthlyStats.totalSpent}</div>
            <p className="text-xs text-gray-500 mt-1">This month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Transactions</CardTitle>
            <CreditCard className="w-4 h-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">{monthlyStats.totalTransactions}</div>
            <p className="text-xs text-gray-500 mt-1">+12% from last month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Avg Transaction</CardTitle>
            <TrendingUp className="w-4 h-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">${monthlyStats.avgTransaction}</div>
            <p className="text-xs text-gray-500 mt-1">Per transaction</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Fees Saved</CardTitle>
            <Receipt className="w-4 h-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-green-600">${monthlyStats.feesaved}</div>
            <p className="text-xs text-gray-500 mt-1">vs traditional cards</p>
          </CardContent>
        </Card>
      </div>

      {/* Filters and Search */}
      <Card>
        <CardHeader>
          <CardTitle>Transaction History</CardTitle>
          <CardDescription>View and manage your payment history</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search transactions or IDs..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            
            <Select value={filterType} onValueChange={setFilterType}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Transaction type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="payment">Payments</SelectItem>
                <SelectItem value="credit">Credits</SelectItem>
              </SelectContent>
            </Select>

            <Select value={filterPeriod} onValueChange={setFilterPeriod}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Time period" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Time</SelectItem>
                <SelectItem value="today">Today</SelectItem>
                <SelectItem value="week">This Week</SelectItem>
                <SelectItem value="month">This Month</SelectItem>
              </SelectContent>
            </Select>

            <Button variant="outline">
              <Download className="w-4 h-4 mr-2" />
              Export
            </Button>
          </div>

          {/* Transaction List */}
          <div className="space-y-3">
            {filteredTransactions.map((transaction) => (
              <div key={transaction.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 transition-colors">
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
                    {getTransactionIcon(transaction.type)}
                  </div>
                  
                  <div>
                    <p className="font-medium">{transaction.merchant}</p>
                    <div className="flex items-center space-x-3 text-sm text-gray-500">
                      <span>{transaction.date} at {transaction.time}</span>
                      <Badge variant="outline" className="text-xs">
                        {transaction.category}
                      </Badge>
                      <span>{transaction.location}</span>
                    </div>
                  </div>
                </div>

                <div className="text-right">
                  <div className="flex items-center space-x-3">
                    <div>
                      <p className={`font-medium ${transaction.amount >= 0 ? 'text-green-600' : 'text-gray-900'}`}>
                        {formatCurrency(transaction.amount)}
                      </p>
                      {transaction.fee > 0 && (
                        <p className="text-xs text-gray-500">Fee: ${transaction.fee.toFixed(2)}</p>
                      )}
                    </div>
                    
                    {getStatusBadge(transaction.status)}
                  </div>
                  
                  <p className="text-xs text-gray-500 mt-1">{transaction.id}</p>
                </div>
              </div>
            ))}
          </div>

          {filteredTransactions.length === 0 && (
            <div className="text-center py-8 text-gray-500">
              <CreditCard className="w-12 h-12 mx-auto mb-4 text-gray-300" />
              <p>No transactions found matching your criteria.</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}