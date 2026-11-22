import { motion } from 'framer-motion';
import { Landmark, Drama, Mountain, ChartNoAxesColumnIncreasing } from 'lucide-react';
import type { CollectionStats } from '../../types/collection';

interface Props {
  stats: CollectionStats;
}

export default function ProgressStats({ stats }: Props) {
  const items = [
    {
      icon: Landmark,
      label: 'Monuments',
      current: stats.monuments,
      total: stats.monumentsTotal,
      color: 'from-indigo-500 to-purple-500',
    },
    {
      icon: Drama,
      label: 'Culture',
      current: stats.culture,
      total: stats.cultureTotal,
      color: 'from-pink-500 to-rose-500',
    },
    {
      icon: Mountain,
      label: 'Nature',
      current: stats.nature,
      total: stats.natureTotal,
      color: 'from-emerald-500 to-teal-500',
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className="bg-slate-900/60 backdrop-blur border border-slate-800 rounded-2xl p-4 space-y-3"
    >
      <p className="text-xs text-slate-400 uppercase tracking-wider font-bold flex items-center gap-2">
        <ChartNoAxesColumnIncreasing size={16} className="text-cyan-400" />
        Progression par catégorie
      </p>

      {items.map((item, i) => {
        const pct =
          item.total > 0 ? (item.current / item.total) * 100 : 0;

        const Icon = item.icon;

        return (
          <div key={item.label}>
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                <Icon size={15} className="text-slate-400" />
                {item.label}
              </span>

              <span className="text-xs font-bold text-white">
                {item.current} / {item.total}
              </span>
            </div>

            <div
              className="h-2 bg-slate-800 rounded-full overflow-hidden"
              role="progressbar"
              aria-valuenow={item.current}
              aria-valuemin={0}
              aria-valuemax={item.total}
              aria-label={`Progression ${item.label}`}
            >
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${pct}%` }}
                transition={{ duration: 0.8, delay: 0.3 + i * 0.1 }}
                className={`h-full bg-gradient-to-r ${item.color} rounded-full`}
              />
            </div>
          </div>
        );
      })}
    </motion.div>
  );
}