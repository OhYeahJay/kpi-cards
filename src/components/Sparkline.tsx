

import { useId } from "react"
import { Area, AreaChart, ResponsiveContainer, YAxis } from "recharts"
import { useReducedMotion } from "./use-reduced-motion"

type Tone = "primary" | "success" | "danger" | "warning" | "info"

// A tiny trend line with a soft fill. No axes, no tooltip: it only shows direction.
export function Sparkline({ data, tone = "primary", height = 40 }: { data: number[]; tone?: Tone; height?: number }) {
  const id = useId().replace(/:/g, "")
  const reduced = useReducedMotion()
  const rows = data.map((v, i) => ({ i, v }))
  const color = `hsl(var(--${tone}))`
  return (
    <div style={{ height }} className="w-full" aria-hidden>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={rows} margin={{ top: 4, right: 0, bottom: 0, left: 0 }}>
          <defs>
            <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={color} stopOpacity={0.28} />
              <stop offset="100%" stopColor={color} stopOpacity={0} />
            </linearGradient>
          </defs>
          <YAxis hide domain={[(min: number) => min - Math.max(1, Math.abs(min) * 0.02), (max: number) => max + Math.max(1, Math.abs(max) * 0.02)]} />
          <Area
            type="monotone"
            dataKey="v"
            stroke={color}
            strokeWidth={1.75}
            fill={`url(#${id})`}
            dot={false}
            isAnimationActive={!reduced}
            animationDuration={800}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}
