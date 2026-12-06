import React from 'react'
import { Building2, Landmark, Sparkles } from 'lucide-react'

import { Reveal } from '../shared/motion/primitives'
import { Slide } from '../shared/thesis/Slide'

const NOVELTIES = [
  {
    n: '01',
    title: 'Tiếp cận song hành KTTC & KTQT',
    desc: 'Vận dụng đồng bộ Thông tư 99/2025/TT-BTC cùng công cụ quản trị hiện đại (biến động ΔP/ΔQ và số dư đảm phí).',
  },
  {
    n: '02',
    title: 'Đối chiếu thực chứng đa tầng',
    desc: 'Truy vết khép kín từ chứng từ nguồn (HĐ 344, NK1915, XK86.496) → Sổ Cái TK 621/622/627/154 → 90 mã và lô TP26.176.',
  },
  {
    n: '03',
    title: 'Tính khả thi cao với chi phí thấp',
    desc: 'Giải pháp thiết kế ngay trên nền tảng MISA SME 2026 và mẫu biểu hiện hành, phù hợp quy mô doanh nghiệp vừa và nhỏ.',
  },
]

const AN_PHAT_RECS = [
  {
    role: 'Ban Giám đốc',
    text: 'Ban hành quy chế phối hợp định mức; đưa báo cáo biến động chi phí và số dư đảm phí vào họp giao ban tháng.',
  },
  {
    role: 'Phòng Kế toán',
    text: 'Khai thác phân hệ giá thành & mã thống kê trên MISA SME 2026; đối chiếu chéo bảng lương – TK 622 trước khóa sổ.',
  },
  {
    role: 'Kỹ thuật & Phân xưởng',
    text: 'Ghi chép nghiêm túc nhật ký giờ máy theo lệnh, phiếu theo dõi ca và biên bản thu hồi phế liệu inox.',
  },
]

export default function DiemMoiKienNghi() {
  return (
    <Slide
      part="Giải pháp"
      n={18}
      title="ĐIỂM MỚI, TÍNH KHẢ THI VÀ KIẾN NGHỊ"
      lead="Đóng góp nổi bật của đề tài và lộ trình kiến nghị triển khai tới Bộ Tài chính cùng các bộ phận tại Inox An Phát"
      source="Mục 4.1, Mục 4.3 & Tổng hợp đóng góp khóa luận."
      wash="bl"
    >
      <div className="grid min-h-0 flex-1 grid-cols-[0.94fr_1.06fr] gap-[1.85cqw]">
        {/* Left: Novelties & Feasibility */}
        <Reveal
          variant="left"
          delay={0.08}
          className="flex flex-col justify-between rounded-[0.85cqw] bg-[#12365a] px-[1.75cqw] py-[1.45cqw] text-white"
        >
          <div>
            <div className="flex items-center gap-[0.6cqw] border-b border-white/20 pb-[0.65cqw]">
              <Sparkles className="h-[1.35cqw] w-[1.35cqw] text-[#dceaf4]" strokeWidth={2} />
              <h3 className="text-[1.24cqw] font-bold uppercase tracking-[0.02em] text-[#dceaf4]">
                Điểm mới &amp; Tính khả thi
              </h3>
            </div>

            <div className="mt-[1.05cqw] space-y-[0.95cqw]">
              {NOVELTIES.map((item, idx) => (
                <Reveal
                  key={item.n}
                  variant="up"
                  delay={0.16 + idx * 0.08}
                  className="rounded-[0.65cqw] border border-white/15 bg-white/8 px-[1.25cqw] py-[0.95cqw]"
                >
                  <div className="flex items-center gap-[0.6cqw]">
                    <span className="inline-flex h-[1.95cqw] w-[1.95cqw] items-center justify-center rounded-[0.45cqw] bg-[#508ead] text-[1.02cqw] font-bold tabular text-white">
                      {item.n}
                    </span>
                    <h4 className="text-[1.2cqw] font-bold text-white">{item.title}</h4>
                  </div>
                  <p className="mt-[0.4cqw] pl-[2.55cqw] text-justify text-[1.08cqw] leading-[1.44] text-white/85">
                    {item.desc}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>

          <div className="mt-[0.95cqw] border-t border-white/20 pt-[0.8cqw] text-[1.04cqw] font-medium text-[#dceaf4]">
            Phù hợp định hướng 4 giá trị cốt lõi của Công ty: Tiến độ · Chất lượng · Tâm &amp; Tài · Công nghệ.
          </div>
        </Reveal>

        {/* Right: Recommendations */}
        <div className="flex min-h-0 flex-col justify-between gap-[1.15cqw]">
          <Reveal
            variant="right"
            delay={0.14}
            className="rounded-[0.8cqw] border border-[#c3d9ea] bg-[#dceaf4] px-[1.6cqw] py-[1.15cqw] text-[#12365a]"
          >
            <div className="flex items-center gap-[0.55cqw]">
              <Landmark className="h-[1.28cqw] w-[1.28cqw] text-[#12365a]" strokeWidth={2} />
              <h3 className="text-[1.18cqw] font-bold uppercase">Kiến nghị đối với Bộ Tài chính</h3>
            </div>
            <ul className="mt-[0.65cqw] list-disc space-y-[0.45cqw] pl-[1.35cqw] text-justify text-[1.08cqw] leading-[1.42] text-[#202b38]">
              <li>
                Bổ sung hướng dẫn thực hành phân bổ SXC cố định và đánh giá SPDD trong doanh nghiệp gia công đa mã theo
                đơn hàng trên phần mềm kế toán.
              </li>
              <li>
                Khuyến khích biểu mẫu điện tử liên kết theo mã hàng, mã lệnh từ kho – sản xuất đến giá vốn.
              </li>
            </ul>
          </Reveal>

          <Reveal
            variant="right"
            delay={0.24}
            className="flex flex-1 flex-col justify-between rounded-[0.8cqw] border border-[#d5e2ee] bg-white px-[1.6cqw] py-[1.2cqw]"
          >
            <div className="flex items-center gap-[0.55cqw] border-b-2 border-[#12365a] pb-[0.45cqw]">
              <Building2 className="h-[1.28cqw] w-[1.28cqw] text-[#2366a3]" strokeWidth={2} />
              <h3 className="text-[1.18cqw] font-bold uppercase text-[#12365a]">
                Kiến nghị đối với CTCP Inox An Phát
              </h3>
            </div>

            <div className="mt-[0.75cqw] flex flex-1 flex-col justify-between gap-[0.65cqw]">
              {AN_PHAT_RECS.map((r, i) => (
                <Reveal
                  key={r.role}
                  variant="up"
                  delay={0.3 + i * 0.06}
                  className="rounded-[0.55cqw] bg-[#f7f9fc] px-[1.15cqw] py-[0.78cqw]"
                >
                  <div className="text-[1.1cqw] font-bold text-[#2366a3]">{r.role}</div>
                  <p className="mt-[0.18cqw] text-justify text-[1.06cqw] leading-[1.4] text-[#202b38]">{r.text}</p>
                </Reveal>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </Slide>
  )
}
