# Customizing kpi-cards

Everything is plain files in your repo. Most changes are CSS variables; behaviour changes are small edits to the three components.

**Contents:** [Accent and tones](#accent-and-tones) · [Colors](#colors) · [Radius and shadows](#radius-and-shadows) · [Dark mode](#dark-mode) · [Fonts](#fonts-and-typography) · [Cards](#card-layout-and-content) · [Sparkline](#sparkline) · [Motion](#motion) · [Text](#text) · [Adding functionality](#adding-functionality)

## Accent and tones

Sparkline and pill colors come from five CSS variables:

| Tone / trend | Variable | Where it shows |
|---|---|---|
| `primary` | `--primary` | Default sparkline, active-card ring |
| `success` | `--success`, `--success-soft` | Sparkline `tone="success"`, `trend="up"` pill |
| `danger` | `--danger`, `--danger-soft` | Sparkline `tone="danger"`, `trend="down"` pill |
| `warning` | `--warning` | Sparkline `tone="warning"` |
| `info` | `--info` | Sparkline `tone="info"` |

Values are HSL channels without `hsl()`: `H S% L%`. Re-brand the accent in your global CSS, after `tokens.css`:

```css
:root {
  --primary: 160 84% 30%;
  --ring: 160 84% 30%;
}
.dark {
  --primary: 160 70% 45%;
  --ring: 160 70% 45%;
}
```

Or at runtime (per-tenant themes):

```ts
document.documentElement.style.setProperty("--primary", "160 84% 30%")
```

Checked in a browser: the new value reaches `text-primary` / `bg-primary-soft` immediately. Set both the light and the `.dark` value, otherwise dark mode keeps the old accent.

## Colors

All colors are variables at the top of `tokens.css` (`:root` light, `.dark` dark):

| Group | Variables |
|---|---|
| Surfaces | `--background` (page), `--card` (card face) |
| Text | `--foreground`, `--muted-foreground` (labels and hints) |
| Lines | `--border` (card outline via `shadow-card`) |
| Status | `--success`, `--warning`, `--danger`, `--info` and their `-soft` washes |

- Status `-soft` values include an alpha (`160 84% 40% / 0.10`): keep the `/ alpha` part
- Keep text-on-card contrast at least 4.5:1; re-check after changes
- Edit values in `tokens.css`, or override them later in your own CSS; no component edits needed

## Radius and shadows

| Variable | Effect |
|---|---|
| `--radius` (default `0.75rem`) | Base radius. Cards use `rounded-xl` = `radius + 4px` |
| `--shadow-color` | HSL channels of the shadow tint |
| `--shadow-card`, `--shadow-pop` | In `@theme inline`; card resting shadow and hover lift shadow |

Checked: `--radius: 0.25rem` gives 8px on `rounded-xl`.

## Dark mode

The `dark` variant is `.dark` on any ancestor. A minimal toggle that remembers the choice:

```tsx
function toggleDark() {
  const on = document.documentElement.classList.toggle("dark")
  localStorage.setItem("theme", on ? "dark" : "light")
}
// on load, before first paint:
if (localStorage.getItem("theme") === "dark") document.documentElement.classList.add("dark")
```

To follow the OS instead, replace the variant line in `tokens.css`:

```css
@custom-variant dark (@media (prefers-color-scheme: dark));
```

and move the `.dark { ... }` variables into `@media (prefers-color-scheme: dark) { :root { ... } }`.

Checked: toggling `.dark` switches the page background from light to `rgb(11, 12, 14)`.

## Fonts and typography

| Goal | How |
|---|---|
| Set the app font | Add your own rule: `body { font-family: "Inter", system-ui, sans-serif; }` |
| Base size | `tokens.css` sets `body { font-size: 0.875rem }` (14px) |
| Big number size | In `StatCard.tsx`, the value div: change `text-3xl` |
| Label size | The label row uses `text-sm`; edit in `StatCard.tsx` |

Note: `tokens.css` defines `--font-sans` as `var(--font-inter), ui-sans-serif, ...`, which only affects elements with Tailwind's `font-sans` class. Body text does **not** use it automatically, so set `font-family` on `body` yourself. With `next/font`, expose the font as `--font-inter` and add `font-sans` to `<body className>`. Numbers use tabular figures (`.tnum`) so digits line up.

## Card layout and content

| Goal | How |
|---|---|
| Grid | The card has no fixed width: `className="grid grid-cols-2 gap-4 lg:grid-cols-4"` on the parent |
| Highlight one card | `className="accent-wash"` (soft accent gradient from `tokens.css`) |
| Clickable / selected | `onClick` + `active` (ring) |
| Currency, compact numbers | `new Intl.NumberFormat("en", { style: "currency", currency: "USD", notation: "compact" })` |
| Icon in the card | `icon` is accepted but not drawn; render it yourself inside `value` or edit `StatCard.tsx` |
| Different arrow rules | In `StatCard.tsx`, the `Arrow` constant and the pill classes decide arrow and color from `trend`; add a prop if you want them separate |
| Padding | `p-5` on the card root in `StatCard.tsx` |

## Sparkline

| Goal | How |
|---|---|
| Color | `tone` prop (five tones) |
| Height | `height` prop on `Sparkline`; in `StatCard` it is fixed at 36 (`StatCard.tsx`, `<Sparkline ... height={36} />`) |
| Line thickness | `strokeWidth={1.75}` in `Sparkline.tsx` |
| Fill strength | `stopOpacity={0.28}` on the first gradient stop |
| Smooth vs straight | `type="monotone"` → `"linear"` |
| Tooltip / axes | Not included on purpose; add Recharts `Tooltip` / `XAxis` to `Sparkline.tsx` and remove `aria-hidden` if the chart carries information |
| Design variants | See `demo/SparkVariants.tsx` |

## Motion

| Goal | How |
|---|---|
| Stagger cards in | Pass `index={0}`, `1`, `2` … (60ms per step; edit in the `.rise` rule) |
| No entrance animation | Omit `index` |
| Chart draw animation | 800ms in `Sparkline.tsx` (`animationDuration`) |
| Reduced motion | Respected: chart animation and `.rise` are off when the OS asks for less motion |

## Text

`kpi-cards` has no fixed interface text: every string (labels, notes, delta, hints) comes from your props. Translate and format them where you build the props.

## Adding functionality

| Wanted | Where to start |
|---|---|
| Loading skeleton | Render a placeholder card (the live example does this) or add a `loading` prop to `StatCard.tsx` |
| Period selector | Keep the period in your state and refetch; cards stay presentational |
| Tooltips on the sparkline | Add Recharts `Tooltip` to `Sparkline.tsx` |
| Bigger charts | Out of scope; use Recharts directly and reuse the tokens (`hsl(var(--primary))`) |
