import React from 'react'
import { ArrowRight, ClipboardList, Cog } from 'lucide-react'

import { Reveal } from '../shared/motion/primitives'
import { Slide } from '../shared/thesis/Slide'

const STEPS = [
  { n: '01', label: 'Tư vấn & tiếp nhận' },
  { n: '02', label: 'Lập lệnh sản xuất' },
  { n: '03', label: 'Thiết kế & chọn inox' },
  { n: '04', label: 'Cắt Laser · CNC · Hàn' },
  { n: '05', label: 'Kiểm tra chất lượng' },
  { n: '06', label: 'Giao hàng tại xưởng' },
]

const DOCS = [
  { scope: 'Đầu vào tháng 04', docs: 'Hóa đơn 344 · Phiếu NK1915', role: 'Giá mua, mã vật tư, lượng nhập kho' },
  { scope: 'Xuất vật tư T07', docs: 'Phiếu XK86.496 · Sổ Cái TK 621', role: 'Đối tượng chịu phí, giá trị NVLTT' },
  { scope: 'Nhân công T07', docs: '2 Bảng lương · Sổ Cái TK 622', role: 'Lương, BHXH/YT/TN, kiểm tra phân bổ' },
  { scope: 'Chi phí SXC T07', docs: 'Sổ Cái TK 627 · Bảng tiền điện', role: 'Phân nhóm 6 tiểu khoản & phân bổ' },
  { scope: 'Tổng hợp giá thành', docs: 'Sổ Cái TK 154 · Bảng 90 mã · S37-DN', role: 'Kết chuyển & tính giá thành đơn vị' },
]

export default function QuyTrinhThcp() {
  return (
    <Slide
      part="Thực trạng"
      n={9}
      title="QUY TRÌNH SẢN XUẤT, ĐỐI TƯỢNG THCP & PHẠM VI CHỨNG TỪ"
      lead="Sản xuất đan xen hàng loạt và đơn chiếc theo lệnh dẫn tới yêu cầu tập hợp chi phí chặt chẽ theo từng mã sản phẩm"
      source="Mục 3.1.4, Mục 3.2 & Bảng 3.3.1 khóa luận."
      wash="bl"
    >
      <div className="flex min-h-0 flex-1 flex-col justify-between gap-[1.15cqw]">
        {/* Top: 6-step horizontal production chain */}
        <Reveal
          variant="up"
          delay={0.08}
          className="rounded-[0.8cqw] border border-[#d5e2ee] bg-white px-[1.45cqw] py-[1cqw]"
        >
          <div className="mb-[0.65cqw] flex items-center gap-[0.55cqw] text-[1.12cqw] font-semibold uppercase text-[#12365a]">
            <Cog className="h-[1.25cqw] w-[1.25cqw] text-[#2366a3]" strokeWidth={2} />
            <span>Quy trình sản xuất kinh doanh (Cán, Cắt Laser, Chấn CNC, Hàn TIG/MIG, Đánh bóng)</span>
          </div>
          <div className="flex items-center gap-[0.45cqw]">
            {STEPS.map((st, idx) => (
              <React.Fragment key={st.n}>
                <Reveal
                  variant="scale"
                  delay={0.12 + idx * 0.05}
                  className={`flex flex-1 flex-col rounded-[0.55cqw] border px-[0.85cqw] py-[0.65cqw] ${
                    idx === 3
                      ? 'border-[#12365a] bg-[#12365a] text-white'
                      : 'border-[#c3d9ea] bg-[#eef5fa] text-[#12365a]'
                  }`}
                >
                  <span
                    className={`text-[0.94cqw] font-bold tabular ${
                      idx === 3 ? 'text-[#dceaf4]' : 'text-[#2366a3]'
                    }`}
                  >
                    BƯỚC {st.n}
                  </span>
                  <span className="mt-[0.15cqw] text-[1.08cqw] font-semibold leading-[1.28]">{st.label}</span>
                </Reveal>
                {idx < STEPS.length - 1 && (
                  <ArrowRight className="h-[1.15cqw] w-[1.15cqw] shrink-0 text-[#508ead]" strokeWidth={2.2} />
                )}
              </React.Fragment>
            ))}
          </div>
        </Reveal>

        {/* Bottom 2-column grid */}
        <div className="grid min-h-0 flex-1 grid-cols-[0.92fr_1.08fr] gap-[1.65cqw]">
          {/* Left: Cost objects & calculation period */}
          <Reveal
            variant="left"
            delay={0.22}
            className="flex flex-col justify-between rounded-[0.8cqw] border border-[#d5e2ee] bg-white px-[1.6cqw] py-[1.2cqw]"
          >
            <h3 className="border-b-2 border-[#12365a] pb-[0.45cqw] text-[1.2cqw] font-semibold uppercase text-[#12365a]">
              Đặc điểm sản xuất &amp; Đối tượng tập hợp chi phí
            </h3>

            <div className="mt-[0.8cqw] flex flex-1 flex-col justify-between gap-[0.72cqw]">
              <div className="rounded-[0.55cqw] bg-[#eef5fa] px-[1.15cqw] py-[0.8cqw]">
                <div className="text-[1.08cqw] font-bold text-[#12365a]">Hình thức tổ chức đan xen</div>
                <p className="mt-[0.18cqw] text-[1.1cqw] leading-[1.4] text-[#202b38]">
                  Sản xuất hàng loạt (ống, hộp, cuộn, tấm SUS 304/201/316) kết hợp gia công đơn chiếc theo bản vẽ dự án.
                </p>
              </div>
              <div className="rounded-[0.55cqw] bg-[#dceaf4] px-[1.15cqw] py-[0.8cqw]">
                <div className="text-[1.08cqw] font-bold text-[#12365a]">Đối tượng tập hợp chi phí</div>
                <p className="mt-[0.18cqw] text-[1.1cqw] leading-[1.4] text-[#202b38]">
                  <span className="font-semibold">TK 621, 622:</span> theo từng mã sản phẩm / đơn đặt hàng.{' '}
                  <span className="font-semibold">TK 627:</span> tập hợp chung toàn phân xưởng rồi phân bổ cuối tháng.
                </p>
              </div>
              <div className="rounded-[0.55cqw] bg-[#12365a] px-[1.15cqw] py-[0.8cqw] text-white">
                <div className="text-[1.08cqw] font-bold text-[#dceaf4]">Kỳ &amp; Phương pháp tính giá thành</div>
                <p className="mt-[0.18cqw] text-[1.1cqw] leading-[1.4] text-white/90">
                  Kỳ tính giá thành theo <span className="font-semibold text-white">tháng</span> · Áp dụng phương pháp{' '}
                  <span className="font-semibold text-white">giản đơn</span> theo 90 mã thành phẩm.
                </p>
              </div>
            </div>
          </Reveal>

          {/* Right: Table 3.3.1 Document Scope */}
          <Reveal
            variant="right"
            delay={0.28}
            className="flex flex-col rounded-[0.8cqw] border border-[#d5e2ee] bg-white px-[1.6cqw] py-[1.2cqw]"
          >
            <div className="flex items-center gap-[0.55cqw] border-b-2 border-[#12365a] pb-[0.45cqw]">
              <ClipboardList className="h-[1.25cqw] w-[1.25cqw] text-[#2366a3]" strokeWidth={2} />
              <h3 className="text-[1.2cqw] font-semibold uppercase text-[#12365a]">
                Phạm vi chứng từ đối chiếu (Kỳ 07/2026)
              </h3>
            </div>

            <div className="mt-[0.65cqw] grid grid-cols-[0.88fr_1.15fr_1.15fr] gap-x-[0.8cqw] border-b border-[#d5e2ee] pb-[0.4cqw] text-[1cqw] font-bold text-[#4b5d70]">
              <span>Phạm vi</span>
              <span>Chứng từ / Sổ sách</span>
              <span>Vai trò đối chiếu</span>
            </div>

            <div className="flex flex-1 flex-col divide-y divide-[#d5e2ee]">
              {DOCS.map((d, idx) => (
                <Reveal
                  key={d.scope}
                  variant="up"
                  delay={0.32 + idx * 0.05}
                  className="grid flex-1 grid-cols-[0.88fr_1.15fr_1.15fr] items-center gap-x-[0.8cqw] py-[0.55cqw] text-[1.06cqw] leading-[1.35]"
                >
                  <span className="font-semibold text-[#12365a]">{d.scope}</span>
                  <span className="font-medium text-[#2366a3]">{d.docs}</span>
                  <span className="text-[#202b38]">{d.role}</span>
                </Reveal>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </Slide>
  )
}
