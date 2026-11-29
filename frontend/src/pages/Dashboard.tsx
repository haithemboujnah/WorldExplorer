import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowRight,
  Globe2,
  Star,
  Target,
  Backpack,
  ChartNoAxesCombined,
} from 'lucide-react';

import DashboardHeader from '../components/dashboard/DashboardHeader';
import WorldMap from '../components/dashboard/WorldMap';
import QuestPanel from '../components/dashboard/QuestPanel';
import CollectionPanel from '../components/dashboard/CollectionPanel';
import BadgesPanel from '../components/dashboard/BadgesPanel';
import CountriesBar from '../components/dashboard/CountriesBar';
import AmbientParticles from '../components/dashboard/AmbientParticles';
import CountryModal from '../components/dashboard/CountryModal';

import { progressService } from '../services/progressService';
import type { UserProgress, UnlockedCountry } from '../types/dashboard';
import type { CountryDetail } from '../types/country';
import QuizModal from '../components/dashboard/QuizModal';
import type { QuizResult } from '../types/quiz';
import NewBadgeToast from '../components/badges/NewBadgeToast';
import type { NewBadge } from '../types/badge';
import { questService } from '../services/questService';
import type { Quest } from '../types/quest';

const DEMO_QUESTS = [
  {
    id: 'q1',
    icon: Globe2,
    title: 'Débloque 2 pays',
    description: 'Réussis 2 quiz pour avancer',
    current: 1,
    target: 2,
    reward: '+50 pts',
  },
  {
    id: 'q2',
    icon: Target,
    title: 'Quiz parfait',
    description: '5/5 à un quiz',
    current: 0,
    target: 1,
    reward: '+1 étoile',
  },
  {
    id: 'q3',
    icon: Backpack,
    title: 'Collectionneur',
    description: 'Collecte 3 objets',
    current: 2,
    target: 3,
    reward: 'Badge',
  },
];

export default function Dashboard() {
  const [progress, setProgress] = useState<UserProgress | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedCountryId, setSelectedCountryId] = useState<number | null>(null);
  const [quizCountryId, setQuizCountryId] = useState<number | null>(null);
  const navigate = useNavigate();
  const [newBadges, setNewBadges] = useState<NewBadge[]>([]);
  const [quests, setQuests] = useState<Quest[]>([]);
  const [questStats, setQuestStats] = useState({ completed: 0, total: 0 });
  const [questsLoading, setQuestsLoading] = useState(true);

  useEffect(() => {
    progressService
      .getProgress()
      .then(setProgress)
      .catch(() => setProgress(null))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    questService
      .getQuests()
      .then((res) => {
        setQuests(res.quests);
        setQuestStats({ completed: res.completedCount, total: res.totalCount });
      })
      .catch(() => setQuests([]))
      .finally(() => setQuestsLoading(false));
  }, []);

  useEffect(() => {
    const onFocus = () => {
      const updated = localStorage.getItem('wx_avatar_updated');
      if (updated) {
        localStorage.removeItem('wx_avatar_updated');
        progressService.getProgress().then(setProgress);
      }
    };
    window.addEventListener('focus', onFocus);
    return () => window.removeEventListener('focus', onFocus);
  }, []);

  if (loading) return <LoadingScreen />;

  if (!progress) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center text-white">
        <div className="text-center">
          <AlertTriangle size={42} className="text-amber-400 mx-auto mb-4" />
          <p className="text-xl font-bold mb-4">
            Impossible de charger ton profil
          </p>
          <button
            type="button"
            onClick={() => navigate('/login')}
            className="px-6 py-3 rounded-xl bg-indigo-500 hover:bg-indigo-600 font-bold transition-colors inline-flex items-center gap-2"
          >
            Retour à la connexion
            <ArrowRight size={17} />
          </button>
        </div>
      </div>
    );
  }

  const handleCountryClick = (c: UnlockedCountry) => {
    setSelectedCountryId(c.id);
  };

  const handleStartQuiz = (countryId: number) => {
    setSelectedCountryId(null);   // ferme le modal pays
    setQuizCountryId(countryId);  // ouvre le quiz
  };

  const handleQuizSuccess = (result: QuizResult) => {
    progressService.getProgress().then(setProgress);
    // ← NOUVEAU : rafraîchir les quêtes
    questService.getQuests().then((res) => {
      setQuests(res.quests);
      setQuestStats({ completed: res.completedCount, total: res.totalCount });
    });
  };

  const handleQuizClose = () => {
    setQuizCountryId(null);
    // Recharge aussi au cas où (quiz réussi)
    progressService.getProgress().then(setProgress);
  };

  const handleExplore = (country: CountryDetail) => {
    setSelectedCountryId(null);       // ferme le modal
    navigate(`/country/${country.id}`);   // navigue vers la page détail
  };

  const handleNeighborClick = (id: number) => {
    setSelectedCountryId(null);
    navigate(`/country/${id}`);
  };
  
  const levelTarget = (progress.level + 1) * 100;
  const levelPercentage = Math.min((progress.points / levelTarget) * 100, 100);

  return (
    <div className="min-h-screen bg-slate-950 pb-8">
      <DashboardHeader
        level={progress.level}
        points={progress.points}
        stars={progress.stars}
        name={progress.name}
        avatar={progress.avatarUrl}
        levelTarget={levelTarget}
        levelPercentage={levelPercentage}
      />

      <AmbientParticles />

      <main className="relative max-w-7xl mx-auto px-4 sm:px-6 pt-6 z-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-6">
          {/* Map Section */}
          <div className="lg:col-span-2 space-y-4">
            <WorldMap
              countries={progress.unlockedCountries}
              onCountryClick={handleCountryClick}
              explorationEdges={progress.explorationEdges}
              avatarPosition={progress.avatarPosition}
            />
            <CountriesBar
              countries={progress.unlockedCountries}
              totalCountries={progress.totalCountries}
              onCountryClick={handleCountryClick}
            />
          </div>

          {/* Sidebar */}
          <div className="space-y-4">
            <QuestPanel
              quests={quests}
              completedCount={questStats.completed}
              totalCount={questStats.total}
              loading={questsLoading}
            />

            <CollectionPanel
              itemsCollected={progress.itemsCollected}
              totalItems={progress.totalItems || 30}
            />

            <BadgesPanel badges={progress.recentBadges} />

            <button
              type="button"
              onClick={() => navigate('/progress')}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl
                bg-slate-800 border border-slate-700 text-slate-300 font-semibold
                hover:bg-indigo-600 hover:text-white hover:border-indigo-500
                transition-all duration-300"
            >
              <ChartNoAxesCombined size={20} />
              Voir ma progression
              <ArrowRight size={16} className="ml-auto" />
            </button>
          </div>
        </div>

        {/* Level Progress */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-6 bg-gradient-to-r from-indigo-500/10 via-purple-500/10 to-cyan-500/10 border border-indigo-500/30 rounded-2xl p-4"
        >
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm font-bold text-white flex items-center gap-2">
              <Star size={17} className="text-amber-400" />
              Niveau {progress.level}
              <ArrowRight size={14} className="text-slate-400" />
              {progress.level + 1}
            </p>
            <p className="text-xs text-slate-400">
              {progress.points} / {levelTarget} pts
            </p>
          </div>
          <div className="h-3 bg-slate-800 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${levelPercentage}%` }}
              transition={{ duration: 1, delay: 0.7 }}
              className="h-full bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-400"
            />
          </div>
        </motion.div>
      </main>

      {/* ========== MODAL PAYS ========== */}
      <CountryModal
        countryId={selectedCountryId}
        onClose={() => setSelectedCountryId(null)}
        onExplore={handleExplore}
        onNeighborClick={handleNeighborClick}
        onStartQuiz={handleStartQuiz}
      />

      <QuizModal
        countryId={quizCountryId}
        onClose={handleQuizClose}
        onSuccess={handleQuizSuccess}
      />

      <NewBadgeToast badges={newBadges} onClose={() => setNewBadges([])} />
    </div>
  );
}

function LoadingScreen() {
  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center">
      <div className="text-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
          className="inline-block mb-4"
        >
          <Globe2 size={60} className="text-indigo-400" />
        </motion.div>
        <p className="text-slate-400 text-sm">
          Chargement de ton aventure...
        </p>
      </div>
    </div>
  );
}