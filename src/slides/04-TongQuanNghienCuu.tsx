import React from 'react'
import { BookOpenCheck, FileText, Scale, SearchCheck } from 'lucide-react'

import { Reveal } from '../shared/motion/primitives'
import { Slide } from '../shared/thesis/Slide'

const LEGAL_CARDS = [
  { label: 'Luật nền tảng', detail: 'Luật Kế toán 88/2015/QH13 · BLLĐ 45/2019 · BHXH 41/2024' },
  { label: 'Chế độ kế toán', detail: 'Thông tư 99/2025/TT-BTC (trực tiếp) · TT 45/2013 về khấu hao' },
  { label: 'Chuẩn mực VAS', detail: 'VAS 01 (Chung) · VAS 02 (HTK) · VAS 03, 04 (TSCĐ) · VAS 16' },
  { label: 'Thuế & Nghị định', detail: 'Luật GTGT 48/2024 · TNDN 67/2025 · NĐ 174/2016 & 132/2026' },
]

const PRIOR_STUDIES = [
  {
    badge: 'Nghiên cứu 01 · ĐH Mở Hà Nội (2025)',
    author: 'Nguyễn Thị Thảo Vân',
    topic: 'Công ty TNHH MTV 153 – Chiến Thắng',
    strengths: 'Phân công vị trí kế toán rõ ràng; kiểm soát tốt vật tư qua phối hợp kho – sản xuất – kế toán.',
    gaps: 'Xử lý dữ liệu còn thủ công; phân bổ SXC theo tiêu thức ước tính; thiếu phân tích biến động chi phí và báo cáo quản trị.',
  },
  {
    badge: 'Nghiên cứu 02 · Học viện Tài chính',
    author: 'Luận văn ThS. Phạm Thị Son',
    topic: 'Công ty TNHH SX & TM An Hưng',
    strengths: 'Làm rõ quy trình lệnh sản xuất – phiếu xuất điện tử; ứng dụng phần mềm tính giá thành gắn với giá vốn xuất khẩu.',
    gaps: 'Đánh giá sản phẩm dở dang cuối kỳ theo tỷ lệ hoàn thành ước tính mang tính chủ quan, dễ gây sai lệch giá thành.',
  },
]

export default function TongQuanNghienCuu() {
  return (
    <Slide
      part="Giới thiệu"
      n={4}
      title="TỔNG QUAN PHÁP LÝ VÀ CÁC NGHIÊN CỨU TRƯỚC"
      lead="Kế thừa khung pháp lý hiện hành theo Thông tư 99/2025/TT-BTC và khoảng trống từ các đề tài trước"
      source="Chương 1 khóa luận (Mục 1.1 – 1.3)."
      wash="bl"
    >
      <div className="flex min-h-0 flex-1 flex-col justify-between gap-[1.15cqw]">
        {/* Top strip: Legal Framework */}
        <Reveal
          variant="up"
          delay={0.08}
          className="rounded-[0.8cqw] border border-[#d5e2ee] bg-white px-[1.6cqw] py-[1.05cqw]"
        >
          <div className="mb-[0.65cqw] flex items-center gap-[0.6cqw] text-[1.15cqw] font-semibold uppercase tracking-[0.02em] text-[#12365a]">
            <Scale className="h-[1.3cqw] w-[1.3cqw] text-[#2366a3]" strokeWidth={2} />
            <span>Cơ sở văn bản pháp lý áp dụng</span>
          </div>
          <div className="grid grid-cols-4 gap-[0.9cqw]">
            {LEGAL_CARDS.map((card, i) => (
              <Reveal
                key={card.label}
                variant="scale"
                delay={0.12 + i * 0.05}
                className="rounded-[0.55cqw] border border-[#c3d9ea] bg-[#eef5fa] px-[1cqw] py-[0.72cqw]"
              >
                <div className="text-[1.08cqw] font-bold text-[#12365a]">{card.label}</div>
                <div className="mt-[0.25cqw] text-[1.02cqw] leading-[1.35] text-[#202b38]">{card.detail}</div>
              </Reveal>
            ))}
          </div>
        </Reveal>

        {/* Middle: 2 Prior studies comparison */}
        <div className="grid min-h-0 flex-1 grid-cols-2 gap-[1.5cqw]">
          {PRIOR_STUDIES.map((study, idx) => (
            <Reveal
              key={study.author}
              variant={idx === 0 ? 'left' : 'right'}
              delay={0.2 + idx * 0.08}
              className="flex flex-col justify-between rounded-[0.8cqw] border border-[#d5e2ee] bg-white px-[1.75cqw] py-[1.25cqw]"
            >
              <div>
                <div className="flex items-center justify-between gap-[0.6cqw] border-b border-[#d5e2ee] pb-[0.55cqw]">
                  <span className="inline-flex items-center gap-[0.45cqw] text-[1.06cqw] font-semibold text-[#2366a3]">
                    <FileText className="h-[1.2cqw] w-[1.2cqw]" strokeWidth={2} />
                    {study.badge}
                  </span>
                </div>
                <div className="mt-[0.65cqw] flex items-baseline justify-between gap-[0.8cqw]">
                  <h3 className="text-[1.36cqw] font-bold text-[#12365a]">{study.topic}</h3>
                  <span className="shrink-0 text-[1.06cqw] font-medium text-[#4b5d70]">{study.author}</span>
                </div>
              </div>

              <div className="mt-[0.85cqw] grid flex-1 grid-cols-1 gap-[0.75cqw]">
                <div className="rounded-[0.55cqw] bg-[#eef5fa] px-[1.1cqw] py-[0.8cqw]">
                  <div className="text-[1.02cqw] font-bold uppercase text-[#2366a3]">Thành công đạt được</div>
                  <p className="mt-[0.22cqw] text-justify text-[1.15cqw] leading-[1.4] text-[#202b38]">
                    {study.strengths}
                  </p>
                </div>
                <div className="rounded-[0.55cqw] border border-[#b85c28]/25 bg-[#fdf6f2] px-[1.1cqw] py-[0.8cqw]">
                  <div className="text-[1.02cqw] font-bold uppercase text-[#b85c28]">Hạn chế cần khắc phục</div>
                  <p className="mt-[0.22cqw] text-justify text-[1.15cqw] leading-[1.4] text-[#202b38]">
                    {study.gaps}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Bottom navy gap & orientation bar */}
        <Reveal
          variant="up"
          delay={0.38}
          className="flex items-center justify-between gap-[1.5cqw] rounded-[0.8cqw] bg-[#12365a] px-[1.85cqw] py-[1.05cqw] text-white"
        >
          <div className="flex items-center gap-[0.8cqw] shrink-0">
            <span className="flex h-[2.4cqw] w-[2.4cqw] items-center justify-center rounded-[0.55cqw] bg-[#508ead]/35 text-[#dceaf4]">
              <SearchCheck className="h-[1.35cqw] w-[1.35cqw]" strokeWidth={2} />
            </span>
            <div>
              <div className="text-[0.98cqw] font-semibold uppercase tracking-[0.03em] text-[#dceaf4]">
                Khoảng trống nghiên cứu
              </div>
              <div className="text-[1.24cqw] font-bold">Định hướng tại Inox An Phát</div>
            </div>
          </div>
          <p className="border-l border-white/20 pl-[1.4cqw] text-justify text-[1.16cqw] leading-[1.44] text-white/90">
            Đi sâu kiểm tra tiêu thức phân bổ SXC (khi khấu hao máy móc chiếm tỷ trọng lớn), đối chiếu liên thông chứng
            từ – Sổ Cái MISA SME 2026 và bổ sung phân tích biến động giá – lượng, số dư đảm phí phục vụ quản trị.
          </p>
        </Reveal>
      </div>
    </Slide>
  )
}
