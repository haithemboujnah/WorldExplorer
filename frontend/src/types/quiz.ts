export interface QuizQuestion {
  id: number;
  text: string;
  type: string;
  optionA: string;
  optionB: string;
  optionC: string;
  optionD: string;
}

export interface QuizStart {
  countryId: number;
  countryName: string;
  countryFlag: string;
  level: number;
  requiredScore: number;
  totalSeconds: number;      // ✅
  bonusSeconds: number;      // ✅
  questions: QuizQuestion[];
}

export interface QuizAnswer {
  questionId: number;
  selectedOption: 'A' | 'B' | 'C' | 'D';
}

export interface QuizAnswerReview {
  questionId: number;
  questionText: string;
  selectedOption: string;
  correctOption: string;
  isCorrect: boolean;
}

export interface QuizRewardItem {
  id: number;
  name: string;
  emoji: string;
  rarity: string;
  category: string;
}

export interface NewBadge {
  id: number;
  name: string;
  description: string;
  iconUrl: string;
  rarity: string;
}

export interface QuizResult {
  passed: boolean;
  score: number;
  total: number;
  requiredScore: number;
  countryUnlocked: boolean;
  pointsEarned: number;
  starsEarned: number;
  timeSpentSeconds: number;    // ✅
  timeAllowedSeconds: number;  // ✅
  isTimedOut: boolean;         // ✅
  message: string;
  rewardItem?: QuizRewardItem;
  review: QuizAnswerReview[];
  newBadges?: NewBadge[];
}