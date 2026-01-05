
import React from 'react';
import { 
  LayoutDashboard, 
  Users, 
  Building2, 
  Clock, 
  CheckSquare, 
  History, 
  Settings,
  ShieldCheck,
  UserCheck,
  AlertCircle
} from 'lucide-react';
/* HistoryEvent is now exported from types.ts */
import { User, Department, Task, HistoryEvent, PageType } from './types';

export const MENU_ITEMS = [
  { id: 'Dashboard', icon: <LayoutDashboard size={20} />, label: 'Dashboard' },
  { id: 'Users', icon: <Users size={20} />, label: 'Users' },
  { id: 'Departments', icon: <Building2 size={20} />, label: 'Departments' },
  { id: 'Shifts', icon: <Clock size={20} />, label: 'Shifts' },
  { id: 'Tasks', icon: <CheckSquare size={20} />, label: 'Tasks' },
  { id: 'History', icon: <History size={20} />, label: 'History' },
  { id: 'Settings', icon: <Settings size={20} />, label: 'Settings' },
] as const;

export const MOCK_USERS: User[] = [
  /* Fixed roles to use PascalCase 'Admin', 'Supervisor', 'Worker' and added required email */
  { id: '1', username: 'jsmith', name: 'John Smith', role: 'Admin', email: 'jsmith@factory.com', department: 'Management', shift: 'Morning', status: 'Active' },
  { id: '2', username: 'awong', name: 'Alice Wong', role: 'Supervisor', email: 'awong@factory.com', department: 'Assembly Line A', shift: 'Morning', status: 'Active' },
  { id: '3', username: 'rgarcia', name: 'Robert Garcia', role: 'Worker', email: 'rgarcia@factory.com', department: 'Quality Control', shift: 'Evening', status: 'Active' },
  { id: '4', username: 'mchen', name: 'Michael Chen', role: 'Worker', email: 'mchen@factory.com', department: 'Logistics', shift: 'Night', status: 'Active' },
  { id: '5', username: 'sjones', name: 'Sarah Jones', role: 'Supervisor', email: 'sjones@factory.com', department: 'Packaging', shift: 'Morning', status: 'Active' },
  { id: '6', username: 'dwhite', name: 'David White', role: 'Worker', email: 'dwhite@factory.com', department: 'Maintenance', shift: 'Evening', status: 'On Leave' },
];

export const MOCK_DEPARTMENTS: Department[] = [
  /* Fixed head property to match the expected object structure in types.ts */
  { id: '1', name: 'Assembly Line A', head: { id: '2', name: 'Alice Wong', username: 'awong', role: 'Supervisor' }, employeeCount: 45, color: 'bg-blue-500' },
  { id: '2', name: 'Quality Control', head: { id: '7', name: 'James Wilson', username: 'jwilson', role: 'Supervisor' }, employeeCount: 12, color: 'bg-emerald-500' },
  { id: '3', name: 'Logistics', head: { id: '8', name: 'Maria Lopez', username: 'mlopez', role: 'Supervisor' }, employeeCount: 28, color: 'bg-amber-500' },
  { id: '4', name: 'Maintenance', head: { id: '9', name: 'Frank Miller', username: 'fmiller', role: 'Supervisor' }, employeeCount: 8, color: 'bg-rose-500' },
  { id: '5', name: 'Packaging', head: { id: '5', name: 'Sarah Jones', username: 'sjones', role: 'Supervisor' }, employeeCount: 34, color: 'bg-indigo-500' },
  { id: '6', name: 'Management', head: { id: '1', name: 'John Smith', username: 'jsmith', role: 'Admin' }, employeeCount: 5, color: 'bg-slate-500' },
];

export const MOCK_TASKS: Task[] = [
  /* Fixed assignedTo property and status values to match Task and TaskStatus types */
  { id: '1', title: 'Routine Machine Calibration', assignedTo: { id: '3', name: 'Robert Garcia', username: 'rgarcia' }, department: 'Quality Control', status: 'In Progress', priority: 'High', dueDate: '2024-05-20', description: 'Routine Machine Calibration' },
  { id: '2', title: 'Inventory Audit - Q2', assignedTo: { id: '4', name: 'Michael Chen', username: 'mchen' }, department: 'Logistics', status: 'Pending', priority: 'Medium', dueDate: '2024-05-22', description: 'Inventory Audit - Q2' },
  { id: '3', title: 'Safety Training Workshop', assignedTo: { id: '1', name: 'John Smith', username: 'jsmith' }, department: 'Management', status: 'Completed', priority: 'High', dueDate: '2024-05-15', description: 'Safety Training Workshop' },
  { id: '4', title: 'Repair Conveyor Belt #4', assignedTo: { id: '6', name: 'David White', username: 'dwhite' }, department: 'Maintenance', status: 'Pending', priority: 'High', dueDate: '2024-05-18', description: 'Repair Conveyor Belt #4' },
  { id: '5', title: 'Final QA for Batch #992', assignedTo: { id: '2', name: 'Alice Wong', username: 'awong' }, department: 'Assembly Line A', status: 'In Progress', priority: 'Low', dueDate: '2024-05-21', description: 'Final QA for Batch #992' },
];

export const MOCK_HISTORY: HistoryEvent[] = [
  /* Added required userId field to match AuditEvent interface */
  { id: '1', user: 'John Smith', userId: '1', action: 'Logged into the system', timestamp: '2024-05-18 08:30:45', type: 'auth' },
  { id: '2', user: 'Alice Wong', userId: '2', action: 'Assigned task: Routine Machine Calibration', timestamp: '2024-05-18 09:15:22', type: 'task' },
  { id: '3', user: 'Robert Garcia', userId: '3', action: 'Started shift: Evening', timestamp: '2024-05-18 14:00:00', type: 'shift' },
  { id: '4', user: 'System', userId: null, action: 'Automated backup completed', timestamp: '2024-05-18 03:00:01', type: 'system' },
];
