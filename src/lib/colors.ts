// Brand colors - shared across all components
export const COLORS = {
  // Primary brand colors
  gold: '#A89673',
  silver: '#C0C0C0',
  silverDark: '#8A8A8A',

  // Background colors
  black: '#000000',
  darkBg: '#0A0A0A',
  darkCard: '#1A1A1A',
  darkBorder: '#333333',

  // Status colors
  statusActive: '#A89673',
  statusComing: '#C0C0C0',
  statusPending: '#4A4A4A',

  // Glass effect colors
  glass: {
    background: 'rgba(26, 26, 26, 0.7)',
    border: 'rgba(255, 255, 255, 0.08)',
    borderExpanded: 'rgba(168, 150, 115, 0.4)',
    topEdge: 'rgba(255, 255, 255, 0.12)',
    topEdgeGold: 'rgba(168, 150, 115, 0.4)',
    gradientDefault: ['rgba(255, 255, 255, 0.06)', 'rgba(255, 255, 255, 0.02)', 'rgba(0, 0, 0, 0.1)'] as const,
    gradientGold: ['rgba(168, 150, 115, 0.1)', 'rgba(168, 150, 115, 0.03)', 'rgba(0, 0, 0, 0.15)'] as const,
  },
} as const;

export type ColorKey = keyof typeof COLORS;
