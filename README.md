# BachDigital — Web Templates for Marketing (Top 20 Thuần Việt Showcase)

Kho giao diện website & web app chạy thật cho pitching khách hàng Việt Nam (`https://bachdigital-demos.pages.dev/`), phát triển từ bộ 94 mẫu React + Vite + Tailwind v4.

## Tiến độ hiện tại (22/12/2026)
- **Đã hoàn thành & kiểm định 10/20 mẫu (Đợt 1 + Đợt 2)** trong `top20_vi/`:
  1. `luxury-hotel` — **Tà Đùng Topview Homestay** (Đắk Nông, 17/17 ảnh thuần Việt 0 tuyết)
  2. `tour-operator` — **Chân Trời Trekking Việt Nam** (Tà Xùa Sống Lưng Khủng Long + 12 địa danh VN)
  3. `wedding-planner` — **Mùa Yêu Wedding & Events** (TP.HCM · Đà Lạt · Phú Quốc, 100% mẫu người Việt)
  4. `yacht-rental` — **Sóng Xanh Du Thuyền** (6 vịnh biển VN: Hạ Long, Lan Hạ, Nha Trang, Phú Quốc, Vĩnh Hy, Côn Đảo)
  5. `marathon` — **Giải Chạy Quốc Tế TP.HCM Techcombank** (Concept Demo + SVG cung đường TP.HCM)
  6. `food-ordering` — **Cơm Tấm Phúc Lộc Thọ** (Concept Demo + 18 món & logo thật)
  7. `skincare-shop` — **Cocoon Vietnam** (Concept Demo + 12 SKU thật & mẫu/khách Việt)
  8. `motorcycle-shop` — **Honda BigBike Việt Nam** (Concept Demo + 8 dòng xe Honda & trả góp VNĐ)
  9. `burger-delivery` — **Bếp Nướng Sài Gòn** (Burger & Gà giòn, tự phối 5 tầng)
  10. `restaurant` — **Bếp Nhà Mộc** (Ẩm thực Việt đương đại, Quận 1)

- **Còn lại 10/20 mẫu cần FreeBuff hoàn thiện tiếp (Đợt 3 + Đợt 4)** — toàn bộ source gốc đã được copy sẵn trong `top20_vi/<slug>/`. Xem chi tiết từng mẫu, checklist ảnh & chuẩn copy tại [`FREEBUFF_HANDOFF.md`](./FREEBUFF_HANDOFF.md).

## Cách build nhanh (1 `node_modules` dùng chung)
```bash
npm install
# Build toàn bộ hoặc các mẫu cụ thể trong top20_vi/
node build_all_demos.mjs restaurant-chain bar-lounge luxury-real-estate architecture-studio interior-showroom
# Build trang gallery showcase (dist/index.html)
node build_gallery.mjs
```
> Lưu ý: `build_all_demos.mjs` tự động ưu tiên đọc source từ `top20_vi/<slug>/` nếu có, tự chuyển `BrowserRouter` → `HashRouter` và gắn thanh `← Kho mẫu`.
