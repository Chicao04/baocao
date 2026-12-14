/* =====================================================================
   FILE VĂN MẪU  -  chỉ cần sửa file này.
   Gồm 3 phần:  A. Cài đặt chung   B. Danh sách văn mẫu   C. (code, không cần sửa)

   CÁCH VIẾT VĂN MẪU
   - Viết nội dung giữa hai dấu ` ` (backtick). Xuống dòng thoải mái.
   - ĐỪNG viết dấu ` hoặc ${ bên trong nội dung văn mẫu.
   - Chỗ điền số liệu:
        {{1}} {{2}} {{3}} ...  = dòng số liệu thứ 1, 2, 3... bạn gõ sau key
        {{value}}              = cả khối số liệu (mọi dòng bạn gõ sau key)
        {{ngay}}               = ngày hôm nay, tự điền (dd/mm/yyyy)
        {{ngay - 1}}           = ngày hôm qua
     Ví dụ gõ trong tin nhắn:
        1.A 120
        45
        7
     thì {{1}} = 120, {{2}} = 45, {{3}} = 7. Thiếu dòng nào thì hiện "...".

   SAU KHI SỬA FILE NÀY: tăng số VERSION bên dưới (6 -> 7 -> 8 ...).
   LƯU Ý: khi tăng VERSION, các chỉnh sửa văn mẫu làm trực tiếp trên trang
   sẽ bị thay bằng nội dung trong file này. Hãy chép văn mẫu từ trang vào đây trước.
   ===================================================================== */
(function () {
  var configs = [], seen = {};   // (không sửa)

  /* ===================== A. CÀI ĐẶT CHUNG ===================== */
  var VERSION = 7;

  var SO_NHOM = 6;               // các nhóm số: 1, 2, ... 6
  var CHU_CAI = "ABCDEFGHIJ";    // các chữ cái mỗi nhóm: A..J  => 1.A ... 6.J
                                 // key chưa viết văn mẫu sẽ ra dạng "Mục 1.B:" + số liệu

  var OPTIONS = {
    caseSensitive: false,        // true = phân biệt hoa/thường của key
    collapseBlankLines: false    // true = gộp các dòng trống trong số liệu
  };

  /* ===================== B. DANH SÁCH VĂN MẪU =====================

     Có 2 cách viết, dùng cách nào cũng được:

       ten("3.A", "Bộ đồ chơi");        // cách NHANH: chỉ cần tên mục
                                        // -> "Bộ đồ chơi:" rồi số liệu

       mau("1.A", `                     // cách ĐẦY ĐỦ: tự viết cả văn mẫu
       Dòng 1 ... {{1}}
       Dòng 2 ... {{2}}
       `);
  */

  // ---------- NHÓM 1 ----------
  // >>> VĂN MẪU MẶC ĐỊNH 1.A: SỬA NỘI DUNG Ở NGAY DƯỚI ĐÂY <<<
  //   - Phần chữ cố định bạn sửa thoải mái giữa hai dấu ` `.
  //   - {{1}} = số liệu DÒNG 1 bạn gõ sau key   (tài khoản định danh cá nhân)
  //   - {{2}} = số liệu DÒNG 2 bạn gõ sau key   (tài khoản định danh tổ chức)
  //   - {{ngay}} = ngày hôm nay, tự điền. Muốn cố định ngày thì xóa {{ngay}} và gõ thẳng, ví dụ 05/12/2026
  //   Cách gõ trong tin nhắn:   1.A 1200
  //                             350
  //   (xuống dòng giữa hai số liệu; không cần ghi chữ "cá nhân", "tổ chức")
  mau("1.A", `
Báo cáo số liệu Định danh điện tử đã đồng bộ thành công lên C12 ({{ngay}})
- Đồng bộ tài khoản định danh cá nhân: {{1}}
- Đồng bộ tài khoản định danh tổ chức: {{2}}
`);

mau("1.B", `
THỐNG KÊ SỐ LƯỢNG BẢN GHI XÁC NHẬN TÍCH HỢP SỔ SỨC KHOẺ ĐIỆN TỬ ĐÃ NHẬN TỪ GTEL:
Tổng số bản ghi: {{1}}

Số lượng bản ghi nhận được trong ngày gần nhất:
Ngày {{ngay - 1}}: {{2}}
Ngày {{ngay}}: {{3}}
Trạng thái:
Chờ xác nhận: {{4}}
Đồng ý tích hợp, có nhu cầu khám: {{5}}
Đồng ý tích hợp, không nhu cầu khám: {{6}}
Không tích hợp, có nhu cầu khám: {{7}}
Không tích hợp, không có nhu cầu khám: {{8}}
`);

mau("1.C", `
Thống kê số liệu điều tra dân số 2 Phường, xã:
- Xã Khánh Hội: {{1}}
- Phường Đại Mỗ: {{2}}
`);


mau("1.D", `
Đồng bộ C12 (ngày {{ngay}}):
- Chờ xử lý : {{1}}
- Thành công: {{2}}
- Lỗi xử lý: {{3}}
- Lỗi validate: {{4}}
`);



mau("1.E", `
Thưký: Số liệu đồng bộ V03:
{{ngay - 1}} A08           {{1}}
{{ngay - 1}} C08           {{2}}
{{ngay}}: A08           {{3}}
{{ngay}}: C08           {{4}}
`);


mau("1.F", `
đồng bộ V03:
{{1}}/{{2}} (tổng số bóc tách được/tổng số nhận về)
`);


  // ---------- NHÓM 2 ----------
  // mau("2.A", `
  // Nội dung 2.A: {{1}}
  // `);
  // mau("2.B", `
  // Nội dung 2.B: {{1}}
  // `);
  // mau("2.C", `
  // Nội dung 2.C: {{1}}
  // `);

  // ---------- NHÓM 3 ----------
  // ten("3.A", "Bộ đồ chơi");
  // ten("3.B", "Bộ múa");
  // ten("3.C", "Bộ thương");

  // ---------- NHÓM 4 ----------
//   mau("4.A", `
// Đồng bộ A11 (ngày {{ngay}}):
// {{value}}
// `);

  // ---------- NHÓM 5, 6 ----------
  // mau("5.A", `
  // Nội dung 5.A: {{1}}
  // `);
  // mau("6.A", `
  // Nội dung 6.A: {{1}}
  // `);

  /* ===================== C. CODE TỰ SINH (không cần sửa) ===================== */
  function add(key, template, auto) {
    var k = key.toLowerCase();
    if (seen[k]) return;
    seen[k] = true;
    configs.push({ key: key, template: template, auto: !!auto });
  }
  function mau(key, text) {                       // bỏ dòng trống đầu/cuối cho gọn
    add(key, String(text).replace(/^\n/, "").replace(/\s+$/, ""), false);
  }
  function ten(key, name) { add(key, name + ":\n{{value}}", false); }

  // Tự tạo các key còn lại trong lưới (1.A ... SO_NHOM.CHU_CAI)
  for (var g = 1; g <= SO_NHOM; g++) {
    for (var i = 0; i < CHU_CAI.length; i++) {
      var k = g + "." + CHU_CAI.charAt(i);
      add(k, "Mục " + k + ":\n{{value}}", true);
    }
  }

  window.TEMPLATES = { version: VERSION, options: OPTIONS, configs: configs };
})();
