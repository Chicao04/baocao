# Ghép văn mẫu theo key

Dán tin nhắn có các key như `3.A`, `4.A`. Trang tự tách số liệu sau mỗi key và điền vào văn mẫu tương ứng, có nút Copy từng đoạn hoặc tất cả.

- Chạy hoàn toàn trên trình duyệt, không gửi dữ liệu đi đâu.
- Cài được như app trên điện thoại (PWA), dùng được khi offline.

## Thêm / sửa văn mẫu
Mở `templates.js`, sửa danh sách `configs`, rồi **tăng số `version`**. Có hướng dẫn chi tiết ở đầu file.

## Đưa lên GitHub Pages
1. Tạo repo Public, tải **toàn bộ** file lên thư mục gốc.
2. Settings → Pages → Deploy from a branch → `main` / `(root)` → Save.
3. Mở `https://TÊN-GITHUB.github.io/TÊN-REPO/`.

Sau khi sửa code, đổi số phiên bản `CACHE` trong `service-worker.js` (v5 → v6 ...).
