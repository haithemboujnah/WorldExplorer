import { createContext, useContext } from 'react';

// Helpers partagés de l'espace admin (séparés des composants pour le Fast Refresh de Vite)

export type ToastKind = 'success' | 'error';

export const ToastContext = createContext<(kind: ToastKind, text: string) => void>(() => { });

export function useToast() {
    const push = useContext(ToastContext);
    return {
        success: (text: string) => push('success', text),
        error: (text: string) => push('error', text),
    };
}

export function rarityTone(rarity: string) {
    return ({ Common: 'slate', Rare: 'cyan', Epic: 'violet', Legendary: 'amber' } as const)[rarity as 'Common'] ?? 'slate';
}

export function formatDate(d?: string | null, withTime = false) {
    if (!d) return '—';
    const date = new Date(d.endsWith('Z') || d.includes('+') ? d : d + 'Z'); // dates UTC du backend
    return withTime
        ? date.toLocaleString('fr-FR', { dateStyle: 'short', timeStyle: 'short' })
        : date.toLocaleDateString('fr-FR');
}