import axios from 'axios';

const BASE_URL = 'http://localhost:8080/hisabkitab/api';
const TRANSACTIONS_URL = `${BASE_URL}/transactions`;
const AUTH_URL = `${BASE_URL}/auth`;

// Build-in support for session cookies (HttpSession)
const api = axios.create({
  withCredentials: true,
});

export interface Transaction {
  id?: number;
  amount: number;
  type: 'income' | 'expense';
  description: string;
  date: string;
}

export interface User {
  id?: number;
  name: string;
  email: string;
  password?: string;
}

// ── Auth Endpoints ──────────────────────────────────────────
export const login = async (credentials: Partial<User>) => {
  const response = await api.post(`${AUTH_URL}/login`, credentials);
  return response.data;
};

export const signup = async (userData: User) => {
  const response = await api.post(`${AUTH_URL}/signup`, userData);
  return response.data;
};

export const logout = async () => {
  const response = await api.post(`${AUTH_URL}/logout`);
  return response.data;
};

export const getMe = async () => {
  const response = await api.get(`${AUTH_URL}/me`);
  return response.data;
};

// ── Transaction Endpoints ────────────────────────────────────
export const getTransactions = async (filters: any = {}) => {
  const { type, startDate, endDate } = filters;
  const params = new URLSearchParams();
  if (type && type !== 'all') params.append('type', type);
  if (startDate && endDate) {
    params.append('startDate', startDate);
    params.append('endDate', endDate);
  }

  const query = params.toString();
  const response = await api.get(`${TRANSACTIONS_URL}${query ? '?' + query : ''}`);
  return response.data;
};

export const addTransaction = async (transaction: Transaction) => {
  const response = await api.post(TRANSACTIONS_URL, transaction);
  return response.data;
};

export const updateTransaction = async (id: number, transaction: Transaction) => {
  const response = await api.put(`${TRANSACTIONS_URL}/${id}`, transaction);
  return response.data;
};

export const deleteTransaction = async (id: number) => {
  const response = await api.delete(`${TRANSACTIONS_URL}/${id}`);
  return response.data;
};
