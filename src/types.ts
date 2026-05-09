export type TransactionType = 'income' | 'expense';

export interface Transaction {
  id: string;
  amount: number;
  category: string;
  description: string;
  date: string; // ISO string
  type: TransactionType;
}

export interface UserProfile {
  name: string;
  theme: 'light' | 'dark';
  currency: string;
}

export const CURRENCIES = [
  { code: 'USD', symbol: '$', name: 'US Dollar' },
  { code: 'GBP', symbol: '£', name: 'British Pound' },
  { code: 'BDT', symbol: '৳', name: 'Bangladeshi Taka' },
  { code: 'EUR', symbol: '€', name: 'Euro' },
];

export const DEFAULT_CATEGORIES = {
  expense: [
    'Food & Dining',
    'Transport',
    'Shopping',
    'Entertainment',
    'Utilities',
    'Healthcare',
    'Education',
    'Other'
  ],
  income: [
    'Salary',
    'Freelance',
    'Investment',
    'Gift',
    'Other'
  ]
};

export interface CategoryMap {
  expense: string[];
  income: string[];
}
