export const CONTINENT_COLORS: Record<string, { base: string; hover: string; glow: string }> = {
  Europe:          { base: '#8B5CF6', hover: '#A78BFA', glow: 'rgba(139, 92, 246, 0.5)' },
  Afrique:         { base: '#F59E0B', hover: '#FBBF24', glow: 'rgba(245, 158, 11, 0.5)' },
  Asie:            { base: '#EC4899', hover: '#F472B6', glow: 'rgba(236, 72, 153, 0.5)' },
  'Amérique du Nord': { base: '#06B6D4', hover: '#22D3EE', glow: 'rgba(6, 182, 212, 0.5)' },
  'Amérique du Sud': { base: '#10B981', hover: '#34D399', glow: 'rgba(16, 185, 129, 0.5)' },
  Océanie:         { base: '#F43F5E', hover: '#FB7185', glow: 'rgba(244, 63, 94, 0.5)' },
  Default:         { base: '#64748B', hover: '#94A3B8', glow: 'rgba(100, 116, 139, 0.5)' },
};

export function getContinentColor(name: string) {
  return CONTINENT_COLORS[name] ?? CONTINENT_COLORS.Default;
}