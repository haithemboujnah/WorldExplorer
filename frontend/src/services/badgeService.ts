import { api } from './api';
import type { BadgesResponse } from '../types/badge';

export const badgeService = {
  async getBadges(): Promise<BadgesResponse> {
    const { data } = await api.get<BadgesResponse>('/badges');
    return data;
  },
};