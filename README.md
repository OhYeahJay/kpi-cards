# kpi-cards

![license](https://img.shields.io/badge/license-MIT-green) ![react](https://img.shields.io/badge/react-19-blue) ![tailwind](https://img.shields.io/badge/tailwind-v4-06b6d4)

> KPI / stat cards with sparklines for SaaS dashboards. React 19 + Tailwind v4 + Recharts. Copy-paste, no package to install.

<p align="center"><img src="docs/kpi-cards-hero.png" alt="kpi-cards" width="640"></p>

**Live demo →** <https://abstractunit.github.io/kpi-cards/>

## What it does

- Gives a dashboard its top row of numbers: revenue, members, churn, open invoices
- Solves the repeat work around one metric:
  - label, big tabular number, hint line
  - change pill (up / down / flat) with a "vs last month" note
  - small gradient trend line along the bottom edge
  - five color tones, clickable cards with an active ring
  - phone-friendly layout, reduced-motion support, light and dark
- You own the code: copy `src/` into your app and edit it
- Data stays yours: you pass the numbers, the cards never fetch anything

## What's inside

| Component | What |
|---|---|
| `StatCard` | Label, number, hint · delta pill (up/down/flat) · sparkline · 5 tones · clickable + active ring |
| `Kpi` | Responsive wrapper: note chip beside the label on wide screens, line under the number on phones |
| `Sparkline` | Gradient area trend line, respects reduced motion |
| Sparkline KPI | A design variant in `demo/SparkVariants.tsx` |

## Quick start (5 steps)

1. Have a React 19 + Tailwind v4 app (Vite or Next.js)
2. Install: `npm install recharts lucide-react clsx tailwind-merge`
3. Copy this repo's `src/` folder into your app, e.g. as `src/kpi-cards/`
4. Load the design tokens once, in your global CSS:
   - new app: `import "./kpi-cards/tokens.css"`
   - existing Tailwind app: see [Existing Tailwind app](docs/INTEGRATION.md#option-b-an-app-that-already-has-tailwind)
5. Render cards:

```tsx
// A row of cards: plain, with a change pill, and with a trend line.
import { StatCard } from "../../src"

const revenue = [38, 42, 45, 41, 52, 49, 58, 55, 62, 68, 65, 74]

export function BasicCards() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <StatCard label="Open invoices" value="43" hint="Across 12 customers" />
      <StatCard label="Active members" value="1,284" delta="+8.2%" trend="up" deltaNote="vs last month" />
      <StatCard label="Churn" value="2.1%" delta="-0.4%" trend="down" deltaNote="vs last month" />
      <StatCard label="Revenue" value="$24,980" delta="+12.4%" trend="up" spark={revenue} tone="success" />
    </div>
  )
}
```

Change the `../../src` import to wherever you put the folder (`./kpi-cards`).

## Guides

| Guide | Read it when |
|---|---|
| [docs/INTEGRATION.md](docs/INTEGRATION.md) | Adding kpi-cards to your app: files, dependencies, CSS, Next.js, props, real data, troubleshooting |
| [docs/CUSTOMIZATION.md](docs/CUSTOMIZATION.md) | Changing colors, tones, radius, fonts, dark mode, sparkline look, text |
| [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) | Licenses of the packages kpi-cards builds on |

## Examples

| File | Shows |
|---|---|
| [docs/examples/basic-cards.tsx](docs/examples/basic-cards.tsx) | Plain card, delta card, sparkline card, `Kpi` |
| [docs/examples/live-metrics.tsx](docs/examples/live-metrics.tsx) | Data from your API: loading, error, delta math, clickable filter cards |
| [demo/Gallery.tsx](demo/Gallery.tsx) | Full gallery with synthetic data |
| [demo/SparkVariants.tsx](demo/SparkVariants.tsx) | Sparkline KPI design variants |

## Run the demo locally

1. `git clone https://github.com/abstractunit/kpi-cards.git && cd kpi-cards`
2. `npm install`
3. `npm run dev` → open the printed URL
4. `npm run typecheck` → checks `src/`, `demo/` and `docs/examples/`
5. `npm run build` → single-file demo in `site/`

## Limitations

- Sparklines show direction only: no axes, tooltip or values; `aria-hidden`
- The arrow and color of the delta pill follow `trend`, not the sign of `delta` (see [INTEGRATION](docs/INTEGRATION.md#delta-and-trend))
- Delta math (percent change, rounding) is yours; the card only displays strings
- Built and tested on React 19 and Tailwind v4; React 18 and Tailwind v3 are not supported or tested
- The demo data is synthetic

## License

MIT, see [LICENSE](LICENSE). Design-token naming follows shadcn/ui; see [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
