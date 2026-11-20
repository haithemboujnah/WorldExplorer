import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function Map() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-6 relative overflow-hidden">
      {/* Fond animé simple */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_40%,rgba(79,70,229,0.15),transparent_50%),radial-gradient(circle_at_70%_60%,rgba(6,182,212,0.15),transparent_50%)]" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative text-center max-w-lg"
      >
        <motion.div
          animate={{ y: [0, -12, 0], rotate: [0, 3, -3, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          className="text-8xl mb-6 emoji"
        >
          {user?.avatarUrl || '🌍'}
        </motion.div>

        <h1 className="text-4xl font-extrabold mb-2">
          Salut, <span className="text-gradient">{user?.name}</span> !
        </h1>
        <p className="text-slate-400 mb-8">
          Bienvenue dans <span className="text-cyan-400 font-semibold">World Explorer</span>
        </p>

        <div className="grid grid-cols-3 gap-3 mb-8">
          {[
            { label: 'Niveau', value: `⭐ ${user?.level}`, color: 'text-amber-400', border: 'border-amber-500/30' },
            { label: 'Points', value: user?.points, color: 'text-cyan-400', border: 'border-cyan-500/30' },
            { label: 'Rôle', value: user?.role, color: 'text-indigo-400', border: 'border-indigo-500/30' },
          ].map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className={`bg-slate-900/60 backdrop-blur border ${s.border} rounded-2xl p-4`}
            >
              <p className="text-xs text-slate-500 mb-1">{s.label}</p>
              <p className={`text-xl font-bold ${s.color}`}>{s.value}</p>
            </motion.div>
          ))}
        </div>

        <p className="text-slate-500 text-sm mb-8">
          🗺️ La carte interactive arrive à l'étape suivante...
        </p>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => {
            logout();
            navigate('/login');
          }}
          className="px-6 py-3 rounded-xl bg-slate-800 text-slate-300 font-semibold hover:bg-red-500/20 hover:text-red-400 transition-all"
        >
          Se déconnecter
        </motion.button>
      </motion.div>
    </div>
  );
}