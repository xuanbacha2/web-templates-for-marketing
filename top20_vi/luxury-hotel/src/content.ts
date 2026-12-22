// Toàn bộ nội dung, bảng giá (VNĐ) và dữ liệu mẫu cho Tà Đùng Topview Homestay.

// ---------------------------------------------------------------------------
// Hình ảnh — giữ nguyên toàn bộ đường dẫn /images/*.webp để script ảnh dùng chung.

export const IMAGES = {
  hero: { src: '/images/hero.webp', alt: 'Hồ bơi vô cực trên đồi cao nhìn xuống 40 đảo xanh hồ Tà Đùng trong sương sớm' },
  exterior: { src: '/images/exterior.webp', alt: 'Toàn cảnh Tà Đùng Topview Homestay nép trên triền đồi Đắk Som lúc chạng vạng' },
  deluxe: { src: '/images/room-deluxe.webp', alt: 'Phòng Đồi Mây ốp gỗ ấm với ban công mở thẳng ra thung lũng hồ Tà Đùng' },
  panorama: { src: '/images/suite-panorama.webp', alt: 'Bungalow gỗ kính hai mặt nhìn trọn mặt hồ Tà Đùng và biển mây buổi sáng' },
  chalet: { src: '/images/suite-chalet.webp', alt: 'Nhà gỗ áp mái chú Đông với kèo gỗ cũ, gác lửng ấm và hiên đón gió cao nguyên' },
  residence: { src: '/images/residence.webp', alt: 'Phòng khách Villa Đồi Thông rộng rãi có bàn ăn gỗ lớn và cửa kính hướng hồ' },
  bath: { src: '/images/bath.webp', alt: 'Bồn tắm đá đặt cạnh khung cửa kính nhìn ra rừng thông Đắk Som' },
  sauna: { src: '/images/sauna.webp', alt: 'Phòng xông hơi gỗ thơm mùi lá sả với ô cửa nhìn xuống triền rừng xanh' },
  spa: { src: '/images/spa.webp', alt: 'Khu hồ ngâm nước ấm ốp đá tự nhiên mở tầm nhìn ra đồi núi Tây Nguyên' },
  poolTerrace: { src: '/images/pool-terrace.webp', alt: 'Khách ngồi nhâm nhi cà phê sáng bên mép hồ bơi vô cực nhìn xuống lòng hồ' },
  dining: { src: '/images/dining.webp', alt: 'Không gian Bếp Chú Đông lên đèn vàng ấm lúc hoàng hôn nhìn ra hồ Tà Đùng' },
  dish: { src: '/images/dish.webp', alt: 'Mâm gà nướng than hồng, cơm lam nếp nương và muối ớt xanh Tây Nguyên' },
  terrace: { src: '/images/terrace.webp', alt: 'Hiên Cà Phê Săn Mây có ghế gỗ, chăn mỏng và phin cà phê nóng buổi sáng' },
  ski: { src: '/images/ski.webp', alt: 'Chèo SUP và kayak lướt nhẹ giữa 40 đảo xanh trên mặt hồ Tà Đùng sáng sớm' },
  hike: { src: '/images/hike.webp', alt: 'Cung đường săn mây dưới tán rừng thông Đắk Som trong nắng sớm Tây Nguyên' },
  meadow: { src: '/images/meadow.webp', alt: 'Vườn cà phê Đắk Nông nở hoa trắng dọc sườn đồi vào đầu mùa khô' },
  snowshoe: { src: '/images/snowshoe.webp', alt: 'Đường mòn xuyên rừng Đắk Glong dẫn xuống chân thác Liêng Nung' },
} as const

export type ImageKey = keyof typeof IMAGES

// ---------------------------------------------------------------------------
// Thông tin homestay

export const SITE = {
  name: 'Tà Đùng Topview Homestay',
  wordmark: 'Tà Đùng Topview',
  tagline: 'Nhà chú Đông · Đắk Nông',
  altitude: '800 m',
  address: ['Thôn 3, xã Đắk Som', 'Huyện Đắk Glong', 'Tỉnh Đắk Nông'],
  phone: '0908 080 636',
  phoneHref: 'tel:0908080636',
  email: 'datphong@tadungtopview.demo.vn',
  hours: 'Lễ tân & hỗ trợ đặt phòng: 06:00 – 22:00 hằng ngày',
  season: 'Mùa săn mây đẹp nhất: tháng 10 – tháng 4 · Mùa nước xanh hồ Tà Đùng: quanh năm',
  checkIn: '14:00',
  checkOut: '12:00',
  cityTaxPerAdultNight: 50_000,
  socials: [
    { label: 'Facebook', href: 'https://facebook.com' },
    { label: 'Instagram', href: 'https://instagram.com' },
  ],
}

export const HERO = {
  titleLines: ['Giữa biển mây,', 'Tà Đùng Topview'],
  eyebrow: 'Nhà chú Đông · Đắk Som · Độ cao 800 m',
}

export const NAV = {
  menu: 'Danh mục',
  contacts: 'Liên hệ',
  booking: 'Đặt phòng',
  links: [
    { to: '/', label: 'Trang chủ', image: 'hero' as ImageKey },
    { to: '/rooms', label: 'Phòng & Bungalow', image: 'panorama' as ImageKey },
    { to: '/dining', label: 'Bếp & Cà phê', image: 'dining' as ImageKey },
    { to: '/spa', label: 'Hồ bơi & Thư giãn', image: 'spa' as ImageKey },
    { to: '/experiences', label: 'Trải nghiệm', image: 'ski' as ImageKey },
    { to: '/offers', label: 'Gói ưu đãi', image: 'poolTerrace' as ImageKey },
    { to: '/stays', label: 'Lịch lưu trú', image: 'terrace' as ImageKey },
    { to: '/contact', label: 'Liên hệ & Đường đi', image: 'exterior' as ImageKey },
  ],
}

// ---------------------------------------------------------------------------
// Thanh đặt phòng & gói giá

export type RoomType = 'room' | 'suite' | 'loft' | 'residence'

export const ROOM_TYPES: { value: RoomType | 'any'; label: string }[] = [
  { value: 'any', label: 'Tất cả hạng phòng' },
  { value: 'room', label: 'Phòng đồi mây' },
  { value: 'suite', label: 'Bungalow kính' },
  { value: 'loft', label: 'Nhà gỗ áp mái' },
  { value: 'residence', label: 'Villa gia đình' },
]

export const BOOKING_BAR = {
  date: 'Ngày lưu trú',
  datePlaceholder: 'Chọn ngày',
  type: 'Loại phòng',
  guests: 'Số khách',
  guestsPlaceholder: 'Chọn số khách',
  submit: 'Đặt phòng',
}

export const RATES = [
  {
    id: 'flexible' as const,
    name: 'Giá linh hoạt',
    detail: 'Gồm bữa sáng nóng và cà phê phin cho 2 khách, hủy miễn phí trước ngày đến 5 ngày.',
    factor: 1,
  },
  {
    id: 'advance' as const,
    name: 'Đặt sớm tiết kiệm',
    detail: 'Gồm bữa sáng đầy đủ, giảm 12% khi thanh toán trước, hỗ trợ dời ngày 1 lần.',
    factor: 0.88,
  },
]

export const ARRIVAL_TIMES = [
  'Trước 14:00 (nhận phòng sớm nếu còn trống)',
  '14:00 – 17:00',
  '17:00 – 20:00',
  'Sau 20:00 (báo trước để nhà giữ đèn và phần ăn tối)',
]

// ---------------------------------------------------------------------------
// Danh sách phòng & bungalow (đơn vị: VNĐ / đêm)

export type Room = {
  slug: string
  name: string
  type: RoomType
  size: number
  maxGuests: number
  bed: string
  view: string
  price: number
  images: ImageKey[]
  short: string
  description: string[]
  amenities: string[]
}

export const ROOMS: Room[] = [
  {
    slug: 'deluxe-valley-room',
    name: 'Phòng Đồi Mây Ban Công',
    type: 'room',
    size: 35,
    maxGuests: 2,
    bed: '1 giường đôi lớn hoặc 2 giường đơn',
    view: 'Ban công hướng hồ Tà Đùng',
    price: 1_650_000,
    images: ['deluxe', 'bath', 'terrace'],
    short: 'Phòng gỗ ấm có ban công mở thẳng xuống mặt hồ, sáng kéo rèm ra là chạm biển mây.',
    description: [
      'Dãy phòng Đồi Mây quay mặt về hướng đông nam, đón nắng sớm qua lớp sương mỏng lúc 5h30 sáng. Hầu hết khách tới đây việc đầu tiên sau khi thức dậy là đẩy cửa ban công pha một phin cà phê nóng.',
      'Sàn gỗ tự nhiên giữ chân không bị lạnh vào đêm cao nguyên 17 độ, bàn trà nhỏ đặt ngay góc nhiều ánh sáng nhất trong phòng.',
    ],
    amenities: [
      'Ban công riêng nhìn thẳng xuống hồ',
      'Sàn gỗ tự nhiên ấm chân',
      'Vòi sen nước nóng áp lực mạnh',
      'Bộ pha cà phê phin rang mộc & trà gừng',
      'Wi-Fi cáp quang & Smart TV',
      'Áo choàng tắm & dép đi trong nhà',
    ],
  },
  {
    slug: 'panorama-suite',
    name: 'Bungalow Gỗ Kính Panorama',
    type: 'suite',
    size: 52,
    maxGuests: 3,
    bed: '1 giường đôi lớn, 1 sofa giường',
    view: 'Kính tràn 2 mặt nhìn 40 đảo xanh',
    price: 2_400_000,
    images: ['panorama', 'bath', 'deluxe'],
    short: 'Căn bungalow nằm đầu dốc cao, hai mặt kính rộng mở thu trọn 40 đảo xanh hồ Tà Đùng.',
    description: [
      'Bungalow Panorama dựng ở triền đồi cao nhất của nhà chú Đông, cách biệt hẳn lối đi chung. Hai mảng kính cao từ sàn tới mái giúp bạn ngắm mây trôi ngay cả khi đang nằm trên giường hay ngâm bồn tắm.',
      'Phòng có góc tiếp khách riêng kê được thêm một giường phụ cho người thứ ba, thích hợp cho cặp đôi hoặc gia đình có một bé nhỏ.',
    ],
    amenities: [
      'Hai mặt kính tràn nhìn toàn cảnh 40 đảo',
      'Bồn tắm đá đặt cạnh cửa sổ lớn',
      'Góc ngồi đọc sách & uống trà riêng',
      'Loa nghe nhạc ấm tiếng',
      'Dọn phòng buổi tối & chuẩn bị trà nóng',
      'Trái cây vườn Đắk Nông theo mùa mỗi ngày',
    ],
  },
  {
    slug: 'spa-suite',
    name: 'Bungalow Hồ Mây Bồn Tắm Đá',
    type: 'suite',
    size: 58,
    maxGuests: 2,
    bed: '1 giường đôi lớn',
    view: 'Rừng thông & bồn ngâm thảo mộc riêng',
    price: 2_850_000,
    images: ['bath', 'sauna', 'spa'],
    short: 'Có phòng xông gỗ nhỏ và bồn tắm đá riêng ngay trong bungalow, đi vài bước là tới hồ bơi vô cực.',
    description: [
      'Thiết kế dành cho những chuyến đi chậm: sáng ngủ nướng nghe tiếng gió rít nhẹ qua hàng thông, chiều xông hơi với nắm lá sả chanh hái sau vườn rồi thả mình trong bồn nước nóng.',
      'Mỗi lượt lưu trú đã kèm một suất xoa bóp thư giãn 60 phút cho mỗi khách và bữa sáng mang tận hiên phòng khi bạn yêu cầu.',
    ],
    amenities: [
      'Phòng xông hơi gỗ thơm riêng trong căn',
      'Bồn tắm đá kèm muối khoáng & thảo mộc',
      'Tặng 1 suất xoa bóp 60 phút mỗi khách',
      'Lối đi riêng xuống hồ bơi vô cực',
      'Phục vụ bữa sáng tận ban công',
      'Thảm tập yoga hướng bình minh',
    ],
  },
  {
    slug: 'chalet-loft',
    name: 'Nhà Gỗ Áp Mái Chú Đông',
    type: 'loft',
    size: 78,
    maxGuests: 4,
    bed: '1 giường đôi lớn & gác lửng 2 giường đơn',
    view: 'Sườn đồi Đắk Som & bếp lửa tối',
    price: 3_800_000,
    images: ['chalet', 'terrace', 'bath'],
    short: 'Mái gỗ cao, gác lửng ấm áp cho nhóm bạn hoặc trẻ nhỏ, tối có sẵn củi cà phê nhóm lửa ngoài hiên.',
    description: [
      'Căn nhà gỗ lấy cảm hứng từ những nếp nhà rẫy cũ ở Đắk Glong, giữ nguyên khung kèo gỗ chắc nịch và mái dốc cao chống nắng gió cao nguyên. Chiều xuống nhân viên chuẩn bị sẵn bó củi cà phê khô ngoài sân hiên.',
      'Tầng lửng kê hai giường đơn kèm ô cửa sổ riêng nhìn xuống mặt hồ, đủ rộng cho nhóm bạn bốn người hoặc gia đình có hai bé lớn.',
    ],
    amenities: [
      'Gác lửng gỗ có 2 giường đơn riêng tư',
      'Bếp lửa ngoài hiên đốt củi cà phê tối',
      'Bàn gỗ nguyên tấm cho 4 người ăn tối',
      'Chăn len dày giữ ấm đêm cao nguyên',
      'Sân hiên riêng ngắm sao trời',
      'Tủ lạnh nhỏ chứa đồ uống & trái cây',
    ],
  },
  {
    slug: 'heights-residence',
    name: 'Villa Đồi Thông 3 Phòng Ngủ',
    type: 'residence',
    size: 135,
    maxGuests: 6,
    bed: '2 phòng giường đôi lớn & 1 phòng 2 giường đơn',
    view: 'Toàn cảnh hồ Tà Đùng & sân nướng riêng',
    price: 5_400_000,
    images: ['residence', 'panorama', 'chalet'],
    short: 'Nguyên căn 3 phòng ngủ có bếp đầy đủ và sân nướng BBQ riêng, phù hợp đại gia đình hoặc nhóm bạn.',
    description: [
      'Villa nằm tách biệt cuối con đường lát đá giữa vườn cà phê. Ba phòng ngủ đều có nhà vệ sinh riêng, phòng khách rộng với bàn ăn gỗ dài đủ chỗ cho sáu người quây quần ăn tối.',
      'Nhà có quản gia riêng hỗ trợ đi chợ Đắk Som, chuẩn bị than nướng gà thả vườn hoặc đặt thuyền máy đi hồ Tà Đùng ngay trong buổi sáng.',
    ],
    amenities: [
      '3 phòng ngủ, 3 phòng tắm nước nóng',
      'Bếp đầy đủ dụng cụ & sân nướng BBQ riêng',
      'Quản gia hỗ trợ đặt món & lịch đi hồ',
      'Nhận đặt đầu bếp nướng gà cơm lam tại sân',
      'Bãi đậu 2 ô tô ngay trước cửa villa',
      'Toàn bộ tiện ích hồ bơi vô cực miễn phí',
    ],
  },
]

// Các khoảng ngày đã kín phòng (MM-DD). Cả form đặt phòng và Worker đều kiểm tra bảng này.
export const SOLD_OUT: { room: string; from: string; to: string }[] = [
  { room: 'heights-residence', from: '12-24', to: '01-01' },
  { room: 'panorama-suite', from: '12-27', to: '12-31' },
  { room: 'chalet-loft', from: '02-12', to: '02-15' },
]

// ---------------------------------------------------------------------------
// Gói ưu đãi

export type Offer = {
  code: string
  name: string
  image: ImageKey
  summary: string
  perks: string[]
  minNights: number
  /** Tỷ lệ giảm trên tiền phòng (0.15 = 15%). */
  discount: number
  /** Tặng 1 đêm cho mỗi n đêm (0 = không tặng đêm). */
  freeEvery: number
  season: string
}

export const OFFERS: Offer[] = [
  {
    code: 'ODAI4DEM',
    name: 'Ở 4 đêm tính tiền 3',
    image: 'terrace',
    summary: 'Ở dài ngày trên đồi Đắk Som, nhà chú Đông tặng trọn đêm thứ tư.',
    perks: ['Miễn phí mỗi đêm thứ 4', 'Bữa sáng nóng & cà phê phin mỗi ngày', 'Trả phòng muộn tới 14:00'],
    minNights: 4,
    discount: 0,
    freeEvery: 4,
    season: 'Quanh năm',
  },
  {
    code: 'SANMAY',
    name: 'Săn mây & Chèo SUP',
    image: 'poolTerrace',
    summary: 'Sáng chèo SUP giữa 40 đảo xanh, chiều ngâm hồ nước ấm ngắm hoàng hôn.',
    perks: ['Tặng phiếu ăn tối 400.000đ tại Bếp Chú Đông', '1 buổi chèo SUP hồ Tà Đùng cho 2 khách', 'Giảm 10% giá phòng'],
    minNights: 3,
    discount: 0.1,
    freeEvery: 0,
    season: 'Mùa khô (Th10 – Th4)',
  },
  {
    code: 'BEPCHUDONG',
    name: 'Mâm gà nướng cơm lam',
    image: 'dish',
    summary: 'Tối cao nguyên 17 độ, quây quần bên mâm gà thả đồi nướng than và ống cơm lam nóng.',
    perks: ['Mâm gà nướng cơm lam đặc sản cho 2 khách', 'Bình rượu cần Tây Nguyên hoặc trà gừng nóng', 'Giảm 5% tiền phòng'],
    minNights: 2,
    discount: 0.05,
    freeEvery: 0,
    season: 'Thứ Tư đến Chủ Nhật',
  },
  {
    code: 'MUANUOCXANH',
    name: 'Mùa nước xanh cao nguyên',
    image: 'hike',
    summary: 'Tháng 5 tới tháng 9 hồ Tà Đùng đầy nước xanh ngọc, giảm 15% cho khách đặt trước.',
    perks: ['Giảm 15% tiền phòng', 'Người bản địa dẫn đi thác Liêng Ài buổi sáng', 'Set cà phê phin & bánh chuối nướng mang theo'],
    minNights: 2,
    discount: 0.15,
    freeEvery: 0,
    season: 'Tháng 5 – Tháng 9',
  },
]

// ---------------------------------------------------------------------------
// Ẩm thực

export type Venue = {
  id: string
  name: string
  kind: string
  image: ImageKey
  detail: ImageKey
  description: string
  hours: string
  /** Các ngày đóng cửa trong tuần (0 = Chủ Nhật). */
  closedDays: number[]
  times: string[]
  note: string
}

export const VENUES: Venue[] = [
  {
    id: 'bep-chu-dong',
    name: 'Bếp Chú Đông',
    kind: 'Đặc sản Tây Nguyên · 12 bàn gỗ nhìn hồ',
    image: 'dining',
    detail: 'dish',
    description:
      'Gà thả đồi ướp muối ớt xanh nướng chậm 45 phút trên than củi cà phê, cơm lam nếp nương Đắk Glong nướng trong ống nứa tươi và cá lăng đánh bắt ngay dưới lòng hồ Tà Đùng. Bếp nhỏ 12 bàn, khách ăn tối nên đặt trước để nhà kịp chọn gà tươi trong ngày.',
    hours: 'Thứ Tư đến Chủ Nhật, 17:30 – 21:30',
    closedDays: [1, 2],
    times: ['17:30', '18:00', '18:30', '19:00', '19:30', '20:00'],
    note: 'Mâm đặc sản 2 khách 480.000đ · Gọi món từ 95.000đ',
  },
  {
    id: 'hien-ca-phe',
    name: 'Hiên Cà Phê Săn Mây',
    kind: 'Cà phê rang mộc & Bữa sáng nóng',
    image: 'terrace',
    detail: 'exterior',
    description:
      'Mở cửa từ 5h30 sáng đúng lúc mây trắng còn đọng đặc dưới thung lũng. Hạt Robusta và Arabica hái chín tại vườn Đắk Som, rang mộc không tẩm bơ, pha phin nhôm truyền thống cho vị đắng êm và hậu ngọt. Chiều gió lạnh có sẵn chăn mỏng, trà gừng mật ong và khoai lang nướng.',
    hours: 'Hằng ngày, 05:30 – 21:00',
    closedDays: [],
    times: ['06:00', '07:00', '08:00', '11:30', '12:30', '16:30', '17:30', '19:00'],
    note: 'Cà phê phin từ 45.000đ · Bữa sáng nóng từ 75.000đ',
  },
]

// ---------------------------------------------------------------------------
// Hồ bơi vô cực & Thư giãn thảo mộc

export type Treatment = { id: string; name: string; category: string; minutes: number; price: number; description: string }

export const SPA = {
  intro:
    'Khu hồ bơi vô cực và phòng xông gỗ đặt dọc triền đồi hướng thẳng ra 40 đảo nhỏ giữa hồ Tà Đùng. Sáng ngâm nước ấm nhìn sương tan, chiều xông hơi lá sả chanh hái sau vườn. Khách lưu trú dùng hồ bơi miễn phí từ 06:00 đến 20:30 mỗi ngày.',
  facilities: [
    { label: 'Hồ bơi vô cực hướng hồ', value: '30 °C' },
    { label: 'Hồ ngâm nước ấm sườn đồi', value: '36 °C' },
    { label: 'Phòng xông lá rừng & đá nóng', value: '2 + 1' },
    { label: 'Phòng trị liệu thảo mộc', value: '6' },
  ],
  categories: ['Tất cả', 'Xoa bóp', 'Thảo mộc', 'Ngâm tắm', 'Vận động'],
  times: ['08:30', '10:00', '13:30', '15:00', '16:30', '18:00', '19:30'],
}

export const TREATMENTS: Treatment[] = [
  { id: 'xoa-bop-chan-rung', name: 'Xoa bóp giãn cơ sau chuyến đi rừng', category: 'Xoa bóp', minutes: 60, price: 450_000, description: 'Bấm huyệt chậm và sâu vùng vai gáy, bắp chân bằng dầu gừng ấm sau buổi trekking hoặc chèo SUP.' },
  { id: 'da-nong-bazan', name: 'Trị liệu đá nóng bazan Đắk Nông', category: 'Xoa bóp', minutes: 90, price: 620_000, description: 'Đá bazan núi lửa làm ấm nhẹ, miết dọc sống lưng kết hợp tinh dầu sả chanh giúp ngủ sâu hơn.' },
  { id: 'tam-la-rung', name: 'Xông hơi & tắm lá thuốc Tây Nguyên', category: 'Ngâm tắm', minutes: 90, price: 580_000, description: 'Nồi nước đun từ lá sả, vỏ bưởi, hương nhu và gừng tươi hái trong ngày, giúp giải cảm lạnh cao nguyên.' },
  { id: 'cham-soc-da-bo', name: 'Đắp mặt nạ bơ sáp Đắk Nông', category: 'Thảo mộc', minutes: 60, price: 420_000, description: 'Làm dịu làn da khô sau cả ngày nắng gió cao nguyên bằng bơ sáp tươi nghiền mịn và mật ong hoa cà phê.' },
  { id: 'ngam-chan-muoi-gung', name: 'Ngâm chân muối gừng & gội đầu thảo dược', category: 'Thảo mộc', minutes: 50, price: 320_000, description: 'Chậu nước muối hạt rang gừng ấm bàn chân kết hợp gội đầu bồ kết nướng và ấn huyệt thái dương.' },
  { id: 'goi-cap-doi-hoang-hon', name: 'Thư giãn đôi bên cửa kính hướng hồ', category: 'Ngâm tắm', minutes: 120, price: 1_450_000, description: 'Xoa bóp song song cho hai người trong phòng hướng hồ, sau đó ngâm bồn lá rừng và uống trà gừng mật ong.' },
  { id: 'yoga-binh-minh', name: 'Yoga đón nắng sớm trên hiên gỗ', category: 'Vận động', minutes: 60, price: 180_000, description: 'Lớp nhỏ tối đa 8 khách lúc 6h00 sáng khi biển mây dưới thung lũng bắt đầu tan dần.' },
  { id: 'tho-va-ngam-nuoc-am', name: 'Hít thở sâu & xông hơi chiều muộn', category: 'Vận động', minutes: 45, price: 220_000, description: 'Bài thở chậm làm ấm phổi trong không khí 18 độ, nối tiếp 20 phút xông hơi lá sả chanh.' },
]

// ---------------------------------------------------------------------------
// Trải nghiệm Tà Đùng & Tây Nguyên

export type Season = 'winter' | 'summer'

export type Experience = {
  id: string
  name: string
  season: Season | 'all'
  image: ImageKey
  duration: string
  price: string
  description: string
}

export const EXPERIENCES: Experience[] = [
  {
    id: 'cheo-sup-ta-dung',
    name: 'Chèo SUP & Kayak hồ Tà Đùng',
    season: 'winter',
    image: 'ski',
    duration: 'Nửa ngày (06:00 – 10:30)',
    price: '650.000đ / khách',
    description: 'Xuống bến thuyền lúc mặt hồ phẳng như gương, tự tay chèo len qua cụm 40 đảo xanh và dừng trên đảo nhỏ uống cà phê pha sẵn.',
  },
  {
    id: 'trekking-thac-lieng-nung',
    name: 'Trekking thác Liêng Nung & rừng Đắk Glong',
    season: 'winter',
    image: 'snowshoe',
    duration: '4 giờ',
    price: '480.000đ / khách',
    description: 'Đi bộ theo lối mòn xuyên vườn cà phê và rừng già Đắk Glong xuống chân thác Liêng Nung cách homestay 35 phút xe, có người bản địa dẫn đường và mang sẵn cơm nắm muối mè.',
  },
  {
    id: 'thuyen-may-40-dao',
    name: 'Thuyền máy vòng quanh 40 đảo xanh',
    season: 'all',
    image: 'exterior',
    duration: '3 giờ',
    price: '1.200.000đ / chuyến (tối đa 6 khách)',
    description: 'Thuyền gỗ chạy chậm xuyên lòng hồ được ví như Vịnh Hạ Long giữa Tây Nguyên, dừng câu cá và ghé bè nổi ăn cá lăng nướng tại chỗ.',
  },
  {
    id: 'san-may-rung-thong-dak-som',
    name: 'Săn mây rừng thông Đắk Som',
    season: 'summer',
    image: 'hike',
    duration: 'Nửa ngày (05:00 – 10:30)',
    price: '590.000đ / khách',
    description: 'Khởi hành sớm theo sườn thông Đắk Som ngay sau homestay, đón biển mây sớm lúc 5h30, tản bộ dưới tán thông già và ăn sáng picnic mang từ Bếp Chú Đông.',
  },
  {
    id: 'rang-ca-phe-moc',
    name: 'Thăm vườn cà phê & tự tay rang mộc',
    season: 'summer',
    image: 'meadow',
    duration: '2,5 giờ',
    price: '320.000đ / khách',
    description: 'Cùng chú Đông ra rẫy xem cách hái trái chín cây, phơi giàn và tự rang một mẻ Robusta Đắk Nông bằng chảo gang mang về làm quà.',
  },
  {
    id: 'lua-trai-ga-nuong',
    name: 'Đêm lửa trại & nướng gà thả vườn',
    season: 'all',
    image: 'dining',
    duration: '2,5 giờ',
    price: '550.000đ / khách',
    description: 'Nhóm củi cà phê trên sân cỏ lúc 19h khi sương xuống 17 độ, tự tay trở gà nướng, bẻ ống cơm lam nóng và nhấp ngụm rượu cần.',
  },
  {
    id: 'ho-nuoc-am-hoang-hon',
    name: 'Ngâm nước ấm & xông lá rừng hoàng hôn',
    season: 'summer',
    image: 'sauna',
    duration: '2 giờ',
    price: '380.000đ / khách',
    description: 'Kết thúc ngày đi rừng bằng nồi xông lá sả, vỏ bưởi, gừng giã dập rồi thả mình xuống hồ nước ấm nhìn nắng tắt sau dãy Tà Đùng.',
  },
  {
    id: 'vao-bep-com-lam',
    name: 'Vào bếp làm cơm lam & muối ớt xanh',
    season: 'all',
    image: 'dish',
    duration: '2 giờ',
    price: '420.000đ / khách',
    description: 'Chẻ ống nứa non, vo nếp nương ngâm nước suối, tự giã chén muối ớt xanh Tây Nguyên cùng đầu bếp rồi dùng bữa trưa ngay trên hiên gỗ.',
  },
]

// ---------------------------------------------------------------------------
// Nội dung trang chủ

export const INTRO = {
  eyebrow: 'Nhà chú Đông · Đắk Nông',
  title: 'Trên đỉnh đồi 800m, mở cửa ra là biển mây và 40 đảo xanh hồ Tà Đùng.',
  body: [
    'Tà Đùng Topview Homestay bắt đầu từ khu rẫy cà phê của chú Đông ở thôn 3, xã Đắk Som. Thay vì san phẳng sườn đồi, từng căn bungalow gỗ kính được dựng nương theo triền đất để khung cửa nào cũng nhìn thẳng xuống lòng hồ.',
    'Ở đây không có phòng họp ồn ào hay nhạc loa mở cả ngày. 5h30 sáng là sương mù phủ kín thung lũng, mùi cà phê rang mộc bay lên từ bếp dưới, còn tiếng gió rừng Đắk Som đủ để bạn ngủ sâu đến tận trưa.',
  ],
  stats: [
    { value: '800 m', label: 'độ cao trên mực nước biển' },
    { value: '40+', label: 'đảo xanh giữa hồ Tà Đùng' },
    { value: '18', label: 'phòng, bungalow và villa gỗ' },
    { value: '5h30', label: 'giờ mây đẹp nhất mỗi sáng' },
  ],
}

export const TESTIMONIALS = [
  {
    quote: '5h30 sáng mở rèm bungalow ra thấy mây trắng trôi ngang ban công, ngồi uống ly phin nóng nghe gió thổi qua hàng thông mà quên sạch chuyện công việc ở Sài Gòn.',
    name: 'Anh Minh Quân & chị Thảo',
    place: 'TP.HCM',
    stay: 'Bungalow Gỗ Kính Panorama, Tháng 11',
  },
  {
    quote: 'Chú Đông nhớ luôn bé nhà mình không ăn được cay nên tối làm riêng nửa con gà nướng mật ong không ớt. Nhà đi 3 thế hệ ai cũng ngủ ngon và khen cơm lam dẻo.',
    name: 'Gia đình chị Hồng Nhung',
    place: 'Đà Nẵng',
    stay: 'Villa Đồi Thông 3 Phòng Ngủ, Tháng 1',
  },
  {
    quote: 'Chèo SUP lúc 6h sáng mặt hồ êm ru, trưa về bơi ở hồ vô cực rồi tối quây quần ăn cá lăng nướng. Chạy xe từ TP.HCM lên mất 5 tiếng rưỡi nhưng rất đáng đi.',
    name: 'Hoàng Nam',
    place: 'Hà Nội',
    stay: 'Phòng Đồi Mây Ban Công, Tháng 12',
  },
]

// ---------------------------------------------------------------------------
// Liên hệ & Hỏi đáp

export const CONTACT = {
  subjects: ['Đặt phòng mới', 'Thay đổi lịch đã đặt', 'Đặt bàn Bếp Chú Đông', 'Hồ bơi & trị liệu thảo mộc', 'Thuê nguyên khu / nhóm đông', 'Hỏi thông tin khác'],
  arrival: [
    {
      title: 'Từ TP.HCM (khoảng 250 km)',
      body: 'Đi Quốc lộ 14 qua Đồng Xoài, Gia Nghĩa rồi rẽ Quốc lộ 28 vào xã Đắk Som. Đường nhựa phẳng, xe 4 đến 16 chỗ lên thẳng sân homestay mất khoảng 5 giờ 30 phút.',
    },
    {
      title: 'Từ Đà Lạt & Bảo Lộc',
      body: 'Từ Bảo Lộc theo Quốc lộ 28 qua đèo Lộc Bắc khoảng 85 km (hơn 2 giờ lái xe); từ trung tâm Đà Lạt khoảng 115 km. Đường đèo rợp thông rất dễ đi ban ngày.',
    },
    {
      title: 'Đưa đón sân bay',
      body: 'Sân bay Liên Khương cách 95 km, sân bay Buôn Ma Thuột cách 155 km. Nhà chú Đông có xe 7 chỗ và 16 chỗ đón tận sảnh khi khách đặt lịch trước.',
    },
  ],
}

export const FAQ = [
  {
    q: 'Giờ nhận phòng và trả phòng mấy giờ?',
    a: 'Nhận phòng từ 14:00, trả phòng trước 12:00 trưa hôm sau. Khách lên sớm săn mây hoặc trả phòng muộn đều có thể gửi hành lý, ngồi Hiên Cà Phê và dùng hồ bơi thoải mái.',
  },
  {
    q: 'Giá phòng đã bao gồm bữa sáng chưa?',
    a: 'Tất cả hạng phòng đều đã gồm bữa sáng nóng (bún, phở hoặc bánh mì ốp la) và 1 ly cà phê phin rang mộc Đắk Nông, phục vụ từ 06:00 đến 10:00 tại Hiên Cà Phê.',
  },
  {
    q: 'Chính sách hủy hoặc đổi ngày đặt phòng thế nào?',
    a: 'Gói Giá linh hoạt được hủy miễn phí trước ngày nhận phòng 5 ngày. Gói Đặt sớm tiết kiệm không hoàn tiền nhưng nhà luôn hỗ trợ dời ngày lưu trú 1 lần nếu báo trước tối thiểu 72 giờ.',
  },
  {
    q: 'Đường lên homestay xe gầm thấp có đi được không?',
    a: 'Đi tốt. Toàn tuyến Quốc lộ 28 vào Thôn 3, xã Đắk Som đã trải nhựa, bãi đậu xe ngay trước cổng homestay rộng rãi cho cả sedan và xe 16 chỗ.',
  },
  {
    q: 'Đi Tà Đùng mùa nào săn được nhiều mây nhất?',
    a: 'Từ tháng 10 đến tháng 4 trời khô ráo, đêm se lạnh nên mây đọng dày dưới thung lũng từ 5h30 đến 7h30 sáng. Tháng 5 đến tháng 9 có mưa chiều nhẹ nhưng nước hồ đầy và xanh ngọc nhất năm.',
  },
]

export const FOOTER = {
  newsletterTitle: 'Tin ngắn từ đồi Đắk Som',
  newsletterBody: 'Mỗi mùa một lá thư nhỏ: lịch mây đẹp, mùa hoa cà phê nở và ưu đãi mở phòng sớm.',
  legal: '© 2026 Tà Đùng Topview Homestay (Nhà chú Đông · Đắk Nông).',
  demoNote: 'Website Concept Demo · Giao diện mẫu nâng cấp trình diễn cho Tà Đùng Topview Homestay',
}

export const STAYS = {
  title: 'Lịch lưu trú của tôi',
  intro: 'Các lịch đặt phòng, bàn ăn Bếp Chú Đông, trị liệu thảo mộc trên thiết bị này và những hoạt động bạn đã lưu cho chuyến đi.',
  emptyTitle: 'Chưa có lịch đặt nào',
  emptyBody: 'Khi bạn đặt phòng, đặt bàn ăn hoặc đặt lịch thư giãn, mã xác nhận sẽ hiển thị ngay tại đây.',
}

export const TASTING_MENU = [
  { course: 'Khai vị', dish: 'Gỏi lá rừng Đắk Som ăn kèm ba chỉ luộc và mắm tôm chua' },
  { course: 'Lòng hồ', dish: 'Cá lăng hồ Tà Đùng nướng riềng mẻ trên than củi cà phê' },
  { course: 'Ống nứa', dish: 'Cơm lam nếp nương Đắk Glong chấm muối vừng rang giã tay' },
  { course: 'Món chính', dish: 'Gà thả đồi nướng nguyên con phết mật ong rừng và lá chanh' },
  { course: 'Rau vườn', dish: 'Đọt su su và rau dớn hái sớm xào tỏi lửa lớn' },
  { course: 'Tráng miệng', dish: 'Chè bơ sáp Đắk Nông dầm đường thốt nốt mát lạnh' },
]

export const BOOKING_PAGE = {
  steps: ['Ngày & số khách', 'Chọn phòng & giá', 'Thông tin của bạn'],
  confirmTitle: 'Đã xác nhận đặt phòng',
  confirmBody: 'Thư xác nhận đang được gửi tới email của bạn. Trước ngày đến 3 ngày, nhà chú Đông sẽ gọi báo thời tiết săn mây, chốt giờ đón và thực đơn bữa tối.',
}
