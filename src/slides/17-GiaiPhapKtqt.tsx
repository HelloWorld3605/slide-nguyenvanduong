import React from 'react'
import { Activity, Layers, Sigma } from 'lucide-react'

import { Reveal } from '../shared/motion/primitives'
import { Slide } from '../shared/thesis/Slide'
import { Tex } from '../shared/thesis/Tex'

export default function GiaiPhapKtqt() {
  return (
    <Slide
      part="Giải pháp"
      n={17}
      title="GIẢI PHÁP HOÀN THIỆN DƯỚI GÓC ĐỘ KẾ TOÁN QUẢN TRỊ"
      lead="Tách bạch biến động giá – lượng, phân loại Biến phí – Định phí trên MISA và lập báo cáo Số dư đảm phí"
      source="Mục 4.2.2 & Bảng 4.2.2, 4.2.3 khóa luận."
    >
      <div className="flex min-h-0 flex-1 flex-col justify-between gap-[1.15cqw]">
        <div className="grid min-h-0 flex-1 grid-cols-[1.06fr_0.94fr] gap-[1.75cqw]">
          {/* Left: Standards & Variance Analysis */}
          <Reveal
            variant="left"
            delay={0.08}
            className="flex flex-col justify-between rounded-[0.8cqw] border border-[#d5e2ee] bg-white px-[1.6cqw] py-[1.25cqw]"
          >
            <div>
              <div className="flex items-center gap-[0.55cqw] border-b-2 border-[#12365a] pb-[0.45cqw]">
                <Activity className="h-[1.28cqw] w-[1.28cqw] text-[#2366a3]" strokeWidth={2} />
                <h3 className="text-[1.18cqw] font-semibold uppercase text-[#12365a]">
                  1. Định mức chi tiết &amp; Phân tích biến động
                </h3>
              </div>

              <p className="mt-[0.75cqw] text-justify text-[1.1cqw] leading-[1.44] text-[#202b38]">
                Chuẩn hóa định mức vật tư theo từng mác thép (SUS 304, 201, 316), bấm giờ máy (laser, CNC, hàn TIG) và
                lập báo cáo biến động theo phương pháp nhân tố cuối mỗi tháng:
              </p>

              <div className="mt-[0.85cqw] space-y-[0.7cqw]">
                <Reveal
                  variant="up"
                  delay={0.18}
                  className="rounded-[0.6cqw] border border-[#c3d9ea] bg-[#eef5fa] px-[1.2cqw] py-[0.85cqw]"
                >
                  <div className="flex items-center justify-between text-[1.04cqw]">
                    <span className="font-bold text-[#12365a]">Biến động giá NVL (ΔP)</span>
                    <span className="rounded-full bg-[#2366a3] px-[0.7cqw] py-[0.12cqw] text-[0.92cqw] font-semibold text-white">
                      Trách nhiệm: Bộ phận Thu mua
                    </span>
                  </div>
                  <div className="mt-[0.45cqw] text-[1.28cqw] text-[#12365a]">
                    <Tex>{String.raw`\Delta P = (P_{\text{thực tế}} - P_{\text{định mức}}) \times Q_{\text{thực tế}}`}</Tex>
                  </div>
                </Reveal>

                <Reveal
                  variant="up"
                  delay={0.26}
                  className="rounded-[0.6cqw] border border-[#c3d9ea] bg-[#dceaf4] px-[1.2cqw] py-[0.85cqw]"
                >
                  <div className="flex items-center justify-between text-[1.04cqw]">
                    <span className="font-bold text-[#12365a]">Biến động lượng NVL (ΔQ)</span>
                    <span className="rounded-full bg-[#12365a] px-[0.7cqw] py-[0.12cqw] text-[0.92cqw] font-semibold text-white">
                      Trách nhiệm: Quản đốc &amp; Kỹ thuật
                    </span>
                  </div>
                  <div className="mt-[0.45cqw] text-[1.28cqw] text-[#12365a]">
                    <Tex>{String.raw`\Delta Q = (Q_{\text{thực tế}} - Q_{\text{định mức}}) \times P_{\text{định mức}}`}</Tex>
                  </div>
                </Reveal>
              </div>
            </div>

            <div className="mt-[0.75cqw] text-[1.04cqw] italic text-[#4b5d70]">
              Kết hợp bảng lương theo sản phẩm/lệnh và đối chiếu giờ máy thực tế để phát hiện máy chạy non tải.
            </div>
          </Reveal>

          {/* Right: Variable vs Fixed Separation on MISA */}
          <Reveal
            variant="right"
            delay={0.14}
            className="flex flex-col justify-between rounded-[0.8cqw] border border-[#d5e2ee] bg-white px-[1.6cqw] py-[1.25cqw]"
          >
            <div>
              <div className="flex items-center gap-[0.55cqw] border-b-2 border-[#12365a] pb-[0.45cqw]">
                <Layers className="h-[1.28cqw] w-[1.28cqw] text-[#2366a3]" strokeWidth={2} />
                <h3 className="text-[1.18cqw] font-semibold uppercase text-[#12365a]">
                  2. Tách Biến phí – Định phí trên MISA SME 2026
                </h3>
              </div>

              <p className="mt-[0.75cqw] text-justify text-[1.1cqw] leading-[1.44] text-[#202b38]">
                Gắn <span className="font-semibold text-[#12365a]">Mã thống kê</span> trên các tiểu khoản TK 621, 622,
                627 để tự động kết xuất báo cáo theo cách ứng xử chi phí:
              </p>

              <div className="mt-[0.9cqw] grid grid-cols-1 gap-[0.85cqw]">
                <Reveal
                  variant="right"
                  delay={0.24}
                  className="rounded-[0.6cqw] border border-[#2366a3]/30 bg-[#eef5fa] px-[1.2cqw] py-[0.95cqw]"
                >
                  <div className="text-[1.12cqw] font-bold uppercase text-[#2366a3]">Biến phí sản xuất</div>
                  <p className="mt-[0.28cqw] text-[1.1cqw] leading-[1.44] text-[#202b38]">
                    Toàn bộ NVLTT (TK 621), lương công nhân trả theo sản phẩm (TK 622), điện năng vận hành máy và vật
                    liệu gián tiếp (TK 6272, 6277).
                  </p>
                </Reveal>

                <Reveal
                  variant="right"
                  delay={0.32}
                  className="rounded-[0.6cqw] border border-[#9ec0d9] bg-[#f7f9fc] px-[1.2cqw] py-[0.95cqw]"
                >
                  <div className="text-[1.12cqw] font-bold uppercase text-[#12365a]">Định phí sản xuất</div>
                  <p className="mt-[0.28cqw] text-[1.1cqw] leading-[1.44] text-[#202b38]">
                    Khấu hao TSCĐ (71,90 tr/tháng), lương quản đốc phân xưởng (21,15 tr), phân bổ CCDC cố định và bảo
                    hiểm máy móc thiết bị.
                  </p>
                </Reveal>
              </div>
            </div>

            <div className="mt-[0.75cqw] rounded-[0.5cqw] bg-[#dceaf4] px-[1.05cqw] py-[0.68cqw] text-[1.04cqw] font-medium text-[#12365a]">
              Triển khai trực tiếp trên phần mềm MISA SME hiện có, không phát sinh chi phí đầu tư ERP mới.
            </div>
          </Reveal>
        </div>

        {/* Bottom Navy Focus Block: Contribution Margin Income Statement */}
        <Reveal
          variant="scale"
          delay={0.38}
          className="grid grid-cols-[1.22fr_0.78fr] items-center gap-[1.6cqw] rounded-[0.85cqw] bg-[#12365a] px-[1.8cqw] py-[1.15cqw] text-white [&_.katex]:!text-white"
        >
          <div className="flex items-center gap-[1.15cqw]">
            <div className="shrink-0">
              <div className="flex items-center gap-[0.42cqw] text-[1cqw] font-semibold uppercase tracking-[0.03em] text-[#dceaf4]">
                <Sigma className="h-[1.15cqw] w-[1.15cqw]" strokeWidth={2} />
                <span>3. Báo cáo Số dư đảm phí</span>
              </div>
              <div className="mt-[0.15cqw] text-[1.02cqw] text-white/80">SUS 304 / 201 / gia công</div>
            </div>
            <div className="whitespace-nowrap text-[1.34cqw]">
              <Tex>{String.raw`\text{Số dư đảm phí} = \text{Doanh thu} - \text{Biến phí}`}</Tex>
            </div>
          </div>

          <div className="border-l border-white/20 pl-[1.6cqw] text-[1.08cqw] leading-[1.42] text-white/90">
            Hỗ trợ Ban Giám đốc xác định <span className="font-semibold text-white">điểm hòa vốn</span>, ưu tiên đơn
            hàng có tỷ lệ SDĐP cao và chào giá cạnh tranh trong bối cảnh giá vốn đang ở mức 95,62%.
          </div>
        </Reveal>
      </div>
    </Slide>
  )
}
