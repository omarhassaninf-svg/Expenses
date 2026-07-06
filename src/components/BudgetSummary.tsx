import { useState } from 'react';
import { Transaction, DEFAULT_CATEGORIES } from '../types';
import { CategoryIcon } from './CategoryIcon';

interface BudgetSummaryProps {
  transactions: Transaction[];
  categoryBudgets: Record<string, number>;
  monthlyLimit: number;
  onUpdateCategoryBudget: (category: string, amount: number) => void;
  onUpdateMonthlyLimit: (amount: number) => void;
}

export function BudgetSummary({
  transactions,
  categoryBudgets,
  monthlyLimit,
  onUpdateCategoryBudget,
  onUpdateMonthlyLimit,
}: BudgetSummaryProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [tempMonthlyLimit, setTempMonthlyLimit] = useState(monthlyLimit.toString());
  const [tempCategoryBudgets, setTempCategoryBudgets] = useState<Record<string, string>>(() => {
    const initial: Record<string, string> = {};
    DEFAULT_CATEGORIES.forEach((c) => {
      initial[c.name] = (categoryBudgets[c.name] || 0).toString();
    });
    return initial;
  });

  // Calculate actual spending by category
  const expenses = transactions.filter((t) => t.type === 'expense');
  const totalExpense = expenses.reduce((sum, t) => sum + t.amount, 0);

  const categoryTotals: Record<string, number> = {};
  expenses.forEach((t) => {
    categoryTotals[t.category] = (categoryTotals[t.category] || 0) + t.amount;
  });

  const handleSave = () => {
    const limitNum = parseFloat(tempMonthlyLimit) || 0;
    onUpdateMonthlyLimit(limitNum);

    Object.entries(tempCategoryBudgets).forEach(([cat, val]) => {
      const budgetVal = parseFloat(val as string) || 0;
      onUpdateCategoryBudget(cat, budgetVal);
    });

    setIsEditing(false);
  };

  const handleCancel = () => {
    setTempMonthlyLimit(monthlyLimit.toString());
    const resetCats: Record<string, string> = {};
    DEFAULT_CATEGORIES.forEach((c) => {
      resetCats[c.name] = (categoryBudgets[c.name] || 0).toString();
    });
    setTempCategoryBudgets(resetCats);
    setIsEditing(false);
  };

  // Monthly progress calculations
  const monthlyPercent = monthlyLimit > 0 ? (totalExpense / monthlyLimit) * 100 : 0;
  let monthlyBarColor = 'bg-emerald-500';
  let monthlyTextColor = 'text-emerald-600';
  let monthlyBgColor = 'bg-emerald-50';

  if (monthlyPercent > 100) {
    monthlyBarColor = 'bg-rose-500';
    monthlyTextColor = 'text-rose-600';
    monthlyBgColor = 'bg-rose-50';
  } else if (monthlyPercent > 80) {
    monthlyBarColor = 'bg-amber-500';
    monthlyTextColor = 'text-amber-600';
    monthlyBgColor = 'bg-amber-50';
  }

  return (
    <div className="flex flex-col bg-white border border-slate-100 rounded-2xl p-6 shadow-sm">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h3 className="text-base font-semibold text-slate-900">Budget Controls</h3>
          <p className="text-xs text-slate-500 mt-0.5">Track and enforce spending limits</p>
        </div>
        {!isEditing ? (
          <button
            onClick={() => {
              setIsEditing(true);
              // Refresh temp values
              setTempMonthlyLimit(monthlyLimit.toString());
              const currentCats: Record<string, string> = {};
              DEFAULT_CATEGORIES.forEach((c) => {
                currentCats[c.name] = (categoryBudgets[c.name] || 0).toString();
              });
              setTempCategoryBudgets(currentCats);
            }}
            className="flex items-center space-x-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900 bg-slate-50 hover:bg-slate-100 border border-slate-200 px-3 py-1.5 rounded-xl transition-all duration-200"
          >
            <CategoryIcon name="Edit3" className="w-3.5 h-3.5" />
            <span>Adjust Budgets</span>
          </button>
        ) : (
          <div className="flex items-center space-x-2">
            <button
              onClick={handleCancel}
              className="text-xs font-semibold text-slate-500 hover:text-slate-700 px-2.5 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              className="text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-700 px-3 py-1.5 rounded-lg shadow-sm transition-colors"
            >
              Save
            </button>
          </div>
        )}
      </div>

      {isEditing ? (
        // EDIT MODE
        <div className="space-y-4 animate-fade-in duration-200">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Overall Monthly Budget Limit ($)
            </label>
            <div className="relative">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 font-medium text-sm">$</span>
              <input
                type="number"
                value={tempMonthlyLimit}
                onChange={(e) => setTempMonthlyLimit(e.target.value)}
                placeholder="e.g. 3000"
                min="0"
                className="w-full pl-7 pr-4 py-2 text-sm bg-slate-50 border border-slate-200 focus:border-slate-400 focus:bg-white rounded-xl outline-none transition-all duration-200 font-medium text-slate-800"
              />
            </div>
          </div>

          <div className="border-t border-slate-100 pt-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
              Category Budget Caps
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[220px] overflow-y-auto pr-1">
              {DEFAULT_CATEGORIES.map((cat) => (
                <div key={cat.name} className="flex flex-col bg-slate-50 border border-slate-100 p-2.5 rounded-xl">
                  <div className="flex items-center space-x-1.5 mb-1.5">
                    <span
                      className="w-2.5 h-2.5 rounded-full"
                      style={{ backgroundColor: cat.color }}
                    />
                    <span className="text-xs font-semibold text-slate-700 truncate">{cat.name}</span>
                  </div>
                  <div className="relative">
                    <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400 text-xs font-medium">$</span>
                    <input
                      type="number"
                      value={tempCategoryBudgets[cat.name] || ''}
                      onChange={(e) =>
                        setTempCategoryBudgets({
                          ...tempCategoryBudgets,
                          [cat.name]: e.target.value,
                        })
                      }
                      placeholder="No limit"
                      min="0"
                      className="w-full pl-6 pr-3 py-1 text-xs bg-white border border-slate-200 focus:border-slate-400 rounded-lg outline-none transition-all duration-200 font-medium text-slate-800"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        // VIEW MODE
        <div className="space-y-5">
          {/* Overall Monthly limit Card */}
          <div className={`p-4 rounded-2xl border border-slate-100 shadow-sm ${monthlyBgColor}`}>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold text-slate-600">Total Monthly Spend</span>
              <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${monthlyBgColor} ${monthlyTextColor} border`}>
                {monthlyLimit > 0
                  ? `${monthlyPercent.toFixed(0)}% of $${monthlyLimit.toLocaleString()}`
                  : 'No limit set'}
              </span>
            </div>
            <div className="flex items-baseline space-x-1">
              <span className="text-2xl font-black text-slate-900">
                ${totalExpense.toLocaleString(undefined, { minimumFractionDigits: 2 })}
              </span>
              {monthlyLimit > 0 && (
                <span className="text-xs text-slate-500 font-medium">
                  / ${monthlyLimit.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                </span>
              )}
            </div>

            {monthlyLimit > 0 && (
              <div className="mt-3">
                <div className="w-full bg-slate-200/60 rounded-full h-2 overflow-hidden">
                  <div
                    className={`h-full ${monthlyBarColor} transition-all duration-500`}
                    style={{ width: `${Math.min(monthlyPercent, 100)}%` }}
                  />
                </div>
                {monthlyPercent > 100 && (
                  <div className="flex items-center space-x-1.5 mt-2 text-[10px] font-bold text-rose-600">
                    <CategoryIcon name="AlertTriangle" className="w-3.5 h-3.5 shrink-0" />
                    <span>Warning: You have exceeded your monthly budget limit!</span>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Category Budgets Grid */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3.5">
              Category Spending & Targets
            </h4>
            <div className="space-y-3 max-h-[220px] overflow-y-auto pr-1">
              {DEFAULT_CATEGORIES.map((cat) => {
                const limit = categoryBudgets[cat.name] || 0;
                const spent = categoryTotals[cat.name] || 0;
                const percent = limit > 0 ? (spent / limit) * 100 : 0;

                let catBarColor = 'bg-slate-800';
                let catBadgeColor = 'bg-slate-50 text-slate-600';
                if (limit > 0) {
                  if (percent > 100) {
                    catBarColor = 'bg-rose-500';
                    catBadgeColor = 'bg-rose-50 text-rose-600 border border-rose-100';
                  } else if (percent > 80) {
                    catBarColor = 'bg-amber-500';
                    catBadgeColor = 'bg-amber-50 text-amber-600 border border-amber-100';
                  } else {
                    catBarColor = 'bg-emerald-500';
                    catBadgeColor = 'bg-emerald-50 text-emerald-600 border border-emerald-100';
                  }
                }

                return (
                  <div key={cat.name} className="flex flex-col p-2.5 rounded-xl border border-slate-50 bg-slate-50/20 hover:bg-slate-50/50 transition-colors">
                    <div className="flex items-center justify-between mb-1.5">
                      <div className="flex items-center space-x-2 min-w-0">
                        <div
                          className="w-6 h-6 rounded-md flex items-center justify-center text-white shrink-0 shadow-sm"
                          style={{ backgroundColor: cat.color }}
                        >
                          <CategoryIcon name={cat.icon} className="w-3 h-3" />
                        </div>
                        <span className="text-xs font-bold text-slate-700 truncate">{cat.name}</span>
                      </div>
                      <div className="flex items-center space-x-2 shrink-0">
                        <span className="text-xs font-bold text-slate-800">
                          ${spent.toLocaleString(undefined, { minimumFractionDigits: 0, maximumFractionDigits: 0 })}
                        </span>
                        {limit > 0 && (
                          <span className={`text-[10px] font-extrabold px-1.5 py-0.5 rounded-md ${catBadgeColor}`}>
                            {percent.toFixed(0)}%
                          </span>
                        )}
                      </div>
                    </div>

                    {limit > 0 ? (
                      <div className="space-y-1">
                        <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
                          <div
                            className={`h-full ${catBarColor} transition-all duration-500`}
                            style={{ width: `${Math.min(percent, 100)}%` }}
                          />
                        </div>
                        <div className="flex justify-between items-center text-[9px] font-medium text-slate-400">
                          <span>Budget Limit: ${limit.toLocaleString()}</span>
                          <span>Remaining: ${(limit - spent).toLocaleString(undefined, { minimumFractionDigits: 0, maximumFractionDigits: 0 })}</span>
                        </div>
                      </div>
                    ) : (
                      <span className="text-[10px] text-slate-400 font-medium">No limit set</span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
