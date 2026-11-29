import { api } from './api';
import type { QuizStart, QuizAnswer, QuizResult } from '../types/quiz';

export const quizService = {
  async start(countryId: number): Promise<QuizStart> {
    const { data } = await api.get<QuizStart>(`/quiz/start/${countryId}`);
    return data;
  },

  async submit(
    countryId: number,
    answers: QuizAnswer[],
    timeSpentSeconds: number
  ): Promise<QuizResult> {
    const { data } = await api.post<QuizResult>('/quiz/submit', {
      countryId,
      answers,
      timeSpentSeconds,
    });
    return data;
  },
};