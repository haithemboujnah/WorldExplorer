import { motion } from 'framer-motion';
import type { ContinentProgress } from '../../types/progress';
import { Globe2 } from 'lucide-react';

interface Props {
  continents: ContinentProgress[];
}

const CONTINENT_EMOJI: Record<string, string> = {
  AF: '🌍',
  EU: '🇪🇺',
  AS: '🌏',
  NA: '🌎',
  SA: '🌎',
  OC: '🌊',
};

export default function ContinentsGrid({ continents }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.15 }}
    >
      <h2 className="text-sm font-bold text-slate-300 uppercase tracking-wider mb-3 flex items-center gap-2">
        <Globe2 size={17} className="text-emerald-400" />
        Continents explorés
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {continents.map((c, i) => {
          const pct = c.total > 0 ? (c.unlocked / c.total) * 100 : 0;
          const isStarted = c.unlocked > 0;
          const isComplete = c.unlocked === c.total;

          return (
            <motion.div
              key={c.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 + i * 0.05 }}
              className={`bg-slate-900/60 backdrop-blur border rounded-2xl p-4 transition-all ${
                isComplete
                  ? 'border-amber-500/40 shadow-lg shadow-amber-500/10'
                  : isStarted
                  ? 'border-cyan-500/40'
                  : 'border-slate-800'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <span className="text-2xl emoji">
                    {CONTINENT_EMOJI[c.code] ?? '🌍'}
                  </span>
                  <p className="text-sm font-bold text-white">{c.name}</p>
                </div>
                {isComplete && <span className="text-amber-400 text-lg">🏆</span>}
              </div>

              <p className="text-xs text-slate-400 mb-2">
                {c.unlocked} / {c.total} pays
              </p>

              <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${pct}%` }}
                  transition={{ duration: 0.8, delay: 0.4 + i * 0.05 }}
                  className="h-full rounded-full"
                  style={{
                    background: `linear-gradient(to right, ${c.colorHex}, ${c.colorHex}cc)`,
                  }}
                />
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}