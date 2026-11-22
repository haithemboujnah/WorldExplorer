export interface Badge {
  id: number;
  code: string;
  name: string;
  description: string;
  iconUrl: string;
  rarity: 'Common' | 'Rare' | 'Epic' | 'Legendary';
  conditionType: string;
  conditionValue: number;
  isEarned: boolean;
  earnedAt?: string;
  currentProgress: number;
}

export interface BadgesResponse {
  total: number;
  earned: number;
  badges: Badge[];
}

export interface NewBadge {
  id: number;
  name: string;
  description: string;
  iconUrl: string;
  rarity: string;
}