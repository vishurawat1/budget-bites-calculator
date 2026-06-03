import axios from 'axios';
import { BudgetState, FoodItem } from '@/types/wedding';

const hostname = typeof window !== 'undefined' ? window.location.hostname : 'localhost';
const API_BASE_URL = import.meta.env.VITE_API_URL || `http://${hostname}:5001/api`;

const api = axios.create({
    baseURL: API_BASE_URL,
});

export const getBudgets = async (token: string) => {
    const response = await api.get('/budgets', {
        headers: { Authorization: `Bearer ${token}` }
    });
    return response.data;
};

export const getBudget = async (id: string, token: string) => {
    const response = await api.get(`/budgets/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
    });
    return response.data;
};

export const createBudget = async (token: string, data: Partial<{ state: BudgetState; customFoodItems: FoodItem[]; itemNameOverrides: Record<string, string> }>) => {
    const response = await api.post('/budgets', data, {
        headers: { Authorization: `Bearer ${token}` }
    });
    return response.data;
};

export const updateBudget = async (id: string, token: string, data: {
    state: BudgetState;
    customFoodItems: FoodItem[];
    itemNameOverrides: Record<string, string>;
}) => {
    const response = await api.put(`/budgets/${id}`, data, {
        headers: { Authorization: `Bearer ${token}` }
    });
    return response.data;
};

export const deleteBudget = async (id: string, token: string) => {
    const response = await api.delete(`/budgets/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
    });
    return response.data;
};

// Master Items
export const getMasterItems = async () => {
    const response = await api.get('/master-items');
    return response.data;
};

export const seedMasterItems = async (items: FoodItem[]) => {
    const response = await api.post('/master-items/seed', { items });
    return response.data;
};

export const updateMasterItem = async (id: string, item: Partial<FoodItem>) => {
    const response = await api.put(`/master-items/${id}`, item);
    return response.data;
};

export const deleteMasterItem = async (id: string) => {
    const response = await api.delete(`/master-items/${id}`);
    return response.data;
};


export default api;
