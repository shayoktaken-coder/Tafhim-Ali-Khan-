/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import TransactionForm from './components/TransactionForm';
import TransactionHistory from './components/TransactionHistory';
import AIInsights from './components/AIInsights';
import { Transaction, UserProfile, CategoryMap, DEFAULT_CATEGORIES } from './types';
import { useLocalStorage } from './hooks/useLocalStorage';
import { Download, FileDown, Settings } from 'lucide-react';
import { motion } from 'motion/react';

export default function App() {
  const [transactions, setTransactions] = useLocalStorage<Transaction[]>('transactions', []);
  const [profile, setProfile] = useLocalStorage<UserProfile>('user-profile', {
    name: 'Guest',
    theme: 'light',
    currency: 'USD'
  });

  // Ensure currency is always set (for migration of old profiles)
  useEffect(() => {
    if (!profile.currency) {
      setProfile({ ...profile, currency: 'USD' });
    }
  }, [profile, setProfile]);

  const [categories, setCategories] = useLocalStorage<CategoryMap>('categories', DEFAULT_CATEGORIES);

  const [search, setSearch] = useState('');
  const [dateFilter, setDateFilter] = useState('');

  // Apply theme on load
  useEffect(() => {
    if (profile.theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, []);

  const addTransaction = (t: Transaction) => {
    setTransactions([t, ...transactions]);
  };

  const deleteTransaction = (id: string) => {
    setTransactions(transactions.filter(t => t.id !== id));
  };

  const exportToCSV = () => {
    if (transactions.length === 0) return;

    const headers = ['Date', 'Description', 'Category', 'Type', 'Amount'];
    const rows = transactions.map(t => [
      new Date(t.date).toLocaleDateString(),
      t.description || '',
      t.category,
      t.type,
      t.amount
    ]);

    const csvContent = [
      headers.join(','),
      ...rows.map(r => r.join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `WalletWatch_Report_${new Date().toLocaleDateString()}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen pb-20 pt-8 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Header profile={profile} setProfile={setProfile} />
        
        <main>
          {/* Main Stats and Insights */}
          <Dashboard transactions={transactions} currency={profile.currency} />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column: Form and AI */}
            <div className="space-y-8 flex flex-col">
              <TransactionForm 
                onAdd={addTransaction} 
                currency={profile.currency} 
                categories={categories}
                setCategories={setCategories}
              />
              
              <AIInsights transactions={transactions} userName={profile.name} />

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={exportToCSV}
                className="w-full h-24 glass-card border-dashed border-2 hover:border-brand-primary group flex flex-col items-center justify-center gap-2 text-slate-400 hover:text-brand-primary transition-all"
              >
                <div className="p-2 bg-slate-100 dark:bg-slate-800 rounded-xl group-hover:bg-brand-primary/10 transition-colors">
                  <FileDown className="w-6 h-6" />
                </div>
                <span className="text-sm font-bold uppercase tracking-widest">Export History (CSV)</span>
              </motion.button>
            </div>

            {/* Right Column: history */}
            <div className="lg:col-span-2 h-[800px]">
              <TransactionHistory 
                transactions={transactions} 
                onDelete={deleteTransaction}
                search={search}
                setSearch={setSearch}
                dateFilter={dateFilter}
                setDateFilter={setDateFilter}
                currency={profile.currency}
              />
            </div>
          </div>
        </main>

        <footer className="mt-20 pt-8 border-t border-slate-200 dark:border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4 text-slate-400 text-sm">
          <p>© 2026 WalletWatch. All data stored locally for your privacy.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-brand-primary transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-brand-primary transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-brand-primary transition-colors">Contact Support</a>
          </div>
        </footer>
      </div>
    </div>
  );
}

