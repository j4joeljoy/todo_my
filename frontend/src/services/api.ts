import axios from 'axios';
import { User, Task, Reminder, Activity, TaskStatistics, AuthResponse } from '../types';

const API_BASE_URL = 'http://localhost:8000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Token ${token}`;
  }
  return config;
});

// Auth endpoints
export const authAPI = {
  register: (userData: {
    email: string;
    username: string;
    full_name: string;
    phone_number?: string;
    password: string;
    password_confirm: string;
  }): Promise<AuthResponse> => 
    api.post('/auth/register/', userData).then(res => res.data),
  
  login: (credentials: {
    email: string;
    password: string;
  }): Promise<AuthResponse> => 
    api.post('/auth/login/', credentials).then(res => res.data),
  
  logout: (): Promise<void> => 
    api.post('/auth/logout/').then(res => res.data),
  
  getProfile: (): Promise<User> => 
    api.get('/auth/profile/').then(res => res.data),
  
  updateProfile: (userData: Partial<User>): Promise<User> => 
    api.patch('/auth/profile/', userData).then(res => res.data),
};

// Tasks endpoints
export const tasksAPI = {
  getTasks: (params?: {
    completed?: boolean;
    priority?: string;
    start_date?: string;
    end_date?: string;
  }): Promise<Task[]> => 
    api.get('/tasks/', { params }).then(res => res.data),
  
  createTask: (taskData: Partial<Task>): Promise<Task> => 
    api.post('/tasks/', taskData).then(res => res.data),
  
  getTask: (id: number): Promise<Task> => 
    api.get(`/tasks/${id}/`).then(res => res.data),
  
  updateTask: (id: number, taskData: Partial<Task>): Promise<Task> => 
    api.patch(`/tasks/${id}/`, taskData).then(res => res.data),
  
  deleteTask: (id: number): Promise<void> => 
    api.delete(`/tasks/${id}/`).then(res => res.data),
  
  getCalendarTasks: (year?: number, month?: number): Promise<Task[]> => 
    api.get('/tasks/calendar/', { params: { year, month } }).then(res => res.data),
  
  getStatistics: (): Promise<TaskStatistics> => 
    api.get('/tasks/statistics/').then(res => res.data),
};

// Reminders endpoints
export const remindersAPI = {
  getReminders: (taskId?: number): Promise<Reminder[]> => 
    api.get('/tasks/reminders/', { params: { task_id: taskId } }).then(res => res.data),
  
  createReminder: (reminderData: Partial<Reminder>): Promise<Reminder> => 
    api.post('/tasks/reminders/', reminderData).then(res => res.data),
  
  updateReminder: (id: number, reminderData: Partial<Reminder>): Promise<Reminder> => 
    api.patch(`/tasks/reminders/${id}/`, reminderData).then(res => res.data),
  
  deleteReminder: (id: number): Promise<void> => 
    api.delete(`/tasks/reminders/${id}/`).then(res => res.data),
};

// Activities endpoints
export const activitiesAPI = {
  getActivities: (): Promise<Activity[]> => 
    api.get('/tasks/activities/').then(res => res.data),
};

export default api;