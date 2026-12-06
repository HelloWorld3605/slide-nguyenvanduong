import type { ComponentType } from 'react'

import type { SectionId } from '../shared/motion/deckContext'
import Cover from './01-Cover'
import LoTrinh from './02-LoTrinh'
import BoiCanh from './03-BoiCanh'
import TongQuanNghienCuu from './04-TongQuanNghienCuu'
import MucTieuPhuongPhap from './05-MucTieuPhuongPhap'
import LyLuanKttc from './06-LyLuanKttc'
import LyLuanKtqt from './07-LyLuanKtqt'
import GioiThieuDn from './08-GioiThieuDn'
import QuyTrinhThcp from './09-QuyTrinhThcp'
import TongHopCpsx from './10-TongHopCpsx'
import ThucTrangNvlNctt from './11-ThucTrangNvlNctt'
import ThucTrangSxc from './12-ThucTrangSxc'
import GiaThanhLoTp from './13-GiaThanhLoTp'
import DuToanBienDong from './14-DuToanBienDong'
import DanhGiaThucTrang from './15-DanhGiaThucTrang'
import GiaiPhapKttc from './16-GiaiPhapKttc'
import GiaiPhapKtqt from './17-GiaiPhapKtqt'
import DiemMoiKienNghi from './18-DiemMoiKienNghi'
import KetLuan from './19-KetLuan'
import LoiCamOn from './20-LoiCamOn'

export type SlideEntry = {
  slug: string
  sectionId: SectionId | null
  part: string
  title: string
  Component: ComponentType
}

export const SLIDES: SlideEntry[] = [
  { slug: '01-cover', sectionId: null, part: 'Mở đầu', title: 'Trang bìa khóa luận', Component: Cover },
  { slug: '02-lo-trinh', sectionId: 'tong-quan', part: 'Tổng quan', title: 'Tổng quan nội dung', Component: LoTrinh },
  { slug: '03-boi-canh', sectionId: 'phan-1', part: 'Giới thiệu', title: 'Bối cảnh, lý do chọn đề tài và ý nghĩa', Component: BoiCanh },
  { slug: '04-tong-quan-nghien-cuu', sectionId: 'phan-1', part: 'Giới thiệu', title: 'Tổng quan pháp lý và các nghiên cứu trước', Component: TongQuanNghienCuu },
  { slug: '05-muc-tieu-phuong-phap', sectionId: 'phan-1', part: 'Giới thiệu', title: 'Mục tiêu, phương pháp và phạm vi nghiên cứu', Component: MucTieuPhuongPhap },
  { slug: '06-ly-luan-kttc', sectionId: 'phan-2', part: 'Cơ sở lý luận', title: 'Cơ sở lý luận dưới góc độ Kế toán tài chính', Component: LyLuanKttc },
  { slug: '07-ly-luan-ktqt', sectionId: 'phan-2', part: 'Cơ sở lý luận', title: 'Kế toán quản trị, KSNB và Kế toán máy', Component: LyLuanKtqt },
  { slug: '08-gioi-thieu-dn', sectionId: 'phan-3', part: 'Thực trạng', title: 'Khái quát CTCP Inox An Phát & KQKD 2023–2025', Component: GioiThieuDn },
  { slug: '09-quy-trinh-thcp', sectionId: 'phan-3', part: 'Thực trạng', title: 'Quy trình sản xuất, đối tượng THCP & chứng từ', Component: QuyTrinhThcp },
  { slug: '10-tong-hop-cpsx', sectionId: 'phan-3', part: 'Thực trạng', title: 'Tổng hợp chi phí sản xuất & kết chuyển T07/2026', Component: TongHopCpsx },
  { slug: '11-thuc-trang-nvl-nctt', sectionId: 'phan-3', part: 'Thực trạng', title: 'Thực trạng kế toán NVLTT (TK 621) & NCTT (TK 622)', Component: ThucTrangNvlNctt },
  { slug: '12-thuc-trang-sxc', sectionId: 'phan-3', part: 'Thực trạng', title: 'Thực trạng kế toán chi phí SXC (TK 627)', Component: ThucTrangSxc },
  { slug: '13-gia-thanh-lo-tp', sectionId: 'phan-3', part: 'Thực trạng', title: 'Kết quả tính giá thành 90 mã & đối chiếu lô TP26.176', Component: GiaThanhLoTp },
  { slug: '14-du-toan-bien-dong', sectionId: 'phan-3', part: 'Thực trạng', title: 'Dự toán năm 2026 & phân tích biến động T07/2026', Component: DuToanBienDong },
  { slug: '15-danh-gia-thuc-trang', sectionId: 'phan-3', part: 'Thực trạng', title: 'Đánh giá chung thực trạng: Thành quả & Hạn chế', Component: DanhGiaThucTrang },
  { slug: '16-giai-phap-kttc', sectionId: 'phan-4', part: 'Giải pháp', title: 'Giải pháp hoàn thiện dưới góc độ Kế toán tài chính', Component: GiaiPhapKttc },
  { slug: '17-giai-phap-ktqt', sectionId: 'phan-4', part: 'Giải pháp', title: 'Giải pháp hoàn thiện dưới góc độ Kế toán quản trị', Component: GiaiPhapKtqt },
  { slug: '18-diem-moi-kien-nghi', sectionId: 'phan-4', part: 'Giải pháp', title: 'Điểm mới, tính khả thi và kiến nghị', Component: DiemMoiKienNghi },
  { slug: '19-ket-luan', sectionId: 'phan-5', part: 'Kết luận', title: 'Kết luận và hướng phát triển', Component: KetLuan },
  { slug: '20-loi-cam-on', sectionId: null, part: 'Kết luận', title: 'Cảm ơn', Component: LoiCamOn },
]
