import axios from 'axios';
import { AuthResponse, LoginData, RegisterData, Expense, CreateExpense, Category, ExpenseSummary, MonthlyExpense } from '../types';

const API_BASE_URL = 'http://localhost:5204/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 5000, // 5 second timeout
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth API
export const authAPI = {
  login: (data: LoginData): Promise<AuthResponse> =>
    api.post('/auth/login', data).then(res => res.data),
  
  register: (data: RegisterData): Promise<AuthResponse> =>
    api.post('/auth/register', data).then(res => res.data),
};

// Expense API
export const expenseAPI = {
  getExpenses: (categoryId?: number, startDate?: string, endDate?: string): Promise<Expense[]> =>
    api.get('/expense', { params: { categoryId, startDate, endDate } }).then(res => res.data),
  
  createExpense: (data: CreateExpense): Promise<Expense> =>
    api.post('/expense', data).then(res => res.data),
  
  updateExpense: (id: number, data: CreateExpense): Promise<void> =>
    api.put(`/expense/${id}`, data).then(res => res.data),
  
  deleteExpense: (id: number): Promise<void> =>
    api.delete(`/expense/${id}`).then(res => res.data),
  
  getCategorySummary: (): Promise<ExpenseSummary[]> =>
    api.get('/expense/summary/category').then(res => res.data),
  
  getMonthlySummary: (): Promise<MonthlyExpense[]> =>
    api.get('/expense/summary/monthly').then(res => res.data),
};

// Category API
export const categoryAPI = {
  getCategories: (): Promise<Category[]> =>
    api.get('/category').then(res => res.data),
};