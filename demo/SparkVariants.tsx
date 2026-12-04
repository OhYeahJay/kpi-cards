

import { TrendingUp, TrendingDown, Users, BadgeDollarSign, CreditCard, UserPlus } from "lucide-react"

/* ─── Sparkline helper ───────────────────────────────────────── */
function sparkPath(data: number[], w = 100, h = 48): string {
  const min = Math.min(...data)
  const max = Math.max(...data)
  const range = max - min || 1
  const pts = data.map((v, i) => {
    const x = (i / (data.length - 1)) * w
    const y = h - ((v - min) / range) * (h - 4) - 2
    return `${x.toFixed(1)},${y.toFixed(1)}`
  })
  return "M" + pts.join(" L")
}

/* ─── Single KPI card (colored sparkline style) ─────────────── */
function KpiCard({
  title, value, delta, positive, data, color, gradId,
}: {
  title: string
  value: string
  delta: string
  positive: boolean
  data: number[]
  color: string        // stroke color  e.g. "hsl(213 94% 60%)"
  gradId: string
}) {
  const path = sparkPath(data)
  const W = 100, H = 48
  const closedPath = `${path} L${W},${H} L0,${H} Z`

  return (
    <div className="rounded-xl border border-border bg-card overflow-hidden hover:-translate-y-0.5 transition-transform duration-150 cursor-default">
      {/* Top content */}
      <div className="px-5 pt-5 pb-3">
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground/60 mb-2">
          {title}
        </p>
        <div className="flex items-baseline gap-2.5">
          <span className="text-[32px] font-bold leading-none tracking-tight tabular-nums">
            {value}
          </span>
          <span className={`flex items-center gap-0.5 text-sm font-semibold ${
            positive
              ? "text-emerald-600 dark:text-emerald-400"
              : "text-red-600 dark:text-red-400"
          }`}>
            {positive ? "↑" : "↓"} {delta}
          </span>
        </div>
      </div>

      {/* Sparkline — flush to bottom */}
      <svg
        viewBox={`0 0 ${W} ${H}`}
        preserveAspectRatio="none"
        className="w-full h-14 block"
      >
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity="0.25" />
            <stop offset="100%" stopColor={color} stopOpacity="0.02" />
          </linearGradient>
        </defs>
        <path d={closedPath} fill={`url(#${gradId})`} />
        <path
          d={path}
          fill="none"
          stroke={color}
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </div>
  )
}

/* ─── Data ───────────────────────────────────────────────────── */
const DATA_UP   = [38, 42, 45, 41, 52, 49, 58, 55, 62, 68, 65, 74]
const DATA_UP2  = [51, 55, 48, 62, 58, 65, 70, 68, 75, 72, 80, 88]
const DATA_DOWN = [82, 78, 75, 80, 72, 68, 74, 65, 70, 62, 58, 55]
const DATA_MIX  = [34, 42, 38, 51, 48, 55, 50, 58, 54, 62, 60, 68]

const KPIS = [
  {
    title: "Active members",
    value: "1,284",
    delta: "8.2%",
    positive: true,
    data: DATA_UP2,
    color: "hsl(213 94% 60%)",   // blue
    gradId: "g-blue",
  },
  {
    title: "Monthly revenue",
    value: "$24,980",
    delta: "12.4%",
    positive: true,
    data: DATA_UP,
    color: "hsl(152 60% 45%)",   // emerald
    gradId: "g-green",
  },
  {
    title: "Failed payments",
    value: "18",
    delta: "3.1%",
    positive: false,
    data: DATA_DOWN,
    color: "hsl(0 72% 55%)",     // rose
    gradId: "g-red",
  },
  {
    title: "Pending joins",
    value: "43",
    delta: "5 today",
    positive: true,
    data: DATA_MIX,
    color: "hsl(38 92% 50%)",    // amber
    gradId: "g-amber",
  },
]

export function SparkVariants() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {KPIS.map(k => <KpiCard key={k.title} {...k} />)}
        </div>
  )
}
