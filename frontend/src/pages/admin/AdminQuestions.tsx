import { useCallback, useEffect, useState, type FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import { CheckCircle2, HelpCircle, Pencil, Plus, Search, Trash2 } from 'lucide-react';
import { adminService, apiError } from '../../services/adminService';
import {
    QUESTION_TYPE_LABELS, type AdminQuestion, type AdminQuestionSave, type CountryOption, type PagedResult,
} from '../../types/admin';
import {
    Button, Card, ConfirmDialog, EmptyState, Field, IconButton, Loading, Modal, PageHeader, Pagination, Pill, Select, TextArea, TextInput,
} from '../../components/admin/AdminUI';
import { useToast } from '../../components/admin/adminUtils';

const LETTERS = ['A', 'B', 'C', 'D'] as const;
type Letter = (typeof LETTERS)[number];
const optionKey = (l: Letter) => `option${l}` as 'optionA' | 'optionB' | 'optionC' | 'optionD';

const emptyQuestion = (countryId: number): AdminQuestionSave => ({
    countryId, text: '', type: 'Capital', optionA: '', optionB: '', optionC: '', optionD: '', correctOption: 'A', difficulty: 1,
});

export default function AdminQuestions() {
    const toast = useToast();
    const [params, setParams] = useSearchParams();
    const countryId = params.get('countryId') ? Number(params.get('countryId')) : '';

    const [data, setData] = useState<PagedResult<AdminQuestion> | null>(null);
    const [countries, setCountries] = useState<CountryOption[]>([]);
    const [types, setTypes] = useState<string[]>(Object.keys(QUESTION_TYPE_LABELS));
    const [type, setType] = useState('');
    const [search, setSearch] = useState('');
    const [page, setPage] = useState(1);

    const [editing, setEditing] = useState<AdminQuestion | null>(null);
    const [formOpen, setFormOpen] = useState(false);
    const [form, setForm] = useState<AdminQuestionSave>(emptyQuestion(0));
    const [saving, setSaving] = useState(false);
    const [toDelete, setToDelete] = useState<AdminQuestion | null>(null);

    const load = useCallback(() => {
        adminService.getQuestions({ countryId, type, search, page, pageSize: 12 })
            .then(setData).catch((e) => toast.error(apiError(e)));
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [countryId, type, search, page]);

    useEffect(() => {
        const t = setTimeout(load, 250);
        return () => clearTimeout(t);
    }, [load]);

    useEffect(() => {
        adminService.getCountryOptions().then(setCountries).catch(() => { });
        adminService.getQuestionTypes().then(setTypes).catch(() => { });
    }, []);

    const setCountryFilter = (v: string) => {
        setPage(1);
        if (v) setParams({ countryId: v }); else setParams({});
    };

    const openForm = (q?: AdminQuestion) => {
        setEditing(q ?? null);
        setForm(q
            ? {
                countryId: q.countryId, text: q.text, type: q.type, optionA: q.optionA, optionB: q.optionB,
                optionC: q.optionC, optionD: q.optionD, correctOption: q.correctOption, difficulty: q.difficulty
            }
            : emptyQuestion(Number(countryId) || countries[0]?.id || 0));
        setFormOpen(true);
    };

    const submit = async (e: FormEvent) => {
        e.preventDefault();
        setSaving(true);
        try {
            if (editing) await adminService.updateQuestion(editing.id, form);
            else await adminService.createQuestion(form);
            toast.success('Question enregistrée.');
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
            await adminService.deleteQuestion(toDelete.id);
            toast.success('Question supprimée.');
            load();
        } catch (err) {
            toast.error(apiError(err));
        } finally {
            setToDelete(null);
        }
    };

    return (
        <div>
            <PageHeader title="Questions & réponses" subtitle="Questions des quiz, propositions et bonne réponse" icon={<HelpCircle />}
                actions={<Button onClick={() => openForm()}><Plus size={16} /> Nouvelle question</Button>} />

            <Card className="mb-4 flex flex-wrap gap-3">
                <div className="relative flex-1 min-w-[220px]">
                    <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                    <TextInput className="pl-9" placeholder="Rechercher dans le texte…" value={search}
                        onChange={(e) => { setSearch(e.target.value); setPage(1); }} />
                </div>
                <Select className="w-auto" value={countryId} onChange={(e) => setCountryFilter(e.target.value)}>
                    <option value="">Tous les pays</option>
                    {countries.map((c) => <option key={c.id} value={c.id}>{c.flagUrl} {c.name}</option>)}
                </Select>
                <Select className="w-auto" value={type} onChange={(e) => { setType(e.target.value); setPage(1); }}>
                    <option value="">Tous les types</option>
                    {types.map((t) => <option key={t} value={t}>{QUESTION_TYPE_LABELS[t] ?? t}</option>)}
                </Select>
            </Card>

            {!data ? <Loading /> : data.items.length === 0 ? <Card><EmptyState text="Aucune question." /></Card> : (
                <>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                        {data.items.map((q) => (
                            <Card key={q.id} className="flex flex-col gap-3">
                                <div className="flex items-start gap-2">
                                    <div className="flex-1">
                                        <div className="flex flex-wrap gap-1 mb-2">
                                            <Pill tone="cyan"><span className="emoji">{q.countryFlag}</span> {q.countryName}</Pill>
                                            <Pill tone="indigo">{QUESTION_TYPE_LABELS[q.type] ?? q.type}</Pill>
                                            <Pill tone="amber">{'★'.repeat(q.difficulty)}</Pill>
                                        </div>
                                        <p className="font-medium text-white">{q.text}</p>
                                    </div>
                                    <IconButton title="Modifier" onClick={() => openForm(q)}><Pencil size={16} /></IconButton>
                                    <IconButton title="Supprimer" tone="red" onClick={() => setToDelete(q)}><Trash2 size={16} /></IconButton>
                                </div>
                                <div className="grid grid-cols-2 gap-2">
                                    {LETTERS.map((l) => {
                                        const ok = q.correctOption === l;
                                        return (
                                            <div key={l} className={`flex items-center gap-2 px-3 py-2 rounded-xl text-sm border ${ok ? 'border-emerald-500/60 bg-emerald-500/10 text-emerald-200' : 'border-slate-700 bg-slate-800/40 text-slate-300'}`}>
                                                <span className="font-bold">{l}</span>
                                                <span className="flex-1 truncate">{q[optionKey(l)]}</span>
                                                {ok && <CheckCircle2 size={16} />}
                                            </div>
                                        );
                                    })}
                                </div>
                            </Card>
                        ))}
                    </div>
                    <Pagination page={data.page} pageSize={data.pageSize} total={data.total} onChange={setPage} />
                </>
            )}

            {/* ---- Formulaire */}
            <Modal open={formOpen} onClose={() => setFormOpen(false)} title={editing ? 'Modifier la question' : 'Nouvelle question'} size="lg"
                footer={<>
                    <Button variant="secondary" onClick={() => setFormOpen(false)}>Annuler</Button>
                    <Button type="submit" form="question-form" loading={saving}>Enregistrer</Button>
                </>}>
                <form id="question-form" onSubmit={submit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <Field label="Pays *">
                            <Select required value={form.countryId || ''} onChange={(e) => setForm({ ...form, countryId: Number(e.target.value) })}>
                                <option value="">— Choisir —</option>
                                {countries.map((c) => <option key={c.id} value={c.id}>{c.flagUrl} {c.name}</option>)}
                            </Select>
                        </Field>
                        <Field label="Type *">
                            <Select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>
                                {types.map((t) => <option key={t} value={t}>{QUESTION_TYPE_LABELS[t] ?? t}</option>)}
                            </Select>
                        </Field>
                        <Field label="Difficulté">
                            <Select value={form.difficulty} onChange={(e) => setForm({ ...form, difficulty: Number(e.target.value) })}>
                                <option value={1}>★ Facile</option>
                                <option value={2}>★★ Moyen</option>
                                <option value={3}>★★★ Difficile</option>
                            </Select>
                        </Field>
                    </div>

                    <Field label="Question *">
                        <TextArea required rows={2} maxLength={500} value={form.text} onChange={(e) => setForm({ ...form, text: e.target.value })}
                            placeholder="Quelle est la capitale de … ?" />
                    </Field>

                    <div>
                        <p className="text-xs font-medium text-slate-300 mb-2">Propositions de réponse — cochez la bonne réponse *</p>
                        <div className="space-y-2">
                            {LETTERS.map((l) => (
                                <label key={l} className={`flex items-center gap-3 p-2 rounded-xl border transition-colors ${form.correctOption === l ? 'border-emerald-500/60 bg-emerald-500/10' : 'border-slate-700'}`}>
                                    <input type="radio" name="correct" checked={form.correctOption === l}
                                        onChange={() => setForm({ ...form, correctOption: l })} className="accent-emerald-500 w-4 h-4" />
                                    <span className="font-bold w-4">{l}</span>
                                    <TextInput required value={form[optionKey(l)]}
                                        onChange={(e) => setForm({ ...form, [optionKey(l)]: e.target.value })} />
                                </label>
                            ))}
                        </div>
                    </div>
                </form>
            </Modal>

            <ConfirmDialog open={!!toDelete} title="Supprimer la question"
                message={<>Supprimer « {toDelete?.text} » ?</>}
                onCancel={() => setToDelete(null)} onConfirm={remove} />
        </div>
    );
}