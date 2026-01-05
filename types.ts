
export type Role = 'Admin' | 'Supervisor' | 'Worker';
export type TaskStatus = 'Pending' | 'In Progress' | 'Completed' | 'Cancelled';
export type TaskPriority = 'Low' | 'Medium' | 'High' | 'Urgent';
export type ShiftStatus = 'Scheduled' | 'Active' | 'Completed' | 'Absent';
export type AuditType = 'auth' | 'task' | 'shift' | 'system';

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message: string | null;
  error?: {
    message: string;
    code: string;
    details: any;
  };
}

export interface Pagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface User {
  id: string;
  username: string;
  name: string;
  email: string;
  role: Role;
  department: string;
  shift: string;
  status: string;
  phone?: string;
  createdAt?: string;
  lastLogin?: string;
}

export interface Department {
  id: string;
  name: string;
  head: {
    id: string;
    name: string;
    username: string;
    role: string;
  };
  color: string;
  employeeCount: number;
  createdAt?: string;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  assignedTo: {
    id: string;
    name: string;
    username: string;
  };
  department: string;
  status: TaskStatus;
  priority: TaskPriority;
  dueDate: string;
  createdBy?: {
    id: string;
    name: string;
    username: string;
  };
  createdAt?: string;
  completedAt?: string;
}

export interface Shift {
  id: string;
  userId: string;
  userName: string;
  shift: 'Morning' | 'Evening' | 'Night';
  date: string;
  status: ShiftStatus;
  checkInTime?: string | null;
  checkOutTime?: string | null;
}

export interface AuditEvent {
  id: string;
  user: string;
  userId: string | null;
  action: string;
  timestamp: string;
  type: AuditType;
  metadata?: any;
}

// Added HistoryEvent alias as expected by constants.tsx
export type HistoryEvent = AuditEvent;

export type PageType = 'Dashboard' | 'Users' | 'Departments' | 'Shifts' | 'Tasks' | 'History' | 'Settings';
