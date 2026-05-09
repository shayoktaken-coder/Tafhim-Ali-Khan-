import React, { useEffect, useState } from 'react';
import { Sparkles, RefreshCw, ChevronRight } from 'lucide-react';
import { Transaction } from '../types';
import { getBudgetingInsights } from '../lib/gemini';
import { motion } from 'motion/react';

interface AIInsightsProps {
  transactions: Transaction[];
  userName: string;
}

export default function AIInsights({ transactions, userName }: AIInsightsProps) {
  const [insights, setInsights] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchInsights = async () => {
    setLoading(true);
    const result = await getBudgetingInsights(transactions, userName);
    setInsights(result);
    setLoading(false);
  };

  useEffect(() => {
    fetchInsights();
  }, [transactions.length]);

  return (
    <div className="glass-card overflow-hidden">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-bold flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-indigo-500 fill-indigo-500/20" />
          WalletWatch Insights
        </h3>
        <button 
          onClick={fetchInsights}
          className={`p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-all ${loading ? 'animate-spin' : ''}`}
        >
          <RefreshCw className="w-4 h-4 text-slate-400" />
        </button>
      </div>

      <div className="space-y-4">
        {loading && insights.length === 0 ? (
          Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="animate-pulse flex gap-4">
              <div className="w-10 h-10 bg-slate-200 dark:bg-slate-800 rounded-xl shrink-0" />
              <div className="flex-1 space-y-2 py-1">
                <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-full" />
                <div className="h-3 bg-slate-200 dark:bg-slate-800 rounded w-2/3" />
              </div>
            </div>
          ))
        ) : (
          insights.map((insight, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="flex gap-4 group cursor-default"
            >
              <div className="w-10 h-10 bg-indigo-500/10 text-indigo-500 rounded-xl shrink-0 flex items-center justify-center font-bold text-sm">
                0{index + 1}
              </div>
              <div className="flex-1 flex items-center justify-between">
                <p className="text-sm font-medium text-slate-700 dark:text-slate-200 leading-relaxed">
                  {insight}
                </p>
                <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-indigo-500 transition-colors shrink-0 ml-2" />
              </div>
            </motion.div>
          ))
        )}
      </div>

      <div className="mt-8 p-4 bg-indigo-500/5 rounded-2xl border border-indigo-500/10">
        <p className="text-[10px] text-indigo-500 font-bold uppercase tracking-[0.2em] mb-1">AI Recommendation</p>
        <p className="text-xs text-slate-500 dark:text-slate-400 italic">
          "Consistent tracking is the first step towards financial freedom. Keep it up, {userName}!"
        </p>
      </div>
    </div>
  );
}
