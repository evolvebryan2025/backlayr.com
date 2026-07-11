import { tailwindPreset } from '@backlayr/tokens';
import type { Config } from 'tailwindcss';

const config: Config = {
  presets: [tailwindPreset as unknown as Config],
  content: [
    './app/**/*.{ts,tsx}',
    '../../packages/ui/src/**/*.{ts,tsx}',
  ],
};

export default config;
