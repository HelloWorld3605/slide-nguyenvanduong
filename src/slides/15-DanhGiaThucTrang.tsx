import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { AlertTriangle, CheckCircle2 } from 'lucide-react'

import { Reveal, keepOffWaapi, useSlideMotion } from '../shared/motion/primitives'
import { EASE_SETTLE } from '../shared/motion/transitions'
import { Slide } from '../shared/thesis/Slide'

const STRENGTHS = [
  {
    n: '01',
    title: 'Phân loại & kết chuyển chuẩn TT 99/2025',
    desc: 'Hạch toán rõ 3 khoản mục trên TK 621, 622, 627 và kết chuyển khớp đúng 3.621.814.569 đ vào TK 154 trên MISA SME 2026.',
  },
  {
    n: '02',
    title: 'Quản lý chứng từ vật tư theo lô sản xuất',
    desc: 'Từ Hóa đơn 344, Phiếu NK1915 đến Phiếu XK86.496 truy vết trực tiếp 204 kg Mn1 (6,77 tr đ) cho lô TP26.176.',
  },
  {
    n: '03',
    title: 'Chi tiết SXC và bảng giá thành 90 mã',
    desc: 'Tách 6 tiểu khoản TK 6271–6278 (nhận diện khấu hao 56,91%) và lập bảng giá thành riêng cho 90 mã quy cách.',
  },
  {
    n: '04',
    title: 'Bước đầu lập dự toán 12 tháng năm 2026',
    desc: 'Xây dựng dự toán theo tháng (43,14 tỷ/năm), bước đầu phân tách định phí khấu hao và sử dụng sản phẩm quy đổi.',
  },
]

const WEAKNESSES = [
  {
    n: '01',
    title: 'Mã vật tư & bảng lương chưa liên thông chặt',
    desc: 'Chứng từ kho, Sổ Cái và bảng giá thành thiếu trường mã liên kết thống nhất; lương bảng thanh toán chưa đối chiếu thuyết minh với TK 622.',
  },
  {
    n: '02',
    title: 'Phân bổ NCTT & SXC theo duy nhất NVLTT',
    desc: 'Phân bổ toàn bộ khấu hao máy móc (56,91% SXC) theo giá trị phôi inox làm sai lệch giá thành giữa hàng gia công CNC và hàng cuộn.',
  },
  {
    n: '03',
    title: 'Dự toán tổng hợp, thiếu định mức theo mác thép',
    desc: 'Dự toán dừng ở toàn phân xưởng, chưa có định mức vật tư – giờ máy chuẩn cho từng mác SUS 304/201/316 hay đơn hàng đơn chiếc.',
  },
  {
    n: '04',
    title: 'Thiếu tách Biến phí–Định phí & biến động ΔP/ΔQ',
    desc: 'Chưa có báo cáo số dư đảm phí để hỗ trợ quyết định giá bán khi giá vốn chiếm tới 95,62% doanh thu.',
  },
]

export default function DanhGiaThucTrang() {
  const { still } = useSlideMotion()
  const [selectedSide, setSelectedSide] = useState<'left' | 'right' | null>(null)

  return (
    <Slide
      part="Thực trạng"
      n={15}
      title="ĐÁNH GIÁ CHUNG THỰC TRẠNG: THÀNH QUẢ VÀ HẠN CHẾ"
      lead="Hệ thống kế toán tài chính vận hành ổn định nhưng còn bốn điểm nghẽn trọng yếu cần hoàn thiện cho quản trị"
      source="Mục 3.5 & Bảng 3.5.1, Bảng 3.5.2 khóa luận."
    >
      <div className="grid min-h-0 flex-1 grid-cols-2 gap-[1.8cqw]">
        {/* Left: Strengths */}
        <Reveal
          variant="left"
          delay={0.08}
          className={`flex flex-col rounded-[0.85cqw] border border-[#c3d9ea] bg-white px-[1.65cqw] py-[1.25cqw] transition-opacity ${
            selectedSide === 'right' ? 'opacity-55' : 'opacity-100'
          }`}
        >
          <button
            type="button"
            onClick={() => setSelectedSide((s) => (s === 'left' ? null : 'left'))}
            className="flex items-center justify-between border-b-2 border-[#2366a3] pb-[0.55cqw] text-left cursor-pointer"
          >
            <div className="flex items-center gap-[0.6cqw]">
              <CheckCircle2 className="h-[1.38cqw] w-[1.38cqw] text-[#2366a3]" strokeWidth={2.2} />
              <h3 className="text-[1.26cqw] font-bold uppercase text-[#12365a]">Thành quả đạt được</h3>
            </div>
            <span className="rounded-full bg-[#dceaf4] px-[0.75cqw] py-[0.15cqw] text-[0.96cqw] font-bold text-[#12365a]">
              4 Điểm mạnh
            </span>
          </button>

          <div className="mt-[0.85cqw] flex flex-1 flex-col justify-between gap-[0.75cqw]">
            {STRENGTHS.map((item, idx) =>
              still ? (
                <div key={item.n} className="flex flex-1 gap-[0.85cqw] rounded-[0.6cqw] bg-[#eef5fa] px-[1.1cqw] py-[0.8cqw]">
                  <span className="flex h-[2.1cqw] w-[2.1cqw] shrink-0 items-center justify-center rounded-[0.45cqw] bg-[#2366a3] text-[1.02cqw] font-bold text-white tabular">
                    {item.n}
                  </span>
                  <div>
                    <div className="text-[1.16cqw] font-bold text-[#12365a]">{item.title}</div>
                    <p className="mt-[0.18cqw] text-justify text-[1.06cqw] leading-[1.4] text-[#202b38]">{item.desc}</p>
                  </div>
                </div>
              ) : (
                <motion.div
                  key={item.n}
                  onUpdate={keepOffWaapi}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  whileHover={{ x: 3 }}
                  transition={{ duration: 0.28, delay: 0.14 + idx * 0.07, ease: EASE_SETTLE }}
                  className="flex flex-1 gap-[0.85cqw] rounded-[0.6cqw] bg-[#eef5fa] px-[1.1cqw] py-[0.8cqw]"
                >
                  <span className="flex h-[2.1cqw] w-[2.1cqw] shrink-0 items-center justify-center rounded-[0.45cqw] bg-[#2366a3] text-[1.02cqw] font-bold text-white tabular">
                    {item.n}
                  </span>
                  <div>
                    <div className="text-[1.16cqw] font-bold text-[#12365a]">{item.title}</div>
                    <p className="mt-[0.18cqw] text-justify text-[1.06cqw] leading-[1.4] text-[#202b38]">{item.desc}</p>
                  </div>
                </motion.div>
              ),
            )}
          </div>
        </Reveal>

        {/* Right: Weaknesses */}
        <Reveal
          variant="right"
          delay={0.14}
          className={`flex flex-col rounded-[0.85cqw] border border-[#b85c28]/30 bg-white px-[1.65cqw] py-[1.25cqw] transition-opacity ${
            selectedSide === 'left' ? 'opacity-55' : 'opacity-100'
          }`}
        >
          <button
            type="button"
            onClick={() => setSelectedSide((s) => (s === 'right' ? null : 'right'))}
            className="flex items-center justify-between border-b-2 border-[#b85c28] pb-[0.55cqw] text-left cursor-pointer"
          >
            <div className="flex items-center gap-[0.6cqw]">
              <AlertTriangle className="h-[1.38cqw] w-[1.38cqw] text-[#b85c28]" strokeWidth={2.2} />
              <h3 className="text-[1.26cqw] font-bold uppercase text-[#b85c28]">Hạn chế cần hoàn thiện</h3>
            </div>
            <span className="rounded-full bg-[#fdf6f2] px-[0.75cqw] py-[0.15cqw] text-[0.96cqw] font-bold text-[#b85c28]">
              4 Điểm nghẽn
            </span>
          </button>

          <div className="mt-[0.85cqw] flex flex-1 flex-col justify-between gap-[0.75cqw]">
            {WEAKNESSES.map((item, idx) =>
              still ? (
                <div
                  key={item.n}
                  className="flex flex-1 gap-[0.85cqw] rounded-[0.6cqw] border border-[#b85c28]/18 bg-[#fdf6f2] px-[1.1cqw] py-[0.8cqw]"
                >
                  <span className="flex h-[2.1cqw] w-[2.1cqw] shrink-0 items-center justify-center rounded-[0.45cqw] bg-[#b85c28] text-[1.02cqw] font-bold text-white tabular">
                    {item.n}
                  </span>
                  <div>
                    <div className="text-[1.16cqw] font-bold text-[#12365a]">{item.title}</div>
                    <p className="mt-[0.18cqw] text-justify text-[1.06cqw] leading-[1.4] text-[#202b38]">{item.desc}</p>
                  </div>
                </div>
              ) : (
                <motion.div
                  key={item.n}
                  onUpdate={keepOffWaapi}
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  whileHover={{ x: -3 }}
                  transition={{ duration: 0.28, delay: 0.18 + idx * 0.07, ease: EASE_SETTLE }}
                  className="flex flex-1 gap-[0.85cqw] rounded-[0.6cqw] border border-[#b85c28]/18 bg-[#fdf6f2] px-[1.1cqw] py-[0.8cqw]"
                >
                  <span className="flex h-[2.1cqw] w-[2.1cqw] shrink-0 items-center justify-center rounded-[0.45cqw] bg-[#b85c28] text-[1.02cqw] font-bold text-white tabular">
                    {item.n}
                  </span>
                  <div>
                    <div className="text-[1.16cqw] font-bold text-[#12365a]">{item.title}</div>
                    <p className="mt-[0.18cqw] text-justify text-[1.06cqw] leading-[1.4] text-[#202b38]">{item.desc}</p>
                  </div>
                </motion.div>
              ),
            )}
          </div>
        </Reveal>
      </div>
    </Slide>
  )
}
