export interface User {
  id: number;
  name: string;
  email: string;
}

export interface AuthResponse {
  token: string;
  user: User;
}

export interface LoginData {
  email: string;
  password: string;
}

export interface RegisterData {
  name: string;
  email: string;
  password: string;
}

export interface Category {
  id: number;
  name: string;
}

export interface Expense {
  id: number;
  amount: number;
  categoryId: number;
  categoryName: string;
  date: string;
  description: string;
}

export interface CreateExpense {
  amount: number;
  categoryId: number;
  date: string;
  description: string;
}

export interface ExpenseSummary {
  category: string;
  total: number;
}

export interface MonthlyExpense {
  month: string;
  total: number;
}