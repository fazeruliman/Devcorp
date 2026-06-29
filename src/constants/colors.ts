export const colors = {
  // Surfaces (light)
  surface: '#faf9f9',
  surfaceDim: '#dadada',
  surfaceBright: '#faf9f9',
  surfaceContainerLowest: '#ffffff',
  surfaceContainerLow: '#f4f3f3',
  surfaceContainer: '#efeeed',
  surfaceContainerHigh: '#e9e8e8',
  surfaceContainerHighest: '#e3e2e2',
  surfaceBackground: '#f8f9fa',
  surfaceCard: '#ffffff',
  surfaceVariant: '#e3e2e2',

  // On surfaces
  onSurface: '#1a1c1c',
  onSurfaceVariant: '#454652',
  textPrimary: '#212121',
  textSecondary: '#757575',

  // Outlines
  outline: '#757684',
  outlineVariant: '#c5c5d4',

  // Primary (DevCorp Blue)
  primary: '#24389c',
  onPrimary: '#ffffff',
  primaryContainer: '#3f51b5',
  onPrimaryContainer: '#cacfff',
  inversePrimary: '#bac3ff',

  // Secondary
  secondary: '#006e1c',
  onSecondary: '#ffffff',
  secondaryContainer: '#91f78e',
  onSecondaryContainer: '#00731e',

  // Tertiary / Error
  tertiary: '#8c0005',
  error: '#ba1a1a',
  onError: '#ffffff',
  errorContainer: '#ffdad6',
  onErrorContainer: '#93000a',

  // Charts
  chartBlue: '#3f51b5',
  chartGreen: '#4caf50',
  chartRed: '#f44336',
  chartOrange: '#ff9800',
} as const;

export const chartPalette = [
  colors.chartBlue,
  colors.chartGreen,
  colors.chartRed,
  colors.chartOrange,
];

export type AppColors = typeof colors;