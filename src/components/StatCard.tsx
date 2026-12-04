import * as React from "react"
import { ArrowDownRight, ArrowUpRight } from "lucide-react"
import { cn } from "../lib/utils"
import { Sparkline } from "./Sparkline"

type Props = {
  label: string
  value: React.ReactNode
  hint?: React.ReactNode
  /** e.g. "+6" or "4.2%". Colour comes from `trend`. */
  delta?: string
  trend?: "up" | "down" | "flat"
  /** The text after the pill, e.g. "vs last month". */
  deltaNote?: string
  /** Kept for callers that pass an icon. The card does not draw it. */
  icon?: React.ReactNode
  /** A short run of numbers drawn as a gradient trend line along the bottom edge. */
  spark?: number[]
  tone?: "primary" | "success" | "danger" | "warning" | "info"
  onClick?: () => void
  active?: boolean
  /** Position in a row of cards. Cards rise into place one after another. */
  index?: number
  className?: string
}

// One number that matters: label, number, change pill, optional edge-to-edge trend line.
export function StatCard({ label, value, hint, delta, trend = "flat", deltaNote, spark, tone = "primary", onClick, active, index, className }: Props) {
  const Comp = onClick ? "button" : "div"
  const Arrow = trend === "down" ? ArrowDownRight : ArrowUpRight
  return (
    <Comp
      type={onClick ? "button" : undefined}
      onClick={onClick}
      style={index === undefined ? undefined : ({ "--i": index } as React.CSSProperties)}
      className={cn(
        index !== undefined && "rise",
        "group relative flex flex-col overflow-hidden rounded-xl bg-card p-5 text-left shadow-card transition-all duration-200",
        "hover:-translate-y-0.5 hover:shadow-pop",
        onClick && "cursor-pointer focus-visible:ring-3 focus-visible:ring-ring/30",
        active && "ring-2 ring-primary",
        className
      )}
    >
      <div className="flex items-start justify-between gap-2 text-sm font-medium text-muted-foreground">
        <span className="max-md:line-clamp-2 max-md:whitespace-normal max-md:leading-snug">{label}</span>
        {delta ? (
          <span className={cn("inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-0.5 text-[11.5px] font-semibold tnum", trend === "up" ? "bg-success-soft text-success" : trend === "down" ? "bg-danger-soft text-danger" : "bg-foreground/[0.07] text-muted-foreground")}>
            {trend !== "flat" ? <Arrow className="size-3" /> : <span className="size-1.5 rounded-full bg-muted-foreground" aria-hidden />}
            {delta}
          </span>
        ) : null}
      </div>
      <div className="mt-2 text-3xl leading-tight font-semibold tracking-tight tnum">{value}</div>
      {deltaNote ?? hint ? <div className="mt-1 text-sm text-muted-foreground">{deltaNote ?? hint}</div> : null}
      {spark && spark.length > 1 ? (
        <div className="-mb-1 mt-3">
          <Sparkline data={spark} tone={tone} height={36} />
        </div>
      ) : null}
    </Comp>
  )
}
