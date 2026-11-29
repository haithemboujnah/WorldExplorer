export interface ContinentProgress {
  id: number;
  name: string;
  code: string;
  unlocked: number;
  total: number;
  colorHex: string;
}

export interface QuizHistory {
  countryId: number;
  countryName: string;
  countryFlag: string;
  score: number;
  total: number;
  passed: boolean;
  date: string;
  starsEarned: number;      // ✅ 0-3
  timeSpentSeconds: number; // ✅
}

export interface RecentCountry {
  id: number;
  name: string;
  flagUrl: string;
  continentName: string;
  unlockedAt: string;
}

export interface PointsDay {
  date: string;
  dayLabel: string;
  points: number;
}

export interface ProgressPage {
  countriesUnlocked: number;
  totalCountries: number;
  continentsStarted: number;
  totalContinents: number;
  level: number;
  points: number;
  stars: number;
  quizAttempts: number;
  quizPassed: number;
  quizPerfect: number;
  continents: ContinentProgress[];
  recentQuizzes: QuizHistory[];
  recentCountries: RecentCountry[];
  pointsHistory: PointsDay[];
}