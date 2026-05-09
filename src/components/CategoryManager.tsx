import React, { useState } from 'react';
import { Plus, Trash2, X } from 'lucide-react';
import { CategoryMap } from '../types';
import { motion, AnimatePresence } from 'motion/react';

interface CategoryManagerProps {
  categories: CategoryMap;
  setCategories: (c: CategoryMap) => void;
  type: 'expense' | 'income';
  onClose: () => void;
}

export default function CategoryManager({ categories, setCategories, type, onClose }: CategoryManagerProps) {
  const [newCat, setNewCat] = useState('');

  const addCategory = () => {
    if (!newCat.trim()) return;
    if (categories[type].includes(newCat.trim())) return;
    
    setCategories({
      ...categories,
      [type]: [...categories[type], newCat.trim()]
    });
    setNewCat('');
  };

  const removeCategory = (cat: string) => {
    setCategories({
      ...categories,
      [type]: categories[type].filter(c => c !== cat)
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass-card w-full max-w-md"
      >
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold">Manage {type === 'expense' ? 'Expenses' : 'Income'} Categories</h3>
          <button onClick={onClose} className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex gap-2 mb-6">
          <input
            type="text"
            placeholder="New category name..."
            className="input-field"
            value={newCat}
            onChange={(e) => setNewCat(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && addCategory()}
          />
          <button 
            onClick={addCategory}
            className="bg-brand-primary text-white p-3 rounded-xl hover:bg-brand-primary/90 active:scale-95 transition-all"
          >
            <Plus className="w-6 h-6" />
          </button>
        </div>

        <div className="space-y-2 max-h-[300px] overflow-y-auto pr-2">
          {categories[type].map((cat) => (
            <div 
              key={cat} 
              className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-100 dark:border-slate-700/50"
            >
              <span className="font-medium">{cat}</span>
              <button 
                onClick={() => removeCategory(cat)}
                className="p-1.5 text-slate-400 hover:text-rose-500 transition-colors"
                title="Remove category"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>

        <button 
          onClick={onClose}
          className="w-full mt-6 py-3 bg-slate-100 dark:bg-slate-800 font-bold rounded-xl hover:bg-slate-200 dark:hover:bg-slate-700 transition-all text-slate-600 dark:text-slate-300"
        >
          Done
        </button>
      </motion.div>
    </div>
  );
}
