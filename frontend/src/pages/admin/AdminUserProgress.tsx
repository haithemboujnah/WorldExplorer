import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Award, Globe2, Landmark, Star, Zap } from 'lucide-react';
import { adminService, apiError } from '../../services/adminService';
import type { AdminUserProgress as Progress } from '../../types/admin';
import {
    Card, EmptyState, Loading, PageHeader, Pill, StatCard, Table, Td,
} from '../../components/admin/AdminUI';
import { formatDate, rarityTone } from '../../components/admin/adminUtils';

function stars(n: number) {
    return n > 0 ? '⭐'.repeat(n) : '—';
}

export default function AdminUserProgress() {
    const { id } = useParams();
    const [data, setData] = useState<Progress | null>(null);
    const [error, setError] = useState('');

    useEffect(() => {
        adminService.getUserProgress(Number(id)).then(setData).catch((e) => setError(apiError(e)));
    }, [id]);

    if (error) return <Card className="text-rose-300">{error}</Card>;
    if (!data) return <Loading />;

    const s = data.summary;

    return (
        <div className="space-y-6">
            <Link to="/admin/progress" className="inline-flex items-center gap-1 text-sm text-slate-400 hover:text-white">
                <ArrowLeft size={16} /> Retour au suivi
            </Link>

            <PageHeader
                title={s.name}
                subtitle={`Niveau ${s.level} · ${s.points} XP · Dernière connexion : ${formatDate(s.lastLoginAt, true)}`}
                icon={<span className="text-2xl emoji">{s.avatarUrl}</span>}
            />

            <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
                <StatCard label="Pays débloqués" value={s.countriesUnlocked} icon={<Globe2 />} color="cyan" hint={`${s.continentsExplored} continent(s)`} />
                <StatCard label="Quiz joués" value={s.quizAttempts} icon={<Zap />} color="pink" hint={`${s.perfectQuizzes} parfait(s)`} />
                <StatCard label="Étoiles" value={s.stars} icon={<Star />} color="amber" />
                <StatCard label="Objets" value={s.itemsCollected} icon={<Landmark />} color="violet" />
                <StatCard label="Badges" value={s.badgesEarned} icon={<Award />} color="emerald" />
            </div>

            <div>
                <h2 className="font-semibold mb-3">Résultats aux quiz par pays</h2>
                {data.countries.length === 0 ? <Card><EmptyState text="Aucun quiz joué pour l'instant." /></Card> : (
                    <Table headers={['Pays', 'Continent', 'Statut', 'Meilleur score', 'Tentatives', 'Meilleures étoiles', 'Dernier quiz', 'Débloqué le']}>
                        {data.countries.map((c) => (
                            <tr key={c.countryId}>
                                <Td><span className="emoji">{c.flagUrl}</span> {c.countryName}</Td>
                                <Td className="text-slate-400">{c.continentName}</Td>
                                <Td>{c.isUnlocked ? <Pill tone="green">Débloqué</Pill> : <Pill tone="amber">En cours</Pill>}</Td>
                                <Td>{c.bestQuizScore} / {c.lastQuizTotal}</Td>
                                <Td>{c.attemptsCount}</Td>
                                <Td>{stars(c.bestStarsEarned)}</Td>
                                <Td className="text-slate-400 whitespace-nowrap">
                                    {stars(c.lastStarsEarned)} · {Math.floor(c.lastTimeSpentSeconds / 60)}:{String(c.lastTimeSpentSeconds % 60).padStart(2, '0')}
                                </Td>
                                <Td className="text-slate-400">{formatDate(c.unlockedAt)}</Td>
                            </tr>
                        ))}
                    </Table>
                )}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <Card>
                    <h2 className="font-semibold mb-3">🏅 Badges obtenus</h2>
                    {data.badges.length === 0 ? <EmptyState text="Aucun badge." /> : (
                        <ul className="space-y-2">
                            {data.badges.map((b) => (
                                <li key={b.badgeId} className="flex items-center gap-3">
                                    <span className="text-2xl emoji">{b.iconUrl}</span>
                                    <span className="flex-1">{b.name}</span>
                                    <Pill tone={rarityTone(b.rarity)}>{b.rarity}</Pill>
                                    <span className="text-xs text-slate-500">{formatDate(b.earnedAt)}</span>
                                </li>
                            ))}
                        </ul>
                    )}
                </Card>
                <Card>
                    <h2 className="font-semibold mb-3">🎒 Collection</h2>
                    {data.items.length === 0 ? <EmptyState text="Collection vide." /> : (
                        <ul className="space-y-2">
                            {data.items.map((i) => (
                                <li key={i.itemId} className="flex items-center gap-3">
                                    <span className="text-2xl emoji">{i.emoji}</span>
                                    <span className="flex-1">{i.name}</span>
                                    <span className="text-xs text-slate-400">{i.countryName}</span>
                                    <span className="text-xs text-slate-500">{formatDate(i.collectedAt)}</span>
                                </li>
                            ))}
                        </ul>
                    )}
                </Card>
            </div>
        </div>
    );
}