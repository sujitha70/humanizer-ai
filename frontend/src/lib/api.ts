import axios from 'axios';
import { supabase } from './supabase';
import { HumanizeRequest, HumanizeResponse, GenerationRecord, UserStats } from '../types';

let rawUrl = (import.meta.env.VITE_API_URL || 'http://localhost:5000/api').trim();
// Remove trailing slashes
rawUrl = rawUrl.replace(/\/+$/, '');
// Ensure it points to /api if not already
const API_URL = rawUrl.endsWith('/api') ? rawUrl : `${rawUrl}/api`;

export const apiClient = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Interceptor to attach auth bearer token
apiClient.interceptors.request.use(async (config) => {
  try {
    const { data: { session } } = await supabase.auth.getSession();
    if (session?.access_token) {
      config.headers.Authorization = `Bearer ${session.access_token}`;
      return config;
    }

    // Check local demo token if in demo guest mode
    const demoToken = localStorage.getItem('humanly_demo_token');
    if (demoToken) {
      config.headers.Authorization = `Bearer ${demoToken}`;
    }
  } catch (err) {
    // Ignore error
  }
  return config;
});

export const api = {
  // Humanizer
  async humanize(data: HumanizeRequest): Promise<HumanizeResponse> {
    const res = await apiClient.post<HumanizeResponse>('/humanize', data);
    return res.data;
  },

  // History
  async getHistory(search?: string, limit?: number): Promise<GenerationRecord[]> {
    const res = await apiClient.get<{ success: boolean; data: GenerationRecord[] }>('/history', {
      params: { search, limit }
    });
    return res.data.data;
  },

  async getHistoryById(id: string): Promise<GenerationRecord> {
    const res = await apiClient.get<{ success: boolean; data: GenerationRecord }>(`/history/${id}`);
    return res.data.data;
  },

  async deleteHistory(id: string): Promise<void> {
    await apiClient.delete(`/history/${id}`);
  },

  async clearHistory(): Promise<void> {
    await apiClient.delete('/history');
  },

  // Stats
  async getStats(): Promise<UserStats> {
    const res = await apiClient.get<{ success: boolean; data: UserStats }>('/stats');
    return res.data.data;
  },

  // Contact
  async sendContact(data: { name: string; email: string; message: string }): Promise<{ success: boolean; message: string }> {
    const res = await apiClient.post<{ success: boolean; message: string }>('/contact', data);
    return res.data;
  }
};
