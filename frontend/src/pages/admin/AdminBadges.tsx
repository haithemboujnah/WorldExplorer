import { useEffect, useState, type FormEvent } from 'react';
import { Award, Pencil, Plus, Trash2 } from 'lucide-react';
import { adminService, apiError } from '../../services/adminService';
import {
    CONDITION_LABELS, RARITY_LABELS, type AdminBadge, type AdminBadgeSave,
} from '../../types/admin';
import {
    Button, Card, ConfirmDialog, EmptyState, Field, IconButton, Loading, Modal, PageHeader, Pill, Select, TextInput,
} from '../../components/admin/AdminUI';
import { rarityTone, useToast } from '../../components/admin/adminUtils';

const empty: AdminBadgeSave = {
    code: '', name: '', description: '', iconUrl: '🏅', conditionType: 'CountriesCount', conditionValue: 1, rarity: 'Common',
};

const ICONS = ['🏅', '🥇', '🥈', '🥉', '🏆', '🎖️', '⭐', '🌟', '💎', '👑', '🚀', '🧭', '🗺️', '🌍', '🎯', '🔥'];

export default function AdminBadges() {
    const toast = useToast();
    const [items, setItems] = useState<AdminBadge[] | null>(null);
    const [editing, setEditing] = useState<AdminBadge | null>(null);
    const [formOpen, setFormOpen] = useState(false);
    const [form, setForm] = useState<AdminBadgeSave>(empty);
    const [saving, setSaving] = useState(false);
    const [toDelete, setToDelete] = useState<AdminBadge | null>(null);

    const load = () => adminService.getBadges().then(setItems).catch((e) => toast.error(apiError(e)));
    // eslint-disable-next-line react-hooks/exhaustive-deps
    useEffect(() => { load(); }, []);

    const openForm = (b?: AdminBadge) => {
        setEditing(b ?? null);
        setForm(b ? {
            code: b.code, name: b.name, description: b.description, iconUrl: b.iconUrl,
            conditionType: b.conditionType, conditionValue: b.conditionValue, rarity: b.rarity
        } : empty);
        setFormOpen(true);
    };

    const submit = async (e: FormEvent) => {
        e.preventDefault();
        setSaving(true);
        try {
            if (editing) await adminService.updateBadge(editing.id, form);
            else await adminService.createBadge(form);
            toast.success('Badge enregistré.');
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
            await adminService.deleteBadge(toDelete.id);
            toast.success('Badge supprimé.');
            load();
        } catch (err) {
            toast.error(apiError(err));
        } finally {
            setToDelete(null);
        }
    };

    return (
        <div>
            <PageHeader title="Récompenses" subtitle="Badges et trophées gagnés automatiquement selon une condition" icon={<Award />}
                actions={<Button onClick={() => openForm()}><Plus size={16} /> Nouveau badge</Button>} />

            <Card className="mb-4 text-sm text-slate-400">
                💡 Les badges sont attribués automatiquement par <code className="text-cyan-300">BadgeService</code> après chaque quiz, quand la condition est atteinte
                (ex : « Nombre de pays débloqués ≥ 5 »). Les points XP et étoiles d'un quiz sont calculés selon le barème du cahier des charges.
            </Card>

            {!items ? <Loading /> : items.length === 0 ? <Card><EmptyState text="Aucun badge." /></Card> : (
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
                    {items.map((b) => (
                        <Card key={b.id} className="flex gap-4">
                            <div className="text-5xl emoji">{b.iconUrl}</div>
                            <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2 flex-wrap">
                                    <p className="font-semibold">{b.name}</p>
                                    <Pill tone={rarityTone(b.rarity)}>{RARITY_LABELS[b.rarity] ?? b.rarity}</Pill>
                                </div>
                                <p className="text-sm text-slate-400">{b.description}</p>
                                <p className="text-xs text-cyan-300 mt-1">{CONDITION_LABELS[b.conditionType] ?? b.conditionType} ≥ {b.conditionValue}</p>
                                <p className="text-xs text-slate-500 mt-1">Code : {b.code} · gagné par {b.earnedCount} enfant(s)</p>
                            </div>
                            <div className="flex flex-col">
                                <IconButton title="Modifier" onClick={() => openForm(b)}><Pencil size={16} /></IconButton>
                                <IconButton title="Supprimer" tone="red" onClick={() => setToDelete(b)}><Trash2 size={16} /></IconButton>
                            </div>
                        </Card>
                    ))}
                </div>
            )}

            <Modal open={formOpen} onClose={() => setFormOpen(false)} title={editing ? 'Modifier le badge' : 'Nouveau badge'} size="lg"
                footer={<>
                    <Button variant="secondary" onClick={() => setFormOpen(false)}>Annuler</Button>
                    <Button type="submit" form="badge-form" loading={saving}>Enregistrer</Button>
                </>}>
                <form id="badge-form" onSubmit={submit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <Field label="Nom *"><TextInput required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></Field>
                        <Field label="Code unique *" hint="minuscules, chiffres, _ (ex : explorer_10)">
                            <TextInput required pattern="^[a-z0-9_]+$" value={form.code}
                                onChange={(e) => setForm({ ...form, code: e.target.value.toLowerCase().replace(/\s+/g, '_') })} />
                        </Field>
                    </div>
                    <Field label="Description"><TextInput value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} /></Field>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <Field label="Condition *">
                            <Select value={form.conditionType} onChange={(e) => setForm({ ...form, conditionType: e.target.value })}>
                                {Object.entries(CONDITION_LABELS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
                            </Select>
                        </Field>
                        <Field label="Valeur à atteindre *">
                            <TextInput type="number" min={1} required value={form.conditionValue}
                                onChange={(e) => setForm({ ...form, conditionValue: Number(e.target.value) })} />
                        </Field>
                        <Field label="Rareté *">
                            <Select value={form.rarity} onChange={(e) => setForm({ ...form, rarity: e.target.value })}>
                                {Object.entries(RARITY_LABELS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
                            </Select>
                        </Field>
                    </div>

                    <Field label="Icône">
                        <div className="flex flex-wrap gap-2 mb-2">
                            {ICONS.map((i) => (
                                <button type="button" key={i} onClick={() => setForm({ ...form, iconUrl: i })}
                                    className={`text-2xl emoji w-11 h-11 rounded-xl border ${form.iconUrl === i ? 'border-cyan-400 bg-cyan-500/15' : 'border-slate-700 bg-slate-800/60'}`}>
                                    {i}
                                </button>
                            ))}
                        </div>
                        <TextInput value={form.iconUrl} onChange={(e) => setForm({ ...form, iconUrl: e.target.value })} placeholder="ou tapez un autre emoji" />
                    </Field>
                </form>
            </Modal>

            <ConfirmDialog open={!!toDelete} title="Supprimer le badge"
                message={<>Supprimer <b>{toDelete?.name}</b> ? Il sera retiré des {toDelete?.earnedCount} enfant(s) qui l'ont gagné.</>}
                onCancel={() => setToDelete(null)} onConfirm={remove} />
        </div>
    );
}