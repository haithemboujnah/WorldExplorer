import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { quizService } from '../../services/quizService';
import type { QuizStart, QuizAnswer, QuizResult } from '../../types/quiz';

interface Props {
  countryId: number | null;
  onClose: () => void;
  onSuccess: (result: QuizResult) => void;
}

type Phase = 'loading' | 'quiz' | 'submitting' | 'result';

export default function QuizModal({ countryId, onClose, onSuccess }: Props) {
  const [phase, setPhase] = useState<Phase>('loading');
  const [quiz, setQuiz] = useState<QuizStart | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<QuizAnswer[]>([]);
  const [result, setResult] = useState<QuizResult | null>(null);

  // Charge le quiz
  useEffect(() => {
    if (!countryId) return;
    setPhase('loading');
    setCurrentIndex(0);
    setAnswers([]);
    setResult(null);
    quizService
      .start(countryId)
      .then((q) => {
        setQuiz(q);
        setPhase('quiz');
      })
      .catch(() => setPhase('loading'));
  }, [countryId]);

  // ESC pour fermer
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  if (!countryId) return null;

  const currentQuestion = quiz?.questions[currentIndex];
  const currentAnswer = currentQuestion
    ? answers.find((a) => a.questionId === currentQuestion.id)
    : undefined;

  const handleSelect = (opt: 'A' | 'B' | 'C' | 'D') => {
    if (!currentQuestion) return;
    setAnswers((prev) => {
      const filtered = prev.filter((a) => a.questionId !== currentQuestion.id);
      return [...filtered, { questionId: currentQuestion.id, selectedOption: opt }];
    });
  };

  const handleNext = async () => {
    if (!quiz) return;
    if (currentIndex < quiz.questions.length - 1) {
      setCurrentIndex((i) => i + 1);
    } else {
      // Soumission finale
      setPhase('submitting');
      try {
        const res = await quizService.submit(quiz.countryId, answers);
        setResult(res);
        setPhase('result');

        if (res.passed && res.countryUnlocked) {
          // 🎉 Confetti !
          confetti({
            particleCount: 150,
            spread: 100,
            origin: { y: 0.5 },
            colors: ['#4F46E5', '#06B6D4', '#F59E0B', '#EC4899', '#10B981'],
          });
          setTimeout(() => {
            confetti({ particleCount: 80, angle: 60, spread: 60, origin: { x: 0 } });
            confetti({ particleCount: 80, angle: 120, spread: 60, origin: { x: 1 } });
          }, 250);
          onSuccess(res);
        }
      } catch (err) {
        console.error(err);
        setPhase('quiz');
      }
    }
  };

  const progress = quiz ? ((currentIndex + (currentAnswer ? 1 : 0)) / quiz.questions.length) * 100 : 0;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[1100] flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-md"
        onClick={phase === 'result' ? undefined : onClose}
      >
        <motion.div
          initial={{ scale: 0.9, y: 20, opacity: 0 }}
          animate={{ scale: 1, y: 0, opacity: 1 }}
          exit={{ scale: 0.9, y: 20, opacity: 0 }}
          transition={{ type: 'spring', bounce: 0.2 }}
          className="relative w-full max-w-xl max-h-[90vh] overflow-hidden bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          {/* ========== CHARGEMENT ========== */}
          {phase === 'loading' && (
            <div className="p-12 text-center">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
                className="text-5xl mb-4 inline-block emoji"
              >
                🧭
              </motion.div>
              <p className="text-slate-400 text-sm">Préparation du quiz...</p>
            </div>
          )}

          {/* ========== QUIZ ========== */}
          {phase === 'quiz' && quiz && currentQuestion && (
            <div className="flex flex-col">
              {/* Header */}
              <div className="px-6 pt-5 pb-3 border-b border-slate-800">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl emoji">{quiz.countryFlag}</span>
                    <div>
                      <p className="text-xs text-slate-400 uppercase tracking-wider">
                        Quiz · {quiz.countryName}
                      </p>
                      <p className="text-xs text-slate-500">
                        Question {currentIndex + 1} / {quiz.questions.length}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={onClose}
                    className="w-8 h-8 rounded-full bg-slate-800 hover:bg-red-500/20 text-slate-400 hover:text-red-400 flex items-center justify-center transition-all"
                  >
                    ✕
                  </button>
                </div>
                {/* Barre progression */}
                <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                  <motion.div
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 0.4 }}
                    className="h-full bg-gradient-to-r from-indigo-500 to-cyan-400"
                  />
                </div>
              </div>

              {/* Question */}
              <div className="px-6 py-6 overflow-y-auto" style={{ maxHeight: 'calc(90vh - 220px)' }}>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentQuestion.id}
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -30 }}
                    transition={{ duration: 0.25 }}
                  >
                    <p className="text-xs uppercase tracking-wider text-cyan-400 font-bold mb-2">
                      {getTypeLabel(currentQuestion.type)}
                    </p>
                    <h3 className="text-xl font-bold text-white mb-5 leading-snug">
                      {currentQuestion.text}
                    </h3>

                    {/* Options */}
                    <div className="space-y-2.5">
                      {(
                        [
                          { key: 'A', label: currentQuestion.optionA },
                          { key: 'B', label: currentQuestion.optionB },
                          { key: 'C', label: currentQuestion.optionC },
                          { key: 'D', label: currentQuestion.optionD },
                        ] as const
                      ).map((opt) => {
                        const isSelected = currentAnswer?.selectedOption === opt.key;
                        return (
                          <motion.button
                            key={opt.key}
                            whileHover={{ scale: 1.01 }}
                            whileTap={{ scale: 0.99 }}
                            onClick={() => handleSelect(opt.key)}
                            className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-xl border-2 transition-all text-left ${
                              isSelected
                                ? 'border-cyan-500 bg-cyan-500/10 shadow-lg shadow-cyan-500/20'
                                : 'border-slate-700 bg-slate-800/60 hover:border-slate-500'
                            }`}
                          >
                            <span
                              className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-sm shrink-0 ${
                                isSelected
                                  ? 'bg-cyan-500 text-white'
                                  : 'bg-slate-700 text-slate-300'
                              }`}
                            >
                              {opt.key}
                            </span>
                            <span className="text-sm font-medium text-white">
                              {opt.label}
                            </span>
                          </motion.button>
                        );
                      })}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Footer */}
              <div className="border-t border-slate-800 px-6 py-4 flex gap-3">
                {currentIndex > 0 && (
                  <button
                    onClick={() => setCurrentIndex((i) => i - 1)}
                    className="px-4 py-2.5 rounded-xl bg-slate-800 text-slate-300 font-semibold hover:bg-slate-700 transition-all"
                  >
                    ←
                  </button>
                )}
                <button
                  onClick={handleNext}
                  disabled={!currentAnswer}
                  className="flex-1 py-3 rounded-xl bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-500 text-white font-bold shadow-lg shadow-indigo-500/40 hover:shadow-indigo-500/60 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
                >
                  {currentIndex === quiz.questions.length - 1
                    ? '🎯 Voir le résultat'
                    : 'Suivant →'}
                </button>
              </div>
            </div>
          )}

          {/* ========== SOUMISSION ========== */}
          {phase === 'submitting' && (
            <div className="p-12 text-center">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                className="text-5xl mb-4 inline-block emoji"
              >
                📤
              </motion.div>
              <p className="text-slate-400 text-sm">Vérification des réponses...</p>
            </div>
          )}

          {/* ========== RÉSULTAT ========== */}
          {phase === 'result' && result && (
            <ResultView result={result} onClose={onClose} />
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

// ==================================================
// Vue résultat
// ==================================================
function ResultView({ result, onClose }: { result: QuizResult; onClose: () => void }) {
  return (
    <div className="flex flex-col max-h-[90vh] overflow-hidden">
      <div
        className={`px-6 pt-8 pb-6 text-center relative ${
          result.passed
            ? 'bg-gradient-to-br from-green-500/20 via-emerald-500/10 to-transparent'
            : 'bg-gradient-to-br from-red-500/20 via-orange-500/10 to-transparent'
        }`}
      >
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', bounce: 0.5 }}
          className="text-7xl mb-3 emoji"
        >
          {result.passed ? '🎉' : '😅'}
        </motion.div>
        <h2 className="text-2xl font-extrabold text-white mb-1">
          {result.passed ? 'Bravo !' : 'Presque !'}
        </h2>
        <p className="text-slate-300 text-sm">{result.message}</p>

        {/* Score */}
        <div className="mt-4 inline-flex items-center gap-2 bg-slate-800/80 px-4 py-2 rounded-full">
          <span className="text-sm text-slate-400">Score</span>
          <span className="text-xl font-extrabold text-white">
            {result.score} / {result.total}
          </span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
        {/* Récompenses */}
        {result.passed && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="grid grid-cols-2 gap-2"
          >
            {result.pointsEarned > 0 && (
              <div className="bg-slate-800/60 border border-cyan-500/30 rounded-xl p-3 text-center">
                <p className="text-xs text-slate-400 mb-1">Points</p>
                <p className="text-lg font-bold text-cyan-400">+{result.pointsEarned}</p>
              </div>
            )}
            {result.starsEarned > 0 && (
              <div className="bg-slate-800/60 border border-amber-500/30 rounded-xl p-3 text-center">
                <p className="text-xs text-slate-400 mb-1">Étoiles</p>
                <p className="text-lg font-bold text-amber-400">+{result.starsEarned} ⭐</p>
              </div>
            )}
          </motion.div>
        )}

        {/* Objet collecté */}
        {result.rewardItem && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, type: 'spring', bounce: 0.4 }}
            className="bg-gradient-to-r from-amber-500/10 to-orange-500/10 border border-amber-500/40 rounded-2xl p-4 flex items-center gap-3"
          >
            <div className="text-4xl emoji">{result.rewardItem.emoji}</div>
            <div className="flex-1">
              <p className="text-xs text-amber-300 uppercase tracking-wider font-bold">
                🎁 Objet collecté !
              </p>
              <p className="text-white font-bold">{result.rewardItem.name}</p>
              <p className="text-xs text-slate-400">{result.rewardItem.category}</p>
            </div>
          </motion.div>
        )}

        {/* Détail des réponses */}
        <div>
          <p className="text-xs uppercase tracking-wider text-slate-400 font-bold mb-2">
            📋 Détail des réponses
          </p>
          <div className="space-y-2">
            {result.review.map((r, i) => (
              <motion.div
                key={r.questionId}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 + i * 0.05 }}
                className={`flex items-start gap-2 p-2.5 rounded-xl border ${
                  r.isCorrect
                    ? 'bg-green-500/10 border-green-500/30'
                    : 'bg-red-500/10 border-red-500/30'
                }`}
              >
                <span className="text-lg emoji shrink-0">
                  {r.isCorrect ? '✅' : '❌'}
                </span>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-white leading-snug">{r.questionText}</p>
                  {!r.isCorrect && (
                    <p className="text-[10px] text-slate-400 mt-0.5">
                      Réponse : <span className="text-green-400 font-bold">{r.correctOption}</span>
                    </p>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-slate-800 px-6 py-4">
        <button
          onClick={onClose}
          className="w-full py-3 rounded-xl bg-gradient-to-r from-indigo-500 to-cyan-500 text-white font-bold shadow-lg shadow-indigo-500/40 hover:scale-[1.02] transition-all"
        >
          {result.passed ? '✨ Continuer l\'aventure' : '🔄 Fermer'}
        </button>
      </div>
    </div>
  );
}

function getTypeLabel(type: string): string {
  const labels: Record<string, string> = {
    Capital: '🏛️ Capitale',
    Continent: '🌍 Continent',
    Language: '🗣️ Langue',
    Culture: '🎭 Culture',
    Monument: '🏛️ Monument',
    Flag: '🚩 Drapeau',
  };
  return labels[type] ?? '❓ Question';
}