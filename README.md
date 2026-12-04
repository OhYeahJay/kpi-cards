# kpi-cards

> KPI / stat cards with sparklines. React 19 + Tailwind v4 + Recharts.

**Live demo →** `https://OhYeahJay.github.io/kpi-cards/`

| Component | What |
|---|---|
| `StatCard` | Label, number, hint · delta pill (up/down/flat) · sparkline · 5 tones · clickable + active ring |
| `Kpi` | Responsive wrapper: note chip beside label on wide, line under number on phones |
| `Sparkline` | Gradient area trend line, respects reduced motion |
| Sparkline KPI | Design variant in `demo/SparkVariants.tsx` |

## Use
1. Copy `src/` into your app; import `src/tokens.css` once (design tokens, light + dark)
2. Deps: `react`, `recharts`, `lucide-react`, `clsx`, `tailwind-merge`, Tailwind v4
3. `<StatCard label="Revenue" value="$24,980" delta="+12.4%" trend="up" spark={[…]} tone="success" />`

## Develop
- `npm run dev` → gallery
- `npm run build` → single-file demo in `site/`
- `npm run typecheck`

## License
MIT
