
import { motion } from 'framer-motion';
import {
  Target,
  CheckCircle2,
  Gift,
  type LucideIcon,
} from 'lucide-react';

interface Quest {
  id: string;
  icon: LucideIcon;
  title: string;
  description: string;
  current: number;
  target: number;
  reward: string;
}

interface Props {
  quests: Quest[];
}

export default function QuestPanel({ quests }: Props) {
  return (
    <div className="space-y-3">
      <h3 className="text-sm font-bold text-slate-300 uppercase tracking-wider flex items-center gap-2">
        <Target size={17} className="text-indigo-400" />
        Quêtes du jour
      </h3>

      {quests.map((q, i) => {
        const pct = Math.min((q.current / q.target) * 100, 100);
        const done = q.current >= q.target;

        return (
          <motion.div
            key={q.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
            className={`bg-slate-900/60 backdrop-blur border rounded-2xl p-3 relative overflow-hidden ${
              done
                ? 'border-green-500/40 shadow-lg shadow-green-500/10'
                : 'border-slate-800'
            }`}
          >
            {done && (
              <CheckCircle2
                size={19}
                className="absolute top-2 right-2 text-green-400 animate-pulse"
              />
            )}

            <div className="flex items-start gap-2 mb-2">
              <q.icon size={24} className="text-indigo-400 shrink-0" />

              <div className="flex-1 min-w-0">
                <p className="text-sm font-bold text-white leading-tight">
                  {q.title}
                </p>
                <p className="text-xs text-slate-400 leading-tight">
                  {q.description}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <div className="flex-1 h-2 bg-slate-800 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${pct}%` }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className={`h-full rounded-full ${
                    done
                      ? 'bg-gradient-to-r from-green-400 to-emerald-500'
                      : 'bg-gradient-to-r from-indigo-500 to-cyan-400'
                  }`}
                />
              </div>

              <span className="text-xs font-bold text-slate-300 shrink-0">
                {q.current}/{q.target}
              </span>
            </div>

            <p className="text-[10px] text-amber-400 mt-1.5 flex items-center gap-1">
              <Gift size={12} />
              {q.reward}
            </p>
          </motion.div>
        );
      })}
    </div>
  );
}
