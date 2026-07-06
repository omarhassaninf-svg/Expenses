import { useState } from 'react';
import { Transaction, DEFAULT_CATEGORIES, INCOME_CATEGORIES } from '../types';
import { CategoryIcon } from './CategoryIcon';

interface ExpenseListProps {
  transactions: Transaction[];
  onDeleteTransaction: (id: string) => void;
  onClearAll: () => void;
  selectedCategoryFilter: string | null;
  onSelectCategoryFilter: (category: string | null) => void;
}

export function ExpenseList({
  transactions,
  onDeleteTransaction,
  onClearAll,
  selectedCategoryFilter,
  onSelectCategoryFilter,
}: ExpenseListProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState<'all' | 'expense' | 'income'>('all');
  const [sortBy, setSortBy] = useState<'latest' | 'oldest' | 'highest' | 'lowest'>('latest');

  // Find color and icon for a category
  const getCategoryDetails = (categoryName: string, type: 'expense' | 'income') => {
    const list = type === 'expense' ? DEFAULT_CATEGORIES : INCOME_CATEGORIES;
    const found = list.find((c) => c.name === categoryName);
    return found || { color: '#64748b', icon: 'Tag' };
  };

  // Filter and sort transactions
  const filteredTransactions = transactions
    .filter((t) => {
      const matchesSearch =
        t.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (t.notes && t.notes.toLowerCase().includes(searchTerm.toLowerCase()));
      const matchesType = typeFilter === 'all' ? true : t.type === typeFilter;
      const matchesCategory = selectedCategoryFilter ? t.category === selectedCategoryFilter : true;

      return matchesSearch && matchesType && matchesCategory;
    })
    .sort((a, b) => {
      if (sortBy === 'latest') {
        return new Date(b.date).getTime() - new Date(a.date).getTime();
      }
      if (sortBy === 'oldest') {
        return new Date(a.date).getTime() - new Date(b.date).getTime();
      }
      if (sortBy === 'highest') {
        return b.amount - a.amount;
      }
      if (sortBy === 'lowest') {
        return a.amount - b.amount;
      }
      return 0;
    });

  // Unique categories in current results (for filtering tag display)
  const allUsedCategories = Array.from(new Set(transactions.map((t) => t.category)));

  return (
    <div className="flex flex-col bg-white border border-slate-100 rounded-2xl p-6 shadow-sm h-[580px]">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-5">
        <div>
          <h3 className="text-base font-semibold text-slate-900">Transaction History</h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Log of income and expenses
          </p>
        </div>
        {transactions.length > 0 && (
          <button
            onClick={() => {
              if (confirm('Are you sure you want to clear your entire transaction history?')) {
                onClearAll();
              }
            }}
            className="text-xs font-semibold text-rose-500 hover:text-rose-700 hover:bg-rose-50 px-3 py-1.5 rounded-xl border border-rose-100 transition-all duration-200 text-left shrink-0 self-start sm:self-auto"
          >
            Clear All
          </button>
        )}
      </div>

      {/* Filters Bar */}
      <div className="space-y-3 mb-4 shrink-0">
        <div className="flex flex-col sm:flex-row gap-2.5">
          {/* Search bar */}
          <div className="relative flex-1">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
              <CategoryIcon name="Search" className="w-4 h-4" />
            </span>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by title or description..."
              className="w-full pl-9 pr-3.5 py-2 text-xs bg-slate-50 hover:bg-slate-100/50 focus:bg-white border border-slate-200 focus:border-slate-400 rounded-xl outline-none transition-all duration-200 text-slate-800 font-medium"
            />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
              >
                <CategoryIcon name="X" className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Sort selection */}
          <div className="relative w-full sm:w-[130px]">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="w-full pl-3 pr-8 py-2 text-xs bg-slate-50 hover:bg-slate-100/50 border border-slate-200 rounded-xl outline-none appearance-none font-bold text-slate-600 cursor-pointer transition-all duration-200"
            >
              <option value="latest">Latest</option>
              <option value="oldest">Oldest</option>
              <option value="highest">Highest Amount</option>
              <option value="lowest">Lowest Amount</option>
            </select>
            <span className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
              <CategoryIcon name="ChevronDown" className="w-3.5 h-3.5" />
            </span>
          </div>
        </div>

        {/* Type selector (all, expense, income) */}
        <div className="flex items-center space-x-1 border-b border-slate-100 pb-2 overflow-x-auto select-none no-scrollbar">
          <button
            onClick={() => setTypeFilter('all')}
            className={`px-3 py-1 text-xs font-semibold rounded-lg transition-colors shrink-0 ${
              typeFilter === 'all'
                ? 'bg-slate-900 text-white'
                : 'text-slate-500 hover:text-slate-800 bg-slate-50'
            }`}
          >
            All
          </button>
          <button
            onClick={() => setTypeFilter('expense')}
            className={`px-3 py-1 text-xs font-semibold rounded-lg transition-colors shrink-0 ${
              typeFilter === 'expense'
                ? 'bg-rose-50 text-rose-600 border border-rose-100'
                : 'text-slate-500 hover:text-slate-800 bg-slate-50'
            }`}
          >
            Expenses
          </button>
          <button
            onClick={() => setTypeFilter('income')}
            className={`px-3 py-1 text-xs font-semibold rounded-lg transition-colors shrink-0 ${
              typeFilter === 'income'
                ? 'bg-emerald-50 text-emerald-600 border border-emerald-100'
                : 'text-slate-500 hover:text-slate-800 bg-slate-50'
            }`}
          >
            Income
          </button>

          {/* Quick Active Category Filter Indicator */}
          {selectedCategoryFilter && (
            <div className="flex items-center space-x-1.5 pl-2 ml-2 border-l border-slate-200">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Filtered:</span>
              <span className="inline-flex items-center space-x-1 bg-slate-100 text-slate-700 px-2 py-0.5 rounded-full text-xs font-medium">
                <span>{selectedCategoryFilter}</span>
                <button
                  onClick={() => onSelectCategoryFilter(null)}
                  className="text-slate-400 hover:text-slate-600 focus:outline-none"
                >
                  <CategoryIcon name="X" className="w-3 h-3" />
                </button>
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Transactions list container */}
      <div className="flex-1 overflow-y-auto pr-1 space-y-2.5 min-h-0">
        {filteredTransactions.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-center p-6">
            <div className="p-3.5 bg-slate-50 rounded-full mb-3 text-slate-300">
              <CategoryIcon name="FileText" className="w-8 h-8" />
            </div>
            <p className="text-sm font-semibold text-slate-600">No transactions found</p>
            <p className="text-xs text-slate-400 mt-1 max-w-[240px]">
              {searchTerm || selectedCategoryFilter || typeFilter !== 'all'
                ? 'Try adjusting your filters or search terms to see results'
                : 'Start tracking by creating a transaction in the logging form'}
            </p>
          </div>
        ) : (
          filteredTransactions.map((t) => {
            const { color, icon } = getCategoryDetails(t.category, t.type);
            const isExpense = t.type === 'expense';

            return (
              <div
                key={t.id}
                className="group flex items-center justify-between p-3 rounded-xl border border-slate-100 hover:border-slate-200 bg-white hover:shadow-sm transition-all duration-200"
              >
                <div className="flex items-center space-x-3 min-w-0">
                  <div
                    className="w-9 h-9 rounded-xl flex items-center justify-center text-white shrink-0 shadow-sm"
                    style={{ backgroundColor: color }}
                  >
                    <CategoryIcon name={icon} className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center space-x-1.5">
                      <p className="text-xs font-bold text-slate-800 truncate">
                        {t.title}
                      </p>
                      <span className="text-[9px] font-medium text-slate-400 shrink-0 bg-slate-50 px-1.5 py-0.5 rounded-md border border-slate-100">
                        {t.category}
                      </span>
                    </div>
                    {t.notes && (
                      <p className="text-[10px] text-slate-400 truncate mt-0.5 italic">
                        {t.notes}
                      </p>
                    )}
                    <p className="text-[9px] text-slate-400 font-medium mt-0.5 flex items-center">
                      <CategoryIcon name="Calendar" className="w-2.5 h-2.5 mr-1" />
                      {new Date(t.date).toLocaleDateString(undefined, {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric',
                      })}
                    </p>
                  </div>
                </div>

                <div className="flex items-center space-x-3 shrink-0">
                  <span
                    className={`text-xs font-bold ${
                      isExpense ? 'text-slate-800' : 'text-emerald-600'
                    }`}
                  >
                    {isExpense ? '-' : '+'} ${t.amount.toLocaleString(undefined, {
                      minimumFractionDigits: 2,
                    })}
                  </span>

                  <button
                    onClick={() => onDeleteTransaction(t.id)}
                    className="text-slate-300 hover:text-rose-500 p-1.5 rounded-lg hover:bg-rose-50 opacity-0 group-hover:opacity-100 focus:opacity-100 focus:outline-none transition-all duration-200"
                    title="Delete Transaction"
                  >
                    <CategoryIcon name="Trash2" className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
