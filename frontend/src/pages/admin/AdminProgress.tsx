import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { BarChart3, Search } from 'lucide-react';
import { adminService, apiError } from '../../services/adminService';
import type { AdminProgressRow } from '../../types/admin';
import {
    Card, EmptyState, Loading, PageHeader, Select, Table, Td, TextInput,
} from '../../components/admin/AdminUI';
import { formatDate, useToast } from '../../components/admin/adminUtils';

export default function AdminProgress() {
    const toast = useToast();
    const [rows, setRows] = useState<AdminProgressRow[] | null>(null);
    const [search, setSearch] = useState('');
    const [sortBy, setSortBy] = useState('points');

    useEffect(() => {
        const t = setTimeout(() => {
            adminService.getProgress({ search, sortBy }).then(setRows).catch((e) => toast.error(apiError(e)));
        }, 250);
        return () => clearTimeout(t);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [search, sortBy]);

    return (
        <div>
            <PageHeader title="Suivi de progression" subtitle="Progression des enfants et résultats aux quiz" icon={<BarChart3 />} />

            <Card className="mb-4 flex flex-wrap gap-3">
                <div className="relative flex-1 min-w-[220px]">
                    <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                    <TextInput className="pl-9" placeholder="Rechercher un enfant…" value={search} onChange={(e) => setSearch(e.target.value)} />
                </div>
                <Select className="w-auto" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                    <option value="points">Trier par XP</option>
                    <option value="level">Trier par niveau</option>
                    <option value="countries">Trier par pays débloqués</option>
                    <option value="lastLogin">Trier par dernière connexion</option>
                </Select>
            </Card>

            {!rows ? <Loading /> : rows.length === 0 ? <Card><EmptyState text="Aucun enfant." /></Card> : (
                <Table headers={['Enfant', 'Niveau', 'XP', '⭐', 'Pays', 'Continents', 'Quiz joués', 'Quiz parfaits', 'Objets', 'Badges', 'Dernière connexion']}>
                    {rows.map((r) => (
                        <tr key={r.userId} className="hover:bg-slate-800/30">
                            <Td>
                                <Link to={`/admin/progress/${r.userId}`} className="flex items-center gap-2 hover:text-cyan-300">
                                    <span className="text-xl emoji">{r.avatarUrl}</span>
                                    <span className="font-semibold">{r.name}</span>
                                </Link>
                            </Td>
                            <Td>{r.level}</Td>
                            <Td className="text-cyan-300">{r.points}</Td>
                            <Td>{r.stars}</Td>
                            <Td>{r.countriesUnlocked}</Td>
                            <Td>{r.continentsExplored}</Td>
                            <Td>{r.quizAttempts}</Td>
                            <Td>{r.perfectQuizzes}</Td>
                            <Td>{r.itemsCollected}</Td>
                            <Td>{r.badgesEarned}</Td>
                            <Td className="text-slate-400 whitespace-nowrap">{formatDate(r.lastLoginAt, true)}</Td>
                        </tr>
                    ))}
                </Table>
            )}
        </div>
    );
}