import { apiClient } from './client';
import type { Member, NewTask, Task, TaskReport, TaskStatus } from './types';

export const tasksApi = {
  list: async (status?: TaskStatus) => (await apiClient.get<Task[]>('/tasks', { params: { status } })).data,
  get: async (id: string) => (await apiClient.get<Task>(`/tasks/${id}`)).data,
  create: async (body: NewTask) => (await apiClient.post<Task>('/tasks', { task: body })).data,
  setStatus: async (id: number, status: TaskStatus) => (await apiClient.patch<Task>(`/tasks/${id}`, { task: { status } })).data,
};

export const membersApi = {
  list: async () => (await apiClient.get<Member[]>('/members', { params: { active: true } })).data,
};

export const reportsApi = {
  summary: async () => (await apiClient.get<TaskReport>('/reports/summary')).data,
};
