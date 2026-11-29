import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Loader2, Trophy } from 'lucide-react';
import BadgeCard from '../components/badges/BadgeCard';
import { badgeService } from '../services/badgeService';
import type { BadgesResponse } from '../types/badge';

export default function BadgesPage() {
  const navigate = useNavigate();
  const [data, setData] = useState<BadgesResponse | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    badgeService
      .getBadges()
      .then(setData)
      .catch(() => setData(null))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
        >
          <Loader2 size={48} className="text-indigo-400" />
        </motion.div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center text-white">
        <div className="text-center">
          <Trophy size={48} className="text-slate-600 mx-auto mb-4" />
          <p className="text-xl font-bold mb-4">Impossible de charger les badges</p>
          <button
            onClick={() => navigate('/dashboard')}
            className="px-6 py-3 rounded-xl bg-indigo-500 font-bold"
          >
            Retour au dashboard
          </button>
        </div>
      </div>
    );
  }

  const pct = Math.round((data.earned / Math.max(data.total, 1)) * 100);

  return (
    <div className="min-h-screen bg-slate-950 pb-12">
      {/* Header sticky */}
      <div className="sticky top-0 z-40 backdrop-blur-xl bg-slate-950/80 border-b border-slate-800">
        <div className="max-w-5xl mx-auto px-4 py-3 flex items-center gap-3">
          <button
            onClick={() => navigate('/dashboard')}
            className="w-10 h-10 rounded-xl bg-slate-800 hover:bg-slate-700 flex items-center justify-center text-slate-300 transition-all"
          >
            <ArrowLeft size={20} />
          </button>
          <div className="flex-1">
            <p className="text-xs text-slate-400">Mes accomplissements</p>
            <h1 className="text-lg font-bold text-white flex items-center gap-2">
              <Trophy size={20} className="text-amber-400" />
              Mes Badges
            </h1>
          </div>
          <div className="text-right">
            <p className="text-xs text-slate-400">Débloqués</p>
            <p className="text-sm font-bold text-amber-400">
              {data.earned} / {data.total}
            </p>
          </div>
        </div>
      </div>

      <main className="max-w-5xl mx-auto px-4 pt-6 space-y-6">
        {/* Barre progression globale */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-amber-500/10 via-orange-500/10 to-pink-500/10 border border-amber-500/30 rounded-2xl p-4"
        >
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm font-bold text-white flex items-center gap-2">
              <Trophy size={16} className="text-amber-400" />
              Complétion des badges
            </p>
            <p className="text-sm font-bold text-amber-400">{pct}%</p>
          </div>
          <div className="h-3 bg-slate-800 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${pct}%` }}
              transition={{ duration: 1, delay: 0.3 }}
              className="h-full bg-gradient-to-r from-amber-400 via-orange-500 to-pink-500"
            />
          </div>
        </motion.div>

        {/* Grille de badges */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
          {data.badges.map((badge, i) => (
            <BadgeCard key={badge.id} badge={badge} index={i} />
          ))}
        </div>
      </main>
    </div>
  );
}