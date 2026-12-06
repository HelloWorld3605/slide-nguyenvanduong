import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { BookOpen, Calculator, CheckCircle2, Factory, Lightbulb } from 'lucide-react'

import { useDeckNav } from '../shared/motion/deckContext'
import { useSlideMotion } from '../shared/motion/primitives'
import { EASE_SETTLE } from '../shared/motion/transitions'
import { Slide } from '../shared/thesis/Slide'

const ROADMAP_W = 1144
const ROADMAP_H = 490

const ROADMAP_STEPS = [
  {
    num: '01',
    title: 'Mở đầu & Tổng quan',
    subtitle: 'Tính cấp thiết, pháp lý, công trình trước và mục tiêu.',
    targetSlug: '03-boi-canh',
    icon: BookOpen,
    x: 178,
    y: 224,
    position: 'top' as const,
    featured: false,
  },
  {
    num: '02',
    title: 'Cơ sở lý luận',
    subtitle: 'KTTC theo TT 99/2025, KTQT và kiểm soát nội bộ.',
    targetSlug: '06-ly-luan-kttc',
    icon: Calculator,
    x: 375,
    y: 266,
    position: 'bottom' as const,
    featured: false,
  },
  {
    num: '03',
    title: 'Thực trạng tại Inox An Phát',
    subtitle: 'KQKD 2023–2025, sổ T07/2026, 90 mã và dự toán.',
    targetSlug: '08-gioi-thieu-dn',
    icon: Factory,
    x: 572,
    y: 224,
    position: 'top' as const,
    featured: false,
  },
  {
    num: '04',
    title: 'Giải pháp & Điểm mới',
    subtitle: 'Hoàn thiện KTTC, quản trị biến động và kiến nghị.',
    targetSlug: '16-giai-phap-kttc',
    icon: Lightbulb,
    x: 769,
    y: 266,
    position: 'bottom' as const,
    featured: false,
  },
  {
    num: '05',
    title: 'Kết luận & Hướng phát triển',
    subtitle: 'Tổng kết 4 mục tiêu, hạn chế và định hướng mở rộng.',
    targetSlug: '19-ket-luan',
    icon: CheckCircle2,
    x: 966,
    y: 224,
    position: 'top' as const,
    featured: true,
  },
]

const FLOW_SEGMENTS = [
  {
    id: 'seg-1-2',
    d: 'M 218 224 C 272 224, 282 266, 331 266',
    tipX: 336,
    tipY: 266,
    fromColor: '#9ec0d9',
    toColor: '#508ead',
  },
  {
    id: 'seg-2-3',
    d: 'M 415 266 C 469 266, 479 224, 528 224',
    tipX: 533,
    tipY: 224,
    fromColor: '#508ead',
    toColor: '#2366a3',
  },
  {
    id: 'seg-3-4',
    d: 'M 612 224 C 666 224, 676 266, 725 266',
    tipX: 730,
    tipY: 266,
    fromColor: '#2366a3',
    toColor: '#1a4f80',
  },
  {
    id: 'seg-4-5',
    d: 'M 809 266 C 863 266, 873 224, 922 224',
    tipX: 927,
    tipY: 224,
    fromColor: '#1a4f80',
    toColor: '#12365a',
  },
]

export default function LoTrinh() {
  const { goToSlug } = useDeckNav()
  const { still } = useSlideMotion()
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null)

  return (
    <Slide
      part="Tổng quan"
      n={2}
      title="TỔNG QUAN NỘI DUNG"
      lead="Lộ trình trình bày từ cơ sở lý luận đến thực trạng hạch toán và giải pháp tại Công ty CP Inox An Phát"
      wash="tr"
    >
      <div className="flex min-h-0 flex-1 items-center justify-center">
        <div className="relative h-[38.5cqw] w-full">
          {/* Winding SVG Arrow Segments & Connector Stems */}
          <svg
            viewBox={`0 0 ${ROADMAP_W} ${ROADMAP_H}`}
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
            aria-hidden="true"
          >
            <defs>
              {FLOW_SEGMENTS.map((seg) => (
                <linearGradient key={`grad-${seg.id}`} id={`grad-${seg.id}`} x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor={seg.fromColor} />
                  <stop offset="100%" stopColor={seg.toColor} />
                </linearGradient>
              ))}
            </defs>

            {FLOW_SEGMENTS.map((seg, idx) => {
              const isLit = hoveredIdx === null || idx < hoveredIdx
              const arrowD = `M ${seg.tipX - 14} ${seg.tipY - 7.5} L ${seg.tipX + 2} ${seg.tipY} L ${seg.tipX - 14} ${seg.tipY + 7.5} L ${seg.tipX - 10} ${seg.tipY} Z`

              return (
                <g
                  key={seg.id}
                  style={{
                    opacity: isLit ? 1 : 0.25,
                    transition: 'opacity 220ms ease',
                  }}
                >
                  {still ? (
                    <>
                      <path
                        d={seg.d}
                        fill="none"
                        stroke={`url(#grad-${seg.id})`}
                        strokeWidth="3.6"
                        strokeLinecap="round"
                      />
                      <path d={arrowD} fill={seg.toColor} />
                    </>
                  ) : (
                    <>
                      <motion.path
                        d={seg.d}
                        fill="none"
                        stroke={`url(#grad-${seg.id})`}
                        strokeWidth="3.6"
                        strokeLinecap="round"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{
                          duration: 0.48,
                          delay: 0.1 + idx * 0.11,
                          ease: EASE_SETTLE,
                        }}
                      />
                      <motion.path
                        d={arrowD}
                        fill={seg.toColor}
                        initial={{ opacity: 0, scale: 0.6 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{
                          duration: 0.22,
                          delay: 0.32 + idx * 0.1,
                          ease: EASE_SETTLE,
                        }}
                      />
                    </>
                  )}
                </g>
              )
            })}

            {ROADMAP_STEPS.map((item, idx) => {
              const isTop = item.position === 'top'
              const y1 = isTop ? item.y - 31 : item.y + 31
              const y2 = isTop ? item.y - 54 : item.y + 54
              const isFocused = hoveredIdx === idx
              const isDimmed = hoveredIdx !== null && hoveredIdx !== idx

              return (
                <g key={`stem-${item.num}`} opacity={isDimmed ? 0.3 : 1} style={{ transition: 'opacity 200ms ease' }}>
                  <line
                    x1={item.x}
                    y1={y1}
                    x2={item.x}
                    y2={y2}
                    stroke={isFocused || item.featured ? '#12365a' : '#508ead'}
                    strokeWidth={isFocused ? 2.8 : 2.2}
                  />
                  <circle
                    cx={item.x}
                    cy={y2}
                    r={isFocused ? 4.5 : 3.5}
                    fill={isFocused || item.featured ? '#12365a' : '#2366a3'}
                  />
                </g>
              )
            })}
          </svg>

          {/* 5 Uniform Milestones: Circle Node + Card */}
          {ROADMAP_STEPS.map((item, idx) => {
            const Icon = item.icon
            const isTop = item.position === 'top'
            const isFocused = hoveredIdx === idx
            const isDimmed = hoveredIdx !== null && hoveredIdx !== idx
            const leftPct = (item.x / ROADMAP_W) * 100
            const topPct = (item.y / ROADMAP_H) * 100
            const cardWidthPct = (352 / ROADMAP_W) * 100
            const cardLeftPct = leftPct - cardWidthPct / 2
            const cardAnchorStyle: React.CSSProperties = isTop
              ? {
                  left: `${cardLeftPct}%`,
                  width: `${cardWidthPct}%`,
                  bottom: `${((ROADMAP_H - (item.y - 56)) / ROADMAP_H) * 100}%`,
                }
              : {
                  left: `${cardLeftPct}%`,
                  width: `${cardWidthPct}%`,
                  top: `${((item.y + 56) / ROADMAP_H) * 100}%`,
                }

            const nodeClass = `absolute z-20 -translate-x-1/2 -translate-y-1/2 flex h-[4.9cqw] w-[4.9cqw] items-center justify-center rounded-full border-[0.24cqw] border-white cursor-pointer transition-shadow duration-200 ${
              item.featured || isFocused
                ? 'bg-[#12365a] text-white shadow-[0_0_0_0.3cqw_rgba(80,142,173,0.22),0_0.8cqw_1.6cqw_-0.5cqw_rgba(18,54,90,0.4)]'
                : 'bg-white text-[#12365a] ring-2 ring-[#508ead]/80 shadow-[0_0.5cqw_1.2cqw_-0.5cqw_rgba(18,54,90,0.2)] hover:bg-[#2366a3] hover:text-white'
            }`

            const cardClass = `group absolute z-10 flex h-[12.8cqw] flex-col justify-center gap-[0.55cqw] overflow-hidden rounded-[0.85cqw] px-[1.55cqw] py-[1.15cqw] text-left cursor-pointer transition-colors duration-200 ${
              item.featured
                ? 'bg-[#12365a] text-white border border-[#2366a3]/50 shadow-[0_0.8cqw_1.8cqw_-0.8cqw_rgba(18,54,90,0.42)]'
                : isFocused
                  ? 'bg-white text-[#202b38] border-2 border-[#2366a3] shadow-[0_0.8cqw_1.8cqw_-0.8cqw_rgba(18,54,90,0.25)]'
                  : 'bg-white text-[#202b38] border border-[#d5e2ee] shadow-[0_0.5cqw_1.2cqw_-0.7cqw_rgba(18,54,90,0.12)] hover:border-[#508ead]'
            }`

            const cardBody = (
              <>
                <div className="flex items-center gap-[0.65cqw]">
                  <span
                    className={`inline-block h-[0.24cqw] w-[1.85cqw] rounded-full ${
                      item.featured ? 'bg-[#dceaf4]' : 'bg-[#2366a3]'
                    }`}
                  />
                  <span
                    className={`text-[1.72cqw] font-bold leading-none tracking-[-0.01em] tabular ${
                      item.featured ? 'text-[#dceaf4]' : 'text-[#2366a3]'
                    }`}
                  >
                    {item.num}
                  </span>
                </div>
                <div
                  className={`text-[1.38cqw] font-semibold leading-[1.25] ${
                    item.featured ? 'text-white' : 'text-[#12365a]'
                  }`}
                >
                  {item.title}
                </div>
                <div
                  className={`text-[1.08cqw] font-normal leading-[1.38] ${
                    item.featured ? 'text-white/85' : 'text-[#4b5d70]'
                  }`}
                >
                  {item.subtitle}
                </div>
              </>
            )

            if (still) {
              return (
                <div key={item.num}>
                  <button
                    type="button"
                    onClick={() => goToSlug(item.targetSlug)}
                    style={{ left: `${leftPct}%`, top: `${topPct}%` }}
                    aria-label={`${item.num} ${item.title}`}
                    className={nodeClass}
                  >
                    <Icon className="h-[2.0cqw] w-[2.0cqw]" strokeWidth={1.9} />
                  </button>
                  <div
                    role="button"
                    tabIndex={0}
                    onClick={() => goToSlug(item.targetSlug)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault()
                        goToSlug(item.targetSlug)
                      }
                    }}
                    style={cardAnchorStyle}
                    className={cardClass}
                  >
                    {cardBody}
                  </div>
                </div>
              )
            }

            return (
              <div
                key={item.num}
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
              >
                <motion.button
                  type="button"
                  onClick={() => goToSlug(item.targetSlug)}
                  initial={{ scale: 0.72, opacity: 0 }}
                  animate={{
                    scale: isFocused ? 1.12 : isDimmed ? 0.94 : 1,
                    opacity: isDimmed ? 0.48 : 1,
                  }}
                  transition={{
                    type: 'spring',
                    stiffness: 340,
                    damping: 22,
                    delay: hoveredIdx === null ? 0.06 + idx * 0.075 : 0,
                  }}
                  style={{ left: `${leftPct}%`, top: `${topPct}%` }}
                  aria-label={`${item.num} ${item.title}`}
                  className={nodeClass}
                >
                  <Icon className="h-[2.0cqw] w-[2.0cqw]" strokeWidth={1.9} />
                </motion.button>

                <motion.div
                  role="button"
                  tabIndex={0}
                  onClick={() => goToSlug(item.targetSlug)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault()
                      goToSlug(item.targetSlug)
                    }
                  }}
                  initial={{ opacity: 0, y: isTop ? 10 : -10 }}
                  animate={{
                    opacity: isDimmed ? 0.5 : 1,
                    y: isFocused ? (isTop ? -4 : 4) : 0,
                    scale: isFocused ? 1.02 : isDimmed ? 0.98 : 1,
                  }}
                  transition={{
                    type: 'spring',
                    stiffness: 340,
                    damping: 26,
                    delay: hoveredIdx === null ? 0.08 + idx * 0.06 : 0,
                  }}
                  style={cardAnchorStyle}
                  className={cardClass}
                >
                  {cardBody}
                </motion.div>
              </div>
            )
          })}
        </div>
      </div>
    </Slide>
  )
}
