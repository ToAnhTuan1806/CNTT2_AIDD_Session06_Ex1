# Quy ước dự án Đặt phòng họp

Tham chiếu bố cục hai màn mới tại `docs/design/rooms.png` và `docs/design/my-bookings.png` (chỉ tham khảo bố cục/kiểu dáng, không chép dữ liệu giả).

## Các quyết định bắt buộc (kiểm được trên web)

1. **Màu chủ đạo `#b3121b`:** Tên ứng dụng trên header, mục điều hướng đang chọn (chữ `#b3121b` kèm gạch chân `#b3121b`), nút chính ("Đặt phòng", "Đặt phòng này" nền `#b3121b` chữ trắng) và nút "Hủy lịch" (viền `#b3121b`, chữ `#b3121b`, nền trắng) dùng đúng màu `#b3121b`.
2. **Thanh điều hướng 3 màn:** Header hiển thị "Đặt phòng họp" và 3 mục: `Đặt phòng`, `Phòng họp`, `Lịch của tôi`. Màn `Đặt phòng` sẵn có phải tiếp tục hoạt động bình thường.
3. **Danh sách dùng thẻ (card), cấm dùng bảng (`<table>`):** Toàn bộ danh sách trên màn `Phòng họp` và `Lịch của tôi` trình bày bằng lưới thẻ bo góc có viền, không dùng phần tử `<table>` để xem tốt trên màn hình nhỏ.
4. **Định dạng ngày `DD/MM/YYYY` khi hiển thị, giữ `YYYY-MM-DD` trong dữ liệu:** Mọi ngày hiển thị cho người dùng (như `14/12/2026`) đều dùng `DD/MM/YYYY`; API và SQLite vẫn lưu/trao đổi định dạng `YYYY-MM-DD`. Không để lộ chuỗi `MM/DD/YYYY` mặc định của `<input type="date">` cạnh nhãn ngày trên bộ lọc màn `Phòng họp`.
5. **Màn `Phòng họp` theo ngày và nút đặt nhanh:** Có bộ chọn ngày; mỗi thẻ phòng hiển thị tên phòng, `Sức chứa: <n> người`, các khung giờ đã đặt trong ngày đó (`HH:MM–HH:MM đã đặt`, không tính lịch đã hủy) hoặc `Còn trống cả ngày`, và nút `Đặt phòng này` để chuyển sang màn `Đặt phòng` với phòng và ngày đã điền sẵn.
6. **Không quản lý phòng họp:** App chỉ đọc danh sách phòng có sẵn; không có nút hay form thêm, sửa, xóa phòng họp.
7. **Một người dùng thử `Nam`, chưa làm đăng nhập:** Không có màn hình hay nút đăng nhập/đăng xuất. Màn `Lịch của tôi` chỉ hiển thị các lịch có `owner = 'Nam'`, mỗi thẻ gồm tiêu đề, tên phòng, `DD/MM/YYYY · HH:MM–HH:MM` và nhãn trạng thái (`Đã đặt` hoặc `Đã hủy`).
8. **Hủy lịch chỉ đổi trạng thái sang `Đã hủy`, không xóa bản ghi:** Hủy lịch phải cập nhật trạng thái trong SQLite (không `DELETE`). Sau khi hủy và tải lại trang, thẻ lịch vẫn còn trên `Lịch của tôi` với nhãn `Đã hủy` và không còn nút `Hủy lịch`; khung giờ đó được giải phóng (có thể đặt lại và không còn hiện là đã đặt ở màn `Phòng họp`).
9. **Xác nhận trước khi hủy:** Bấm `Hủy lịch` phải hiện hộp thoại xác nhận bằng tiếng Việt trước khi hủy; nếu chọn không hủy thì lịch giữ nguyên trạng thái `Đã đặt`.
10. **Toàn bộ giao diện và thông báo dùng tiếng Việt:** Mọi nhãn, nút, trạng thái, hộp thoại xác nhận và thông báo lỗi/thành công đều viết bằng tiếng Việt.
11. **Không chép dữ liệu giả từ mockup:** Chỉ dùng dữ liệu thật từ SQLite (`server/db.js`), không hardcode hay chèn thêm dữ liệu giả trong ảnh thiết kế (như lịch "Ôn tập sprint").
