import React, { useMemo } from 'react'
import { motion } from 'framer-motion'

import { keepOffWaapi, useSlideMotion } from '../motion/primitives'
import { EASE_SETTLE } from '../motion/transitions'

type LatticeGeometry = {
  edges: { id: string; x1: number; y1: number; x2: number; y2: number; opacity: number }[]
  dots: { id: string; cx: number; cy: number; opacity: number }[]
}

function buildHexLattice(
  width: number,
  height: number,
  radius: number,
  maxOpacity: number,
  rxScale: number,
  ryScale: number,
): LatticeGeometry {
  const dx = 1.5 * radius
  const dy = Math.sqrt(3) * radius
  const cols = Math.ceil(width / dx) + 2
  const rows = Math.ceil(height / dy) + 2

  const fadeOpacity = (x: number, y: number) => {
    const nx = Math.max(0, (width - x) / width)
    const ny = Math.max(0, (height - y) / height)
    const dist = Math.hypot(nx * rxScale, ny * ryScale)
    if (dist >= 1) return 0
    return Number((maxOpacity * Math.pow(1 - dist, 1.35)).toFixed(3))
  }

  const edgeMap = new Map<string, { x1: number; y1: number; x2: number; y2: number; opacity: number }>()
  const dotMap = new Map<string, { cx: number; cy: number; opacity: number }>()

  const round1 = (n: number) => Math.round(n * 10) / 10
  const keyOf = (x: number, y: number) => `${round1(x)},${round1(y)}`

  for (let c = 0; c <= cols; c += 1) {
    // Anchor grid cleanly from the right/bottom edge so hexagons kiss the bottom-right corner
    const cx = width - c * dx - radius * 0.35
    const yShift = c % 2 === 1 ? dy / 2 : 0
    for (let r = 0; r <= rows; r += 1) {
      const cy = height - r * dy - yShift - radius * 0.25
      const verts: [number, number][] = []
      for (let k = 0; k < 6; k += 1) {
        const angle = (Math.PI / 3) * k
        verts.push([round1(cx + radius * Math.cos(angle)), round1(cy + radius * Math.sin(angle))])
      }

      for (let k = 0; k < 6; k += 1) {
        const [x1, y1] = verts[k]
        const [x2, y2] = verts[(k + 1) % 6]

        if (
          Math.max(x1, x2) < -radius ||
          Math.min(x1, x2) > width + radius ||
          Math.max(y1, y2) < -radius ||
          Math.min(y1, y2) > height + radius
        ) {
          continue
        }

        const midOp = fadeOpacity((x1 + x2) / 2, (y1 + y2) / 2)
        if (midOp > 0.03) {
          const ka = keyOf(x1, y1)
          const kb = keyOf(x2, y2)
          const eKey = ka < kb ? `${ka}|${kb}` : `${kb}|${ka}`
          if (!edgeMap.has(eKey)) {
            edgeMap.set(eKey, { x1, y1, x2, y2, opacity: midOp })
          }
        }

        const dotOp = fadeOpacity(x1, y1)
        if (dotOp > 0.05 && x1 >= -4 && x1 <= width + 4 && y1 >= -4 && y1 <= height + 4) {
          const vKey = keyOf(x1, y1)
          if (!dotMap.has(vKey)) {
            dotMap.set(vKey, { cx: x1, cy: y1, opacity: dotOp })
          }
        }
      }
    }
  }

  return {
    edges: Array.from(edgeMap.entries()).map(([id, val]) => ({ id, ...val })),
    dots: Array.from(dotMap.entries()).map(([id, val]) => ({ id, ...val })),
  }
}

/**
 * Bottom-right hexagonal honeycomb lattice with circular vertex nodes.
 * Uses explicit per-primitive opacity (no SVG `<mask>`) so browser rendering and
 * `modern-screenshot` PDF/PPTX exports match identically.
 */
export function HexCornerGraphic({
  variant = 'content',
  className = '',
}: {
  variant?: 'content' | 'cover'
  className?: string
}) {
  const { still } = useSlideMotion()

  const cfg =
    variant === 'cover'
      ? { w: 820, h: 460, radius: 44, maxOpacity: 0.72, rxScale: 0.96, ryScale: 1.08, sizeClass: 'h-[36cqw] w-[64cqw]' }
      : { w: 680, h: 420, radius: 42, maxOpacity: 0.62, rxScale: 1.02, ryScale: 1.12, sizeClass: 'h-[33cqw] w-[53cqw]' }

  const { edges, dots } = useMemo(
    () => buildHexLattice(cfg.w, cfg.h, cfg.radius, cfg.maxOpacity, cfg.rxScale, cfg.ryScale),
    [cfg.w, cfg.h, cfg.radius, cfg.maxOpacity, cfg.rxScale, cfg.ryScale],
  )

  const svgNode = (
    <svg
      viewBox={`0 0 ${cfg.w} ${cfg.h}`}
      className="h-full w-full overflow-hidden"
      preserveAspectRatio="xMaxYMax slice"
    >
      {edges.map((e) => (
        <line
          key={e.id}
          x1={e.x1}
          y1={e.y1}
          x2={e.x2}
          y2={e.y2}
          stroke="#9ebad1"
          strokeWidth={1.45}
          strokeOpacity={e.opacity}
          strokeLinecap="round"
        />
      ))}
      {dots.map((d) => (
        <circle
          key={d.id}
          cx={d.cx}
          cy={d.cy}
          r={3.2}
          fill="#a9c3d8"
          fillOpacity={Math.min(0.95, d.opacity * 1.12)}
        />
      ))}
    </svg>
  )

  if (still) {
    return (
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute right-0 bottom-0 z-0 overflow-hidden ${cfg.sizeClass} ${className}`}
      >
        {svgNode}
      </div>
    )
  }

  return (
    <motion.div
      aria-hidden="true"
      onUpdate={keepOffWaapi}
      initial={{ opacity: 0, x: 10, y: 10 }}
      animate={{ opacity: 1, x: 0, y: 0 }}
      transition={{ duration: 0.6, ease: EASE_SETTLE }}
      className={`pointer-events-none absolute right-0 bottom-0 z-0 overflow-hidden ${cfg.sizeClass} ${className}`}
    >
      {svgNode}
    </motion.div>
  )
}
