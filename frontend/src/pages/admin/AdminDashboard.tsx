import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Bar, BarChart, CartesianGrid, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis,
} from 'recharts';
import {
  Award, Globe2, HelpCircle, Landmark, LayoutDashboard, Star, Trophy, Unlock, Users, Zap,
} from 'lucide-react';
import { adminService, apiError } from '../../services/adminService';
import type { AdminDashboard as Dash } from '../../types/admin';
import {
  Card, EmptyState, Loading, PageHeader, StatCard,
} from '../../components/admin/AdminUI';

const tooltipStyle = {
  contentStyle: { background: '#0f172a', border: '1px solid #334155', borderRadius: 12, color: '#fff' },
  labelStyle: { color: '#94a3b8' },
};

export default function AdminDashboard() {
  const [data, setData] = useState<Dash | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    adminService.getDashboard().then(setData).catch((e) => setError(apiError(e)));
  }, []);

  if (error) return <Card className="text-rose-300">{error}</Card>;
  if (!data) return <Loading />;

  const signups = data.signupsLast14Days.map((d) => ({
    ...d,
    label: new Date(d.date).toLocaleDateString('fr-FR', { day: '2-digit', month: '2-digit' }),
  }));

  return (
    <div className="space-y-6">
      <PageHeader title="Tableau de bord" subtitle="Statistiques générales du jeu" icon={<LayoutDashboard />} />

      {/* ---- Cartes de stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard label="Enfants inscrits" value={data.totalChildren} icon={<Users />}
          hint={`${data.activeChildren} actifs · +${data.newChildrenLast7Days} cette semaine`} />
        <StatCard label="Pays" value={data.totalCountries} icon={<Globe2 />} color="cyan"
          hint={`${data.activeCountries} actifs · ${data.totalContinents} continents`} />
        <StatCard label="Questions" value={data.totalQuestions} icon={<HelpCircle />} color="violet" />
        <StatCard label="Monuments & objets" value={data.totalCollectibles} icon={<Landmark />} color="amber" />
        <StatCard label="Quiz joués" value={data.totalQuizAttempts} icon={<Zap />} color="pink" />
        <StatCard label="Pays débloqués" value={data.totalUnlocks} icon={<Unlock />} color="emerald"
          hint="toutes parties confondues" />
        <StatCard label="Badges gagnés" value={data.totalBadgesEarned} icon={<Award />} color="amber"
          hint={`${data.totalBadges} badges disponibles`} />
        <StatCard label="Niveau moyen" value={data.averageLevel} icon={<Star />} color="indigo" />
      </div>

      {/* ---- Graphiques */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        <Card>
          <h2 className="font-semibold mb-4">Inscriptions (14 derniers jours)</h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={signups}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="label" stroke="#64748b" fontSize={12} />
                <YAxis allowDecimals={false} stroke="#64748b" fontSize={12} />
                <Tooltip {...tooltipStyle} formatter={(v) => [v, 'Inscriptions']} />
                <Bar dataKey="count" fill="#6366f1" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card>
          <h2 className="font-semibold mb-4">Pays débloqués par continent</h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data.unlocksByContinent} layout="vertical" margin={{ left: 40 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis type="number" allowDecimals={false} stroke="#64748b" fontSize={12} />
                <YAxis type="category" dataKey="name" stroke="#64748b" fontSize={12} width={110} />
                <Tooltip {...tooltipStyle} formatter={(v) => [v, 'Déblocages']} />
                <Bar dataKey="count" radius={[0, 6, 6, 0]}>
                  {data.unlocksByContinent.map((c) => <Cell key={c.name} fill={c.colorHex} />)}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      {/* ---- Listes */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <Card>
          <h2 className="font-semibold mb-3 flex items-center gap-2"><Trophy size={18} className="text-amber-400" /> Meilleurs explorateurs</h2>
          {data.topChildren.length === 0 ? <EmptyState text="Aucun enfant inscrit." /> : (
            <ul className="space-y-2">
              {data.topChildren.map((c, i) => (
                <li key={c.id}>
                  <Link to={`/admin/progress/${c.id}`} className="flex items-center gap-3 p-2 rounded-xl hover:bg-slate-800/60">
                    <span className="w-5 text-slate-500 text-sm">{i + 1}</span>
                    <span className="text-xl emoji">{c.avatarUrl}</span>
                    <span className="flex-1 truncate">{c.name}</span>
                    <span className="text-xs text-slate-400">Niv. {c.level}</span>
                    <span className="text-sm font-semibold text-cyan-300">{c.points} XP</span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </Card>

        <Card>
          <h2 className="font-semibold mb-3">🌟 Pays les plus débloqués</h2>
          {data.mostUnlockedCountries.length === 0 ? <EmptyState text="Aucun pays débloqué pour l'instant." /> : (
            <ul className="space-y-2">
              {data.mostUnlockedCountries.map((c) => (
                <li key={c.id} className="flex items-center gap-3 p-2">
                  <span className="text-xl emoji">{c.flagUrl}</span>
                  <span className="flex-1">{c.name}</span>
                  <span className="text-sm text-emerald-300 font-semibold">{c.count}×</span>
                </li>
              ))}
            </ul>
          )}
        </Card>

        <Card>
          <h2 className="font-semibold mb-1">⚠️ Pays avec peu de questions</h2>
          <p className="text-xs text-slate-500 mb-3">Un quiz demande au moins 5 questions (10 au niveau 20+).</p>
          {data.countriesWithFewQuestions.length === 0 ? <EmptyState text="Tous les pays ont assez de questions 👍" /> : (
            <ul className="space-y-2">
              {data.countriesWithFewQuestions.map((c) => (
                <li key={c.id}>
                  <Link to={`/admin/questions?countryId=${c.id}`} className="flex items-center gap-3 p-2 rounded-xl hover:bg-slate-800/60">
                    <span className="text-xl emoji">{c.flagUrl}</span>
                    <span className="flex-1">{c.name}</span>
                    <span className="text-sm text-rose-300 font-semibold">{c.count} question{c.count > 1 ? 's' : ''}</span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>
    </div>
  );
}