import { motion } from 'framer-motion';
import { Lock, Sparkles } from 'lucide-react';
import type { CollectionItem } from '../../types/collection';
import { RARITY_STYLES } from '../../utils/rarityStyles';

interface Props {
  item: CollectionItem;
  index: number;
  onClick?: (item: CollectionItem) => void;
}

export default function CollectionCard({ item, index, onClick }: Props) {
  const style = RARITY_STYLES[item.rarity] ?? RARITY_STYLES.Common;
  const isLocked = !item.isCollected;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.5, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{
        delay: Math.min(index * 0.03, 0.5),
        type: 'spring',
        bounce: 0.4,
      }}
      whileHover={{ scale: 1.05, y: -4 }}
      onClick={() => onClick?.(item)}
      className={`relative aspect-square rounded-2xl flex flex-col items-center justify-center gap-1 border-2 overflow-hidden cursor-pointer group transition-all ${
        isLocked
          ? 'border-slate-700 bg-slate-900/60 opacity-60'
          : `${style.border} ${style.bg} ${style.glow}`
      }`}
    >
      {/* Badge rareté (si collecté) */}
      {!isLocked && (
        <div
          className={`absolute top-1.5 right-1.5 text-[8px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded-full bg-slate-900/90 ${style.color} z-10`}
        >
          {style.label}
        </div>
      )}

      {/* Indicateur pays en haut à gauche */}
      <div className="absolute top-1.5 left-1.5 text-base z-10">
        {item.countryFlag}
      </div>

      {/* Contenu */}
      {isLocked ? (
        <>
          <Lock size={24} className="text-slate-600" />
          <p className="text-[9px] text-slate-500 font-semibold text-center px-1 leading-tight">
            À découvrir
          </p>
        </>
      ) : (
        <>
          <motion.span
            animate={{ y: [0, -3, 0] }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: index * 0.1,
            }}
            className="text-4xl emoji drop-shadow-lg"
          >
            {item.emoji}
          </motion.span>
          <p className="text-[10px] text-white font-semibold text-center px-1 leading-tight line-clamp-2">
            {item.name}
          </p>
        </>
      )}

      {/* Effet de brillance au survol (si collecté) */}
      {!isLocked && (
        <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
      )}

      {/* Étoile pour Legendary */}
      {!isLocked && item.rarity === 'Legendary' && (
        <motion.div
          animate={{ rotate: [0, 15, -15, 0], scale: [1, 1.2, 1] }}
          transition={{ duration: 3, repeat: Infinity }}
          className="absolute bottom-1 right-1 text-amber-400"
        >
          <Sparkles size={12} />
        </motion.div>
      )}
    </motion.div>
  );
}