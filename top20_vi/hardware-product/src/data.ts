// Toàn bộ chữ, liên kết và dữ liệu mẫu của website Lumi SmartHome — Thanh LED Thông Minh.
// Giá và tuỳ chọn nằm trong src/shared/catalog.ts vì Worker tính lại giá mỗi đơn.

import type { BodyColourId } from './shared/catalog'

export const SITE = {
  name: 'Lumi Bar',
  company: 'Lumi SmartHome',
  tagline: 'Thanh LED thông minh để bàn, màn điểm ảnh LED kèm đồng hồ tập trung',
  email: 'hotro@lumismarthome.vn',
  cloud: { title: 'Lumi Cloud', body: 'Đăng nhập Lumi Cloud để điều khiển thanh LED qua HTTP và MQTT từ xa' },
}

export const NAV = [
  { to: '/', label: 'Trang chủ' },
  { to: '/shop', label: 'Mua hàng' },
  { to: '/apps', label: 'Ứng dụng' },
  { to: '/specs', label: 'Thông số' },
  { to: '/support', label: 'Hỗ trợ' },
] as const

export const STORAGE_KEYS = {
  cart: 'lumi.cart.v1',
  orders: 'lumi.orders.v1',
  apps: 'lumi.apps.v1',
  device: 'lumi.device.v1',
  draft: 'lumi.configurator.v1',
}

export const HERO = {
  lead: 'Lumi Bar',
  body: ' là thanh LED thông minh trên bàn làm việc: hiện trạng thái của bạn bằng chữ sáng, có đồng hồ tập trung và kho ứng dụng. Firmware mở, API cục bộ, không cần tài khoản.',
  cta: 'Đặt mua',
  hint: 'Bấm nút trên mặt để bắt đầu phiên tập trung. Xoay núm để đặt thời gian dài hơn.',
  defaultMessage: 'FOCUS',
}

export const FEATURES = [
  { icon: 'timer', title: 'Đồng hồ tập trung', body: 'Hẹn giờ tập trung, dòng trạng thái cả phòng đọc được và thống kê phiên làm việc' },
  { icon: 'apps', title: 'Ứng dụng và kết nối', body: 'Kho ứng dụng, trạng thái bận từ lịch và tự nhận khi đang gọi video' },
  { icon: 'gears', title: 'Dành cho người thích vọc', body: 'API HTTP nội bộ, MQTT, firmware mở và SDK cho Python, Go, JavaScript' },
] as const

export const HOME = {
  message: {
    eyebrow: 'Chữ của bạn, bằng ánh sáng',
    title: 'Gõ một lần. Cả phòng đọc suốt cả ngày.',
    body: 'Nhập lời nhắn rồi chọn màu LED. Lời nhắn dài sẽ chạy ngang; lời ngắn đứng yên và đủ rõ để đọc từ phía bên kia phòng.',
    placeholder: 'Nhập lời nhắn',
    cta: 'Đặt mua với lời nhắn này',
    presets: ['ON A CALL', 'DEEP WORK', 'BACK IN 5', 'ASK ME!', 'RECORDING'],
  },
  timer: {
    eyebrow: 'Đồng hồ tập trung',
    title: 'Một chiếc đồng hồ bạn bấm, không phải tab bị mất.',
    body: 'Bấm mặt thanh LED để bắt đầu. Xoay núm để chọn thời lượng. Hết phiên, màn hình nhấp nháy nhẹ rồi trạng thái tự trả về rảnh.',
    presets: [15, 25, 50],
    steps: [
      { title: 'Bấm', body: 'Mặt trên bắt đầu và tạm dừng một phiên.' },
      { title: 'Xoay', body: 'Núm đặt từ 5 tới 90 phút, mỗi nấc 5 phút.' },
      { title: 'Gạt', body: 'Công tắc bên hông chuyển giữa trạng thái và đồng hồ.' },
    ],
  },
  apps: { eyebrow: 'Kho ứng dụng', title: 'Không chỉ là bảng hiệu', body: 'Cài ứng dụng từ điện thoại hoặc trang web nội bộ. Ứng dụng chạy ngay trên thiết bị nên không cần cloud của chúng tôi.', cta: 'Xem tất cả ứng dụng' },
  dev: {
    eyebrow: 'Cho nhà phát triển',
    title: 'Cách một lệnh HTTP.',
    body: 'Mỗi chiếc Lumi Bar mở API có tài liệu trong mạng nội bộ và nói được MQTT. Gọi từ build server, alias terminal hay hub nhà thông minh đều được.',
    cta: 'Xem API',
  },
  specs: { eyebrow: 'Phần cứng', title: 'Nhỏ, chắc và yên tĩnh', cta: 'Thông số đầy đủ' },
}

export const CODE_SAMPLE = `curl -X POST http://lumi.local/api/display \\\n  -H "Content-Type: application/json" \\\n  -d '{"text": "ON A CALL", "color": "#ff3b30"}'`

export const MQTT_SAMPLE = `mosquitto_pub -h lumi.local \\\n  -t lumi/display/text -m "DEPLOYING"`

export const KEY_SPECS = [
  { label: 'Màn hình', value: '72 × 16 điểm ảnh LED RGB' },
  { label: 'Kích thước', value: '196 × 58 × 44 mm' },
  { label: 'Trọng lượng', value: '310 g' },
  { label: 'Kết nối', value: 'Wi-Fi 6, Ethernet, USB-C' },
]

export const SPEC_GROUPS = [
  {
    title: 'Màn hình',
    rows: [
      ['Ma trận', '72 × 16 LED RGB, điều khiển từng điểm'],
      ['Khoảng cách điểm', '2,5 mm, sau kính lọc tối chống chói'],
      ['Độ sáng', '0 đến 800 nit, cảm biến ánh sáng môi trường'],
      ['Tần số quét', '240 Hz, không nhấp nháy khi quay phim'],
      ['Font', 'Pixel 5 × 7 và 3 × 5 tích hợp, nạp bitmap riêng qua API'],
    ],
  },
  {
    title: 'Điều khiển',
    rows: [
      ['Mặt trên', 'Phím bấm chạy suốt chiều ngang, bắt đầu và tạm dừng'],
      ['Núm xoay', 'Encoder nhôm xẻ rãnh, 24 nấc, bấm được'],
      ['Công tắc hông', 'Trạng thái, đồng hồ và ứng dụng'],
      ['Phím phụ', 'Lập trình được, mặc định là "đừng làm phiền"'],
    ],
  },
  {
    title: 'Kết nối',
    rows: [
      ['Không dây', 'Wi-Fi 6 (2,4 và 5 GHz), Bluetooth LE 5.3'],
      ['Có dây', 'Ethernet 10/100, USB-C cho nguồn và dữ liệu'],
      ['Giao thức', 'API HTTP nội bộ, MQTT 5, sự kiện WebSocket'],
      ['Cập nhật', 'Firmware OTA có chữ ký, lỗi thì tự quay về bản cũ'],
    ],
  },
  {
    title: 'Phần cứng',
    rows: [
      ['Kích thước', '196 × 58 × 44 mm'],
      ['Trọng lượng', '310 g'],
      ['Vỏ', 'Polycarbonate tái chế, núm nhôm'],
      ['Nguồn', '5 V 1 A qua USB-C, khoảng 1,2 W khi dùng'],
      ['Trong hộp', 'Lumi Bar, cáp USB-C dù 1,5 m, thẻ hướng dẫn nhanh'],
    ],
  },
  {
    title: 'Phần mềm',
    rows: [
      ['Firmware', 'Mã nguồn mở, giấy phép MIT'],
      ['SDK', 'Python, Go và JavaScript'],
      ['Cài đặt', 'Từ trình duyệt tại lumi.local, không cần tài khoản'],
      ['Quyền riêng tư', 'Không micro, không camera, mặc định không thu thập phân tích'],
    ],
  },
] as const

export const SPEC_CALLOUTS = [
  { title: 'Đọc rõ cả phòng', body: 'Chữ cao 35 mm ở font mặc định, sắc nét tới sáu mét.' },
  { title: 'Không tiếng ồn', body: 'Không quạt, không loa rè. Tiếng chuông báo hết giờ có thể tắt.' },
  { title: 'Sửa được', body: 'Bốn ốc vít mở thân máy. Phụ tùng nào cũng bán lẻ.' },
]

export type AppCategory = 'Tập trung' | 'Trạng thái' | 'Lịch' | 'Dữ liệu' | 'Giải trí' | 'Lập trình'

export type AppItem = {
  id: string
  name: string
  category: AppCategory
  description: string
  preview: string
  author: string
  installs: number
  needsCloud?: boolean
}

export const APP_CATEGORIES: AppCategory[] = ['Tập trung', 'Trạng thái', 'Lịch', 'Dữ liệu', 'Giải trí', 'Lập trình']

export const APPS: AppItem[] = [
  { id: 'focus', name: 'Đồng hồ tập trung', category: 'Tập trung', description: 'Hẹn giờ theo hiệp kèm nghỉ, mục tiêu mỗi ngày và nhấp nháy báo kết thúc.', preview: '25:00', author: 'Lumi SmartHome', installs: 48210 },
  { id: 'status', name: 'Lời nhắn trạng thái', category: 'Trạng thái', description: 'Lời nhắn của bạn trên màn hình, dài thì tự chạy ngang.', preview: 'FOCUS', author: 'Lumi SmartHome', installs: 51034 },
  { id: 'calendar', name: 'Bận theo lịch', category: 'Lịch', description: 'Đọc link iCal và hiện BUSY trong lúc có lịch, kèm giờ kết thúc.', preview: 'BUSY', author: 'Lumi SmartHome', installs: 30112, needsCloud: true },
  { id: 'calls', name: 'Nhận khi đang gọi', category: 'Trạng thái', description: 'Tiện ích nhỏ trên máy chuyển màn hình sang đỏ khi camera hoặc micro đang mở.', preview: 'ON AIR', author: 'Lumi SmartHome', installs: 27645 },
  { id: 'clock', name: 'Đồng hồ điểm ảnh', category: 'Lịch', description: 'Giờ và ngày theo bốn kiểu mặt, 12 hay 24 giờ.', preview: '09:41', author: 'Lumi SmartHome', installs: 22410 },
  { id: 'weather', name: 'Thời tiết', category: 'Dữ liệu', description: 'Nhiệt độ và biểu tượng động nhỏ cho thành phố của bạn.', preview: '18C', author: 'Mika Rautio', installs: 15228, needsCloud: true },
  { id: 'build', name: 'Trạng thái build', category: 'Lập trình', description: 'Xanh hoặc đỏ theo webhook CI, kèm tên nhánh.', preview: 'PASS', author: 'Ola Brandt', installs: 9310 },
  { id: 'counter', name: 'Bộ đếm', category: 'Dữ liệu', description: 'Đếm mọi thứ bằng núm xoay: ly cà phê, hiệp tập, đơn hàng hay số ngày.', preview: '128', author: 'Lumi SmartHome', installs: 7120 },
  { id: 'queue', name: 'Hàng đợi văn phòng', category: 'Trạng thái', description: 'Hiện số kế tiếp cho quầy lễ tân hoặc bàn hỗ trợ.', preview: 'NEXT 12', author: 'June Ahl', installs: 3880 },
  { id: 'life', name: 'Game of life', category: 'Giải trí', description: 'Conway trên 1152 điểm ảnh. Xoay núm để gieo lại.', preview: 'LIFE', author: 'Ravi Menon', installs: 11904 },
  { id: 'snake', name: 'Rắn săn mồi', category: 'Giải trí', description: 'Trò kinh điển, điều khiển bằng núm xoay và mặt trên.', preview: 'SNAKE', author: 'Lumi SmartHome', installs: 13440 },
  { id: 'stocks', name: 'Bảng số', category: 'Dữ liệu', description: 'Danh sách số của riêng bạn từ link JSON, chạy ngang.', preview: '+2.4%', author: 'Lena Park', installs: 6120 },
  { id: 'deploy', name: 'Đèn deploy', category: 'Lập trình', description: 'Nháy trong lúc deploy từ topic MQTT bạn chọn.', preview: 'DEPLOY', author: 'Ola Brandt', installs: 4210 },
  { id: 'standup', name: 'Hẹn giờ họp standup', category: 'Lịch', description: 'Hai phút mỗi người, nhắc khi hết giờ.', preview: '2:00', author: 'June Ahl', installs: 5532 },
]

export const DEFAULT_INSTALLED = ['focus', 'status', 'clock']

export const API_ENDPOINTS = [
  { method: 'POST', path: '/api/display', body: 'Hiện chữ hoặc bitmap, kèm màu và tốc độ chạy' },
  { method: 'GET', path: '/api/state', body: 'Ứng dụng, lời nhắn, đồng hồ và độ sáng hiện tại' },
  { method: 'POST', path: '/api/timer', body: 'Bắt đầu, tạm dừng hoặc đặt lại đồng hồ tập trung' },
  { method: 'PUT', path: '/api/apps/:id', body: 'Cài, cấu hình hoặc gỡ một ứng dụng' },
  { method: 'WS', path: '/api/events', body: 'Sự kiện bấm phím, xoay núm và đồng hồ' },
] as const

export type FaqItem = { q: string; a: string }
export const FAQ_GROUPS: { title: string; items: FaqItem[] }[] = [
  {
    title: 'Cài đặt',
    items: [
      { q: 'Làm sao cài chiếc Lumi Bar mới?', a: 'Cắm cáp USB-C. Máy hiện một mã ngắn và mở mạng cài đặt; vào mạng đó từ điện thoại hoặc laptop rồi chọn Wi-Fi nhà bạn. Sau đó mở lumi.local trên trình duyệt cùng mạng.' },
      { q: 'Có cần tài khoản không?', a: 'Không. Mọi thứ chạy trong mạng nội bộ, không cần tài khoản. Tài khoản Lumi Cloud miễn phí chỉ thêm điều khiển từ xa ngoài mạng và hai ứng dụng cần dịch vụ internet (Bận theo lịch và Thời tiết).' },
      { q: 'Có dùng được Wi-Fi văn phòng có cổng đăng nhập không?', a: 'Thiết bị không tự điền được trang đăng nhập. Hãy dùng cổng Ethernet, mạng khách không có cổng chặn, hoặc nhờ IT thêm địa chỉ MAC in dưới đáy máy.' },
    ],
  },
  {
    title: 'Sử dụng',
    items: [
      { q: 'Ban đêm màn hình sáng cỡ nào?', a: 'Cảm biến ánh sáng tự giảm xuống mức sáng nhẹ. Bạn cũng đặt được giờ yên tĩnh, khi đó màn hình tắt trừ lúc đang chạy phiên tập trung.' },
      { q: 'Đặt thời lượng đồng hồ thế nào?', a: 'Xoay núm khi đồng hồ đang dừng: mỗi nấc 5 phút, từ 5 tới 90. Bấm núm để chuyển giữa thời gian làm việc và nghỉ.' },
      { q: 'Màn hình hiện được chữ gì?', a: 'Font tích hợp có chữ in hoa, số và dấu câu thông dụng. Chữ thường hiện thành chữ in hoa. Font và bitmap riêng nạp được qua API.' },
    ],
  },
  {
    title: 'Đơn hàng và giao nhận',
    items: [
      { q: 'Khi nào đơn của tôi được giao?', a: 'Đơn đặt trước 14 giờ được gửi trong cùng ngày làm việc. Giao tiêu chuẩn 2–4 ngày làm việc, miễn phí cho đơn từ 2.000.000 đ; giao nhanh 1–2 ngày.' },
      { q: 'Có đổi trả được không?', a: 'Có, trong 30 ngày, bất kể tình trạng, hoàn đủ tiền. Chúng tôi gửi email kèm nhãn gửi trả trả trước; lời nhắn khắc riêng không ảnh hưởng việc đổi trả.' },
      { q: 'Bảo hành gồm những gì?', a: 'Hai năm cho lỗi vật liệu và gia công. Gói chăm sóc thêm nâng lên ba năm và gồm một lần sửa do va đập.' },
    ],
  },
  {
    title: 'Lập trình viên',
    items: [
      { q: 'Firmware có thật sự mở không?', a: 'Có, giấy phép MIT, gồm cả bootloader. Bản phát hành của chúng tôi có chữ ký, bạn cũng nạp được bản của mình; giữ núm khi bật nguồn sẽ khôi phục firmware gốc.' },
      { q: 'Gọi API thế nào?', a: 'Thiết bị phục vụ HTTP cổng 80 tại lumi.local và MQTT cổng 1883. Có thể bật mã token API trong trang web nội bộ.' },
    ],
  },
]

export const SUPPORT = {
  title: 'Hỗ trợ',
  intro: 'Giải đáp câu hỏi thường gặp, và một biểu mẫu gửi tới người thật.',
  searchPlaceholder: 'Tìm câu hỏi',
  contact: { title: 'Vẫn chưa xong?', body: 'Gửi cho chúng tôi một lời nhắn. Người trong đội trả lời trong một ngày làm việc.' },
  channels: [
    { title: 'Hướng dẫn cài đặt', body: 'Wi-Fi, Ethernet và các bước đầu tiên, trong năm phút.', to: '/support#setup' },
    { title: 'API cho lập trình viên', body: 'Endpoint, topic MQTT và mã mẫu.', to: '/apps#developers' },
    { title: 'Tình trạng đơn hàng', body: 'Các đơn gần đây trên máy này.', to: '/cart' },
  ],
}

export const FOOTER = {
  blurb: 'Lumi SmartHome làm thiết bị phần cứng nhỏ, mở, cho bàn làm việc yên tĩnh hơn.',
  columns: [
    { title: 'Sản phẩm', links: [{ to: '/shop', label: 'Mua hàng' }, { to: '/specs', label: 'Thông số' }, { to: '/apps', label: 'Ứng dụng' }] },
    { title: 'Trợ giúp', links: [{ to: '/support', label: 'Hỗ trợ' }, { to: '/apps#developers', label: 'API cho lập trình viên' }, { to: '/cart', label: 'Giỏ hàng' }] },
    { title: 'Công ty', links: [{ to: '/support#contact', label: 'Liên hệ' }] },
  ],
  legal: '© 2026 Lumi SmartHome. Website Concept Demo · Đề xuất giao diện nâng cấp trình diễn cho Lumi SmartHome.',
}

/** Vị trí màn LED trong từng ảnh, tính theo phần trăm khung ảnh. */
export type ScreenRect = { left: number; top: number; width: number; height: number }
export type Photo = { src: string; alt: string; screen?: ScreenRect; width: number; height: number }

export const PHOTOS = {
  hero: { src: '/images/hero.webp', alt: 'Lumi Bar trên bàn làm việc màu sáng, cạnh bàn phím và kính', width: 1536, height: 1024, screen: { left: 24.15, top: 28.32, width: 51.89, height: 15.33 } },
  desk: { src: '/images/desk.webp', alt: 'Lumi Bar trên bàn gỗ dưới màn hình, cạnh ly cà phê', width: 1536, height: 1024, screen: { left: 26.24, top: 45.21, width: 47.4, height: 14.36 } },
  dial: { src: '/images/dial.webp', alt: 'Cận cảnh núm xoay nhôm xẻ rãnh với vòng cam', width: 1024, height: 1024 },
  back: { src: '/images/back.webp', alt: 'Mặt sau Lumi Bar với cổng USB-C, Ethernet và lỗ reset', width: 1536, height: 1024 },
  front: {
    chalk: { src: '/images/front-white.webp', alt: 'Lumi Bar màu Trắng Phấn, nhìn thẳng', width: 1536, height: 1024, screen: { left: 6.84, top: 38.38, width: 86.26, height: 28.32 } },
    graphite: { src: '/images/front-graphite.webp', alt: 'Lumi Bar màu Than Chì, nhìn thẳng', width: 1536, height: 1024, screen: { left: 9.9, top: 35.35, width: 80.27, height: 31.15 } },
    sage: { src: '/images/front-sage.webp', alt: 'Lumi Bar màu Xanh Xô Thơm, nhìn thẳng', width: 1536, height: 1024, screen: { left: 8.66, top: 37.89, width: 82.62, height: 28.42 } },
  } satisfies Record<BodyColourId, Photo>,
} satisfies Record<string, Photo | Record<string, Photo>>

/** Vùng bấm trên ảnh bìa cho các nút của thiết bị, theo phần trăm. */
export const HERO_CONTROLS = {
  plate: { left: 38, top: 15, width: 23, height: 11.5 },
  dial: { left: 64.2, top: 16.2, width: 7.4, height: 10.4 },
  accent: { left: 72.2, top: 23.8, width: 3.4, height: 4.4 },
}

export const NOT_FOUND = { title: 'Màn hình này trống', body: 'Trang không tồn tại hoặc đã chuyển đi. Thanh LED vẫn là của bạn để nghịch.' }
