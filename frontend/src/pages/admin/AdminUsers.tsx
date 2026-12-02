import { useCallback, useEffect, useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { BarChart3, Pencil, Plus, Power, RotateCcw, Search, Trash2, Users } from 'lucide-react';
import { adminService, apiError } from '../../services/adminService';
import type { AdminUser, CountryOption, PagedResult } from '../../types/admin';
import { AVATARS } from '../../utils/constants';
import {
    Button, Card, ConfirmDialog, EmptyState, Field, IconButton, Loading, Modal, PageHeader, Pagination, Pill, Select, Table, Td, TextInput, Toggle,
} from '../../components/admin/AdminUI';
import { formatDate, useToast } from '../../components/admin/adminUtils';

interface FormState {
    name: string;
    email: string;
    password: string;
    age: string;
    avatarUrl: string;
    originCountryId: string;
    points: number;
    level: number;
    stars: number;
    isActive: boolean;
}

const emptyForm: FormState = {
    name: '', email: '', password: '', age: '8', avatarUrl: AVATARS[0], originCountryId: '',
    points: 0, level: 1, stars: 0, isActive: true,
};

export default function AdminUsers() {
    const toast = useToast();
    const navigate = useNavigate();

    const [data, setData] = useState<PagedResult<AdminUser> | null>(null);
    const [countries, setCountries] = useState<CountryOption[]>([]);
    const [search, setSearch] = useState('');
    const [status, setStatus] = useState('');
    const [page, setPage] = useState(1);

    const [editing, setEditing] = useState<AdminUser | null>(null); // null + formOpen = création
    const [formOpen, setFormOpen] = useState(false);
    const [form, setForm] = useState<FormState>(emptyForm);
    const [saving, setSaving] = useState(false);

    const [confirm, setConfirm] = useState<{ user: AdminUser; action: 'delete' | 'reset' } | null>(null);
    const [confirming, setConfirming] = useState(false);

    const load = useCallback(async () => {
        try {
            setData(await adminService.getUsers({ search, status, page, pageSize: 15 }));
        } catch (e) {
            toast.error(apiError(e));
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [search, status, page]);

    useEffect(() => {
        const t = setTimeout(load, 250); // petit debounce pour la recherche
        return () => clearTimeout(t);
    }, [load]);

    useEffect(() => {
        adminService.getCountryOptions().then(setCountries).catch(() => { });
    }, []);

    const openCreate = () => {
        setEditing(null);
        setForm({ ...emptyForm, originCountryId: countries[0]?.id.toString() ?? '' });
        setFormOpen(true);
    };

    const openEdit = (u: AdminUser) => {
        setEditing(u);
        setForm({
            name: u.name,
            email: u.email,
            password: '',
            age: u.age?.toString() ?? '',
            avatarUrl: u.avatarUrl ?? AVATARS[0],
            originCountryId: u.originCountryId?.toString() ?? '',
            points: u.points,
            level: u.level,
            stars: u.stars,
            isActive: u.isActive,
        });
        setFormOpen(true);
    };

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        setSaving(true);
        try {
            const age = form.age ? Number(form.age) : null;
            if (editing) {
                await adminService.updateUser(editing.id, {
                    name: form.name,
                    email: form.email,
                    age,
                    avatarUrl: form.avatarUrl,
                    originCountryId: form.originCountryId ? Number(form.originCountryId) : null,
                    points: form.points,
                    level: form.level,
                    stars: form.stars,
                    isActive: form.isActive,
                    newPassword: form.password || undefined,
                });
                toast.success('Compte mis à jour.');
            } else {
                await adminService.createUser({
                    name: form.name,
                    email: form.email,
                    password: form.password,
                    age,
                    avatarUrl: form.avatarUrl,
                    originCountryId: Number(form.originCountryId),
                    isActive: form.isActive,
                });
                toast.success('Compte enfant créé.');
            }
            setFormOpen(false);
            load();
        } catch (err) {
            toast.error(apiError(err));
        } finally {
            setSaving(false);
        }
    };

    const handleToggle = async (u: AdminUser) => {
        try {
            const r = await adminService.toggleUser(u.id);
            toast.success(r.isActive ? `${u.name} est activé.` : `${u.name} est désactivé.`);
            load();
        } catch (err) {
            toast.error(apiError(err));
        }
    };

    const handleConfirm = async () => {
        if (!confirm) return;
        setConfirming(true);
        try {
            if (confirm.action === 'delete') {
                await adminService.deleteUser(confirm.user.id);
                toast.success('Compte supprimé.');
            } else {
                await adminService.resetUserProgress(confirm.user.id);
                toast.success('Progression réinitialisée.');
            }
            setConfirm(null);
            load();
        } catch (err) {
            toast.error(apiError(err));
        } finally {
            setConfirming(false);
        }
    };

    const set = <K extends keyof FormState>(k: K, v: FormState[K]) => setForm((f) => ({ ...f, [k]: v }));

    return (
        <div>
            <PageHeader
                title="Gestion des enfants"
                subtitle="Consulter, ajouter, modifier, activer et supprimer les comptes"
                icon={<Users />}
                actions={<Button onClick={openCreate}><Plus size={16} /> Ajouter un enfant</Button>}
            />

            <Card className="mb-4 flex flex-wrap gap-3">
                <div className="relative flex-1 min-w-[220px]">
                    <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                    <TextInput className="pl-9" placeholder="Rechercher par nom ou email…" value={search}
                        onChange={(e) => { setSearch(e.target.value); setPage(1); }} />
                </div>
                <Select className="w-auto" value={status} onChange={(e) => { setStatus(e.target.value); setPage(1); }}>
                    <option value="">Tous les statuts</option>
                    <option value="active">Actifs</option>
                    <option value="inactive">Désactivés</option>
                </Select>
            </Card>

            {!data ? <Loading /> : data.items.length === 0 ? <Card><EmptyState text="Aucun enfant trouvé." /></Card> : (
                <>
                    <Table headers={['Enfant', 'Âge', "Pays d'origine", 'Niveau / XP', 'Pays débloqués', 'Statut', 'Dernière connexion', '']}>
                        {data.items.map((u) => (
                            <tr key={u.id} className="hover:bg-slate-800/30">
                                <Td>
                                    <div className="flex items-center gap-3">
                                        <span className="text-2xl emoji">{u.avatarUrl}</span>
                                        <div>
                                            <p className="font-semibold">{u.name}</p>
                                            <p className="text-xs text-slate-500">{u.email}</p>
                                        </div>
                                    </div>
                                </Td>
                                <Td>{u.age ?? '—'}</Td>
                                <Td><span className="emoji">{u.originCountryFlag}</span> {u.originCountryName ?? '—'}</Td>
                                <Td>Niv. {u.level} · <span className="text-cyan-300">{u.points} XP</span> · ⭐ {u.stars}</Td>
                                <Td>{u.countriesUnlocked}</Td>
                                <Td>{u.isActive ? <Pill tone="green">Actif</Pill> : <Pill tone="red">Désactivé</Pill>}</Td>
                                <Td className="text-slate-400 whitespace-nowrap">{formatDate(u.lastLoginAt, true)}</Td>
                                <Td>
                                    <div className="flex justify-end">
                                        <IconButton title="Voir la progression" tone="indigo" onClick={() => navigate(`/admin/progress/${u.id}`)}><BarChart3 size={16} /></IconButton>
                                        <IconButton title="Modifier" onClick={() => openEdit(u)}><Pencil size={16} /></IconButton>
                                        <IconButton title={u.isActive ? 'Désactiver' : 'Activer'} tone={u.isActive ? 'amber' : 'green'} onClick={() => handleToggle(u)}><Power size={16} /></IconButton>
                                        <IconButton title="Réinitialiser la progression" tone="amber" onClick={() => setConfirm({ user: u, action: 'reset' })}><RotateCcw size={16} /></IconButton>
                                        <IconButton title="Supprimer" tone="red" onClick={() => setConfirm({ user: u, action: 'delete' })}><Trash2 size={16} /></IconButton>
                                    </div>
                                </Td>
                            </tr>
                        ))}
                    </Table>
                    <Pagination page={data.page} pageSize={data.pageSize} total={data.total} onChange={setPage} />
                </>
            )}

            {/* ---- Formulaire création / modification */}
            <Modal
                open={formOpen}
                onClose={() => setFormOpen(false)}
                title={editing ? `Modifier ${editing.name}` : 'Nouvel enfant'}
                size="lg"
                footer={<>
                    <Button variant="secondary" onClick={() => setFormOpen(false)}>Annuler</Button>
                    <Button type="submit" form="user-form" loading={saving}>Enregistrer</Button>
                </>}
            >
                <form id="user-form" onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <Field label="Nom *"><TextInput required minLength={2} value={form.name} onChange={(e) => set('name', e.target.value)} /></Field>
                        <Field label="Email *"><TextInput required type="email" value={form.email} onChange={(e) => set('email', e.target.value)} /></Field>
                        <Field label={editing ? 'Nouveau mot de passe' : 'Mot de passe *'} hint={editing ? 'Laisser vide pour ne pas changer' : '6 caractères minimum'}>
                            <TextInput type="password" required={!editing} minLength={6} value={form.password} onChange={(e) => set('password', e.target.value)} />
                        </Field>
                        <Field label="Âge"><TextInput type="number" min={3} max={18} value={form.age} onChange={(e) => set('age', e.target.value)} /></Field>
                        <Field label="Pays d'origine *" className="sm:col-span-2">
                            <Select required={!editing} value={form.originCountryId} onChange={(e) => set('originCountryId', e.target.value)}>
                                <option value="">— Choisir —</option>
                                {countries.map((c) => <option key={c.id} value={c.id}>{c.flagUrl} {c.name}</option>)}
                            </Select>
                        </Field>
                    </div>

                    <Field label="Avatar">
                        <div className="flex flex-wrap gap-2">
                            {AVATARS.map((a) => (
                                <button type="button" key={a} onClick={() => set('avatarUrl', a)}
                                    className={`text-2xl emoji w-11 h-11 rounded-xl border transition ${form.avatarUrl === a ? 'border-cyan-400 bg-cyan-500/15 scale-110' : 'border-slate-700 bg-slate-800/60 hover:border-slate-500'}`}>
                                    {a}
                                </button>
                            ))}
                        </div>
                    </Field>

                    {editing && (
                        <div className="grid grid-cols-3 gap-4">
                            <Field label="Points XP"><TextInput type="number" min={0} value={form.points} onChange={(e) => set('points', Number(e.target.value))} /></Field>
                            <Field label="Niveau"><TextInput type="number" min={1} value={form.level} onChange={(e) => set('level', Number(e.target.value))} /></Field>
                            <Field label="Étoiles"><TextInput type="number" min={0} value={form.stars} onChange={(e) => set('stars', Number(e.target.value))} /></Field>
                        </div>
                    )}

                    <Toggle checked={form.isActive} onChange={(v) => set('isActive', v)} label="Compte actif (peut se connecter)" />
                </form>
            </Modal>

            <ConfirmDialog
                open={!!confirm}
                title={confirm?.action === 'delete' ? 'Supprimer le compte' : 'Réinitialiser la progression'}
                confirmLabel={confirm?.action === 'delete' ? 'Supprimer' : 'Réinitialiser'}
                message={confirm?.action === 'delete'
                    ? <>Supprimer définitivement le compte de <b>{confirm?.user.name}</b> ainsi que toute sa progression, sa collection et ses badges ?</>
                    : <>Remettre <b>{confirm?.user.name}</b> à zéro (pays débloqués, collection, badges, XP, étoiles) ? Le compte est conservé.</>}
                onCancel={() => setConfirm(null)}
                onConfirm={handleConfirm}
                loading={confirming}
            />
        </div>
    );
}