import { useEffect, useMemo, useState, type FormEvent, type ReactNode } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, BookOpen, Compass, Globe2, Info, Plus, Save, Search, X } from 'lucide-react';
import { adminService, apiError } from '../../services/adminService';
import type { AdminContinent, AdminCountry, CountryOption } from '../../types/admin';
import {
    Button, Card, Field, IconButton, ImageField, Loading, PageHeader, Select, TextArea, TextInput, Toggle,
} from '../../components/admin/AdminUI';
import { useToast } from '../../components/admin/adminUtils';

const emptyCountry: AdminCountry = {
    name: '', code: '', code2: '', capital: '', flagUrl: '', flagImageUrl: '', language: '', currency: '',
    continentId: 0, latitude: null, longitude: null, isActive: true, area: null, population: null,
    localization: '', description: '', culture: '', gastronomy: '', faunaFlora: '', funFacts: [],
};

type Tab = 'general' | 'content' | 'neighbors';

/** Convertit un code ISO2 en emoji drapeau (FR → 🇫🇷). */
function flagEmoji(code2: string) {
    if (!/^[A-Za-z]{2}$/.test(code2)) return '';
    return String.fromCodePoint(...code2.toUpperCase().split('').map((c) => 0x1f1e6 + c.charCodeAt(0) - 65));
}

const numOrNull = (v: string) => (v === '' ? null : Number(v));

export default function AdminCountryForm() {
    const { id } = useParams();
    const isNew = !id || id === 'new';
    const countryId = isNew ? 0 : Number(id);
    const navigate = useNavigate();
    const toast = useToast();

    const [tab, setTab] = useState<Tab>('general');
    const [form, setForm] = useState<AdminCountry | null>(isNew ? emptyCountry : null);
    const [continents, setContinents] = useState<AdminContinent[]>([]);
    const [saving, setSaving] = useState(false);

    // Voisins
    const [allCountries, setAllCountries] = useState<CountryOption[]>([]);
    const [neighborIds, setNeighborIds] = useState<number[]>([]);
    const [neighborSearch, setNeighborSearch] = useState('');
    const [symmetric, setSymmetric] = useState(true);
    const [savingNeighbors, setSavingNeighbors] = useState(false);

    useEffect(() => {
        adminService.getContinents().then((c) => {
            setContinents(c);
            if (isNew) setForm((f) => (f && !f.continentId && c[0] ? { ...f, continentId: c[0].id } : f));
        });
        adminService.getCountryOptions().then(setAllCountries).catch(() => { });

        if (!isNew) {
            adminService.getCountry(countryId)
                .then(setForm)
                .catch((e) => { toast.error(apiError(e)); navigate('/admin/countries'); });
            adminService.getNeighbors(countryId).then((n) => setNeighborIds(n.map((x) => x.id))).catch(() => { });
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [id]);

    const set = <K extends keyof AdminCountry>(k: K, v: AdminCountry[K]) => setForm((f) => (f ? { ...f, [k]: v } : f));

    const submit = async (e: FormEvent) => {
        e.preventDefault();
        if (!form) return;
        setSaving(true);
        try {
            const payload = { ...form, flagUrl: form.flagUrl || flagEmoji(form.code2) };
            if (isNew) {
                const { id: newId } = await adminService.createCountry(payload);
                toast.success('Pays créé. Vous pouvez maintenant définir ses voisins.');
                navigate(`/admin/countries/${newId}`, { replace: true });
            } else {
                await adminService.updateCountry(countryId, payload);
                toast.success('Pays enregistré.');
            }
        } catch (err) {
            toast.error(apiError(err));
        } finally {
            setSaving(false);
        }
    };

    const saveNeighbors = async () => {
        setSavingNeighbors(true);
        try {
            await adminService.setNeighbors(countryId, neighborIds, symmetric);
            toast.success('Voisins enregistrés.');
        } catch (err) {
            toast.error(apiError(err));
        } finally {
            setSavingNeighbors(false);
        }
    };

    const neighborCandidates = useMemo(() => {
        const s = neighborSearch.trim().toLowerCase();
        return allCountries
            .filter((c) => c.id !== countryId && !neighborIds.includes(c.id))
            .filter((c) => !s || c.name.toLowerCase().includes(s) || c.code.toLowerCase().includes(s));
    }, [allCountries, neighborIds, neighborSearch, countryId]);

    if (!form) return <Loading />;

    const tabs: { key: Tab; label: string; icon: ReactNode; disabled?: boolean }[] = [
        { key: 'general', label: 'Informations générales', icon: <Info size={16} /> },
        { key: 'content', label: 'Contenu éducatif', icon: <BookOpen size={16} /> },
        { key: 'neighbors', label: 'Pays voisins', icon: <Compass size={16} />, disabled: isNew },
    ];

    return (
        <div>
            <Link to="/admin/countries" className="inline-flex items-center gap-1 text-sm text-slate-400 hover:text-white mb-4">
                <ArrowLeft size={16} /> Retour aux pays
            </Link>

            <PageHeader
                title={isNew ? 'Nouveau pays' : `${form.flagUrl ?? ''} ${form.name}`}
                icon={<Globe2 />}
                actions={tab !== 'neighbors' && (
                    <Button type="submit" form="country-form" loading={saving}><Save size={16} /> Enregistrer</Button>
                )}
            />

            <div className="flex flex-wrap gap-2 mb-4">
                {tabs.map((t) => (
                    <button key={t.key} type="button" disabled={t.disabled} onClick={() => setTab(t.key)}
                        title={t.disabled ? "Enregistrez d'abord le pays" : undefined}
                        className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-colors disabled:opacity-40 disabled:cursor-not-allowed ${tab === t.key ? 'bg-indigo-600 text-white' : 'bg-slate-800/60 text-slate-300 hover:bg-slate-700'}`}>
                        {t.icon} {t.label}
                    </button>
                ))}
            </div>

            <form id="country-form" onSubmit={submit}>
                {/* ======== Onglet 1 : Infos générales (A04) ======== */}
                <Card className={tab === 'general' ? 'space-y-4' : 'hidden'}>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <Field label="Nom *"><TextInput required value={form.name} onChange={(e) => set('name', e.target.value)} /></Field>
                        <Field label="Code ISO3 *" hint="Ex : FRA"><TextInput required minLength={3} maxLength={3} value={form.code}
                            onChange={(e) => set('code', e.target.value.toUpperCase())} /></Field>
                        <Field label="Code ISO2 *" hint="Ex : FR (sert au drapeau)"><TextInput required minLength={2} maxLength={2} value={form.code2}
                            onChange={(e) => set('code2', e.target.value.toUpperCase())} /></Field>

                        <Field label="Continent *">
                            <Select required value={form.continentId || ''} onChange={(e) => set('continentId', Number(e.target.value))}>
                                <option value="">— Choisir —</option>
                                {continents.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                            </Select>
                        </Field>
                        <Field label="Capitale"><TextInput value={form.capital ?? ''} onChange={(e) => set('capital', e.target.value)} /></Field>
                        <Field label="Langue(s)"><TextInput value={form.language ?? ''} onChange={(e) => set('language', e.target.value)} /></Field>

                        <Field label="Monnaie"><TextInput value={form.currency ?? ''} onChange={(e) => set('currency', e.target.value)} /></Field>
                        <Field label="Superficie (km²)"><TextInput type="number" min={0} value={form.area ?? ''} onChange={(e) => set('area', numOrNull(e.target.value))} /></Field>
                        <Field label="Population"><TextInput type="number" min={0} value={form.population ?? ''} onChange={(e) => set('population', numOrNull(e.target.value))} /></Field>

                        <Field label="Localisation" hint="Ex : Europe de l'Ouest"><TextInput value={form.localization ?? ''} onChange={(e) => set('localization', e.target.value)} /></Field>
                        <Field label="Latitude"><TextInput type="number" step="any" min={-90} max={90} value={form.latitude ?? ''} onChange={(e) => set('latitude', numOrNull(e.target.value))} /></Field>
                        <Field label="Longitude"><TextInput type="number" step="any" min={-180} max={180} value={form.longitude ?? ''} onChange={(e) => set('longitude', numOrNull(e.target.value))} /></Field>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
                        <Field label="Drapeau emoji" hint="Généré automatiquement depuis l'ISO2 si vide">
                            <div className="flex gap-2">
                                <TextInput value={form.flagUrl ?? ''} onChange={(e) => set('flagUrl', e.target.value)} placeholder={flagEmoji(form.code2)} />
                                <Button type="button" variant="secondary" onClick={() => set('flagUrl', flagEmoji(form.code2))}>Auto</Button>
                            </div>
                        </Field>
                        <div className="md:col-span-2">
                            <ImageField label="Image du drapeau (vide = flagcdn.com automatique)" folder="flags"
                                value={form.flagImageUrl} onChange={(url) => set('flagImageUrl', url)} />
                        </div>
                    </div>

                    <Toggle checked={form.isActive} onChange={(v) => set('isActive', v)} label="Pays actif (visible sur la carte des enfants)" />
                </Card>

                {/* ======== Onglet 2 : Contenu éducatif (A10) ======== */}
                <Card className={tab === 'content' ? 'space-y-4' : 'hidden'}>
                    <Field label="Description générale"><TextArea rows={4} value={form.description ?? ''} onChange={(e) => set('description', e.target.value)} /></Field>
                    <Field label="🎭 Culture & traditions"><TextArea rows={4} value={form.culture ?? ''} onChange={(e) => set('culture', e.target.value)} /></Field>
                    <Field label="🍽️ Gastronomie"><TextArea rows={3} value={form.gastronomy ?? ''} onChange={(e) => set('gastronomy', e.target.value)} /></Field>
                    <Field label="🦁 Faune & flore"><TextArea rows={3} value={form.faunaFlora ?? ''} onChange={(e) => set('faunaFlora', e.target.value)} /></Field>

                    <div>
                        <p className="text-xs font-medium text-slate-300 mb-2">💡 Le savais-tu ? (anecdotes)</p>
                        <div className="space-y-2">
                            {form.funFacts.map((fact, i) => (
                                <div key={i} className="flex gap-2">
                                    <TextInput value={fact} onChange={(e) => set('funFacts', form.funFacts.map((f, j) => (j === i ? e.target.value : f)))} />
                                    <IconButton title="Retirer" tone="red" onClick={() => set('funFacts', form.funFacts.filter((_, j) => j !== i))}><X size={16} /></IconButton>
                                </div>
                            ))}
                            <Button type="button" variant="secondary" onClick={() => set('funFacts', [...form.funFacts, ''])}>
                                <Plus size={16} /> Ajouter une anecdote
                            </Button>
                        </div>
                    </div>
                </Card>
            </form>

            {/* ======== Onglet 3 : Voisins (A05) ======== */}
            {tab === 'neighbors' && !isNew && (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                    <Card>
                        <h2 className="font-semibold mb-1">Voisins actuels ({neighborIds.length})</h2>
                        <p className="text-xs text-slate-500 mb-3">L'enfant pourra débloquer ces pays depuis {form.name}.</p>
                        <div className="flex flex-wrap gap-2 mb-4 min-h-[40px]">
                            {neighborIds.length === 0 && <span className="text-sm text-slate-500">Aucun voisin.</span>}
                            {neighborIds.map((nid) => {
                                const c = allCountries.find((x) => x.id === nid);
                                return (
                                    <span key={nid} className="inline-flex items-center gap-1 pl-3 pr-1 py-1 rounded-full bg-cyan-500/15 text-cyan-200 text-sm">
                                        <span className="emoji">{c?.flagUrl}</span> {c?.name ?? `#${nid}`}
                                        <button type="button" onClick={() => setNeighborIds(neighborIds.filter((x) => x !== nid))}
                                            className="p-1 rounded-full hover:bg-cyan-500/30" aria-label="Retirer"><X size={14} /></button>
                                    </span>
                                );
                            })}
                        </div>
                        <Toggle checked={symmetric} onChange={setSymmetric} label="Relation réciproque (A voisin de B ⇔ B voisin de A)" />
                        <div className="mt-4">
                            <Button onClick={saveNeighbors} loading={savingNeighbors}><Save size={16} /> Enregistrer les voisins</Button>
                        </div>
                    </Card>

                    <Card>
                        <h2 className="font-semibold mb-3">Ajouter un voisin</h2>
                        <div className="relative mb-3">
                            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                            <TextInput className="pl-9" placeholder="Rechercher un pays…" value={neighborSearch} onChange={(e) => setNeighborSearch(e.target.value)} />
                        </div>
                        <ul className="max-h-80 overflow-y-auto space-y-1">
                            {neighborCandidates.map((c) => (
                                <li key={c.id}>
                                    <button type="button" onClick={() => setNeighborIds([...neighborIds, c.id])}
                                        className="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-left hover:bg-slate-800/60">
                                        <span className="emoji text-xl">{c.flagUrl}</span>
                                        <span className="flex-1">{c.name}</span>
                                        <Plus size={16} className="text-slate-500" />
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </Card>
                </div>
            )}
        </div>
    );
}