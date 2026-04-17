// ============================================================
//  Ruknia App — Configuration (v1.7)
//  Google Sheets dynamic news integration
// ============================================================

export const SHEET_ID = '1ZEUqEG_jaNz_gc7dLRyfy6_rNkO0l5esU3MkRXzRorg';

// Google Sheets gviz JSON endpoint (no API key required for public sheets)
export const SHEETS_API_URL = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:json`;

// Fallback: CSV export URL
export const SHEETS_CSV_URL = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/export?format=csv&gid=0`;

export const COLORS = {
  primary:     '#1A1A2E',   // deep navy
  secondary:   '#16213E',
  accent:      '#E94560',   // red-pink accent
  accentSoft:  '#FF6B6B',
  surface:     '#0F3460',
  card:        '#1E2A45',
  cardBorder:  '#2A3A5C',
  text:        '#EAEAEA',
  textMuted:   '#A0AEC0',
  textDark:    '#718096',
  white:       '#FFFFFF',
  black:       '#000000',
  success:     '#48BB78',
  warning:     '#ECC94B',
  skeleton:    '#2A3A5C',
};

export const FONTS = {
  regular: 'System',
  bold:    'System',
};

export const SPACING = {
  xs:  4,
  sm:  8,
  md:  16,
  lg:  24,
  xl:  32,
  xxl: 48,
};

export const RADIUS = {
  sm:  8,
  md:  12,
  lg:  20,
  xl:  30,
  full: 9999,
};
