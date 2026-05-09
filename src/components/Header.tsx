import React, { useState } from 'react';
import { User, Sun, Moon, Wallet, Coins } from 'lucide-react';
import { UserProfile, CURRENCIES } from '../types';

interface HeaderProps {
  profile: UserProfile;
  setProfile: (p: UserProfile) => void;
}

export default function Header({ profile, setProfile }: HeaderProps) {
  const [isEditing, setIsEditing] = useState(false);

  const toggleTheme = () => {
    const newTheme = profile.theme === 'light' ? 'dark' : 'light';
    setProfile({ ...profile, theme: newTheme });
    document.documentElement.classList.toggle('dark', newTheme === 'dark');
  };

  return (
    <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10 px-4">
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 bg-brand-primary rounded-2xl flex items-center justify-center shadow-lg shadow-brand-primary/30">
          <Wallet className="text-white w-7 h-7" />
        </div>
        <div>
          <h1 className="text-2xl font-bold tracking-tight font-display text-slate-900 dark:text-white">WalletWatch</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">Smart Financial Tracking</p>
        </div>
      </div>

      <div className="flex items-center gap-4 self-end md:self-auto">
        <div className="flex items-center gap-3 glass px-4 py-2 rounded-2xl">
          <div className="w-8 h-8 bg-slate-200 dark:bg-slate-800 rounded-full flex items-center justify-center">
            <User className="text-slate-500 w-5 h-5" />
          </div>
          {isEditing ? (
            <input
              autoFocus
              className="bg-transparent border-none outline-none font-medium text-slate-700 dark:text-slate-200 w-24"
              value={profile.name}
              onChange={(e) => setProfile({ ...profile, name: e.target.value })}
              onBlur={() => setIsEditing(false)}
              onKeyDown={(e) => e.key === 'Enter' && setIsEditing(false)}
            />
          ) : (
            <span 
              className="font-medium text-slate-700 dark:text-slate-200 cursor-pointer hover:text-brand-primary transition-colors"
              onClick={() => setIsEditing(true)}
            >
              Welcome back, <span className="font-bold">{profile.name}!</span>
            </span>
          )}
        </div>

        <div className="flex items-center gap-2 glass px-3 py-2 rounded-2xl">
          <Coins className="w-4 h-4 text-slate-400" />
          <select
            className="bg-transparent border-none outline-none text-sm font-bold text-slate-600 dark:text-slate-300 cursor-pointer appearance-none pr-1"
            value={profile.currency}
            onChange={(e) => setProfile({ ...profile, currency: e.target.value })}
          >
            {CURRENCIES.map(c => (
              <option key={c.code} value={c.code}>{c.code}</option>
            ))}
          </select>
        </div>

        <button
          onClick={toggleTheme}
          className="p-3 glass rounded-2xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-all active:scale-95"
          aria-label="Toggle theme"
        >
          {profile.theme === 'light' ? (
            <Moon className="w-5 h-5 text-slate-600" />
          ) : (
            <Sun className="w-5 h-5 text-yellow-500" />
          )}
        </button>
      </div>
    </header>
  );
}
