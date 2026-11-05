# 💌 Dự Án Thiệp Cưới Điện Tử & Quản Lý Khách Mời
### Võ Văn Thanh & Phùng Thị Hoài Thương 💖

Trang web thiệp cưới phong cách **Vintage Indochine / Cổ Điển Việt Nam**, chia làm 2 dạng thiệp độc lập riêng biệt cho **Nhà Trai** và **Nhà Gái**, tối ưu hiển thị mượt mà trên điện thoại di động và máy tính, kèm hệ thống quản trị khách mời bảo mật.

---

## 🌟 Cấu Trúc 2 Dạng Thiệp Tách Biệt

Trang thiệp mời được tách riêng hoàn toàn, không gộp chung và không có nút chuyển đổi giữa hai bên:

### 1. 👰 Dạng Thiệp Nhà Gái (Lễ Vu Quy - Lâm Đồng)
* **Đường dẫn xem:** `/nha-gai` (hoặc `?side=bride` hoặc link riêng của khách Nhà Gái).
* **Đại diện:** Thân phụ **Phùng Văn Phi** & Thân mẫu **Vũ Thị Phượng**.
* **Thời gian:** 11h30 - Thứ Bảy, Ngày 12/12/2026.
* **Địa điểm:** Tư gia Nhà Gái - 165 Đà Giang, xã Tà Hine, tỉnh Lâm Đồng.
* **Người liên hệ:** Tuấn (em trai cô dâu) - `0971283858` (có nút gọi ngay).
* **Bản đồ Google Maps & Thêm vào lịch:** Dẫn đường đến tư gia tại Tà Hine.
* **Đếm ngược:** Đếm ngược đến ngày 12/12/2026.

### 2. 🤵 Dạng Thiệp Nhà Trai (Lễ Thành Hôn - Khánh Hòa)
* **Đường dẫn xem:** `/nha-trai` (hoặc `?side=groom` hoặc link riêng của khách Nhà Trai).
* **Đại diện:** Thân phụ **Võ Minh Tâm** & Thân mẫu **Lữ Thị Vân**.
* **Thời gian:** 11h30 - Chủ Nhật, Ngày 13/12/2026.
* **Địa điểm:** Nhà Hàng Tiệc Cưới Hoa Viên Ngọc Bích - Thôn Lâm Phú, Xã Lâm Sơn, Tỉnh Khánh Hòa.
* **Người liên hệ:** Chị Trâm - `0961561928` (có nút gọi ngay).
* **Bản đồ Google Maps & Thêm vào lịch:** Dẫn đường đến sảnh tiệc Hoa Viên Ngọc Bích.
* **Đếm ngược:** Đếm ngược đến ngày 13/12/2026.

---

## 👑 Trang Quản Trị Khách Mời Bảo Mật (`/admin`)

* **Đường dẫn:** `http://localhost:3000/admin` (hoặc `#/admin`).
* **Mật khẩu bảo mật cố định:** `thanhvathuong123`
* Khách mời thông thường sẽ **hoàn toàn không thấy nút dẫn vào trang quản trị** trên thanh header hay footer.
* **Tính năng:**
  * Thêm, sửa, xóa khách mời; phân nhóm; ghi chú.
  * Tự động sinh link thiệp riêng cho Nhà Gái hoặc Nhà Trai.
  * Tự tạo mã QR riêng cho từng khách có thể tải về file ảnh PNG.
  * Nút **"Copy Tin Nhắn Zalo"** 1-click để gửi thiệp riêng qua Zalo/Messenger.
  * Xuất toàn bộ danh sách khách ra file Excel/CSV.

---

## 🚀 Hướng Dẫn Truy Cập Nhanh

* **Thiệp Nhà Gái (Lâm Đồng):** `http://localhost:3000/nha-gai`
* **Thiệp Nhà Trai (Khánh Hòa):** `http://localhost:3000/nha-trai`
* **Thiệp riêng mẫu Bác Ba (Nhà Gái):** `http://localhost:3000/nha-gai?to=gia-dinh-bac-ba`
* **Thiệp riêng mẫu Bạn Quốc Bảo (Nhà Trai):** `http://localhost:3000/nha-trai?to=anh-quoc-bao`
* **Trang Quản Trị (Mật khẩu: `thanhvathuong123`):** `http://localhost:3000/admin`
