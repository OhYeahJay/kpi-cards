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
