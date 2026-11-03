# Design system

The design source of truth is the original Framer site. Tokens live in `src/app/globals.css` (`@theme`) and are exposed as Tailwind utilities (e.g. `bg-surface`, `text-fg-soft`, `border-border`, `bg-brand`).

## Colour

| Token                    | Value                     | Use                          |
| ------------------------ | ------------------------- | ---------------------------- |
| `bg`                     | `#000000`                 | Page background              |
| `surface`                | `#0D0D0D`                 | Cards, secondary buttons     |
| `surface-translucent`    | `#0D0D0DCC`               | Gradient end stops           |
| `surface-deep`           | `#0A0A0A`                 | Deep panels                  |
| `border`                 | `#222222`                 | 1px card and section borders |
| `border-soft` / `-faint` | `#FFFFFF1A` / `#FFFFFF0D` | Subtle dividers              |
| `fg`                     | `#FFFFFF`                 | Primary text                 |
| `fg-strong`              | `#FFFFFFE6`               | Nav links, strong secondary  |
| `fg-soft`                | `#FFFFFFBF`               | Body and secondary text      |
| `muted` / `subtle`       | `#999999` / `#CCCCCC`     | Muted text                   |
| `brand`                  | `#814AC8`                 | Primary buttons, glows       |
| `accent`                 | `#DF7AFE`                 | Highlights, gradients        |

Gradient utilities: `glow-bottom` (card bottom glow), `glow-corner`, `glow-diagonal`, `text-gradient-brand`.

## Typography

Figtree (via `next/font/google`, `--font-figtree`). Headings use weight 500 with tight tracking (`-0.03em`).

| Role       | Mobile | Tablet  | Desktop |
| ---------- | ------ | ------- | ------- |
| Hero H1    | 40px   | 56px    | 70px    |
| Section H2 | 28px   | 40px    | 50px    |
| Body       | 16px   | 16–18px | 16–18px |
| Badge      | 14px   | 14px    | 14px    |

## Shape

- Radius: `rounded-card` 8px, `rounded-icon` 4px, `rounded-panel` 12px.
- Cards: 1px `border` with a `surface` fill or a glow gradient.
- Button shadow: `shadow-button`.

## Breakpoints

Tailwind defaults: `sm` 640, `md` 768, `lg` 1024, `xl` 1280. Framer used 810 and 1200. The nav switches to the mobile menu below `md`.

## Motion

- Primary buttons use the **rolling text** hover (`RollingLabel`).
- Sections fade up on appear (`animate-fade-up`; Motion is used for more complex sequences).
- The hero uses a canvas `Starfield` and blurred `GlowOrbs`.
- All motion respects `prefers-reduced-motion`.
