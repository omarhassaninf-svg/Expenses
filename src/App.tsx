/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Transaction, CategoryBudget, DEFAULT_CATEGORIES } from './types';
import { ExpenseForm } from './components/ExpenseForm';
import { ExpenseList } from './components/ExpenseList';
import { SpendingChart } from './components/SpendingChart';
import { BudgetSummary } from './components/BudgetSummary';
import { CategoryIcon } from './components/CategoryIcon';

// Pre-populate with high-fidelity sample data on first run
const INITIAL_TRANSACTIONS: Transaction[] = [
  {
    id: 'tx-1',
    title: 'Monthly Salary',
    amount: 3200,
    category: 'Salary',
    date: '2026-07-01',
    notes: 'Primary corporate salary payment',
    type: 'income',
  },
  {
    id: 'tx-2',
    title: 'Grocery Store Run',
    amount: 142.5,
    category: 'Food & Dining',
    date: '2026-07-03',
    notes: 'Whole Foods weekly shopping',
    type: 'expense',
  },
  {
    id: 'tx-3',
    title: 'Apartment rent',
    amount: 1100,
    category: 'Housing & Rent',
    date: '2026-07-01',
    notes: 'Rent for July',
    type: 'expense',
  },
  {
    id: 'tx-4',
    title: 'Freelance UI/UX Project',
    amount: 650,
    category: 'Freelance',
    date: '2026-07-05',
    notes: 'Website landing page redesign',
    type: 'income',
  },
  {
    id: 'tx-5',
    title: 'Electric & Gas Bill',
    amount: 85.2,
    category: 'Bills & Utilities',
    date: '2026-07-02',
    notes: 'Monthly utility cost',
    type: 'expense',
  },
  {
    id: 'tx-6',
    title: 'Uber rides',
    amount: 34.8,
    category: 'Transportation',
    date: '2026-07-04',
    notes: 'Weekend transit to downtown',
    type: 'expense',
  },
  {
    id: 'tx-7',
    title: 'Movie Tickets & Snacks',
    amount: 45,
    category: 'Entertainment',
    date: '2026-07-05',
    notes: 'Cinema with friends',
    type: 'expense',
  },
];

const DEFAULT_BUDGET_CAPS: Record<string, number> = {
  'Food & Dining': 400,
  'Shopping': 250,
  'Housing & Rent': 1200,
  'Transportation': 150,
  'Entertainment': 200,
  'Bills & Utilities': 200,
  'Health & Medical': 150,
  'Other': 100,
};

export default function App() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [categoryBudgets, setCategoryBudgets] = useState<Record<string, number>>({});
  const [monthlyLimit, setMonthlyLimit] = useState(2500);
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState<string | null>(null);

  // Load from local storage
  useEffect(() => {
    const savedTx = localStorage.getItem('expense_tracker_transactions');
    const savedBudgets = localStorage.getItem('expense_tracker_category_budgets');
    const savedLimit = localStorage.getItem('expense_tracker_monthly_limit');

    if (savedTx) {
      setTransactions(JSON.parse(savedTx));
    } else {
      setTransactions(INITIAL_TRANSACTIONS);
      localStorage.setItem('expense_tracker_transactions', JSON.stringify(INITIAL_TRANSACTIONS));
    }

    if (savedBudgets) {
      setCategoryBudgets(JSON.parse(savedBudgets));
    } else {
      setCategoryBudgets(DEFAULT_BUDGET_CAPS);
      localStorage.setItem('expense_tracker_category_budgets', JSON.stringify(DEFAULT_BUDGET_CAPS));
    }

    if (savedLimit) {
      setMonthlyLimit(parseFloat(savedLimit));
    } else {
      setMonthlyLimit(2500);
      localStorage.setItem('expense_tracker_monthly_limit', '2500');
    }
  }, []);

  // Save changes helper
  const updateTransactions = (newTx: Transaction[]) => {
    setTransactions(newTx);
    localStorage.setItem('expense_tracker_transactions', JSON.stringify(newTx));
  };

  const handleAddTransaction = (newTxData: Omit<Transaction, 'id'>) => {
    const id = `tx-${Date.now()}`;
    const newTx: Transaction = { ...newTxData, id };
    updateTransactions([newTx, ...transactions]);
  };

  const handleDeleteTransaction = (id: string) => {
    const filtered = transactions.filter((t) => t.id !== id);
    updateTransactions(filtered);
  };

  const handleClearAll = () => {
    updateTransactions([]);
    setSelectedCategoryFilter(null);
  };

  const handleUpdateCategoryBudget = (category: string, amount: number) => {
    const updated = { ...categoryBudgets, [category]: amount };
    setCategoryBudgets(updated);
    localStorage.setItem('expense_tracker_category_budgets', JSON.stringify(updated));
  };

  const handleUpdateMonthlyLimit = (amount: number) => {
    setMonthlyLimit(amount);
    localStorage.setItem('expense_tracker_monthly_limit', amount.toString());
  };

  // KPIs Calculations
  const totalIncome = transactions
    .filter((t) => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpense = transactions
    .filter((t) => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);

  const balance = totalIncome - totalExpense;
  const savingsRate = totalIncome > 0 ? ((totalIncome - totalExpense) / totalIncome) * 100 : 0;

  return (
    <div className="min-h-screen bg-slate-50/50 py-8 px-4 sm:px-6 lg:px-8 font-sans antialiased text-slate-800">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Modern Elegant Header */}
        <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center bg-white border border-slate-100 rounded-2xl p-6 shadow-sm gap-4">
          <div className="flex items-center space-x-3">
            <div className="w-11 h-11 bg-slate-900 rounded-xl flex items-center justify-center text-white shadow-sm shrink-0">
              <CategoryIcon name="PiggyBank" className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h1 className="text-xl font-bold text-slate-900 tracking-tight">Expense Tracker</h1>
                <span className="flex items-center space-x-1 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold text-emerald-600 bg-emerald-50 border border-emerald-100 uppercase tracking-wide">
                  <CategoryIcon name="Sparkles" className="w-3 h-3 text-emerald-500 animate-pulse" />
                  <span>Local Save</span>
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-0.5 font-medium">
                Sleek single-screen personal ledger, budget manager, and analytics
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-2 text-xs font-semibold text-slate-500 bg-slate-50 border border-slate-200/80 px-3.5 py-2 rounded-xl shrink-0">
            <CategoryIcon name="Calendar" className="w-4 h-4 text-slate-400" />
            <span>Today: {new Date().toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'short', day: 'numeric' })}</span>
          </div>
        </header>

        {/* Bento Box KPI Dashboard Cards */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          
          {/* NET BALANCE CARD */}
          <div className="bg-white border border-slate-100 p-5 rounded-2xl shadow-sm flex flex-col justify-between">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Net Balance</span>
              <div className={`p-2 rounded-lg ${balance >= 0 ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'}`}>
                <CategoryIcon name={balance >= 0 ? 'ArrowUpRight' : 'ArrowDownRight'} className="w-4 h-4" />
              </div>
            </div>
            <div>
              <h2 className="text-2xl font-black text-slate-950 tracking-tight">
                ${balance.toLocaleString(undefined, { minimumFractionDigits: 2 })}
              </h2>
              <p className="text-[10px] text-slate-400 font-medium mt-1">
                Net liquid assets this period
              </p>
            </div>
          </div>

          {/* TOTAL INCOME CARD */}
          <div className="bg-white border border-slate-100 p-5 rounded-2xl shadow-sm flex flex-col justify-between">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Total Income</span>
              <div className="p-2 rounded-lg bg-emerald-50 text-emerald-600">
                <CategoryIcon name="TrendingUp" className="w-4 h-4" />
              </div>
            </div>
            <div>
              <h2 className="text-2xl font-black text-slate-950 tracking-tight">
                ${totalIncome.toLocaleString(undefined, { minimumFractionDigits: 2 })}
              </h2>
              <p className="text-[10px] text-slate-400 font-medium mt-1">
                Total earnings & deposits
              </p>
            </div>
          </div>

          {/* TOTAL EXPENSES CARD */}
          <div className="bg-white border border-slate-100 p-5 rounded-2xl shadow-sm flex flex-col justify-between">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Total Spend</span>
              <div className="p-2 rounded-lg bg-rose-50 text-rose-600">
                <CategoryIcon name="TrendingDown" className="w-4 h-4" />
              </div>
            </div>
            <div>
              <h2 className="text-2xl font-black text-slate-950 tracking-tight">
                ${totalExpense.toLocaleString(undefined, { minimumFractionDigits: 2 })}
              </h2>
              <p className="text-[10px] text-slate-400 font-medium mt-1">
                Accumulated debit spending
              </p>
            </div>
          </div>

          {/* SAVINGS RATE CARD */}
          <div className="bg-white border border-slate-100 p-5 rounded-2xl shadow-sm flex flex-col justify-between">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Savings Rate</span>
              <div className="p-2 rounded-lg bg-indigo-50 text-indigo-600">
                <CategoryIcon name="Percent" className="w-4 h-4" />
              </div>
            </div>
            <div>
              <div className="flex items-baseline space-x-1">
                <h2 className="text-2xl font-black text-slate-950 tracking-tight">
                  {savingsRate >= 0 ? savingsRate.toFixed(1) : '0.0'}%
                </h2>
                {savingsRate > 20 && (
                  <span className="text-[10px] font-extrabold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded-md">Healthy</span>
                )}
              </div>
              <p className="text-[10px] text-slate-400 font-medium mt-1">
                Percentage of earnings saved
              </p>
            </div>
          </div>

        </section>

        {/* 2-Column Work Area Grid */}
        <main className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Left Column (Logging Form & Budget Controls) */}
          <div className="lg:col-span-5 space-y-6">
            <ExpenseForm onAddTransaction={handleAddTransaction} />
            
            <BudgetSummary
              transactions={transactions}
              categoryBudgets={categoryBudgets}
              monthlyLimit={monthlyLimit}
              onUpdateCategoryBudget={handleUpdateCategoryBudget}
              onUpdateMonthlyLimit={handleUpdateMonthlyLimit}
            />
          </div>

          {/* Right Column (Spending Chart & Transaction Log) */}
          <div className="lg:col-span-7 space-y-6">
            <SpendingChart
              transactions={transactions}
              onSelectCategoryFilter={setSelectedCategoryFilter}
              selectedCategoryFilter={selectedCategoryFilter}
            />

            <ExpenseList
              transactions={transactions}
              onDeleteTransaction={handleDeleteTransaction}
              onClearAll={handleClearAll}
              selectedCategoryFilter={selectedCategoryFilter}
              onSelectCategoryFilter={setSelectedCategoryFilter}
            />
          </div>

        </main>

        {/* Humble, Professional Footer */}
        <footer className="text-center py-6 text-[11px] font-semibold text-slate-400 uppercase tracking-widest select-none">
          Expense Tracker &copy; 2026 &middot; Crafted Offline-First with LocalStorage
        </footer>

      </div>
    </div>
  );
}
