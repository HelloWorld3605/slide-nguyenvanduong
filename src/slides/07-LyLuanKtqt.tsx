import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { BarChart2, Cpu, ShieldCheck } from 'lucide-react'

import { Reveal, keepOffWaapi, useSlideMotion } from '../shared/motion/primitives'
import { EASE_SETTLE } from '../shared/motion/transitions'
import { Slide } from '../shared/thesis/Slide'
import { Tex } from '../shared/thesis/Tex'

const PILLARS = [
  {
    num: '01',
    icon: BarChart2,
    title: 'Phân loại chi phí quản trị',
    accent: 'border-t-[0.35cqw] border-t-[#508ead]',
    badge: 'bg-[#dceaf4] text-[#12365a]',
    points: [
      { k: 'Biến phí', v: 'Biến đổi tỷ lệ theo sản lượng (NVLTT, lương sản phẩm, điện vận hành).' },
      { k: 'Định phí', v: 'Cố định theo quy mô kỳ (khấu hao TSCĐ, lương quản lý xưởng).' },
      { k: 'Ứng dụng', v: 'Phân tích Số dư đảm phí (CVP) và điểm hòa vốn để định giá bán.' },
    ],
  },
  {
    num: '02',
    icon: ShieldCheck,
    title: 'Định mức, Dự toán & Biến động',
    accent: 'border-t-[0.35cqw] border-t-[#2366a3]',
    badge: 'bg-[#2366a3] text-white',
    points: [
      { k: 'Định mức KT–KT', v: 'Xây dựng mức tiêu hao vật tư, giờ công và giờ máy chuẩn cho từng quy cách.' },
      { k: 'Dự toán ngân sách', v: 'Lập dự toán 12 tháng gắn kế hoạch sản lượng và tồn kho an toàn.' },
      { k: 'Phân tích biến động', v: 'Tách bạch chênh lệch Giá (ΔP) và Lượng (ΔQ) để quy trách nhiệm bộ phận.' },
    ],
  },
  {
    num: '03',
    icon: Cpu,
    title: 'Kiểm soát nội bộ & Kế toán máy',
    accent: 'border-t-[0.35cqw] border-t-[#12365a]',
    badge: 'bg-[#12365a] text-white',
    points: [
      { k: 'Kiểm soát nội bộ', v: 'Phê duyệt phân quyền xuất vật tư, kiểm kê vật chất và đối chiếu chéo.' },
      { k: '5 Hình thức ghi sổ', v: 'Theo TT 99/2025: NKC, CTGS, NK–SC, Nhật ký–Chứng từ và Kế toán máy.' },
      { k: 'Kế toán máy (MISA)', v: 'Tự động hóa kết chuyển 621–622–627–154, cảnh báo vượt định mức tức thời.' },
    ],
  },
]

export default function LyLuanKtqt() {
  const { still } = useSlideMotion()
  const [focused, setFocused] = useState<number | null>(null)

  return (
    <Slide
      part="Cơ sở lý luận"
      n={7}
      title="KẾ TOÁN QUẢN TRỊ, KIỂM SOÁT NỘI BỘ VÀ KẾ TOÁN MÁY"
      lead="Kết hợp phân loại biến phí – định phí, dự toán linh hoạt và tự động hóa sổ sách để hỗ trợ điều hành"
      source="Chương 2 khóa luận (Mục 2.3 – 2.5) · Thông tư 99/2025/TT-BTC."
      wash="bl"
    >
      <div className="flex min-h-0 flex-1 flex-col justify-between gap-[1.15cqw]">
        <div className="grid min-h-0 flex-1 grid-cols-3 gap-[1.45cqw]">
          {PILLARS.map((p, idx) => {
            const Icon = p.icon
            const isFocused = focused === idx
            const isDimmed = focused !== null && focused !== idx

            const body = (
              <>
                <div className="flex items-center justify-between border-b border-[#d5e2ee] pb-[0.75cqw]">
                  <div className="flex items-center gap-[0.65cqw]">
                    <span
                      className={`inline-flex h-[2.2cqw] w-[2.2cqw] items-center justify-center rounded-[0.5cqw] text-[1.08cqw] font-bold tabular ${p.badge}`}
                    >
                      {p.num}
                    </span>
                    <h3 className="text-[1.26cqw] font-bold leading-[1.25] text-[#12365a]">{p.title}</h3>
                  </div>
                  <Icon className="h-[1.45cqw] w-[1.45cqw] shrink-0 text-[#508ead]" strokeWidth={1.9} />
                </div>

                <div className="mt-[0.95cqw] flex flex-1 flex-col justify-between gap-[0.8cqw]">
                  {p.points.map((pt) => (
                    <div key={pt.k} className="rounded-[0.55cqw] bg-[#f7f9fc] px-[1.05cqw] py-[0.82cqw]">
                      <div className="text-[1.08cqw] font-bold text-[#2366a3]">{pt.k}</div>
                      <p className="mt-[0.22cqw] text-justify text-[1.12cqw] leading-[1.42] text-[#202b38]">{pt.v}</p>
                    </div>
                  ))}
                </div>
              </>
            )

            if (still) {
              return (
                <div
                  key={p.num}
                  className={`flex flex-col rounded-[0.8cqw] border border-[#d5e2ee] ${p.accent} bg-white px-[1.45cqw] py-[1.25cqw]`}
                >
                  {body}
                </div>
              )
            }

            return (
              <motion.div
                key={p.num}
                onUpdate={keepOffWaapi}
                onClick={() => setFocused((cur) => (cur === idx ? null : idx))}
                initial={{ opacity: 0, y: 16 }}
                animate={{
                  opacity: isDimmed ? 0.42 : 1,
                  y: isFocused ? -4 : 0,
                  scale: isFocused ? 1.015 : 1,
                }}
                whileHover={{ y: -3 }}
                transition={{
                  opacity: { duration: 0.24, delay: focused === null ? 0.1 + idx * 0.08 : 0 },
                  y: { duration: 0.28, delay: focused === null ? 0.1 + idx * 0.08 : 0, ease: EASE_SETTLE },
                  scale: { type: 'spring', stiffness: 360, damping: 24 },
                }}
                className={`flex flex-col rounded-[0.8cqw] border border-[#d5e2ee] ${p.accent} bg-white px-[1.45cqw] py-[1.25cqw] shadow-[0_2px_10px_rgba(18,54,90,0.04)] cursor-pointer select-none`}
              >
                {body}
              </motion.div>
            )
          })}
        </div>

        {/* Bottom integration strip */}
        <Reveal
          variant="up"
          delay={0.4}
          className="flex items-center justify-between gap-[1.6cqw] rounded-[0.75cqw] border border-[#c3d9ea] bg-[#dceaf4] px-[1.7cqw] py-[0.95cqw]"
        >
          <div className="text-[1.06cqw] font-semibold text-[#12365a]">
            Kết nối KTTC + KTQT: <span className="font-normal">Sổ sách chuẩn TT 99/2025 cung cấp dữ liệu tin cậy cho phân tích</span>{' '}
            <Tex>{String.raw`\Delta P,\; \Delta Q`}</Tex> <span className="font-normal">và</span>{' '}
            <Tex>{String.raw`\text{Số dư đảm phí}`}</Tex>.
          </div>
          <span className="shrink-0 rounded-full bg-[#12365a] px-[1.1cqw] py-[0.3cqw] text-[1.02cqw] font-semibold text-white">
            Sẵn sàng phân tích thực trạng
          </span>
        </Reveal>
      </div>
    </Slide>
  )
}
