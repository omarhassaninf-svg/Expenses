import { useState, useEffect, FormEvent } from 'react';
import { Transaction, DEFAULT_CATEGORIES, INCOME_CATEGORIES } from '../types';
import { CategoryIcon } from './CategoryIcon';

interface ExpenseFormProps {
  onAddTransaction: (transaction: Omit<Transaction, 'id'>) => void;
}

export function ExpenseForm({ onAddTransaction }: ExpenseFormProps) {
  const [type, setType] = useState<'expense' | 'income'>('expense');
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('');
  const [date, setDate] = useState('');
  const [notes, setNotes] = useState('');

  // Set default category when type changes
  useEffect(() => {
    if (type === 'expense') {
      setCategory(DEFAULT_CATEGORIES[0].name);
    } else {
      setCategory(INCOME_CATEGORIES[0].name);
    }
  }, [type]);

  // Set default date to today
  useEffect(() => {
    const today = new Date().toISOString().split('T')[0];
    setDate(today);
  }, []);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    if (!title.trim() || !amount || !category || !date) return;

    const amountNum = parseFloat(amount);
    if (isNaN(amountNum) || amountNum <= 0) return;

    onAddTransaction({
      title: title.trim(),
      amount: amountNum,
      category,
      date,
      notes: notes.trim() || undefined,
      type,
    });

    // Reset fields
    setTitle('');
    setAmount('');
    setNotes('');
  };

  const activeCategories = type === 'expense' ? DEFAULT_CATEGORIES : INCOME_CATEGORIES;

  return (
    <div className="flex flex-col bg-white border border-slate-100 rounded-2xl p-6 shadow-sm">
      <div className="mb-5">
        <h3 className="text-base font-semibold text-slate-900">Add Transaction</h3>
        <p className="text-xs text-slate-500 mt-0.5">Log a new expense or income source</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Toggle Expense / Income Segmented Control */}
        <div className="grid grid-cols-2 p-1 bg-slate-50 border border-slate-100 rounded-xl">
          <button
            type="button"
            onClick={() => setType('expense')}
            className={`py-2 text-xs font-bold rounded-lg transition-all duration-200 ${
              type === 'expense'
                ? 'bg-white text-rose-600 shadow-sm'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            Expense
          </button>
          <button
            type="button"
            onClick={() => setType('income')}
            className={`py-2 text-xs font-bold rounded-lg transition-all duration-200 ${
              type === 'income'
                ? 'bg-white text-emerald-600 shadow-sm'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            Income
          </button>
        </div>

        {/* Amount & Title */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1.5">
              Title
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder={type === 'expense' ? 'e.g. Weekly Groceries' : 'e.g. Salary'}
              className="w-full px-3.5 py-2.5 text-sm bg-slate-50 hover:bg-slate-100/75 focus:bg-white border border-slate-200 focus:border-slate-400 rounded-xl outline-none transition-all duration-200 font-medium text-slate-800"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1.5">
              Amount ($)
            </label>
            <div className="relative">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 font-semibold text-sm">
                $
              </span>
              <input
                type="number"
                required
                min="0.01"
                step="0.01"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="0.00"
                className="w-full pl-7 pr-3.5 py-2.5 text-sm bg-slate-50 hover:bg-slate-100/75 focus:bg-white border border-slate-200 focus:border-slate-400 rounded-xl outline-none transition-all duration-200 font-bold text-slate-800"
              />
            </div>
          </div>
        </div>

        {/* Category & Date */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1.5">
              Category
            </label>
            <div className="relative">
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm bg-slate-50 hover:bg-slate-100/75 focus:bg-white border border-slate-200 focus:border-slate-400 rounded-xl outline-none appearance-none transition-all duration-200 font-semibold text-slate-700 cursor-pointer"
              >
                {activeCategories.map((cat) => (
                  <option key={cat.name} value={cat.name}>
                    {cat.name}
                  </option>
                ))}
              </select>
              <span className="absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                <CategoryIcon name="ChevronDown" className="w-4 h-4" />
              </span>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1.5">
              Date
            </label>
            <input
              type="date"
              required
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full px-3.5 py-2.5 text-sm bg-slate-50 hover:bg-slate-100/75 focus:bg-white border border-slate-200 focus:border-slate-400 rounded-xl outline-none transition-all duration-200 font-medium text-slate-800"
            />
          </div>
        </div>

        {/* Notes (Optional) */}
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1.5">
            Notes (Optional)
          </label>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Add a payment description or notes..."
            rows={2}
            className="w-full px-3.5 py-2.5 text-sm bg-slate-50 hover:bg-slate-100/75 focus:bg-white border border-slate-200 focus:border-slate-400 rounded-xl outline-none transition-all duration-200 font-medium text-slate-800 resize-none"
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className={`w-full py-3 px-4 rounded-xl text-white font-bold text-sm shadow-sm hover:shadow-md transition-all duration-200 flex items-center justify-center space-x-1.5 ${
            type === 'expense'
              ? 'bg-rose-500 hover:bg-rose-600 focus:ring-2 focus:ring-rose-500/20'
              : 'bg-emerald-600 hover:bg-emerald-700 focus:ring-2 focus:ring-emerald-600/20'
          }`}
        >
          <CategoryIcon name="Plus" className="w-4 h-4" />
          <span>Save {type === 'expense' ? 'Expense' : 'Income'}</span>
        </button>
      </form>
    </div>
  );
}
