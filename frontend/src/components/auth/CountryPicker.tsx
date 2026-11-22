import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { COUNTRIES } from '../../utils/constants';

interface Props {
  selected: string;
  onSelect: (code: string) => void;
}

export default function CountryPicker({ selected, onSelect }: Props) {
  const [search, setSearch] = useState('');

  const filtered = useMemo(
    () =>
      COUNTRIES.filter((c) =>
        c.name.toLowerCase().includes(search.toLowerCase())
      ),
    [search]
  );

  return (
    <div>
      <label className="block text-sm font-medium text-slate-300 mb-3">
        🌍 Ton pays de départ
      </label>

      {/* Recherche */}
      <div className="relative mb-3">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="🔍 Rechercher un pays..."
          className="w-full px-4 py-2.5 pl-10 rounded-xl bg-slate-800/60 border border-slate-700 text-sm text-white placeholder-slate-500 outline-none input-glow"
        />
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 emoji">🔍</span>
      </div>

      <div className="grid grid-cols-2 gap-2 max-h-64 overflow-y-auto pr-1">
        {filtered.map((c, i) => (
          <motion.button
            key={c.code}
            type="button"
            onClick={() => onSelect(c.code)}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.03 }}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className={`flex items-center gap-2 px-3 py-3 rounded-xl border transition-all duration-200 text-left relative overflow-hidden ${
              selected === c.code
                ? 'border-cyan-500 bg-cyan-500/10 shadow-lg shadow-cyan-500/30'
                : 'border-slate-700 bg-slate-800/60 hover:border-slate-500'
            }`}
          >
            {selected === c.code && (
              <motion.div
                layoutId="country-glow"
                className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-indigo-500/20"
              />
            )}
            <span className="text-2xl emoji shrink-0 relative z-10">{c.flag}</span>
            <span className="text-sm font-medium text-white relative z-10">{c.name}</span>
          </motion.button>
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="text-center text-sm text-slate-500 mt-3">Aucun pays trouvé 🗺️</p>
      )}
    </div>
  );
}