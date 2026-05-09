import React from 'react';
import { Search, Calendar, Filter, Trash2, ArrowUpRight, ArrowDownRight, LayoutGrid } from 'lucide-react';
import { Transaction, CURRENCIES } from '../types';
import { motion, AnimatePresence } from 'motion/react';

interface TransactionHistoryProps {
  transactions: Transaction[];
  onDelete: (id: string) => void;
  search: string;
  setSearch: (s: string) => void;
  dateFilter: string;
  setDateFilter: (d: string) => void;
  currency: string;
}

export default function TransactionHistory({ 
  transactions, 
  onDelete, 
  search, 
  setSearch, 
  dateFilter, 
  setDateFilter,
  currency
}: TransactionHistoryProps) {
  const currencyInfo = CURRENCIES.find(c => c.code === currency);
  
  const filteredTransactions = transactions.filter(t => {
    const matchesSearch = t.description.toLowerCase().includes(search.toLowerCase()) || 
                          t.category.toLowerCase().includes(search.toLowerCase());
    const matchesDate = dateFilter === '' || t.date.split('T')[0] === dateFilter;
    return matchesSearch && matchesDate;
  }).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return (
    <div className="glass-card flex flex-col h-full overflow-hidden">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-6">
        <h3 className="text-lg font-bold flex items-center gap-2">
          <div className="w-8 h-8 bg-brand-primary/10 rounded-lg flex items-center justify-center">
            <LayoutGrid className="w-5 h-5 text-brand-primary" />
          </div>
          Transaction History
        </h3>
        
        <div className="flex items-center gap-2 w-full md:w-auto">
          <div className="relative flex-1 md:w-60">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search..."
              className="w-full pl-9 pr-4 py-2 bg-slate-100 dark:bg-slate-800 border-none rounded-xl text-sm focus:ring-1 focus:ring-brand-primary outline-none"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="relative">
            <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="date"
              className="pl-9 pr-4 py-2 bg-slate-100 dark:bg-slate-800 border-none rounded-xl text-sm focus:ring-1 focus:ring-brand-primary outline-none"
              value={dateFilter}
              onChange={(e) => setDateFilter(e.target.value)}
            />
            {dateFilter && (
              <button 
                onClick={() => setDateFilter('')}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-xs text-brand-primary font-bold px-1"
              >
                ×
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto pr-2">
        <div className="space-y-3">
          <AnimatePresence mode="popLayout">
            {filteredTransactions.length > 0 ? (
              filteredTransactions.map((t) => (
                <motion.div
                  key={t.id}
                  layout
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="flex items-center justify-between p-4 bg-white/40 dark:bg-slate-800/40 rounded-2xl border border-white/10 hover:border-slate-200 dark:hover:border-slate-700 transition-all group"
                >
                  <div className="flex items-center gap-4">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                      t.type === 'income' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-rose-500/10 text-rose-500'
                    }`}>
                      {t.type === 'income' ? <ArrowDownRight className="w-5 h-5 rotate-180" /> : <ArrowUpRight className="w-5 h-5 focus:rotate-180" />}
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-800 dark:text-slate-100">{t.description || t.category}</h4>
                      <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                        <span className="font-medium bg-slate-100 dark:bg-slate-700/50 px-2 py-0.5 rounded-md text-[10px] uppercase tracking-wider">{t.category}</span>
                        <span>•</span>
                        <span>{new Date(t.date).toLocaleDateString()}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className={`text-lg font-bold font-display ${
                      t.type === 'income' ? 'text-emerald-500' : 'text-slate-800 dark:text-white'
                    }`}>
                      {t.type === 'income' ? '+' : '-'}
                      {new Intl.NumberFormat('en-US', {
                        style: 'currency',
                        currency: currency || 'USD',
                        currencyDisplay: 'symbol'
                      }).format(t.amount)}
                    </span>
                    <button
                      onClick={() => onDelete(t.id)}
                      className="p-2 text-slate-300 hover:text-rose-500 opacity-0 group-hover:opacity-100 transition-all focus:opacity-100"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </motion.div>
              ))
            ) : (
              <div className="text-center py-12 text-slate-400">
                <LayoutGrid className="w-12 h-12 mx-auto mb-4 opacity-20" />
                <p>No transactions found</p>
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
