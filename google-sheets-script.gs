/**
 * GOOGLE APPS SCRIPT — LƯU XÁC NHẬN THAM DỰ (RSVP) & SỔ LƯU BÚT VÀO GOOGLE SHEETS
 *
 * HƯỚNG DẪN CÀI ĐẶT (2 PHÚT):
 * 1. Tạo một file Google Sheets mới tại https://sheets.new
 * 2. Vào menu: Tiện ích mở rộng (Extensions) -> Apps Script
 * 3. Xoá mã mặc định, dán toàn bộ nội dung file này vào rồi bấm Lưu (Ctrl+S).
 * 4. Bấm "Triển khai" (Deploy) -> "Tùy chọn triển khai mới" (New deployment):
 *    - Chọn loại: "Ứng dụng web" (Web app)
 *    - Thực thi dưới dạng (Execute as): "Tôi" (Me)
 *    - Ai có quyền truy cập (Who has access): "Bất kỳ ai" (Anyone)
 * 5. Bấm Triển khai -> Copy đường dẫn URL Web App (kết thúc bằng /exec)
 * 6. Dán URL đó vào trường `sheetEndpoint` trong file `js/config.js`.
 */

function getOrCreateSheet_(ss, name, headers) {
  var sh = ss.getSheetByName(name);
  if (!sh) {
    sh = ss.insertSheet(name);
    sh.appendRow(headers);
    sh.getRange(1, 1, 1, headers.length).setFontWeight("bold");
    sh.setFrozenRows(1);
  }
  return sh;
}

function doPost(e) {
  try {
    var data = JSON.parse(e.postData.contents || "{}");
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var timestamp = data.time || new Date().toISOString();

    if (data.type === "rsvp") {
      var rsvpSheet = getOrCreateSheet_(ss, "RSVP", [
        "Thời gian gửi",
        "Họ và tên",
        "Số điện thoại",
        "Tham dự",
        "Sự kiện",
        "Khách của",
        "Số người",
        "Lời nhắn"
      ]);
      rsvpSheet.appendRow([
        timestamp,
        data.name || "",
        data.phone || "",
        data.attend === "no" ? "Không tham dự" : "Sẽ tham dự",
        data.event || "",
        data.side === "bride" ? "Nhà Gái" : "Nhà Trai",
        data.guests || "1",
        data.note || ""
      ]);
    } else if (data.type === "wish") {
      var wishSheet = getOrCreateSheet_(ss, "LoiChuc", [
        "Thời gian gửi",
        "Họ và tên",
        "Mối quan hệ",
        "Lời chúc"
      ]);
      wishSheet.appendRow([
        timestamp,
        data.name || "",
        data.relation || "",
        data.message || ""
      ]);
    }

    return ContentService
      .createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, error: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet(e) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sh = ss.getSheetByName("LoiChuc");
  var wishes = [];
  if (sh && sh.getLastRow() > 1) {
    var values = sh.getRange(2, 1, sh.getLastRow() - 1, 4).getValues();
    for (var i = values.length - 1; i >= 0 && wishes.length < 100; i--) {
      if (values[i][1] && values[i][3]) {
        wishes.push({
          time: values[i][0],
          name: values[i][1],
          relation: values[i][2],
          message: values[i][3]
        });
      }
    }
  }
  return ContentService
    .createTextOutput(JSON.stringify(wishes))
    .setMimeType(ContentService.MimeType.JSON);
}
