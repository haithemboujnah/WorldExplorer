import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import AuthLayout from '../components/auth/AuthLayout';
import PasswordInput from '../components/auth/PasswordInput';
import AvatarPicker from '../components/auth/AvatarPicker';
import CountryPicker from '../components/auth/CountryPicker';
import { authService } from '../services/authService';
import { useAuth } from '../context/AuthContext';

const stepVariants = {
  enter: (dir: number) => ({ x: dir > 0 ? 60 : -60, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (dir: number) => ({ x: dir > 0 ? -60 : 60, opacity: 0 }),
};

export default function Signup() {
  const [step, setStep] = useState(1);
  const [dir, setDir] = useState(1);
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    age: 8,
    avatarUrl: '🦁',
    originCountryCode: 'FRA',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { login } = useAuth();

  const goTo = (newStep: number) => {
    setDir(newStep > step ? 1 : -1);
    setStep(newStep);
  };

  const next = () => {
    if (step === 1 && (!form.name || !form.email || form.password.length < 6)) {
      setError('Remplis tous les champs (mot de passe ≥ 6 caractères).');
      return;
    }
    setError('');
    goTo(Math.min(step + 1, 3));
  };

  const prev = () => {
    setError('');
    goTo(Math.max(step - 1, 1));
  };

  const handleSubmit = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await authService.signup(form);
      login(data);

      // 🎊 Grosse célébration !
      confetti({
        particleCount: 150,
        spread: 100,
        origin: { y: 0.5 },
        colors: ['#4F46E5', '#06B6D4', '#F59E0B', '#EC4899', '#10B981'],
      });
      setTimeout(() => {
        confetti({ particleCount: 80, angle: 60, spread: 60, origin: { x: 0 } });
        confetti({ particleCount: 80, angle: 120, spread: 60, origin: { x: 1 } });
      }, 300);

      setTimeout(() => navigate('/map'), 1200);
    } catch (err: any) {
      setError(err.response?.data?.message || "Erreur lors de l'inscription.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      title="Rejoins l'aventure !"
      subtitle="Crée ton compte explorateur"
      emoji="🧭"
    >
      {/* Barre de progression animée */}
      <div className="w-full flex justify-center mb-6">
        <div className="flex items-center w-fit">
            {[1, 2, 3].map((n) => (
            <div key={n} className="flex items-center">
                <motion.div
                animate={{
                    scale: step === n ? 1.1 : 1,
                    backgroundColor: step >= n ? 'rgb(99 102 241)' : 'rgb(30 41 59)',
                }}
                className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm shadow-lg relative"
                >
                {step > n ? (
                    <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }}>✓</motion.span>
                ) : n}
                </motion.div>

                {n < 3 && (
                <div className="w-16 h-1 mx-2 rounded bg-slate-800 overflow-hidden">
                    <motion.div
                    initial={false}
                    animate={{ width: step > n ? '100%' : '0%' }}
                    transition={{ duration: 0.4 }}
                    className="h-full bg-gradient-to-r from-indigo-500 to-cyan-500"
                    />
                </div>
                )}
            </div>
            ))}
        </div>
      </div>

      {/* Contenu animé */}
      <div className="relative overflow-hidden min-h-[280px]">
        <AnimatePresence mode="wait" custom={dir}>
          <motion.div
            key={step}
            custom={dir}
            variants={stepVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.3, ease: 'easeInOut' }}
          >
            {step === 1 && (
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">😀 Ton prénom</label>
                  <input
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Ex : Léa"
                    required
                    className="w-full px-4 py-3 rounded-xl bg-slate-800/60 border border-slate-700 text-white placeholder-slate-500 outline-none input-glow"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">📧 Email (parent)</label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="parent@email.com"
                    required
                    className="w-full px-4 py-3 rounded-xl bg-slate-800/60 border border-slate-700 text-white placeholder-slate-500 outline-none input-glow"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">🔒 Mot de passe</label>
                  <PasswordInput
                    value={form.password}
                    onChange={(v) => setForm({ ...form, password: v })}
                    placeholder="Min. 6 caractères"
                    showStrength
                  />
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-6">
                <AvatarPicker
                  selected={form.avatarUrl}
                  onSelect={(a) => setForm({ ...form, avatarUrl: a })}
                />
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    🎂 Ton âge :{' '}
                    <motion.span
                      key={form.age}
                      initial={{ scale: 1.3, color: '#06b6d4' }}
                      animate={{ scale: 1, color: '#22d3ee' }}
                      className="font-bold inline-block"
                    >
                      {form.age} ans
                    </motion.span>
                  </label>
                  <input
                    type="range"
                    min={6}
                    max={10}
                    value={form.age}
                    onChange={(e) => setForm({ ...form, age: Number(e.target.value) })}
                    className="w-full accent-cyan-500 cursor-pointer"
                  />
                  <div className="flex justify-between text-xs text-slate-500 mt-1">
                    <span>6 ans</span>
                    <span>10 ans</span>
                  </div>
                </div>
              </div>
            )}

            {step === 3 && (
              <div>
                <CountryPicker
                  selected={form.originCountryCode}
                  onSelect={(code) => setForm({ ...form, originCountryCode: code })}
                />
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="mt-4 bg-indigo-500/10 border border-indigo-500/30 rounded-xl p-3"
                >
                  <p className="text-xs text-indigo-300 text-center">
                    🗺️ Ton aventure commencera depuis ce pays et s'étendra aux pays voisins.
                  </p>
                </motion.div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {error && (
        <motion.div
          initial={{ opacity: 0, x: 0 }}
          animate={{ opacity: 1, x: [0, -10, 10, -10, 10, 0] }}
          className="mt-4 bg-red-500/10 border border-red-500/30 text-red-400 text-sm rounded-xl px-4 py-3"
        >
          ⚠️ {error}
        </motion.div>
      )}

      {/* Navigation */}
      <div className="flex gap-3 mt-6">
        {step > 1 && (
          <motion.button
            type="button"
            onClick={prev}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="flex-1 py-3 rounded-xl bg-slate-800 text-slate-300 font-semibold hover:bg-slate-700 transition-all"
          >
            ← Retour
          </motion.button>
        )}
        {step < 3 ? (
          <motion.button
            type="button"
            onClick={next}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="flex-1 py-3 rounded-xl bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-500 text-white font-bold shadow-lg shadow-indigo-500/40 btn-gradient"
          >
            Suivant →
          </motion.button>
        ) : (
          <motion.button
            type="button"
            onClick={handleSubmit}
            disabled={loading}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="flex-1 py-3 rounded-xl bg-gradient-to-r from-amber-400 via-orange-500 to-pink-500 text-white font-bold shadow-lg shadow-amber-500/40 btn-gradient disabled:opacity-70 flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                Création...
              </>
            ) : (
              <>🚀 C'est parti !</>
            )}
          </motion.button>
        )}
      </div>

      <p className="text-center text-slate-400 text-sm mt-4">
        Déjà un compte ?{' '}
        <Link to="/login" className="text-cyan-400 font-semibold hover:text-cyan-300">
          Se connecter
        </Link>
      </p>
    </AuthLayout>
  );
}