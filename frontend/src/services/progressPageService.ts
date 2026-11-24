import { api } from './api';
import type { ProgressPage } from '../types/progress';

export const progressPageService = {
  async getProgressPage(): Promise<ProgressPage> {
    const { data } = await api.get<ProgressPage>('/me/progress-page');
    return data;
  },
};