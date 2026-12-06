import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Compass, Layers3, Target } from 'lucide-react'

import { Reveal, keepOffWaapi, useSlideMotion } from '../shared/motion/primitives'
import { EASE_SETTLE } from '../shared/motion/transitions'
import { Slide } from '../shared/thesis/Slide'

const GOALS = [
  {
    n: '01',
    goal: 'Hệ thống hóa cơ sở lý luận',
    chapter: 'Chương 1 & Chương 2',
    detail: 'Chuẩn hóa quy trình kế toán CPSX & tính giá thành theo Thông tư 99/2025/TT-BTC, VAS và KTQT.',
  },
  {
    n: '02',
    goal: 'Khảo sát đặc điểm & tổ chức',
    chapter: 'Chương 3 (3.1 – 3.2)',
    detail: 'Làm rõ quy trình gia công inox, bộ máy kế toán tập trung và đối tượng tập hợp chi phí theo mã/lệnh.',
  },
  {
    n: '03',
    goal: 'Phân tích thực trạng số liệu',
    chapter: 'Chương 3 (3.3 – 3.5)',
    detail: 'Đối chiếu hóa đơn, phiếu kho, Sổ Cái TK 621–622–627–154, bảng giá thành 90 mã và dự toán T07/2026.',
  },
  {
    n: '04',
    goal: 'Đề xuất giải pháp khả thi',
    chapter: 'Chương 4',
    detail: 'Hoàn thiện mã vật tư, định mức, phân bổ SXC theo giờ máy, phân tích biến động ΔP/ΔQ và số dư đảm phí.',
  },
]

const METHODS = [
  { name: 'Thu thập dữ liệu', desc: 'Giáo trình, TT 99/2025; BCTC 2023–2025, chứng từ và sổ sách MISA T07/2026.' },
  { name: 'Phân tích & đối chiếu', desc: 'Tổng hợp theo khoản mục, đối chiếu chéo chứng từ – Sổ Cái – thẻ S37-DN, so sánh dự toán.' },
  { name: 'Đề xuất giải pháp', desc: 'Gắn trực tiếp từng kiến nghị với nguyên nhân tồn tại, bảo đảm tính khả thi tại doanh nghiệp.' },
]

export default function MucTieuPhuongPhap() {
  const { still } = useSlideMotion()
  const [focused, setFocused] = useState<number | null>(null)

  return (
    <Slide
      part="Giới thiệu"
      n={5}
      title="MỤC TIÊU, PHƯƠNG PHÁP VÀ PHẠM VI NGHIÊN CỨU"
      lead="Bốn mục tiêu cụ thể gắn chặt với kết cấu 4 chương và hệ thống phương pháp đối chiếu thực chứng"
      source="Phần Mở đầu khóa luận (Mục 2 – Mục 5)."
    >
      <div className="grid min-h-0 flex-1 grid-cols-[1.36fr_0.94fr] items-stretch gap-[1.85cqw]">
        {/* Left: 4 Specific Goals mapped to 4 Chapters */}
        <div className="flex flex-col rounded-[0.8cqw] border border-[#d5e2ee] bg-white px-[1.8cqw] py-[1.3cqw]">
          <div className="flex items-center gap-[0.6cqw] border-b border-[#d5e2ee] pb-[0.55cqw]">
            <Target className="h-[1.3cqw] w-[1.3cqw] text-[#2366a3]" strokeWidth={2} />
            <h3 className="text-[1.22cqw] font-semibold uppercase text-[#12365a]">
              Mục tiêu cụ thể &amp; Kết cấu 4 chương
            </h3>
          </div>

          <div className="mt-[0.55cqw] grid grid-cols-[15.2cqw_1fr] gap-x-[1.3cqw] border-b-2 border-[#12365a] pb-[0.45cqw] text-[1.06cqw] font-semibold uppercase text-[#12365a]">
            <span>Mục tiêu / Chương</span>
            <span>Nội dung trọng tâm</span>
          </div>

          <div className="flex flex-1 flex-col divide-y divide-[#d5e2ee]">
            {GOALS.map((g, idx) => {
              const isFocused = focused === idx
              const isDimmed = focused !== null && focused !== idx

              if (still) {
                return (
                  <div
                    key={g.n}
                    className="grid flex-1 grid-cols-[15.2cqw_1fr] items-center gap-x-[1.3cqw] py-[0.85cqw]"
                  >
                    <div>
                      <div className="text-[1.22cqw] font-semibold leading-[1.3] text-[#12365a]">
                        <span className="mr-[0.4cqw] font-bold text-[#2366a3]">{g.n}.</span>
                        {g.goal}
                      </div>
                      <div className="mt-[0.22cqw] text-[0.98cqw] font-medium text-[#508ead]">{g.chapter}</div>
                    </div>
                    <p className="text-justify text-[1.18cqw] leading-[1.42] text-[#202b38]">{g.detail}</p>
                  </div>
                )
              }

              return (
                <motion.div
                  key={g.n}
                  onUpdate={keepOffWaapi}
                  onClick={() => setFocused((cur) => (cur === idx ? null : idx))}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{
                    opacity: isDimmed ? 0.42 : 1,
                    x: isFocused ? 4 : 0,
                  }}
                  whileHover={{ x: 3 }}
                  transition={{
                    opacity: { duration: 0.22, delay: focused === null ? 0.1 + idx * 0.06 : 0 },
                    x: { duration: 0.24, delay: focused === null ? 0.1 + idx * 0.06 : 0, ease: EASE_SETTLE },
                  }}
                  className={`grid flex-1 grid-cols-[15.2cqw_1fr] items-center gap-x-[1.3cqw] rounded-[0.35cqw] px-[0.35cqw] py-[0.85cqw] cursor-pointer select-none ${
                    isFocused ? 'bg-[#eef5fa]' : ''
                  }`}
                >
                  <div>
                    <div className="text-[1.22cqw] font-semibold leading-[1.3] text-[#12365a]">
                      <span className="mr-[0.4cqw] font-bold text-[#2366a3]">{g.n}.</span>
                      {g.goal}
                    </div>
                    <div className="mt-[0.22cqw] text-[0.98cqw] font-medium text-[#508ead]">{g.chapter}</div>
                  </div>
                  <p className="text-justify text-[1.18cqw] leading-[1.42] text-[#202b38]">{g.detail}</p>
                </motion.div>
              )
            })}
          </div>
        </div>

        {/* Right: Methods + Scope */}
        <div className="flex min-h-0 flex-col justify-between gap-[0.9cqw]">
          <Reveal
            variant="right"
            delay={0.18}
            className="flex min-h-0 flex-1 flex-col justify-between rounded-[0.8cqw] border border-[#d5e2ee] bg-white px-[1.5cqw] py-[1cqw]"
          >
            <div className="flex items-center gap-[0.55cqw] border-b border-[#d5e2ee] pb-[0.45cqw]">
              <Layers3 className="h-[1.25cqw] w-[1.25cqw] text-[#2366a3]" strokeWidth={2} />
              <h3 className="text-[1.16cqw] font-semibold uppercase text-[#12365a]">3 Nhóm phương pháp nghiên cứu</h3>
            </div>

            <div className="mt-[0.55cqw] flex min-h-0 flex-1 flex-col justify-between gap-[0.5cqw]">
              {METHODS.map((m, i) => (
                <Reveal
                  key={m.name}
                  variant="up"
                  delay={0.24 + i * 0.06}
                  className="rounded-[0.5cqw] bg-[#eef5fa] px-[1.05cqw] py-[0.6cqw]"
                >
                  <div className="text-[1.1cqw] font-bold text-[#12365a]">{m.name}</div>
                  <div className="mt-[0.12cqw] text-[1.02cqw] leading-[1.34] text-[#202b38]">{m.desc}</div>
                </Reveal>
              ))}
            </div>
          </Reveal>

          <Reveal
            variant="scale"
            delay={0.34}
            className="rounded-[0.8cqw] bg-[#12365a] px-[1.5cqw] py-[1cqw] text-white"
          >
            <div className="flex items-center gap-[0.55cqw]">
              <Compass className="h-[1.22cqw] w-[1.22cqw] text-[#dceaf4]" strokeWidth={2} />
              <h3 className="text-[1.14cqw] font-semibold uppercase tracking-[0.02em] text-[#dceaf4]">
                Đối tượng &amp; Phạm vi nghiên cứu
              </h3>
            </div>
            <dl className="mt-[0.55cqw] space-y-[0.34cqw] text-[1.04cqw] leading-[1.36]">
              <div className="flex gap-[0.55cqw]">
                <dt className="w-[6.8cqw] shrink-0 font-semibold text-[#dceaf4]">Đối tượng:</dt>
                <dd className="text-white/90">Tập hợp, phân bổ CPSX &amp; tính giá thành sản phẩm công nghiệp.</dd>
              </div>
              <div className="flex gap-[0.55cqw]">
                <dt className="w-[6.8cqw] shrink-0 font-semibold text-[#dceaf4]">Không gian:</dt>
                <dd className="text-white/90">Công ty Cổ phần Inox An Phát (Hoàng Mai, Hà Nội).</dd>
              </div>
              <div className="flex gap-[0.55cqw]">
                <dt className="w-[6.8cqw] shrink-0 font-semibold text-[#dceaf4]">Thời gian:</dt>
                <dd className="text-white/90">KQKD 2023–2025 · Chứng từ &amp; Sổ Cái T07/2026 · Dự toán 2026.</dd>
              </div>
            </dl>
          </Reveal>
        </div>
      </div>
    </Slide>
  )
}
