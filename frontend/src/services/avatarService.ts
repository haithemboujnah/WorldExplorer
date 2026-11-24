import { api } from './api';
import type { Avatar, UpdateAvatarPayload, TravelPayload } from '../types/avatar';

export const avatarService = {
  async getAvatar(): Promise<Avatar> {
    const { data } = await api.get<Avatar>('/avatar');
    return data;
  },

  async updateAvatar(payload: UpdateAvatarPayload): Promise<Avatar> {
    const { data } = await api.put<Avatar>('/avatar', payload);
    return data;
  },

  async travel(payload: TravelPayload): Promise<Avatar> {
    const { data } = await api.post<Avatar>('/avatar/travel', payload);
    return data;
  },
};