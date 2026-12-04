# kpi-cards

![license](https://img.shields.io/badge/license-MIT-green) ![react](https://img.shields.io/badge/react-19-blue) ![tailwind](https://img.shields.io/badge/tailwind-v4-06b6d4)

> KPI / stat cards with sparklines. React 19 + Tailwind v4 + Recharts.

**[▶ Live demo](https://ohyeahjay.github.io/kpi-cards/)**

![KPI cards](docs/real-kpi-light.png)

## What's inside

| Component | What |
|---|---|
| `StatCard` | Label, number, hint · delta pill (up/down/flat) · sparkline · 5 tones · clickable + active ring |
| `Kpi` | Responsive wrapper: note chip beside label on wide, line under number on phones |
| `Sparkline` | Gradient area trend line, respects reduced motion |
| Sparkline KPI | Design variant in `demo/SparkVariants.tsx` |

## Use

1. Copy `src/` into your app
2. Import `src/tokens.css` once (design tokens, light + dark)
3. Install deps: `react`, `recharts`, `lucide-react`, `clsx`, `tailwind-merge`, Tailwind v4
4. Use it:

```tsx
<StatCard
  label="Revenue"
  value="$24,980"
  delta="+12.4%"
  trend="up"
  spark={[38, 42, 45, 52, 58, 74]}
  tone="success"
/>
```

## Props (StatCard)

| Prop | Type | Notes |
|---|---|---|
| `label` | string | Card title |
| `value` | ReactNode | The big number |
| `hint` | ReactNode | Small text under the number |
| `delta` | string | e.g. `+12.4%` |
| `trend` | `up` / `down` / `flat` | Colours the delta pill |
| `deltaNote` | string | Text after the pill, e.g. `vs last month` |
| `spark` | number[] | Trend line along the bottom |
| `tone` | `primary` / `success` / `danger` / `warning` / `info` | Sparkline colour |
| `onClick`, `active` | function, boolean | Makes it a filter button with a ring |

## Develop

- `npm install`
- `npm run dev` → gallery
- `npm run build` → single-file demo in `site/`
- `npm run typecheck`

## License

MIT
