/**
 * @backlayr/tokens
 * Single source of truth for all Backlayr design tokens.
 * Import from this package — never hardcode brand values inline.
 */

export const colors = {
  lime: '#C6FB3A',
  nearBlack: '#0A0C0A',
  panel: '#12150F',
  offWhite: '#EEF1E8',
  mutedLime: '#9BBF2E',
} as const;

export type ColorToken = keyof typeof colors;

export const fonts = {
  display: 'Archivo, sans-serif',
  body: 'Inter, sans-serif',
  mono: 'JetBrains Mono, monospace',
} as const;

export type FontToken = keyof typeof fonts;

/**
 * tailwindPreset — drop this into tailwind.config.ts as presets: [tailwindPreset]
 * Exposes all brand tokens as Tailwind utility classes:
 *   bg-lime, text-offWhite, font-display, border-mutedLime, etc.
 */
export const tailwindPreset = {
  theme: {
    colors: {
      transparent: 'transparent',
      current: 'currentColor',
      lime: colors.lime,
      'near-black': colors.nearBlack,
      nearBlack: colors.nearBlack,
      panel: colors.panel,
      'off-white': colors.offWhite,
      offWhite: colors.offWhite,
      'muted-lime': colors.mutedLime,
      mutedLime: colors.mutedLime,
      // Keep white/black available as escape hatches
      white: '#ffffff',
      black: '#000000',
    },
    fontFamily: {
      display: ['Archivo', 'sans-serif'],
      body: ['Inter', 'sans-serif'],
      mono: ['JetBrains Mono', 'monospace'],
      sans: ['Inter', 'sans-serif'],
    },
    extend: {
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
        '30': '7.5rem',
        '34': '8.5rem',
        '88': '22rem',
        '100': '25rem',
        '120': '30rem',
        '144': '36rem',
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
      },
      maxWidth: {
        '8xl': '88rem',
        '9xl': '96rem',
      },
      letterSpacing: {
        widest: '0.2em',
        'ultra-wide': '0.3em',
      },
      lineHeight: {
        tight: '1.1',
        snug: '1.25',
      },
    },
  },
} as const;
