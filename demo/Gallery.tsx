
import { useState } from "react"
import { StatCard } from "../src/components/StatCard"
import { Kpi } from "../src/components/Kpi"
import { SparkVariants } from "./SparkVariants"

const up = [38, 42, 45, 41, 52, 49, 58, 55, 62, 68, 65, 74]
const down = [82, 78, 75, 80, 72, 68, 74, 65, 70, 62, 58, 55]
const mix = [34, 42, 38, 51, 48, 55, 50, 58, 54, 62, 60, 68]

function Sec({ n, title, note, children }: { n: string; title: string; note: string; children: React.ReactNode }) {
  return (
    <section className="space-y-3">
      <div><p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">{n} · {title}</p><p className="text-sm text-muted-foreground">{note}</p></div>
      {children}
    </section>
  )
}
const grid = "grid gap-4 sm:grid-cols-2 xl:grid-cols-4"

export default function Gallery() {
  const [sel, setSel] = useState("active")
  const [dark, setDark] = useState(false)
  return (
    <div className={dark ? "dark" : ""}>
      <div className="min-h-screen bg-background text-foreground p-6 md:p-10">
        <div className="mx-auto max-w-6xl space-y-10">
          <div className="flex items-start justify-between">
            <div><h1 className="text-2xl font-semibold tracking-tight">KPI cards</h1><p className="text-sm text-muted-foreground">Rendered from the real components: StatCard, Kpi, Sparkline.</p></div>
            <button className="rounded-full border border-border px-4 py-2 text-sm" onClick={() => setDark(!dark)}>{dark ? "Light" : "Dark"}</button>
          </div>
          <Sec n="01" title="StatCard — basic" note="StatCard.tsx · label, number, hint">
            <div className={grid}>
              <StatCard label="Earned" value="$1,240" hint="$180 pending" />
              <StatCard label="Clicks" value="3,482" />
              <StatCard label="Referred members" value="57" />
              <StatCard label="Plans earning on" value="4" />
            </div>
          </Sec>
          <Sec n="02" title="StatCard — delta pill" note="trend up / down / flat">
            <div className={grid}>
              <StatCard label="Active members" value="1,284" delta="+8.2%" trend="up" deltaNote="vs last month" />
              <StatCard label="Churn" value="2.1%" delta="-0.4%" trend="down" deltaNote="vs last month" />
              <StatCard label="Pending joins" value="43" delta="0" trend="flat" deltaNote="no change" />
              <StatCard label="Revenue MTD" value="$24,980" delta="+12.4%" trend="up" deltaNote="vs last month" />
            </div>
          </Sec>
          <Sec n="03" title="StatCard — sparkline, tones" note="spark + tone: primary / success / danger / warning / info">
            <div className={grid}>
              <StatCard label="Members" value="1,284" delta="+8.2%" trend="up" spark={up} tone="primary" />
              <StatCard label="Revenue" value="$24,980" delta="+12.4%" trend="up" spark={up} tone="success" />
              <StatCard label="Failed payments" value="18" delta="-3.1%" trend="down" spark={down} tone="danger" />
              <StatCard label="Grace" value="6" delta="2 today" trend="flat" spark={mix} tone="warning" />
              <StatCard label="Trials" value="31" delta="+4" trend="up" spark={mix} tone="info" />
            </div>
          </Sec>
          <Sec n="04" title="StatCard — clickable filter" note="onClick + active ring (filter by status)">
            <div className={grid}>
              {[["active","Active","284"],["grace","Grace","9"],["due","Due soon","17"],["blocked","Blocked","2"]].map(([k,l,v]) =>
                <StatCard key={k} label={l} value={v} hint="Click to filter" active={sel===k} onClick={() => setSel(k)} />)}
            </div>
          </Sec>
          <Sec n="05" title="Kpi — responsive wrapper" note="Kpi.tsx · note chip beside label on wide, line under number on phones">
            <div className={grid}>
              <Kpi label="Total plans" value={6} note="4 active" />
              <Kpi label="Monthly revenue" value="$12,480" note="Active plans" />
              <Kpi label="Paying members" value={312} note="All plans" />
              <Kpi label="Avg per member" value="$40.00" note="per month" />
            </div>
          </Sec>
          <Sec n="06" title="StatCard — compact" note="for tight spaces">
            <div className="grid max-w-md grid-cols-3 gap-3">
              {[["Clicks","412"],["Referred","19"],["Earned","$380"]].map(([l,v]) =>
                <StatCard key={l} className="gap-1.5 p-3 [&>div:nth-child(2)]:text-xl" label={l} value={v} />)}
            </div>
          </Sec>
          <Sec n="07" title="Sparkline KPI (design variant)" note="design variant · flush gradient sparkline, per-metric colour">
            <SparkVariants />
          </Sec>
        </div>
      </div>
    </div>
  )
}
