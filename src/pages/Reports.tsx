import React, { useState, useEffect } from 'react';
import { ExpenseSummary, MonthlyExpense, Expense } from '../types';
import { expenseAPI } from '../services/api';
import Charts from '../components/Charts';

const Reports: React.FC = () => {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [categorySummary, setCategorySummary] = useState<ExpenseSummary[]>([]);
  const [monthlySummary, setMonthlySummary] = useState<MonthlyExpense[]>([]);
  const [selectedMonth, setSelectedMonth] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchExpenses();
  }, []);

  const fetchExpenses = async () => {
    try {
      setLoading(true);
      const data = await expenseAPI.getExpenses();
      setExpenses(data);
      processExpenseData(data);
    } catch (err) {
      console.error('Failed to fetch expenses:', err);
      setError('No expenses found. Add some expenses to see reports.');
      setExpenses([]);
      setCategorySummary([]);
      setMonthlySummary([]);
    } finally {
      setLoading(false);
    }
  };

  const processExpenseData = (expenseData: Expense[]) => {
    if (expenseData.length === 0) {
      setCategorySummary([]);
      setMonthlySummary([]);
      setSelectedMonth('');
      return;
    }

    // Process category summary
    const categoryMap = new Map<string, number>();
    expenseData.forEach(expense => {
      const current = categoryMap.get(expense.categoryName) || 0;
      categoryMap.set(expense.categoryName, current + expense.amount);
    });
    
    const categories: ExpenseSummary[] = Array.from(categoryMap.entries()).map(([category, total]) => ({
      category,
      total
    }));
    setCategorySummary(categories);

    // Process monthly summary
    const monthMap = new Map<string, number>();
    expenseData.forEach(expense => {
      const date = new Date(expense.date);
      const monthKey = `${date.toLocaleString('default', { month: 'short' })} ${date.getFullYear()}`;
      const current = monthMap.get(monthKey) || 0;
      monthMap.set(monthKey, current + expense.amount);
    });
    
    const months: MonthlyExpense[] = Array.from(monthMap.entries())
      .map(([month, total]) => ({ month, total }))
      .sort((a, b) => new Date(a.month).getTime() - new Date(b.month).getTime());
    
    setMonthlySummary(months);
    
    // Set current month as default
    const currentMonth = `${new Date().toLocaleString('default', { month: 'short' })} ${new Date().getFullYear()}`;
    const availableMonth = months.find(m => m.month === currentMonth)?.month || months[months.length - 1]?.month || '';
    setSelectedMonth(availableMonth);
  };

  const getMonthlyExpenses = (month: string) => {
    if (!month) return [];
    
    return expenses.filter(expense => {
      const date = new Date(expense.date);
      const expenseMonth = `${date.toLocaleString('default', { month: 'short' })} ${date.getFullYear()}`;
      return expenseMonth === month;
    }).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  };

  const totalExpenses = categorySummary.reduce((sum, item) => sum + item.total, 0);
  const highestCategory = categorySummary.reduce((max, item) => 
    item.total > max.total ? item : max, { category: '', total: 0 });

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
    }).format(amount);
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <div className="text-lg text-gray-600">Loading reports...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 mb-2">📊 Reports & Analytics</h1>
            <p className="text-gray-600">Visualize your spending patterns</p>
          </div>
          {error && (
            <div className="flex items-center space-x-2 px-4 py-2 bg-orange-100 text-orange-700 rounded-lg">
              <span>🔄</span>
              <span className="text-sm font-medium">Demo Mode</span>
            </div>
          )}
        </div>
      </div>

      {error && (
        <div className="mb-6 bg-orange-50 border-l-4 border-orange-400 p-4 rounded-lg">
          <div className="flex items-start">
            <div className="text-orange-400 text-xl mr-3">📊</div>
            <div>
              <div className="text-orange-700 font-medium mb-2">{error}</div>
              <div className="text-orange-600 text-sm">
                <p>Start adding expenses from the Dashboard to see your personalized reports.</p>
                <p className="mt-1">Your spending analytics will appear here once you have data.</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {!error && expenses.length > 0 && (
        <div className="mb-6 bg-green-50 border-l-4 border-green-400 p-4 rounded-lg">
          <div className="flex items-start">
            <div className="text-green-400 text-xl mr-3">✅</div>
            <div>
              <div className="text-green-700 font-medium mb-2">Your Personal Reports</div>
              <div className="text-green-600 text-sm">
                <p>Viewing analytics based on your {expenses.length} expense records.</p>
                <p className="mt-1">Data updates automatically as you add new expenses.</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 p-6 rounded-2xl text-white shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-blue-100 text-sm font-medium">Total Expenses</h3>
              <p className="text-3xl font-bold">
                {formatCurrency(totalExpenses)}
              </p>
            </div>
            <div className="text-3xl">💰</div>
          </div>
        </div>
        
        <div className="bg-gradient-to-br from-green-500 to-green-600 p-6 rounded-2xl text-white shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-green-100 text-sm font-medium">Categories</h3>
              <p className="text-3xl font-bold">
                {categorySummary.length}
              </p>
            </div>
            <div className="text-3xl">📊</div>
          </div>
        </div>
        
        <div className="bg-gradient-to-br from-purple-500 to-purple-600 p-6 rounded-2xl text-white shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-purple-100 text-sm font-medium">Top Category</h3>
              <p className="text-xl font-bold">
                {highestCategory.category || 'N/A'}
              </p>
              <p className="text-purple-100 text-sm">
                {formatCurrency(highestCategory.total)}
              </p>
            </div>
            <div className="text-3xl">🏆</div>
          </div>
        </div>
      </div>

      {/* Charts */}
      <Charts categorySummary={categorySummary} monthlySummary={monthlySummary} />

      {/* Monthly Report Section */}
      <div className="mt-8 bg-white p-6 rounded-2xl shadow-lg border border-gray-100">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold text-gray-900 flex items-center">
            <span className="mr-2">📅</span>
            Monthly Expense Report
          </h3>
          <select
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          >
            {monthlySummary.map((month) => (
              <option key={month.month} value={month.month}>
                {month.month}
              </option>
            ))}
          </select>
        </div>

        {selectedMonth && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div className="bg-gradient-to-r from-indigo-500 to-purple-600 p-4 rounded-xl text-white">
              <h4 className="text-indigo-100 text-sm font-medium">Total Spent in {selectedMonth}</h4>
              <p className="text-2xl font-bold">
                {formatCurrency(monthlySummary.find(m => m.month === selectedMonth)?.total || 0)}
              </p>
            </div>
            <div className="bg-gradient-to-r from-green-500 to-teal-600 p-4 rounded-xl text-white">
              <h4 className="text-green-100 text-sm font-medium">Number of Transactions</h4>
              <p className="text-2xl font-bold">
                {getMonthlyExpenses(selectedMonth).length}
              </p>
            </div>
          </div>
        )}

        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Date
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Category
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Description
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Amount
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {getMonthlyExpenses(selectedMonth).length > 0 ? getMonthlyExpenses(selectedMonth).map((expense) => (
                <tr key={expense.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {new Date(expense.date).toLocaleDateString('en-IN')}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-blue-100 text-blue-800">
                      {expense.categoryName}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900">
                    {expense.description || '-'}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {formatCurrency(expense.amount)}
                  </td>
                </tr>
              )) : (
                <tr>
                  <td colSpan={4} className="px-6 py-8 text-center text-gray-500">
                    <div className="text-4xl mb-2">📅</div>
                    <p>No expenses found for {selectedMonth}</p>
                    <p className="text-sm mt-1">Add some expenses to see them here</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Category Breakdown Table */}
      {categorySummary.length > 0 && (
        <div className="mt-8 bg-white p-6 rounded-2xl shadow-lg border border-gray-100">
          <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
            <span className="mr-2">📋</span>
            Category Breakdown
          </h3>
          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Category
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Amount
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Percentage
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {categorySummary.map((item, index) => (
                  <tr key={index}>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {item.category}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {formatCurrency(item.total)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {((item.total / totalExpenses) * 100).toFixed(1)}%
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default Reports;