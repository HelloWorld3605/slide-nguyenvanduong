import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Wrench } from 'lucide-react'

import { Reveal, keepOffWaapi, useSlideMotion } from '../shared/motion/primitives'
import { EASE_SETTLE } from '../shared/motion/transitions'
import { Slide } from '../shared/thesis/Slide'

const SOLUTIONS = [
  {
    n: '01',
    name: 'Chuẩn hóa mã vật tư & chứng từ',
    depts: 'Kho – Sản xuất – Kế toán',
    output: 'Danh mục mã theo mác thép, độ dày, quy cách gắn mã lệnh SX',
    control: 'Tra cứu xuyên suốt HĐ → NK → XK → Sổ Cái nhanh theo lệnh',
  },
  {
    n: '02',
    name: 'Định mức NVL kỹ thuật (từ 0,51 kg/Cái)',
    depts: 'Kỹ thuật – Quản đốc – Thu mua',
    output: 'Định mức tiêu hao ròng + tỷ lệ hao hụt cắt phôi theo quy cách',
    control: 'Kiểm soát NVLTT (chiếm 92,75% CPSX) và phế liệu thu hồi',
  },
  {
    n: '03',
    name: 'Theo dõi giờ công & đối chiếu TK 622',
    depts: 'Nhân sự – Quản đốc – Kế toán',
    output: 'Bảng chấm giờ công theo ca/lệnh và bảng đối chiếu lương–TK 622',
    control: 'Giải thích chênh lệch trước khóa sổ; tách rõ TK 622 và TK 6271',
  },
  {
    n: '04',
    name: 'Phân bổ SXC đa tiêu thức theo nhóm',
    depts: 'Kỹ thuật – Kế toán chi phí',
    output: 'Nhật ký giờ máy cho khấu hao (56,91%) · giờ công cho quản lý PX',
    control: 'Phản ánh đúng hao phí thiết bị laser, CNC vào từng đơn hàng',
  },
  {
    n: '05',
    name: 'Liên kết Giá thành – Thành phẩm – Giá vốn',
    depts: 'Kho – Bán hàng – Kế toán',
    output: 'Bảng tổng hợp trạng thái nghiệm thu, nhập kho (155) & giao (632)',
    control: 'So sánh giá thành giữa các kỳ và đánh giá hiệu quả đơn hàng',
  },
]

export default function GiaiPhapKttc() {
  const { still } = useSlideMotion()
  const [focused, setFocused] = useState<number | null>(null)

  return (
    <Slide
      part="Giải pháp"
      n={16}
      title="GIẢI PHÁP HOÀN THIỆN DƯỚI GÓC ĐỘ KẾ TOÁN TÀI CHÍNH"
      lead="Năm giải pháp kế thừa nền tảng MISA SME 2026 hiện có, trọng tâm chuẩn hóa mã và đổi mới tiêu thức phân bổ"
      source="Mục 4.2.1 & Bảng 4.2.1 khóa luận."
      wash="bl"
    >
      <div className="flex min-h-0 flex-1 flex-col justify-between gap-[1cqw]">
        <Reveal
          variant="up"
          delay={0.08}
          className="flex min-h-0 flex-1 flex-col rounded-[0.85cqw] border border-[#d5e2ee] bg-white px-[1.65cqw] py-[1.2cqw]"
        >
          <div className="flex items-center justify-between border-b border-[#d5e2ee] pb-[0.5cqw]">
            <div className="flex items-center gap-[0.55cqw]">
              <Wrench className="h-[1.28cqw] w-[1.28cqw] text-[#2366a3]" strokeWidth={2} />
              <h3 className="text-[1.2cqw] font-semibold uppercase text-[#12365a]">
                Ma trận giải pháp tổ chức kế toán chi phí &amp; giá thành
              </h3>
            </div>
            <span className="text-[1.02cqw] font-medium text-[#508ead]">Nhấp vào từng dòng để nhấn mạnh</span>
          </div>

          <div className="mt-[0.65cqw] grid grid-cols-[1.18fr_0.78fr_1.15fr_1.15fr] gap-x-[1cqw] border-b-2 border-[#12365a] pb-[0.45cqw] text-[1.02cqw] font-bold uppercase text-[#12365a]">
            <span>Giải pháp đề xuất</span>
            <span>Bộ phận phối hợp</span>
            <span>Hồ sơ / Công cụ đầu ra</span>
            <span>Điểm kiểm soát trọng tâm</span>
          </div>

          <div className="flex min-h-0 flex-1 flex-col divide-y divide-[#d5e2ee]">
            {SOLUTIONS.map((s, idx) => {
              const isFocused = focused === idx
              const isDimmed = focused !== null && focused !== idx

              if (still) {
                return (
                  <div
                    key={s.n}
                    className="grid flex-1 grid-cols-[1.18fr_0.78fr_1.15fr_1.15fr] items-center gap-x-[1cqw] py-[0.65cqw] text-[1.08cqw] leading-[1.38]"
                  >
                    <div className="font-bold text-[#12365a]">
                      <span className="mr-[0.45cqw] text-[#2366a3]">{s.n}.</span>
                      {s.name}
                    </div>
                    <div className="font-medium text-[#2366a3]">{s.depts}</div>
                    <div className="text-[#202b38]">{s.output}</div>
                    <div className="text-[#4b5d70]">{s.control}</div>
                  </div>
                )
              }

              return (
                <motion.div
                  key={s.n}
                  onUpdate={keepOffWaapi}
                  onClick={() => setFocused((cur) => (cur === idx ? null : idx))}
                  initial={{ opacity: 0, x: -14 }}
                  animate={{
                    opacity: isDimmed ? 0.38 : 1,
                    x: isFocused ? 5 : 0,
                  }}
                  whileHover={{ x: 4 }}
                  transition={{
                    opacity: { duration: 0.22, delay: focused === null ? 0.14 + idx * 0.06 : 0 },
                    x: { duration: 0.24, delay: focused === null ? 0.14 + idx * 0.06 : 0, ease: EASE_SETTLE },
                  }}
                  className={`grid flex-1 grid-cols-[1.18fr_0.78fr_1.15fr_1.15fr] items-center gap-x-[1cqw] rounded-[0.4cqw] px-[0.4cqw] py-[0.65cqw] text-[1.08cqw] leading-[1.38] cursor-pointer select-none ${
                    isFocused ? 'bg-[#eef5fa]' : ''
                  }`}
                >
                  <div className="font-bold text-[#12365a]">
                    <span className="mr-[0.45cqw] text-[#2366a3]">{s.n}.</span>
                    {s.name}
                  </div>
                  <div className="font-medium text-[#2366a3]">{s.depts}</div>
                  <div className="text-[#202b38]">{s.output}</div>
                  <div className="text-[#4b5d70]">{s.control}</div>
                </motion.div>
              )
            })}
          </div>
        </Reveal>

        <Reveal
          variant="up"
          delay={0.46}
          className="flex items-center justify-between rounded-[0.7cqw] border border-[#c3d9ea] bg-[#dceaf4] px-[1.55cqw] py-[0.82cqw] text-[1.1cqw] font-medium text-[#12365a]"
        >
          <span>
            <span className="font-bold">Nguyên tắc triển khai:</span> Không thay đổi kết cấu tài khoản Thông tư
            99/2025/TT-BTC; bổ sung trường dữ liệu để nâng độ chính xác giá thành đơn vị.
          </span>
          <span className="shrink-0 rounded-full bg-[#12365a] px-[0.95cqw] py-[0.22cqw] text-[0.98cqw] font-semibold text-white">
            Chi phí đầu tư thấp
          </span>
        </Reveal>
      </div>
    </Slide>
  )
}
