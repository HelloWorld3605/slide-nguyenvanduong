import React from 'react'
import { motion } from 'framer-motion'

import logoHou from '../assets/logo-hou.png'
import logoInox from '../assets/logo-inox-an-phat.png'
import { useDeckNav } from '../shared/motion/deckContext'
import { keepOffWaapi, Reveal, useSlideMotion } from '../shared/motion/primitives'
import { EASE_SETTLE } from '../shared/motion/transitions'
import { HexCornerGraphic } from '../shared/thesis/HexCornerGraphic'

export default function LoiCamOn() {
  const { still } = useSlideMotion()
  const { currentIndex, totalSlides } = useDeckNav()

  return (
    <section className="paper relative h-full w-full overflow-hidden font-sans text-[#202b38]">
      {still ? (
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[0.4cqw] bg-gradient-to-r from-[#12365a] via-[#2366a3] to-[#508ead]" />
      ) : (
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.55, ease: EASE_SETTLE }}
          onUpdate={keepOffWaapi}
          style={{ transformOrigin: 'left center' }}
          className="pointer-events-none absolute inset-x-0 top-0 h-[0.4cqw] bg-gradient-to-r from-[#12365a] via-[#2366a3] to-[#508ead]"
        />
      )}
      {still ? (
        <div className="wash-right pointer-events-none absolute inset-0" />
      ) : (
        <motion.div
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: EASE_SETTLE }}
          onUpdate={keepOffWaapi}
          className="wash-right pointer-events-none absolute inset-0"
        />
      )}

      <HexCornerGraphic variant="content" />

      <div className="relative z-10 flex h-full flex-col justify-between px-[4.2cqw] pb-[1.8cqw] pt-[2.3cqw]">
        {/* Top bar: dual logos left + centered university hierarchy */}
        <div className="relative flex items-start justify-center">
          <div className="absolute left-0 top-0 flex items-center gap-[0.85cqw]">
            {still ? (
              <>
                <img
                  src={logoHou}
                  alt="Logo Trường Đại học Mở Hà Nội"
                  className="h-[5.1cqw] w-[5.1cqw] object-contain"
                />
                <div className="flex h-[5.1cqw] w-[5.1cqw] items-center justify-center rounded-[0.6cqw] border border-[#d5e2ee] bg-white p-[0.3cqw] shadow-[0_2px_8px_rgba(18,54,90,0.06)]">
                  <img
                    src={logoInox}
                    alt="Logo Công ty Cổ phần Inox An Phát"
                    className="h-full w-full object-contain"
                  />
                </div>
              </>
            ) : (
              <>
                <motion.img
                  src={logoHou}
                  alt="Logo Trường Đại học Mở Hà Nội"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ type: 'spring', stiffness: 320, damping: 22, delay: 0.05 }}
                  onUpdate={keepOffWaapi}
                  className="h-[5.1cqw] w-[5.1cqw] object-contain"
                />
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ type: 'spring', stiffness: 320, damping: 22, delay: 0.12 }}
                  onUpdate={keepOffWaapi}
                  className="flex h-[5.1cqw] w-[5.1cqw] items-center justify-center rounded-[0.6cqw] border border-[#d5e2ee] bg-white p-[0.3cqw] shadow-[0_2px_8px_rgba(18,54,90,0.06)]"
                >
                  <img
                    src={logoInox}
                    alt="Logo Công ty Cổ phần Inox An Phát"
                    className="h-full w-full object-contain"
                  />
                </motion.div>
              </>
            )}
          </div>

          <Reveal variant="down" delay={0.05} className="text-center uppercase leading-[1.45] tracking-[0.02em]">
            <div className="text-[1.34cqw] font-semibold text-[#202b38]">TRƯỜNG ĐẠI HỌC MỞ HÀ NỘI</div>
            <div className="text-[1.34cqw] font-bold text-[#12365a]">KHOA KINH TẾ</div>
          </Reveal>
        </div>

        {/* Main centered Thank You block */}
        <div className="mx-auto flex w-full max-w-[78cqw] flex-col items-center text-center">
          <Reveal variant="clip" delay={0.14} duration={0.38}>
            <div className="text-[2.15cqw] font-semibold uppercase tracking-[0.04em] text-[#2366a3]">
              CHÚNG EM XIN TRÂN TRỌNG
            </div>
          </Reveal>
          <Reveal variant="clip" delay={0.24} duration={0.42}>
            <h2 className="mt-[0.4cqw] whitespace-nowrap text-[4.05cqw] font-bold uppercase tracking-[0.01em] text-[#12365a]">
              CẢM ƠN HỘI ĐỒNG
            </h2>
          </Reveal>

          {still ? (
            <div className="mx-auto my-[1.35cqw] h-[0.22cqw] w-[8cqw] rounded-full bg-[#508ead]" />
          ) : (
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.4, delay: 0.34, ease: EASE_SETTLE }}
              onUpdate={keepOffWaapi}
              style={{ transformOrigin: 'center' }}
              className="mx-auto my-[1.35cqw] h-[0.22cqw] w-[8cqw] rounded-full bg-[#508ead]"
            />
          )}

          <Reveal variant="up" delay={0.38}>
            <p className="text-[1.45cqw] font-medium text-[#4b5d70]">
              Chúng em xin lắng nghe câu hỏi và góp ý của quý Thầy Cô trong Hội đồng
            </p>
          </Reveal>

          <Reveal variant="up" delay={0.46} className="mt-[2.2cqw] space-y-[0.42cqw] text-[1.2cqw]">
            <div className="font-bold text-[#12365a]">Nhóm 71 · Lớp K32KT4 · Ngành Kế toán</div>
            <div className="font-medium text-[#202b38]">
              Nguyễn Văn Dương · Chu Thị Lan Anh · Hoàng Thị Thu Thảo · Bùi Hồng Thuỳ
            </div>
            <div className="font-normal text-[#4b5d70]">Giảng viên hướng dẫn: ThS. Nguyễn Thị Thu Thủy</div>
          </Reveal>
        </div>

        {/* Bottom centered Hà Nội, 2026 + bottom-right slide number */}
        <footer className="relative flex items-center justify-center pt-[0.5cqw]">
          <Reveal variant="fade" delay={0.54}>
            <span className="text-[1.18cqw] font-semibold text-[#12365a]">Hà Nội, 2026</span>
          </Reveal>
          <span data-edit-ignore="true" className="absolute right-0 bottom-0 tabular text-[0.94cqw] font-medium text-[#4b5d70]">
            {String(currentIndex + 1 || 20).padStart(2, '0')} / {String(totalSlides).padStart(2, '0')}
          </span>
        </footer>
      </div>
    </section>
  )
}
