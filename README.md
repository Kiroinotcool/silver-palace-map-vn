# Silver Palace — Bản Đồ Tương Tác Silvernia (Tiếng Việt)

> Bản đồ tương tác cộng đồng dành cho người chơi **Silver Palace** (*Cung Điện Bạc*) tại Việt Nam — hỗ trợ song ngữ Việt – Anh, theo dõi tiến độ 12 quận High Peers và 4 khu vực Hệ Thống Cống Ngầm.

## 🌐 Mở Bản Đồ Trực Tuyến

- **GitHub Pages (Link chính thức):** https://kiroinotcool.github.io/silver-palace-map-vn/
- *(Nếu link GitHub Pages chưa mở ngay sau khi tạo repo, hãy vào **Settings → Pages → Source: Deploy from a branch → Branch: `main` `/ (root)` → Save** — web sẽ hoạt động sau ~30 giây.)*

---

## ✨ Tính Năng Nổi Bật

- **Bản đồ 2 tầng (Mặt Đất ↔ Cống Ngầm):**
  - **Mặt Đất (High Peers — 12 Quận):**
    - *Phố Morgue (Morgue Street):* Đầu Cầu (Bridgehead), Ven Sông (Riverside), Khu Felix, Thảo Nguyên Meadow.
    - *Phố Tứ Vương Miện (Four Crowns Street):* Khu Boutique, Khu Canh Gác Sentinel, Vòng Xuyến Trung Tâm (Central Toroid), Khu Tài Chính (Finance Quarter), Đệ Nhất Vương Miện (First Crown), Chi Nhánh UMI.
    - *Đại Lộ Dayfair (Dayfair Way):* Khu Giáo Đường Bắc (North Church Quarter), Khu Giáo Đường Nam (South Church Quarter).
  - **Hệ Thống Cống Ngầm (4 Khu Vực):** Cống Ngầm Đầu Cầu, Cống Ngầm Meadow, Bể Xoáy Trung Tâm, Hầm Cống Giáo Đường Bắc — hỗ trợ nút chuyển tầng nhanh ngay trên điểm **Lối Vào Cống Ngầm**.
- **Bộ lọc 10 danh mục điểm đánh dấu:** Cognito Pin, Địa Danh (S.T.A.T.S., Memoir Bar, Voicepipe Café...), Rương Thường/Tinh Xảo, Rương Cao Cấp/Lễ Hội, Két Sắt Thử Thách (*Challenger's Lockbox*), Câu Đố Mini (*Mini Enigma*), Bưu Kiện Thất Lạc (*Lost Package*), Mỏ Silverium, Lối Vào Cống Ngầm, Vụ Án & Ô Nhiễm.
- **Tìm kiếm tiếng Việt không dấu / có dấu & song ngữ Việt – Anh:** Dễ dàng đối chiếu thuật ngữ gốc trong game.
- **Đánh dấu đã tìm & lưu tự động (`localStorage`):** Kèm thanh tiến độ tổng và tiến độ riêng cho từng quận.
- **Ghim cá nhân & Chia sẻ tọa độ:** Nhấp chuột phải lên bản đồ để tự thêm ghim ghi chú, xuất/nhập file `.json`, hoặc sao chép link chia sẻ tọa độ trực tiếp (`#pin=...`).
- **Tối ưu cho cả PC & Điện thoại:** Hỗ trợ kéo thả, lăn chuột phóng to/thu nhỏ, chụm 2 ngón (pinch-to-zoom) và phím tắt (`Space` căn giữa, `L` đổi tầng, `+`/`-` zoom).

---

## 🛠️ Cấu Trúc Dự Án (Thuần Tĩnh — Zero Build)

| Tập tin | Chức năng |
| --- | --- |
| `index.html` | Giao diện chính của bản đồ tương tác |
| `styles.css` | Hệ thống giao diện Victorian Cartographic Noir & Responsive |
| `data.js` | Dữ liệu 12 quận, 4 khu cống ngầm, 10 danh mục và các điểm đánh dấu song ngữ |
| `app.js` | Engine kéo/zoom bản đồ, bộ lọc, tìm kiếm tiếng Việt, ghim cá nhân và lưu tiến độ |
| `.nojekyll` | Tắt xử lý Jekyll để GitHub Pages phục vụ trực tiếp file tĩnh |
