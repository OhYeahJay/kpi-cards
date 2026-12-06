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
