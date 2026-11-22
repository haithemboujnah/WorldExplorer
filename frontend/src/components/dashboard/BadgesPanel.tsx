
import { motion } from 'framer-motion';
import {
  Award,
  Compass,
  Target,
  Trophy,
} from 'lucide-react';

import type { Badge } from '../../types/dashboard';
import { useNavigate } from 'react-router-dom'

interface Props {
  badges: Badge[];
}

// Demo badges with Lucide icons
const DEMO_BADGES = [
  { id: 1, name: 'Premier pas', icon: Award },
  { id: 2, name: 'Explorateur', icon: Compass },
  { id: 3, name: 'Quiz Master', icon: Target },
];

export default function BadgesPanel({ badges }: Props) {
  const hasBadges = badges.length > 0;
  const navigate = useNavigate();
  
  return (
    <div className="space-y-3">
      <h3 className="flex items-center gap-2 text-sm font-bold text-slate-300 uppercase tracking-wider">
        <Trophy size={17} className="text-amber-400" />
        Badges récents
      </h3>

      <div className="bg-slate-900/60 backdrop-blur border border-slate-800 rounded-2xl p-3">
        <div className="flex gap-2 justify-around">
          {hasBadges
            ? badges.map((b, i) => (
                <motion.div
                  key={b.id}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{
                    delay: i * 0.1,
                    type: 'spring',
                    bounce: 0.5,
                  }}
                  whileHover={{
                    scale: 1.15,
                    rotate: [0, -5, 5, 0],
                  }}
                  className="flex flex-col items-center gap-1 cursor-pointer"
                >
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center shadow-lg shadow-amber-500/30">
                    <Award size={23} className="text-white" />
                  </div>

                  <span className="text-[9px] text-slate-400 text-center leading-tight max-w-[60px]">
                    {b.name}
                  </span>
                </motion.div>
              ))
            : DEMO_BADGES.map((b, i) => {
                const Icon = b.icon;

                return (
                  <motion.div
                    key={b.id}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{
                      delay: i * 0.1,
                      type: 'spring',
                      bounce: 0.5,
                    }}
                    whileHover={{
                      scale: 1.15,
                      rotate: [0, -5, 5, 0],
                    }}
                    className="flex flex-col items-center gap-1 cursor-pointer"
                  >
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center shadow-lg shadow-amber-500/30">
                      <Icon size={23} className="text-white" />
                    </div>

                    <span className="text-[9px] text-slate-400 text-center leading-tight max-w-[60px]">
                      {b.name}
                    </span>
                  </motion.div>
                );
              })}
              
        </div>
        <button onClick={() => navigate('/badges')} className="w-full mt-3 py-2 rounded-xl bg-slate-800 text-slate-300 text-xs font-semibold hover:bg-slate-700 transition-colors">
          Voir tous mes badges →
        </button>
      </div>
    </div>
  );
}
