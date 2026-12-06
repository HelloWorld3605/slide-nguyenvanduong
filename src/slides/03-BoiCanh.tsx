import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { BookMarked, Briefcase, Factory, TrendingUp } from 'lucide-react'

import { CountUp, Reveal, keepOffWaapi, useSlideMotion } from '../shared/motion/primitives'
import { EASE_SETTLE } from '../shared/motion/transitions'
import { Slide } from '../shared/thesis/Slide'

const ITEMS = [
  {
    n: '01',
    icon: Factory,
    tone: 'bg-[#dceaf4] text-[#12365a] border border-[#c3d9ea]',
    badgeTone: 'bg-[#12365a] text-white',
    title: 'Tính cấp thiết thực tiễn',
    text: 'Ngành gia công inox chịu biến động giá thép, niken và chi phí khấu hao máy CNC/laser lớn; kiểm soát chi phí là điều kiện cải thiện biên lợi nhuận.',
  },
  {
    n: '02',
    icon: BookMarked,
    tone: 'bg-[#508ead] text-white',
    badgeTone: 'bg-white/20 text-white',
    title: 'Ý nghĩa lý luận',
    text: 'Hệ thống hóa khung kế toán chi phí và giá thành theo Thông tư 99/2025/TT-BTC kết hợp chuẩn mực VAS 01–04 và kế toán quản trị hiện đại.',
  },
  {
    n: '03',
    icon: Briefcase,
    tone: 'bg-[#12365a] text-white',
    badgeTone: 'bg-[#508ead] text-white',
    title: 'Ý nghĩa thực tiễn',
    text: 'Đánh giá chứng từ, sổ sách và giá thành tại Inox An Phát, từ đó đề xuất giải pháp nâng cao độ chính xác giá thành và hỗ trợ quyết định giá bán.',
  },
]

export default function BoiCanh() {
  const { still } = useSlideMotion()
  const [focused, setFocused] = useState<number | null>(null)

  return (
    <Slide
      part="Giới thiệu"
      n={3}
      title="BỐI CẢNH, LÝ DO CHỌN ĐỀ TÀI VÀ Ý NGHĨA"
      lead="Áp lực giá vốn gia tăng tại Inox An Phát đặt ra yêu cầu cấp thiết về kiểm soát chi phí và tính đúng giá thành"
      source="Phần Mở đầu & Bảng kết quả kinh doanh 2023–2025, Công ty Cổ phần Inox An Phát."
    >
      <div className="grid min-h-0 flex-1 grid-cols-[0.88fr_1.12fr] items-stretch gap-[2.2cqw] py-[0.65cqw]">
        {/* Left block: Context & Key pressuring metrics */}
        <Reveal
          variant="left"
          delay={0.1}
          className="flex h-full flex-col justify-between rounded-[0.8cqw] border border-[#d5e2ee] border-l-[0.38cqw] border-l-[#2366a3] bg-white px-[2.1cqw] py-[1.85cqw] shadow-[0_2px_12px_rgba(18,54,90,0.04)]"
        >
          <div>
            <div className="flex items-center gap-[0.75cqw]">
              <span className="flex h-[2.45cqw] w-[2.45cqw] items-center justify-center rounded-[0.55cqw] bg-[#dceaf4] text-[#12365a]">
                <TrendingUp className="h-[1.32cqw] w-[1.32cqw]" strokeWidth={1.9} />
              </span>
              <h3 className="text-[1.42cqw] font-semibold uppercase tracking-[0.01em] text-[#12365a]">
                Bối cảnh doanh nghiệp
              </h3>
            </div>

            <div className="mt-[1.3cqw] space-y-[1.2cqw] text-justify text-[1.28cqw] font-normal leading-[1.5] text-[#202b38]">
              <Reveal variant="up" delay={0.16}>
                <p>
                  Công ty Cổ phần Inox An Phát chuyên gia công cơ khí, cắt laser, chấn gấp CNC và sản xuất sản phẩm
                  inox (SUS 304, 201, 316) theo cả lô tiêu chuẩn lẫn đơn hàng riêng.
                </p>
              </Reveal>
              <Reveal variant="up" delay={0.24}>
                <p className="text-[#4b5d70]">
                  Giai đoạn 2023–2025, tỷ trọng giá vốn hàng bán trên doanh thu thuần tăng liên tục từ{' '}
                  <span className="font-semibold text-[#12365a]">93,56%</span> lên{' '}
                  <span className="font-semibold text-[#b85c28]">95,62%</span>, dẫn tới lỗ sau thuế năm 2025 gần{' '}
                  <span className="font-semibold text-[#12365a]">2,10 tỷ đồng</span>.
                </p>
              </Reveal>
            </div>
          </div>

          <Reveal variant="up" delay={0.32} className="mt-[1.2cqw] grid grid-cols-2 gap-[1cqw] border-t border-[#d5e2ee] pt-[1.15cqw]">
            <div className="rounded-[0.55cqw] bg-[#f7f9fc] px-[1.1cqw] py-[0.9cqw]">
              <div className="text-[0.92cqw] font-semibold uppercase text-[#b85c28]">Giá vốn / Doanh thu 2025</div>
              <div className="mt-[0.22cqw] text-[1.68cqw] font-bold text-[#12365a]">
                <CountUp to={95.62} decimals={2} suffix="%" delayMs={300} duration={700} />
              </div>
              <div className="text-[0.92cqw] text-[#6e7f91]">Tăng +2,06 đpt so với 2023</div>
            </div>
            <div className="rounded-[0.55cqw] bg-[#f7f9fc] px-[1.1cqw] py-[0.9cqw]">
              <div className="text-[0.92cqw] font-semibold uppercase text-[#508ead]">NVLTT / CPSX T07/2026</div>
              <div className="mt-[0.22cqw] text-[1.68cqw] font-bold text-[#12365a]">
                <CountUp to={92.75} decimals={2} suffix="%" delayMs={360} duration={700} />
              </div>
              <div className="text-[0.92cqw] text-[#6e7f91]">3.359,36 / 3.621,81 triệu đ</div>
            </div>
          </Reveal>
        </Reveal>

        {/* Right block: 3 equal-height numbered pillars */}
        <ol className="flex h-full flex-col justify-between gap-[1.1cqw]">
          {ITEMS.map((item, idx) => {
            const Icon = item.icon
            const isFocused = focused === idx
            const isDimmed = focused !== null && focused !== idx

            if (still) {
              return (
                <li
                  key={item.n}
                  className={`flex flex-1 flex-col justify-center rounded-[0.8cqw] px-[1.8cqw] py-[1.3cqw] ${item.tone}`}
                >
                  <div className="flex items-center justify-between gap-[1cqw]">
                    <div className="flex items-center gap-[0.85cqw]">
                      <span
                        className={`inline-flex h-[2.45cqw] w-[2.45cqw] shrink-0 items-center justify-center rounded-[0.55cqw] text-[1.18cqw] font-bold tabular ${item.badgeTone}`}
                      >
                        {item.n}
                      </span>
                      <h3 className="text-[1.4cqw] font-semibold leading-[1.26]">{item.title}</h3>
                    </div>
                    <Icon className="h-[1.5cqw] w-[1.5cqw] shrink-0 opacity-75" strokeWidth={1.8} />
                  </div>
                  <p className="mt-[0.6cqw] pl-[3.3cqw] text-justify text-[1.22cqw] font-normal leading-[1.45] opacity-90">
                    {item.text}
                  </p>
                </li>
              )
            }

            return (
              <motion.li
                key={item.n}
                onUpdate={keepOffWaapi}
                onClick={() => setFocused((cur) => (cur === idx ? null : idx))}
                initial={{ opacity: 0, x: 24 }}
                animate={{
                  opacity: isDimmed ? 0.42 : 1,
                  x: isFocused ? -5 : 0,
                  scale: isFocused ? 1.015 : 1,
                }}
                whileHover={{ x: -4 }}
                transition={{
                  opacity: { duration: 0.24, delay: focused === null ? 0.16 + idx * 0.09 : 0 },
                  x: { duration: 0.28, delay: focused === null ? 0.16 + idx * 0.09 : 0, ease: EASE_SETTLE },
                  scale: { type: 'spring', stiffness: 360, damping: 24 },
                }}
                className={`flex flex-1 flex-col justify-center rounded-[0.8cqw] px-[1.8cqw] py-[1.3cqw] cursor-pointer select-none ${item.tone}`}
              >
                <div className="flex items-center justify-between gap-[1cqw]">
                  <div className="flex items-center gap-[0.85cqw]">
                    <motion.span
                      onUpdate={keepOffWaapi}
                      initial={{ scale: 0.6, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ type: 'spring', stiffness: 350, damping: 20, delay: 0.2 + idx * 0.09 }}
                      className={`inline-flex h-[2.45cqw] w-[2.45cqw] shrink-0 items-center justify-center rounded-[0.55cqw] text-[1.18cqw] font-bold tabular ${item.badgeTone}`}
                    >
                      {item.n}
                    </motion.span>
                    <h3 className="text-[1.4cqw] font-semibold leading-[1.26]">{item.title}</h3>
                  </div>
                  <Icon className="h-[1.5cqw] w-[1.5cqw] shrink-0 opacity-75" strokeWidth={1.8} />
                </div>
                <p className="mt-[0.6cqw] pl-[3.3cqw] text-justify text-[1.22cqw] font-normal leading-[1.45] opacity-90">
                  {item.text}
                </p>
              </motion.li>
            )
          })}
        </ol>
      </div>
    </Slide>
  )
}
