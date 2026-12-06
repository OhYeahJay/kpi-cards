# Integrating kpi-cards

How to add kpi-cards to an existing React app without reading the demo source.

**Contents:** [Requirements](#requirements) · [Install packages](#1-install-packages) · [Copy files](#2-copy-the-files) · [Load styles](#3-load-the-styles) · [Framework notes](#4-framework-notes) · [Use the components](#5-use-the-components) · [Connect real data](#6-connect-real-data) · [Props reference](#props-reference) · [Production notes](#production-notes-and-limitations) · [Troubleshooting](#troubleshooting) · [Run the demo](#run-the-demo-locally)

## Requirements

| Need | Version | Notes |
|---|---|---|
| React + React DOM | 19 | Built and tested on 19.2.3. React 18 not tested |
| Tailwind CSS | 4 | v4 syntax (`@theme inline`, `@custom-variant`). Not compatible with v3 config files |
| Recharts | 3 | Draws the sparkline |
| TypeScript | 5+ (recommended) | Components are `.tsx` |
| Bundler | Vite or Next.js | Both verified (see [Framework notes](#4-framework-notes)) |

## 1. Install packages

```bash
npm install recharts lucide-react clsx tailwind-merge
```

Tailwind v4 itself, if your app does not have it yet (Vite):

```bash
npm install tailwindcss @tailwindcss/vite
```

| Package | Used for |
|---|---|
| `recharts` | The sparkline (`Sparkline.tsx`) |
| `lucide-react` | Up / down arrows in the delta pill |
| `clsx` + `tailwind-merge` | The `cn()` class helper in `src/lib/utils.ts` |

React and Tailwind are assumed to be installed already.

## 2. Copy the files

Simplest: copy the whole `src/` folder (7 small files) to `src/kpi-cards/` in your app and import from `./kpi-cards`.

Want less? Copy by component:

| You want | Copy these files (under `src/`) |
|---|---|
| `StatCard` | `components/StatCard.tsx`, `components/Sparkline.tsx`, `components/use-reduced-motion.ts`, `lib/utils.ts` |
| `Kpi` | the `StatCard` files plus `components/Kpi.tsx` |
| `Sparkline` alone | `components/Sparkline.tsx`, `components/use-reduced-motion.ts` |
| Always | `tokens.css` (colors the sparkline and cards read) |
| Optional | `index.ts` (re-exports; trim it if you copied a subset) |

`StatCard` imports `Sparkline`, so `recharts` is required even if you never pass `spark`.

Resulting layout:

```text
your-app/
└── src/
    ├── main.tsx            ← imports your global CSS
    └── kpi-cards/          ← copied from this repo's src/
        ├── index.ts
        ├── tokens.css
        ├── lib/utils.ts
        └── components/{StatCard,Kpi,Sparkline}.tsx, use-reduced-motion.ts
```

Using table-kit as well? Both repos ship the same `tokens.css`. Load it once.

## 3. Load the styles

Cards get their look from CSS variables in `tokens.css`. Pick one option.

### Option A: a new app (no Tailwind setup yet)

Import `tokens.css` once at your entry point. It already contains `@import "tailwindcss"`:

```tsx
// src/main.tsx
import "./kpi-cards/tokens.css"
```

Vite also needs the Tailwind plugin:

```ts
// vite.config.ts
import { defineConfig } from "vite"
import react from "@vitejs/plugin-react"
import tailwindcss from "@tailwindcss/vite"
export default defineConfig({ plugins: [react(), tailwindcss()] })
```

### Option B: an app that already has Tailwind

Do not import `tokens.css` as-is: its first line would load Tailwind a second time. Merge it into your own global stylesheet instead:

1. Open your global CSS (the one with `@import "tailwindcss";`)
2. Paste the contents of `tokens.css` **below** your existing `@import "tailwindcss";`
3. Delete the pasted copy's first three lines (`@import "tailwindcss";` and the two `@source` lines)
4. If your app already defines tokens with the same names (`--background`, `--primary`, `--border` …), they now collide: keep the kpi-cards values or rename yours

Tailwind v4 scans your project for class names on its own, so the copied folder is picked up without an `@source` line. Only add `@source "./path"` if you placed the files outside the project root.

Checked: a Vite app built this way outputs `bg-success-soft`, `shadow-card`, `.rise` and the other classes the cards use.

### What `tokens.css` changes globally

It is not scoped to the cards. After loading it, your whole app gets:

| Rule | Effect |
|---|---|
| `body` background and text color | Uses `--background` / `--foreground` |
| `body { font-size: 0.875rem }` | 14px base text |
| `* { border-color }` | Every border defaults to `--border` |
| `button:not(:disabled) { cursor: pointer }` | Pointer cursor on buttons |
| `:focus-visible` outline | 2px ring-colored outline on keyboard focus |

The cards do not depend on the `body` and `*` rules; delete the ones you do not want. Keep the `.rise` animation and the `--primary`, `--success`, `--danger`, `--warning`, `--info` variables: the cards and sparkline read them.

### Dark mode

Dark colors apply when an ancestor has the `dark` class (usually `<html class="dark">`). See [CUSTOMIZATION](CUSTOMIZATION.md#dark-mode).

## 4. Framework notes

### Vite

Option A or B above. Nothing else needed.

### Next.js (App Router)

Verified with a Next.js production build, including server prerender.

1. Tailwind v4 for Next uses PostCSS: `npm install tailwindcss @tailwindcss/postcss`, then `postcss.config.mjs`:

   ```js
   export default { plugins: { "@tailwindcss/postcss": {} } }
   ```
2. Put the merged tokens in `app/globals.css` (Option B recipe) and import it in `app/layout.tsx`
3. kpi-cards files do **not** contain `"use client"` (they use hooks and Recharts). Use them only inside a file that starts with `"use client"`:

   ```tsx
   "use client"
   import { StatCard } from "@/components/kpi-cards"
   ```
4. A server page then imports that client file

Without the directive, `next build` fails with: `You're importing a module that depends on useSyncExternalStore into a React Server Component module`. Note that importing from the `index.ts` re-export pulls in `Kpi` too, so the error appears even if you only use `StatCard`.

### Import paths

The examples import from `"../../src"`. After copying, use your own path, for example `"./kpi-cards"` or an alias such as `"@/kpi-cards"` (set the alias in `tsconfig.json` `paths` and in your bundler).

## 5. Use the components

### A first row of cards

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

What to notice:

- `value` can be a string or any JSX; format numbers yourself (`Intl.NumberFormat`)
- Put the cards in a CSS grid; each card fills its cell
- `spark` needs at least 2 numbers; it draws along the bottom edge
- `index` makes cards rise in one after another (needs the `.rise` rules from `tokens.css`)

### `Kpi`: plain number with a note

```tsx
<Kpi label="Net new members" value="32" note="this month" />
```

On screens 768px and wider the note is a chip beside the label; on phones it becomes a line under the number. `Kpi` has no sparkline or tone; use `StatCard` for those.

### Delta and trend

`delta` is the text in the pill, `trend` picks its color and arrow:

| `trend` | Pill | Use when |
|---|---|---|
| `"up"` | green, ↗ | the change is good |
| `"down"` | red, ↘ | the change is bad |
| `"flat"` (default) | grey, dot | no change, or neutral |

The pill follows `trend`, **not** the sign of `delta`. For a metric where up is bad (churn, failed payments), a rise is shown by `trend="down"`; the pill is then red with a down arrow next to a "+" number. If that reads wrong for your users, use a neutral `trend="flat"`, or edit `StatCard.tsx` to choose the arrow separately from the color.

### Clickable cards (filters)

```tsx
<StatCard label="Past due" value="6" hint="Click to filter" onClick={() => setStatus("past_due")} active={status === "past_due"} />
```

With `onClick` the card renders as a `<button>` (keyboard focusable); `active` adds a ring. The live example uses this to filter a table.

### Sparkline on its own

```tsx
<Sparkline data={[3, 5, 4, 8, 7, 12]} tone="success" height={48} />
```

The parent must have a width (it fills 100%).

## 6. Connect real data

The demo uses synthetic numbers. In your app, compute `value`, `delta`, `trend` and `spark` from your API. This example loads `GET /api/metrics` and covers loading, error, delta math, and clickable cards:

```tsx
// Cards fed by your own API: loading and error states, a change pill worked out from two numbers,
// a trend line from a series, and cards that act as filters. Replace fetchMetrics() with your call.
import { useEffect, useState } from "react"
import { Kpi, StatCard } from "../../src"

type Metric = { current: number; previous: number; series: number[] }
type Metrics = { revenue: Metric; members: Metric; failedPayments: Metric; invoicesByStatus: Record<"all" | "paid" | "past_due" | "unpaid", number> }

// 1. Your data source. The shape is yours: change the type and the cards below to match.
async function fetchMetrics(): Promise<Metrics> {
  const res = await fetch("/api/metrics")
  if (!res.ok) throw new Error(`The server answered ${res.status}`)
  return (await res.json()) as Metrics
}

// 2. Turn two numbers into the text and direction a card needs.
function change(m: Metric, { inverse = false } = {}) {
  if (m.previous === 0) return { delta: undefined, trend: "flat" as const }
  const pct = ((m.current - m.previous) / m.previous) * 100
  const rising = pct > 0
  // For "bad when it goes up" metrics (failures, churn) flip the colour but keep the arrow honest.
  const trend = pct === 0 ? ("flat" as const) : rising !== inverse ? ("up" as const) : ("down" as const)
  return { delta: `${rising ? "+" : ""}${pct.toFixed(1)}%`, trend }
}
const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 })
const count = new Intl.NumberFormat("en-US")

export function LiveMetrics() {
  const [data, setData] = useState<Metrics | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [filter, setFilter] = useState("all")

  useEffect(() => {
    let cancelled = false
    fetchMetrics()
      .then((m) => !cancelled && setData(m))
      .catch((e: unknown) => !cancelled && setError(e instanceof Error ? e.message : "Something went wrong"))
    return () => {
      cancelled = true
    }
  }, [])

  const grid = "grid gap-4 sm:grid-cols-2 xl:grid-cols-4"

  if (error) return <p role="alert" className="text-sm text-danger">Could not load metrics: {error}</p>

  // 3. While loading, show the cards with a placeholder value instead of a blank gap.
  if (!data) {
    return (
      <div className={grid} aria-busy="true">
        <StatCard label="Revenue" value="…" />
        <StatCard label="Members" value="…" />
        <StatCard label="Failed payments" value="…" />
      </div>
    )
  }

  const revenue = change(data.revenue)
  const members = change(data.members)
  const failed = change(data.failedPayments, { inverse: true })

  return (
    <div className="space-y-4">
      <div className={grid}>
        <StatCard label="Revenue" value={usd.format(data.revenue.current)} delta={revenue.delta} trend={revenue.trend} deltaNote="vs last month" spark={data.revenue.series} tone="success" />
        <StatCard label="Members" value={count.format(data.members.current)} delta={members.delta} trend={members.trend} deltaNote="vs last month" spark={data.members.series} />
        <StatCard label="Failed payments" value={count.format(data.failedPayments.current)} delta={failed.delta} trend={failed.trend} deltaNote="vs last month" spark={data.failedPayments.series} tone="danger" />
        {/* Kpi: the note sits beside the label on wide screens and under the number on phones. */}
        <Kpi label="Net new members" value={count.format(data.members.current - data.members.previous)} note="this month" />
      </div>

      {/* Cards can be filters: onClick plus `active` draws the ring. */}
      <div className={grid}>
        {(["all", "paid", "past_due", "unpaid"] as const).map((key) => (
          <StatCard key={key} label={key.replace("_", " ")} value={count.format(data.invoicesByStatus[key])} hint="Click to filter" active={filter === key} onClick={() => setFilter(key)} />
        ))}
      </div>
    </div>
  )
}
```

To adapt it:

1. Replace the `fetch("/api/metrics")` URL and the `Metrics` type with yours
2. The `change()` helper turns `current` and `previous` into `delta` and `trend`; pass `inverse: true` for metrics where lower is better
3. Send `series` as a short array of numbers (7 to 30 points is plenty), oldest first
4. **Check the response shape** before using it. If the API returns something else (an error object, a missing field) the example throws `Cannot read properties of undefined`. Validate with a schema library or optional chaining, and show the error state
5. For auth, add your token or cookie options to `fetch`
6. With a data library (TanStack Query, SWR), pass its `data` and `isLoading` instead of the `useEffect`; the cards do not care where numbers come from
7. Show a placeholder (as the example does) rather than `0` while loading, so a loading dashboard is not mistaken for a real zero

## Props reference

### `StatCard`

| Prop | Type | Default | Purpose |
|---|---|---|---|
| `label` | `string` | required | Metric name |
| `value` | `ReactNode` | required | The big number |
| `hint` | `ReactNode` | none | Line under the number |
| `delta` | `string` | none | Text in the change pill, e.g. `"+12.4%"`. No pill without it |
| `trend` | `"up" \| "down" \| "flat"` | `"flat"` | Pill color and arrow |
| `deltaNote` | `string` | none | Text under the number, e.g. `"vs last month"`. Wins over `hint` when both are set |
| `spark` | `number[]` | none | Trend line data (2 or more points) |
| `tone` | `"primary" \| "success" \| "danger" \| "warning" \| "info"` | `"primary"` | Sparkline color |
| `onClick` | `() => void` | none | Renders a `<button>`; hover lift and focus ring |
| `active` | `boolean` | `false` | Accent ring (selected filter) |
| `index` | `number` | none | Position for the staggered rise-in animation |
| `className` | `string` | none | Extra classes on the card |
| `icon` | `ReactNode` | none | Accepted for compatibility, **not drawn** |

### `Kpi`

| Prop | Type | Purpose |
|---|---|---|
| `label` | `string` | Metric name |
| `value` | `ReactNode` | The number |
| `note` | `string` | Chip beside the label (wide) or line under the number (phones) |

### `Sparkline`

| Prop | Type | Default | Purpose |
|---|---|---|---|
| `data` | `number[]` | required | Values, oldest first |
| `tone` | `"primary" \| "success" \| "danger" \| "warning" \| "info"` | `"primary"` | Color |
| `height` | `number` | `40` | Pixels (`StatCard` uses 36) |

The chart has no axes or tooltip and is hidden from screen readers (`aria-hidden`): always show the number in text as well. The Y range is padded so a flat series still draws a line. The draw animation is skipped when the visitor prefers reduced motion.

## Production notes and limitations

| Topic | Behaviour | What to do |
|---|---|---|
| Bundle size | Recharts is the largest dependency | Fine for dashboards; lazy-load the dashboard route if page weight matters |
| Number formatting | Not done for you | Use `Intl.NumberFormat(locale, { style: "currency", currency })` |
| Percent math | Not done for you | Guard division by zero (the example returns no delta when `previous` is 0) |
| Loading / error | Cards have no built-in skeleton | Render your own placeholder, as in the example |
| Many cards | Each sparkline is a small chart | Dozens are fine; hundreds on one page are not tested |
| Accessibility | Clickable cards are real buttons; sparkline is decorative | Put the key info in `label`, `value` and `delta`; check color contrast after re-theming |
| Colors | Delta color is the only status signal besides the arrow | Do not rely on color alone for critical alerts |
| Global CSS | `tokens.css` sets body, border and focus defaults | See [What tokens.css changes globally](#what-tokenscss-changes-globally) |
| Versions | Recharts and Tailwind release often | Pin versions in your lockfile and re-test after upgrades |

## Troubleshooting

| Symptom | Cause | Fix |
|---|---|---|
| Cards render with no styling | `tokens.css` not imported, or Tailwind plugin missing | Option A/B in [Load the styles](#3-load-the-styles); on Vite add `@tailwindcss/vite`, on Next add `@tailwindcss/postcss` |
| Some classes missing (no shadow, no pill colors) | Files outside the project root, so Tailwind did not scan them | Add `@source "./path/to/kpi-cards";` to your CSS |
| Tailwind CSS appears twice / bundle grew | `tokens.css` imported into an app that already imports Tailwind | Use Option B |
| `Cannot find module 'recharts'` (or lucide-react, clsx …) | Package not installed | Run the install command in step 1 |
| `Cannot find module './components/...'` | `index.ts` re-exports a file you did not copy | Copy the file or delete that line |
| TS2882 "Cannot find module or type declarations for side-effect import of '….css'" | No CSS module declaration | Add `/// <reference types="vite/client" />` (Vite) or use Next's generated types |
| Next.js: "depends on useSyncExternalStore / only works in a Client Component" | Used in a server component | Put `"use client"` at the top of the file that uses the cards |
| Sparkline missing | `spark` has fewer than 2 numbers, or parent has no width | Send 2+ numbers; make sure the card is not `display: none` or zero-width |
| Sparkline is the wrong color | `tone` not one of the five names, or the variable was removed from `tokens.css` | Use a valid tone; keep `--primary`, `--success`, `--danger`, `--warning`, `--info` |
| Cards do not animate in | No `index` prop, or `.rise` rule missing, or OS reduced-motion is on | Pass `index`; keep `.rise` in the CSS; reduced motion disables it by design |
| Pill shows red with a down arrow for a number that went up | Pill follows `trend`, not the sign | See [Delta and trend](#delta-and-trend) |
| `Cannot read properties of undefined` in your card code | API response shape differs from your type | Validate the response; show an error state |
| Dark mode does nothing | No `dark` class on an ancestor | `document.documentElement.classList.add("dark")` |
| Numbers jump when they update | Different digit widths | Cards already use tabular numbers; keep the `.tnum` rule if you add your own number text |

## Run the demo locally

```bash
git clone https://github.com/abstractunit/kpi-cards.git
cd kpi-cards
npm install
npm run dev        # gallery with synthetic data
npm run typecheck  # src, demo, docs/examples
npm run build      # single-file demo in site/
```
