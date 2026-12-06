import React from 'react'
import { motion } from 'framer-motion'

import logoHou from '../assets/logo-hou.png'
import logoInox from '../assets/logo-inox-an-phat.png'
import { useDeckNav } from '../shared/motion/deckContext'
import { keepOffWaapi, Reveal, useSlideMotion } from '../shared/motion/primitives'
import { EASE_SETTLE } from '../shared/motion/transitions'
import { HexCornerGraphic } from '../shared/thesis/HexCornerGraphic'

const MEMBERS = [
  { idx: '1', name: 'Nguyễn Văn Dương', id: '23A4101D0052' },
  { idx: '2', name: 'Chu Thị Lan Anh', id: '23A4101D0004' },
  { idx: '3', name: 'Hoàng Thị Thu Thảo', id: '23A4101D0237' },
  { idx: '4', name: 'Bùi Hồng Thuỳ', id: '23A4101D0254' },
]

export default function Cover() {
  const { still } = useSlideMotion()
  const { currentIndex, totalSlides } = useDeckNav()

  return (
    <section className="paper relative h-full w-full overflow-hidden font-sans text-[#202b38]">
      {still ? (
        <div className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[0.4cqw] bg-gradient-to-r from-[#12365a] via-[#2366a3] to-[#508ead]" />
      ) : (
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.55, ease: EASE_SETTLE }}
          onUpdate={keepOffWaapi}
          style={{ transformOrigin: 'left center' }}
          className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[0.4cqw] bg-gradient-to-r from-[#12365a] via-[#2366a3] to-[#508ead]"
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

      <div className="relative z-10 flex h-full flex-col justify-between px-[3.8cqw] pb-[1.7cqw] pt-[2.1cqw]">
        {/* Top bar: dual logos left + centered university hierarchy */}
        <div className="relative flex items-start justify-center">
          <div className="absolute left-0 top-0 flex items-center gap-[0.85cqw]">
            {still ? (
              <>
                <img
                  src={logoHou}
                  alt="Logo Trường Đại học Mở Hà Nội"
                  className="h-[5.4cqw] w-[5.4cqw] object-contain"
                />
                <div className="flex h-[5.4cqw] w-[5.4cqw] items-center justify-center rounded-[0.65cqw] border border-[#d5e2ee] bg-white p-[0.35cqw] shadow-[0_2px_8px_rgba(18,54,90,0.06)]">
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
                  className="h-[5.4cqw] w-[5.4cqw] object-contain"
                />
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ type: 'spring', stiffness: 320, damping: 22, delay: 0.12 }}
                  onUpdate={keepOffWaapi}
                  className="flex h-[5.4cqw] w-[5.4cqw] items-center justify-center rounded-[0.65cqw] border border-[#d5e2ee] bg-white p-[0.35cqw] shadow-[0_2px_8px_rgba(18,54,90,0.06)]"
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

          <Reveal variant="down" delay={0.05} className="text-center uppercase leading-[1.42] tracking-[0.025em]">
            <div className="text-[1.48cqw] font-semibold text-[#202b38]">TRƯỜNG ĐẠI HỌC MỞ HÀ NỘI</div>
            <div className="text-[1.48cqw] font-bold text-[#12365a]">KHOA KINH TẾ</div>
          </Reveal>
        </div>

        {/* Centered Thesis Type & Topic */}
        <div className="mx-auto flex w-full max-w-[90cqw] flex-col items-center text-center">
          <Reveal variant="up" delay={0.12}>
            <div className="text-[3.05cqw] font-bold uppercase tracking-[0.025em] text-[#12365a]">
              KHÓA LUẬN TỐT NGHIỆP
            </div>
            <div className="mt-[0.35cqw] text-[1.42cqw] font-medium text-[#508ead]">
              Ngành Kế toán · Hệ Chính quy · Khóa 2023–2027
            </div>
          </Reveal>

          <Reveal variant="clip" delay={0.2} duration={0.4} className="mt-[1.85cqw] w-full">
            <h1 className="mx-auto w-full text-center text-[2.05cqw] font-bold uppercase leading-[1.42] tracking-[-0.015em] text-[#2366a3]">
              <span className="block">Kế toán chi phí sản xuất và tính giá thành sản phẩm</span>
              <span className="block">tại Công ty Cổ phần Inox An Phát</span>
            </h1>
          </Reveal>

          {/* Compact crisp metadata block: Nhóm 71 · Lớp K32KT4 (2x2 grid) + GVHD */}
          <Reveal
            variant="up"
            delay={0.3}
            duration={0.34}
            className="mt-[2.1cqw] w-full max-w-[66cqw] rounded-[0.85cqw] border border-[#d5e2ee] bg-white/95 px-[2.1cqw] py-[1.35cqw] shadow-[0_6px_22px_rgba(18,54,90,0.06)]"
          >
            <div className="flex items-center justify-between border-b border-[#d5e2ee] pb-[0.75cqw] text-[1.28cqw]">
              <div className="flex items-center gap-[0.65cqw]">
                <span className="rounded-full bg-[#12365a] px-[0.85cqw] py-[0.18cqw] text-[1.08cqw] font-semibold uppercase tracking-[0.03em] text-white">
                  Nhóm 71
                </span>
                <span className="font-semibold text-[#12365a]">Lớp K32KT4</span>
              </div>
              <div className="text-[#202b38]">
                <span className="font-medium text-[#4b5d70]">Giảng viên hướng dẫn: </span>
                <span className="font-bold text-[#12365a]">ThS. Nguyễn Thị Thu Thủy</span>
              </div>
            </div>

            <div className="mt-[0.9cqw] grid grid-cols-2 gap-x-[2cqw] gap-y-[0.55cqw] text-left text-[1.24cqw]">
              {MEMBERS.map((m, idx) => (
                <Reveal
                  key={m.id}
                  variant="up"
                  delay={0.36 + idx * 0.05}
                  duration={0.26}
                  className="flex items-center justify-between rounded-[0.45cqw] bg-[#f7f9fc] px-[0.95cqw] py-[0.48cqw]"
                >
                  <span className="font-semibold text-[#12365a]">
                    <span className="mr-[0.45cqw] text-[#508ead]">{m.idx}.</span>
                    {m.name}
                  </span>
                  <span className="tabular font-medium text-[#4b5d70]">{m.id}</span>
                </Reveal>
              ))}
            </div>
          </Reveal>
        </div>

        {/* Bottom centered Hà Nội, 2026 + bottom-right slide number */}
        <footer className="relative flex items-center justify-center pt-[0.4cqw]">
          <Reveal variant="fade" delay={0.54}>
            <span className="text-[1.32cqw] font-semibold text-[#12365a]">Hà Nội, 2026</span>
          </Reveal>
          <span data-edit-ignore="true" className="absolute right-0 bottom-0 tabular text-[0.94cqw] font-medium text-[#4b5d70]">
            {String(currentIndex + 1 || 1).padStart(2, '0')} / {String(totalSlides).padStart(2, '0')}
          </span>
        </footer>
      </div>
    </section>
  )
}
