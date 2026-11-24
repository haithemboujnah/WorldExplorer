import { motion } from 'framer-motion';
import { Globe2, Trophy, Target, Star } from 'lucide-react';
import type { ProgressPage } from '../../types/progress';
import { Gem, Sparkles } from 'lucide-react';

interface Props {
  data: ProgressPage;
}

export default function GlobalStatsCard({ data }: Props) {
  const pct = Math.round((data.countriesUnlocked / Math.max(data.totalCountries, 1)) * 100);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-gradient-to-br from-indigo-500/15 via-purple-500/10 to-cyan-500/15 border border-indigo-500/30 rounded-3xl p-6"
    >
      <div className="flex items-center justify-between mb-3">
        <p className="text-sm font-bold text-white flex items-center gap-2">
          <Globe2 size={18} className="text-cyan-400" />
          Pays débloqués
        </p>
        <p className="text-2xl font-extrabold text-cyan-400">{pct}%</p>
      </div>

      <div className="h-4 bg-slate-800 rounded-full overflow-hidden mb-4">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 1.2, delay: 0.3 }}
          className="h-full bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-400 rounded-full"
        />
      </div>

      <p className="text-xs text-slate-400 mb-5">
        {data.countriesUnlocked} / {data.totalCountries} pays explorés ·{' '}
        {data.continentsStarted} / {data.totalContinents} continents
      </p>

      {/* Mini stats grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        <MiniStat
            icon={<Star size={16} />}
            label="Niveau"
            value={data.level}
            color="amber"
        />
        <MiniStat
            icon={<Gem size={16} />}
            label="Points"
            value={data.points}
            color="cyan"
        />
        <MiniStat
            icon={<Sparkles size={16} />}
            label="Étoiles"
            value={data.stars}
            color="indigo"
        />
        <MiniStat
            icon={<Target size={16} />}
            label="Quiz parfaits"
            value={data.quizPerfect}
            color="emerald"
        />
      </div>
    </motion.div>
  );
}

function MiniStat({
  icon,
  label,
  value,
  color,
}: {
  icon: React.ReactNode;
  label: string;
  value: number;
  color: 'amber' | 'cyan' | 'indigo' | 'emerald';
}) {
  const colors = {
    amber: 'text-amber-400 bg-amber-500/10 border-amber-500/20',
    cyan: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/20',
    indigo: 'text-indigo-400 bg-indigo-500/10 border-indigo-500/20',
    emerald: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
  };

  return (
    <div className={`flex items-center gap-2 px-3 py-2 rounded-xl border ${colors[color]}`}>
      <span className={colors[color].split(' ')[0]}>{icon}</span>
      <div className="leading-none">
        <p className="text-[9px] text-slate-400 uppercase tracking-wide">{label}</p>
        <p className={`text-sm font-bold ${colors[color].split(' ')[0]}`}>{value}</p>
      </div>
    </div>
  );
}