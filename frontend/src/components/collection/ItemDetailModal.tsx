
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Lock,
  LockKeyhole,
  Sparkles,
  Globe2,
  BookOpen,
  CalendarDays,
} from 'lucide-react';

import type { CollectionItem } from '../../types/collection';
import { RARITY_STYLES } from '../../utils/rarityStyles';

interface Props {
  item: CollectionItem | null;
  onClose: () => void;
}

export default function ItemDetailModal({ item, onClose }: Props) {
  return (
    <AnimatePresence>
      {item && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[1100] flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            transition={{ type: 'spring', bounce: 0.2 }}
            className="relative w-full max-w-md bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {item.isCollected ? (
              <CollectedView item={item} onClose={onClose} />
            ) : (
              <LockedView item={item} onClose={onClose} />
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// ==========================================
// COLLECTED ITEM VIEW
// ==========================================

function CollectedView({
  item,
  onClose,
}: {
  item: CollectionItem;
  onClose: () => void;
}) {
  const style = RARITY_STYLES[item.rarity] ?? RARITY_STYLES.Common;

  return (
    <>
      {/* Header */}
      <div
        className={`relative px-6 pt-8 pb-6 text-center bg-gradient-to-br ${style.gradient}/20`}
      >
        <button
          onClick={onClose}
          aria-label="Fermer"
          className="absolute top-4 right-4 w-9 h-9 rounded-full bg-slate-800/80 hover:bg-red-500/20 text-slate-400 hover:text-red-400 flex items-center justify-center transition-all"
        >
          <X size={18} />
        </button>

        {/* Collectible Emoji */}
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', bounce: 0.5 }}
          className="text-7xl mb-3 emoji"
        >
          {item.emoji}
        </motion.div>

        <h2 className="text-2xl font-extrabold text-white mb-2">
          {item.name}
        </h2>

        {/* Rarity */}
        <div
          className={`inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900/80 ${style.color} text-xs font-bold`}
        >
          <Sparkles size={13} />
          {style.label}
        </div>
      </div>

      {/* Details */}
      <div className="px-6 py-5 space-y-4">

        {/* Description */}
        {item.description && (
          <div>
            <p className="flex items-center gap-2 text-xs uppercase tracking-wider text-slate-400 font-bold mb-2">
              <BookOpen size={15} className="text-cyan-400" />
              Description
            </p>

            <p className="text-sm text-slate-300 leading-relaxed">
              {item.description}
            </p>
          </div>
        )}

        {/* Origin */}
        <div className="flex items-center justify-between bg-slate-800/60 border border-slate-700 rounded-xl p-3">
          <span className="flex items-center gap-2 text-xs text-slate-400">
            <Globe2 size={16} className="text-cyan-400" />
            Origine
          </span>

          <span className="text-sm font-bold text-white">
            {item.countryFlag} {item.countryName}
          </span>
        </div>

        {/* Collection Date */}
        {item.collectedAt && (
          <div className="flex items-center justify-between bg-slate-800/60 border border-slate-700 rounded-xl p-3">
            <span className="flex items-center gap-2 text-xs text-slate-400">
              <CalendarDays size={16} className="text-indigo-400" />
              Collecté le
            </span>

            <span className="text-sm font-bold text-white">
              {new Date(item.collectedAt).toLocaleDateString('fr-FR', {
                day: 'numeric',
                month: 'long',
                year: 'numeric',
              })}
            </span>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="px-6 pb-6">
        <button
          onClick={onClose}
          className="w-full py-3 rounded-xl bg-gradient-to-r from-indigo-500 to-cyan-500 text-white font-bold hover:scale-[1.02] transition-all"
        >
          Fermer
        </button>
      </div>
    </>
  );
}

// ==========================================
// LOCKED ITEM VIEW
// ==========================================

function LockedView({
  item,
  onClose,
}: {
  item: CollectionItem;
  onClose: () => void;
}) {
  return (
    <>
      {/* Header */}
      <div className="relative px-6 pt-8 pb-6 text-center bg-gradient-to-br from-slate-700/20 to-slate-800/20">

        <button
          onClick={onClose}
          aria-label="Fermer"
          className="absolute top-4 right-4 w-9 h-9 rounded-full bg-slate-800/80 hover:bg-red-500/20 text-slate-400 hover:text-red-400 flex items-center justify-center transition-all"
        >
          <X size={18} />
        </button>

        {/* Lock Animation */}
        <motion.div
          animate={{ rotate: [0, -10, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-slate-800 border border-slate-700 mb-4"
        >
          <LockKeyhole size={42} className="text-slate-500" />
        </motion.div>

        <h2 className="text-xl font-extrabold text-slate-300 mb-2">
          Objet mystérieux
        </h2>

        <p className="flex items-center justify-center gap-2 text-xs text-slate-500">
          <Globe2 size={14} />
          {item.countryFlag} {item.countryName}
        </p>
      </div>

      {/* Unlock Instructions */}
      <div className="px-6 py-5 space-y-3">
        <div className="bg-amber-500/10 border border-amber-500/30 rounded-xl p-4 flex items-start gap-3">

          <Lock size={18} className="text-amber-400 mt-0.5 shrink-0" />

          <div>
            <p className="text-sm font-bold text-amber-300 mb-1">
              Comment le débloquer ?
            </p>

            <p className="text-xs text-slate-300 leading-relaxed">
              Explore <strong>{item.countryName}</strong> et réussis le quiz
              pour obtenir cet objet.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs text-slate-500 px-1">
          <Sparkles size={14} className="text-amber-400" />
          Complète ton exploration pour enrichir ta collection !
        </div>
      </div>

      {/* Footer */}
      <div className="px-6 pb-6">
        <button
          onClick={onClose}
          className="w-full py-3 rounded-xl bg-slate-800 text-slate-300 font-bold hover:bg-slate-700 transition-all"
        >
          Fermer
        </button>
      </div>
    </>
  );
}
