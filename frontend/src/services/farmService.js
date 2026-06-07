import axios from 'axios';
import { getAuthSession } from './api';

const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use((config) => {
  const { token } = getAuthSession();
  if (token) {
    config.headers = {
      ...config.headers,
      Authorization: `Bearer ${token}`,
    };
  }
  return config;
});

function handleError(error) {
  const message = error?.response?.data?.detail || error?.response?.data?.message || error.message || 'Request failed';
  throw new Error(message);
}

export async function getFarms() {
  try {
    const response = await api.get('/farms');
    return response.data;
  } catch (error) {
    handleError(error);
  }
}

export async function getFarm(id) {
  try {
    const response = await api.get(`/farms/${id}`);
    return response.data;
  } catch (error) {
    handleError(error);
  }
}

export async function createFarm(payload) {
  try {
    const response = await api.post('/farms', payload);
    return response.data;
  } catch (error) {
    handleError(error);
  }
}

export async function updateFarm(id, payload) {
  try {
    const response = await api.put(`/farms/${id}`, payload);
    return response.data;
  } catch (error) {
    handleError(error);
  }
}

export async function deleteFarm(id) {
  try {
    const response = await api.delete(`/farms/${id}`);
    return response.data;
  } catch (error) {
    handleError(error);
  }
}
