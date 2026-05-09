import React, { useState } from 'react';
import { Plus, Minus, Calendar, Tag, FileText, Banknote, Edit3 } from 'lucide-react';
import { Transaction, CategoryMap, TransactionType, CURRENCIES } from '../types';
import CategoryManager from './CategoryManager';

interface TransactionFormProps {
  onAdd: (t: Transaction) => void;
  currency: string;
  categories: CategoryMap;
  setCategories: (c: CategoryMap) => void;
}

export default function TransactionForm({ onAdd, currency, categories, setCategories }: TransactionFormProps) {
  const currencySymbol = CURRENCIES.find(c => c.code === currency)?.symbol || '$';
  const [type, setType] = useState<TransactionType>('expense');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState(categories[type][0] || 'Other');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [showManager, setShowManager] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount || parseFloat(amount) <= 0) return;

    onAdd({
      id: crypto.randomUUID(),
      amount: parseFloat(amount),
      type,
      category,
      description,
      date: new Date(date).toISOString()
    });

    setAmount('');
    setDescription('');
  };

  return (
    <div className="glass-card">
      <h3 className="text-lg font-bold mb-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-brand-primary/10 rounded-lg flex items-center justify-center">
            <Plus className="w-5 h-5 text-brand-primary" />
          </div>
          Add New Transaction
        </div>
      </h3>

      <div className="flex gap-2 mb-6">
        <button
          onClick={() => { setType('expense'); setCategory(categories.expense[0]); }}
          className={`flex-1 py-3 rounded-xl font-semibold transition-all ${
            type === 'expense' 
              ? 'bg-rose-500 text-white shadow-lg shadow-rose-500/30 grow' 
              : 'bg-slate-100 dark:bg-slate-800 text-slate-500 hover:bg-slate-200 dark:hover:bg-slate-700'
          }`}
        >
          Expense
        </button>
        <button
          onClick={() => { setType('income'); setCategory(categories.income[0]); }}
          className={`flex-1 py-3 rounded-xl font-semibold transition-all ${
            type === 'income' 
              ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/30' 
              : 'bg-slate-100 dark:bg-slate-800 text-slate-500 hover:bg-slate-200 dark:hover:bg-slate-700'
          }`}
        >
          Income
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-1">
          <label className="text-xs font-bold text-slate-400 uppercase tracking-wider ml-1">Amount</label>
          <div className="relative">
            <div className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 flex items-center justify-center font-bold text-slate-400">
              {currencySymbol}
            </div>
            <input
              type="number"
              step="0.01"
              placeholder="0.00"
              className="input-field pl-12"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              required
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1">
            <div className="flex items-center justify-between ml-1">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Category</label>
              <button 
                type="button"
                onClick={() => setShowManager(true)}
                className="text-[10px] font-bold text-brand-primary hover:underline flex items-center gap-1"
              >
                <Edit3 className="w-3 h-3" /> Edit
              </button>
            </div>
            <div className="relative">
              <Tag className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <select
                className="input-field pl-12 appearance-none"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                {categories[type].map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-400 uppercase tracking-wider ml-1">Date</label>
            <div className="relative">
              <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input
                type="date"
                className="input-field pl-12"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                required
              />
            </div>
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-xs font-bold text-slate-400 uppercase tracking-wider ml-1">Description</label>
          <div className="relative">
            <FileText className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              placeholder="What was this for?"
              className="input-field pl-12"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>
        </div>

        <button type="submit" className="btn-primary w-full mt-2">
          Add {type === 'expense' ? 'Expense' : 'Income'}
        </button>
      </form>

      {showManager && (
        <CategoryManager 
          categories={categories}
          setCategories={setCategories}
          type={type}
          onClose={() => setShowManager(false)}
        />
      )}
    </div>
  );
}
