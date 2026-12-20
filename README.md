# Chân Dung Cổ Tự — V58 FINAL

Website độc lập: https://ducphuoc618.github.io/chan-dung-co-tu/
Ứng dụng luận giải: https://ducphuoc618.github.io/tho-kim-duong/

## Bản Final
- Giữ thiết kế ba dải giấy dó / nâu espresso của bộ giao diện được Phước cung cấp: sách mở + vòng địa chi, ba thẻ chuyên mục và dải chân dung ngang.
- Bốn ảnh bìa/trang chuyên mục được lấy từ ảnh nhúng trong ZIP tham khảo và lưu thành tệp riêng. 25 ảnh chân dung gốc được giữ nguyên, không nhân đôi dữ liệu Base64 trong HTML.
- Trang chủ hỗ trợ kéo ngang, nút mũi tên, tự chạy tùy chọn, lọc Nam/Nữ và Tử Vi/Bát Tự; xem toàn bộ bằng trang bo-25-chan-dung.html.
- 25 ảnh nam đã có; 25 ảnh nữ ở trạng thái chờ. Thêm ảnh theo [hướng dẫn](portraits/female/README.md).
- Chỉ thư viện chân dung tại repo này. Các nút lập lá số, tình duyên, Kinh Dịch, xin xăm và chính sách điều hướng tới repo chính; không sao chép lõi dữ liệu luận giải.
- Trang chan-dung.html bảo toàn chức năng hồ sơ 14 chính tinh + Vô Chính Diệu từ bản trước, vẫn dùng CDN Tailwind/Lucide khi truy cập.

## Triển khai
1. Giải nén ZIP; tải toàn bộ các tệp và thư mục, gồm .nojekyll, assets/ và portraits/, vào gốc nhánh main của repo **chan-dung-co-tu**.
2. Bật GitHub Pages từ main/(root) và kiểm tra trang chủ, tab Nữ, các hồ sơ và liên kết về app chính.
3. Chỉ sau khi thư viện hoạt động mới cập nhật gói V58 Final dành cho repo **tho-kim-duong**.
