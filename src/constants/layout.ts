export const spacing = {
  marginPage: 20, // 1.25rem
  gutterCard: 16, // 1rem
  stackSm: 8, // 0.5rem
  stackMd: 16, // 1rem
  stackLg: 24, // 1.5rem
  headerHeight: 160,
  tabBarHeight: 70,
} as const;

export const radius = {
  sm: 4,
  md: 8,
  lg: 12,
  xl: 16,
  full: 9999,
} as const;

export type FontFamily = 'Inter';

export const typography = {
  headlineLgMobile: { size: 22, weight: '700' as const, lineHeight: 28 },
  headlineMd: { size: 20, weight: '600' as const, lineHeight: 28 },
  titleLg: { size: 18, weight: '600' as const, lineHeight: 24 },
  bodyLg: { size: 16, weight: '400' as const, lineHeight: 24 },
  bodyMd: { size: 14, weight: '400' as const, lineHeight: 20 },
  labelLg: { size: 14, weight: '600' as const, lineHeight: 20 },
  labelMd: { size: 12, weight: '500' as const, lineHeight: 16 },
} as const;

export const fontName: FontFamily = 'Inter';