import { useEffect, useState, type FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Landmark, Pencil, Plus, Search, Trash2 } from 'lucide-react';
import { adminService, apiError } from '../../services/adminService';
import {
    CATEGORY_LABELS, RARITY_LABELS, type AdminCollectible, type AdminCollectibleSave, type CountryOption,
} from '../../types/admin';
import {
    Button, Card, ConfirmDialog, EmptyState, Field, IconButton, ImageField, Loading, Modal, PageHeader, Pill, Select, TextArea, TextInput,
} from '../../components/admin/AdminUI';
import { rarityTone, useToast } from '../../components/admin/adminUtils';

const empty = (countryId: number): AdminCollectibleSave => ({
    countryId, name: '', category: 'Monument', imageUrl: '', emoji: '🏛️', description: '', rarity: 'Common',
});

export default function AdminCollectibles() {
    const toast = useToast();
    const [params, setParams] = useSearchParams();
    const countryId = params.get('countryId') ? Number(params.get('countryId')) : '';

    const [items, setItems] = useState<AdminCollectible[] | null>(null);
    const [countries, setCountries] = useState<CountryOption[]>([]);
    const [category, setCategory] = useState('');
    const [rarity, setRarity] = useState('');
    const [search, setSearch] = useState('');

    const [editing, setEditing] = useState<AdminCollectible | null>(null);
    const [formOpen, setFormOpen] = useState(false);
    const [form, setForm] = useState<AdminCollectibleSave>(empty(0));
    const [saving, setSaving] = useState(false);
    const [toDelete, setToDelete] = useState<AdminCollectible | null>(null);

    const load = () =>
        adminService.getCollectibles({ countryId, category, rarity, search }).then(setItems).catch((e) => toast.error(apiError(e)));

    useEffect(() => {
        const t = setTimeout(load, 250);
        return () => clearTimeout(t);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [countryId, category, rarity, search]);

    useEffect(() => {
        adminService.getCountryOptions().then(setCountries).catch(() => { });
    }, []);

    const openForm = (c?: AdminCollectible) => {
        setEditing(c ?? null);
        setForm(c
            ? {
                countryId: c.countryId, name: c.name, category: c.category, imageUrl: c.imageUrl ?? '',
                emoji: c.emoji, description: c.description ?? '', rarity: c.rarity
            }
            : empty(Number(countryId) || countries[0]?.id || 0));
        setFormOpen(true);
    };

    const submit = async (e: FormEvent) => {
        e.preventDefault();
        setSaving(true);
        try {
            if (editing) await adminService.updateCollectible(editing.id, form);
            else await adminService.createCollectible(form);
            toast.success('Élément enregistré.');
            setFormOpen(false);
            load();
        } catch (err) {
            toast.error(apiError(err));
        } finally {
            setSaving(false);
        }
    };

    const remove = async () => {
        if (!toDelete) return;
        try {
            await adminService.deleteCollectible(toDelete.id);
            toast.success('Élément supprimé.');
            load();
        } catch (err) {
            toast.error(apiError(err));
        } finally {
            setToDelete(null);
        }
    };

    return (
        <div>
            <PageHeader title="Monuments & objets" subtitle="Monuments, objets culturels et merveilles naturelles à collectionner" icon={<Landmark />}
                actions={<Button onClick={() => openForm()}><Plus size={16} /> Ajouter</Button>} />

            <Card className="mb-4 flex flex-wrap gap-3">
                <div className="relative flex-1 min-w-[200px]">
                    <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                    <TextInput className="pl-9" placeholder="Rechercher…" value={search} onChange={(e) => setSearch(e.target.value)} />
                </div>
                <Select className="w-auto" value={countryId} onChange={(e) => (e.target.value ? setParams({ countryId: e.target.value }) : setParams({}))}>
                    <option value="">Tous les pays</option>
                    {countries.map((c) => <option key={c.id} value={c.id}>{c.flagUrl} {c.name}</option>)}
                </Select>
                <Select className="w-auto" value={category} onChange={(e) => setCategory(e.target.value)}>
                    <option value="">Toutes catégories</option>
                    {Object.entries(CATEGORY_LABELS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
                </Select>
                <Select className="w-auto" value={rarity} onChange={(e) => setRarity(e.target.value)}>
                    <option value="">Toutes raretés</option>
                    {Object.entries(RARITY_LABELS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
                </Select>
            </Card>

            {!items ? <Loading /> : items.length === 0 ? <Card><EmptyState text="Aucun élément." /></Card> : (
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
                    {items.map((c) => (
                        <Card key={c.id} className="flex flex-col gap-3">
                            <div className="flex items-start gap-3">
                                {c.imageUrl
                                    ? <img src={c.imageUrl} alt="" className="w-16 h-16 object-cover rounded-xl border border-slate-700" />
                                    : <div className="w-16 h-16 flex items-center justify-center text-4xl emoji rounded-xl bg-slate-800/60">{c.emoji}</div>}
                                <div className="flex-1 min-w-0">
                                    <p className="font-semibold truncate">{c.name}</p>
                                    <p className="text-xs text-slate-400"><span className="emoji">{c.countryFlag}</span> {c.countryName}</p>
                                    <div className="flex flex-wrap gap-1 mt-1">
                                        <Pill>{CATEGORY_LABELS[c.category] ?? c.category}</Pill>
                                        <Pill tone={rarityTone(c.rarity)}>{RARITY_LABELS[c.rarity] ?? c.rarity}</Pill>
                                    </div>
                                </div>
                            </div>
                            {c.description && <p className="text-sm text-slate-400 line-clamp-2">{c.description}</p>}
                            <div className="flex items-center justify-between mt-auto">
                                <span className="text-xs text-slate-500">Collecté {c.collectedCount} fois</span>
                                <div className="flex">
                                    <IconButton title="Modifier" onClick={() => openForm(c)}><Pencil size={16} /></IconButton>
                                    <IconButton title="Supprimer" tone="red" onClick={() => setToDelete(c)}><Trash2 size={16} /></IconButton>
                                </div>
                            </div>
                        </Card>
                    ))}
                </div>
            )}

            <Modal open={formOpen} onClose={() => setFormOpen(false)} title={editing ? "Modifier l'élément" : 'Nouvel élément'} size="lg"
                footer={<>
                    <Button variant="secondary" onClick={() => setFormOpen(false)}>Annuler</Button>
                    <Button type="submit" form="collectible-form" loading={saving}>Enregistrer</Button>
                </>}>
                <form id="collectible-form" onSubmit={submit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <Field label="Nom *"><TextInput required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></Field>
                        <Field label="Pays *">
                            <Select required value={form.countryId || ''} onChange={(e) => setForm({ ...form, countryId: Number(e.target.value) })}>
                                <option value="">— Choisir —</option>
                                {countries.map((c) => <option key={c.id} value={c.id}>{c.flagUrl} {c.name}</option>)}
                            </Select>
                        </Field>
                        <Field label="Catégorie *">
                            <Select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
                                {Object.entries(CATEGORY_LABELS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
                            </Select>
                        </Field>
                        <Field label="Rareté *">
                            <Select value={form.rarity} onChange={(e) => setForm({ ...form, rarity: e.target.value })}>
                                {Object.entries(RARITY_LABELS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
                            </Select>
                        </Field>
                        <Field label="Emoji" hint="Affiché si aucune image">
                            <TextInput value={form.emoji} onChange={(e) => setForm({ ...form, emoji: e.target.value })} />
                        </Field>
                    </div>
                    <ImageField label="Image" folder="collectibles" value={form.imageUrl} onChange={(url) => setForm({ ...form, imageUrl: url })} />
                    <Field label="Description"><TextArea rows={3} value={form.description ?? ''} onChange={(e) => setForm({ ...form, description: e.target.value })} /></Field>
                </form>
            </Modal>

            <ConfirmDialog open={!!toDelete} title="Supprimer l'élément"
                message={<>Supprimer <b>{toDelete?.name}</b> ? Il sera retiré des collections des enfants ({toDelete?.collectedCount}).</>}
                onCancel={() => setToDelete(null)} onConfirm={remove} />
        </div>
    );
}