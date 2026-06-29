import { colors, chartPalette } from '../constants/colors';

export interface Theme {
  mode: 'light' | 'dark';
  surfaceBackground: string;
  surfaceCard: string;
  surfaceContainerLow: string;
  surfaceContainer: string;
  surfaceContainerHigh: string;
  onSurface: string;
  onSurfaceVariant: string;
  textPrimary: string;
  textSecondary: string;
  outline: string;
  outlineVariant: string;
  primary: string;
  onPrimary: string;
  primaryContainer: string;
  onPrimaryContainer: string;
  inversePrimary: string;
  secondary: string;
  onSecondary: string;
  error: string;
  onError: string;
  errorContainer: string;
  onErrorContainer: string;
  cardShadow: string;
  chartColors: string[];
}

export const lightTheme: Theme = {
  mode: 'light',
  surfaceBackground: colors.surfaceBackground,
  surfaceCard: colors.surfaceCard,
  surfaceContainerLow: colors.surfaceContainerLow,
  surfaceContainer: colors.surfaceContainer,
  surfaceContainerHigh: colors.surfaceContainerHigh,
  onSurface: colors.onSurface,
  onSurfaceVariant: colors.onSurfaceVariant,
  textPrimary: colors.textPrimary,
  textSecondary: colors.textSecondary,
  outline: colors.outline,
  outlineVariant: colors.outlineVariant,
  primary: colors.primary,
  onPrimary: colors.onPrimary,
  primaryContainer: colors.primaryContainer,
  onPrimaryContainer: colors.onPrimaryContainer,
  inversePrimary: colors.inversePrimary,
  secondary: colors.secondary,
  onSecondary: colors.onSecondary,
  error: colors.error,
  onError: colors.onError,
  errorContainer: colors.errorContainer,
  onErrorContainer: colors.onErrorContainer,
  cardShadow: '#0000000D', // 5% black, blur ~10 y4
  chartColors: chartPalette,
};

export const darkTheme: Theme = {
  mode: 'dark',
  surfaceBackground: '#101010',
  surfaceCard: '#2f3131', // inverse-surface
  surfaceContainerLow: '#3a3c3c',
  surfaceContainer: '#454652', // on-surface-variant
  surfaceContainerHigh: '#54565f',
  onSurface: '#f1f0f0', // inverse-on-surface
  onSurfaceVariant: '#c5c5d4', // outline-variant
  textPrimary: '#f1f0f0',
  textSecondary: '#c5c5d4',
  outline: '#8e9099',
  outlineVariant: '#454652',
  primary: '#bac3ff', // inverse-primary
  onPrimary: '#1a1c1c',
  primaryContainer: '#4355b9',
  onPrimaryContainer: '#dee0ff',
  inversePrimary: '#24389c',
  secondary: '#78dc77',
  onSecondary: '#002204',
  error: '#ffb4ab',
  onError: '#690005',
  errorContainer: '#93000a',
  onErrorContainer: '#ffdad6',
  cardShadow: '#00000066',
  chartColors: [colors.chartBlue, colors.chartGreen, colors.chartRed, colors.chartOrange],
};