import { api } from './api';
import type { AuthResponse, LoginPayload, SignupPayload } from '../types/auth';

export const authService = {
  async login(payload: LoginPayload): Promise<AuthResponse> {
    const { data } = await api.post<AuthResponse>('/auth/login', payload);
    return data;
  },

  async signup(payload: SignupPayload): Promise<AuthResponse> {
    const { data } = await api.post<AuthResponse>('/auth/signup', payload);
    return data;
  },

  logout() {
    localStorage.removeItem('wx_token');
    localStorage.removeItem('wx_user');
  },
};