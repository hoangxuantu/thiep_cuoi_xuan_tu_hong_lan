/* =========================================================
   CẤU HÌNH THIỆP CƯỚI — chỉ cần sửa file này
   ========================================================= */
window.WEDDING = {
  // Tăng số này mỗi khi thay ảnh/nhạc để khách luôn thấy bản mới nhất
  version: "24",
  coupleBanner: "images/gallery-6.jpg",
  groom: {
    name: "Xuân Tú",
    fullName: "Hoàng Xuân Tú",
    role: "Chú rể",
    photo: "images/groom.jpg",
    portrait: "images/groom.jpg",
    father: "Hoàng Bá Thiệu",
    mother: "Đặng Thị Xuân Thanh",
    address: "59/19 Đường 9, P. Thủ Đức, TP. Hồ Chí Minh",
  },
  bride: {
    name: "Hồng Lan",
    fullName: "Trần Thị Hồng Lan",
    role: "Cô dâu",
    photo: "images/bride.jpg",
    portrait: "images/bride.jpg",
    father: "Trần Tưởng (Cố phụ)",
    mother: "Dương Thị Cầu",
    address: "Thôn Hạnh Trí 2, xã Ninh Sơn, tỉnh Khánh Hòa",
  },

  // Ngày giờ chính (dùng cho đếm ngược & lưu lịch) — định dạng ISO
  weddingDate: "2027-01-17T11:00:00+07:00",
  lunarDate: "Tức ngày 10 tháng Chạp năm Bính Ngọ",
  heroImage: "images/hero.jpg",
  heroImageMobile: "images/gallery-2.jpg",
  quote: "Tình yêu không phải là nhìn nhau, mà là cùng nhau nhìn về một hướng.",

  // Thông tin tiệc cưới (2 thiệp mời dự tiệc: Nhà gái & Nhà trai)
  receptions: [
    {
      id: "bride-party",
      index: "01",
      kicker: "BRIDE'S RECEPTION · NHÀ GÁI",
      title: "Tiệc Cưới Nhà Gái",
      eventName: "Tiệc Cưới Nhà Gái",
      photo: "images/bride.jpg",
      photoPos: "pos-bride",
      date: "09 . 01 . 2027",
      weekday: "Thứ Bảy",
      welcome: "10:30",
      start: "11:00",
      venue: "Tư Gia Nhà Gái",
      address: "Thôn Hạnh Trí 2, xã Ninh Sơn, tỉnh Khánh Hòa",
      map: "https://maps.google.com/?q=" + encodeURIComponent("Hạnh Trí 2, Ninh Sơn, Ninh Thuận"),
    },
    {
      id: "groom-party",
      index: "02",
      kicker: "GROOM'S RECEPTION · NHÀ TRAI",
      title: "Tiệc Cưới Nhà Trai",
      eventName: "Tiệc Cưới Nhà Trai",
      photo: "images/groom.jpg",
      photoPos: "pos-groom",
      date: "17 . 01 . 2027",
      weekday: "Chủ Nhật",
      welcome: "11:00",
      start: "12:00",
      venue: "Nhà hàng Diamond Place — Sảnh\u00A0Diamond\u00A01",
      address: "15A Hồ Văn Huê, P. Đức Nhuận, TP. Hồ Chí Minh",
      map: "https://maps.google.com/?q=" + encodeURIComponent("Diamond Place 15A Hồ Văn Huê, Phú Nhuận, Hồ Chí Minh"),
    },
  ],

  // Lịch trình tổ chức tiệc (Lễ Vu Quy & Lễ Thành Hôn)
  events: [
    {
      id: "vu-quy",
      index: "01",
      title: "Lễ Vu Quy",
      side: "Tư Gia Nhà Gái",
      photo: "images/gallery-5.jpg",
      datetime: "2027-01-09T08:30:00+07:00",
      timeLabel: "08:30 Thứ Bảy, ngày 09/01/2027",
      venue: "Tư Gia Nhà Gái",
      address: "Thôn Hạnh Trí 2, xã Ninh Sơn, tỉnh Khánh Hòa",
      map: "https://maps.google.com/?q=" + encodeURIComponent("Hạnh Trí 2, Ninh Sơn, Ninh Thuận"),
    },
    {
      id: "thanh-hon",
      index: "02",
      title: "Lễ Thành Hôn",
      side: "Tư Gia Nhà Trai",
      photo: "images/gallery-15.jpg",
      datetime: "2027-01-17T08:00:00+07:00",
      timeLabel: "08:00 Chủ Nhật, ngày 17/01/2027",
      venue: "Tư Gia Nhà Trai",
      address: "59/19 Đường 9, P. Thủ Đức, TP. Hồ Chí Minh",
      map: "https://maps.google.com/?q=" + encodeURIComponent("59/19 Đường 9, Thủ Đức, Hồ Chí Minh"),
    },
  ],

  // Một số hình ảnh cưới của chúng mình (10 ảnh chọn lọc, khớp đúng tỷ lệ gốc, không cắt người/đầu)
  gallery: [
    { src: "images/hero.jpg", span: "w6", mspan: "m2", aspect: "land" },
    { src: "images/gallery-6.jpg", span: "w6", mspan: "m2", aspect: "land" },
    { src: "images/gallery-1.jpg", span: "w4", mspan: "m1", aspect: "port" },
    { src: "images/gallery-2.jpg", span: "w4", mspan: "m1", aspect: "port", stagger: true },
    { src: "images/gallery-5.jpg", span: "w4", mspan: "m2", aspect: "port" },
    { src: "images/gallery-7.jpg", span: "w12", mspan: "m2", aspect: "land", matted: true },
    { src: "images/gallery-4.jpg", span: "w6", mspan: "m1", aspect: "port" },
    { src: "images/gallery-10.jpg", span: "w6", mspan: "m1", aspect: "port", stagger: true },
    { src: "images/gallery-11.jpg", span: "w6", mspan: "m1", aspect: "port" },
    { src: "images/gallery-15.jpg", span: "w6", mspan: "m1", aspect: "port" },
  ],

  // Hộp mừng cưới (chỉ hiển thị QR và tên)
  gifts: [
    { role: "GROOM · NHÀ TRAI", owner: "Hoàng Xuân Tú", qr: "images/qr-groom.jpg", fileName: "QR-Hoang-Xuan-Tu.jpg" },
    { role: "BRIDE · NHÀ GÁI", owner: "Trần Thị Hồng Lan", qr: "images/qr-bride.jpg", fileName: "QR-Tran-Thi-Hong-Lan.jpg" },
  ],

  // Lời chúc gợi ý sẵn (khách chọn nhanh trên form)
  wishSuggestions: [
    "Chúc Xuân Tú & Hồng Lan trăm năm hạnh phúc, trọn vẹn yêu thương!",
    "Chúc mừng hạnh phúc hai bạn! Chúc hai vợ chồng sớm có tin vui nhé!",
    "Happy Wedding! Chúc hai bạn mãi nắm chặt tay nhau đi hết chặng đường dài.",
    "Chúc cô dâu chú rể bách niên giai lão, gia đình nhỏ luôn ngập tràn tiếng cười!",
    "Mừng ngày vui của hai bạn, chúc tình yêu của hai bạn luôn ngọt ngào như hôm nay!",
    "Chúc hai em đồng tâm đồng lòng, xây dựng tổ ấm thật viên mãn và bình an!",
  ],

  // Nhạc nền (.mp3 tương thích 100% Chrome, Safari, Zalo, Facebook & WebView)
  music: "music/beautiful-in-white.mp3",

  // (Tuỳ chọn) URL Google Apps Script để lưu RSVP & lời chúc vào Google Sheets.
  // Để trống => lưu tạm trên trình duyệt (localStorage).
  sheetEndpoint: "https://script.google.com/macros/s/AKfycbwwT1LMeM8xUPgZZx2EKSEh7_3XkFoVZpUoI1GwUr72qJiNxzOhIJ7qomiYXlXtMUD6DA/exec",
};
