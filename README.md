# Bảo vệ khóa luận – Kế toán CPSX và Tính giá thành sản phẩm | Inox An Phát

Bộ slide trình bày khóa luận tốt nghiệp (20 slide, tỷ lệ 16:9) của **Nhóm 71 (Lớp K32KT4 – Khoa Kinh tế – Trường Đại học Mở Hà Nội)** với đề tài **Kế toán chi phí sản xuất và tính giá thành sản phẩm tại Công ty Cổ phần Inox An Phát**, dưới sự hướng dẫn của **ThS. Nguyễn Thị Thu Thủy**.

## Chạy dự án

1. `npm install`
2. `npm run dev` — mở trình duyệt tại URL hiển thị để xem trực tiếp bộ slide
3. `npm run build` — build bản production vào thư mục `dist/`

## Điều hướng và tính năng

- Phím mũi tên trái/phải (`←` / `→`), `Space`, `PageUp` / `PageDown`, `Home` / `End`
- `T`: đổi hiệu ứng chuyển trang (5 hiệu ứng mượt)
- `R`: phát lại hiệu ứng animation trên slide hiện tại
- `G`: mở lưới tổng quan 20 slide
- `E`: bật/tắt chế độ sửa nội dung trực tiếp trên slide
- `F`: chế độ thuyết trình toàn màn hình
- Xuất toàn bộ 20 slide ra **PDF (16:9)** hoặc **PowerPoint (.pptx)** kèm ghi chú thuyết trình

## Cấu trúc dự án

- `index.html` — trang gốc (font Lexend hỗ trợ tiếng Việt)
- `src/main.tsx` — điểm khởi chạy React
- `src/App.tsx` — khung trình chiếu 16:9, thanh điều khiển, chế độ sửa và xuất PDF/PPTX
- `src/index.css` — cấu hình Tailwind CSS v4, bảng màu xanh học thuật và nền giấy
- `src/slides/` — 20 slide bảo vệ khóa luận (`01-Cover.tsx` đến `20-LoiCamOn.tsx`) và `deck.ts`
- `src/assets/` — logo Trường Đại học Mở Hà Nội (`logo-hou.png`) và Công ty CP Inox An Phát (`logo-inox-an-phat.png`)
- `src/shared/` — các component dùng chung (`Slide`, `Tex`, `LineChart`, `Reveal`, `CountUp`, `MotionBar`, `SlideNavControls`, `EditBar`, `exportDeck`)
- `docs/speaker-notes.md` — kịch bản thuyết trình chi tiết từng slide + gợi ý trả lời câu hỏi Hội đồng
- `docs/reconciliation-notes.md` — ghi chú đối chiếu số liệu từ Sổ Cái và Bảng tính giá thành tháng 07/2026
