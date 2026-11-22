
import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  Loader2,
  Package,
  Backpack,
  Trophy,
} from 'lucide-react';

import CollectionCard from '../components/collection/CollectionCard';
import CollectionFilters, {
  type CategoryFilter,
  type RarityFilter,
} from '../components/collection/CollectionFilters';
import ProgressStats from '../components/collection/ProgressStats';
import ItemDetailModal from '../components/collection/ItemDetailModal';
import { collectionService } from '../services/collectionService';
import type { Collection, CollectionItem } from '../types/collection';

export default function CollectionPage() {
  const navigate = useNavigate();

  const [collection, setCollection] = useState<Collection | null>(null);
  const [loading, setLoading] = useState(true);

  // Filtres
  const [category, setCategory] = useState<CategoryFilter>('all');
  const [rarity, setRarity] = useState<RarityFilter>('all');
  const [showOnlyCollected, setShowOnlyCollected] = useState(false);

  // Modal détail
  const [selectedItem, setSelectedItem] = useState<CollectionItem | null>(null);

  useEffect(() => {
    collectionService
      .getCollection()
      .then(setCollection)
      .catch(() => setCollection(null))
      .finally(() => setLoading(false));
  }, []);

  // Filtrage
  const filteredItems = useMemo(() => {
    if (!collection) return [];

    return collection.items.filter((item) => {
      if (category !== 'all' && item.category !== category) return false;
      if (rarity !== 'all' && item.rarity !== rarity) return false;
      if (showOnlyCollected && !item.isCollected) return false;

      return true;
    });
  }, [collection, category, rarity, showOnlyCollected]);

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

  if (!collection) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center text-white">
        <div className="text-center">
          <Package size={48} className="text-slate-600 mx-auto mb-4" />

          <p className="text-xl font-bold mb-4">
            Impossible de charger la collection
          </p>

          <button
            type="button"
            onClick={() => navigate('/dashboard')}
            className="px-6 py-3 rounded-xl bg-indigo-500 font-bold hover:bg-indigo-600 transition-colors"
          >
            Retour au dashboard
          </button>
        </div>
      </div>
    );
  }

  const completionPct = Math.round(
    (collection.collectedItems / Math.max(collection.totalItems, 1)) * 100
  );

  return (
    <div className="min-h-screen bg-slate-950 pb-12">
      {/* Header sticky */}
      <div className="sticky top-0 z-40 backdrop-blur-xl bg-slate-950/80 border-b border-slate-800">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center gap-3">
          <button
            type="button"
            onClick={() => navigate('/dashboard')}
            aria-label="Retour au dashboard"
            className="w-10 h-10 rounded-xl bg-slate-800 hover:bg-slate-700 flex items-center justify-center text-slate-300 transition-all"
          >
            <ArrowLeft size={20} />
          </button>

          <div className="flex-1">
            <p className="text-xs text-slate-400">Mon aventure</p>
            <h1 className="text-lg font-bold text-white flex items-center gap-2">
              <Backpack size={20} className="text-cyan-400" />
              Ma Collection
            </h1>
          </div>

          <div className="text-right">
            <p className="text-xs text-slate-400">Progression</p>
            <p className="text-sm font-bold text-cyan-400">
              {collection.collectedItems} / {collection.totalItems}
            </p>
          </div>
        </div>
      </div>

      <main className="max-w-6xl mx-auto px-4 pt-6 space-y-6">
        {/* Barre de progression globale */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-indigo-500/10 via-purple-500/10 to-cyan-500/10 border border-indigo-500/30 rounded-2xl p-4"
        >
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm font-bold text-white flex items-center gap-2">
              <Trophy size={17} className="text-amber-400" />
              Complétion totale
            </p>

            <p className="text-sm font-bold text-cyan-400">
              {completionPct}%
            </p>
          </div>

          <div className="h-3 bg-slate-800 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${completionPct}%` }}
              transition={{ duration: 1, delay: 0.3 }}
              className="h-full bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-400"
            />
          </div>
        </motion.div>

        {/* Stats par catégorie */}
        <ProgressStats stats={collection.stats} />

        {/* Filtres */}
        <CollectionFilters
          category={category}
          rarity={rarity}
          onCategoryChange={setCategory}
          onRarityChange={setRarity}
          showOnlyCollected={showOnlyCollected}
          onToggleCollected={() =>
            setShowOnlyCollected((prev) => !prev)
          }
        />

        {/* Compteur résultats */}
        <div className="flex items-center justify-between">
          <p className="text-sm text-slate-400">
            {filteredItems.length} objet{filteredItems.length > 1 ? 's' : ''} affiché
            {filteredItems.length > 1 ? 's' : ''}
          </p>

          {(category !== 'all' ||
            rarity !== 'all' ||
            showOnlyCollected) && (
            <button
              type="button"
              onClick={() => {
                setCategory('all');
                setRarity('all');
                setShowOnlyCollected(false);
              }}
              className="text-xs text-cyan-400 font-semibold hover:underline"
            >
              Réinitialiser les filtres
            </button>
          )}
        </div>

        {/* Grille d'objets */}
        {filteredItems.length > 0 ? (
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-3">
            {filteredItems.map((item, i) => (
              <CollectionCard
                key={item.id}
                item={item}
                index={i}
                onClick={setSelectedItem}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <Package
              size={48}
              className="text-slate-700 mx-auto mb-3"
            />
            <p className="text-slate-400">
              Aucun objet ne correspond à ces filtres
            </p>
          </div>
        )}
      </main>

      {/* Modal détail */}
      <ItemDetailModal
        item={selectedItem}
        onClose={() => setSelectedItem(null)}
      />
    </div>
  );
}
