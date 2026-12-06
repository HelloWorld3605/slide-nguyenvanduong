import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { keepOffWaapi, useSlideMotion } from '../motion/primitives'
import { EASE_SETTLE } from '../motion/transitions'

export type LineSeries = {
  name: string
  values: (number | null)[]
  color: string
  width?: number
  dash?: string
}

export type LineAnnotation = {
  xIndex: number
  value: number
  label: string
  align?: 'left' | 'right' | 'center'
  offsetY?: string
}

/**
 * Animated SVG line chart. Stretches to its container; text stays HTML so it scales with the slide.
 * Supports dash patterns, inline annotations, series isolation, and hover dot inspection.
 */
export function LineChart({
  x,
  series,
  min,
  max,
  ticks,
  refLine,
  refLabel,
  annotations,
  format = (v: number) => v.toLocaleString('vi-VN'),
  delay = 0.16,
  activeSeries = null,
}: {
  x: string[]
  series: LineSeries[]
  min: number
  max: number
  ticks: number[]
  refLine?: number
  refLabel?: string
  annotations?: LineAnnotation[]
  format?: (v: number) => string
  delay?: number
  activeSeries?: string | null
}) {
  const { still } = useSlideMotion()
  const [hovered, setHovered] = useState<{
    seriesName: string
    xLabel: string
    value: number
    leftPct: number
    topPct: number
    color: string
  } | null>(null)

  const W = 1000
  const H = 400
  const px = (i: number) => (x.length === 1 ? W / 2 : (i / (x.length - 1)) * W)
  const py = (v: number) => H - ((v - min) / (max - min)) * H

  const buildPath = (values: (number | null)[]) => {
    let d = ''
    let started = false
    values.forEach((v, i) => {
      if (v === null) {
        started = false
        return
      }
      const cmd = started ? 'L' : 'M'
      d += `${cmd} ${px(i).toFixed(2)} ${py(v).toFixed(2)} `
      started = true
    })
    return d.trim()
  }

  return (
    <div className="flex h-full min-h-0 w-full flex-col">
      <div className="relative min-h-0 flex-1 pl-[3.6cqw]">
        {ticks.map((t) => (
          <span
            key={t}
            className="absolute left-0 w-[3cqw] -translate-y-1/2 text-right text-[0.88cqw] font-medium text-[#6e7f91] tabular"
            style={{ top: `${(py(t) / H) * 100}%` }}
          >
            {format(t)}
          </span>
        ))}
        <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" className="h-full w-full overflow-visible">
          {ticks.map((t) => (
            <line
              key={t}
              x1={0}
              x2={W}
              y1={py(t)}
              y2={py(t)}
              stroke="#12365a"
              strokeOpacity={0.11}
              vectorEffect="non-scaling-stroke"
            />
          ))}
          {refLine !== undefined &&
            (still ? (
              <line
                x1={0}
                x2={W}
                y1={py(refLine)}
                y2={py(refLine)}
                stroke="#b85c28"
                strokeWidth={2}
                strokeDasharray="6 5"
                vectorEffect="non-scaling-stroke"
              />
            ) : (
              <motion.path
                onUpdate={keepOffWaapi}
                d={`M 0 ${py(refLine)} L ${W} ${py(refLine)}`}
                fill="none"
                stroke="#b85c28"
                strokeWidth={2}
                strokeDasharray="6 5"
                vectorEffect="non-scaling-stroke"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.45, delay: Math.max(0, delay - 0.04), ease: EASE_SETTLE }}
              />
            ))}
          {series.map((s, sIdx) => {
            const d = buildPath(s.values)
            const isDimmed = activeSeries !== null && activeSeries !== s.name
            const isHighlighted = activeSeries !== null && activeSeries === s.name
            const strokeOpacity = isDimmed ? 0.16 : 1
            const strokeWidth = isHighlighted ? (s.width ?? 2.6) + 1.4 : (s.width ?? 2.6)

            if (still) {
              return (
                <path
                  key={s.name}
                  d={d}
                  fill="none"
                  stroke={s.color}
                  strokeOpacity={strokeOpacity}
                  strokeWidth={strokeWidth}
                  strokeDasharray={s.dash}
                  strokeLinejoin="round"
                  strokeLinecap="round"
                  vectorEffect="non-scaling-stroke"
                />
              )
            }

            return (
              <motion.path
                key={s.name}
                onUpdate={keepOffWaapi}
                d={d}
                fill="none"
                stroke={s.color}
                strokeWidth={strokeWidth}
                strokeDasharray={s.dash}
                strokeLinejoin="round"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: strokeOpacity }}
                transition={{
                  pathLength: { duration: 0.65, delay: delay + sIdx * 0.05, ease: EASE_SETTLE },
                  opacity: { duration: 0.2 },
                }}
              />
            )
          })}
        </svg>

        {series.map((s, sIdx) => {
          const isDimmed = activeSeries !== null && activeSeries !== s.name
          return s.values.map((v, i) => {
            if (v === null) return null
            const leftPct = (px(i) / W) * 100
            const topPct = (py(v) / H) * 100
            const pointDelay = delay + 0.06 + (i / Math.max(1, x.length - 1)) * 0.45 + sIdx * 0.04

            return still ? (
              <span
                key={`${s.name}-${i}`}
                className="absolute h-[0.55cqw] w-[0.55cqw] -translate-x-1/2 -translate-y-1/2 rounded-full"
                style={{
                  left: `calc(3.6cqw + (100% - 3.6cqw) * ${px(i) / W})`,
                  top: `${topPct}%`,
                  backgroundColor: s.color,
                  opacity: isDimmed ? 0.16 : 1,
                }}
              />
            ) : (
              <motion.span
                key={`${s.name}-${i}`}
                onUpdate={keepOffWaapi}
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: isDimmed ? 0.16 : 1 }}
                whileHover={{ scale: 1.6 }}
                transition={{
                  scale: { duration: 0.2, delay: pointDelay, ease: EASE_SETTLE },
                  opacity: { duration: 0.18, delay: pointDelay },
                }}
                onMouseEnter={() =>
                  setHovered({
                    seriesName: s.name,
                    xLabel: x[i],
                    value: v,
                    leftPct,
                    topPct,
                    color: s.color,
                  })
                }
                onMouseLeave={() => setHovered(null)}
                className="absolute h-[0.58cqw] w-[0.58cqw] -translate-x-1/2 -translate-y-1/2 rounded-full cursor-pointer"
                style={{
                  left: `calc(3.6cqw + (100% - 3.6cqw) * ${px(i) / W})`,
                  top: `${topPct}%`,
                  backgroundColor: s.color,
                }}
              />
            )
          })
        })}

        {annotations?.map((ann, idx) => {
          const leftExpr = `calc(3.6cqw + (100% - 3.6cqw) * ${px(ann.xIndex) / W})`
          const topPct = `${(py(ann.value) / H) * 100}%`
          const alignClass =
            ann.align === 'left'
              ? '-translate-x-[108%]'
              : ann.align === 'right'
                ? 'translate-x-[12%]'
                : '-translate-x-1/2'
          const cls = `pointer-events-none absolute z-10 whitespace-nowrap rounded-[0.3cqw] border border-[#b85c28]/35 bg-white/95 px-[0.45cqw] py-[0.14cqw] text-[0.82cqw] font-semibold text-[#b85c28] shadow-xs tabular ${alignClass}`
          const posStyle = {
            left: leftExpr,
            top: topPct,
            transform: `${ann.align === 'right' ? 'translateX(0.5cqw)' : ann.align === 'left' ? 'translateX(-105%)' : 'translateX(-50%)'} translateY(${ann.offsetY ?? '-135%'})`,
          }

          if (still) {
            return (
              <span key={`${ann.xIndex}-${ann.label}`} className={cls} style={posStyle}>
                {ann.label}
              </span>
            )
          }

          return (
            <motion.span
              key={`${ann.xIndex}-${ann.label}`}
              onUpdate={keepOffWaapi}
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.28, delay: delay + 0.55 + idx * 0.04, ease: EASE_SETTLE }}
              className={cls}
              style={posStyle}
            >
              {ann.label}
            </motion.span>
          )
        })}

        {hovered && !still && (
          <div
            className="pointer-events-none absolute z-20 -translate-x-1/2 -translate-y-[145%] whitespace-nowrap rounded-[0.4cqw] bg-[#12365a] px-[0.6cqw] py-[0.25cqw] text-[0.85cqw] font-semibold text-white shadow-md tabular"
            style={{
              left: `calc(3.6cqw + (100% - 3.6cqw) * ${hovered.leftPct / 100})`,
              top: `${hovered.topPct}%`,
            }}
          >
            <span
              className="mr-[0.35cqw] inline-block h-[0.5cqw] w-[0.5cqw] rounded-full"
              style={{ backgroundColor: hovered.color }}
            />
            {hovered.seriesName} · {hovered.xLabel}: {format(hovered.value)}
          </div>
        )}

        {refLine !== undefined &&
          refLabel &&
          (still ? (
            <span
              className="absolute right-0 -translate-y-[120%] rounded bg-[#f7f9fc]/90 px-[0.3cqw] text-[0.86cqw] font-semibold text-[#b85c28]"
              style={{ top: `${(py(refLine) / H) * 100}%` }}
            >
              {refLabel}
            </span>
          ) : (
            <motion.span
              onUpdate={keepOffWaapi}
              initial={{ opacity: 0, x: 6 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.25, delay: delay + 0.25, ease: EASE_SETTLE }}
              className="absolute right-0 -translate-y-[120%] rounded bg-[#f7f9fc]/90 px-[0.3cqw] text-[0.86cqw] font-semibold text-[#b85c28]"
              style={{ top: `${(py(refLine) / H) * 100}%` }}
            >
              {refLabel}
            </motion.span>
          ))}
      </div>
      <div className="relative mt-[0.35cqw] h-[1.25cqw] pl-[3.6cqw]">
        {x.map((label, i) => (
          <span
            key={label}
            className="absolute -translate-x-1/2 text-[0.88cqw] font-medium text-[#4b5d70] tabular"
            style={{ left: `calc(3.6cqw + (100% - 3.6cqw) * ${px(i) / W})` }}
          >
            {label}
          </span>
        ))}
      </div>
    </div>
  )
}
