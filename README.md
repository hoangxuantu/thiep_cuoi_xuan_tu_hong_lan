# Thiệp Cưới Online — Xuân Tú & Hồng Lan (17.01.2027)

Website thiệp báo tin, thiệp mời tiệc và tạp chí ảnh cưới phong cách **Editorial Minimalist / Quiet Luxury** (HTML/CSS/JS thuần, không cần cài đặt thư viện).

---

## 1. Cấu trúc thư mục
- `index.html` — Trang thiệp cưới chính dành cho khách mời.
- `tao-link.html` — **Công cụ tạo link mời cá nhân hoá hàng loạt** dành cho Cô dâu & Chú rể (copy từ Excel, tự mã hoá dấu `&` và tiếng Việt, tạo sẵn câu mời Zalo/Messenger).
- `js/config.js` — Tệp cấu hình duy nhất chứa toàn bộ thông tin gia đình, sự kiện, 3 chương tạp chí ảnh (`18 ảnh`), số tài khoản mừng cưới và nhạc nền.
- `css/style.css` & `js/main.js` — Giao diện Editorial, menu Hamburger di động, lưới tạp chí ảnh lớn-nhỏ xen kẽ, hiệu ứng cuộn và Lightbox.
- `images/` — Bộ 21 ảnh cưới đã tối ưu tốc độ cao cho web/4G (`~7.9 MB`). *(Bản ảnh gốc in ấn `~330 MB` được lưu riêng tại thư mục `../anh-cuoi-goc-backup` để khi đưa web lên mạng nhẹ và nhanh).*
- `music/beautiful-in-white.mp3` — Nhạc nền tự động phát khi mở thiệp (chuẩn MP3 tương thích mọi trình duyệt).
- `google-sheets-script.gs` — Mã nguồn kết nối Google Sheets lưu danh sách xác nhận tham dự (`RSVP`) và đồng bộ `Sổ lưu bút`.

---

## 2. Đưa website lên mạng miễn phí (30 giây với Netlify Drop)
1. Truy cập **https://app.netlify.com/drop** (đăng nhập miễn phí bằng Google/GitHub).
2. Kéo-thả toàn bộ thư mục **`thiep-cuoi-online`** vào khung trình duyệt.
3. Netlify sẽ cấp ngay một đường dẫn `https://....netlify.app` (có thể đổi tên miền con miễn phí trong *Site configuration → Change site name*, ví dụ: `https://xuantu-honglan.netlify.app`).
   *(Ngoài ra có thể đưa lên **GitHub Pages** hoặc **Vercel** hoàn toàn miễn phí).*

---

## 3. Tạo link mời ghi tên riêng từng khách
Mở địa chỉ `/tao-link.html` (ví dụ `http://localhost:8080/tao-link.html` hoặc `https://xuantu-honglan.netlify.app/tao-link.html`):
1. Nhập danh sách khách mời (mỗi dòng 1 khách, có thể dán trực tiếp cột tên từ Excel).
2. Bấm **`Copy Lời mời + Link`** để gửi qua Zalo/Messenger, hoặc **`Tải file Excel (.CSV)`** để lưu toàn bộ danh sách link.

---

## 4. Nhận thông tin Xác nhận tham dự (RSVP) & Lời chúc qua Google Sheets
1. Tạo 1 bảng tính mới tại https://sheets.new → chọn **Tiện ích mở rộng (Extensions) → Apps Script**.
2. Dán toàn bộ nội dung file `google-sheets-script.gs` vào, bấm **Triển khai (Deploy) → Ứng dụng web (Web app)**, chọn quyền truy cập **Bất kỳ ai (Anyone)**.
3. Copy URL Web App nhận được và dán vào dòng `sheetEndpoint: "..."` ở cuối file `js/config.js`.
4. Nếu có thêm ảnh mã QR ngân hàng, chép ảnh vào `images/` và điền đường dẫn vào trường `qr` trong `gifts` của `js/config.js` (nhớ tăng số `version` lên 1 đơn vị để khách luôn tải bản mới nhất).
