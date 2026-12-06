import React from 'react'
import { motion } from 'framer-motion'
import { THESIS_SECTIONS, useDeckNav } from '../motion/deckContext'
import { keepOffWaapi, useSlideMotion } from '../motion/primitives'
import { EASE_SETTLE } from '../motion/transitions'
import { HexCornerGraphic } from './HexCornerGraphic'

/**
 * Shared frame for every content slide of the thesis deck: banking-blue canvas,
 * top-left rounded pill navigation bar, bold title, lead line, italic source,
 * and bottom-right slide numbering.
 */
export function Slide({
  part,
  n,
  title,
  lead,
  source,
  wash = 'tr',
  children,
}: {
  part?: string
  n: number
  title: string
  lead?: React.ReactNode
  source?: string
  wash?: 'tr' | 'bl' | 'none'
  children?: React.ReactNode
}) {
  const { still } = useSlideMotion()
  const { currentIndex, totalSlides, activeSectionId, goToSection } = useDeckNav()
  const slideNum = String(currentIndex + 1 || n).padStart(2, '0')
  const slideTotal = String(totalSlides).padStart(2, '0')

  const headerContent = (
    <header data-edit-ignore="true" className="flex items-center justify-between" aria-label={part || 'Điều hướng'}>
      <nav
        aria-label="Điều hướng các phần"
        className="inline-flex flex-nowrap whitespace-nowrap items-center gap-[0.25cqw] rounded-full border border-[#d5e2ee] bg-white/92 px-[0.45cqw] py-[0.25cqw] shadow-[0_1px_4px_rgba(18,54,90,0.05)]"
      >
        {THESIS_SECTIONS.map((sec) => {
          const isActive = activeSectionId === sec.id
          return (
            <button
              key={sec.id}
              type="button"
              onClick={() => goToSection(sec.id)}
              title={sec.fullLabel}
              className={`whitespace-nowrap rounded-[0.55cqw] px-[0.95cqw] py-[0.26cqw] text-[0.92cqw] transition-colors duration-150 cursor-pointer ${
                isActive
                  ? 'bg-[#12365a] font-semibold text-white'
                  : 'font-medium text-[#202b38] hover:bg-[#dceaf4]/70 hover:text-[#12365a]'
              }`}
            >
              {sec.label}
            </button>
          )
        })}
      </nav>
    </header>
  )

  return (
    <section className="paper relative h-full w-full overflow-hidden font-sans text-[#202b38]">
      {wash === 'tr' &&
        (still ? (
          <div className="wash-tr pointer-events-none absolute inset-0" />
        ) : (
          <motion.div
            onUpdate={keepOffWaapi}
            initial={{ opacity: 0, scale: 1.03 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, ease: EASE_SETTLE }}
            className="wash-tr pointer-events-none absolute inset-0"
          />
        ))}
      {wash === 'bl' &&
        (still ? (
          <div className="wash-bl pointer-events-none absolute inset-0" />
        ) : (
          <motion.div
            onUpdate={keepOffWaapi}
            initial={{ opacity: 0, scale: 1.03 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, ease: EASE_SETTLE }}
            className="wash-bl pointer-events-none absolute inset-0"
          />
        ))}

      <HexCornerGraphic variant="content" />

      <div className="relative z-10 flex h-full flex-col px-[4.6cqw] pb-[1.5cqw] pt-[1.5cqw]">
        {still ? (
          headerContent
        ) : (
          <motion.div
            onUpdate={keepOffWaapi}
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, delay: 0.02, ease: EASE_SETTLE }}
          >
            {headerContent}
          </motion.div>
        )}

        {still ? (
          <h2 className="mt-[0.85cqw] text-[2.45cqw] font-bold uppercase leading-[1.16] tracking-[-0.015em] text-[#12365a]">
            {title}
          </h2>
        ) : (
          <motion.h2
            onUpdate={keepOffWaapi}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.05, ease: EASE_SETTLE }}
            className="mt-[0.85cqw] text-[2.45cqw] font-bold uppercase leading-[1.16] tracking-[-0.015em] text-[#12365a]"
          >
            {title}
          </motion.h2>
        )}

        {lead &&
          (still ? (
            <p className="mt-[0.38cqw] max-w-[82cqw] text-[1.3cqw] font-medium leading-[1.35] text-[#4b5d70]">{lead}</p>
          ) : (
            <motion.p
              onUpdate={keepOffWaapi}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.28, delay: 0.1, ease: EASE_SETTLE }}
              className="mt-[0.38cqw] max-w-[82cqw] text-[1.3cqw] font-medium leading-[1.35] text-[#4b5d70]"
            >
              {lead}
            </motion.p>
          ))}

        <div className="mt-[1.15cqw] flex min-h-0 flex-1 flex-col">{children}</div>

        <footer className="mt-[0.75cqw] flex items-end justify-between gap-[2cqw] border-t border-[#d5e2ee]/80 pt-[0.45cqw]">
          <div className="min-w-0">
            {source && (
              <span className="block truncate text-[0.86cqw] italic font-normal text-[#6e7f91]">
                Nguồn: {source}
              </span>
            )}
          </div>
          <span data-edit-ignore="true" className="shrink-0 whitespace-nowrap tabular text-[0.94cqw] font-medium text-[#4b5d70]">
            {slideNum} / {slideTotal}
          </span>
        </footer>
      </div>
    </section>
  )
}
