import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Globe2, HelpCircle, Landmark, Pencil, Plus, Power, Search, Trash2 } from 'lucide-react';
import { adminService, apiError } from '../../services/adminService';
import type { AdminContinent, AdminCountryListItem } from '../../types/admin';
import {
    Button, Card, ConfirmDialog, EmptyState, IconButton, Loading, PageHeader, Pill, Select, Table, Td, TextInput,
} from '../../components/admin/AdminUI';
import { useToast } from '../../components/admin/adminUtils';

export default function AdminCountries() {
    const toast = useToast();
    const navigate = useNavigate();
    const [items, setItems] = useState<AdminCountryListItem[] | null>(null);
    const [continents, setContinents] = useState<AdminContinent[]>([]);
    const [search, setSearch] = useState('');
    const [continentId, setContinentId] = useState<number | ''>('');
    const [status, setStatus] = useState('');
    const [toDelete, setToDelete] = useState<AdminCountryListItem | null>(null);

    const load = () =>
        adminService.getCountries({ search, continentId, status }).then(setItems).catch((e) => toast.error(apiError(e)));

    useEffect(() => {
        const t = setTimeout(load, 250);
        return () => clearTimeout(t);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [search, continentId, status]);

    useEffect(() => {
        adminService.getContinents().then(setContinents).catch(() => { });
    }, []);

    const toggle = async (c: AdminCountryListItem) => {
        try {
            const r = await adminService.toggleCountry(c.id);
            toast.success(r.isActive ? `${c.name} est visible dans le jeu.` : `${c.name} est masqué du jeu.`);
            load();
        } catch (err) {
            toast.error(apiError(err));
        }
    };

    const remove = async () => {
        if (!toDelete) return;
        try {
            await adminService.deleteCountry(toDelete.id);
            toast.success('Pays supprimé.');
            load();
        } catch (err) {
            toast.error(apiError(err));
        } finally {
            setToDelete(null);
        }
    };

    return (
        <div>
            <PageHeader title="Pays & contenu éducatif" subtitle="Drapeaux, capitales, langues, culture, voisins" icon={<Globe2 />}
                actions={<Button onClick={() => navigate('/admin/countries/new')}><Plus size={16} /> Ajouter un pays</Button>} />

            <Card className="mb-4 flex flex-wrap gap-3">
                <div className="relative flex-1 min-w-[220px]">
                    <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                    <TextInput className="pl-9" placeholder="Nom, code ISO ou capitale…" value={search} onChange={(e) => setSearch(e.target.value)} />
                </div>
                <Select className="w-auto" value={continentId} onChange={(e) => setContinentId(e.target.value ? Number(e.target.value) : '')}>
                    <option value="">Tous les continents</option>
                    {continents.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                </Select>
                <Select className="w-auto" value={status} onChange={(e) => setStatus(e.target.value)}>
                    <option value="">Tous</option>
                    <option value="active">Actifs</option>
                    <option value="inactive">Masqués</option>
                </Select>
            </Card>

            {!items ? <Loading /> : items.length === 0 ? <Card><EmptyState text="Aucun pays." /></Card> : (
                <Table headers={['Pays', 'Codes', 'Capitale', 'Langue', 'Continent', 'Contenu', 'Statut', '']}>
                    {items.map((c) => (
                        <tr key={c.id} className="hover:bg-slate-800/30">
                            <Td>
                                <div className="flex items-center gap-3">
                                    {c.flagImageUrl
                                        ? <img src={c.flagImageUrl} alt="" className="w-8 h-5 object-cover rounded shadow" />
                                        : <span className="text-2xl emoji">{c.flagUrl}</span>}
                                    <span className="font-semibold">{c.name}</span>
                                </div>
                            </Td>
                            <Td className="text-slate-400">{c.code} / {c.code2}</Td>
                            <Td>{c.capital ?? '—'}</Td>
                            <Td className="text-slate-400">{c.language ?? '—'}</Td>
                            <Td>{c.continentName}</Td>
                            <Td>
                                <div className="flex flex-wrap gap-1">
                                    <Link to={`/admin/questions?countryId=${c.id}`}>
                                        <Pill tone={c.questionsCount < 5 ? 'red' : 'indigo'}><HelpCircle size={12} /> {c.questionsCount}</Pill>
                                    </Link>
                                    <Link to={`/admin/collectibles?countryId=${c.id}`}>
                                        <Pill tone="violet"><Landmark size={12} /> {c.collectiblesCount}</Pill>
                                    </Link>
                                    <Pill tone="cyan">🧭 {c.neighborsCount}</Pill>
                                </div>
                            </Td>
                            <Td>{c.isActive ? <Pill tone="green">Actif</Pill> : <Pill tone="slate">Masqué</Pill>}</Td>
                            <Td>
                                <div className="flex justify-end">
                                    <IconButton title="Modifier" onClick={() => navigate(`/admin/countries/${c.id}`)}><Pencil size={16} /></IconButton>
                                    <IconButton title={c.isActive ? 'Masquer du jeu' : 'Activer'} tone={c.isActive ? 'amber' : 'green'} onClick={() => toggle(c)}><Power size={16} /></IconButton>
                                    <IconButton title="Supprimer" tone="red" onClick={() => setToDelete(c)}><Trash2 size={16} /></IconButton>
                                </div>
                            </Td>
                        </tr>
                    ))}
                </Table>
            )}

            <ConfirmDialog open={!!toDelete} title="Supprimer le pays"
                message={<>Supprimer <b>{toDelete?.name}</b> ? Ses questions, monuments, liens de voisinage et la progression des enfants sur ce pays seront aussi supprimés. <br />💡 Pour le cacher sans rien perdre, utilisez plutôt le bouton « Masquer ».</>}
                onCancel={() => setToDelete(null)} onConfirm={remove} />
        </div>
    );
}