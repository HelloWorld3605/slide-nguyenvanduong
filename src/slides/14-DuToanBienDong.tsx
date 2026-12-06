import React from 'react'
import { AlertCircle, LineChart as LineChartIcon } from 'lucide-react'

import { CountUp, Reveal } from '../shared/motion/primitives'
import { LineChart } from '../shared/thesis/LineChart'
import { Slide } from '../shared/thesis/Slide'

const MONTHS = ['T1', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'T8', 'T9', 'T10', 'T11', 'T12']
const BUDGET_TOTAL_TY = [3.201, 3.268, 3.345, 3.327, 3.519, 3.599, 3.684, 3.702, 3.803, 3.738, 3.901, 4.049]

const COMPARE_ROWS = [
  { name: '1. Chi phí NVL trực tiếp', budget: 3402.79, actual: 3359.36, diff: -43.43, pct: -1.28 },
  { name: '2. Chi phí NC trực tiếp', budget: 149.85, actual: 136.13, diff: -13.72, pct: -9.16 },
  { name: '3. Chi phí sản xuất chung', budget: 131.49, actual: 126.33, diff: -5.16, pct: -3.92 },
]

export default function DuToanBienDong() {
  return (
    <Slide
      part="Thực trạng"
      n={14}
      title="DỰ TOÁN NĂM 2026 VÀ PHÂN TÍCH BIẾN ĐỘNG THÁNG 07/2026"
      lead="Tổng chi phí thực tế tháng 07/2026 thấp hơn dự toán 62,31 triệu đồng (−1,69%) nhưng chưa tách biệt biến động Giá và Lượng"
      source="Mục 3.4 & Bảng 3.4.1 – 3.4.4 khóa luận (đối chiếu số liệu Sổ Cái T07/2026)."
      wash="bl"
    >
      <div className="grid min-h-0 flex-1 grid-cols-[1.04fr_0.96fr] gap-[1.85cqw]">
        {/* Left: 2026 Monthly Budget LineChart + Annual KPI tiles */}
        <Reveal
          variant="left"
          delay={0.08}
          className="flex min-h-0 flex-col justify-between rounded-[0.8cqw] border border-[#d5e2ee] bg-white px-[1.55cqw] py-[1.2cqw]"
        >
          <div className="flex items-center justify-between border-b border-[#d5e2ee] pb-[0.45cqw]">
            <div className="flex items-center gap-[0.55cqw]">
              <LineChartIcon className="h-[1.28cqw] w-[1.28cqw] text-[#2366a3]" strokeWidth={2} />
              <h3 className="text-[1.16cqw] font-semibold uppercase text-[#12365a]">
                Dự toán tổng CPSX 12 tháng năm 2026 (tỷ đồng)
              </h3>
            </div>
            <span className="text-[1.02cqw] font-semibold text-[#b85c28]">Tháng 7: 3,684 tỷ</span>
          </div>

          <div className="my-[0.65cqw] min-h-0 flex-1">
            <LineChart
              x={MONTHS}
              series={[
                {
                  name: 'Dự toán CPSX 2026',
                  values: BUDGET_TOTAL_TY,
                  color: '#12365a',
                  width: 3,
                },
              ]}
              min={3.0}
              max={4.2}
              ticks={[3.0, 3.3, 3.6, 3.9, 4.2]}
              refLine={3.622}
              refLabel="TT T07: 3,622"
              annotations={[
                { xIndex: 6, value: 3.684, label: 'DT T7: 3,684', align: 'center', offsetY: '-1.45cqw' },
                { xIndex: 11, value: 4.049, label: 'T12: 4,049', align: 'left', offsetY: '-40%' },
              ]}
              format={(v) => v.toFixed(1).replace('.', ',')}
              delay={0.18}
            />
          </div>

          <div className="grid grid-cols-3 gap-[0.75cqw] border-t border-[#d5e2ee] pt-[0.85cqw]">
            <div className="rounded-[0.5cqw] bg-[#eef5fa] px-[0.9cqw] py-[0.65cqw]">
              <div className="text-[0.9cqw] font-semibold uppercase text-[#508ead]">Tổng dự toán 2026</div>
              <div className="mt-[0.15cqw] text-[1.42cqw] font-bold text-[#12365a] tabular">
                <CountUp to={43.14} decimals={2} suffix=" tỷ" duration={720} delayMs={220} />
              </div>
            </div>
            <div className="rounded-[0.5cqw] bg-[#eef5fa] px-[0.9cqw] py-[0.65cqw]">
              <div className="text-[0.9cqw] font-semibold uppercase text-[#508ead]">Dự toán NVLTT</div>
              <div className="mt-[0.15cqw] text-[1.42cqw] font-bold text-[#12365a] tabular">
                <CountUp to={39.79} decimals={2} suffix=" tỷ" duration={720} delayMs={270} />
              </div>
            </div>
            <div className="rounded-[0.5cqw] bg-[#eef5fa] px-[0.9cqw] py-[0.65cqw]">
              <div className="text-[0.9cqw] font-semibold uppercase text-[#508ead]">Quỹ công 2026</div>
              <div className="mt-[0.15cqw] text-[1.28cqw] font-bold text-[#12365a] tabular">31.544 giờ</div>
              <div className="text-[0.88cqw] text-[#4b5d70]">450.000 đ/công</div>
            </div>
          </div>
        </Reveal>

        {/* Right: July 2026 Budget vs Actual Variance Table */}
        <div className="flex min-h-0 flex-col justify-between gap-[1.15cqw]">
          <Reveal
            variant="right"
            delay={0.14}
            className="flex flex-1 flex-col justify-between rounded-[0.8cqw] border border-[#d5e2ee] bg-white px-[1.55cqw] py-[1.2cqw]"
          >
            <div>
              <div className="flex items-center justify-between border-b-2 border-[#12365a] pb-[0.45cqw]">
                <h3 className="text-[1.16cqw] font-semibold uppercase text-[#12365a]">
                  So sánh Thực tế vs Dự toán T07/2026
                </h3>
                <span className="text-[0.98cqw] font-medium text-[#4b5d70]">ĐVT: triệu đồng</span>
              </div>

              <div className="mt-[0.65cqw] grid grid-cols-[1.45fr_0.75fr_0.75fr_0.82fr_0.68fr] gap-x-[0.5cqw] border-b border-[#d5e2ee] pb-[0.38cqw] text-[0.98cqw] font-bold text-[#4b5d70]">
                <span>Khoản mục</span>
                <span className="text-right">Dự toán</span>
                <span className="text-right">Thực tế</span>
                <span className="text-right">Chênh lệch</span>
                <span className="text-right">Tỷ lệ</span>
              </div>

              <div className="divide-y divide-[#d5e2ee]">
                {COMPARE_ROWS.map((r, i) => (
                  <Reveal
                    key={r.name}
                    variant="up"
                    delay={0.22 + i * 0.06}
                    className="grid grid-cols-[1.45fr_0.75fr_0.75fr_0.82fr_0.68fr] items-center gap-x-[0.5cqw] py-[0.82cqw] text-[1.06cqw] tabular"
                  >
                    <span className="font-semibold text-[#12365a]">{r.name}</span>
                    <span className="text-right text-[#4b5d70]">
                      {r.budget.toLocaleString('vi-VN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </span>
                    <span className="text-right font-semibold text-[#202b38]">
                      {r.actual.toLocaleString('vi-VN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </span>
                    <span className="text-right font-semibold text-[#2366a3]">
                      {r.diff.toLocaleString('vi-VN', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).replace('-', '−')}
                    </span>
                    <span className="text-right font-bold text-[#2366a3]">
                      {r.pct.toLocaleString('vi-VN', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).replace('-', '−')}%
                    </span>
                  </Reveal>
                ))}
              </div>

              <div className="mt-[0.2cqw] grid grid-cols-[1.45fr_0.75fr_0.75fr_0.82fr_0.68fr] items-center gap-x-[0.5cqw] rounded-[0.5cqw] bg-[#12365a] px-[0.7cqw] py-[0.82cqw] text-[1.08cqw] font-bold text-white tabular">
                <span>Tổng cộng CPSX</span>
                <span className="text-right text-white/85">3.684,13</span>
                <span className="text-right">3.621,81</span>
                <span className="text-right text-[#dceaf4]">−62,31</span>
                <span className="text-right text-[#dceaf4]">−1,69%</span>
              </div>
            </div>

            <div className="mt-[0.75cqw] rounded-[0.55cqw] bg-[#f7f9fc] px-[1.05cqw] py-[0.75cqw] text-[1.04cqw] leading-[1.42] text-[#202b38]">
              Cả 6 tiểu khoản SXC đều thấp hơn dự toán (VL gián tiếp −10,28%, dịch vụ mua ngoài −6,49%, khấu hao
              −3,01%). NCTT giảm 9,16% do nghỉ phép và điều động linh hoạt giữa các ca.
            </div>
          </Reveal>

          <Reveal
            variant="up"
            delay={0.44}
            className="flex items-start gap-[0.75cqw] rounded-[0.75cqw] border border-[#b85c28]/30 bg-[#fdf6f2] px-[1.4cqw] py-[1.05cqw]"
          >
            <AlertCircle className="mt-[0.14cqw] h-[1.35cqw] w-[1.35cqw] shrink-0 text-[#b85c28]" strokeWidth={2} />
            <p className="text-justify text-[1.08cqw] font-medium leading-[1.44] text-[#202b38]">
              <span className="font-bold text-[#b85c28]">Khoảng trống quản trị: </span>
              Dự toán mới lập chung toàn xưởng và chưa tách bạch <span className="font-semibold">biến động giá mua</span>{' '}
              với <span className="font-semibold">biến động lượng tiêu hao</span> (định mức/lỗi cắt).
            </p>
          </Reveal>
        </div>
      </div>
    </Slide>
  )
}
