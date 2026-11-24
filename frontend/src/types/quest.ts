export interface Quest {
  id: string;
  icon: string;
  title: string;
  description: string;
  current: number;
  target: number;
  reward: string;
  isCompleted: boolean;
}

export interface QuestsResponse {
  quests: Quest[];
  completedCount: number;
  totalCount: number;
}