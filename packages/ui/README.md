# @backlayr/ui

Shared component library for the Backlayr monorepo. All components consume tokens from `@backlayr/tokens` and output Tailwind utility classes — the consuming app must include this package in its Tailwind `content` paths.

## Components

| Component | Description |
|-----------|-------------|
| `Button` | CTA and action button. Variants: `primary`, `secondary`, `ghost`. Renders as `<a>` when `href` is provided. |
| `Card` | Panel container with brand border. Padding: `sm`, `md`, `lg`. |
| `Nav` | Sticky site nav with desktop links and mobile hamburger. Client component. |
| `Eyebrow` | Small uppercase mono label above headings. |
| `Pill` | Badge/tag. Variants: `default`, `lime`, `outline`. |
| `Section` | Page section wrapper with consistent vertical padding and max-width container. |
| `Footer` | Site footer with link list and copyright. |

## Usage

```tsx
import { Button, Card, Eyebrow, Section } from '@backlayr/ui';

export default function Example() {
  return (
    <Section id="hero">
      <Eyebrow>Build layer</Eyebrow>
      <h1>The build layer behind your brand.</h1>
      <Card padding="lg">
        <p>Content goes here.</p>
      </Card>
      <Button variant="primary" href="/start">Get started</Button>
      <Button variant="secondary" href="/docs">Read the docs</Button>
    </Section>
  );
}
```

## Tailwind Content Path

Add this to every app's `tailwind.config.ts` so component classes are not purged:

```ts
content: [
  './app/**/*.{ts,tsx}',
  '../../packages/ui/src/**/*.{ts,tsx}',
],
```
