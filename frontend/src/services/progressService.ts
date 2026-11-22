import { api } from './api';
import type { UserProgress } from '../types/dashboard';

export const progressService = {
  async getProgress(): Promise<UserProgress> {
    const { data } = await api.get<UserProgress>('/me/progress');
    return data;
  },
};