import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Loader2, BarChart3, ChartNoAxesCombined } from 'lucide-react';
import GlobalStatsCard from '../components/progress/GlobalStatsCard';
import ContinentsGrid from '../components/progress/ContinentsGrid';
import QuizHistoryList from '../components/progress/QuizHistoryList';
import RecentCountriesGrid from '../components/progress/RecentCountriesGrid';
import PointsChart from '../components/progress/PointsChart';
import { progressPageService } from '../services/progressPageService';
import type { ProgressPage as ProgressPageType } from '../types/progress';

export default function ProgressPage() {
  const navigate = useNavigate();
  const [data, setData] = useState<ProgressPageType | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    progressPageService
      .getProgressPage()
      .then(setData)
      .catch(() => setData(null))
      .finally(() => setLoading(false));
  }, []);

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

  if (!data) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center text-white">
        <div className="text-center">
          <BarChart3 size={48} className="text-slate-600 mx-auto mb-4" />
          <p className="text-xl font-bold mb-4">Impossible de charger la progression</p>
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

  return (
    <div className="min-h-screen bg-slate-950 pb-12">
      {/* Header sticky */}
      <div className="sticky top-0 z-40 backdrop-blur-xl bg-slate-950/80 border-b border-slate-800">
        <div className="max-w-5xl mx-auto px-4 py-3 flex items-center gap-3">
          <button
            onClick={() => navigate('/dashboard')}
            className="w-10 h-10 rounded-xl bg-slate-800 hover:bg-slate-700 flex items-center justify-center text-slate-300 transition-all"
          >
            <ArrowLeft size={20} />
          </button>
            <div>
            <p className="text-xs text-slate-400">Mon aventure</p>
            <h1 className="text-lg inline-flex items-center gap-2 font-bold text-white">
                <ChartNoAxesCombined size={20} className="text-cyan-400" />
                Ma Progression
            </h1>
            </div>
        </div>
      </div>

      <main className="max-w-5xl mx-auto px-4 pt-6 space-y-6">
        <GlobalStatsCard data={data} />
        <ContinentsGrid continents={data.continents} />
        <PointsChart history={data.pointsHistory} />
        <RecentCountriesGrid countries={data.recentCountries} />
        <QuizHistoryList quizzes={data.recentQuizzes} />
      </main>
    </div>
  );
}