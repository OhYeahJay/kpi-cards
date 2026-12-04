

import { useSyncExternalStore } from "react"
import { StatCard } from "./StatCard"

const QUERY = "(min-width: 768px)"
const subscribe = (cb: () => void) => {
  const m = window.matchMedia(QUERY)
  m.addEventListener("change", cb)
  return () => m.removeEventListener("change", cb)
}

// StatCard with the note as a chip beside the label on wide screens (like the preview),
// and as a line under the number on phones, where the chip would squeeze the label.
export function Kpi({ label, value, note }: { label: string; value: React.ReactNode; note: string }) {
  const wide = useSyncExternalStore(subscribe, () => window.matchMedia(QUERY).matches, () => true)
  return wide ? <StatCard label={label} value={value} delta={note} /> : <StatCard label={label} value={value} hint={note} />
}
