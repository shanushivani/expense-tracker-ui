import React, { useState, useEffect } from 'react';
import { Category, CreateExpense, Expense } from '../types';
import { categoryAPI } from '../services/api';

interface ExpenseFormProps {
  onSubmit: (expense: CreateExpense) => void;
  expense?: Expense;
  onCancel?: () => void;
}

const ExpenseForm: React.FC<ExpenseFormProps> = ({ onSubmit, expense, onCancel }) => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [amountInput, setAmountInput] = useState<string>(expense?.amount?.toString() || '');
  const [formData, setFormData] = useState({
    categoryId: expense?.categoryId || 0,
    date: expense?.date ? expense.date.split('T')[0] : new Date().toISOString().split('T')[0],
    description: expense?.description || '',
  });

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const data = await categoryAPI.getCategories();
        setCategories(data);
        if (!expense && data.length > 0) {
          setFormData(prev => ({ ...prev, categoryId: data[0].id }));
        }
      } catch (error) {
        console.error('Failed to fetch categories:', error);
        // Provide default categories if API fails
        const defaultCategories = [
          { id: 1, name: 'Food & Dining' },
          { id: 2, name: 'Transportation' },
          { id: 3, name: 'Shopping' },
          { id: 4, name: 'Entertainment' },
          { id: 5, name: 'Bills & Utilities' },
          { id: 6, name: 'Healthcare' },
          { id: 7, name: 'Other' }
        ];
        setCategories(defaultCategories);
        if (!expense) {
          setFormData(prev => ({ ...prev, categoryId: defaultCategories[0].id }));
        }
      }
    };

    fetchCategories();
  }, [expense]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const amount = parseFloat(amountInput);
    if (isNaN(amount) || amount <= 0) {
      alert('Please enter a valid amount');
      return;
    }
    onSubmit({
      ...formData,
      amount
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    if (name === 'amount') {
      setAmountInput(value);
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: name === 'categoryId' ? parseInt(value) : value,
      }));
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-2">
        <label htmlFor="amount" className="flex items-center text-sm font-semibold text-gray-700">
          <span className="text-green-600 mr-2">₹</span>
          Amount
        </label>
        <div className="relative">
          <input
            type="number"
            id="amount"
            name="amount"
            step="0.01"
            min="0"
            value={amountInput}
            onChange={handleChange}
            placeholder="Enter amount in rupees"
            required
            className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all duration-200 text-lg font-medium"
          />
        </div>
      </div>

      <div className="space-y-2">
        <label htmlFor="categoryId" className="flex items-center text-sm font-semibold text-gray-700">
          <span className="text-purple-600 mr-2">📊</span>
          Category
        </label>
        <select
          id="categoryId"
          name="categoryId"
          value={formData.categoryId}
          onChange={handleChange}
          required
          className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all duration-200 text-lg"
        >
          <option value="">Select a category</option>
          {categories.map(category => (
            <option key={category.id} value={category.id}>
              {category.name}
            </option>
          ))}
        </select>
      </div>

      <div className="space-y-2">
        <label htmlFor="date" className="flex items-center text-sm font-semibold text-gray-700">
          <span className="text-blue-600 mr-2">📅</span>
          Date
        </label>
        <input
          type="date"
          id="date"
          name="date"
          value={formData.date}
          onChange={handleChange}
          required
          className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all duration-200 text-lg"
        />
      </div>

      <div className="space-y-2">
        <label htmlFor="description" className="flex items-center text-sm font-semibold text-gray-700">
          <span className="text-orange-600 mr-2">📝</span>
          Description
        </label>
        <textarea
          id="description"
          name="description"
          value={formData.description}
          onChange={handleChange}
          rows={3}
          placeholder="Add a note about this expense..."
          className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all duration-200 resize-none"
        />
      </div>

      <div className="flex space-x-3 pt-4">
        <button
          type="submit"
          className="flex-1 bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-3 rounded-xl hover:from-blue-700 hover:to-indigo-700 focus:outline-none focus:ring-4 focus:ring-blue-200 transition-all duration-200 font-semibold shadow-lg hover:shadow-xl"
        >
          {expense ? '✨ Update Expense' : '➕ Add Expense'}
        </button>
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="px-6 py-3 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 focus:outline-none focus:ring-4 focus:ring-gray-200 transition-all duration-200 font-semibold"
          >
            ❌ Cancel
          </button>
        )}
      </div>
    </form>
  );
};

export default ExpenseForm;