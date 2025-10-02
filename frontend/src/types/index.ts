export interface User {
  id: number;
  email: string;
  username: string;
  full_name: string;
  phone_number?: string;
  created_at: string;
}

export interface Task {
  id: number;
  title: string;
  description?: string;
  priority: 'high' | 'medium' | 'low';
  due_date: string;
  due_time?: string;
  is_completed: boolean;
  is_repeating: boolean;
  repeat_type: 'none' | 'daily' | 'weekly' | 'custom';
  repeat_weekdays?: string;
  custom_repeat_dates?: string;
  user: number;
  created_at: string;
  updated_at: string;
}

export interface Reminder {
  id: number;
  task: number;
  reminder_time: string;
  reminder_type: 'morning' | 'afternoon' | 'evening' | 'night' | 'custom';
  is_active: boolean;
  created_at: string;
}

export interface Activity {
  id: number;
  task?: number;
  task_title?: string;
  action: 'created' | 'completed' | 'updated' | 'deleted';
  description: string;
  created_at: string;
}

export interface TaskStatistics {
  total_tasks: number;
  completed_tasks: number;
  pending_tasks: number;
  completion_rate: number;
  recent_completed: number;
  high_priority: number;
  medium_priority: number;
  low_priority: number;
  today_tasks: number;
  today_completed: number;
  today_pending: number;
}

export interface AuthResponse {
  user: User;
  token: string;
}