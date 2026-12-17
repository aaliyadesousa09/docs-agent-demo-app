export type TaskStatus = 'open' | 'in_progress' | 'done';
export type TaskPriority = 'low' | 'medium' | 'high';

export interface Task {
  id: number;
  title: string;
  description: string;
  status: TaskStatus;
  priority: TaskPriority;
  assignee_name: string;
  due_date: string;
  created_at: string;
}

export interface Member {
  id: number;
  full_name: string;
  email: string;
  role: 'admin' | 'agent';
  open_tasks: number;
}

export interface NewTask {
  title: string;
  description: string;
  priority: TaskPriority;
  assignee_id: number;
  due_date: string;
}
