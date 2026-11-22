export const RARITY_STYLES = {
  Common: {
    border: 'border-slate-600',
    bg: 'bg-slate-800/60',
    glow: '',
    label: 'Commun',
    color: 'text-slate-400',
    gradient: 'from-slate-600 to-slate-700',
  },
  Rare: {
    border: 'border-cyan-500',
    bg: 'bg-cyan-500/10',
    glow: 'shadow-lg shadow-cyan-500/30',
    label: 'Rare',
    color: 'text-cyan-400',
    gradient: 'from-cyan-500 to-blue-500',
  },
  Epic: {
    border: 'border-purple-500',
    bg: 'bg-purple-500/10',
    glow: 'shadow-lg shadow-purple-500/40',
    label: 'Épique',
    color: 'text-purple-400',
    gradient: 'from-purple-500 to-pink-500',
  },
  Legendary: {
    border: 'border-amber-500',
    bg: 'bg-amber-500/10',
    glow: 'shadow-lg shadow-amber-500/50',
    label: 'Légendaire',
    color: 'text-amber-400',
    gradient: 'from-amber-400 to-orange-500',
  },
} as const;

export const CATEGORY_INFO = {
  Monument: { icon: '🏛️', label: 'Monuments', color: 'indigo' },
  CulturalObject: { icon: '🎭', label: 'Culture', color: 'pink' },
  NaturalWonder: { icon: '🏔️', label: 'Nature', color: 'emerald' },
} as const;