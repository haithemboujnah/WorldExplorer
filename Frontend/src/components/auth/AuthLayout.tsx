import { motion } from 'framer-motion';
import type { ReactNode } from 'react';
import AnimatedBackground from './AnimatedBackground';

interface Props {
  children: ReactNode;
  title: string;
  subtitle?: string;
  emoji?: string;
}

export default function AuthLayout({
  children,
  title,
  subtitle = 'World Explorer',
  emoji = '🌍',
}: Props) {
  return (
    <div className="min-h-screen relative flex items-center justify-center p-4 py-8">
      <AnimatedBackground />

      <div className="relative w-full max-w-md">
        {/* Logo animé */}
        <motion.div
          initial={{ opacity: 0, y: -30, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.6, type: 'spring', bounce: 0.5 }}
          className="text-center mb-8"
        >
          <motion.div
            animate={{ y: [0, -8, 0], rotate: [0, 5, -5, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            className="inline-flex items-center justify-center w-24 h-24 rounded-[2rem] bg-gradient-to-br from-indigo-500 via-purple-500 to-cyan-400 shadow-2xl shadow-indigo-500/50 mb-5 relative"
          >
            <span className="text-5xl emoji">{emoji}</span>
            {/* Anneau lumineux */}
            <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-indigo-500 to-cyan-400 opacity-0 hover:opacity-100 blur-xl transition-opacity -z-10" />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-3xl sm:text-4xl font-extrabold tracking-tight"
          >
            <span className="text-gradient">{title}</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.35, duration: 0.6 }}
            className="text-slate-400 text-sm mt-2 font-medium"
          >
            {subtitle}
          </motion.p>
        </motion.div>

        {/* Carte glassmorphism */}
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="glass-card rounded-3xl p-6 sm:p-8 relative overflow-hidden"
        >
          {/* Ligne de lumière en haut */}
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-400/50 to-transparent" />
          {children}
        </motion.div>

        {/* Footer */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="text-center text-xs text-slate-500 mt-6"
        >
          🌟 World Explorer · Une aventure éducative 🌟
        </motion.p>
      </div>
    </div>
  );
}