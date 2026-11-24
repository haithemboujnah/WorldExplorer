import { motion } from 'framer-motion';
import { Star, Gem, Sparkles, LogOut } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';

interface Props {
  level: number;
  points: number;
  stars: number;
  name: string;
  avatar: string;
}

export default function DashboardHeader({
  level,
  points,
  stars,
  name,
  avatar,
}: Props) {
  const { logout } = useAuth();
  const navigate = useNavigate();   // ✅ DÉPLACÉ ICI (dans le composant)

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="sticky top-0 z-40 backdrop-blur-xl bg-slate-950/70 border-b border-slate-800/60"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-4">
        {/* Avatar + Greeting (cliquable → /profile) */}
        <button
          onClick={() => navigate('/profile')}
          className="flex items-center gap-3 hover:opacity-80 transition-opacity group"
          title="Mon profil"
        >
          <motion.div
            animate={{ rotate: [0, 5, -5, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            className="text-3xl emoji group-hover:scale-110 transition-transform"
          >
            {avatar}
          </motion.div>
          <div className="text-left">
            <p className="text-xs text-slate-400 leading-none">Explorateur</p>
            <h1 className="text-lg font-bold text-white leading-tight">
              Salut, <span className="text-gradient">{name}</span> !
            </h1>
          </div>
        </button>
        <button
          onClick={() => navigate('/avatar')}
          className="ml-2 text-slate-400 hover:text-indigo-400 transition-colors"
          title="Personnaliser mon avatar"
          aria-label="Personnaliser mon avatar"
        >
          <Sparkles size={19} />
        </button>

        {/* Stats */}
        <div className="flex items-center gap-2 sm:gap-4">
          <StatPill icon={Star} label="Niveau" value={level} color="amber" />
          <StatPill icon={Gem} label="Points" value={points} color="cyan" />
          <StatPill icon={Sparkles} label="Étoiles" value={stars} color="indigo" />

          <button
            type="button"
            onClick={logout}
            className="ml-2 text-slate-400 hover:text-red-400 transition-colors"
            title="Se déconnecter"
            aria-label="Se déconnecter"
          >
            <LogOut size={19} />
          </button>
        </div>
      </div>
    </motion.header>
  );
}

function StatPill({
  icon: Icon,
  label,
  value,
  color,
}: {
  icon: React.ElementType;
  label: string;
  value: number;
  color: 'amber' | 'cyan' | 'indigo';
}) {
  const colors = {
    amber: 'text-amber-400 bg-amber-500/10 border-amber-500/20',
    cyan: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/20',
    indigo: 'text-indigo-400 bg-indigo-500/10 border-indigo-500/20',
  };

  return (
    <div
      className={`hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl border ${colors[color]}`}
    >
      <Icon size={18} className={colors[color].split(' ')[0]} />

      <div className="leading-none">
        <p className="text-[9px] text-slate-400 uppercase tracking-wide">
          {label}
        </p>
        <p className={`text-sm font-bold ${colors[color].split(' ')[0]}`}>
          {value}
        </p>
      </div>
    </div>
  );
}