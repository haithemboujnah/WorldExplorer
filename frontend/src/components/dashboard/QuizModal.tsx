import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import {
  Clock,
  Star,
  Trophy,
  Compass,
  LockKeyhole,
  X,
  ChevronLeft,
  CheckCircle2,
  XCircle,
  Loader2,
  Send,
  ClipboardList,
  Gift,
  PartyPopper,
  Smile,
  ArrowRight,
} from 'lucide-react';
import { quizService } from '../../services/quizService';
import type { QuizStart, QuizAnswer, QuizResult } from '../../types/quiz';
import QuizTimer from '../quiz/QuizTimer';
import { createPortal } from 'react-dom';

interface Props {
  countryId: number | null;
  onClose: () => void;
  onSuccess: (result: QuizResult) => void;
}

type Phase = 'loading' | 'quiz' | 'submitting' | 'result' | 'not_accessible';

export default function QuizModal({ countryId, onClose, onSuccess }: Props) {
  const [phase, setPhase] = useState<Phase>('loading');
  const [quiz, setQuiz] = useState<QuizStart | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<QuizAnswer[]>([]);
  const [result, setResult] = useState<QuizResult | null>(null);
  const [errorMessage, setErrorMessage] = useState('');
  const [timeSpent, setTimeSpent] = useState(0);
  const [autoSubmitted, setAutoSubmitted] = useState(false);

  const startTimeRef = useRef<number>(0);

  // Charge le quiz
  useEffect(() => {
    if (!countryId) return;
    setPhase('loading');
    setCurrentIndex(0);
    setAnswers([]);
    setResult(null);
    setTimeSpent(0);
    setAutoSubmitted(false);

    quizService
      .start(countryId)
      .then((q) => {
        setQuiz(q);
        setPhase('quiz');
        startTimeRef.current = Date.now();
      })
      .catch((err) => {
        if (err.response?.data?.code === 'NOT_NEIGHBOR') {
          setErrorMessage(err.response.data.message);
          setPhase('not_accessible');
        } else {
          setErrorMessage(err.response?.data?.message || 'Erreur');
          setPhase('not_accessible');
        }
      });
  }, [countryId]);

  // ESC
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && phase !== 'submitting') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose, phase]);

  const currentQuestion = quiz?.questions[currentIndex];
  const currentAnswer = currentQuestion
    ? answers.find((a) => a.questionId === currentQuestion.id)
    : undefined;

  const handleSelect = (opt: 'A' | 'B' | 'C' | 'D') => {
    if (!quiz || !currentQuestion) return;

    const nextAnswers = [
      ...answers.filter(a => a.questionId !== currentQuestion.id),
      {
        questionId: currentQuestion.id,
        selectedOption: opt,
      },
    ];

    setAnswers(nextAnswers);

    // Passage automatique à la question suivante
    if (currentIndex < quiz.questions.length - 1) {
      setCurrentIndex(i => i + 1);
    } else {
      // Dernière question : soumission automatique
      submitQuiz(nextAnswers);
    }
  };

  const fullscreenEl =
  (document.fullscreenElement as HTMLElement | null) ?? document.body;

  const handleTimeUp = () => {
    if (autoSubmitted) return;
    setAutoSubmitted(true);
    submitQuiz();
  };

  const submitQuiz = async (answersToSubmit: QuizAnswer[] = answers) => {
    if (!quiz) return;

    setPhase('submitting');

    const elapsed = Math.floor((Date.now() - startTimeRef.current) / 1000);
    setTimeSpent(elapsed);

    try {
      const res = await quizService.submit(
        quiz.countryId,
        answersToSubmit,
        elapsed
      );

      setResult(res);
      setPhase('result');

      if (res.passed) {
        confetti({
          particleCount: 150,
          spread: 100,
          origin: { y: 0.5 },
          colors: ['#4F46E5', '#06B6D4', '#F59E0B', '#EC4899', '#10B981'],
        });

        if (res.countryUnlocked) {
          setTimeout(() => {
            confetti({ particleCount: 80, angle: 60, spread: 60, origin: { x: 0 } });
            confetti({ particleCount: 80, angle: 120, spread: 60, origin: { x: 1 } });
          }, 250);
        }

        onSuccess(res);
      }
    } catch (err) {
      console.error(err);
      setPhase('quiz');
    }
  };

  const handleNext = async () => {
    if (!quiz) return;
    if (currentIndex < quiz.questions.length - 1) {
      setCurrentIndex((i) => i + 1);
    } else {
      await submitQuiz();
    }
  };

  const progress = quiz
    ? ((currentIndex + (currentAnswer ? 1 : 0)) / quiz.questions.length) * 100
    : 0;

  if (!countryId) return null;

  return createPortal(
    <AnimatePresence>
      {countryId !== null && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-md"
          onClick={phase === 'result' || phase === 'not_accessible' ? onClose : undefined}
        >
          <motion.div
            initial={{ scale: 0.9, y: 20, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.9, y: 20, opacity: 0 }}
            transition={{ type: 'spring', bounce: 0.2 }}
            className="relative w-full max-w-xl max-h-[90vh] overflow-hidden bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* CHARGEMENT */}
            {phase === 'loading' && (
              <div className="p-12 text-center">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
                  className="text-5xl mb-4 inline-block emoji"
                >
                  <Loader2
                    size={48}
                    className="text-cyan-400 animate-spin mx-auto mb-4"
                  />
                </motion.div>
                <p className="text-slate-400 text-sm">Préparation du quiz...</p>
              </div>
            )}

            {/* NON ACCESSIBLE */}
            {phase === 'not_accessible' && (
              <div className="p-8 text-center">
                <motion.div
                  animate={{ rotate: [0, -10, 10, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="text-6xl mb-4 emoji"
                >
                  <LockKeyhole
                    size={52}
                    className="text-amber-400 mx-auto mb-4"
                  />
                </motion.div>
                <h2 className="text-xl font-bold text-white mb-2">Pays verrouillé</h2>
                <p className="text-sm text-slate-400 mb-6 leading-relaxed">{errorMessage}</p>
                <button
                  onClick={onClose}
                  className="w-full py-3 rounded-xl bg-slate-800 text-slate-300 font-bold hover:bg-slate-700 transition-all"
                >
                  Compris
                </button>
              </div>
            )}

            {/* QUIZ */}
            {phase === 'quiz' && quiz && currentQuestion && (
              <div className="flex flex-col">
                {/* Header */}
                <div className="px-6 pt-5 pb-3 border-b border-slate-800 space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-12 h-12 rounded-xl bg-slate-800 border-2 border-cyan-500/40 flex items-center justify-center text-2xl shadow-lg shadow-cyan-500/20">
                        <span className="emoji">{quiz.countryFlag}</span>
                      </div>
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

                  {/* Timer */}
                  <QuizTimer
                    totalSeconds={quiz.totalSeconds}
                    bonusSeconds={quiz.bonusSeconds}
                    onTimeUp={handleTimeUp}
                  />

                  {/* Barre progression questions */}
                  <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
                    <motion.div
                      animate={{ width: `${progress}%` }}
                      className="h-full bg-gradient-to-r from-indigo-500 to-cyan-400"
                    />
                  </div>
                </div>

                {/* Question */}
                <div
                  className="px-6 py-6 overflow-y-auto"
                  style={{ maxHeight: 'calc(90vh - 260px)' }}
                >
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={currentQuestion.id}
                      initial={{ opacity: 0, x: 30 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -30 }}
                      transition={{ duration: 0.25 }}
                    >
                      <p className="flex items-center gap-2 text-xs uppercase tracking-wider text-cyan-400 font-bold mb-2">
                        {getTypeLabel(currentQuestion.type)}
                      </p>
                      <h3 className="text-xl font-bold text-white mb-5 leading-snug">
                        {currentQuestion.text}
                      </h3>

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
                      <ChevronLeft size={18} />
                    </button>
                  )}
                <button
                  onClick={handleNext}
                  disabled={!currentAnswer}
                  className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-500 text-white font-bold shadow-lg shadow-indigo-500/40 hover:shadow-indigo-500/60 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
                >
                  {currentIndex === quiz.questions.length - 1 ? (
                    <>
                      <Trophy size={18} />
                      Voir le résultat
                    </>
                  ) : (
                    <>
                      Suivant
                      <ArrowRight size={18} />
                    </>
                  )}
                </button>
                </div>
              </div>
            )}

            {/* SOUMISSION */}
            {phase === 'submitting' && (
              <div className="p-12 text-center">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                  className="flex justify-center mb-4"
                >
                  <Send
                    size={48}
                    className="text-cyan-400"
                    strokeWidth={1.8}
                  />
                </motion.div>
                <p className="text-slate-400 text-sm">Vérification des réponses...</p>
              </div>
            )}

            {/* RÉSULTAT */}
            {phase === 'result' && result && (
              <ResultView result={result} onClose={onClose} />
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    fullscreenEl
  );
}

// ==================================================
// VUE RÉSULTAT
// ==================================================
function ResultView({ result, onClose }: { result: QuizResult; onClose: () => void }) {
  const formatTime = (s: number) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${m}:${sec.toString().padStart(2, '0')}`;
  };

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
        className="flex justify-center mb-3"
      >
        {result.passed ? (
          <PartyPopper size={72} className="text-amber-400" strokeWidth={1.8} />
        ) : (
          <Smile size={72} className="text-cyan-400" strokeWidth={1.8} />
        )}
      </motion.div>
        <h2 className="text-2xl font-extrabold text-white mb-1">
          {result.passed ? 'Bravo !' : 'Presque !'}
        </h2>
        <p className="text-slate-300 text-sm">{result.message}</p>

        {/* Étoiles */}
        {result.passed && (
          <div className="flex justify-center gap-1 mt-3">
            {[1, 2, 3].map((i) => (
              <motion.div
                key={i}
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ delay: 0.2 + i * 0.15, type: 'spring' }}
              >
                <Star
                  size={32}
                  className={
                    i <= result.starsEarned
                      ? 'text-amber-400 fill-amber-400'
                      : 'text-slate-700'
                  }
                />
              </motion.div>
            ))}
          </div>
        )}

        {/* Score + temps */}
        <div className="mt-4 flex items-center justify-center gap-3 flex-wrap">
          <div className="inline-flex items-center gap-2 bg-slate-800/80 px-4 py-2 rounded-full">
            <span className="text-sm text-slate-400">Score</span>
            <span className="text-xl font-extrabold text-white">
              {result.score} / {result.total}
            </span>
          </div>
          <div
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-full ${
              result.isTimedOut
                ? 'bg-red-500/20 border border-red-500/30'
                : 'bg-slate-800/80'
            }`}
          >
            <Clock
              size={14}
              className={result.isTimedOut ? 'text-red-400' : 'text-cyan-400'}
            />
            <span
              className={`text-sm font-bold ${
                result.isTimedOut ? 'text-red-400' : 'text-white'
              }`}
            >
              {formatTime(result.timeSpentSeconds)}
            </span>
          </div>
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
                <p className="text-lg font-bold text-amber-400">
                  +{result.starsEarned} ⭐
                </p>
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
              <p className="flex items-center gap-2 text-xs text-amber-300 uppercase tracking-wider font-bold">
                <Gift size={14} className="text-amber-400" />
                Objet collecté !
              </p>
              <p className="text-white font-bold">{result.rewardItem.name}</p>
              <p className="text-xs text-slate-400">{result.rewardItem.category}</p>
            </div>
          </motion.div>
        )}

        {/* Nouveaux badges */}
        {result.newBadges && result.newBadges.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
            className="bg-gradient-to-r from-purple-500/10 to-pink-500/10 border border-purple-500/40 rounded-2xl p-4"
          >
            <p className="text-xs text-purple-300 uppercase tracking-wider font-bold mb-2 flex items-center gap-1">
              <Trophy size={14} />
              Nouveau{result.newBadges.length > 1 ? 'x' : ''} badge
              {result.newBadges.length > 1 ? 's' : ''} !
            </p>
            <div className="space-y-2">
              {result.newBadges.map((b) => (
                <div
                  key={b.id}
                  className="flex items-center gap-3 bg-slate-900/50 rounded-xl p-2"
                >
                  <span className="text-2xl emoji">{b.iconUrl}</span>
                  <div>
                    <p className="text-sm font-bold text-white">{b.name}</p>
                    <p className="text-[10px] text-slate-400">{b.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Détail réponses */}
        <div>
          <p className="flex items-center gap-2 text-xs uppercase tracking-wider text-slate-400 font-bold mb-2">
            <ClipboardList size={15} className="text-cyan-400" />
            Détail des réponses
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
                  {r.isCorrect ? (
                    <CheckCircle2 size={20} className="text-green-400 shrink-0" />
                  ) : (
                    <XCircle size={20} className="text-red-400 shrink-0" />
                  )}
                </span>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-white leading-snug">{r.questionText}</p>
                  {!r.isCorrect && (
                    <p className="text-[10px] text-slate-400 mt-0.5">
                      Réponse :{' '}
                      <span className="text-green-400 font-bold">
                        {r.correctOption}
                      </span>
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
          {result.passed ? "✨ Continuer l'aventure" : '🔄 Fermer'}
        </button>
      </div>
    </div>
  );
}

function getTypeLabel(type: string) {
  switch (type) {
    case 'Capital':
      return <><Compass size={14} /> Capitale</>;
    case 'Continent':
      return <><Compass size={14} /> Continent</>;
    case 'Language':
      return <><span>文</span> Langue</>;
    case 'Culture':
      return <><Star size={14} /> Culture</>;
    case 'Monument':
      return <><Trophy size={14} /> Monument</>;
    case 'Flag':
      return <><span>⚑</span> Drapeau</>;
    case 'NaturalWonder':
      return <><Compass size={14} /> Nature</>;
    default:
      return <><Compass size={14} /> Question</>;
  }
}