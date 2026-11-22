import { api } from './api';
import type { UpdateProfilePayload, UpdateProfileResponse } from '../types/profile';

export const profileService = {
  async updateProfile(payload: UpdateProfilePayload): Promise<UpdateProfileResponse> {
    const { data } = await api.put<UpdateProfileResponse>('/me/profile', payload);
    return data;
  },
};