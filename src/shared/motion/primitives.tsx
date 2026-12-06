import React, { createContext, useContext, useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { EASE_SETTLE } from './transitions'

type MotionCtxValue = {
  still: boolean
  replayKey: number
}

const MotionContext = createContext<MotionCtxValue>({
  still: false,
  replayKey: 0,
})

/** Provides slide-level motion preferences (`still` and `replayKey`) to all slide descendants. */
export function MotionProvider({
  still,
  replayKey,
  children,
}: {
  still: boolean
  replayKey: number
  children: React.ReactNode
}) {
  return (
    <MotionContext.Provider value={{ still, replayKey }}>
      {children}
    </MotionContext.Provider>
  )
}

/**
 * No-op `onUpdate` callback that keeps Framer Motion 11 off WAAPI.
 * Framer Motion 11 cancels finished WAAPI animations before committing final styles,
 * which causes elements to blink back to `opacity: 0` for a frame on settle.
 */
export function keepOffWaapi() {}

export function useSlideMotion(): MotionCtxValue {
  return useContext(MotionContext)
}

type RevealVariant = 'up' | 'down' | 'left' | 'right' | 'scale' | 'clip' | 'fade'

const VARIANT_INITIAL: Record<RevealVariant, Record<string, string | number>> = {
  up: { opacity: 0, y: 16 },
  down: { opacity: 0, y: -12 },
  left: { opacity: 0, x: -20 },
  right: { opacity: 0, x: 20 },
  scale: { opacity: 0, scale: 0.95, y: 10 },
  clip: { y: 18, opacity: 0 },
  fade: { opacity: 0 },
}

const VARIANT_FINAL: Record<RevealVariant, Record<string, string | number>> = {
  up: { opacity: 1, y: 0 },
  down: { opacity: 1, y: 0 },
  left: { opacity: 1, x: 0 },
  right: { opacity: 1, x: 0 },
  scale: { opacity: 1, scale: 1, y: 0 },
  clip: { y: 0, opacity: 1 },
  fade: { opacity: 1 },
}

/** Smooth element entrance wrapper respecting `still` mode. */
export function Reveal({
  variant = 'up',
  delay = 0,
  duration = 0.34,
  className,
  style,
  children,
}: {
  key?: string | number
  variant?: RevealVariant
  delay?: number
  duration?: number
  className?: string
  style?: React.CSSProperties
  children: React.ReactNode
}) {
  const { still } = useSlideMotion()

  if (still) {
    return (
      <div className={className} style={style}>
        {children}
      </div>
    )
  }

  return (
    <motion.div
      onUpdate={keepOffWaapi}
      initial={VARIANT_INITIAL[variant]}
      animate={VARIANT_FINAL[variant]}
      transition={{ duration, delay, ease: EASE_SETTLE }}
      style={style}
      className={className}
    >
      {children}
    </motion.div>
  )
}

/**
 * Vietnamese-locale numeric counter with cubic ease-out, synced to `still` & `replayKey`.
 * Renders exact final `to` immediately when `still === true` (PDF/PPTX export & reduced motion).
 */
export function CountUp({
  to,
  decimals = 0,
  prefix = '',
  suffix = '',
  duration = 780,
  delayMs = 120,
  className = '',
}: {
  to: number
  decimals?: number
  prefix?: string
  suffix?: string
  duration?: number
  delayMs?: number
  className?: string
}) {
  const { still, replayKey } = useSlideMotion()
  const spanRef = useRef<HTMLSpanElement | null>(null)
  const [val, setVal] = useState(still ? to : 0)

  useEffect(() => {
    if (still || spanRef.current?.closest('[data-edit-locked="1"]')) {
      setVal(to)
      return
    }
    setVal(0)
    let frame = 0
    let timeoutId = 0

    const startAnim = () => {
      if (!spanRef.current?.isConnected || spanRef.current.closest('[data-edit-locked="1"]')) return
      const start = performance.now()
      const tick = (now: number) => {
        if (!spanRef.current?.isConnected || spanRef.current.closest('[data-edit-locked="1"]')) return
        const p = Math.min(1, (now - start) / duration)
        const eased = 1 - Math.pow(1 - p, 3)
        setVal(to * eased)
        if (p < 1) {
          frame = requestAnimationFrame(tick)
        } else {
          setVal(to)
        }
      }
      frame = requestAnimationFrame(tick)
    }

    if (delayMs > 0) {
      timeoutId = window.setTimeout(startAnim, delayMs)
    } else {
      startAnim()
    }

    return () => {
      window.clearTimeout(timeoutId)
      cancelAnimationFrame(frame)
    }
  }, [to, duration, delayMs, still, replayKey])

  const current = still ? to : val
  const signPrefix = to < 0 ? '−' : ''
  const formatted = Math.abs(current).toLocaleString('vi-VN', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  })

  return (
    <span ref={spanRef} data-countup="true" className={`tabular ${className}`}>
      {prefix}
      {signPrefix}
      {formatted}
      {suffix}
    </span>
  )
}

/** GPU-accelerated bar growth from left, right, bottom, or center. */
export function MotionBar({
  direction = 'right',
  delay = 0.16,
  duration = 0.54,
  className = '',
  style,
  children,
}: {
  direction?: 'right' | 'left' | 'up' | 'center'
  delay?: number
  duration?: number
  className?: string
  style?: React.CSSProperties
  children?: React.ReactNode
}) {
  const { still } = useSlideMotion()

  if (still) {
    return (
      <div className={className} style={style}>
        {children}
      </div>
    )
  }

  const isVertical = direction === 'up'
  const origin =
    direction === 'left'
      ? 'right center'
      : direction === 'center'
        ? 'center center'
        : direction === 'up'
          ? 'center bottom'
          : 'left center'

  return (
    <motion.div
      onUpdate={keepOffWaapi}
      initial={isVertical ? { scaleY: 0, opacity: 0.35 } : { scaleX: 0, opacity: 0.35 }}
      animate={isVertical ? { scaleY: 1, opacity: 1 } : { scaleX: 1, opacity: 1 }}
      transition={{ duration, delay, ease: EASE_SETTLE }}
      style={{ transformOrigin: origin, ...style }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
