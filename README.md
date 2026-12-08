# Ghép văn mẫu theo key

Dán tin nhắn có các key như `1.A`, `2.B`. Trang tự tách số liệu sau mỗi key và điền vào văn mẫu có sẵn, có nút Copy từng đoạn hoặc tất cả.

- Chạy hoàn toàn trên trình duyệt, không cần server, không gửi dữ liệu đi đâu.
- Cài được như app trên điện thoại (PWA), dùng được khi offline.

## Đưa lên GitHub Pages
1. Tạo repo Public, tải toàn bộ file trong thư mục này lên thư mục gốc.
2. Settings → Pages → Deploy from a branch → `main` / `(root)` → Save.
3. Mở `https://TÊN-GITHUB.github.io/TÊN-REPO/`.

## Sửa văn mẫu mặc định
Mở `index.html`, tìm `var DEFAULTS` và sửa `key` / `template`.

## Cập nhật bản mới trên điện thoại
Sau khi sửa code, đổi số phiên bản `CACHE` trong `service-worker.js` (v1 → v2 ...).
