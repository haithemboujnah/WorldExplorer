import { useEffect, useState, type FormEvent } from 'react';
import { Earth, Pencil, Plus, Trash2 } from 'lucide-react';
import { adminService, apiError } from '../../services/adminService';
import type { AdminContinent, AdminContinentSave } from '../../types/admin';
import {
    Button, Card, ConfirmDialog, EmptyState, Field, IconButton, Loading, Modal, PageHeader, TextInput,
} from '../../components/admin/AdminUI';
import { useToast } from '../../components/admin/adminUtils';

const empty: AdminContinentSave = { name: '', code: '', colorHex: '#4F46E5' };

export default function AdminContinents() {
    const toast = useToast();
    const [items, setItems] = useState<AdminContinent[] | null>(null);
    const [editing, setEditing] = useState<AdminContinent | null>(null);
    const [formOpen, setFormOpen] = useState(false);
    const [form, setForm] = useState<AdminContinentSave>(empty);
    const [saving, setSaving] = useState(false);
    const [toDelete, setToDelete] = useState<AdminContinent | null>(null);

    const load = () => adminService.getContinents().then(setItems).catch((e) => toast.error(apiError(e)));
    // eslint-disable-next-line react-hooks/exhaustive-deps
    useEffect(() => { load(); }, []);

    const openForm = (c?: AdminContinent) => {
        setEditing(c ?? null);
        setForm(c ? { name: c.name, code: c.code, colorHex: c.colorHex } : empty);
        setFormOpen(true);
    };

    const submit = async (e: FormEvent) => {
        e.preventDefault();
        setSaving(true);
        try {
            if (editing) await adminService.updateContinent(editing.id, form);
            else await adminService.createContinent(form);
            toast.success('Continent enregistré.');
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
            await adminService.deleteContinent(toDelete.id);
            toast.success('Continent supprimé.');
            load();
        } catch (err) {
            toast.error(apiError(err));
        } finally {
            setToDelete(null);
        }
    };

    return (
        <div>
            <PageHeader title="Continents" subtitle="Nom, code et couleur sur la carte" icon={<Earth />}
                actions={<Button onClick={() => openForm()}><Plus size={16} /> Ajouter</Button>} />

            {!items ? <Loading /> : items.length === 0 ? <Card><EmptyState text="Aucun continent." /></Card> : (
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
                    {items.map((c) => (
                        <Card key={c.id} className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-xl shrink-0" style={{ background: c.colorHex }} />
                            <div className="flex-1 min-w-0">
                                <p className="font-semibold">{c.name}</p>
                                <p className="text-xs text-slate-400">Code {c.code} · {c.countriesCount} pays</p>
                            </div>
                            <IconButton title="Modifier" onClick={() => openForm(c)}><Pencil size={16} /></IconButton>
                            <IconButton title="Supprimer" tone="red" onClick={() => setToDelete(c)}><Trash2 size={16} /></IconButton>
                        </Card>
                    ))}
                </div>
            )}

            <Modal open={formOpen} onClose={() => setFormOpen(false)} title={editing ? 'Modifier le continent' : 'Nouveau continent'} size="sm"
                footer={<>
                    <Button variant="secondary" onClick={() => setFormOpen(false)}>Annuler</Button>
                    <Button type="submit" form="continent-form" loading={saving}>Enregistrer</Button>
                </>}>
                <form id="continent-form" onSubmit={submit} className="space-y-4">
                    <Field label="Nom *"><TextInput required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></Field>
                    <Field label="Code *" hint="Ex : AF, EU, AS"><TextInput required minLength={2} maxLength={5} value={form.code}
                        onChange={(e) => setForm({ ...form, code: e.target.value.toUpperCase() })} /></Field>
                    <Field label="Couleur">
                        <div className="flex gap-2">
                            <input type="color" value={form.colorHex} onChange={(e) => setForm({ ...form, colorHex: e.target.value.toUpperCase() })}
                                className="w-12 h-10 rounded-lg bg-transparent border border-slate-700 cursor-pointer" />
                            <TextInput value={form.colorHex} pattern="^#[0-9A-Fa-f]{6}$" onChange={(e) => setForm({ ...form, colorHex: e.target.value })} />
                        </div>
                    </Field>
                </form>
            </Modal>

            <ConfirmDialog open={!!toDelete} title="Supprimer le continent"
                message={<>Supprimer <b>{toDelete?.name}</b> ? (Impossible s'il contient encore des pays.)</>}
                onCancel={() => setToDelete(null)} onConfirm={remove} />
        </div>
    );
}