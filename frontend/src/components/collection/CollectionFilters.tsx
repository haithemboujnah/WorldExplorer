import { motion } from 'framer-motion';
import {
  Globe,
  Landmark,
  Palette,
  Mountain,
  Sparkles,
  Circle,
  Gem,
  Crown,
  Target,
} from 'lucide-react';

import { CATEGORY_INFO } from '../../utils/rarityStyles';

export type CategoryFilter =
  | 'all'
  | 'Monument'
  | 'CulturalObject'
  | 'NaturalWonder';

export type RarityFilter =
  | 'all'
  | 'Common'
  | 'Rare'
  | 'Epic'
  | 'Legendary';

interface Props {
  category: CategoryFilter;
  rarity: RarityFilter;
  onCategoryChange: (c: CategoryFilter) => void;
  onRarityChange: (r: RarityFilter) => void;
  showOnlyCollected: boolean;
  onToggleCollected: () => void;
}

const RARITY_COLORS: Record<RarityFilter, string> = {
  all: 'bg-slate-700 text-white',
  Common: 'bg-slate-600 text-white',
  Rare: 'bg-cyan-500 text-white',
  Epic: 'bg-purple-500 text-white',
  Legendary: 'bg-amber-500 text-white',
};

const CATEGORY_ICONS = {
  Monument: Landmark,
  CulturalObject: Palette,
  NaturalWonder: Mountain,
};

const RARITY_ICONS = {
  all: Globe,
  Common: Circle,
  Rare: Gem,
  Epic: Sparkles,
  Legendary: Crown,
};

export default function CollectionFilters({
  category,
  rarity,
  onCategoryChange,
  onRarityChange,
  showOnlyCollected,
  onToggleCollected,
}: Props) {
  return (
    <div className="space-y-3">
      {/* Filtres catégorie */}
      <div>
        <p className="text-xs text-slate-400 uppercase tracking-wider font-bold mb-2">
          Catégorie
        </p>

        <div className="flex flex-wrap gap-2">
          <FilterBtn
            active={category === 'all'}
            onClick={() => onCategoryChange('all')}
            icon={Globe}
            label="Tous"
          />

          {(Object.keys(CATEGORY_INFO) as Array<
            keyof typeof CATEGORY_INFO
          >).map((key) => {
            const Icon = CATEGORY_ICONS[key];

            return (
              <FilterBtn
                key={key}
                active={category === key}
                onClick={() => onCategoryChange(key)}
                icon={Icon}
                label={CATEGORY_INFO[key].label}
              />
            );
          })}
        </div>
      </div>

      {/* Filtres rareté */}
      <div>
        <p className="text-xs text-slate-400 uppercase tracking-wider font-bold mb-2">
          Rareté
        </p>

        <div className="flex flex-wrap gap-2">
          {(
            ['all', 'Common', 'Rare', 'Epic', 'Legendary'] as RarityFilter[]
          ).map((r) => {
            const Icon = RARITY_ICONS[r];

            return (
              <motion.button
                key={r}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onRarityChange(r)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  rarity === r
                    ? `${RARITY_COLORS[r]} shadow-lg`
                    : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
                }`}
              >
                <Icon size={14} />
                {r === 'all' ? 'Toutes' : r}
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Toggle collectés */}
      <div className="flex items-center justify-between bg-slate-900/60 border border-slate-800 rounded-xl p-2">
        <span className="flex items-center gap-2 text-xs text-slate-300 font-semibold">
          <Target size={16} className="text-cyan-400" />
          Afficher uniquement mes objets collectés
        </span>

        <button
          type="button"
          role="switch"
          aria-checked={showOnlyCollected}
          aria-label="Afficher uniquement mes objets collectés"
          onClick={onToggleCollected}
          className={`relative w-11 h-6 rounded-full transition-colors ${
            showOnlyCollected ? 'bg-cyan-500' : 'bg-slate-700'
          }`}
        >
          <motion.div
            animate={{ x: showOnlyCollected ? 22 : 2 }}
            transition={{ type: 'spring', stiffness: 500, damping: 30 }}
            className="absolute top-0.5 left-0 w-5 h-5 bg-white rounded-full shadow-md"
          />
        </button>
      </div>
    </div>
  );
}

function FilterBtn({
  active,
  onClick,
  icon: Icon,
  label,
}: {
  active: boolean;
  onClick: () => void;
  icon: React.ElementType;
  label: string;
}) {
  return (
    <motion.button
      type="button"
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
        active
          ? 'bg-gradient-to-r from-indigo-500 to-cyan-500 text-white shadow-lg shadow-indigo-500/40'
          : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
      }`}
    >
      <Icon size={14} />
      {label}
    </motion.button>
  );
}