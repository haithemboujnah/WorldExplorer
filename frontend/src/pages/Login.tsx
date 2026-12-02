import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import AuthLayout from '../components/auth/AuthLayout';
import PasswordInput from '../components/auth/PasswordInput';
import { authService } from '../services/authService';
import { useAuth } from '../context/AuthContext';
import {
  Mail,
  Lock,
  Rocket,
  AlertTriangle,
  Loader2,
  CheckCircle,
  UserPlus,
} from 'lucide-react';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const data = await authService.login({ email, password });
      login(data);
      setSuccess(true);

      // 🎉 Confetti
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#4F46E5', '#06B6D4', '#F59E0B', '#EC4899'],
      });

        // ✅ Admin → espace admin, enfant → tableau de bord
        setTimeout(() => navigate(data.user.role === 'Administrateur' ? '/admin' : '/dashboard'), 800);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Identifiants incorrects.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      title="Bon retour !"
      subtitle="Connecte-toi pour continuer l'aventure"
      emoji="🚀"
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
        >
          <label className="flex items-center gap-2 text-sm font-medium text-slate-300 mb-2">
            <Mail size={16} className="text-cyan-400" />
            Email
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            placeholder="explorateur@monde.com"
            className="w-full px-4 py-3 rounded-xl bg-slate-800/60 border border-slate-700 text-white placeholder-slate-500 outline-none transition-all input-glow"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.15 }}
        >
          <label className="flex items-center gap-2 text-sm font-medium text-slate-300 mb-2">
            <Lock size={16} className="text-cyan-400" />
            Mot de passe
          </label>
          <PasswordInput value={password} onChange={setPassword} />
        </motion.div>

        {error && (
          <motion.div
            initial={{ opacity: 0, x: 0 }}
            animate={{ opacity: 1, x: [0, -10, 10, -10, 10, 0] }}
            transition={{ duration: 0.4 }}
            className="bg-red-500/10 border border-red-500/30 text-red-400 text-sm rounded-xl px-4 py-3"
          >
            <div className="flex items-center gap-2 bg-red-500/10 border border-red-500/30 text-red-400 text-sm rounded-xl px-4 py-3">
              <AlertTriangle size={18} />
              {error}
            </div>
          </motion.div>
        )}

        <motion.button
          type="submit"
          disabled={loading || success}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full py-3.5 rounded-xl bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-500 text-white font-bold text-lg shadow-lg shadow-indigo-500/40 hover:shadow-indigo-500/70 transition-all duration-300 btn-gradient disabled:opacity-70 relative overflow-hidden"
        >
          <span className="relative z-10 flex items-center justify-center gap-2">
            {loading ? (
              <>
                <Loader2 size={20} className="animate-spin" />
                Connexion...
              </>
            ) : success ? (
              <>
                <CheckCircle size={20} />
                Bienvenue !
              </>
            ) : (
              <>
                <Rocket size={20} />
                Décoller !
              </>
            )}
          </span>
        </motion.button>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-center text-slate-400 text-sm pt-2"
        >
          Pas encore d'aventure ?{' '}
          <Link
            to="/signup"
            className="inline-flex items-center gap-1 text-cyan-400 font-semibold hover:text-cyan-300 transition-colors underline-offset-4 hover:underline"
          >
            <UserPlus size={15} />
            Créer un compte
          </Link>
        </motion.p>
      </form>
    </AuthLayout>
  );
}