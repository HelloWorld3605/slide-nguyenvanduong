import React from 'react'
import { Building2, FileSpreadsheet, TrendingDown } from 'lucide-react'

import logoInox from '../assets/logo-inox-an-phat.png'
import { CountUp, MotionBar, Reveal } from '../shared/motion/primitives'
import { Slide } from '../shared/thesis/Slide'

const KQKD = [
  { year: '2023', rev: 23.994, cogs: 22.449, ratio: '93,56%', gross: '1,546', net: '(1,187)' },
  { year: '2024', rev: 31.004, cogs: 29.342, ratio: '94,64%', gross: '1,663', net: '(1,040)' },
  { year: '2025', rev: 22.533, cogs: 21.545, ratio: '95,62%', gross: '0,988', net: '(2,099)' },
]

const MAX_VAL = 32

export default function GioiThieuDn() {
  return (
    <Slide
      part="Thực trạng"
      n={8}
      title="KHÁI QUÁT CÔNG TY CP INOX AN PHÁT & KQKD 2023–2025"
      lead="Doanh thu năm 2025 giảm còn 22,53 tỷ đồng trong khi giá vốn chiếm 95,62% khiến lỗ sau thuế tăng lên 2,10 tỷ đồng"
      source="Mục 3.1 khóa luận · Báo cáo tài chính Công ty Cổ phần Inox An Phát (2023–2025)."
    >
      <div className="grid min-h-0 flex-1 grid-cols-[0.86fr_1.14fr] items-stretch gap-[1.85cqw]">
        {/* Left: Company Profile + Accounting Regime */}
        <Reveal
          variant="left"
          delay={0.08}
          className="flex flex-col justify-between rounded-[0.8cqw] border border-[#d5e2ee] bg-white px-[1.65cqw] py-[1.3cqw]"
        >
          <div>
            <div className="flex items-center gap-[0.9cqw] border-b border-[#d5e2ee] pb-[0.85cqw]">
              <div className="flex h-[3.8cqw] w-[3.8cqw] shrink-0 items-center justify-center rounded-[0.55cqw] border border-[#d5e2ee] bg-white p-[0.25cqw]">
                <img src={logoInox} alt="Logo Inox An Phát" className="h-full w-full object-contain" />
              </div>
              <div>
                <h3 className="text-[1.28cqw] font-bold uppercase text-[#12365a]">CTCP Inox An Phát</h3>
                <div className="mt-[0.15cqw] text-[1.02cqw] text-[#4b5d70]">
                  Thành lập: <span className="font-semibold text-[#12365a]">16/04/2014</span> · MST:{' '}
                  <span className="tabular font-semibold text-[#12365a]">0106512696</span>
                </div>
              </div>
            </div>

            <dl className="mt-[0.85cqw] space-y-[0.5cqw] text-[1.08cqw] leading-[1.4]">
              <div className="flex items-start gap-[0.55cqw]">
                <Building2 className="mt-[0.18cqw] h-[1.15cqw] w-[1.15cqw] shrink-0 text-[#2366a3]" />
                <div>
                  <span className="font-semibold text-[#12365a]">Địa chỉ: </span>
                  <span className="text-[#202b38]">553 Tam Trinh, Hoàng Mai, Hà Nội</span>
                </div>
              </div>
              <div className="flex items-start gap-[0.55cqw]">
                <FileSpreadsheet className="mt-[0.18cqw] h-[1.15cqw] w-[1.15cqw] shrink-0 text-[#2366a3]" />
                <div>
                  <span className="font-semibold text-[#12365a]">Bộ máy KT tập trung: </span>
                  <span className="text-[#202b38]">Kế toán trưởng · KT nội bộ · KT thuế</span>
                </div>
              </div>
            </dl>

            <div className="mt-[0.85cqw] rounded-[0.55cqw] border border-[#d5e2ee] bg-[#f7f9fc] px-[1.1cqw] py-[0.8cqw]">
              <div className="text-[1.02cqw] font-bold uppercase text-[#2366a3]">Lĩnh vực &amp; Sản phẩm chủ lực</div>
              <p className="mt-[0.22cqw] text-justify text-[1.04cqw] leading-[1.42] text-[#202b38]">
                Gia công cơ khí (cắt laser, đột dập, chấn CNC, hàn TIG/MIG); sản xuất cuộn, tấm, ống, hộp inox (SUS
                304, 201, 316) và đơn hàng gia công theo dự án.
              </p>
            </div>
          </div>

          <div className="mt-[0.8cqw] rounded-[0.65cqw] border border-[#c3d9ea] bg-[#eef5fa] px-[1.15cqw] py-[0.95cqw]">
            <div className="text-[1.04cqw] font-bold uppercase text-[#12365a]">Chế độ &amp; Chính sách kế toán</div>
            <div className="mt-[0.55cqw] grid grid-cols-2 gap-x-[0.8cqw] gap-y-[0.42cqw] text-[1.01cqw]">
              <div>
                <span className="text-[#4b5d70]">Chế độ: </span>
                <span className="font-semibold text-[#12365a]">TT 99/2025/TT-BTC</span>
              </div>
              <div>
                <span className="text-[#4b5d70]">Phần mềm: </span>
                <span className="font-semibold text-[#12365a]">MISA SME 2026</span>
              </div>
              <div>
                <span className="text-[#4b5d70]">HTK: </span>
                <span className="font-semibold text-[#12365a]">KKTX · Xuất FIFO</span>
              </div>
              <div>
                <span className="text-[#4b5d70]">Khấu hao: </span>
                <span className="font-semibold text-[#12365a]">Đường thẳng</span>
              </div>
              <div>
                <span className="text-[#4b5d70]">Chi tiết HTK: </span>
                <span className="font-semibold text-[#12365a]">Thẻ song song</span>
              </div>
              <div className="whitespace-nowrap">
                <span className="text-[#4b5d70]">Thuế: </span>
                <span className="font-semibold text-[#12365a]">GTGT 10% · TNDN 20%</span>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Right: 2023-2025 KQKD Bar Chart + Summary Table */}
        <Reveal
          variant="right"
          delay={0.14}
          className="flex flex-col justify-between rounded-[0.8cqw] border border-[#d5e2ee] bg-white px-[1.7cqw] py-[1.3cqw]"
        >
          <div className="flex items-center justify-between gap-[0.8cqw] border-b border-[#d5e2ee] pb-[0.55cqw]">
            <div className="flex items-center gap-[0.5cqw]">
              <TrendingDown className="h-[1.25cqw] w-[1.25cqw] shrink-0 text-[#b85c28]" strokeWidth={2} />
              <h3 className="whitespace-nowrap text-[1.16cqw] font-semibold uppercase text-[#12365a]">
                Doanh thu thuần &amp; Giá vốn (tỷ đồng)
              </h3>
            </div>
            <div className="flex shrink-0 items-center gap-[0.9cqw] text-[0.98cqw] font-semibold">
              <span className="flex whitespace-nowrap items-center gap-[0.35cqw] text-[#12365a]">
                <span className="inline-block h-[0.75cqw] w-[1.2cqw] rounded-[0.2cqw] bg-[#2366a3]" />
                Doanh thu thuần
              </span>
              <span className="flex whitespace-nowrap items-center gap-[0.35cqw] text-[#12365a]">
                <span className="inline-block h-[0.75cqw] w-[1.2cqw] rounded-[0.2cqw] bg-[#508ead]" />
                Giá vốn hàng bán
              </span>
            </div>
          </div>

          {/* Horizontal Paired Bars */}
          <div className="my-[0.7cqw] flex flex-col justify-center gap-[0.85cqw]">
            {KQKD.map((row, idx) => (
              <div key={row.year} className="grid grid-cols-[4.8cqw_1fr] items-center gap-[0.9cqw]">
                <div>
                  <div className="text-[1.26cqw] font-bold text-[#12365a] tabular">{row.year}</div>
                  <div className="text-[0.96cqw] font-semibold text-[#b85c28] tabular">{row.ratio}</div>
                </div>
                <div className="space-y-[0.35cqw] border-l border-[#12365a]/25 pl-[0.2cqw]">
                  <div className="flex items-center gap-[0.6cqw]">
                    <div className="h-[1.45cqw] flex-1">
                      <MotionBar
                        direction="right"
                        delay={0.18 + idx * 0.08}
                        duration={0.52}
                        className="h-full rounded-r-[0.28cqw] bg-[#2366a3]"
                        style={{ width: `${(row.rev / MAX_VAL) * 100}%` }}
                      />
                    </div>
                    <span className="w-[4.8cqw] text-right text-[1.08cqw] font-bold text-[#12365a] tabular">
                      <CountUp to={row.rev} decimals={2} duration={680} delayMs={200 + idx * 70} />
                    </span>
                  </div>
                  <div className="flex items-center gap-[0.6cqw]">
                    <div className="h-[1.45cqw] flex-1">
                      <MotionBar
                        direction="right"
                        delay={0.22 + idx * 0.08}
                        duration={0.52}
                        className="h-full rounded-r-[0.28cqw] bg-[#508ead]"
                        style={{ width: `${(row.cogs / MAX_VAL) * 100}%` }}
                      />
                    </div>
                    <span className="w-[4.8cqw] text-right text-[1.08cqw] font-medium text-[#4b5d70] tabular">
                      <CountUp to={row.cogs} decimals={2} duration={680} delayMs={240 + idx * 70} />
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Crisp Summary Table */}
          <div className="rounded-[0.6cqw] border border-[#d5e2ee] bg-[#f7f9fc] px-[1.1cqw] py-[0.8cqw]">
            <div className="grid grid-cols-[1.35fr_0.9fr_0.9fr_0.9fr] border-b border-[#12365a]/30 pb-[0.35cqw] text-[1.02cqw] font-bold text-[#12365a]">
              <span>Chỉ tiêu (tỷ đồng)</span>
              <span className="text-right">2023</span>
              <span className="text-right">2024</span>
              <span className="text-right">2025</span>
            </div>
            <div className="divide-y divide-[#d5e2ee] text-[1.04cqw] tabular">
              <div className="grid grid-cols-[1.35fr_0.9fr_0.9fr_0.9fr] py-[0.35cqw]">
                <span className="font-medium text-[#202b38]">Tỷ trọng GVHB / DT thuần</span>
                <span className="text-right text-[#4b5d70]">93,56%</span>
                <span className="text-right text-[#4b5d70]">94,64%</span>
                <span className="text-right font-bold text-[#b85c28]">95,62%</span>
              </div>
              <div className="grid grid-cols-[1.35fr_0.9fr_0.9fr_0.9fr] py-[0.35cqw]">
                <span className="font-medium text-[#202b38]">Lợi nhuận gộp</span>
                <span className="text-right text-[#12365a]">1,546</span>
                <span className="text-right text-[#12365a]">1,663</span>
                <span className="text-right font-semibold text-[#12365a]">0,988</span>
              </div>
              <div className="grid grid-cols-[1.35fr_0.9fr_0.9fr_0.9fr] py-[0.35cqw]">
                <span className="font-medium text-[#202b38]">Lợi nhuận sau thuế</span>
                <span className="text-right text-[#b85c28]">−1,187</span>
                <span className="text-right text-[#b85c28]">−1,040</span>
                <span className="text-right font-bold text-[#b85c28]">−2,099</span>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </Slide>
  )
}
