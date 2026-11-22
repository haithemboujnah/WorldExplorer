import { motion } from 'framer-motion';
import type { UnlockedCountry } from '../../types/dashboard';

interface Props {
  countries: UnlockedCountry[];
  totalCountries: number;
  onCountryClick: (c: UnlockedCountry) => void;
}

export default function CountriesBar({ countries, totalCountries, onCountryClick }: Props) {
  const unlocked = countries.filter(c => c.isUnlocked);
  const locked = countries.filter(c => !c.isUnlocked);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
      className="bg-slate-900/60 backdrop-blur border border-slate-800 rounded-2xl p-4 space-y-4"
    >
      {/* SECTION DÉBLOQUÉS */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-bold text-slate-300 uppercase tracking-wider">
            🗺️ Mes pays débloqués
          </h3>
          <span className="text-xs text-slate-400">
            {unlocked.length} / {totalCountries}
          </span>
        </div>

        <div className="flex gap-2 overflow-x-auto pb-1">
          {unlocked.map((c, i) => (
            <CountryCard key={c.id} country={c} index={i} onClick={onCountryClick} />
          ))}
        </div>
      </div>

      {/* SECTION À EXPLORER */}
      {locked.length > 0 && (
        <div>
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-bold text-slate-300 uppercase tracking-wider">
              🔒 À explorer
            </h3>
            <span className="text-xs text-slate-500">
              {locked.length} pays
            </span>
          </div>

          <div className="flex gap-2 overflow-x-auto pb-1">
            {locked.map((c, i) => (
              <CountryCard key={c.id} country={c} index={i} onClick={onCountryClick} />
            ))}
          </div>
        </div>
      )}
    </motion.div>
  );
}

function CountryCard({
  country: c,
  index: i,
  onClick,
}: {
  country: UnlockedCountry;
  index: number;
  onClick: (c: UnlockedCountry) => void;
}) {
  return (
    <motion.button
      initial={{ opacity: 0, scale: 0.5 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: i * 0.04, type: 'spring' }}
      whileHover={{ scale: 1.08, y: -3 }}
      whileTap={{ scale: 0.95 }}
      onClick={() => onClick(c)}
      className={`shrink-0 w-20 h-20 rounded-2xl flex flex-col items-center justify-center gap-1 border transition-all relative ${
        !c.isUnlocked
          ? 'bg-slate-800/40 border-dashed border-slate-700 hover:border-slate-500'
          : c.isOrigin
          ? 'bg-gradient-to-br from-amber-500/20 to-orange-500/20 border-amber-500/50 shadow-lg shadow-amber-500/20'
          : 'bg-slate-800 border-slate-700 hover:border-cyan-500/50'
      }`}
    >
      {c.isOrigin && <span className="absolute -top-1 -right-1 text-sm">⭐</span>}
      {!c.isUnlocked && <span className="absolute -top-1 -right-1 text-sm">🔒</span>}
      <span className="text-3xl emoji">{c.flagUrl}</span>
      <span className="text-[10px] font-semibold text-white truncate max-w-[70px]">
        {c.name}
      </span>
    </motion.button>
  );
}