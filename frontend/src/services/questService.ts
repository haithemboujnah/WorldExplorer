import { api } from './api';
import type { QuestsResponse } from '../types/quest';

export const questService = {
  async getQuests(): Promise<QuestsResponse> {
    const { data } = await api.get<QuestsResponse>('/me/quests');
    return data;
  },
};