# @backlayr/tokens

Design token package for the Backlayr monorepo. Single source of truth for brand colors, typography, and the Tailwind preset.

## Usage

```ts
import { colors, fonts, tailwindPreset } from '@backlayr/tokens';

// Use raw token values in non-Tailwind contexts
const brandLime = colors.lime; // '#C6FB3A'
const displayFont = fonts.display; // 'Archivo, sans-serif'
```

## Tailwind Integration

In your app's `tailwind.config.ts`:

```ts
import { tailwindPreset } from '@backlayr/tokens';
import type { Config } from 'tailwindcss';

const config: Config = {
  presets: [tailwindPreset],
  content: ['./app/**/*.{ts,tsx}'],
};

export default config;
```

This exposes all brand tokens as Tailwind utilities:

| Token | Tailwind class examples |
|-------|------------------------|
| `#C6FB3A` | `bg-lime`, `text-lime`, `border-lime` |
| `#0A0C0A` | `bg-nearBlack`, `text-nearBlack` |
| `#12150F` | `bg-panel` |
| `#EEF1E8` | `text-offWhite`, `bg-offWhite` |
| `#9BBF2E` | `border-mutedLime`, `text-mutedLime` |
| Archivo | `font-display` |
| Inter | `font-body`, `font-sans` |
| JetBrains Mono | `font-mono` |

## Brand Rules

- NEVER use lime text on a white background — lime is accent-only on dark surfaces.
- Off-white (`#EEF1E8`) is the primary text color on dark panels.
- Muted-lime (`#9BBF2E`) is for dividers, borders, and secondary labels only.
