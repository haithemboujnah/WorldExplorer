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
  Users,
  Ruler,
  Coins,
  Utensils,
  Trees,
  PartyPopper,
  Lightbulb,
  Info,
} from 'lucide-react';

import { createPortal } from 'react-dom';  
import { countryService } from '../../services/countryService';
import type { CountryDetail, Collectible } from '../../types/country';
import { getContinentColor } from '../../utils/continentColors';
import CountryFlag from '../country/CountryFlag';

// ==================================================
// TYPES
// ==================================================
interface Props {
  countryId: number | null;
  onClose: () => void;
  onExplore: (country: CountryDetail) => void;
  onNeighborClick: (neighborId: number) => void;
  onStartQuiz: (countryId: number) => void;
}

type Tab = 'discover' | 'culture' | 'fun';

// ==================================================
// STYLES
// ==================================================
const RARITY_STYLES = {
  Common: { border: 'border-slate-600', bg: 'bg-slate-800/60', label: 'Commun', color: 'text-slate-400' },
  Rare: { border: 'border-cyan-500', bg: 'bg-cyan-500/10', label: 'Rare', color: 'text-cyan-400' },
  Epic: { border: 'border-purple-500', bg: 'bg-purple-500/10', label: 'Épique', color: 'text-purple-400' },
  Legendary: { border: 'border-amber-500', bg: 'bg-amber-500/10', label: 'Légendaire', color: 'text-amber-400' },
};

// ==================================================
// HELPERS
// ==================================================
function formatNumber(n?: number): string {
  if (!n) return '—';
  if (n >= 1_000_000_000) return `${(n / 1_000_000_000).toFixed(1)} Md`;
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)} M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(0)} k`;
  return n.toString();
}

function formatArea(km2?: number): string {
  if (!km2) return '—';
  return `${km2.toLocaleString('fr-FR')} km²`;
}

// ==================================================
// COMPOSANT PRINCIPAL
// ==================================================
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

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return createPortal(
    <AnimatePresence>
      {countryId !== null && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[9999] flex items-center justify-center p-3 sm:p-4 bg-slate-950/85 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.92, opacity: 0, y: 30 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.92, opacity: 0, y: 30 }}
            transition={{ type: 'spring', bounce: 0.15, duration: 0.4 }}
            className="relative w-full max-w-lg max-h-[88vh] overflow-hidden bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl flex flex-col"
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
    </AnimatePresence>,
    document.body
  );
}



// ==================================================
// CONTENU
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
  const [activeTab, setActiveTab] = useState<Tab>('discover');

  return (
    <>
      {/* ==================== HERO COMPACT ==================== */}
      <div
        className="relative px-5 pt-4 pb-4 flex-shrink-0"
        style={{
          background: `linear-gradient(135deg, ${colors.base}30 0%, ${colors.base}10 50%, transparent 100%)`,
        }}
      >
        {/* Décorations */}
        <div
          className="absolute -top-12 -right-12 w-32 h-32 rounded-full opacity-20 blur-3xl"
          style={{ background: colors.base }}
        />

        {/* Bouton fermer */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 w-9 h-9 rounded-full bg-slate-900/80 hover:bg-red-500/20 text-slate-400 hover:text-red-400 flex items-center justify-center transition-all z-10 backdrop-blur"
          aria-label="Fermer"
        >
          <X size={18} />
        </button>

        {/* Badge origine */}
        {country.isOrigin && (
          <motion.div
            initial={{ y: -10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-500/20 border border-amber-500/40 text-amber-300 text-[10px] font-bold mb-2"
          >
            <Star size={10} fill="currentColor" />
            Ton pays
          </motion.div>
        )}

        <div className="flex items-center gap-4">
          {/* Drapeau */}
          <motion.div
            initial={{ scale: 0, rotate: -90 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: 'spring', bounce: 0.4, delay: 0.1 }}
            className="shrink-0"
          >
            <CountryFlag
              flagImageUrl={country.flagImageUrl}
              flagEmoji={country.flagUrl}
              countryName={country.name}
              size="lg"
              className="shadow-xl ring-2 ring-white/10"
            />
          </motion.div>

          {/* Infos */}
          <div className="flex-1 min-w-0">
            <h2 className="text-2xl font-extrabold text-white leading-tight truncate">
              {country.name}
            </h2>
            <p className="text-xs text-slate-400 flex items-center gap-1 mt-0.5">
              <Globe2 size={11} style={{ color: colors.base }} />
              <span style={{ color: colors.base }} className="font-semibold">
                {country.continentName}
              </span>
              {country.capital && (
                <>
                  <span className="text-slate-600">·</span>
                  <Landmark size={11} />
                  <span className="truncate">{country.capital}</span>
                </>
              )}
            </p>
            {country.localization && (
              <p className="text-[10px] text-slate-500 flex items-center gap-1 mt-0.5 truncate">
                <MapPin size={9} />
                {country.localization}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* ==================== TABS ==================== */}
      <div className="px-3 pb-2 flex gap-1 border-b border-slate-800 flex-shrink-0">
        <TabButton
          active={activeTab === 'discover'}
          onClick={() => setActiveTab('discover')}
          icon={<Info size={14} />}
          label="Découvrir"
        />
        <TabButton
          active={activeTab === 'culture'}
          onClick={() => setActiveTab('culture')}
          icon={<PartyPopper size={14} />}
          label="Culture"
          disabled={!country.culture && !country.gastronomy && !country.faunaFlora}
        />
        <TabButton
          active={activeTab === 'fun'}
          onClick={() => setActiveTab('fun')}
          icon={<Lightbulb size={14} />}
          label="Fun facts"
          disabled={!country.funFacts || country.funFacts.length === 0}
        />
      </div>

      {/* ==================== CONTENU SCROLLABLE ==================== */}
      <div className="flex-1 overflow-y-auto px-4 py-4">
        <AnimatePresence mode="wait">
          {activeTab === 'discover' && (
            <motion.div
              key="discover"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
              className="space-y-3"
            >
              {/* Stats grid */}
              <div className="grid grid-cols-3 gap-2">
                {country.area != null && (
                  <StatCard icon={<Ruler size={14} />} label="Superficie" value={formatArea(country.area)} color="indigo" />
                )}
                {country.population != null && (
                  <StatCard icon={<Users size={14} />} label="Population" value={formatNumber(country.population)} color="cyan" />
                )}
                {country.currency && (
                  <StatCard icon={<Coins size={14} />} label="Monnaie" value={country.currency} color="amber" />
                )}
              </div>

              {/* Description */}
              {country.description && (
                <div className="bg-slate-800/40 border border-slate-700/50 rounded-2xl p-4">
                  <div className="flex items-center gap-2 mb-1.5">
                    <BookOpen size={13} className="text-indigo-400" />
                    <p className="text-[10px] uppercase tracking-wider text-slate-400 font-bold">
                      À propos
                    </p>
                  </div>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {country.description}
                  </p>
                </div>
              )}

              {/* Collectibles */}
              {country.collectibles.length > 0 && (
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <Trophy size={13} className="text-amber-400" />
                      <p className="text-[10px] uppercase tracking-wider text-slate-400 font-bold">
                        Monuments
                      </p>
                    </div>
                    <span className="text-[10px] text-slate-500 font-semibold">
                      {country.collectibles.filter((c) => c.isCollected).length} /{' '}
                      {country.collectibles.length}
                    </span>
                  </div>
                  <div className="grid grid-cols-4 gap-2">
                    {country.collectibles.map((item, i) => (
                      <CollectibleCard key={item.id} item={item} index={i} />
                    ))}
                  </div>
                </div>
              )}

              {/* Voisins */}
              {country.neighbors.length > 0 && (
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Compass size={13} className="text-cyan-400" />
                    <p className="text-[10px] uppercase tracking-wider text-slate-400 font-bold">
                      Voisins
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {country.neighbors.map((n) => (
                      <motion.button
                        key={n.id}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => onNeighborClick(n.id)}
                        className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border transition-all text-xs ${
                          n.isUnlocked
                            ? 'bg-slate-800 border-cyan-500/40 hover:border-cyan-400'
                            : 'bg-slate-800/40 border-slate-700 opacity-60'
                        }`}
                      >
                        <span className="text-base emoji">{n.flagUrl}</span>
                        <span className="font-semibold text-white">{n.name}</span>
                        {!n.isUnlocked && <Lock size={10} className="text-slate-500" />}
                      </motion.button>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          )}

          {activeTab === 'culture' && (
            <motion.div
              key="culture"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
              className="space-y-3"
            >
              {country.culture && (
                <CultureCard
                  icon={<PartyPopper size={16} />}
                  title="Traditions & Culture"
                  content={country.culture}
                  color="pink"
                />
              )}
              {country.gastronomy && (
                <CultureCard
                  icon={<Utensils size={16} />}
                  title="Gastronomie"
                  content={country.gastronomy}
                  color="amber"
                />
              )}
              {country.faunaFlora && (
                <CultureCard
                  icon={<Trees size={16} />}
                  title="Animaux & Nature"
                  content={country.faunaFlora}
                  color="emerald"
                />
              )}
            </motion.div>
          )}

          {activeTab === 'fun' && country.funFacts && (
            <motion.div
              key="fun"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
              className="space-y-2"
            >
              {country.funFacts.map((fact, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08 }}
                  className="flex items-start gap-3 bg-gradient-to-br from-amber-500/10 to-orange-500/5 border border-amber-500/30 rounded-xl p-3"
                >
                  <div className="shrink-0 w-8 h-8 rounded-full bg-amber-500/20 flex items-center justify-center">
                    <Lightbulb size={16} className="text-amber-400" />
                  </div>
                  <p className="text-sm text-slate-300 leading-relaxed pt-1">{fact}</p>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* ==================== FOOTER ==================== */}
      <div className="border-t border-slate-800 bg-slate-900/95 backdrop-blur px-4 py-3 flex-shrink-0">
        {country.isUnlocked ? (
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onExplore(country)}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-500 text-white font-bold text-sm shadow-lg shadow-indigo-500/40 transition-all flex items-center justify-center gap-2"
          >
            <Rocket size={17} />
            Explorer ce pays
          </motion.button>
        ) : country.isAccessible ? (
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onStartQuiz(country.id)}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-amber-400 to-orange-500 text-white font-bold text-sm shadow-lg shadow-amber-500/40 transition-all flex items-center justify-center gap-2"
          >
            <Unlock size={17} />
            Débloquer ce pays (Quiz)
          </motion.button>
        ) : (
          <div className="bg-slate-800/60 border border-slate-700 rounded-xl p-2.5 text-center">
            <p className="text-xs text-slate-400 flex items-center justify-center gap-1.5">
              <Lock size={13} className="text-red-400" />
              Pays non accessible - explore d'abord ses voisins
            </p>
          </div>
        )}
      </div>
    </>
  );
}

// ==================================================
// TAB BUTTON
// ==================================================
function TabButton({
  active,
  onClick,
  icon,
  label,
  disabled = false,
}: {
  active: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  label: string;
  disabled?: boolean;
}) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`flex-1 flex items-center justify-center gap-1.5 px-2 py-2 rounded-lg text-xs font-bold transition-all relative ${
        active
          ? 'text-white'
          : disabled
          ? 'text-slate-600 cursor-not-allowed'
          : 'text-slate-400 hover:text-slate-200'
      }`}
    >
      {icon}
      <span className="hidden sm:inline">{label}</span>
      <span className="sm:hidden">{label.slice(0, 3)}</span>
      {active && (
        <motion.div
          layoutId="tab-indicator"
          className="absolute -bottom-2 left-2 right-2 h-0.5 bg-gradient-to-r from-indigo-500 to-cyan-400 rounded-full"
        />
      )}
    </button>
  );
}

// ==================================================
// STAT CARD
// ==================================================
function StatCard({
  icon,
  label,
  value,
  color,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  color: 'indigo' | 'cyan' | 'amber';
}) {
  const colors = {
    indigo: 'text-indigo-400 bg-indigo-500/10 border-indigo-500/20',
    cyan: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/20',
    amber: 'text-amber-400 bg-amber-500/10 border-amber-500/20',
  };
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className={`flex flex-col items-center justify-center px-2 py-2.5 rounded-xl border ${colors[color]} text-center`}
    >
      <span className={`${colors[color].split(' ')[0]} mb-0.5`}>{icon}</span>
      <p className="text-[8px] text-slate-400 uppercase tracking-wide">{label}</p>
      <p className={`text-[11px] font-bold ${colors[color].split(' ')[0]} truncate max-w-full`}>{value}</p>
    </motion.div>
  );
}

// ==================================================
// CULTURE CARD
// ==================================================
function CultureCard({
  icon,
  title,
  content,
  color,
}: {
  icon: React.ReactNode;
  title: string;
  content: string;
  color: 'pink' | 'amber' | 'emerald';
}) {
  const colors = {
    pink: 'text-pink-400 bg-pink-500/10 border-pink-500/20',
    amber: 'text-amber-400 bg-amber-500/10 border-amber-500/20',
    emerald: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
  };
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`rounded-2xl border p-3.5 ${colors[color]}`}
    >
      <div className="flex items-center gap-2 mb-2">
        <div className={`w-7 h-7 rounded-lg flex items-center justify-center ${colors[color]}`}>
          {icon}
        </div>
        <p className="text-[10px] uppercase tracking-wider text-slate-400 font-bold">
          {title}
        </p>
      </div>
      <p className="text-sm text-slate-300 leading-relaxed">{content}</p>
    </motion.div>
  );
}

// ==================================================
// COLLECTIBLE CARD
// ==================================================
function CollectibleCard({ item, index }: { item: Collectible; index: number }) {
  const style = RARITY_STYLES[item.rarity] ?? RARITY_STYLES.Common;
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.5 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.1 + index * 0.05, type: 'spring', bounce: 0.4 }}
      whileHover={{ scale: 1.1, y: -3 }}
      className={`relative aspect-square rounded-xl flex flex-col items-center justify-center gap-0.5 border-2 ${style.border} ${style.bg} cursor-pointer overflow-hidden group`}
      title={`${item.name} · ${style.label}`}
    >
      <div className={`absolute top-0.5 right-0.5 text-[7px] font-bold uppercase px-1 py-0.5 rounded-full bg-slate-900/80 ${style.color}`}>
        {style.label.slice(0, 3)}
      </div>
      <motion.span
        animate={{ y: [0, -2, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut', delay: index * 0.2 }}
        className="text-2xl emoji"
      >
        {item.emoji}
      </motion.span>
      <p className="text-[8px] text-white font-semibold text-center px-0.5 leading-tight line-clamp-2">
        {item.name}
      </p>
    </motion.div>
  );
}

// ==================================================
// LOADING
// ==================================================
function LoadingState() {
  return (
    <div className="flex flex-col items-center justify-center py-24">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
        className="mb-4"
      >
        <LoaderCircle size={42} className="text-cyan-400" />
      </motion.div>
      <p className="text-slate-400 text-sm">Chargement...</p>
    </div>
  );
}