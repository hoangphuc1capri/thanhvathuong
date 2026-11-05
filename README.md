# 💌 Dự Án Thiệp Cưới Điện Tử & Quản Lý Khách Mời
### Võ Văn Thanh & Phùng Thị Hoài Thương 💖

Trang web thiệp cưới phong cách **Vintage Indochine / Cổ Điển Việt Nam**, chia làm 2 bên Nhà Trai & Nhà Gái, tối ưu hiển thị trên điện thoại di động và máy tính, kèm hệ thống quản trị khách mời tiện lợi.

---

## 🌟 Tính Năng Nổi Bật

### 1. 💌 Trang Thiệp Mời Cá Nhân Hóa Từng Khách (`?to=slug&side=...`)
- **Hiệu ứng Mở Phong Bì Hoàng Gia (Wax Seal Envelope):** Khách mở link sẽ thấy phong bì sang trọng khắc tên dâu rể và tên riêng của khách mời. Chạm vào con dấu sáp "Song Hỷ 囍" sẽ tung pháo hoa cánh hoa hồng và tự động phát nhạc cưới lãng mạn.
- **Phân tách 2 bên Nhà Trai & Nhà Gái rõ ràng:**
  - 👰 **Tiệc Nhà Gái (12/12):** Lời mời từ gia đình Bác Phi - Bác Phượng, tổ chức lúc 11h30 Thứ Bảy tại **165 Đà Giang, xã Tà Hine, tỉnh Lâm Đồng**.
  - 🤵 **Tiệc Nhà Trai (13/12):** Lời mời từ gia đình Bác Tâm - Bác Vân, tổ chức lúc 11h30 Chủ Nhật tại **Nhà Hàng Hoa Viên Ngọc Bích, Thôn Lâm Phú, Xã Lâm Sơn, Khánh Hòa**.
  - Có nút chuyển tab mượt mà cho khách muốn xem thông tin cả 2 bên.
- **Bản đồ & Chỉ đường 1-Click:** Tích hợp nút mở Google Maps dẫn đường tận nơi.
- **Lưu vào Lịch Điện Thoại:** Nút "Thêm vào lịch" (Google Calendar / Apple Calendar).
- **Thông tin giao thông & đỗ xe:** Hướng dẫn chi tiết bãi đỗ xe ô tô, xe máy rộng rãi, có người hướng dẫn đón tiếp.
- **Hotline hỗ trợ:** Nút bấm gọi điện thoại trực tiếp cho người liên hệ:
  - Phía Nhà Gái: Em Tuấn (0971283858)
  - Phía Nhà Trai: Chị Trâm (0961561928)
- **Dress Code Thanh Lịch:** Tone Pastel / Formal (Pink, Beige, White, Blue) cùng thông điệp *"Khách mời đẹp là được ✨"*.
- **Album Ảnh Cưới Tương Tác:** Trưng bày 15 bức ảnh chất lượng cao đã được tối ưu tốc độ tải trang, có Lightbox xem ảnh to và vuốt chuyển ảnh mượt mà.
- **Hộp Mừng Cưới (VietQR):** Tự động sinh mã QR ngân hàng chuẩn Napas cho Chú Rể (MB Bank) và Cô Dâu (Vietcombank) kèm nút sao chép số tài khoản 1-click.
- **Sổ Lưu Bút:** Khách mời gửi lời chúc phúc và thả tim tương tác sinh động.
- **Nhạc Cưới Nền:** Tự động phát với nút bật/tắt đĩa nhạc xoay tinh tế ở góc màn hình.

---

### 2. 👑 Trang Quản Lý Khách Mời (Admin Dashboard - `?admin=true`)
- **Thống Kê Nhanh:** Tổng số khách, số khách Nhà Gái, số khách Nhà Trai, số khách Cả Hai.
- **Thêm / Sửa / Xóa Khách Mời:** Nhập tên, danh xưng (*Kính mời, Thân mời...*), phân nhóm (*Họ hàng, Bạn bè, Đồng nghiệp...*), số điện thoại, ghi chú.
- **1-Click Copy Mẫu Tin Nhắn Zalo/Messenger:** Tự động soạn sẵn đoạn văn mời cưới trang trọng kèm link riêng đúng tên khách, bấm 1 nút là dán ngay vào Zalo/Messenger gửi khách!
- **Tạo & Tải Ảnh Mã QR Thiệp:** Tạo mã QR riêng cho từng khách, có thể tải về dưới dạng ảnh PNG để in vào thiệp giấy hoặc gửi kèm ảnh.
- **Xuất File Excel/CSV:** Xuất toàn bộ danh sách khách mời ra file CSV để lưu trữ hoặc in ấn bàn tiệc.
- **Lưu trữ tự động:** Toàn bộ dữ liệu được lưu an toàn trong trình duyệt (localStorage), không lo bị mất dữ liệu.

---

## 🚀 Hướng Dẫn Sử Dụng & Chạy Thử

### Xem trên trình duyệt
- **Trang chủ thiệp mời:** `http://localhost:3000/`
- **Thiệp mời mẫu Nhà Gái (Bác Ba):** `http://localhost:3000/?to=gia-dinh-bac-ba&side=bride`
- **Thiệp mời mẫu Nhà Trai (Anh Quốc Bảo):** `http://localhost:3000/?to=anh-quoc-bao&side=groom`
- **Trang Quản Trị Khách Mời:** `http://localhost:3000/?admin=true` (hoặc bấm nút "Quản Lý Thiệp" trên thanh menu)

### Khởi động lại Server (khi cần)
```bash
npm run dev
```

### Đóng gói Production
```bash
npm run build
```
Thư mục `dist/` có thể deploy trực tiếp lên Vercel, Netlify, Cloudflare Pages hoặc GitHub Pages hoàn toàn miễn phí.

