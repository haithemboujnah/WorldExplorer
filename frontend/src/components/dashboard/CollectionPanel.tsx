import { motion } from 'framer-motion';
import {
  Package,
  Plus,
  ArrowRight,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface Props {
  itemsCollected: number;
  totalItems: number;
}

const DEMO_ITEMS = [
  { emoji: '🗼', name: 'Tour Eiffel', rarity: 'rare' },
  { emoji: '🏛️', name: 'Colisée', rarity: 'epic' },
  { emoji: '🗿', name: 'Moai', rarity: 'legendary' },
  { emoji: '🏰', name: 'Château', rarity: 'common' },
  { emoji: '🕌', name: 'Mosquée', rarity: 'rare' },
];

export default function CollectionPanel({ itemsCollected, totalItems }: Props) {
  const navigate = useNavigate();
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-bold text-slate-300 uppercase tracking-wider flex items-center gap-2">
          <Package size={17} className="text-cyan-400" />
          Ma collection
        </h3>

        <span className="text-xs text-cyan-400 font-bold">
          {itemsCollected} / {totalItems || '∞'}
        </span>
      </div>

      <div className="bg-slate-900/60 backdrop-blur border border-slate-800 rounded-2xl p-3">
        <div className="grid grid-cols-5 gap-2">
          {DEMO_ITEMS.map((item, i) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ scale: 1.15, y: -3 }}
              className={`aspect-square rounded-xl flex items-center justify-center text-2xl cursor-pointer relative bg-slate-800 border ${
                item.rarity === 'legendary'
                  ? 'border-amber-400 shadow-lg shadow-amber-500/30'
                  : item.rarity === 'epic'
                  ? 'border-purple-400 shadow-lg shadow-purple-500/20'
                  : item.rarity === 'rare'
                  ? 'border-cyan-400 shadow-lg shadow-cyan-500/20'
                  : 'border-slate-700'
              }`}
              title={item.name}
            >
              {item.emoji}
            </motion.div>
          ))}

          {/* Empty slot */}
          <div className="aspect-square rounded-xl flex items-center justify-center text-slate-600 bg-slate-800/40 border border-dashed border-slate-700">
            <Plus size={22} />
          </div>
        </div>

        <button
          onClick={() => navigate('/collection')}
          className="w-full mt-3 py-2 rounded-xl bg-slate-800 text-slate-300 text-xs font-semibold hover:bg-slate-700 transition-colors"
        >
          Voir toute ma collection →
        </button>
      </div>
    </div>
  );
}
