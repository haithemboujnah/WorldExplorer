export interface UpdateProfilePayload {
  name: string;
  age?: number;
  avatarUrl: string;
}

export interface UpdateProfileResponse {
  message: string;
  user: {
    id: number;
    name: string;
    age?: number;
    avatarUrl: string;
    points: number;
    level: number;
    stars: number;
  };
}