import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  Check,
  Loader2,
  Save,
  Star,
  Award,
  Gem,
  User,
  UserRound,
  Camera,
  Pencil,
  Calendar,
  Cake,
  Mail,
  Trophy,
  Sparkles,
  ShieldCheck,
  Crown,
  Medal,
  Heart,
  Globe,
  Settings,
  LogOut,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import AvatarPicker from '../components/auth/AvatarPicker';
import { progressService } from '../services/progressService';
import { profileService } from '../services/profileService';
import { useAuth } from '../context/AuthContext';
import type { UserProgress } from '../types/dashboard';

export default function Profile() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [progress, setProgress] = useState<UserProgress | null>(null);
  const [loading, setLoading] = useState(true);

  // Formulaire
  const [name, setName] = useState('');
  const [age, setAge] = useState(8);
  const [avatar, setAvatar] = useState('🦁');
  const [initialValues, setInitialValues] = useState({ name: '', age: 8, avatar: '🦁' });

  // État
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    progressService
      .getProgress()
      .then((p) => {
        setProgress(p);
        setName(p.name);
        setAge(p.age ?? 8);
        setAvatar(p.avatarUrl);
        setInitialValues({ name: p.name, age: p.age ?? 8, avatar: p.avatarUrl });
      })
      .catch(() => setProgress(null))
      .finally(() => setLoading(false));
  }, []);

  const hasChanges =
    name !== initialValues.name ||
    age !== initialValues.age ||
    avatar !== initialValues.avatar;

  const handleSave = async () => {
    if (!hasChanges) return;
    if (name.trim().length < 2) {
      setError('Le prénom doit contenir au moins 2 caractères.');
      return;
    }

    setSaving(true);
    setError('');
    setSuccess(false);

    try {
      const res = await profileService.updateProfile({
        name: name.trim(),
        age,
        avatarUrl: avatar,
      });

      // Met à jour le contexte local
      if (user) {
        localStorage.setItem(
          'wx_user',
          JSON.stringify({ ...user, name: res.user.name, avatarUrl: res.user.avatarUrl })
        );
      }

      setInitialValues({ name: name.trim(), age, avatar });
      setSuccess(true);

      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#4F46E5', '#06B6D4', '#F59E0B'],
      });

      setTimeout(() => setSuccess(false), 3000);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Erreur lors de la sauvegarde.');
    } finally {
      setSaving(false);
    }
  };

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

  if (!progress) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center text-white">
        <div className="text-center">
          <p className="text-xl font-bold mb-4">Profil introuvable</p>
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

  return (
    <div className="min-h-screen bg-slate-950 pb-12">
      {/* Header sticky */}
      <div className="sticky top-0 z-40 backdrop-blur-xl bg-slate-950/80 border-b border-slate-800">
        <div className="max-w-3xl mx-auto px-4 py-3 flex items-center gap-3">
          <button
            onClick={() => navigate('/dashboard')}
            className="w-10 h-10 rounded-xl bg-slate-800 hover:bg-slate-700 flex items-center justify-center text-slate-300 transition-all"
          >
            <ArrowLeft size={20} />
          </button>
          <div>
            <p className="text-xs text-slate-400">Mon compte</p>
            <h1 className="text-lg font-bold text-white flex items-center gap-2">
              <UserRound size={20} className="text-indigo-400" />
              Mon Profil
            </h1>
          </div>
        </div>
      </div>

      <main className="max-w-3xl mx-auto px-4 pt-6 space-y-6">
        {/* ========== HERO : Avatar + Nom + Stats ========== */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-br from-indigo-500/10 via-purple-500/10 to-cyan-500/10 border border-indigo-500/30 rounded-3xl p-8 text-center"
        >
          <motion.div
            animate={{ y: [0, -10, 0], rotate: [0, 3, -3, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            className="inline-flex items-center justify-center w-32 h-32 rounded-[2rem] bg-slate-900/60 border-2 border-cyan-500/40 shadow-2xl shadow-cyan-500/20 mb-4"
          >
            <span className="text-7xl emoji">{avatar}</span>
          </motion.div>

          <h2 className="text-3xl font-extrabold text-white mb-1">{name || 'Explorateur'}</h2>
          <p className="text-slate-400 text-sm mb-4">{progress.email}</p>

          <div className="flex items-center justify-center gap-3 flex-wrap">
            <StatBadge icon={<Star size={16} />} label="Niveau" value={progress.level} color="amber" />
            <StatBadge icon={<Gem size={16} />} label="Points" value={progress.points} color="cyan" />
            <StatBadge icon={<Award size={16} />} label="Étoiles" value={progress.stars} color="indigo" />
          </div>
        </motion.div>

        {/* ========== MODIFIER AVATAR ========== */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-slate-900/60 backdrop-blur border border-slate-800 rounded-2xl p-5"
        >
          <AvatarPicker selected={avatar} onSelect={setAvatar} />
        </motion.div>

        {/* ========== PRÉNOM ========== */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-slate-900/60 backdrop-blur border border-slate-800 rounded-2xl p-5"
        >
          <label className="flex items-center gap-2 text-sm font-bold text-slate-300 mb-3">
            <UserRound size={18} className="text-indigo-400" />
            Mon prénom
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            maxLength={100}
            placeholder="Ex : Léa"
            className="w-full px-4 py-3 rounded-xl bg-slate-800 border border-slate-700 text-white placeholder-slate-500 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/30 outline-none transition-all input-glow"
          />
        </motion.div>

        {/* ========== ÂGE ========== */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-slate-900/60 backdrop-blur border border-slate-800 rounded-2xl p-5"
        >
          <label className="flex items-center gap-2 text-sm font-bold text-slate-300 mb-3">
            <Cake size={18} className="text-pink-400" />
            Mon âge :{' '}
            <motion.span
              key={age}
              initial={{ scale: 1.3, color: '#06b6d4' }}
              animate={{ scale: 1, color: '#22d3ee' }}
              className="inline-block font-bold"
            >
              {age} ans
            </motion.span>
          </label>
          <input
            type="range"
            min={6}
            max={10}
            value={age}
            onChange={(e) => setAge(Number(e.target.value))}
            className="w-full accent-cyan-500 cursor-pointer"
          />
          <div className="flex justify-between text-xs text-slate-500 mt-1">
            <span>6 ans</span>
            <span>10 ans</span>
          </div>
        </motion.div>

        {/* ========== EMAIL (lecture seule) ========== */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-slate-900/40 backdrop-blur border border-slate-800 rounded-2xl p-5"
        >
          <label className="flex items-center gap-2 text-sm font-bold text-slate-300 mb-3">
            <Mail size={18} className="text-cyan-400" />
            Email
          </label>
          <input
            type="email"
            value={progress.email ?? ''}
            disabled
            className="w-full px-4 py-3 rounded-xl bg-slate-800/50 border border-slate-700 text-slate-500 cursor-not-allowed"
          />
          <p className="text-xs text-slate-500 mt-2">
            L'email est lié au compte parent et ne peut pas être modifié ici.
          </p>
        </motion.div>

        {/* ========== MESSAGES ========== */}
        <AnimatePresence>
          {error && (
            <motion.div
              initial={{ opacity: 0, x: 0 }}
              animate={{ opacity: 1, x: [0, -10, 10, -10, 10, 0] }}
              exit={{ opacity: 0 }}
              className="bg-red-500/10 border border-red-500/30 text-red-400 text-sm rounded-xl px-4 py-3"
            >
              ⚠️ {error}
            </motion.div>
          )}

          {success && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-green-500/10 border border-green-500/30 text-green-400 text-sm rounded-xl px-4 py-3 flex items-center gap-2"
            >
              <Check size={16} /> Profil mis à jour avec succès !
            </motion.div>
          )}
        </AnimatePresence>

        {/* ========== BOUTON SAUVEGARDER ========== */}
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          whileHover={{ scale: hasChanges && !saving ? 1.02 : 1 }}
          whileTap={{ scale: hasChanges && !saving ? 0.98 : 1 }}
          onClick={handleSave}
          disabled={!hasChanges || saving}
          className={`w-full py-4 rounded-xl font-bold text-lg shadow-lg transition-all flex items-center justify-center gap-2 ${
            hasChanges && !saving
              ? 'bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-500 text-white shadow-indigo-500/40 hover:shadow-indigo-500/60 cursor-pointer'
              : 'bg-slate-800 text-slate-500 cursor-not-allowed'
          }`}
        >
          {saving ? (
            <>
              <Loader2 size={20} className="animate-spin" />
              Enregistrement...
            </>
          ) : (
            <>
              <Save size={20} />
              {hasChanges ? 'Enregistrer les modifications' : 'Aucune modification'}
            </>
          )}
        </motion.button>
      </main>
    </div>
  );
}

// ==================================================
// Petit badge de stat
// ==================================================
function StatBadge({
  icon,
  label,
  value,
  color,
}: {
  icon: React.ReactNode;
  label: string;
  value: number;
  color: 'amber' | 'cyan' | 'indigo';
}) {
  const colors = {
    amber: 'text-amber-400 bg-amber-500/10 border-amber-500/30',
    cyan: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/30',
    indigo: 'text-indigo-400 bg-indigo-500/10 border-indigo-500/30',
  };

  return (
    <div className={`flex items-center gap-2 px-4 py-2 rounded-xl border ${colors[color]}`}>
      <span className="emoji">{icon}</span>
      <div className="text-left">
        <p className="text-[10px] text-slate-400 uppercase tracking-wider leading-none">{label}</p>
        <p className={`text-sm font-bold ${colors[color].split(' ')[0]}`}>{value}</p>
      </div>
    </div>
  );
}