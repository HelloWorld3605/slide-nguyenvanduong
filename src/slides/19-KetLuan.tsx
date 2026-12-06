import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { CheckCircle2, Compass, ShieldAlert } from 'lucide-react'

import { Reveal, keepOffWaapi, useSlideMotion } from '../shared/motion/primitives'
import { EASE_SETTLE } from '../shared/motion/transitions'
import { Slide } from '../shared/thesis/Slide'

const FINDINGS = [
  {
    k: 'Cơ sở lý luận',
    v: 'Hệ thống hóa khung KTTC (Thông tư 99/2025/TT-BTC, VAS 01–04), KTQT định mức – dự toán – biến động và KSNB.',
  },
  {
    k: 'Thực trạng KTTC',
    v: 'Kỳ 07/2026 tập hợp đúng 3.621.814.569 đ cho 90 mã (NVLTT 92,75%); đối chiếu khớp lô TP26.176 (18.244,96 đ/Cái).',
  },
  {
    k: 'Thực trạng KTQT',
    v: 'Giá vốn chiếm 95,62% DT năm 2025 gây lỗ 2,10 tỷ; T07 tiết kiệm 1,69% so dự toán nhưng thiếu tách ΔP/ΔQ và Biến–Định phí.',
  },
  {
    k: 'Giải pháp đề xuất',
    v: 'Chuẩn hóa mã, phân bổ SXC theo giờ máy, đối chiếu lương–TK 622, phân tích ΔP/ΔQ và báo cáo Số dư đảm phí trên MISA.',
  },
]

export default function KetLuan() {
  const { still } = useSlideMotion()
  const [focused, setFocused] = useState<number | null>(null)

  return (
    <Slide
      part="Kết luận"
      n={19}
      title="KẾT LUẬN VÀ HƯỚNG PHÁT TRIỂN"
      lead="Khóa luận hoàn thành cả 4 mục tiêu nghiên cứu, đồng thời chỉ rõ giới hạn dữ liệu và định hướng mở rộng"
      source="Phần Kết luận khóa luận."
    >
      <div className="grid min-h-0 flex-1 grid-cols-[1.22fr_0.98fr] gap-[2cqw]">
        {/* Left: Interactive 4 Key Conclusions */}
        <Reveal
          variant="left"
          delay={0.1}
          className="flex flex-col rounded-[0.8cqw] border border-[#d5e2ee] bg-white px-[1.7cqw] py-[1.35cqw]"
        >
          <div className="flex items-center gap-[0.6cqw]">
            <CheckCircle2 className="h-[1.3cqw] w-[1.3cqw] text-[#2366a3]" strokeWidth={2} />
            <h3 className="text-[1.22cqw] font-semibold uppercase text-[#12365a]">Kết quả chính đạt được</h3>
          </div>

          <div className="mt-[0.75cqw] grid grid-cols-[11.5cqw_1fr] gap-x-[1.1cqw] border-b-2 border-[#12365a] pb-[0.45cqw] text-[1.04cqw] font-semibold text-[#12365a]">
            <span>Phương diện</span>
            <span>Nội dung tổng kết</span>
          </div>

          <div className="flex flex-1 flex-col divide-y divide-[#d5e2ee]">
            {FINDINGS.map((f, i) => {
              const isDimmed = focused !== null && focused !== i
              const isFocused = focused === i

              if (still) {
                return (
                  <div
                    key={f.k}
                    className="grid flex-1 grid-cols-[11.5cqw_1fr] items-center gap-x-[1.1cqw] py-[0.9cqw] text-[1.16cqw] leading-[1.42]"
                  >
                    <span className="font-semibold text-[#12365a]">{f.k}</span>
                    <span className="text-justify font-normal text-[#202b38]">{f.v}</span>
                  </div>
                )
              }

              return (
                <motion.div
                  key={f.k}
                  onUpdate={keepOffWaapi}
                  onClick={() => setFocused((cur) => (cur === i ? null : i))}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{
                    opacity: isDimmed ? 0.38 : 1,
                    x: isFocused ? 5 : 0,
                  }}
                  whileHover={{ x: 4 }}
                  transition={{
                    opacity: { duration: 0.24, delay: focused === null ? 0.16 + i * 0.065 : 0 },
                    x: { duration: 0.26, delay: focused === null ? 0.16 + i * 0.065 : 0, ease: EASE_SETTLE },
                  }}
                  className={`grid flex-1 grid-cols-[11.5cqw_1fr] items-center gap-x-[1.1cqw] rounded-[0.35cqw] px-[0.35cqw] py-[0.9cqw] text-[1.16cqw] leading-[1.42] cursor-pointer select-none ${
                    isFocused ? 'bg-[#eef5fa]' : ''
                  }`}
                >
                  <span className="font-semibold text-[#12365a]">{f.k}</span>
                  <span className="text-justify font-normal text-[#202b38]">{f.v}</span>
                </motion.div>
              )
            })}
          </div>
        </Reveal>

        {/* Right: Limitations & Future Directions */}
        <div className="flex flex-col justify-between gap-[1.15cqw]">
          <Reveal
            variant="scale"
            delay={0.28}
            className="flex flex-1 flex-col justify-center rounded-[0.8cqw] border border-[#c3d9ea] bg-[#dceaf4] px-[1.75cqw] py-[1.35cqw] text-[#12365a]"
          >
            <div className="flex items-center gap-[0.6cqw]">
              <ShieldAlert className="h-[1.3cqw] w-[1.3cqw] text-[#12365a]" strokeWidth={2} />
              <h3 className="text-[1.2cqw] font-semibold uppercase">Hạn chế &amp; Phạm vi</h3>
            </div>
            <ul className="mt-[0.8cqw] list-disc space-y-[0.72cqw] pl-[1.4cqw] text-justify text-[1.14cqw] font-normal leading-[1.46] text-[#202b38]">
              <Reveal variant="up" delay={0.34}>
                <li>Chứng từ, sổ sách kế toán phân tích tập trung ở kỳ tháng 07/2026.</li>
              </Reveal>
              <Reveal variant="up" delay={0.4}>
                <li>Chưa có điều kiện khảo sát sâu dữ liệu sản phẩm dở dang cho hợp đồng kéo dài nhiều kỳ.</li>
              </Reveal>
              <Reveal variant="up" delay={0.46}>
                <li>Chưa đo lường đầy đủ toàn bộ chuỗi giá trị tài chính – thương mại ngoài sản xuất.</li>
              </Reveal>
            </ul>
          </Reveal>

          <Reveal
            variant="scale"
            delay={0.42}
            className="flex flex-1 flex-col justify-center rounded-[0.8cqw] bg-[#12365a] px-[1.75cqw] py-[1.35cqw] text-white"
          >
            <div className="flex items-center gap-[0.6cqw]">
              <Compass className="h-[1.3cqw] w-[1.3cqw] text-[#dceaf4]" strokeWidth={2} />
              <h3 className="text-[1.2cqw] font-semibold uppercase text-[#dceaf4]">Hướng nghiên cứu tiếp theo</h3>
            </div>
            <ul className="mt-[0.8cqw] list-disc space-y-[0.72cqw] pl-[1.4cqw] text-justify text-[1.14cqw] font-normal leading-[1.46] text-white/90">
              <Reveal variant="up" delay={0.48}>
                <li>Mở rộng chuỗi đối chiếu thực tế nhiều tháng liên tiếp để kiểm nghiệm biến động theo mùa vụ.</li>
              </Reveal>
              <Reveal variant="up" delay={0.54}>
                <li>Thử nghiệm phân bổ khấu hao theo giờ máy thực tế và đối chiếu chênh lệch giá thành đơn vị.</li>
              </Reveal>
              <Reveal variant="up" delay={0.6}>
                <li>Đánh giá hiệu quả cải thiện biên lợi nhuận sau khi áp dụng báo cáo Số dư đảm phí.</li>
              </Reveal>
            </ul>
          </Reveal>
        </div>
      </div>
    </Slide>
  )
}
