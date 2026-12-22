// Đồng bộ token thiết kế với @theme trong src/styles.css cho trang /styleguide.
export const colorTokens = [
  { group: 'Bề mặt', items: [
    { name: 'page', hex: '#ebe6e2', use: 'Nền trang chính' },
    { name: 'surface', hex: '#ffffff', use: 'Thẻ sản phẩm, ô nhập liệu' },
    { name: 'surface-2', hex: '#f5f1ee', use: 'Khung ảnh sản phẩm, nền phụ' },
    { name: 'sand', hex: '#ddd5cf', use: 'Khung chờ tải, số trang trí' },
    { name: 'line', hex: '#e7e1dc', use: 'Đường phân cách' },
    { name: 'line-strong', hex: '#cbc1b9', use: 'Viền ô nhập và nút lọc' },
  ] },
  { group: 'Chữ & độ tương phản', items: [
    { name: 'ink', hex: '#141210', use: 'Chữ chính, nút hành động chính' },
    { name: 'ink-2', hex: '#2c2825', use: 'Chữ phụ, trạng thái di chuột' },
    { name: 'muted', hex: '#675e57', use: 'Chữ mô tả (đạt chuẩn AA trên nền trắng)' },
    { name: 'faint', hex: '#958b84', use: 'Chỉ dùng cho viền di chuột' },
  ] },
  { group: 'Nền Hero', items: [
    { name: 'hero-deep', hex: '#75695f', use: 'Nền sau chữ trắng (đạt chuẩn AA)' },
    { name: 'hero', hex: '#9b8f86', use: 'Sắc trung tính của tường ảnh' },
    { name: 'hero-light', hex: '#c4b9b1', use: 'Vùng sáng quanh sản phẩm' },
  ] },
  { group: 'Điểm nhấn', items: [
    { name: 'amber', hex: '#d39a3c', use: 'Sắc nghệ vàng, thanh tiến trình' },
    { name: 'amber-ink', hex: '#8a5a14', use: 'Chữ trên nền vàng nhạt' },
    { name: 'amber-soft', hex: '#f6ead6', use: 'Nền nhãn trạng thái' },
    { name: 'sage', hex: '#8fa58a', use: 'Sắc xanh thảo mộc bí đao' },
    { name: 'success', hex: '#2f6b4f', use: 'Trạng thái thành công' },
    { name: 'success-soft', hex: '#e3efe8', use: 'Nền thông báo thành công' },
    { name: 'danger', hex: '#b3261e', use: 'Cảnh báo lỗi' },
    { name: 'danger-soft', hex: '#f8e3e1', use: 'Nền cảnh báo lỗi' },
  ] },
]

export const typeScale = [
  { name: 'Display', className: 'text-[72px] font-semibold leading-[1.06] tracking-[-0.03em]', spec: '72 / 1.06, 600, -3%', sample: 'Thuần chay Việt Nam' },
  { name: 'H1', className: 'text-[48px] font-semibold leading-[1.08] tracking-[-0.025em]', spec: '48 / 1.08, 600, -2.5%', sample: 'Trọn bộ sản phẩm thuần chay' },
  { name: 'H2', className: 'text-[42px] font-medium leading-[1.1] tracking-[-0.025em]', spec: '42 / 1.1, 500, -2.5%', sample: 'Làn da dịu mát mỗi ngày' },
  { name: 'H3', className: 'text-[22px] font-medium tracking-[-0.02em]', spec: '22, 500, -2%', sample: 'Tóm tắt đơn hàng' },
  { name: 'Giá bán', className: 'text-[24px] font-semibold tracking-[-0.02em] tabular-nums', spec: '24, 600, tabular', sample: '195.000đ' },
  { name: 'Lead', className: 'text-[17px] leading-[1.5]', spec: '17 / 1.5, 400', sample: 'Chiết xuất bí đao, cà phê Đắk Lắk và nghệ Hưng Yên cho khí hậu nóng ẩm.' },
  { name: 'Body', className: 'text-[16px]', spec: '16, 400', sample: 'Thấm nước cân bằng ra bông tẩy trang, lau nhẹ khắp mặt sáng và tối.' },
  { name: 'Small', className: 'text-[14px] text-muted', spec: '14, 400, muted', sample: 'Bước 2 / Cân bằng' },
  { name: 'Micro', className: 'text-[12px] text-muted', spec: '12, 400, muted', sample: '140 ml · Thuần chay' },
]

export const spacing = [4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 96]

export const radii = [
  { name: 'field', value: '18px' },
  { name: 'card', value: '30px' },
  { name: 'panel', value: '36px' },
  { name: 'hero', value: '48px' },
  { name: 'pill', value: '999px' },
]

export const shadows = [
  { name: 'card', value: 'var(--shadow-card)' },
  { name: 'float', value: 'var(--shadow-float)' },
  { name: 'hero', value: 'var(--shadow-hero)' },
  { name: 'drawer', value: 'var(--shadow-drawer)' },
]

export const motionTokens = [
  { name: 'ease-soft', value: 'cubic-bezier(0.22, 1, 0.36, 1)', use: 'Xuất hiện, ngăn kéo, di chuột' },
  { name: 'ease-spring', value: 'cubic-bezier(0.34, 1.56, 0.64, 1)', use: 'Nhấn nhẹ biểu tượng' },
  { name: 'rise', value: '700ms ease-soft', use: 'Chuyển trang và khung đầu trang' },
  { name: 'float', value: '7s ease-in-out loop', use: 'Ảnh sản phẩm nổi nhẹ' },
  { name: 'drip', value: '3.2s ease-soft loop', use: 'Hiệu ứng giọt tinh chất' },
  { name: 'shimmer', value: '1.6s linear loop', use: 'Khung tải dữ liệu' },
]
