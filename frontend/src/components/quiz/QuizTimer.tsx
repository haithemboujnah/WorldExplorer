import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Clock, AlertTriangle } from 'lucide-react';

interface Props {
  totalSeconds: number;
  bonusSeconds: number;
  onTimeUp: () => void;
  paused?: boolean;
}

function formatTime(seconds: number): string {
  const m = Math.floor(Math.abs(seconds) / 60);
  const s = Math.abs(seconds) % 60;
  return `${seconds < 0 ? '+' : ''}${m}:${s.toString().padStart(2, '0')}`;
}

export default function QuizTimer({
  totalSeconds,
  bonusSeconds,
  onTimeUp,
  paused = false,
}: Props) {
  const [elapsed, setElapsed] = useState(0);
  const [triggered, setTriggered] = useState(false);

  useEffect(() => {
    if (paused) return;
    const interval = setInterval(() => {
      setElapsed((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [paused]);

  // Time up
  useEffect(() => {
    if (!triggered && elapsed >= totalSeconds) {
      setTriggered(true);
      onTimeUp();
    }
  }, [elapsed, totalSeconds, triggered, onTimeUp]);

  const remaining = totalSeconds - elapsed;
  const isInBonus = elapsed <= bonusSeconds;
  const isWarning = remaining <= 60 && remaining > 0;
  const isCritical = remaining <= 30 && remaining > 0;
  const isOut = remaining <= 0;

  const percent = Math.min((elapsed / totalSeconds) * 100, 100);
  const bonusPercent = (bonusSeconds / totalSeconds) * 100;

  return (
    <div className="space-y-2">
      {/* Barre */}
      <div className="relative h-3 bg-slate-800 rounded-full overflow-hidden">
        {/* Zone bonus (3 étoiles) */}
        <div
          className="absolute top-0 left-0 h-full bg-gradient-to-r from-green-500/30 to-emerald-500/30"
          style={{ width: `${bonusPercent}%` }}
        />

        {/* Barre progression */}
        <motion.div
          animate={{ width: `${percent}%` }}
          transition={{ duration: 0.3 }}
          className={`relative h-full rounded-full ${
            isCritical
              ? 'bg-gradient-to-r from-red-500 to-red-600'
              : isWarning
              ? 'bg-gradient-to-r from-orange-500 to-amber-500'
              : isInBonus
              ? 'bg-gradient-to-r from-emerald-500 to-green-500'
              : 'bg-gradient-to-r from-cyan-500 to-blue-500'
          }`}
        />
      </div>

      {/* Texte + icône */}
      <div className="flex items-center justify-between text-xs">
        <div className="flex items-center gap-2">
          <Clock
            size={14}
            className={
              isCritical
                ? 'text-red-400 animate-pulse'
                : isWarning
                ? 'text-orange-400'
                : 'text-slate-400'
            }
          />
          <span
            className={`font-bold tabular-nums ${
              isCritical
                ? 'text-red-400'
                : isWarning
                ? 'text-orange-400'
                : 'text-white'
            }`}
          >
            {formatTime(remaining)}
          </span>
          {isOut && (
            <span className="text-red-400 font-bold flex items-center gap-1">
              <AlertTriangle size={12} />
              Temps dépassé
            </span>
          )}
        </div>
        <div className="flex items-center gap-3 text-[10px]">
          {isInBonus && !isOut && (
            <span className="text-emerald-400 font-semibold flex items-center gap-1">
              ⭐⭐⭐ Bonus
            </span>
          )}
          {!isInBonus && !isOut && (
            <span className="text-cyan-400 font-semibold flex items-center gap-1">
              ⭐⭐ En cours
            </span>
          )}
        </div>
      </div>
    </div>
  );
}