import React from 'react'
import { FileCheck2, Layers } from 'lucide-react'

import { CountUp, MotionBar, Reveal } from '../shared/motion/primitives'
import { Slide } from '../shared/thesis/Slide'
import { Tex } from '../shared/thesis/Tex'

const TIERS = [
  { label: 'Dưới 20.000 đ/đv', count: 14, pct: 15.6, tone: 'bg-[#9ec0d9]' },
  { label: 'Từ 20.000 – 40.000 đ/đv', count: 57, pct: 63.3, tone: 'bg-[#2366a3]' },
  { label: 'Trên 40.000 đ/đv', count: 19, pct: 21.1, tone: 'bg-[#12365a]' },
]

const TP_ROWS = [
  { item: 'Chi phí NVL trực tiếp (204 kg Mn1 No.4)', total: 6769128, unit: 16922.82 },
  { item: 'Chi phí NC trực tiếp (0,2015% × 136,13 tr)', total: 274300, unit: 685.75 },
  { item: 'Chi phí SXC (0,2015% × 126,33 tr)', total: 254556, unit: 636.39 },
]

export default function GiaThanhLoTp() {
  return (
    <Slide
      part="Thực trạng"
      n={13}
      title="KẾT QUẢ TÍNH GIÁ THÀNH 90 MÃ VÀ ĐỐI CHIẾU LÔ TP26.176"
      lead="Đơn giá 90 mã phân tầng theo tiêu hao vật tư; lô TP26.176 (400 Cái) có giá thành 18.244,96 đồng/Cái"
      source="Mục 3.3.5, 3.3.6 · Bảng 3.3.13, 3.3.14 & Thẻ giá thành S37-DN (MISA SME 2026)."
    >
      <div className="grid min-h-0 flex-1 grid-cols-[0.94fr_1.06fr] gap-[1.85cqw]">
        {/* Left: 90 SKU Cost Distribution */}
        <Reveal
          variant="left"
          delay={0.08}
          className="flex flex-col justify-between rounded-[0.8cqw] border border-[#d5e2ee] bg-white px-[1.6cqw] py-[1.25cqw]"
        >
          <div>
            <div className="flex items-center justify-between border-b-2 border-[#12365a] pb-[0.45cqw]">
              <div className="flex items-center gap-[0.55cqw]">
                <Layers className="h-[1.28cqw] w-[1.28cqw] text-[#2366a3]" strokeWidth={2} />
                <h3 className="text-[1.18cqw] font-semibold uppercase text-[#12365a]">
                  Phân bố giá thành đơn vị (90 mã SP)
                </h3>
              </div>
              <span className="text-[1.04cqw] font-semibold text-[#508ead]">T07/2026</span>
            </div>

            <div className="mt-[1cqw] space-y-[0.85cqw]">
              {TIERS.map((t, idx) => (
                <div key={t.label}>
                  <div className="mb-[0.28cqw] flex items-center justify-between text-[1.08cqw]">
                    <span className="font-medium text-[#202b38]">{t.label}</span>
                    <span className="font-bold text-[#12365a] tabular">
                      <CountUp to={t.count} duration={650} delayMs={180 + idx * 70} /> mã ({t.pct.toFixed(1).replace('.', ',')}%)
                    </span>
                  </div>
                  <div className="h-[1.6cqw] w-full rounded-[0.3cqw] bg-[#f7f9fc]">
                    <MotionBar
                      direction="right"
                      delay={0.18 + idx * 0.08}
                      duration={0.52}
                      className={`h-full rounded-r-[0.3cqw] ${t.tone}`}
                      style={{ width: `${t.pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-[1cqw] grid grid-cols-2 gap-[0.85cqw] border-t border-[#d5e2ee] pt-[1cqw]">
            <div className="rounded-[0.55cqw] bg-[#eef5fa] px-[1cqw] py-[0.8cqw]">
              <div className="text-[0.94cqw] font-semibold uppercase text-[#508ead]">Đơn giá thấp nhất</div>
              <div className="mt-[0.18cqw] text-[1.42cqw] font-bold text-[#12365a] tabular">15.977,80 đ</div>
              <div className="text-[0.98cqw] text-[#4b5d70]">TP26.116 – Thép I200</div>
            </div>
            <div className="rounded-[0.55cqw] bg-[#eef5fa] px-[1cqw] py-[0.8cqw]">
              <div className="text-[0.94cqw] font-semibold uppercase text-[#508ead]">Đơn giá cao nhất</div>
              <div className="mt-[0.18cqw] text-[1.42cqw] font-bold text-[#12365a] tabular">65.092,65 đ</div>
              <div className="text-[0.98cqw] text-[#4b5d70]">TP26.108 – Nhôm tấm</div>
            </div>
            <div className="col-span-2 rounded-[0.55cqw] bg-[#12365a] px-[1.1cqw] py-[0.8cqw] text-white">
              <div className="flex items-center justify-between text-[1.08cqw]">
                <span className="font-semibold text-[#dceaf4]">5 mã giá thành lớn nhất</span>
                <span className="font-bold tabular">670.059.519 đ (18,50%)</span>
              </div>
              <div className="mt-[0.2cqw] text-[0.98cqw] text-white/85">
                Dẫn đầu: TP26512.1 (Thép không gỉ dạng cuộn) = 323,41 tr đ (8,93% tổng giá thành).
              </div>
            </div>
          </div>
        </Reveal>

        {/* Right: Detailed Verification Card for Batch TP26.176 */}
        <Reveal
          variant="right"
          delay={0.14}
          className="flex flex-col justify-between rounded-[0.8cqw] border border-[#d5e2ee] bg-white px-[1.6cqw] py-[1.25cqw]"
        >
          <div>
            <div className="flex items-center justify-between border-b-2 border-[#12365a] pb-[0.45cqw]">
              <div className="flex items-center gap-[0.55cqw]">
                <FileCheck2 className="h-[1.28cqw] w-[1.28cqw] text-[#2366a3]" strokeWidth={2} />
                <h3 className="text-[1.18cqw] font-semibold uppercase text-[#12365a]">
                  Thẻ tính giá thành lô TP26.176 (S37-DN)
                </h3>
              </div>
              <span className="rounded-full bg-[#dceaf4] px-[0.8cqw] py-[0.16cqw] text-[1cqw] font-bold text-[#12365a]">
                400 Cái
              </span>
            </div>

            <div className="mt-[0.75cqw] flex flex-wrap items-center justify-between gap-[0.6cqw] rounded-[0.55cqw] bg-[#f7f9fc] px-[1.05cqw] py-[0.65cqw] text-[1.04cqw]">
              <span>
                <span className="font-semibold text-[#12365a]">Sản phẩm:</span> Thanh chắn giường inox (Mn1 No.4)
              </span>
              <span className="font-semibold text-[#2366a3]">
                Định mức thực tế: <span className="tabular">0,51 kg/Cái</span> ·{' '}
                <Tex>{String.raw`H = 0{,}2015\%`}</Tex>
              </span>
            </div>

            <div className="mt-[0.85cqw]">
              <div className="grid grid-cols-[1.65fr_0.85fr_0.85fr] border-b border-[#12365a]/40 pb-[0.4cqw] text-[1.02cqw] font-bold text-[#4b5d70]">
                <span>Khoản mục chi phí</span>
                <span className="text-right">Tổng cộng (đ)</span>
                <span className="text-right">Đơn vị (đ/Cái)</span>
              </div>

              <div className="divide-y divide-[#d5e2ee]">
                {TP_ROWS.map((r, i) => (
                  <Reveal
                    key={r.item}
                    variant="up"
                    delay={0.22 + i * 0.06}
                    className="grid grid-cols-[1.65fr_0.85fr_0.85fr] items-center py-[0.78cqw] text-[1.1cqw]"
                  >
                    <span className="font-medium text-[#202b38]">{r.item}</span>
                    <span className="text-right font-semibold tabular text-[#12365a]">
                      <CountUp to={r.total} duration={720} delayMs={240 + i * 70} />
                    </span>
                    <span className="text-right font-semibold tabular text-[#2366a3]">
                      <CountUp to={r.unit} decimals={2} duration={720} delayMs={270 + i * 70} />
                    </span>
                  </Reveal>
                ))}
              </div>

              <div className="mt-[0.25cqw] grid grid-cols-[1.65fr_0.85fr_0.85fr] items-center rounded-[0.5cqw] bg-[#12365a] px-[0.85cqw] py-[0.82cqw] text-white">
                <span className="text-[1.16cqw] font-bold">Tổng giá thành TP26.176</span>
                <span className="text-right text-[1.28cqw] font-bold tabular">7.297.984</span>
                <span className="text-right text-[1.28cqw] font-bold tabular text-[#dceaf4]">18.244,96</span>
              </div>
            </div>
          </div>

          <Reveal
            variant="fade"
            delay={0.48}
            className="mt-[0.85cqw] rounded-[0.55cqw] border border-[#c3d9ea] bg-[#eef5fa] px-[1.1cqw] py-[0.75cqw] text-[1.02cqw] leading-[1.42] text-[#202b38]"
          >
            <span className="font-bold text-[#12365a]">Truy vết 5 khoản SXC của TP26.176 (254.556 đ): </span>
            Khấu hao <span className="tabular font-semibold">144.873</span> · Dịch vụ{' '}
            <span className="tabular font-semibold">51.743</span> · Nhân viên PX{' '}
            <span className="tabular font-semibold">42.625</span> · VL+CCDC{' '}
            <span className="tabular font-semibold">12.728</span> · Khác{' '}
            <span className="tabular font-semibold">2.587</span> đồng (tỷ lệ <span className="tabular">H = 6.769.128 / 3.359.355.905</span>).
          </Reveal>
        </Reveal>
      </div>
    </Slide>
  )
}
