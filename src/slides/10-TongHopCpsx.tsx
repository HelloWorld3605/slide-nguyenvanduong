import React from 'react'
import { AlertCircle, BarChart3 } from 'lucide-react'

import { CountUp, MotionBar, Reveal } from '../shared/motion/primitives'
import { Slide } from '../shared/thesis/Slide'

const STATS = [
  { label: 'TK 621 · Chi phí NVLTT', amount: 3359355905, pct: 92.75, tone: 'bg-[#12365a]' },
  { label: 'TK 622 · Chi phí NCTT', amount: 136128528, pct: 3.76, tone: 'bg-[#2366a3]' },
  { label: 'TK 627 · Chi phí SXC', amount: 126330136, pct: 3.49, tone: 'bg-[#9ec0d9]' },
]

export default function TongHopCpsx() {
  return (
    <Slide
      part="Thực trạng"
      n={10}
      title="TỔNG HỢP CHI PHÍ SẢN XUẤT VÀ KẾT CHUYỂN KỲ 07/2026"
      lead="Tổng chi phí sản xuất kết chuyển sang TK 154 đạt 3.621.814.569 đồng, trong đó NVLTT chiếm 92,75%"
      source="Sổ Cái TK 621, 622, 627, 154 (MISA SME 2026) · Bảng 3.3.9, Bảng 3.3.10 khóa luận."
      wash="bl"
    >
      <div className="grid min-h-0 flex-1 grid-cols-[0.94fr_1.06fr] gap-[1.85cqw]">
        {/* Left: Hero Total Cost + Closing Journal Entries */}
        <div className="flex min-h-0 flex-col justify-between gap-[1.15cqw]">
          <Reveal
            variant="left"
            delay={0.1}
            className="flex flex-1 flex-col justify-evenly rounded-[0.85cqw] border border-[#d5e2ee] bg-white px-[2cqw] py-[1.45cqw]"
          >
            <div>
              <div className="flex items-center gap-[0.6cqw] text-[1.24cqw] font-semibold uppercase tracking-[0.03em] text-[#2366a3]">
                <BarChart3 className="h-[1.4cqw] w-[1.4cqw]" strokeWidth={2} />
                <span>TỔNG CPSX KẾT CHUYỂN TK 154 (T07/2026)</span>
              </div>

              <div className="mt-[0.9cqw] flex items-baseline gap-[0.75cqw]">
                <span className="tight text-[3.45cqw] font-bold text-[#12365a]">
                  <CountUp to={3621814569} duration={950} delayMs={140} />
                </span>
                <span className="text-[1.45cqw] font-semibold text-[#4b5d70]">đồng</span>
              </div>
            </div>

            <Reveal
              variant="up"
              delay={0.28}
              className="grid grid-cols-2 gap-[1.1cqw] border-t border-[#d5e2ee] pt-[1.2cqw]"
            >
              <div className="rounded-[0.55cqw] bg-[#f7f9fc] px-[1.05cqw] py-[0.85cqw]">
                <div className="text-[0.96cqw] font-semibold uppercase text-[#508ead]">Danh mục giá thành</div>
                <div className="mt-[0.2cqw] text-[1.75cqw] font-bold text-[#12365a]">
                  <CountUp to={90} duration={700} delayMs={260} /> <span className="text-[1.18cqw]">mã thành phẩm</span>
                </div>
              </div>
              <div className="rounded-[0.55cqw] bg-[#f7f9fc] px-[1.05cqw] py-[0.85cqw]">
                <div className="text-[0.96cqw] font-semibold uppercase text-[#508ead]">Lũy kế đầu năm TK 154</div>
                <div className="mt-[0.2cqw] text-[1.35cqw] font-bold text-[#12365a] tabular">16.748.704.328 đ</div>
              </div>
            </Reveal>
          </Reveal>

          <Reveal
            variant="up"
            delay={0.42}
            className="flex items-start gap-[0.85cqw] rounded-[0.75cqw] border border-[#c3d9ea] bg-[#dceaf4] px-[1.55cqw] py-[1.2cqw]"
          >
            <AlertCircle className="mt-[0.14cqw] h-[1.38cqw] w-[1.38cqw] shrink-0 text-[#12365a]" strokeWidth={2} />
            <div className="text-[1.12cqw] leading-[1.46] text-[#12365a]">
              <div className="font-bold">Bút toán khóa sổ 31/07/2026 cân đối 100%:</div>
              <div className="mt-[0.22cqw] font-medium">
                • <span className="font-bold">KC00067:</span> Nợ TK 154 / Có TK 621, 622, 627 (3.621.814.569 đ)
                <br />• <span className="font-bold">KC00068:</span> Nợ TK 632 / Có TK 154 (3.621.814.569 đ, không dư cuối kỳ)
              </div>
            </div>
          </Reveal>
        </div>

        {/* Right: 3 Cost Elements Table + 100% Stacked Bar */}
        <div className="flex min-h-0 flex-col justify-between gap-[1.15cqw]">
          <Reveal
            variant="right"
            delay={0.14}
            className="flex min-h-0 flex-1 flex-col rounded-[0.85cqw] border border-[#d5e2ee] bg-white px-[1.75cqw] py-[1.3cqw]"
          >
            <div className="grid grid-cols-[1.35fr_1fr_0.65fr] border-b-2 border-[#12365a] pb-[0.45cqw] text-[1.06cqw] font-semibold uppercase text-[#4b5d70]">
              <span>Khoản mục chi phí</span>
              <span className="text-right">Số tiền (đồng)</span>
              <span className="text-right">Tỷ trọng</span>
            </div>

            <dl className="flex min-h-0 flex-1 flex-col divide-y divide-[#d5e2ee]">
              {STATS.map((s, i) => (
                <Reveal
                  key={s.label}
                  variant="up"
                  delay={0.18 + i * 0.06}
                  className="grid flex-1 grid-cols-[1.35fr_1fr_0.65fr] items-center gap-[0.8cqw]"
                >
                  <dt className="flex items-center gap-[0.5cqw] text-[1.2cqw] font-semibold text-[#12365a]">
                    <span className={`inline-block h-[0.85cqw] w-[0.85cqw] rounded-[0.2cqw] ${s.tone}`} />
                    {s.label}
                  </dt>
                  <dd className="text-right text-[1.32cqw] font-semibold tabular text-[#202b38]">
                    <CountUp to={s.amount} duration={800} delayMs={200 + i * 60} />
                  </dd>
                  <dd className="text-right text-[1.32cqw] font-bold tabular text-[#2366a3]">
                    <CountUp to={s.pct} decimals={2} suffix="%" duration={780} delayMs={230 + i * 60} />
                  </dd>
                </Reveal>
              ))}
              <div className="grid grid-cols-[1.35fr_1fr_0.65fr] items-center gap-[0.8cqw] bg-[#eef5fa] px-[0.6cqw] py-[0.75cqw]">
                <span className="text-[1.22cqw] font-bold text-[#12365a]">Tổng CPSX kết chuyển</span>
                <span className="text-right text-[1.36cqw] font-bold tabular text-[#12365a]">3.621.814.569</span>
                <span className="text-right text-[1.36cqw] font-bold tabular text-[#12365a]">100,00%</span>
              </div>
            </dl>
          </Reveal>

          <Reveal
            variant="up"
            delay={0.32}
            className="rounded-[0.85cqw] border border-[#d5e2ee] bg-white px-[1.75cqw] py-[1.3cqw]"
          >
            <h3 className="text-[1.18cqw] font-semibold uppercase text-[#12365a]">
              Tỷ trọng cấu thành giá thành tháng 07/2026
            </h3>

            <MotionBar
              direction="right"
              delay={0.36}
              duration={0.62}
              className="mt-[0.85cqw] flex h-[2.6cqw] w-full overflow-hidden rounded-[0.45cqw] border border-[#d5e2ee]"
            >
              {STATS.map((s) => (
                <span key={s.label} className={s.tone} style={{ width: `${s.pct}%` }} />
              ))}
            </MotionBar>

            <div className="mt-[0.9cqw] grid grid-cols-3 gap-[0.9cqw]">
              {STATS.map((s, i) => (
                <Reveal
                  key={s.label}
                  variant="up"
                  delay={0.42 + i * 0.08}
                  className="rounded-[0.5cqw] bg-[#f7f9fc] px-[0.95cqw] py-[0.75cqw]"
                >
                  <div className="flex items-center gap-[0.45cqw] text-[1.06cqw] font-semibold text-[#12365a]">
                    <span className={`inline-block h-[0.85cqw] w-[0.85cqw] rounded-[0.2cqw] ${s.tone}`} />
                    {s.label.split(' · ')[0]}
                  </div>
                  <div className="mt-[0.25cqw] text-[1.52cqw] font-bold tabular text-[#12365a]">
                    <CountUp to={s.pct} decimals={2} suffix="%" duration={760} delayMs={440 + i * 80} />
                  </div>
                  <div className="text-[0.98cqw] font-medium text-[#4b5d70] tabular">
                    {(s.amount / 1_000_000).toLocaleString('vi-VN', { maximumFractionDigits: 2 })} triệu đ
                  </div>
                </Reveal>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </Slide>
  )
}
