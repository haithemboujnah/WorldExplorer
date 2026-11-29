import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  Globe2,
  Loader2,
  MapPin,
  Users,
  Ruler,
  Coins,
  Languages,
  Utensils,
  Sparkles,
  Trees,
  Landmark,
  PartyPopper,
  BookOpen,
  Compass,
} from 'lucide-react';
import { countryService } from '../services/countryService';
import type { CountryDetail } from '../types/country';
import { getContinentColor } from '../utils/continentColors';
import CountryFlag from '../components/country/CountryFlag';

const RARITY_STYLES = {
  Common: { border: 'border-slate-600', bg: 'bg-slate-800', label: 'Commun', color: 'text-slate-400' },
  Rare: { border: 'border-cyan-500', bg: 'bg-cyan-500/10', label: 'Rare', color: 'text-cyan-400' },
  Epic: { border: 'border-purple-500', bg: 'bg-purple-500/10', label: 'Épique', color: 'text-purple-400' },
  Legendary: { border: 'border-amber-500', bg: 'bg-amber-500/10', label: 'Légendaire', color: 'text-amber-400' },
};

// Formate les grands nombres (ex: 67_400_000 → "67,4 M")
function formatNumber(n?: number): string {
  if (!n) return '—';
  if (n >= 1_000_000_000) return `${(n / 1_000_000_000).toFixed(1)} Md`;
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)} M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(0)} k`;
  return n.toString();
}

function formatArea(km2?: number): string {
  if (!km2) return '—';
  return `${km2.toLocaleString('fr-FR')} km²`;
}

export default function CountryDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [country, setCountry] = useState<CountryDetail | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    countryService
      .getDetail(Number(id))
      .then(setCountry)
      .catch(() => setCountry(null))
      .finally(() => setLoading(false));
  }, [id]);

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

  if (!country) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center text-white">
        <div className="text-center">
          <Globe2 size={48} className="text-slate-600 mx-auto mb-4" />
          <p className="text-xl font-bold mb-4">Pays introuvable</p>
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

  const colors = getContinentColor(country.continentName);

  return (
    <div className="min-h-screen bg-slate-950 pb-12">
      {/* Header sticky */}
      <div className="sticky top-0 z-40 backdrop-blur-xl bg-slate-950/80 border-b border-slate-800">
        <div className="max-w-4xl mx-auto px-4 py-3 flex items-center gap-3">
          <button
            onClick={() => navigate('/dashboard')}
            className="w-10 h-10 rounded-xl bg-slate-800 hover:bg-slate-700 flex items-center justify-center text-slate-300 transition-all"
          >
            <ArrowLeft size={20} />
          </button>
          <div className="flex-1">
            <p className="text-xs text-slate-400">Découverte</p>
            <h1 className="text-lg font-bold text-white">{country.name}</h1>
          </div>
        </div>
      </div>

      <main className="max-w-4xl mx-auto px-4 pt-6 space-y-6">
        {/* ========== HERO avec vrai drapeau ========== */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative rounded-3xl overflow-hidden p-8 text-center border border-slate-800"
          style={{
            background: `linear-gradient(135deg, ${colors.base}30, transparent 70%)`,
          }}
        >
          {/* Drapeau en image */}
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: 'spring', bounce: 0.5 }}
            className="inline-block mb-4"
          >
            <CountryFlag
              flagImageUrl={country.flagImageUrl}
              flagEmoji={country.flagUrl}
              countryName={country.name}
              size="xl"
              className="shadow-2xl"
            />
          </motion.div>

          <h2 className="text-3xl font-extrabold text-white mb-2">{country.name}</h2>

          <div className="flex flex-wrap items-center justify-center gap-3 text-sm">
            {country.capital && (
              <span className="flex items-center gap-1 text-slate-300">
                <Landmark size={14} /> {country.capital}
              </span>
            )}
            <span className="flex items-center gap-1 font-semibold" style={{ color: colors.base }}>
              <Globe2 size={14} /> {country.continentName}
            </span>
            {country.localization && (
              <span className="flex items-center gap-1 text-slate-400 text-xs">
                <MapPin size={12} /> {country.localization}
              </span>
            )}
          </div>

          {country.isOrigin && (
            <div className="mt-3 inline-flex items-center gap-1 px-3 py-1 rounded-full bg-amber-500/20 border border-amber-500/40 text-amber-300 text-xs font-bold">
              ⭐ Ton pays d'origine
            </div>
          )}
        </motion.div>

        {/* ========== INFOS CLÉS ========== */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-2 sm:grid-cols-3 gap-2"
        >
          {country.area != null && (
            <InfoCard icon={<Ruler size={16} />} label="Superficie" value={formatArea(country.area)} color="indigo" />
          )}
          {country.population != null && (
            <InfoCard icon={<Users size={16} />} label="Population" value={formatNumber(country.population)} color="cyan" />
          )}
          {country.language && (
            <InfoCard icon={<Languages size={16} />} label="Langue" value={country.language} color="purple" />
          )}
          {country.currency && (
            <InfoCard icon={<Coins size={16} />} label="Monnaie" value={country.currency} color="amber" />
          )}
          {country.capital && (
            <InfoCard icon={<Landmark size={16} />} label="Capitale" value={country.capital} color="emerald" />
          )}
          <InfoCard icon={<Globe2 size={16} />} label="Continent" value={country.continentName} color="pink" />
        </motion.div>

        {/* ========== DESCRIPTION ========== */}
        {country.description && (
          <Section
            title="À propos"
            icon={<BookOpen size={16} color="cyan"/>}
            delay={0.2}
          >
            <p className="text-sm text-slate-300 leading-relaxed">
              {country.description}
            </p>
          </Section>
        )}

        {/* ========== CULTURE ========== */}
        {country.culture && (
          <Section title="Traditions & Culture" icon={<PartyPopper size={16} color="cyan" />} delay={0.25}>
            <p className="text-sm text-slate-300 leading-relaxed">{country.culture}</p>
          </Section>
        )}

        {/* ========== GASTRONOMIE ========== */}
        {country.gastronomy && (
          <Section title="Gastronomie" icon={<Utensils size={16} color="cyan"/>} delay={0.3}>
            <p className="text-sm text-slate-300 leading-relaxed">{country.gastronomy}</p>
          </Section>
        )}

        {/* ========== FAUNE & FLORE ========== */}
        {country.faunaFlora && (
          <Section title="Animaux & Nature" icon={<Trees size={16} color="cyan"/>} delay={0.35}>
            <p className="text-sm text-slate-300 leading-relaxed">{country.faunaFlora}</p>
          </Section>
        )}

        {/* ========== MONUMENTS ========== */}
        {country.collectibles.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <h3 className="text-sm uppercase tracking-wider text-slate-400 font-bold mb-3 flex items-center gap-2">
              <Landmark size={16} className="text-amber-400" />
              Monuments & merveilles
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {country.collectibles.map((item, i) => {
                const style = RARITY_STYLES[item.rarity] ?? RARITY_STYLES.Common;
                return (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.45 + i * 0.08, type: 'spring' }}
                    whileHover={{ scale: 1.05, y: -4 }}
                    className={`relative p-4 rounded-2xl border-2 ${style.border} ${style.bg} cursor-pointer`}
                  >
                    <div className={`text-[9px] font-bold uppercase tracking-wider ${style.color} mb-2`}>
                      {style.label}
                    </div>
                    <div className="text-5xl text-center mb-2 emoji">{item.emoji}</div>
                    <p className="text-sm font-bold text-white text-center">{item.name}</p>
                    {item.description && (
                      <p className="text-[10px] text-slate-400 text-center mt-1 leading-tight">
                        {item.description}
                      </p>
                    )}
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        )}

        {/* ========== LE SAVAIS-TU ? ========== */}
        {country.funFacts && country.funFacts.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-gradient-to-br from-amber-500/10 via-orange-500/10 to-pink-500/10 border border-amber-500/30 rounded-2xl p-5"
          >
            <h3 className="text-sm uppercase tracking-wider text-amber-300 font-bold mb-3 flex items-center gap-2">
              <Sparkles size={16} />
              Le savais-tu ?
            </h3>
            <ul className="space-y-2">
              {country.funFacts.map((fact, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.55 + i * 0.1 }}
                  className="flex items-start gap-2 text-sm text-slate-300"
                >
                  <span className="text-amber-400 text-lg leading-none">💡</span>
                  <span className="leading-relaxed">{fact}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}

        {/* ========== VOISINS ========== */}
        {country.neighbors.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <h3 className="text-sm uppercase tracking-wider text-slate-400 font-bold mb-3 flex items-center gap-2">
              <Compass size={16} className="text-cyan-400" />
              Pays voisins
            </h3>
            <div className="flex flex-wrap gap-2">
              {country.neighbors.map((n) => (
                <motion.button
                  key={n.id}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => navigate(`/country/${n.id}`)}
                  className={`flex items-center gap-2 px-3 py-2 rounded-xl border transition-all ${
                    n.isUnlocked
                      ? 'bg-slate-800 border-cyan-500/40 hover:border-cyan-400'
                      : 'bg-slate-800/40 border-slate-700 opacity-60'
                  }`}
                >
                  <span className="text-xl emoji">{n.flagUrl}</span>
                  <span className="text-xs font-semibold text-white">{n.name}</span>
                  {!n.isUnlocked && <span className="text-xs">🔒</span>}
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </main>
    </div>
  );
}

// ==================================================
// COMPOSANTS INTERNES
// ==================================================
function InfoCard({
  icon,
  label,
  value,
  color,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  color: 'indigo' | 'cyan' | 'purple' | 'amber' | 'emerald' | 'pink';
}) {
  const colors = {
    indigo: 'text-indigo-400 bg-indigo-500/10 border-indigo-500/20',
    cyan: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/20',
    purple: 'text-purple-400 bg-purple-500/10 border-purple-500/20',
    amber: 'text-amber-400 bg-amber-500/10 border-amber-500/20',
    emerald: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
    pink: 'text-pink-400 bg-pink-500/10 border-pink-500/20',
  };

  return (
    <div className={`flex items-center gap-2 px-3 py-2.5 rounded-xl border ${colors[color]}`}>
      <span className={colors[color].split(' ')[0]}>{icon}</span>
      <div className="min-w-0">
        <p className="text-[9px] text-slate-400 uppercase tracking-wide">{label}</p>
        <p className={`text-sm font-bold truncate ${colors[color].split(' ')[0]}`}>{value}</p>
      </div>
    </div>
  );
}

function Section({
  title,
  icon,
  children,
  delay = 0,
}: {
  title: string;
  icon?: React.ReactNode;
  children: React.ReactNode;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      className="bg-slate-900/60 backdrop-blur border border-slate-800 rounded-2xl p-5"
    >
      <p className="text-xs uppercase tracking-wider text-slate-400 font-bold mb-2 flex items-center gap-2">
        {icon}
        {title}
      </p>
      {children}
    </motion.div>
  );
}