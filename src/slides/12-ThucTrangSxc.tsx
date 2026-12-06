import React from 'react'
import { AlertCircle, Factory } from 'lucide-react'

import { CountUp, MotionBar, Reveal } from '../shared/motion/primitives'
import { Slide } from '../shared/thesis/Slide'

const SXC_ITEMS = [
  { code: 'TK 6274', name: 'Khấu hao TSCĐ (2141 & 2142)', val: 71896761, pct: 56.91, tone: 'bg-[#12365a]', strong: true },
  { code: 'TK 6277', name: 'Dịch vụ mua ngoài (điện 3.227 kWh)', val: 25678720, pct: 20.33, tone: 'bg-[#2366a3]', strong: true },
  { code: 'TK 6271', name: 'Nhân viên phân xưởng (Quản đốc)', val: 21153900, pct: 16.74, tone: 'bg-[#508ead]', strong: false },
  { code: 'TK 6272', name: 'Vật liệu gián tiếp', val: 4540000, pct: 3.59, tone: 'bg-[#9ec0d9]', strong: false },
  { code: 'TK 6273', name: 'Công cụ, dụng cụ phân bổ', val: 1776455, pct: 1.41, tone: 'bg-[#c3d9ea]', strong: false },
  { code: 'TK 6278', name: 'Chi phí khác bằng tiền', val: 1284300, pct: 1.02, tone: 'bg-[#dceaf4] border border-[#9ec0d9]', strong: false },
]

export default function ThucTrangSxc() {
  return (
    <Slide
      part="Thực trạng"
      n={12}
      title="THỰC TRẠNG KẾ TOÁN CHI PHÍ SẢN XUẤT CHUNG (TK 627)"
      lead="Khấu hao TSCĐ chiếm tới 56,91% tổng SXC (126,33 triệu đồng) nhưng đang bị phân bổ theo chi phí NVLTT"
      source="Mục 3.3.3 & Bảng 3.3.7, Sổ Cái TK 627 kỳ 07/2026."
      wash="bl"
    >
      <div className="grid min-h-0 flex-1 grid-cols-[1.24fr_0.76fr] gap-[1.85cqw]">
        {/* Left: 6 sub-accounts horizontal bar chart */}
        <Reveal
          variant="left"
          delay={0.08}
          className="flex flex-col justify-between rounded-[0.8cqw] border border-[#d5e2ee] bg-white px-[1.65cqw] py-[1.2cqw]"
        >
          <div className="flex items-center justify-between border-b border-[#d5e2ee] pb-[0.55cqw]">
            <div className="flex items-center gap-[0.55cqw]">
              <Factory className="h-[1.3cqw] w-[1.3cqw] text-[#2366a3]" strokeWidth={2} />
              <h3 className="text-[1.2cqw] font-semibold uppercase text-[#12365a]">
                Cơ cấu 6 tiểu khoản TK 627 tháng 07/2026
              </h3>
            </div>
            <span className="text-[1.12cqw] font-bold text-[#12365a] tabular">Tổng: 126.330.136 đ</span>
          </div>

          <div className="my-[0.55cqw] flex flex-1 flex-col justify-evenly gap-[0.65cqw]">
            {SXC_ITEMS.map((item, idx) => (
              <Reveal
                key={item.code}
                variant="up"
                delay={0.14 + idx * 0.06}
                className="grid grid-cols-[20.4cqw_1fr] items-center gap-[1cqw]"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-[0.4cqw]">
                    <span className="font-mono text-[1.02cqw] font-bold text-[#2366a3]">{item.code}</span>
                    <span className="text-[1.06cqw] font-semibold tabular text-[#12365a]">
                      <CountUp to={item.val} duration={720} delayMs={180 + idx * 60} /> đ
                    </span>
                  </div>
                  <div className="truncate text-[1.04cqw] font-medium text-[#202b38]" title={item.name}>
                    {item.name}
                  </div>
                </div>

                <div className="flex items-center gap-[0.65cqw] border-l border-[#12365a]/25 pl-[0.15cqw]">
                  <div className="h-[2.15cqw] flex-1 rounded-[0.25cqw] bg-[#f7f9fc]">
                    <MotionBar
                      direction="right"
                      delay={0.2 + idx * 0.06}
                      duration={0.54}
                      className={`h-full rounded-r-[0.3cqw] ${item.tone}`}
                      style={{ width: `${Math.max((item.pct / 65) * 100, 2.2)}%` }}
                    />
                  </div>
                  <span
                    className={`w-[5.2cqw] shrink-0 text-right text-[1.18cqw] tabular ${
                      item.strong ? 'font-bold text-[#12365a]' : 'font-medium text-[#4b5d70]'
                    }`}
                  >
                    <CountUp to={item.pct} decimals={2} suffix="%" duration={720} delayMs={240 + idx * 60} />
                  </span>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="grid grid-cols-[20.4cqw_1fr] items-center gap-[1cqw] border-t border-[#d5e2ee] pt-[0.5cqw] text-[0.98cqw] text-[#6e7f91]">
            <span>Tỷ trọng trong tổng SXC</span>
            <div className="flex justify-between pr-[5.85cqw] tabular">
              <span>0%</span>
              <span>20%</span>
              <span>40%</span>
              <span>65%</span>
            </div>
          </div>
        </Reveal>

        {/* Right: Highlights & Allocation Flaw */}
        <aside className="flex flex-col justify-between gap-[1.15cqw]">
          <Reveal
            variant="scale"
            delay={0.22}
            className="rounded-[0.8cqw] bg-[#12365a] px-[1.65cqw] py-[1.35cqw] text-white"
          >
            <div className="text-[1.04cqw] font-semibold uppercase tracking-[0.03em] text-[#dceaf4]">
              Khoản mục chi phối SXC
            </div>
            <div className="tight mt-[0.35cqw] text-[3.35cqw] font-bold">
              <CountUp to={56.91} decimals={2} suffix="%" duration={780} delayMs={260} />
            </div>
            <p className="mt-[0.45cqw] text-[1.14cqw] leading-[1.45] text-white/90">
              Khấu hao TSCĐ đạt <span className="font-semibold text-white">71.896.761 đ</span> (TK 2141:{' '}
              <span className="tabular font-semibold">47,17</span> tr + TK 2142:{' '}
              <span className="tabular font-semibold">24,73</span> tr), gắn với hệ thống máy laser, CNC và lò ủ.
            </p>
          </Reveal>

          <Reveal
            variant="right"
            delay={0.32}
            className="flex flex-1 flex-col justify-center rounded-[0.8cqw] border border-[#d5e2ee] bg-white px-[1.65cqw] py-[1.2cqw]"
          >
            <div className="border-b border-[#d5e2ee] pb-[0.45cqw] text-[1.14cqw] font-bold uppercase text-[#b85c28]">
              Bất cập về tiêu thức phân bổ
            </div>
            <p className="mt-[0.65cqw] text-justify text-[1.16cqw] leading-[1.48] text-[#202b38]">
              Toàn bộ 6 tiểu khoản SXC đang phân bổ cho 90 mã theo <span className="font-semibold">chi phí NVLTT</span>.
              Các đơn hàng có cùng giá trị phôi inox nhưng thời gian chạy máy laser, CNC khác nhau sẽ chịu mức khấu hao
              chưa sát thực tế.
            </p>
          </Reveal>

          <Reveal
            variant="up"
            delay={0.42}
            className="flex items-start gap-[0.75cqw] rounded-[0.75cqw] border border-[#c3d9ea] bg-[#dceaf4] px-[1.45cqw] py-[1.05cqw]"
          >
            <AlertCircle className="mt-[0.14cqw] h-[1.35cqw] w-[1.35cqw] shrink-0 text-[#12365a]" strokeWidth={2} />
            <p className="text-justify text-[1.08cqw] font-medium leading-[1.44] text-[#12365a]">
              Trên Bảng tính giá thành, TK 6272 (4.540.000 đ) và TK 6273 (1.776.455 đ) bị gộp chung thành cột
              6.316.455 đ; cần tách rõ khi phân tích tài chính.
            </p>
          </Reveal>
        </aside>
      </div>
    </Slide>
  )
}
