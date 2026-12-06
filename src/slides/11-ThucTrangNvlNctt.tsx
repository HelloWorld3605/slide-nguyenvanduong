import React from 'react'
import { ArrowDown, Boxes, Users } from 'lucide-react'

import { CountUp, Reveal } from '../shared/motion/primitives'
import { Slide } from '../shared/thesis/Slide'

const AUDIT_NODES = [
  {
    code: 'HĐ 344 · 17/04/2026',
    title: '699 kg Inox 304 (50.000 đ/kg) + 425 kg Mn1 No.4 (33.182 đ/kg)',
    value: '49.052.350 đ (trước VAT) · 53.957.585 đ (gồm VAT)',
    tone: 'bg-[#eef5fa] border-[#c3d9ea]',
  },
  {
    code: 'Phiếu NK1915 · 17/04/2026',
    title: 'Nhập kho NVL theo đúng giá trị hàng trước thuế trên hóa đơn',
    value: 'Nợ TK 152 / Có TK 331: 49.052.350 đ',
    tone: 'bg-[#f7f9fc] border-[#d5e2ee]',
  },
  {
    code: 'Phiếu XK86.496 · 02/07/2026',
    title: 'Xuất 204 kg Inox Mn1 No.4 (0,6 mm) cho Lô 26.176 / Diên Hồng',
    value: 'Nợ TK 621 / Có TK 152: 6.769.128 đ (204 × 33.182 đ)',
    tone: 'bg-[#dceaf4] border-[#9ec0d9]',
  },
  {
    code: 'Kết chuyển KC00067 · 31/07/2026',
    title: 'Tổng phát sinh Nợ TK 621 toàn kỳ kết chuyển sang TK 154',
    value: 'Nợ TK 154 / Có TK 621: 3.359.355.905 đ',
    tone: 'bg-[#12365a] border-[#12365a] text-white',
  },
]

const NCTT_ROWS = [
  { item: 'Lương 7 công nhân trực tiếp', doc: 'NVK26.123', val: 117600000 },
  { item: 'Trích BHXH DN chịu (TK 3383)', doc: 'NVK26.124', val: 12985000 },
  { item: 'Trích BHYT DN chịu (TK 3384)', doc: 'NVK26.124', val: 2226000 },
  { item: 'Trích BHTN DN chịu (TK 3386)', doc: 'NVK26.124', val: 742000 },
  { item: 'Mua sữa bồi dưỡng ca (TK 331)', doc: 'MH0723', val: 2575528 },
]

export default function ThucTrangNvlNctt() {
  return (
    <Slide
      part="Thực trạng"
      n={11}
      title="THỰC TRẠNG KẾ TOÁN CHI PHÍ NVLTT (TK 621) VÀ NCTT (TK 622)"
      lead="Chuỗi chứng từ TK 621 đối chiếu khớp lô TP26.176; TK 622 tập hợp 136,13 triệu đồng và phân bổ theo NVLTT"
      source="Mục 3.3.1, 3.3.2 & Bảng 3.3.2, 3.3.3, 3.3.5 khóa luận (Sổ Cái TK 621, TK 622 kỳ 07/2026)."
    >
      <div className="grid min-h-0 flex-1 grid-cols-[1.02fr_0.98fr] gap-[1.85cqw]">
        {/* Left: TK 621 Audit Trail */}
        <Reveal
          variant="left"
          delay={0.08}
          className="flex min-h-0 flex-col justify-between rounded-[0.8cqw] border border-[#d5e2ee] bg-white px-[1.55cqw] py-[1.2cqw]"
        >
          <div className="flex items-center justify-between border-b-2 border-[#12365a] pb-[0.5cqw]">
            <div className="flex items-center gap-[0.55cqw]">
              <Boxes className="h-[1.3cqw] w-[1.3cqw] text-[#2366a3]" strokeWidth={2} />
              <h3 className="text-[1.18cqw] font-semibold uppercase text-[#12365a]">
                Chuỗi đối chiếu chi phí NVLTT · TK 621
              </h3>
            </div>
            <span className="rounded-full bg-[#12365a] px-[0.85cqw] py-[0.18cqw] text-[1.02cqw] font-bold text-white tabular">
              92,75% CPSX
            </span>
          </div>

          <div className="mt-[0.75cqw] flex flex-1 flex-col justify-between">
            {AUDIT_NODES.map((node, idx) => {
              const isDark = idx === AUDIT_NODES.length - 1
              return (
                <React.Fragment key={node.code}>
                  <Reveal
                    variant="up"
                    delay={0.14 + idx * 0.08}
                    className={`rounded-[0.55cqw] border px-[1.15cqw] py-[0.72cqw] ${node.tone}`}
                  >
                    <div className="flex items-center justify-between gap-[0.6cqw]">
                      <span
                        className={`text-[1cqw] font-bold uppercase tracking-[0.02em] ${
                          isDark ? 'text-[#dceaf4]' : 'text-[#2366a3]'
                        }`}
                      >
                        {node.code}
                      </span>
                    </div>
                    <div
                      className={`mt-[0.15cqw] text-[1.08cqw] font-medium leading-[1.34] ${
                        isDark ? 'text-white/90' : 'text-[#202b38]'
                      }`}
                    >
                      {node.title}
                    </div>
                    <div
                      className={`mt-[0.2cqw] text-[1.08cqw] font-bold tabular ${
                        isDark ? 'text-white' : 'text-[#12365a]'
                      }`}
                    >
                      {node.value}
                    </div>
                  </Reveal>
                  {idx < AUDIT_NODES.length - 1 && (
                    <div className="flex justify-center py-[0.12cqw]">
                      <ArrowDown className="h-[1.1cqw] w-[1.1cqw] text-[#508ead]" strokeWidth={2.4} />
                    </div>
                  )}
                </React.Fragment>
              )
            })}
          </div>
        </Reveal>

        {/* Right: TK 622 Breakdown + Allocation Note */}
        <Reveal
          variant="right"
          delay={0.14}
          className="flex min-h-0 flex-col justify-between rounded-[0.8cqw] border border-[#d5e2ee] bg-white px-[1.55cqw] py-[1.2cqw]"
        >
          <div className="flex items-center justify-between border-b-2 border-[#12365a] pb-[0.5cqw]">
            <div className="flex items-center gap-[0.55cqw]">
              <Users className="h-[1.3cqw] w-[1.3cqw] text-[#2366a3]" strokeWidth={2} />
              <h3 className="text-[1.18cqw] font-semibold uppercase text-[#12365a]">
                Cơ cấu chi phí NCTT · TK 622
              </h3>
            </div>
            <span className="rounded-full bg-[#2366a3] px-[0.85cqw] py-[0.18cqw] text-[1.02cqw] font-bold text-white tabular">
              3,76% CPSX
            </span>
          </div>

          <div className="mt-[0.75cqw] flex flex-1 flex-col">
            <div className="grid grid-cols-[1.5fr_0.75fr_0.95fr] border-b border-[#d5e2ee] pb-[0.4cqw] text-[1cqw] font-bold text-[#4b5d70]">
              <span>Cấu phần TK 622</span>
              <span>Chứng từ</span>
              <span className="text-right">Giá trị (đồng)</span>
            </div>

            <div className="flex flex-1 flex-col divide-y divide-[#d5e2ee]">
              {NCTT_ROWS.map((r, i) => (
                <Reveal
                  key={r.item}
                  variant="up"
                  delay={0.2 + i * 0.055}
                  className="grid flex-1 grid-cols-[1.5fr_0.75fr_0.95fr] items-center py-[0.45cqw] text-[1.1cqw]"
                >
                  <span className="font-medium text-[#202b38]">{r.item}</span>
                  <span className="font-mono text-[1cqw] font-semibold text-[#2366a3]">{r.doc}</span>
                  <span className="text-right font-semibold tabular text-[#12365a]">
                    <CountUp to={r.val} duration={720} delayMs={220 + i * 60} />
                  </span>
                </Reveal>
              ))}
            </div>

            <div className="grid grid-cols-[1.5fr_0.75fr_0.95fr] items-center rounded-[0.45cqw] bg-[#eef5fa] px-[0.7cqw] py-[0.65cqw] text-[1.16cqw] font-bold text-[#12365a]">
              <span>Tổng phát sinh Nợ TK 622</span>
              <span className="font-mono text-[1.02cqw] text-[#2366a3]">KC00067</span>
              <span className="text-right tabular">136.128.528</span>
            </div>
          </div>

          <Reveal
            variant="fade"
            delay={0.48}
            className="mt-[0.9cqw] space-y-[0.45cqw] rounded-[0.6cqw] border border-[#b85c28]/25 bg-[#fdf6f2] px-[1.15cqw] py-[0.85cqw] text-[1.06cqw] leading-[1.42] text-[#202b38]"
          >
            <div>
              <span className="font-bold text-[#b85c28]">Điểm cần lưu ý: </span>
              NCTT toàn kỳ hiện được phân bổ cho 90 mã thành phẩm theo tiêu thức{' '}
              <span className="font-semibold text-[#12365a]">chi phí NVLTT</span>, chưa theo dõi theo giờ công từng lệnh.
            </div>
            <div className="text-[#4b5d70]">
              Hồ sơ lương 8 người SX (7 CNTT + 1 quản đốc 21,15 tr trên TK 6271) cần đối chiếu thuyết minh với tổng bảng
              lương chi trả (676,11 tr) trước khi khóa sổ.
            </div>
          </Reveal>
        </Reveal>
      </div>
    </Slide>
  )
}
