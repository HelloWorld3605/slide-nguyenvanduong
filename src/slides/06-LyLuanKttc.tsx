import React from 'react'
import { ArrowRight, Sigma } from 'lucide-react'

import { Reveal } from '../shared/motion/primitives'
import { Slide } from '../shared/thesis/Slide'
import { Tex } from '../shared/thesis/Tex'

const PRINCIPLES = [
  'Giá gốc',
  'Cơ sở dồn tích',
  'Phù hợp',
  'Nhất quán',
  'Thận trọng',
]

const FLOWS = [
  {
    src: 'TK 152, 331, 111...',
    mid: 'TK 621 · Chi phí NVLTT',
    note: 'Xuất dùng trực tiếp, giảm trừ phế liệu thu hồi',
    tone: 'bg-[#eef5fa] border-[#c3d9ea] text-[#12365a]',
  },
  {
    src: 'TK 334, 338 (BHXH/YT/TN)',
    mid: 'TK 622 · Chi phí NCTT',
    note: 'Tiền lương, phụ cấp và các khoản trích theo lương',
    tone: 'bg-[#dceaf4] border-[#9ec0d9] text-[#12365a]',
  },
  {
    src: 'TK 334, 152, 242, 214, 331',
    mid: 'TK 627 · Chi phí SXC (6271–6278)',
    note: 'Tập hợp chung phân xưởng và phân bổ cuối kỳ',
    tone: 'bg-[#508ead] border-[#508ead] text-white',
  },
]

export default function LyLuanKttc() {
  return (
    <Slide
      part="Cơ sở lý luận"
      n={6}
      title="CƠ SỞ LÝ LUẬN DƯỚI GÓC ĐỘ KẾ TOÁN TÀI CHÍNH"
      lead="Quy trình tập hợp chi phí theo 3 tài khoản 621–622–627, kết chuyển TK 154 và tính giá thành theo Thông tư 99/2025/TT-BTC"
      source="Chương 2 khóa luận (Mục 2.1 – 2.2) · VAS 01, VAS 02 · Thông tư 99/2025/TT-BTC."
    >
      <div className="flex min-h-0 flex-1 flex-col justify-between gap-[1.05cqw]">
        {/* Top strip: 5 VAS 01 principles */}
        <Reveal
          variant="up"
          delay={0.08}
          className="flex items-center justify-between gap-[1cqw] rounded-[0.75cqw] border border-[#d5e2ee] bg-white px-[1.5cqw] py-[0.8cqw]"
        >
          <span className="shrink-0 text-[1.08cqw] font-bold uppercase tracking-[0.02em] text-[#12365a]">
            5 Nguyên tắc VAS 01 chi phối:
          </span>
          <div className="flex flex-1 items-center justify-end gap-[0.65cqw]">
            {PRINCIPLES.map((p, idx) => (
              <Reveal
                key={p}
                variant="scale"
                delay={0.12 + idx * 0.04}
                className="rounded-full border border-[#c3d9ea] bg-[#eef5fa] px-[1.05cqw] py-[0.28cqw] text-[1.06cqw] font-semibold text-[#12365a]"
              >
                {p}
              </Reveal>
            ))}
          </div>
        </Reveal>

        {/* Center: Accounting flow diagram */}
        <Reveal
          variant="up"
          delay={0.16}
          className="grid min-h-0 flex-1 grid-cols-[1.65fr_2.6cqw_0.82fr_2.2cqw_0.78fr] items-stretch gap-x-[0.4cqw] rounded-[0.85cqw] border border-[#d5e2ee] bg-white px-[1.5cqw] py-[1.2cqw]"
        >
          {/* 3 Parallel Account Rows */}
          <div className="flex flex-col justify-between gap-[0.8cqw]">
            {FLOWS.map((row, idx) => (
              <div key={row.mid} className="grid flex-1 grid-cols-[0.86fr_1.4cqw_1.18fr] items-center gap-x-[0.35cqw]">
                <Reveal
                  variant="left"
                  delay={0.2 + idx * 0.07}
                  className="flex h-full flex-col justify-center rounded-[0.55cqw] border border-[#d5e2ee] bg-[#f7f9fc] px-[1.05cqw] py-[0.65cqw]"
                >
                  <div className="text-[0.94cqw] font-semibold uppercase text-[#508ead]">Nguồn phát sinh</div>
                  <div className="mt-[0.15cqw] text-[1.12cqw] font-semibold text-[#12365a]">{row.src}</div>
                </Reveal>
                <Reveal variant="fade" delay={0.24 + idx * 0.07} className="flex justify-center">
                  <ArrowRight className="h-[1.35cqw] w-[1.35cqw] text-[#508ead]" strokeWidth={2.2} />
                </Reveal>
                <Reveal
                  variant="right"
                  delay={0.26 + idx * 0.07}
                  className={`flex h-full flex-col justify-center rounded-[0.55cqw] border px-[1.1cqw] py-[0.65cqw] ${row.tone}`}
                >
                  <div className="text-[1.18cqw] font-bold leading-[1.25]">{row.mid}</div>
                  <div className="mt-[0.18cqw] text-[0.98cqw] leading-[1.3] opacity-85">{row.note}</div>
                </Reveal>
              </div>
            ))}
          </div>

          {/* Converging Bracket */}
          <Reveal variant="left" delay={0.44} className="relative h-full w-full">
            <svg viewBox="0 0 40 180" preserveAspectRatio="none" className="h-full w-full" aria-hidden="true">
              <path
                d="M 2 28 H 18 V 152 H 2"
                fill="none"
                stroke="#12365a"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                vectorEffect="non-scaling-stroke"
              />
              <path
                d="M 18 90 H 33"
                fill="none"
                stroke="#12365a"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
            <svg
              viewBox="0 0 12 12"
              className="pointer-events-none absolute right-0 top-1/2 h-[1.25cqw] w-[1.25cqw] -translate-y-1/2"
              aria-hidden="true"
            >
              <polygon points="3,2 10,6 3,10" fill="#12365a" />
            </svg>
          </Reveal>

          {/* TK 154 Hub */}
          <Reveal
            variant="scale"
            delay={0.5}
            className="flex flex-col items-center justify-center rounded-[0.75cqw] bg-[#12365a] px-[1.1cqw] py-[1cqw] text-center text-white"
          >
            <div className="text-[0.96cqw] font-semibold uppercase tracking-[0.04em] text-[#dceaf4]">
              Tổng hợp cuối kỳ
            </div>
            <span className="my-[0.55cqw] h-[0.2cqw] w-[3.8cqw] rounded-full bg-[#508ead]" aria-hidden="true" />
            <div className="text-[1.85cqw] font-bold leading-none">TK 154</div>
            <div className="mt-[0.45cqw] text-[1.1cqw] font-medium leading-[1.35] text-white/90">
              Chi phí SXKD dở dang
            </div>
            <div className="mt-[0.55cqw] rounded-[0.4cqw] bg-white/12 px-[0.7cqw] py-[0.3cqw] text-[0.94cqw] text-[#dceaf4]">
              Đánh giá SPDD cuối kỳ
            </div>
          </Reveal>

          {/* Arrow to Outputs */}
          <Reveal variant="fade" delay={0.56} className="flex items-center justify-center">
            <ArrowRight className="h-[1.65cqw] w-[1.65cqw] text-[#2366a3]" strokeWidth={2.4} />
          </Reveal>

          {/* Outputs TK 155 / TK 632 */}
          <div className="flex flex-col justify-between gap-[0.8cqw]">
            <Reveal
              variant="right"
              delay={0.58}
              className="flex flex-1 flex-col justify-center rounded-[0.65cqw] border border-[#c3d9ea] bg-[#dceaf4] px-[1.1cqw] py-[0.8cqw] text-[#12365a]"
            >
              <div className="text-[1.28cqw] font-bold">TK 155</div>
              <div className="mt-[0.2cqw] text-[1.06cqw] font-medium leading-[1.32]">
                Thành phẩm hoàn thành nhập kho
              </div>
            </Reveal>
            <Reveal
              variant="right"
              delay={0.64}
              className="flex flex-1 flex-col justify-center rounded-[0.65cqw] border border-[#2366a3]/40 bg-[#2366a3] px-[1.1cqw] py-[0.8cqw] text-white"
            >
              <div className="text-[1.28cqw] font-bold">TK 632</div>
              <div className="mt-[0.2cqw] text-[1.06cqw] font-medium leading-[1.32] text-white/90">
                Giá vốn hàng bán (giao thẳng / xuất bán)
              </div>
            </Reveal>
          </div>
        </Reveal>

        {/* Bottom Formula Bar */}
        <Reveal
          variant="scale"
          delay={0.68}
          className="grid grid-cols-[1.35fr_0.65fr] items-center gap-[1.8cqw] rounded-[0.8cqw] bg-[#12365a] px-[2cqw] py-[1.1cqw] text-white [&_.katex]:!text-white"
        >
          <div className="flex items-center gap-[1.2cqw]">
            <div className="flex items-center gap-[0.5cqw] shrink-0">
              <Sigma className="h-[1.3cqw] w-[1.3cqw] text-[#dceaf4]" strokeWidth={2} />
              <span className="text-[1.08cqw] font-semibold uppercase tracking-[0.03em] text-[#dceaf4]">
                Công thức tổng giá thành:
              </span>
            </div>
            <div className="text-[1.42cqw]">
              <Tex>{String.raw`Z = D_{\text{đk}} + C_{\text{ps}} - D_{\text{ck}} - \text{Giảm trừ}`}</Tex>
            </div>
          </div>

          <div className="flex items-center justify-between gap-[1cqw] border-l border-white/20 pl-[1.5cqw]">
            <span className="text-[1.06cqw] font-semibold uppercase text-[#dceaf4]">Giá thành đơn vị:</span>
            <div className="text-[1.48cqw]">
              <Tex>{String.raw`Z_{\text{đv}} = \dfrac{Z}{Q_{\text{ht}}}`}</Tex>
            </div>
          </div>
        </Reveal>
      </div>
    </Slide>
  )
}
