import { useState } from 'react';
import { Transaction, DEFAULT_CATEGORIES } from '../types';
import { CategoryIcon } from './CategoryIcon';

interface SpendingChartProps {
  transactions: Transaction[];
  onSelectCategoryFilter: (category: string | null) => void;
  selectedCategoryFilter: string | null;
}

export function SpendingChart({
  transactions,
  onSelectCategoryFilter,
  selectedCategoryFilter,
}: SpendingChartProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  // Filter only expenses
  const expenses = transactions.filter((t) => t.type === 'expense');
  const totalExpense = expenses.reduce((sum, t) => sum + t.amount, 0);

  // Group by category
  const categoryTotals: Record<string, number> = {};
  expenses.forEach((t) => {
    categoryTotals[t.category] = (categoryTotals[t.category] || 0) + t.amount;
  });

  // Convert to array and sort by amount descending
  const chartData = Object.entries(categoryTotals)
    .map(([category, amount]) => {
      const catConfig = DEFAULT_CATEGORIES.find((c) => c.name === category) || {
        name: category,
        color: '#64748b',
        icon: 'Tag',
      };
      return {
        category,
        amount,
        percentage: totalExpense > 0 ? (amount / totalExpense) * 100 : 0,
        color: catConfig.color,
        icon: catConfig.icon,
      };
    })
    .sort((a, b) => b.amount - a.amount);

  // Donut calculations
  const r = 50;
  const cx = 80;
  const cy = 80;
  const strokeWidth = 14;
  const circumference = 2 * Math.PI * r;

  let accumulatedPercentage = 0;

  if (expenses.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-8 bg-white border border-slate-100 rounded-2xl h-[380px] shadow-sm">
        <div className="p-4 bg-slate-50 rounded-full mb-3 text-slate-400">
          <CategoryIcon name="TrendingDown" className="w-8 h-8" />
        </div>
        <p className="text-sm font-medium text-slate-600">No expenses recorded yet</p>
        <p className="text-xs text-slate-400 mt-1 text-center max-w-[200px]">
          Add your first expense transaction to view the breakdown chart
        </p>
      </div>
    );
  }

  // Find currently active item (hovered or selected)
  const activeItem = hoveredIndex !== null ? chartData[hoveredIndex] : null;

  return (
    <div className="flex flex-col bg-white border border-slate-100 rounded-2xl p-6 shadow-sm">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h3 className="text-base font-semibold text-slate-900">Spending Breakdown</h3>
          <p className="text-xs text-slate-500 mt-0.5">Distribution of monthly expenses</p>
        </div>
        {selectedCategoryFilter && (
          <button
            onClick={() => onSelectCategoryFilter(null)}
            className="text-xs font-medium text-emerald-600 hover:text-emerald-700 bg-emerald-50 hover:bg-emerald-100 px-2.5 py-1 rounded-full transition-colors duration-200"
          >
            Clear Filter
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
        {/* SVG Donut Chart */}
        <div className="sm:col-span-5 flex justify-center relative">
          <div className="relative w-[180px] h-[180px]">
            <svg
              viewBox="0 0 160 160"
              className="w-full h-full transform -rotate-90 select-none"
            >
              {/* Background circle */}
              <circle
                cx={cx}
                cy={cy}
                r={r}
                fill="transparent"
                stroke="#f1f5f9"
                strokeWidth={strokeWidth}
              />

              {chartData.map((item, index) => {
                const dashArray = `${(item.percentage / 100) * circumference} ${circumference}`;
                const dashOffset = -((accumulatedPercentage / 100) * circumference);
                accumulatedPercentage += item.percentage;

                const isHovered = hoveredIndex === index;
                const isSelected = selectedCategoryFilter === item.category;

                return (
                  <circle
                    key={item.category}
                    cx={cx}
                    cy={cy}
                    r={r}
                    fill="transparent"
                    stroke={item.color}
                    strokeWidth={isHovered || isSelected ? strokeWidth + 3 : strokeWidth}
                    strokeDasharray={dashArray}
                    strokeDashoffset={dashOffset}
                    strokeLinecap={item.percentage > 2 ? 'round' : 'butt'}
                    className="transition-all duration-300 cursor-pointer origin-center"
                    style={{
                      filter: isHovered || isSelected ? `drop-shadow(0 4px 6px ${item.color}33)` : 'none',
                      opacity: hoveredIndex !== null && !isHovered ? 0.7 : 1,
                    }}
                    onMouseEnter={() => setHoveredIndex(index)}
                    onMouseLeave={() => setHoveredIndex(null)}
                    onClick={() => {
                      onSelectCategoryFilter(
                        selectedCategoryFilter === item.category ? null : item.category
                      );
                    }}
                  />
                );
              })}
            </svg>

            {/* Inner Content (Total or Hover details) */}
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none text-center px-4">
              {activeItem ? (
                <div className="animate-fade-in duration-200">
                  <div
                    className="w-7 h-7 mx-auto rounded-full flex items-center justify-center mb-1 text-white shadow-sm"
                    style={{ backgroundColor: activeItem.color }}
                  >
                    <CategoryIcon name={activeItem.icon} className="w-3.5 h-3.5" />
                  </div>
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 truncate max-w-[110px]">
                    {activeItem.category}
                  </p>
                  <p className="text-base font-bold text-slate-900 leading-tight">
                    ${activeItem.amount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </p>
                  <p className="text-[10px] text-slate-500 font-medium">
                    {activeItem.percentage.toFixed(1)}%
                  </p>
                </div>
              ) : (
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                    Total Spending
                  </p>
                  <p className="text-xl font-bold text-slate-900 leading-tight mt-0.5">
                    ${totalExpense.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </p>
                  <p className="text-[10px] text-slate-400 font-medium">
                    {expenses.length} transaction{expenses.length !== 1 && 's'}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Legend / Stats List */}
        <div className="sm:col-span-7 flex flex-col space-y-2 max-h-[220px] overflow-y-auto pr-1">
          {chartData.map((item, index) => {
            const isHovered = hoveredIndex === index;
            const isSelected = selectedCategoryFilter === item.category;

            return (
              <div
                key={item.category}
                className={`flex items-center justify-between p-2 rounded-xl border transition-all duration-200 cursor-pointer ${
                  isSelected
                    ? 'bg-slate-50 border-slate-200 ring-1 ring-slate-200'
                    : isHovered
                    ? 'bg-slate-50/50 border-slate-100'
                    : 'bg-transparent border-transparent hover:bg-slate-50/30'
                }`}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                onClick={() => {
                  onSelectCategoryFilter(
                    selectedCategoryFilter === item.category ? null : item.category
                  );
                }}
              >
                <div className="flex items-center space-x-2.5 min-w-0">
                  <div
                    className="w-7 h-7 rounded-lg flex items-center justify-center text-white shrink-0 shadow-sm"
                    style={{ backgroundColor: item.color }}
                  >
                    <CategoryIcon name={item.icon} className="w-3.5 h-3.5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-slate-800 truncate">
                      {item.category}
                    </p>
                    <p className="text-[10px] text-slate-400">
                      {item.percentage.toFixed(1)}% of expenses
                    </p>
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-xs font-bold text-slate-900">
                    ${item.amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
