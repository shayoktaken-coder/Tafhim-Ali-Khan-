import React, { useMemo } from 'react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend
} from 'recharts';
import { ArrowUpRight, ArrowDownRight, Activity, TrendingUp } from 'lucide-react';
import { Transaction } from '../types';
import { motion } from 'motion/react';

interface DashboardProps {
  transactions: Transaction[];
  currency: string;
}

const COLORS = ['#3b82f6', '#8b5cf6', '#10b981', '#f59e0b', '#ef4444', '#ec4899', '#6366f1', '#14b8a6'];

export default function Dashboard({ transactions, currency }: DashboardProps) {
  const stats = useMemo(() => {
    const totalBalance = transactions.reduce((acc, t) => 
      t.type === 'income' ? acc + t.amount : acc - t.amount, 0);
    
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    
    const thisMonthSpending = transactions
      .filter(t => t.type === 'expense' && new Date(t.date) >= startOfMonth)
      .reduce((acc, t) => acc + t.amount, 0);

    const distinctDays = new Set(transactions.map(t => t.date.split('T')[0])).size;
    const dailyAverage = distinctDays > 0 ? thisMonthSpending / (now.getDate()) : 0;

    return { totalBalance, thisMonthSpending, dailyAverage };
  }, [transactions]);

  const categoryData = useMemo(() => {
    const categories: Record<string, number> = {};
    transactions
      .filter(t => t.type === 'expense')
      .forEach(t => {
        categories[t.category] = (categories[t.category] || 0) + t.amount;
      });
    
    return Object.entries(categories).map(([name, value]) => ({ name, value }));
  }, [transactions]);

  const trendData = useMemo(() => {
    const last7Days = Array.from({ length: 7 }, (_, i) => {
      const d = new Date();
      d.setDate(d.getDate() - (6 - i));
      return d.toISOString().split('T')[0];
    });

    return last7Days.map(date => {
      const dayTotal = transactions
        .filter(t => t.date.split('T')[0] === date && t.type === 'expense')
        .reduce((acc, t) => acc + t.amount, 0);
      return {
        date: new Date(date).toLocaleDateString('en-US', { weekday: 'short' }),
        amount: dayTotal
      };
    });
  }, [transactions]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-10">
      {/* Stats Overview */}
      <div className="lg:col-span-3 grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard 
          title="Total Balance" 
          value={stats.totalBalance} 
          icon={<ArrowUpRight className="text-emerald-500" />}
          color="emerald"
          currency={currency}
        />
        <StatCard 
          title="This Month's Spending" 
          value={stats.thisMonthSpending} 
          icon={<ArrowDownRight className="text-rose-500" />}
          color="rose"
          currency={currency}
        />
        <StatCard 
          title="Daily Average" 
          value={stats.dailyAverage} 
          icon={<Activity className="text-blue-500" />}
          color="blue"
          currency={currency}
        />
      </div>

      {/* Charts */}
      <div className="lg:col-span-2 glass-card">
        <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-brand-primary" /> Spending Trend
        </h3>
        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={trendData}>
              <defs>
                <linearGradient id="colorAmount" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.1)" />
              <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{ fontSize: 12 }} dy={10} />
              <YAxis hide />
              <Tooltip 
                contentStyle={{ 
                  borderRadius: '16px', 
                  backdropFilter: 'blur(8px)',
                  backgroundColor: 'rgba(15, 23, 42, 0.8)',
                  border: 'none',
                  color: '#fff'
                }}
              />
              <Area 
                type="monotone" 
                dataKey="amount" 
                stroke="#3b82f6" 
                strokeWidth={3}
                fillOpacity={1} 
                fill="url(#colorAmount)" 
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="glass-card">
        <h3 className="text-lg font-bold mb-6">Category Breakdown</h3>
        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={categoryData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
              >
                {categoryData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ 
                  borderRadius: '16px', 
                  backdropFilter: 'blur(8px)',
                  backgroundColor: 'rgba(15, 23, 42, 0.8)',
                  border: 'none',
                  color: '#fff'
                }}
              />
              <Legend verticalAlign="bottom" height={36} iconType="circle" />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

function StatCard({ title, value, icon, color, currency }: { title: string, value: number, icon: React.ReactNode, color: string, currency: string }) {
  const formattedValue = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currency || 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 2
  }).format(value);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-card flex items-start justify-between group hover:scale-[1.02]"
    >
      <div>
        <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-1">{title}</p>
        <h4 className="text-2xl font-bold font-display">{formattedValue}</h4>
      </div>
      <div className={`p-3 rounded-2xl bg-white dark:bg-slate-800 shadow-sm transition-transform group-hover:rotate-12`}>
        {icon}
      </div>
    </motion.div>
  );
}
