import { useState } from 'react';
import { Wallet } from 'lucide-react';
import { Expense } from './lib/supabase';
import { ExpenseForm } from './components/ExpenseForm';
import { ExpenseList } from './components/ExpenseList';
import { ExpenseStats } from './components/ExpenseStats';
import { FilterBar } from './components/FilterBar';

const categories = [
  'Food & Dining',
  'Transportation',
  'Shopping',
  'Entertainment',
  'Bills & Utilities',
  'Healthcare',
  'Other',
];

function App() {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [filteredExpenses, setFilteredExpenses] = useState<Expense[]>([]);
  const [selectedCategory, setSelectedCategory] = useState('all');

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
    if (category === 'all') {
      setFilteredExpenses(expenses);
    } else {
      setFilteredExpenses(expenses.filter((exp) => exp.category === category));
    }
  };

  const addExpense = (newExpense: {
    description: string;
    amount: number;
    category: string;
    date: string;
  }) => {
    const expense: Expense = {
      id: Math.random().toString(36).substr(2, 9),
      ...newExpense,
    };

    const updatedExpenses = [expense, ...expenses];
    setExpenses(updatedExpenses);

    if (selectedCategory === 'all') {
      setFilteredExpenses(updatedExpenses);
    } else {
      setFilteredExpenses(
        updatedExpenses.filter((exp) => exp.category === selectedCategory)
      );
    }
  };

  const deleteExpense = (id: string) => {
    const updatedExpenses = expenses.filter((exp) => exp.id !== id);
    setExpenses(updatedExpenses);

    if (selectedCategory === 'all') {
      setFilteredExpenses(updatedExpenses);
    } else {
      setFilteredExpenses(
        updatedExpenses.filter((exp) => exp.category === selectedCategory)
      );
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="bg-blue-600 p-2 rounded-lg">
              <Wallet size={28} className="text-white" />
            </div>
            <h1 className="text-4xl font-bold text-gray-900">Expense Tracker</h1>
          </div>
          <p className="text-gray-600 ml-14">Keep track of your spending and stay on budget</p>
        </div>

        <ExpenseStats expenses={expenses} />

        <ExpenseForm onSubmit={addExpense} />

        <FilterBar
          selectedCategory={selectedCategory}
          onCategoryChange={handleCategoryChange}
          categories={categories}
        />

        <ExpenseList expenses={filteredExpenses} onDelete={deleteExpense} />
      </div>
    </div>
  );
}

export default App;
