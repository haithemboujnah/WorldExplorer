
import { motion } from 'framer-motion';
import {
  LockKeyhole,
  CalendarDays,
  Sparkles,
  Trophy,
} from 'lucide-react';

import type { Badge } from '../../types/badge';
import { BADGE_RARITY } from '../../utils/badgeRarity';

interface Props {
  badge: Badge;
  index: number;
}

export default function BadgeCard({ badge, index }: Props) {
  const style = BADGE_RARITY[badge.rarity] ?? BADGE_RARITY.Common;
  const isLocked = !badge.isEarned;

  // Safe progress calculation
  const pct =
    badge.conditionValue > 0
      ? Math.min(
          100,
          Math.max(0, (badge.currentProgress / badge.conditionValue) * 100)
        )
      : 0;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.5, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{
        delay: index * 0.05,
        type: 'spring',
        bounce: 0.4,
      }}
      whileHover={{ scale: 1.05, y: -4 }}
      className={`relative rounded-2xl border-2 p-4 flex flex-col items-center text-center transition-all overflow-hidden ${
        isLocked
          ? 'border-slate-700 bg-slate-900/60 opacity-60'
          : `${style.border} ${style.bg} ${style.glow}`
      }`}
    >
      {/* Rarity */}
      {!isLocked && (
        <div
          className={`absolute top-2 right-2 text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-slate-900/90 ${style.color}`}
        >
          <span className="inline-flex items-center gap-1">
            <Sparkles size={10} />
            {style.label}
          </span>
        </div>
      )}

      {/* Badge Icon */}
      <motion.div
        animate={
          isLocked
            ? {}
            : {
                rotate: [0, -5, 5, 0],
                scale: [1, 1.05, 1],
              }
        }
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: index * 0.2,
        }}
        className={`w-16 h-16 rounded-full flex items-center justify-center text-3xl mb-2 relative ${
          isLocked
            ? 'bg-slate-800'
            : `bg-gradient-to-br ${style.gradient} shadow-xl`
        }`}
      >
        {isLocked ? (
          <LockKeyhole size={26} className="text-slate-600" />
        ) : (
          <span className="emoji drop-shadow-lg">
            {badge.iconUrl}
          </span>
        )}
      </motion.div>

      {/* Name */}
      <p
        className={`text-sm font-bold mb-0.5 ${
          isLocked ? 'text-slate-500' : 'text-white'
        }`}
      >
        {badge.name}
      </p>

      {/* Description */}
      <p className="text-[10px] text-slate-400 leading-tight mb-2">
        {badge.description}
      </p>

      {/* Progress Bar */}
      {isLocked && (
        <div className="w-full mt-auto">
          <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${pct}%` }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="h-full bg-gradient-to-r from-indigo-500 to-cyan-400 rounded-full"
            />
          </div>

          <p className="text-[9px] text-slate-500 mt-1">
            {badge.currentProgress} / {badge.conditionValue}
          </p>
        </div>
      )}

      {/* Earned Date */}
      {!isLocked && badge.earnedAt && (
        <p className="text-[9px] text-slate-400 mt-auto flex items-center justify-center gap-1">
          <CalendarDays size={11} />
          {new Date(badge.earnedAt).toLocaleDateString('fr-FR')}
        </p>
      )}

      {/* Earned Indicator */}
      {!isLocked && (
        <div className="absolute bottom-2 right-2">
          <Trophy size={13} className={style.color} />
        </div>
      )}
    </motion.div>
  );
}
