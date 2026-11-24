
import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Star,
  Landmark,
  Globe2,
  Languages,
  BookOpen,
  Compass,
  Lock,
  Rocket,
  LoaderCircle,
  Trophy,
  Unlock,
  MapPin,
  Sparkles,
} from 'lucide-react';

import { countryService } from '../../services/countryService';
import type { CountryDetail, Collectible } from '../../types/country';
import { getContinentColor } from '../../utils/continentColors';

interface Props {
  countryId: number | null;
  onClose: () => void;
  onExplore: (country: CountryDetail) => void;
  onNeighborClick: (neighborId: number) => void;
  onStartQuiz: (countryId: number) => void;
}

const RARITY_STYLES = {
  Common: {
    border: 'border-slate-600',
    bg: 'bg-slate-800',
    glow: '',
    label: 'Commun',
    color: 'text-slate-400',
  },
  Rare: {
    border: 'border-cyan-500',
    bg: 'bg-cyan-500/10',
    glow: 'shadow-lg shadow-cyan-500/30',
    label: 'Rare',
    color: 'text-cyan-400',
  },
  Epic: {
    border: 'border-purple-500',
    bg: 'bg-purple-500/10',
    glow: 'shadow-lg shadow-purple-500/30',
    label: 'Épique',
    color: 'text-purple-400',
  },
  Legendary: {
    border: 'border-amber-500',
    bg: 'bg-amber-500/10',
    glow: 'shadow-lg shadow-amber-500/40',
    label: 'Légendaire',
    color: 'text-amber-400',
  },
};

export default function CountryModal({
  countryId,
  onClose,
  onExplore,
  onNeighborClick,
  onStartQuiz,
}: Props) {
  const [country, setCountry] = useState<CountryDetail | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (countryId === null) {
      setCountry(null);
      return;
    }

    setLoading(true);
    setCountry(null);

    countryService
      .getDetail(countryId)
      .then(setCountry)
      .catch(() => setCountry(null))
      .finally(() => setLoading(false));
  }, [countryId]);

  // Fermer avec ESC
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', onKey);

    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <AnimatePresence>
      {countryId !== null && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[1000] flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            transition={{ type: 'spring', bounce: 0.2 }}
            className="relative w-full max-w-2xl max-h-[90vh] overflow-hidden bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {loading || !country ? (
              <LoadingState />
            ) : (
              <ModalContent
                country={country}
                onClose={onClose}
                onExplore={onExplore}
                onNeighborClick={onNeighborClick}
                onStartQuiz={onStartQuiz}
              />
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// ==================================================
// Contenu principal
// ==================================================
function ModalContent({
  country,
  onClose,
  onExplore,
  onNeighborClick,
  onStartQuiz,
}: {
  country: CountryDetail;
  onClose: () => void;
  onExplore: (country: CountryDetail) => void;
  onNeighborClick: (neighborId: number) => void;
  onStartQuiz: (countryId: number) => void;
}) {
  const colors = getContinentColor(country.continentName);

  return (
    <div className="flex flex-col max-h-[90vh] overflow-hidden">

      {/* HEADER */}
      <div
        className="relative px-6 pt-8 pb-6 text-center overflow-hidden"
        style={{
          background: `linear-gradient(135deg, ${colors.base}20, transparent 80%)`,
        }}
      >
        {/* Bouton fermer */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 w-10 h-10 rounded-full bg-slate-800/80 hover:bg-red-500/20 text-slate-400 hover:text-red-400 flex items-center justify-center transition-all"
          aria-label="Fermer"
        >
          <X size={21} />
        </button>

        {/* Badge pays d'origine */}
        {country.isOrigin && (
          <motion.div
            initial={{ y: -10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-amber-500/20 border border-amber-500/40 text-amber-300 text-xs font-bold mb-3"
          >
            <Star size={13} fill="currentColor" />
            Pays d'origine
          </motion.div>
        )}

        {/* Drapeau animé : conservé */}
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', bounce: 0.5, delay: 0.1 }}
          className="text-7xl mb-3"
        >
          {country.flagUrl}
        </motion.div>

        {/* Nom */}
        <h2 className="text-3xl font-extrabold text-white mb-2">
          {country.name}
        </h2>

        {/* Infos rapides */}
        <div className="flex flex-wrap items-center justify-center gap-3 text-sm">
          {country.capital && (
            <span className="flex items-center gap-1 text-slate-300">
              <Landmark size={15} />
              {country.capital}
            </span>
          )}

          <span
            className="flex items-center gap-1 font-semibold"
            style={{ color: colors.base }}
          >
            <Globe2 size={15} />
            {country.continentName}
          </span>

          {country.language && (
            <span className="flex items-center gap-1 text-slate-300">
              <Languages size={15} />
              {country.language}
            </span>
          )}
        </div><br/><br/><br/>
      </div>

      {/* CONTENU SCROLLABLE */}
      <div className="flex-1 overflow-y-auto px-6 py-4 space-y-5">

        {/* Description */}
        {country.description && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="bg-slate-800/50 border border-slate-700/50 rounded-2xl p-4"
          >
            <p className="text-xs uppercase tracking-wider text-slate-400 font-bold mb-2 flex items-center gap-2">
              <BookOpen size={15} />
              À propos
            </p>

            <p className="text-sm text-slate-300 leading-relaxed">
              {country.description}
            </p>
          </motion.div>
        )}

        {/* Collectibles */}
        {country.collectibles.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
          >
            <div className="flex items-center justify-between mb-3">
              <p className="text-xs uppercase tracking-wider text-slate-400 font-bold flex items-center gap-2">
                <Trophy size={15} />
                Monuments à collectionner
              </p>

              <span className="text-xs text-slate-500">
                {country.collectibles.filter((c) => c.isCollected).length} /{' '}
                {country.collectibles.length}
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {country.collectibles.map((item, i) => (
                <CollectibleCard
                  key={item.id}
                  item={item}
                  index={i}
                />
              ))}
            </div>
          </motion.div>
        )}

        {/* Voisins */}
        {country.neighbors.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
          >
            <p className="text-xs uppercase tracking-wider text-slate-400 font-bold mb-3 flex items-center gap-2">
              <Compass size={15} />
              Pays voisins
            </p>

            <div className="flex flex-wrap gap-2">
              {country.neighbors.map((n) => (
                <motion.button
                  key={n.id}
                  type="button"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => onNeighborClick(n.id)}
                  className={`flex items-center gap-2 px-3 py-2 rounded-xl border transition-all ${
                    n.isUnlocked
                      ? 'bg-slate-800 border-cyan-500/40 hover:border-cyan-400'
                      : 'bg-slate-800/40 border-slate-700 opacity-60'
                  }`}
                >
                  {/* Drapeau conservé */}
                  <span className="text-xl">{n.flagUrl}</span>

                  <span className="text-xs font-semibold text-white">
                    {n.name}
                  </span>

                  {!n.isUnlocked && (
                    <Lock size={13} className="text-slate-400" />
                  )}
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </div>

      {/* FOOTER ACTIONS */}
      <div className="border-t border-slate-800 bg-slate-900/95 backdrop-blur px-6 py-4">
        {country.isUnlocked ? (
          // Déjà débloqué → Explorer
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onExplore(country)}
            className="w-full py-3.5 rounded-xl bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-500 text-white font-bold text-lg shadow-lg shadow-indigo-500/40 transition-all"
          >
            <span className="flex items-center justify-center gap-2">
              <Rocket size={21} />
              Explorer ce pays
            </span>
          </motion.button>
        ) : country.isAccessible ? (
          // Accessible → Débloquer (Quiz)
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onStartQuiz(country.id)}
            className="w-full py-3.5 rounded-xl bg-gradient-to-r from-amber-400 to-orange-500 text-white font-bold text-lg shadow-lg shadow-amber-500/40 transition-all"
          >
            <span className="flex items-center justify-center gap-2">
              <Unlock size={21} />
              Débloquer ce pays (Quiz)
            </span>
          </motion.button>
        ) : (
          // Non accessible → message
          <div className="text-center">
            <div className="bg-slate-800/60 border border-slate-700 rounded-xl p-3 mb-2">
              <p className="text-sm text-slate-400 flex items-center justify-center gap-2">
                <Lock size={17} className="text-red-400" />
                <span>Pays non accessible</span>
              </p>
              <p className="text-xs text-slate-500 mt-1">
                Explore d'abord les pays voisins pour y accéder
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ==================================================
// Carte d'un objet collectionnable
// ==================================================
function CollectibleCard({
  item,
  index,
}: {
  item: Collectible;
  index: number;
}) {
  const style = RARITY_STYLES[item.rarity] ?? RARITY_STYLES.Common;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.5 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{
        delay: 0.3 + index * 0.08,
        type: 'spring',
        bounce: 0.4,
      }}
      whileHover={{ scale: 1.08, y: -4 }}
      className={`relative aspect-square rounded-2xl flex flex-col items-center justify-center gap-1 border-2 ${style.border} ${style.bg} ${style.glow} cursor-pointer overflow-hidden group`}
      title={`${item.name} · ${style.label}`}
    >
      {/* Badge rareté */}
      <div
        className={`absolute top-1 right-1 text-[8px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded-full bg-slate-900/80 ${style.color}`}
      >
        {style.label}
      </div>

      {/* Emoji du monument conservé */}
      <motion.span
        animate={{ y: [0, -3, 0] }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: index * 0.2,
        }}
        className="text-4xl drop-shadow-lg"
      >
        {item.emoji}
      </motion.span>

      {/* Nom */}
      <p className="text-[10px] text-white font-semibold text-center px-1 leading-tight">
        {item.name}
      </p>

      {/* Effet de brillance */}
      <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
    </motion.div>
  );
}

// ==================================================
// État de chargement
// ==================================================
function LoadingState() {
  return (
    <div className="flex flex-col items-center justify-center py-20">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: 'linear',
        }}
        className="mb-4"
      >
        <LoaderCircle size={48} className="text-cyan-400" />
      </motion.div>

      <p className="text-slate-400 text-sm">
        Chargement des infos...
      </p>
    </div>
  );
}
