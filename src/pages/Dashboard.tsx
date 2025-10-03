import React, { useState, useEffect } from 'react';
import { Expense, CreateExpense } from '../types';
import { expenseAPI } from '../services/api';
import ExpenseForm from '../components/ExpenseForm';
import ExpenseList from '../components/ExpenseList';

const Dashboard: React.FC = () => {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [editingExpense, setEditingExpense] = useState<Expense | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [isOnline, setIsOnline] = useState(true);

  useEffect(() => {
    // Add a small delay to prevent immediate API calls
    const timer = setTimeout(() => {
      fetchExpenses();
    }, 100);
    
    return () => clearTimeout(timer);
  }, []);

  const fetchExpenses = async () => {
    try {
      setLoading(true);
      setError('');
      const data = await expenseAPI.getExpenses();
      setExpenses(data);
    } catch (err: any) {
      console.error('API Error:', err);
      if (err.code === 'ECONNABORTED' || err.message?.includes('timeout')) {
        setError('Connection timeout. Please check if the backend server is running on port 5204.');
      } else if (err.code === 'ERR_NETWORK' || err.message?.includes('Network Error')) {
        setError('Cannot connect to server. Please ensure the backend is running on http://localhost:5204');
      } else {
        setError('Failed to fetch expenses. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleAddExpense = async (expenseData: CreateExpense) => {
    try {
      const newExpense = await expenseAPI.createExpense(expenseData);
      setExpenses([newExpense, ...expenses]);
      setShowForm(false);
    } catch (err) {
      setError('Failed to add expense');
    }
  };

  const handleUpdateExpense = async (expenseData: CreateExpense) => {
    if (!editingExpense) return;

    try {
      await expenseAPI.updateExpense(editingExpense.id, expenseData);
      await fetchExpenses();
      setEditingExpense(null);
    } catch (err) {
      setError('Failed to update expense');
    }
  };

  const handleDeleteExpense = async (id: number) => {
    if (!window.confirm('Are you sure you want to delete this expense?')) return;

    try {
      await expenseAPI.deleteExpense(id);
      setExpenses(expenses.filter(expense => expense.id !== id));
    } catch (err) {
      setError('Failed to delete expense');
    }
  };

  const handleEdit = (expense: Expense) => {
    setEditingExpense(expense);
    setShowForm(false);
  };

  const handleCancelEdit = () => {
    setEditingExpense(null);
  };

  const totalExpenses = expenses.reduce((sum, expense) => sum + expense.amount, 0);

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
          <div className="text-lg text-gray-600">Loading your dashboard...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Header Section */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <div className="flex items-center space-x-3 mb-2">
              <h1 className="text-4xl font-bold text-gray-900">Dashboard</h1>
              <div className={`flex items-center space-x-2 px-3 py-1 rounded-full text-sm font-medium ${
                error ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'
              }`}>
                <div className={`w-2 h-2 rounded-full ${
                  error ? 'bg-red-500' : 'bg-green-500'
                }`}></div>
                <span>{error ? 'Offline Mode' : 'Connected'}</span>
              </div>
            </div>
            <p className="text-gray-600">Track and manage your expenses</p>
          </div>
          <div className="text-right">
            <div className="text-sm text-gray-500">Total Expenses</div>
            <div className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              {formatCurrency(totalExpenses)}
            </div>
          </div>
        </div>
        
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-gradient-to-br from-blue-500 to-blue-600 p-6 rounded-2xl text-white shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-100 text-sm">Total Expenses</p>
                <p className="text-2xl font-bold">{formatCurrency(totalExpenses)}</p>
              </div>
              <div className="text-3xl">💸</div>
            </div>
          </div>
          <div className="bg-gradient-to-br from-green-500 to-green-600 p-6 rounded-2xl text-white shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-green-100 text-sm">Total Records</p>
                <p className="text-2xl font-bold">{expenses.length}</p>
              </div>
              <div className="text-3xl">📈</div>
            </div>
          </div>
          <div className="bg-gradient-to-br from-purple-500 to-purple-600 p-6 rounded-2xl text-white shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-purple-100 text-sm">This Month</p>
                <p className="text-2xl font-bold">{formatCurrency(totalExpenses)}</p>
              </div>
              <div className="text-3xl">📅</div>
            </div>
          </div>
        </div>
      </div>

      {error && (
        <div className="mb-6 bg-red-50 border-l-4 border-red-400 p-4 rounded-lg">
          <div className="flex items-start">
            <div className="text-red-400 text-xl mr-3">⚠️</div>
            <div>
              <div className="text-red-700 font-medium mb-2">{error}</div>
              <div className="text-red-600 text-sm">
                <p>You can still use the app in offline mode:</p>
                <ul className="list-disc list-inside mt-1 space-y-1">
                  <li>Add expenses (they won't be saved until backend is connected)</li>
                  <li>Test the UI functionality</li>
                  <li>Make sure backend server is running on port 5204</li>
                </ul>
              </div>
              <button
                onClick={() => {
                  setError('');
                  fetchExpenses();
                }}
                className="mt-3 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors text-sm font-medium"
              >
                🔄 Retry Connection
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 xl:grid-cols-4 gap-8">
        {/* Form Section */}
        <div className="xl:col-span-1">
          <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-gray-900">
                {editingExpense ? '✏️ Edit Expense' : showForm ? '➕ Add Expense' : '⚡ Quick Actions'}
              </h2>
              {!editingExpense && !showForm && (
                <button
                  onClick={() => setShowForm(true)}
                  className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-4 py-2 rounded-xl hover:from-blue-700 hover:to-indigo-700 transition-all duration-200 font-medium shadow-lg"
                >
                  ➕ Add
                </button>
              )}
            </div>

            {(showForm || editingExpense) ? (
              <ExpenseForm
                onSubmit={editingExpense ? handleUpdateExpense : handleAddExpense}
                expense={editingExpense || undefined}
                onCancel={editingExpense ? handleCancelEdit : () => setShowForm(false)}
              />
            ) : (
              <div className="text-center py-8">
                <div className="text-4xl mb-4">💳</div>
                <p className="text-gray-500 mb-4">Ready to add a new expense?</p>
                <button
                  onClick={() => setShowForm(true)}
                  className="bg-gradient-to-r from-green-500 to-green-600 text-white px-6 py-3 rounded-xl hover:from-green-600 hover:to-green-700 transition-all duration-200 font-semibold shadow-lg"
                >
                  ✨ Get Started
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Expenses List */}
        <div className="xl:col-span-3">
          <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900">📈 Recent Expenses</h2>
              <div className="text-sm text-gray-500">{expenses.length} total records</div>
            </div>
            <ExpenseList
              expenses={expenses}
              onEdit={handleEdit}
              onDelete={handleDeleteExpense}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;