import { DollarSign, TrendingUp, Calendar } from 'lucide-react';
import { Expense } from '../lib/supabase';

interface ExpenseStatsProps {
  expenses: Expense[];
}

export function ExpenseStats({ expenses }: ExpenseStatsProps) {
  const total = expenses.reduce((sum, expense) => sum + expense.amount, 0);

  const currentMonth = new Date().getMonth();
  const currentYear = new Date().getFullYear();

  const monthlyExpenses = expenses.filter((expense) => {
    const expenseDate = new Date(expense.date);
    return (
      expenseDate.getMonth() === currentMonth &&
      expenseDate.getFullYear() === currentYear
    );
  });

  const monthlyTotal = monthlyExpenses.reduce((sum, expense) => sum + expense.amount, 0);

  const categoryTotals = expenses.reduce((acc, expense) => {
    acc[expense.category] = (acc[expense.category] || 0) + expense.amount;
    return acc;
  }, {} as Record<string, number>);

  const topCategory = Object.entries(categoryTotals).sort((a, b) => b[1] - a[1])[0];

  const formatAmount = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
      <div className="bg-white rounded-xl shadow-sm p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-600 mb-1">Total Expenses</p>
            <p className="text-3xl font-bold text-gray-900">{formatAmount(total)}</p>
          </div>
          <div className="bg-blue-100 p-3 rounded-lg">
            <DollarSign size={24} className="text-blue-600" />
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-600 mb-1">This Month</p>
            <p className="text-3xl font-bold text-gray-900">{formatAmount(monthlyTotal)}</p>
          </div>
          <div className="bg-green-100 p-3 rounded-lg">
            <Calendar size={24} className="text-green-600" />
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-600 mb-1">Top Category</p>
            <p className="text-xl font-bold text-gray-900 truncate">
              {topCategory ? topCategory[0] : 'N/A'}
            </p>
            {topCategory && (
              <p className="text-sm text-gray-500 mt-1">{formatAmount(topCategory[1])}</p>
            )}
          </div>
          <div className="bg-orange-100 p-3 rounded-lg">
            <TrendingUp size={24} className="text-orange-600" />
          </div>
        </div>
      </div>
    </div>
  );
}
