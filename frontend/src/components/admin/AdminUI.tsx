import {
    useCallback, useRef, useState, type ButtonHTMLAttributes,
    type InputHTMLAttributes, type ReactNode, type SelectHTMLAttributes, type TextareaHTMLAttributes,
} from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AlertTriangle, CheckCircle2, ChevronLeft, ChevronRight, Loader2, Upload, X, XCircle } from 'lucide-react';
import { adminService, apiError } from '../../services/adminService';
import { ToastContext, useToast, type ToastKind } from './adminUtils';

// =====================================================
// Toasts (notifications)
// =====================================================
interface ToastItem { id: number; kind: ToastKind; text: string }

export function ToastProvider({ children }: { children: ReactNode }) {
    const [toasts, setToasts] = useState<ToastItem[]>([]);
    const nextId = useRef(1);

    const push = useCallback((kind: ToastKind, text: string) => {
        const id = nextId.current++;
        setToasts((t) => [...t, { id, kind, text }]);
        setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3500);
    }, []);

    return (
        <ToastContext.Provider value={push}>
            {children}
            <div className="fixed bottom-4 right-4 z-[100] flex flex-col gap-2">
                <AnimatePresence>
                    {toasts.map((t) => (
                        <motion.div
                            key={t.id}
                            initial={{ opacity: 0, x: 40 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 40 }}
                            className={`flex items-center gap-2 px-4 py-3 rounded-xl shadow-lg text-sm font-medium border ${t.kind === 'success'
                                    ? 'bg-emerald-950/90 border-emerald-700 text-emerald-200'
                                    : 'bg-rose-950/90 border-rose-700 text-rose-200'
                                }`}
                        >
                            {t.kind === 'success' ? <CheckCircle2 size={18} /> : <XCircle size={18} />}
                            {t.text}
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>
        </ToastContext.Provider>
    );
}

// =====================================================
// Mise en page
// =====================================================
export function PageHeader({ title, subtitle, icon, actions }: {
    title: string; subtitle?: string; icon?: ReactNode; actions?: ReactNode;
}) {
    return (
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-3">
                {icon && <div className="p-2.5 rounded-xl bg-indigo-500/15 text-indigo-300">{icon}</div>}
                <div>
                    <h1 className="text-2xl font-bold text-white">{title}</h1>
                    {subtitle && <p className="text-sm text-slate-400">{subtitle}</p>}
                </div>
            </div>
            {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
        </div>
    );
}

export function Card({ children, className = '' }: { children: ReactNode; className?: string }) {
    return <div className={`glass-card rounded-2xl p-5 ${className}`}>{children}</div>;
}

export function StatCard({ label, value, icon, hint, color = 'indigo' }: {
    label: string; value: ReactNode; icon: ReactNode; hint?: string;
    color?: 'indigo' | 'cyan' | 'amber' | 'emerald' | 'pink' | 'violet';
}) {
    const colors: Record<string, string> = {
        indigo: 'bg-indigo-500/15 text-indigo-300',
        cyan: 'bg-cyan-500/15 text-cyan-300',
        amber: 'bg-amber-500/15 text-amber-300',
        emerald: 'bg-emerald-500/15 text-emerald-300',
        pink: 'bg-pink-500/15 text-pink-300',
        violet: 'bg-violet-500/15 text-violet-300',
    };
    return (
        <Card className="flex items-center gap-4">
            <div className={`p-3 rounded-xl ${colors[color]}`}>{icon}</div>
            <div className="min-w-0">
                <p className="text-xs uppercase tracking-wide text-slate-400">{label}</p>
                <p className="text-2xl font-bold text-white">{value}</p>
                {hint && <p className="text-xs text-slate-500 truncate">{hint}</p>}
            </div>
        </Card>
    );
}

export function Pill({ children, tone = 'slate' }: {
    children: ReactNode; tone?: 'slate' | 'green' | 'red' | 'amber' | 'indigo' | 'violet' | 'cyan';
}) {
    const tones: Record<string, string> = {
        slate: 'bg-slate-700/50 text-slate-300',
        green: 'bg-emerald-500/15 text-emerald-300',
        red: 'bg-rose-500/15 text-rose-300',
        amber: 'bg-amber-500/15 text-amber-300',
        indigo: 'bg-indigo-500/15 text-indigo-300',
        violet: 'bg-violet-500/15 text-violet-300',
        cyan: 'bg-cyan-500/15 text-cyan-300',
    };
    return <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${tones[tone]}`}>{children}</span>;
}

export function Loading({ text = 'Chargement…' }: { text?: string }) {
    return (
        <div className="flex items-center justify-center gap-2 py-16 text-slate-400">
            <Loader2 className="animate-spin" size={20} /> {text}
        </div>
    );
}

export function EmptyState({ text }: { text: string }) {
    return <div className="py-12 text-center text-slate-500">{text}</div>;
}

// =====================================================
// Boutons
// =====================================================
export function Button({
    children, variant = 'primary', loading, className = '', ...props
}: {
    children: ReactNode; variant?: 'primary' | 'secondary' | 'danger' | 'ghost'; loading?: boolean;
} & ButtonHTMLAttributes<HTMLButtonElement>) {
    const variants: Record<string, string> = {
        primary: 'bg-gradient-to-r from-indigo-600 to-cyan-600 hover:from-indigo-500 hover:to-cyan-500 text-white',
        secondary: 'bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700',
        danger: 'bg-rose-600 hover:bg-rose-500 text-white',
        ghost: 'hover:bg-slate-800 text-slate-300',
    };
    return (
        <button
            {...props}
            disabled={props.disabled || loading}
            className={`inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${variants[variant]} ${className}`}
        >
            {loading && <Loader2 size={16} className="animate-spin" />}
            {children}
        </button>
    );
}

export function IconButton({ title, onClick, children, tone = 'slate' }: {
    title: string; onClick: () => void; children: ReactNode; tone?: 'slate' | 'red' | 'indigo' | 'amber' | 'green';
}) {
    const tones: Record<string, string> = {
        slate: 'text-slate-400 hover:text-white hover:bg-slate-700/60',
        red: 'text-rose-400 hover:text-rose-300 hover:bg-rose-500/10',
        indigo: 'text-indigo-400 hover:text-indigo-300 hover:bg-indigo-500/10',
        amber: 'text-amber-400 hover:text-amber-300 hover:bg-amber-500/10',
        green: 'text-emerald-400 hover:text-emerald-300 hover:bg-emerald-500/10',
    };
    return (
        <button type="button" title={title} aria-label={title} onClick={onClick}
            className={`p-2 rounded-lg transition-colors ${tones[tone]}`}>
            {children}
        </button>
    );
}

// =====================================================
// Champs de formulaire
// =====================================================
const baseInputCls =
    'px-3 py-2 rounded-xl bg-slate-800/60 border border-slate-700 text-white placeholder-slate-500 outline-none input-glow text-sm';

/** Pleine largeur par défaut, sauf si une largeur (w-…) est passée dans className. */
const inputCls = (extra = '') => `${/(^|\s)w-/.test(extra) ? '' : 'w-full'} ${baseInputCls} ${extra}`;

export function Field({ label, children, hint, className = '' }: {
    label: string; children: ReactNode; hint?: string; className?: string;
}) {
    return (
        <label className={`block ${className}`}>
            <span className="block text-xs font-medium text-slate-300 mb-1">{label}</span>
            {children}
            {hint && <span className="block text-xs text-slate-500 mt-1">{hint}</span>}
        </label>
    );
}

export function TextInput(props: InputHTMLAttributes<HTMLInputElement>) {
    return <input {...props} className={inputCls(props.className)} />;
}

export function TextArea(props: TextareaHTMLAttributes<HTMLTextAreaElement>) {
    return <textarea rows={3} {...props} className={`${inputCls(props.className)} resize-y`} />;
}

export function Select(props: SelectHTMLAttributes<HTMLSelectElement>) {
    return <select {...props} className={inputCls(props.className)} />;
}

export function Toggle({ checked, onChange, label }: { checked: boolean; onChange: (v: boolean) => void; label: string }) {
    return (
        <button type="button" onClick={() => onChange(!checked)} className="flex items-center gap-3 text-sm text-slate-300">
            <span className={`relative w-10 h-6 rounded-full transition-colors ${checked ? 'bg-emerald-500' : 'bg-slate-600'}`}>
                <span className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all ${checked ? 'left-5' : 'left-1'}`} />
            </span>
            {label}
        </button>
    );
}

/** Champ URL d'image + bouton d'upload + aperçu (A10). */
export function ImageField({ label, value, onChange, folder }: {
    label: string; value?: string | null; onChange: (url: string) => void; folder: string;
}) {
    const [uploading, setUploading] = useState(false);
    const inputRef = useRef<HTMLInputElement>(null);
    const toast = useToast();

    const handleFile = async (file?: File) => {
        if (!file) return;
        setUploading(true);
        try {
            const url = await adminService.uploadImage(file, folder);
            onChange(url);
            toast.success('Image envoyée.');
        } catch (err) {
            toast.error(apiError(err, "Échec de l'upload."));
        } finally {
            setUploading(false);
            if (inputRef.current) inputRef.current.value = '';
        }
    };

    return (
        <Field label={label}>
            <div className="flex gap-2 items-start">
                <div className="flex-1">
                    <TextInput value={value ?? ''} onChange={(e) => onChange(e.target.value)} placeholder="https://… ou uploader une image" />
                </div>
                <input ref={inputRef} type="file" accept="image/*" hidden onChange={(e) => handleFile(e.target.files?.[0])} />
                <Button type="button" variant="secondary" loading={uploading} onClick={() => inputRef.current?.click()}>
                    <Upload size={16} /> Upload
                </Button>
                {value && (
                    <img src={value} alt="aperçu" className="w-10 h-10 object-cover rounded-lg border border-slate-700 bg-slate-800"
                        onError={(e) => ((e.target as HTMLImageElement).style.display = 'none')} />
                )}
            </div>
        </Field>
    );
}

// =====================================================
// Modale + confirmation
// =====================================================
export function Modal({ open, onClose, title, children, footer, size = 'md' }: {
    open: boolean; onClose: () => void; title: string; children: ReactNode; footer?: ReactNode;
    size?: 'sm' | 'md' | 'lg' | 'xl';
}) {
    const widths = { sm: 'max-w-md', md: 'max-w-xl', lg: 'max-w-3xl', xl: 'max-w-5xl' };
    return (
        <AnimatePresence>
            {open && (
                <motion.div
                    className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                    onMouseDown={(e) => e.target === e.currentTarget && onClose()}
                >
                    <motion.div
                        initial={{ scale: 0.95, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.95, y: 20 }}
                        className={`w-full ${widths[size]} max-h-[90vh] flex flex-col rounded-2xl bg-slate-900 border border-slate-700 shadow-2xl`}
                    >
                        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-800">
                            <h2 className="text-lg font-bold text-white">{title}</h2>
                            <IconButton title="Fermer" onClick={onClose}><X size={18} /></IconButton>
                        </div>
                        <div className="px-5 py-4 overflow-y-auto">{children}</div>
                        {footer && <div className="px-5 py-4 border-t border-slate-800 flex justify-end gap-2">{footer}</div>}
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}

export function ConfirmDialog({ open, title, message, confirmLabel = 'Supprimer', onConfirm, onCancel, loading }: {
    open: boolean; title: string; message: ReactNode; confirmLabel?: string;
    onConfirm: () => void; onCancel: () => void; loading?: boolean;
}) {
    return (
        <Modal open={open} onClose={onCancel} title={title} size="sm"
            footer={<>
                <Button variant="secondary" onClick={onCancel}>Annuler</Button>
                <Button variant="danger" onClick={onConfirm} loading={loading}>{confirmLabel}</Button>
            </>}
        >
            <div className="flex gap-3 text-slate-300">
                <AlertTriangle className="text-amber-400 shrink-0" />
                <div className="text-sm">{message}</div>
            </div>
        </Modal>
    );
}

// =====================================================
// Tableau + pagination
// =====================================================
export function Table({ headers, children }: { headers: ReactNode[]; children: ReactNode }) {
    return (
        <div className="overflow-x-auto rounded-2xl border border-slate-800">
            <table className="w-full text-sm">
                <thead className="bg-slate-900/80 text-slate-400 text-xs uppercase tracking-wide">
                    <tr>{headers.map((h, i) => <th key={i} className="px-4 py-3 text-left font-semibold whitespace-nowrap">{h}</th>)}</tr>
                </thead>
                <tbody className="divide-y divide-slate-800/80">{children}</tbody>
            </table>
        </div>
    );
}

export function Td({ children, className = '' }: { children?: ReactNode; className?: string }) {
    return <td className={`px-4 py-3 text-slate-200 align-middle ${className}`}>{children}</td>;
}

export function Pagination({ page, pageSize, total, onChange }: {
    page: number; pageSize: number; total: number; onChange: (p: number) => void;
}) {
    const pages = Math.max(1, Math.ceil(total / pageSize));
    return (
        <div className="flex items-center justify-between mt-4 text-sm text-slate-400">
            <span>{total} résultat{total > 1 ? 's' : ''}</span>
            <div className="flex items-center gap-2">
                <IconButton title="Page précédente" onClick={() => page > 1 && onChange(page - 1)}><ChevronLeft size={18} /></IconButton>
                <span>Page {page} / {pages}</span>
                <IconButton title="Page suivante" onClick={() => page < pages && onChange(page + 1)}><ChevronRight size={18} /></IconButton>
            </div>
        </div>
    );
}