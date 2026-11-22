import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import type { NewBadge } from '../../types/badge';
import { BADGE_RARITY } from '../../utils/badgeRarity';

interface Props {
  badges: NewBadge[];
  onClose: () => void;
}

export default function NewBadgeToast({ badges, onClose }: Props) {
  return (
    <AnimatePresence>
      {badges.length > 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[1300] flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.5, y: 30, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.5, y: 30, opacity: 0 }}
            transition={{ type: 'spring', bounce: 0.3 }}
            className="w-full max-w-sm bg-slate-900 border border-amber-500/40 rounded-3xl p-6 text-center shadow-2xl shadow-amber-500/20"
            onClick={(e) => e.stopPropagation()}
          >
            <motion.div
              animate={{ rotate: [0, -15, 15, 0], scale: [1, 1.2, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="text-6xl mb-3 emoji"
            >
              🏆
            </motion.div>

            <h2 className="text-2xl font-extrabold text-white mb-1">
              Nouveau{badges.length > 1 ? 'x' : ''} badge{badges.length > 1 ? 's' : ''} !
            </h2>
            <p className="text-xs text-amber-400 mb-5">
              <Sparkles size={12} className="inline" /> Tu progresses bien !
            </p>

            <div className="space-y-2 mb-5">
              {badges.map((b) => {
                const style = BADGE_RARITY[b.rarity as keyof typeof BADGE_RARITY] ?? BADGE_RARITY.Common;
                return (
                  <motion.div
                    key={b.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                    className={`flex items-center gap-3 p-3 rounded-xl border ${style.border} ${style.bg}`}
                  >
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center text-2xl bg-gradient-to-br ${style.gradient}`}>
                      <span className="emoji">{b.iconUrl}</span>
                    </div>
                    <div className="text-left flex-1">
                      <p className="text-sm font-bold text-white">{b.name}</p>
                      <p className="text-xs text-slate-400">{b.description}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            <button
              onClick={onClose}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-amber-400 to-orange-500 text-white font-bold shadow-lg shadow-amber-500/30 hover:scale-[1.02] transition-all"
            >
              🎉 Continuer
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}