import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  Loader2,
  Save,
  MapPin,
  Plane,
  UserRound,
  Palette,
  Shirt,
  Sparkles,
  Check,
  Globe,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import AvatarPreview from '../components/avatar/AvatarPreview';
import { avatarService } from '../services/avatarService';
import { progressService } from '../services/progressService';
import type { Avatar } from '../types/avatar';
import type { UserProgress } from '../types/dashboard';

const SKIN_COLORS = ['⚪', '🟡', '🟤', '⚫', '🟠', '🟢'];

const OUTFITS = [
  { id: 'explorer', name: 'Explorateur', emoji: '🧑‍🚀' },
  { id: 'adventurer', name: 'Aventurier', emoji: '🤠' },
  { id: 'scientist', name: 'Scientifique', emoji: '🧑‍🔬' },
  { id: 'king', name: 'Roi', emoji: '🤴' },
  { id: 'ninja', name: 'Ninja', emoji: '🥷' },
  { id: 'pirate', name: 'Pirate', emoji: '🏴‍☠️' },
];

const CLOTHES_COLORS = [
  '#4F46E5', '#06B6D4', '#F59E0B', '#EC4899', '#10B981',
  '#EF4444', '#8B5CF6', '#F97316', '#14B8A6', '#6366F1',
];

const ACCESSORIES = [
  { id: 'none', name: 'Aucun', emoji: '❌' },
  { id: 'hat', name: 'Chapeau', emoji: '🎩' },
  { id: 'glasses', name: 'Lunettes', emoji: '🕶️' },
  { id: 'backpack', name: 'Sac', emoji: '🎒' },
  { id: 'scarf', name: 'Écharpe', emoji: '🧣' },
  { id: 'crown', name: 'Couronne', emoji: '👑' },
];

export default function AvatarCustomize() {
  const navigate = useNavigate();
  const [avatar, setAvatar] = useState<Avatar | null>(null);
  const [progress, setProgress] = useState<UserProgress | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [traveling, setTraveling] = useState(false);
  const [showTravelModal, setShowTravelModal] = useState(false);
  const [success, setSuccess] = useState(false);

  // État formulaire
  const [skinColor, setSkinColor] = useState('🟡');
  const [clothesColor, setClothesColor] = useState('#4F46E5');
  const [outfitStyle, setOutfitStyle] = useState('explorer');
  const [accessory, setAccessory] = useState('none');

  useEffect(() => {
    Promise.all([avatarService.getAvatar(), progressService.getProgress()])
      .then(([av, prog]) => {
        setAvatar(av);
        setProgress(prog);
        setSkinColor(av.skinColor);
        setClothesColor(av.clothesColor);
        setOutfitStyle(av.outfitStyle);
        setAccessory(av.accessory);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const handleSave = async () => {
    setSaving(true);
    try {
      const updated = await avatarService.updateAvatar({
        skinColor,
        clothesColor,
        outfitStyle,
        accessory,
      });
      setAvatar(updated);
      localStorage.setItem('wx_avatar_updated', Date.now().toString());
      setSuccess(true);
      confetti({ particleCount: 60, spread: 60, origin: { y: 0.6 } });
      setTimeout(() => setSuccess(false), 3000);
    } catch (err) {
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  function Section({
    title,
    icon,
    children,
    }: {
    title: string;
    icon: React.ReactNode;
    children: React.ReactNode;
    }) {
    return (
        <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-slate-900/60 backdrop-blur border border-slate-800 rounded-2xl p-5"
        >
        <h3 className="text-sm font-bold text-slate-300 mb-3 flex items-center gap-2">
            <span className="text-cyan-400">{icon}</span>
            {title}
        </h3>
        {children}
        </motion.div>
    );
    }

  const handleTravel = async (countryId: number) => {
    setTraveling(true);
    try {
      const updated = await avatarService.travel({ destinationCountryId: countryId });
      setAvatar(updated);
      setShowTravelModal(false);
      confetti({
        particleCount: 100,
        spread: 80,
        origin: { y: 0.5 },
        colors: ['#4F46E5', '#06B6D4', '#F59E0B'],
      });
    } catch (err: any) {
      alert(err.response?.data?.message || 'Erreur de voyage');
    } finally {
      setTraveling(false);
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

  const unlockedCountries = progress?.unlockedCountries.filter((c) => c.isUnlocked) || [];

  return (
    <div className="min-h-screen bg-slate-950 pb-12">
      {/* Header */}
      <div className="sticky top-0 z-40 backdrop-blur-xl bg-slate-950/80 border-b border-slate-800">
        <div className="max-w-3xl mx-auto px-4 py-3 flex items-center gap-3">
          <button
            onClick={() => navigate('/dashboard')}
            className="w-10 h-10 rounded-xl bg-slate-800 hover:bg-slate-700 flex items-center justify-center text-slate-300"
          >
            <ArrowLeft size={20} />
          </button>
          <div>
            <p className="text-xs text-slate-400">Mon personnage</p>
            <h1 className="text-lg font-bold text-white flex items-center gap-2">
                <UserRound size={20} className="text-indigo-400" />
                Personnalisation
            </h1>
          </div>
        </div>
      </div>

      <main className="max-w-3xl mx-auto px-4 pt-6 space-y-6">
        {/* ========== APERÇU ========== */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-gradient-to-br from-indigo-500/15 via-purple-500/10 to-cyan-500/15 border border-indigo-500/30 rounded-3xl p-8 text-center"
        >
          <AvatarPreview
            skinColor={skinColor}
            clothesColor={clothesColor}
            outfitStyle={outfitStyle}
            accessory={accessory}
            size="lg"
          />

          <div className="mt-4">
            <p className="text-sm text-slate-400">Position actuelle</p>
            <p className="text-xl font-bold text-white">
              {avatar?.currentCountryFlag} {avatar?.currentCountryName ?? 'Inconnu'}
            </p>
          </div>

          <button
            onClick={() => setShowTravelModal(true)}
            className="mt-4 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-bold text-sm hover:scale-105 transition-all shadow-lg shadow-cyan-500/30"
          >
            <Plane size={16} />
            Voyager vers un autre pays
          </button>
        </motion.div>

        {/* ========== COULEUR DE PEAU ========== */}
        <Section title="Couleur de peau" icon={<Palette size={18} />}>
          <div className="flex flex-wrap gap-2">
            {SKIN_COLORS.map((s) => (
              <motion.button
                key={s}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSkinColor(s)}
                className={`w-14 h-14 rounded-2xl flex items-center justify-center text-2xl border-2 transition-all ${
                  skinColor === s
                    ? 'border-cyan-400 bg-cyan-500/20 shadow-lg shadow-cyan-500/40'
                    : 'border-slate-700 bg-slate-800 hover:border-slate-500'
                }`}
              >
                {s}
              </motion.button>
            ))}
          </div>
        </Section>

        {/* ========== STYLE VESTIMENTAIRE ========== */}
        <Section title="Style vestimentaire" icon={<Shirt size={18} />}>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {OUTFITS.map((o) => (
              <motion.button
                key={o.id}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => setOutfitStyle(o.id)}
                className={`flex flex-col items-center gap-1 p-3 rounded-xl border-2 transition-all ${
                  outfitStyle === o.id
                    ? 'border-cyan-400 bg-cyan-500/15 shadow-lg shadow-cyan-500/30'
                    : 'border-slate-700 bg-slate-800 hover:border-slate-500'
                }`}
              >
                <span className="text-3xl emoji">{o.emoji}</span>
                <span className="text-xs font-semibold text-white">{o.name}</span>
              </motion.button>
            ))}
          </div>
        </Section>

        {/* ========== COULEUR VÊTEMENTS ========== */}
        <Section title="Couleur des vêtements" icon={<Palette size={18} />}>
          <div className="flex flex-wrap gap-2">
            {CLOTHES_COLORS.map((c) => (
              <motion.button
                key={c}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setClothesColor(c)}
                className={`w-12 h-12 rounded-xl border-2 transition-all ${
                  clothesColor === c
                    ? 'border-white scale-110 shadow-lg'
                    : 'border-slate-700 hover:border-slate-500'
                }`}
                style={{ background: c }}
              />
            ))}
          </div>
        </Section>

        {/* ========== ACCESSOIRES ========== */}
        <Section title="Accessoires" icon={<Sparkles size={18} />}>
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
            {ACCESSORIES.map((a) => (
              <motion.button
                key={a.id}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setAccessory(a.id)}
                className={`flex flex-col items-center gap-1 p-2 rounded-xl border-2 transition-all ${
                  accessory === a.id
                    ? 'border-cyan-400 bg-cyan-500/15'
                    : 'border-slate-700 bg-slate-800'
                }`}
              >
                <span className="text-2xl emoji">{a.emoji}</span>
                <span className="text-[10px] font-semibold text-white">{a.name}</span>
              </motion.button>
            ))}
          </div>
        </Section>

        {/* ========== BOUTON SAUVEGARDER ========== */}
        <button
          onClick={handleSave}
          disabled={saving}
          className="w-full py-4 rounded-xl bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-500 text-white font-bold text-lg shadow-lg shadow-indigo-500/40 hover:scale-[1.02] disabled:opacity-50 transition-all flex items-center justify-center gap-2"
        >
          {saving ? (
            <>
              <Loader2 size={20} className="animate-spin" />
              Sauvegarde...
            </>
          ) : success ? (
            <>✅ Sauvegardé !</>
          ) : (
            <>
              <Save size={20} />
              Sauvegarder mon personnage
            </>
          )}
        </button>
      </main>

      {/* ========== MODAL VOYAGE ========== */}
      {showTravelModal && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 z-[1100] flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md"
          onClick={() => setShowTravelModal(false)}
        >
          <motion.div
            initial={{ scale: 0.9, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
              <Plane size={20} className="text-cyan-400" />
              Où veux-tu voyager ?
            </h2>
            <p className="text-xs text-slate-400 mb-4">
              Choisis un pays débloqué pour déplacer ton personnage.
            </p>

            <div className="grid grid-cols-2 gap-2 max-h-64 overflow-y-auto">
              {unlockedCountries.map((c) => {
                const isCurrent = avatar?.currentCountryId === c.id;
                return (
                  <button
                    key={c.id}
                    onClick={() => handleTravel(c.id)}
                    disabled={isCurrent || traveling}
                    className={`flex items-center gap-2 p-3 rounded-xl border transition-all ${
                      isCurrent
                        ? 'border-green-500 bg-green-500/10 cursor-not-allowed'
                        : 'border-slate-700 bg-slate-800 hover:border-cyan-500'
                    }`}
                  >
                    <span className="text-2xl emoji">{c.flagUrl}</span>
                    <div className="text-left flex-1">
                      <p className="text-sm font-bold text-white">{c.name}</p>
                      {isCurrent && (
                        <p className="text-[10px] text-green-400 flex items-center gap-1">
                          <MapPin size={10} /> Position actuelle
                        </p>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

            <button
              onClick={() => setShowTravelModal(false)}
              className="w-full mt-4 py-2.5 rounded-xl bg-slate-800 text-slate-300 font-bold hover:bg-slate-700"
            >
              Annuler
            </button>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-slate-900/60 backdrop-blur border border-slate-800 rounded-2xl p-5"
    >
      <h3 className="text-sm font-bold text-slate-300 mb-3">{title}</h3>
      {children}
    </motion.div>
  );
}