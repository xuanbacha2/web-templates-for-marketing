# FREEBUFF HANDOFF — Hoàn Thiện 10 Mẫu Còn Lại (Đợt 3 & Đợt 4)

> **Bàn giao từ Antigravity BOS → FreeBuff (22/12/2026)**  
> **Repo:** `https://github.com/xuanbacha2/web-templates-for-marketing`  
> **Trạng thái:** Đợt 1 & Đợt 2 (**10/20 mẫu**) đã hoàn tất 100%, đã kiểm mắt và deploy live. Source gốc của **10/20 mẫu còn lại (Đợt 3 & Đợt 4)** đã được đặt sẵn trong `top20_vi/<slug>/` để FreeBuff làm trực tiếp trên cloud sandbox.

---

## 1. Luật Bắt Buộc Khi Việt Hóa (Chuẩn Bách Đã Chốt)

1. **Nội dung thuần Việt — Giọng người thật (Cấm dịch máy & cấm văn mẫu AI):**
   - Viết lại toàn bộ `src/content.ts` / `src/data.ts` + mọi nhãn UI/nút/form/modal/footer trong `src/pages/*.tsx` và `src/components/*.tsx`.
   - **Tiền tệ:** 100% **VNĐ** (`đ` / `triệu` / `tỷ VNĐ`) với hàm format số `vi-VN` khớp toàn bộ giỏ hàng, máy tính phí/trả góp/báo giá.
   - **Font chữ:** `index.html` đặt `lang="vi"`, nạp Google Fonts hỗ trợ 100% dấu tiếng Việt (`Be Vietnam Pro`, `Inter Tight`, `Playfair Display`, `Cormorant Garamond`, `Outfit`, `Manrope` — thay các font thiếu dấu Việt như `Instrument Serif`, `Libre Caslon Display`, `Geist`).
   - **Cấm văn mẫu AI:** Không dùng *"Không chỉ là X, mà còn là Y"*, *"đánh thức mọi giác quan"*, *"kiến tạo"*, *"thăng hoa"*, *"tuyệt tác"*, *"tọa lạc tại trái tim"*, *"chỉ trong một chạm"*. Thay bằng chi tiết cụ thể ngoài đời thực (địa chỉ thật VN, diện tích m², khung giờ, giá thật, vật liệu thật).
   - **Địa danh Việt Nam chính xác:** Kiểm kỹ quận/phường/tỉnh (TP.HCM, Hà Nội, Đà Nẵng, Đà Lạt...), không sai đường/quận.
   - **Minh bạch Concept Demo (với các brand lớn pitching):** Gắn dòng tinh tế ở footer/header: `Website Concept Demo · Đề xuất giao diện nâng cấp trình diễn cho <Tên Brand>`.
   - **Ẩn link kỹ thuật `/styleguide`** khỏi Footer khách hàng.

2. **Kỷ Luật Hình Ảnh (TUYỆT ĐỐI KHÔNG SÓT TUYẾT HOẶC NGƯỜI TÂY):**
   - **Cấm để sót cảnh tuyết** (Việt Nam không có tuyết) và **cấm để sót ảnh chân dung người phương Tây** trong các mẫu có nhân sự/chuyên viên/diễn giả.
   - Luôn giữ nguyên tên file và kích thước tỉ lệ trong `public/images/*.webp` để không gãy đường dẫn code.
   - Nếu mẫu không có ảnh người Tây/tuyết (ảnh nội thất/kiến trúc/cocktail/phần cứng/3D trung tính) → giữ nguyên để đảm bảo tốc độ và độ sắc nét.

3. **Cổng Kiểm Định Trước Khi Kết Thúc Mỗi Đợt:**
   - Chạy typecheck TypeScript (`npx tsc --noEmit`) 0 lỗi frontend.
   - Chạy build kiểm chứng bằng `node build_all_demos.mjs <slug1> <slug2> ...` (đảm bảo build xanh 0 lỗi, `build_all_demos.mjs` tự đọc `top20_vi/<slug>`).
   - Quét grep đảm bảo 0 chuỗi tên brand cũ (`Ember & Salt`, `Velvet Hour`, `Crestmoor`, `Plinth`, `Halde Haus`, `Linen & Oak`, `Tally Bar`, `Assembly`, `Lastwerk`...) và 0 ký tự `$`/`£`/`€` tiền tệ sót lại.

---

## 2. Danh Sách 10 Mẫu Cần Hoàn Thiện (Đợt 3 & Đợt 4)

### Đợt 3 (5 mẫu — BĐS, Kiến trúc, Nội thất, Chuỗi Nhà hàng & Lounge)

| # | Thư mục `top20_vi/` | Brand Việt đã chốt | Định hướng nội dung & tính năng | Ghi chú ảnh (`public/images/`) |
| :---: | :--- | :--- | :--- | :--- |
| **11** | `restaurant-chain` | **Lửa & Muối — Chuỗi Nướng Than Hoa** | Chuỗi 6 chi nhánh tại **Quận 1, Thảo Điền, Phú Mỹ Hưng, Hoàn Kiếm, Tây Hồ, Đà Nẵng**; lọc thực đơn theo khẩu vị, bản đồ chi nhánh & giờ mở cửa live, đặt bàn 3 bước, tiệc riêng & tuyển dụng. | Giữ 12 ảnh không gian & món nướng; **CHÚ Ý thay `chef.webp`** sang bếp trưởng người Việt. |
| **12** | `bar-lounge` | **Phố Đêm Cocktail & Lounge** *(Rooftop Quận 1, TP.HCM)* | Cocktail nguyên liệu Việt (phở, trà ô long Bảo Lộc, tắc mật ong, quế hồi), lịch Jazz & DJ cuối tuần, đặt vé sự kiện, đặt bàn theo khung giờ, giá VNĐ. | **Giữ 15/15 ảnh** (dark cocktail/jazz/vinyl trung tính, đã soi không có người Tây/tuyết). |
| **13** | `luxury-real-estate` | **Masterise Homes** *(Concept Demo Pitching)* | Sàn BĐS hạng sang TP.HCM & Hà Nội (Thủ Thiêm, Thảo Điền, Phú Mỹ Hưng, Tây Hồ); giá **tỷ VNĐ**, lọc theo quận/phòng ngủ, đặt lịch xem nhà, định giá BĐS & danh bạ chuyên viên Việt. | Giữ 16 ảnh căn hộ/nội thất; **CHÚ Ý thay `agent-1..8.webp`** sang 8 chuyên viên tư vấn người Việt (và cân nhắc `hero-towers.webp` sang skyline Thủ Thiêm/Landmark 81 nếu có). |
| **14** | `architecture-studio` | **Kiến Trúc Mộc Lan** | Văn phòng kiến trúc nhiệt đới Việt Nam: nhà phố thông gió tự nhiên, biệt thự vườn Đà Lạt/Thảo Điền, quy trình thiết kế 4 bước, đơn giá theo m² xây dựng. | Giữ 11 ảnh công trình bê tông/gỗ; **CHÚ Ý thay `person-a..f.webp` (6 KTS) + `client-a..c.webp` (3 chủ đầu tư)** sang người Việt. |
| **15** | `interior-showroom` | **Nhà Xinh — Showroom Nội Thất** *(Concept Demo Pitching)* | Showroom nội thất cao cấp tại Thảo Điền, Q.1 & Hà Nội: gỗ óc chó, sồi tự nhiên, đá cẩm thạch; bộ lọc sản phẩm, danh sách báo giá VNĐ & đặt lịch tham quan showroom 3 bước. | **Giữ 18/18 ảnh** (nội thất & sản phẩm trung tính, 0 người Tây/tuyết). |

### Đợt 4 (5 mẫu — Nội thất trọn gói, Thiết bị thông minh, Sự kiện Tech, Agency & Fintech)

| # | Thư mục `top20_vi/` | Brand Việt đã chốt | Định hướng nội dung & tính năng | Ghi chú ảnh (`public/images/`) |
| :---: | :--- | :--- | :--- | :--- |
| **16** | `interior-studio` | **Gỗ & Lụa Interior** | Thiết kế thi công nội thất trọn gói: bảng giá cố định theo diện tích căn hộ (`65m²–150m²`, triệu VNĐ), ảnh Trước/Sau cải tạo, quiz chọn phong cách (Indochine, Wabi-Sabi, Hiện đại). | **Giữ 16/16 ảnh** (không gian nội thất trung tính). |
| **17** | `hardware-product` | **Lumi SmartHome — Thanh LED Thông Minh** *(Concept Demo Pitching)* | Giữ ảnh thiết bị; Việt hóa trình mô phỏng điều khiển LED trực tiếp ngay trên Hero, thông số kỹ thuật, giá VNĐ, kho ứng dụng tích hợp & bảo hành chính hãng tại VN. | **Giữ 7/7 ảnh** (sản phẩm phần cứng trung tính). |
| **18** | `conference` | **Vietnam Tech & AI Summit 2026** *(GEM Center, TP.HCM)* | Hội nghị công nghệ & AI 2 ngày tại TP.HCM: lịch trình cảnh báo trùng giờ, hồ sơ 12 diễn giả Việt (Founder/CTO/AI Lead), đặt vé VNĐ (Early Bird / VIP / Doanh nghiệp). | Giữ 6 ảnh hội thảo rộng; **CHÚ Ý thay `sp-01..12.webp` + `quote.webp`** sang 13 diễn giả người Việt. |
| **19** | `creative-agency` | **Dentsu Creative Vietnam** *(Concept Demo Pitching)* | Agency sáng tạo hàng đầu với vật thể 3D ánh kim, case study chiến dịch sáng tạo Việt Nam, dịch vụ Brand/Digital/Web, tuyển dụng & form lên brief dự án 3 bước. | Giữ 15 ảnh 3D & case study; **CHÚ Ý thay `portrait.webp`** sang Creative Director người Việt. |
| **20** | `fintech-landing` | **MoMo — Siêu Ứng Dụng Tài Chính** *(Concept Demo Pitching)* | Website Fintech nền đen sang trọng, thẻ 3D tương tác, máy tính biểu phí & hoàn tiền VNĐ, chuyển khoản VietQR / NAPAS 247, bảo mật chuẩn NHNN. | **0 ảnh raster** (100% CSS/SVG 3D — hoàn thiện nhanh nhất!). |

---

## 3. Lưu Ý Kỹ Thuật Khi Chạy Build Trên Linux Sandbox
- `build_all_demos.mjs` gốc dùng `TPL_ROOT = 'D:\\Claude data\\...'` cho 74 mẫu ngoài Top 20; khi build riêng các mẫu trong `top20_vi/` trên Linux sandbox, chỉ cần gọi:
  ```bash
  node build_all_demos.mjs restaurant-chain bar-lounge luxury-real-estate architecture-studio interior-showroom
  ```
  (hoặc cập nhật `build_all_demos.mjs` bỏ qua junction Windows nếu `process.platform !== 'win32'`).
- Sau khi hoàn thiện từng đợt (hoặc trọn 10 mẫu), commit & push lên nhánh làm việc / `main` và báo cáo danh sách mẫu đã build xanh + danh sách ảnh cần kiểm mắt.
