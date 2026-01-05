
import { ApiResponse } from './types';

const BASE_URL = 'http://192.168.11.35:5080/api/v1/admin';

// Helper to get token from storage
const getAuthToken = () => localStorage.getItem('nexus_access_token');

export class ConnectivityError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'ConnectivityError';
  }
}

async function request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
  const token = getAuthToken();
  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { 'Authorization': `Bearer ${token}` } : {}),
    ...options.headers,
  };

  try {
    const response = await fetch(`${BASE_URL}${endpoint}`, { 
      ...options, 
      headers,
      // Short timeout to avoid long hangs in demo environments
      signal: AbortSignal.timeout(5000) 
    });
    
    const result: ApiResponse<T> = await response.json().catch(() => ({ 
      success: false, 
      message: 'Network response was not valid JSON' 
    }));
    
    if (!result.success) {
      throw new Error(result.error?.message || result.message || `Core Link Error: ${response.status}`);
    }

    return result.data;
  } catch (err: any) {
    if (err.name === 'TypeError' || err.name === 'TimeoutError') {
      console.warn("Nexus API Unreachable. Switching to local telemetry.");
      throw new ConnectivityError("Unable to establish link with Industrial Core.");
    }
    throw err;
  }
}

export const apiService = {
  // Auth
  login: (data: any) => request<any>('/auth/login', { method: 'POST', body: JSON.stringify(data) }),
  logout: () => request<any>('/auth/logout', { method: 'POST' }),

  // Dashboard
  getStats: () => request<any>('/dashboard/stats'),
  getDeptDistribution: () => request<any>('/dashboard/department-distribution'),
  getTaskStatus: () => request<any>('/dashboard/task-status'),
  getFactoryStatus: () => request<any>('/dashboard/factory-status'),

  // Users
  getUsers: (params: string = '') => request<any>(`/users${params}`),
  getUserById: (id: string) => request<any>(`/users/${id}`),
  createUser: (data: any) => request<any>('/users', { method: 'POST', body: JSON.stringify(data) }),
  updateUser: (id: string, data: any) => request<any>(`/users/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  deleteUser: (id: string) => request<any>(`/users/${id}`, { method: 'DELETE' }),

  // Departments
  getDepartments: (params: string = '') => request<any>(`/departments${params}`),
  getDepartmentById: (id: string) => request<any>(`/departments/${id}`),
  createDepartment: (data: any) => request<any>('/departments', { method: 'POST', body: JSON.stringify(data) }),
  updateDepartment: (id: string, data: any) => request<any>(`/departments/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  deleteDepartment: (id: string) => request<any>(`/departments/${id}`, { method: 'DELETE' }),

  // Tasks
  getTasks: (params: string = '') => request<any>(`/tasks${params}`),
  createTask: (data: any) => request<any>('/tasks', { method: 'POST', body: JSON.stringify(data) }),
  updateTask: (id: string, data: any) => request<any>(`/tasks/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  deleteTask: (id: string) => request<any>(`/tasks/${id}`, { method: 'DELETE' }),

  // Shifts
  getShifts: (params: string = '') => request<any>(`/shifts${params}`),
  getTodayShifts: () => request<any>('/shifts/today'),
  assignShift: (data: any) => request<any>('/shifts/assign', { method: 'POST', body: JSON.stringify(data) }),
  checkIn: (id: string) => request<any>(`/shifts/${id}/checkin`, { method: 'POST' }),
  checkOut: (id: string) => request<any>(`/shifts/${id}/checkout`, { method: 'POST' }),
  getShiftHistory: (params: string = '') => request<any>(`/shifts/history${params}`),

  // History/Audit
  getAuditLogs: (params: string = '') => request<any>(`/history${params}`),
  getExportUrl: (params: string = '') => `${BASE_URL}/history/export${params}`,

  // Settings
  getProfile: () => request<any>('/settings/profile'),
  updateProfile: (data: any) => request<any>('/settings/profile', { method: 'PUT', body: JSON.stringify(data) }),
  updatePassword: (data: any) => request<any>('/settings/password', { method: 'PUT', body: JSON.stringify(data) }),
};
