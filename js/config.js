/* =========================================================
   CẤU HÌNH THIỆP CƯỚI — chỉ cần sửa file này
   ========================================================= */
window.WEDDING = {
  // Tăng số này mỗi khi thay ảnh/nhạc để khách luôn thấy bản mới nhất
  version: "27",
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
  heroImageMobile: "images/gallery-90.jpg",
  quote: "Tình yêu không phải là nhìn nhau, mà là cùng nhau nhìn về một hướng.",

  // Thông tin tiệc cưới (dùng chung 1 ảnh gallery-7.jpg cho cả 2 thiệp mời tiệc cưới)
  receptionsPhoto: "images/gallery-7.jpg",
  receptions: [
    {
      id: "bride-party",
      kicker: "BRIDE'S RECEPTION · NHÀ GÁI",
      title: "Tiệc Cưới Nhà Gái",
      eventName: "Tiệc Cưới Nhà Gái",
      date: "09 . 01 . 2027",
      weekday: "Thứ Bảy",
      welcome: "10:30",
      start: "11:00",
      venue: "Tư Gia Nhà Gái",
      address: "Thôn Hạnh Trí 2, xã Ninh Sơn, tỉnh Khánh Hòa",
      map: "https://maps.app.goo.gl/T9aV3uxP1PTMBECQ6",
    },
    {
      id: "groom-party",
      kicker: "GROOM'S RECEPTION · NHÀ TRAI",
      title: "Tiệc Cưới Nhà Trai",
      eventName: "Tiệc Cưới Nhà Trai",
      date: "17 . 01 . 2027",
      weekday: "Chủ Nhật",
      welcome: "11:00",
      start: "12:00",
      venue: "Nhà hàng Diamond Place — Sảnh\u00A0Diamond\u00A01",
      address: "15A Hồ Văn Huê, P. Đức Nhuận, TP. Hồ Chí Minh",
      map: "https://maps.google.com/?q=" + encodeURIComponent("Diamond Place 15A Hồ Văn Huê, Phú Nhuận, Hồ Chí Minh"),
    },
  ],

  // Lịch trình hôn lễ (dùng chung 1 ảnh khoe nhẫn cho cả Lễ Vu Quy & Lễ Thành Hôn)
  eventsPhoto: "images/gallery-15.jpg",
  events: [
    {
      id: "vu-quy",
      title: "Lễ Vu Quy",
      datetime: "2027-01-09T10:00:00+07:00",
      timeLabel: "10:00 Thứ Bảy, ngày 09/01/2027",
      venue: "Tư Gia Nhà Gái",
      address: "Thôn Hạnh Trí 2, xã Ninh Sơn, tỉnh Khánh Hòa",
      map: "https://maps.app.goo.gl/T9aV3uxP1PTMBECQ6",
    },
    {
      id: "thanh-hon",
      title: "Lễ Thành Hôn",
      datetime: "2027-01-17T08:00:00+07:00",
      timeLabel: "08:00 Chủ Nhật, ngày 17/01/2027",
      venue: "Tư Gia Nhà Trai",
      address: "59/19 Đường 9, P. Thủ Đức, TP. Hồ Chí Minh",
      map: "https://maps.google.com/?q=" + encodeURIComponent("59/19 Đường 9, Thủ Đức, Hồ Chí Minh"),
    },
  ],

  // Khoảnh khắc của chúng mình (13 ảnh xáo trộn xen kẽ cổ điển, không gian xanh, dưới nắng chân cầu, studio — KHÔNG trùng ảnh các mục trên)
  gallery: [
    { src: "images/gallery-6.jpg", span: "w12", mspan: "m2", aspect: "land", matted: true },
    { src: "images/gallery-10.jpg", span: "w4", mspan: "m1", aspect: "port" },
    { src: "images/gallery-22.jpg", span: "w4", mspan: "m1", aspect: "port", stagger: true },
    { src: "images/gallery-35.jpg", span: "w4", mspan: "m2", aspect: "port" },
    { src: "images/gallery-4.jpg", span: "w4", mspan: "m1", aspect: "port" },
    { src: "images/gallery-11.jpg", span: "w4", mspan: "m1", aspect: "port", stagger: true },
    { src: "images/gallery-91.jpg", span: "w4", mspan: "m2", aspect: "port" },
    { src: "images/gallery-14.jpg", span: "w4", mspan: "m1", aspect: "port" },
    { src: "images/gallery-5.jpg", span: "w4", mspan: "m1", aspect: "port", stagger: true },
    { src: "images/gallery-9.jpg", span: "w4", mspan: "m2", aspect: "port" },
    { src: "images/gallery-23.jpg", span: "w4", mspan: "m1", aspect: "port" },
    { src: "images/gallery-13.jpg", span: "w4", mspan: "m1", aspect: "port", stagger: true },
    { src: "images/gallery-1.jpg", span: "w4", mspan: "m2", aspect: "port" },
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
  music: "music/Westlife-Beautiful-in-white-_Lyrics_.mp3",

  // (Tuỳ chọn) URL Google Apps Script để lưu RSVP & lời chúc vào Google Sheets.
  // Để trống => lưu tạm trên trình duyệt (localStorage).
  sheetEndpoint: "https://script.google.com/macros/s/AKfycbwwT1LMeM8xUPgZZx2EKSEh7_3XkFoVZpUoI1GwUr72qJiNxzOhIJ7qomiYXlXtMUD6DA/exec",
};
