import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import type { RecentCountry } from '../../types/progress';
import { PartyPopper } from 'lucide-react';

interface Props {
  countries: RecentCountry[];
}

export default function RecentCountriesGrid({ countries }: Props) {
  const navigate = useNavigate();

  if (countries.length === 0) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4 }}
    >
      <h2 className="text-sm font-bold text-slate-300 uppercase tracking-wider mb-3 flex items-center gap-2">
        <PartyPopper size={17} className="text-amber-400" />
        Derniers pays débloqués
      </h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
        {countries.map((c, i) => (
          <motion.button
            key={c.id}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.45 + i * 0.05, type: 'spring' }}
            whileHover={{ scale: 1.05, y: -3 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate(`/country/${c.id}`)}
            className="bg-slate-900/60 backdrop-blur border border-cyan-500/30 rounded-2xl p-3 text-center hover:border-cyan-400 transition-all"
          >
            <span className="text-3xl emoji block mb-1">{c.flagUrl}</span>
            <p className="text-xs font-bold text-white truncate">{c.name}</p>
            <p className="text-[10px] text-slate-500 truncate">{c.continentName}</p>
          </motion.button>
        ))}
      </div>
    </motion.div>
  );
}