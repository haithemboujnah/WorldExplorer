export interface LoginPayload {
  email: string;
  password: string;
}

export interface SignupPayload {
  name: string;
  email: string;
  password: string;
  age: number;
  avatarUrl: string;
  originCountryCode: string;
}

export interface User {
  id: number;
  name: string;
  email: string;
  avatarUrl: string;
  role: string;
  points: number;
  level: number;
}

export interface AuthResponse {
  token: string;
  user: User;
}