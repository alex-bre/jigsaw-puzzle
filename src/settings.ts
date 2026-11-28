import type { Language } from './i18n';

export type LanguageSetting = 'auto' | Language;
export type ThemeName = 'felt' | 'wood' | 'night';

export interface Settings {
  language: LanguageSetting;
  sound: boolean;
  vibration: boolean;
  theme: ThemeName;
  /** Pinch / mouse-wheel zoom on the board (helps on small screens). Off: fixed view. */
  zoom: boolean;
}

export interface Theme {
  /** Board background. Mid-dark tones so that both light and dark pieces stand out. */
  board: string;
  tray: string;
  /** Tray while a piece is dragged over it. */
  trayHighlight: string;
  /** UI kit colour variables (see src/ui/kit/kit.css), without the leading "--". */
  ui: Record<string, string>;
}

/** Colour themes. Danger, accent and disabled colours are shared by all of them (kit.css). */
export const THEMES: Record<ThemeName, Theme> = {
  felt: {
    board: '#35514a',
    tray: '#1f332e',
    trayHighlight: '#2e5a4e',
    ui: {
      surface: '#fffaf2',
      'surface-raised': '#ffffff',
      'surface-2': '#f1e9dc',
      text: '#1f2a28',
      'text-muted': '#4d5a57',
      border: '#d6cbb9',
      'border-ledge': '#cdbfa8',
      primary: '#1f6f5c',
      'primary-press': '#175646',
      'primary-ledge': '#134a3c',
      'primary-soft': '#e3f1ec',
      'primary-soft-press': '#cfe6dd',
    },
  },
  wood: {
    board: '#5c4636',
    tray: '#3a2c22',
    trayHighlight: '#6b4f3a',
    ui: {
      surface: '#fdf6ec',
      'surface-raised': '#ffffff',
      'surface-2': '#f0e2cf',
      text: '#2b211a',
      'text-muted': '#5c4d40',
      border: '#dbc7ad',
      'border-ledge': '#cdb594',
      primary: '#8a4b22',
      'primary-press': '#723d1b',
      'primary-ledge': '#5e3216',
      'primary-soft': '#f6e7d8',
      'primary-soft-press': '#ecd5bf',
    },
  },
  night: {
    board: '#2b3542',
    tray: '#1b222c',
    trayHighlight: '#2f4560',
    ui: {
      surface: '#f3f6fa',
      'surface-raised': '#ffffff',
      'surface-2': '#e1e8f0',
      text: '#1c2430',
      'text-muted': '#4a5666',
      border: '#c6d0dc',
      'border-ledge': '#b5c1cf',
      primary: '#2b5d8f',
      'primary-press': '#234c76',
      'primary-ledge': '#1c3d60',
      'primary-soft': '#e2ecf6',
      'primary-soft-press': '#cddcec',
    },
  },
};

export const DEFAULT_SETTINGS: Settings = {
  language: 'auto',
  sound: true,
  vibration: true,
  theme: 'felt',
  zoom: false,
};

/** Reads stored settings, falling back to defaults for anything missing or invalid. */
export function sanitize(data: unknown): Settings {
  const d = (data && typeof data === 'object' ? data : {}) as Partial<
    Record<keyof Settings | 'background', unknown>
  >;
  return {
    language: d.language === 'de' || d.language === 'en' ? d.language : 'auto',
    sound: typeof d.sound === 'boolean' ? d.sound : DEFAULT_SETTINGS.sound,
    vibration: typeof d.vibration === 'boolean' ? d.vibration : DEFAULT_SETTINGS.vibration,
    theme: isThemeName(d.theme)
      ? d.theme
      : // Older versions only stored the board background, with the same names.
        isThemeName(d.background)
        ? d.background
        : DEFAULT_SETTINGS.theme,
    zoom: typeof d.zoom === 'boolean' ? d.zoom : DEFAULT_SETTINGS.zoom,
  };
}

function isThemeName(v: unknown): v is ThemeName {
  return typeof v === 'string' && Object.hasOwn(THEMES, v);
}
