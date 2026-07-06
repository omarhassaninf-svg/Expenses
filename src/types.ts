export interface Transaction {
  id: string;
  title: string;
  amount: number;
  category: string;
  date: string;
  notes?: string;
  type: 'expense' | 'income';
}

export interface CategoryBudget {
  category: string;
  limit: number;
}

export const DEFAULT_CATEGORIES = [
  { name: 'Food & Dining', color: '#f43f5e', icon: 'Utensils' }, // rose-500
  { name: 'Shopping', color: '#a855f7', icon: 'ShoppingBag' }, // purple-500
  { name: 'Housing & Rent', color: '#3b82f6', icon: 'Home' }, // blue-500
  { name: 'Transportation', color: '#f59e0b', icon: 'Car' }, // amber-500
  { name: 'Entertainment', color: '#6366f1', icon: 'Film' }, // indigo-500
  { name: 'Bills & Utilities', color: '#06b6d4', icon: 'Zap' }, // cyan-500
  { name: 'Health & Medical', color: '#10b981', icon: 'Heart' }, // emerald-500
  { name: 'Other', color: '#64748b', icon: 'Tag' }, // slate-500
];

export const INCOME_CATEGORIES = [
  { name: 'Salary', color: '#10b981', icon: 'Briefcase' },
  { name: 'Freelance', color: '#84cc16', icon: 'Laptop' },
  { name: 'Investments', color: '#06b6d4', icon: 'TrendingUp' },
  { name: 'Gifts & Grants', color: '#ec4899', icon: 'Gift' },
  { name: 'Other Income', color: '#64748b', icon: 'PlusCircle' },
];
