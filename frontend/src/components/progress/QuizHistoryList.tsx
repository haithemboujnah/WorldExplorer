import { motion } from 'framer-motion';
import { Check, X, Trophy } from 'lucide-react';
import type { QuizHistory } from '../../types/progress';

interface Props {
  quizzes: QuizHistory[];
}

export default function QuizHistoryList({ quizzes }: Props) {
  if (quizzes.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="bg-slate-900/60 border border-slate-800 rounded-2xl p-8 text-center"
      >
        <Trophy size={40} className="text-slate-700 mx-auto mb-3" />
        <p className="text-slate-400 text-sm">Aucun quiz complété pour l'instant</p>
        <p className="text-xs text-slate-500 mt-1">
          Explore un pays voisin pour commencer !
        </p>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
    >
      <h2 className="text-sm font-bold text-slate-300 uppercase tracking-wider mb-3 flex items-center gap-2">
        📋 Historique des quiz
      </h2>
      <div className="space-y-2">
        {quizzes.map((q, i) => (
          <motion.div
            key={`${q.countryId}-${i}`}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.35 + i * 0.05 }}
            className={`flex items-center gap-3 p-3 rounded-xl border ${
              q.passed
                ? 'bg-green-500/5 border-green-500/20'
                : 'bg-red-500/5 border-red-500/20'
            }`}
          >
            <span className="text-2xl emoji shrink-0">{q.countryFlag}</span>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-bold text-white truncate">{q.countryName}</p>
              <p className="text-xs text-slate-500">
                {new Date(q.date).toLocaleDateString('fr-FR', {
                  day: 'numeric',
                  month: 'short',
                  year: 'numeric',
                })}
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <span
                className={`text-sm font-bold ${
                  q.score === q.total
                    ? 'text-amber-400'
                    : q.passed
                    ? 'text-green-400'
                    : 'text-red-400'
                }`}
              >
                {q.score} / {q.total}
              </span>
              {q.passed ? (
                <Check size={16} className="text-green-400" />
              ) : (
                <X size={16} className="text-red-400" />
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}