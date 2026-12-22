// Toàn bộ dữ liệu văn bản, thực đơn, giá bán và chi nhánh đều nằm tại đây.
// Worker cũng import bảng giá từ file này nên giá hiển thị và giá tính toán luôn khớp nhau.

// ---------------------------------------------------------------------------
// Hình ảnh sản phẩm & thương hiệu (giữ nguyên toàn bộ 16 ảnh gốc trong /images/*.webp).

export const IMAGES = {
  storefront: '/images/storefront.webp',
  handBurger: '/images/hand-burger.webp',
  handChicken: '/images/hand-chicken.webp',
  photoBite: '/images/photo-bite.webp',
  photoFries: '/images/photo-fries.webp',
  photoShake: '/images/photo-shake.webp',
  catering: '/images/catering.webp',
  burgerClassic: '/images/burger-classic.webp',
  burgerDouble: '/images/burger-double.webp',
  burgerChicken: '/images/burger-chicken.webp',
  burgerVeggie: '/images/burger-veggie.webp',
  fries: '/images/fries.webp',
  shake: '/images/shake.webp',
  tenders: '/images/tenders.webp',
  rings: '/images/rings.webp',
  lemonade: '/images/lemonade.webp',
} as const
export type ImageKey = keyof typeof IMAGES

// ---------------------------------------------------------------------------
// Thương hiệu & cấu hình tiền tệ (VNĐ)

export const SITE = {
  name: 'Bếp Nướng Sài Gòn',
  shortName: 'Bếp Nướng',
  heroLines: ['Bếp Nướng', 'Sài Gòn'] as const,
  tagline: 'Smash Burger Bò Tươi & Gà Giòn Xốt Cay Sài Gòn',
  heroKicker: 'Giao nóng trong 25 phút',
  heroLine: 'Smash burger bò tươi & gà giòn xốt cay Sài Gòn',
  marquee: 'Ép mỏng cháy cạnh. Giòn rụm nóng tay. Giao nhanh 25 phút khắp Sài Gòn.',
  phone: '028 3821 6868',
  email: 'chao@bepnuongsaigon.vn',
  currency: 'VND',
  deliveryFee: 25000,
  freeDeliveryOver: 250000,
  serviceFeeRate: 0,
  taxRate: 0.08,
  pointsPer1000Vnd: 1,
  welcomePoints: 100,
  socials: [
    { label: 'Instagram', href: 'https://instagram.com' },
    { label: 'TikTok', href: 'https://tiktok.com' },
    { label: 'YouTube', href: 'https://youtube.com' },
  ],
}

export const NAV_LINKS = [
  { to: '/menu', label: 'Thực đơn', note: 'Burger bò tươi, gà giòn, khoai lắc, đồ uống' },
  { to: '/build', label: 'Tự phối Burger', note: 'Chọn vỏ bánh, tầng thịt, topping & xốt riêng' },
  { to: '/locations', label: 'Chi nhánh', note: '5 bếp nóng tại Quận 1, Thảo Điền, Q.3, Q.7, Bình Thạnh' },
  { to: '/rewards', label: 'Ví tích điểm', note: 'Tích điểm mỗi đơn, đổi món miễn phí' },
  { to: '/catering', label: 'Tiệc công ty', note: 'Phục vụ nhóm 10 đến 500 khách' },
  { to: '/orders', label: 'Đơn của bạn', note: 'Theo dõi bếp làm và đặt lại nhanh' },
]

// ---------------------------------------------------------------------------
// Mã giảm giá Demo Checkout

export interface PromoCode {
  code: string
  label: string
  description: string
  kind: 'percent' | 'freeship'
  value: number
  maxDiscount?: number
  minOrder?: number
}

export const PROMO_CODES: PromoCode[] = [
  {
    code: 'SAIGON20',
    label: 'Giảm 20% (tối đa 50.000đ)',
    description: 'Áp dụng cho đơn từ 100.000đ trở lên',
    kind: 'percent',
    value: 0.2,
    maxDiscount: 50000,
    minOrder: 100000,
  },
  {
    code: 'FREESHIPQ1',
    label: 'Miễn phí giao hàng',
    description: 'Miễn phí giao nóng 25.000đ cho đơn đặt giao tận nơi',
    kind: 'freeship',
    value: 1,
  },
]

// ---------------------------------------------------------------------------
// Thực đơn

export type CategoryId = 'burgers' | 'chicken' | 'plants' | 'sides' | 'shakes'
export const CATEGORIES: { id: CategoryId; label: string; blurb: string }[] = [
  { id: 'burgers', label: 'Burger bò tươi', blurb: 'Bò Úc xay mới mỗi sáng, ép mỏng cháy cạnh trên chảo gang 230°C.' },
  { id: 'chicken', label: 'Gà giòn xốt cay', blurb: 'Thịt gà tươi ủ sữa qua đêm, chiên giòn rụm rồi áo xốt nóng.' },
  { id: 'plants', label: 'Burger thực vật', blurb: 'Nhân nấm nướng bơ tỏi đậm đà, đầy đặn không thua thịt bò.' },
  { id: 'sides', label: 'Món ăn kèm', blurb: 'Chiên hai lửa giòn lâu, lắc bột trứng muối thơm lừng.' },
  { id: 'shakes', label: 'Đồ uống & kem lắc', blurb: 'Trà chanh dâu pha tươi và kem vani xay đặc theo từng ly.' },
]

export type Tag = 'new' | 'spicy' | 'veg' | 'best'
export const TAG_LABELS: Record<Tag, string> = {
  new: 'Món mới',
  spicy: 'Cay tê',
  veg: 'Món chay',
  best: 'Bán chạy',
}

export interface MenuItem {
  id: string
  name: string
  category: CategoryId
  price: number
  kcal: number
  description: string
  image: ImageKey
  tags: Tag[]
  /** Burger và gà có thể nâng cấp thành combo (khoai lắc + trà chanh dâu). */
  comboable?: boolean
}

export const MENU: MenuItem[] = [
  {
    id: 'classic-stack',
    name: 'Burger Bò Áp Chảo Truyền Thống',
    category: 'burgers',
    price: 89000,
    kcal: 780,
    image: 'burgerClassic',
    tags: ['best'],
    comboable: true,
    description: 'Một lát bò Úc tươi 120g ép mỏng cháy cạnh, phô mai cheddar, dưa leo muối chua, hành tây nướng, xà lách giòn và xốt ớt xanh trên bánh brioche nướng bơ.',
  },
  {
    id: 'tower',
    name: 'Burger Bò 2 Tầng Phô Mai Chảy',
    category: 'burgers',
    price: 129000,
    kcal: 1180,
    image: 'burgerDouble',
    tags: ['new', 'best'],
    comboable: true,
    description: 'Hai tầng bò Úc áp chảo dày vị, gấp đôi phô mai cheddar tan chảy, ba rọi xông khói giòn và xốt tiêu đen nướng khói. Ăn một phần no tới tối.',
  },
  {
    id: 'hot-honey',
    name: 'Burger Gà Giòn Xốt Ớt Rim',
    category: 'chicken',
    price: 85000,
    kcal: 860,
    image: 'burgerChicken',
    tags: ['spicy', 'best'],
    comboable: true,
    description: 'Má đùi gà rút xương ủ sữa tươi 12 giờ, chiên giòn rụm, quết xốt ớt rim cay ngọt kiểu Sài Gòn cùng bắp cải trộn và dưa leo muối.',
  },
  {
    id: 'tenders',
    name: 'Gà Miếng Giòn Không Xương',
    category: 'chicken',
    price: 69000,
    kcal: 620,
    image: 'tenders',
    tags: [],
    comboable: true,
    description: 'Năm miếng gà phi lê tẩm bột áo tay chiên vàng giòn, ăn kèm chén xốt ớt xanh chấm riêng.',
  },
  {
    id: 'green-stack',
    name: 'Burger Nấm Nướng Bơ Tươi',
    category: 'plants',
    price: 79000,
    kcal: 640,
    image: 'burgerVeggie',
    tags: ['veg', 'new'],
    comboable: true,
    description: 'Nhân nấm đùi gà áp chảo bơ tỏi, lát bơ sáp tươi, cà chua chín mọng, xà lách và xốt thảo mộc trên bánh ngũ cốc mè rang.',
  },
  {
    id: 'crinkle-fries',
    name: 'Khoai Tây Lắc Trứng Muối',
    category: 'sides',
    price: 39000,
    kcal: 420,
    image: 'fries',
    tags: ['veg', 'best'],
    description: 'Khoai cắt răng cưa chiên hai lửa giòn lâu, lắc đều bột trứng muối béo mặn ngay khi vừa vớt khỏi chảo.',
  },
  {
    id: 'onion-rings',
    name: 'Hành Tây Chiên Giòn',
    category: 'sides',
    price: 45000,
    kcal: 490,
    image: 'rings',
    tags: ['veg'],
    description: 'Hành tây cắt khoanh dày nhúng bột giòn, cắn rộp bên ngoài và giữ nguyên vị ngọt mềm bên trong.',
  },
  {
    id: 'vanilla-shake',
    name: 'Kem Sữa Lắc Vani',
    category: 'shakes',
    price: 49000,
    kcal: 590,
    image: 'shake',
    tags: ['veg'],
    description: 'Kem custard vani xay đặc cùng sữa tươi lạnh, phủ kem tươi đánh bông và trái cherry đỏ.',
  },
  {
    id: 'pink-lemonade',
    name: 'Trà Chanh Dâu Tươi',
    category: 'shakes',
    price: 35000,
    kcal: 180,
    image: 'lemonade',
    tags: ['veg'],
    description: 'Trà nhài ủ lạnh pha chanh vàng vắt tại quầy và dâu Đà Lạt dầm tay. Uống giải ngấy gọn gàng cùng burger nóng.',
  },
]

export const COMBO = {
  price: 45000,
  label: 'Lên combo tiết kiệm',
  note: 'Thêm Khoai tây lắc trứng muối & Trà chanh dâu tươi (tiết kiệm 29.000đ)',
}
export const EXTRA_PATTY = {
  price: 29000,
  label: 'Thêm 1 lát thịt áp chảo',
}

// ---------------------------------------------------------------------------
// Tự phối Burger (`layer` điều khiển hình vẽ SVG trong `BurgerStack`).

export type LayerKind =
  | 'bun-top'
  | 'bun-bottom'
  | 'lettuce-wrap'
  | 'patty'
  | 'chicken'
  | 'plant'
  | 'cheese'
  | 'lettuce'
  | 'tomato'
  | 'onion'
  | 'pickles'
  | 'bacon'
  | 'jalapeno'
  | 'egg'
  | 'rings'
  | 'sauce'

export interface Ingredient {
  id: string
  name: string
  price: number
  kcal: number
  layer: LayerKind
  /** Màu sắc hiển thị cho lớp vỏ bánh, phô mai và xốt trong hình minh họa. */
  tone?: string
}

export const BUILDER = {
  buns: [
    { id: 'brioche', name: 'Bánh brioche nướng bơ', price: 0, kcal: 260, layer: 'bun-top', tone: '#E9A54B' },
    { id: 'potato', name: 'Bánh khoai tây mềm', price: 0, kcal: 230, layer: 'bun-top', tone: '#F2C46E' },
    { id: 'seeded', name: 'Bánh ngũ cốc mè rang', price: 8000, kcal: 240, layer: 'bun-top', tone: '#B97A3D' },
    { id: 'lettuce-wrap', name: 'Cuộn xà lách giòn', price: 0, kcal: 10, layer: 'lettuce-wrap', tone: '#6FB83F' },
  ] as Ingredient[],
  proteins: [
    { id: 'beef', name: 'Bò Úc ép mỏng cháy cạnh', price: 28000, kcal: 240, layer: 'patty' },
    { id: 'chicken', name: 'Má đùi gà chiên giòn', price: 26000, kcal: 310, layer: 'chicken' },
    { id: 'plant', name: 'Nhân nấm nướng bơ tỏi', price: 25000, kcal: 190, layer: 'plant' },
  ] as Ingredient[],
  cheeses: [
    { id: 'cheddar', name: 'Phô mai cheddar', price: 10000, kcal: 110, layer: 'cheese', tone: '#EE8E1E' },
    { id: 'american', name: 'Phô mai lát béo Mỹ', price: 9000, kcal: 70, layer: 'cheese', tone: '#F7B523' },
    { id: 'pepper-jack', name: 'Phô mai tiêu cay', price: 12000, kcal: 100, layer: 'cheese', tone: '#F6E3A1' },
    { id: 'no-cheese', name: 'Không phô mai', price: 0, kcal: 0, layer: 'cheese' },
  ] as Ingredient[],
  toppings: [
    { id: 'lettuce', name: 'Xà lách giòn Đà Lạt', price: 0, kcal: 5, layer: 'lettuce' },
    { id: 'tomato', name: 'Cà chua chín mọng', price: 0, kcal: 5, layer: 'tomato' },
    { id: 'onion', name: 'Hành tây nướng', price: 0, kcal: 10, layer: 'onion' },
    { id: 'pickles', name: 'Dưa leo muối chua', price: 0, kcal: 5, layer: 'pickles' },
    { id: 'bacon', name: 'Ba rọi xông khói giòn', price: 18000, kcal: 140, layer: 'bacon' },
    { id: 'jalapeno', name: 'Ớt xanh muối cay', price: 6000, kcal: 5, layer: 'jalapeno' },
    { id: 'egg', name: 'Trứng ốp la lòng đào', price: 12000, kcal: 90, layer: 'egg' },
    { id: 'rings', name: 'Hành tây chiên vòng', price: 15000, kcal: 160, layer: 'rings' },
  ] as Ingredient[],
  sauces: [
    { id: 'ot-xanh', name: 'Xốt ớt xanh', price: 0, kcal: 70, layer: 'sauce', tone: '#5B9A3A' },
    { id: 'tieu-den', name: 'Xốt tiêu đen', price: 0, kcal: 75, layer: 'sauce', tone: '#6C3218' },
    { id: 'trung-muoi', name: 'Xốt trứng muối', price: 8000, kcal: 110, layer: 'sauce', tone: '#F2A922' },
    { id: 'ot-rim', name: 'Xốt ớt rim mật ong', price: 6000, kcal: 65, layer: 'sauce', tone: '#D9531E' },
    { id: 'no-sauce', name: 'Không thêm xốt', price: 0, kcal: 0, layer: 'sauce' },
  ] as Ingredient[],
  basePrice: 20000,
  maxPatties: 4,
  maxToppings: 6,
  default: {
    bun: 'brioche',
    protein: 'beef',
    patties: 2,
    cheese: 'cheddar',
    toppings: ['lettuce', 'pickles', 'onion'],
    sauce: 'ot-xanh',
  },
}

// ---------------------------------------------------------------------------
// Hệ thống chi nhánh tại Sài Gòn (`x`/`y` là vị trí ghim trên bản đồ 0–100).

export type StoreFeature = 'drive-thru' | 'late-night' | 'delivery' | 'catering' | 'dine-in'
export const FEATURE_LABELS: Record<StoreFeature, string> = {
  'drive-thru': 'Mua mang đi nhanh',
  'late-night': 'Mở khuya',
  delivery: 'Giao nóng 25 phút',
  catering: 'Nhận tiệc công ty',
  'dine-in': 'Ăn tại quán',
}

export interface Store {
  id: string
  name: string
  street: string
  city: string
  zip: string
  phone: string
  /** Giờ mở/đóng 24h mỗi ngày. Đóng sau nửa đêm ghi quá 24 (vd 26 = 02:00 sáng). */
  opens: number
  closes: number
  features: StoreFeature[]
  x: number
  y: number
  note: string
}

export const STORES: Store[] = [
  {
    id: 'quan-1',
    name: 'Quận 1 — Nguyễn Huệ',
    street: '68 Nguyễn Huệ, P. Bến Nghé',
    city: 'Quận 1, TP.HCM',
    zip: '70000',
    phone: '028 3821 6868',
    opens: 10,
    closes: 26,
    features: ['late-night', 'delivery', 'dine-in', 'catering'],
    x: 50,
    y: 50,
    note: 'Chi nhánh đầu tiên ngay phố đi bộ. Mở tới 2 giờ sáng cho hội cú đêm trung tâm.',
  },
  {
    id: 'thao-dien',
    name: 'Thảo Điền — Thủ Đức',
    street: '42 Xuân Thủy, P. Thảo Điền',
    city: 'TP. Thủ Đức, TP.HCM',
    zip: '70000',
    phone: '028 3744 2525',
    opens: 10,
    closes: 23.5,
    features: ['dine-in', 'delivery', 'catering'],
    x: 78,
    y: 34,
    note: 'Có sân thoáng và quầy pha trà chanh dâu tươi ngay cửa. Chỗ đậu ô tô rộng.',
  },
  {
    id: 'quan-3',
    name: 'Quận 3 — Võ Văn Tần',
    street: '186 Võ Văn Tần, P. 5',
    city: 'Quận 3, TP.HCM',
    zip: '70000',
    phone: '028 3930 1919',
    opens: 10,
    closes: 23,
    features: ['drive-thru', 'delivery', 'dine-in', 'catering'],
    x: 28,
    y: 44,
    note: 'Có quầy nhận mang đi nhanh cho dân văn phòng. Giờ trưa ra món trong 10 phút.',
  },
  {
    id: 'phu-my-hung',
    name: 'Phú Mỹ Hưng — Quận 7',
    street: '105 Tôn Dật Tiên, P. Tân Phú',
    city: 'Quận 7, TP.HCM',
    zip: '70000',
    phone: '028 5412 7788',
    opens: 10.5,
    closes: 22.5,
    features: ['dine-in', 'delivery', 'catering'],
    x: 60,
    y: 82,
    note: 'Gần cầu Ánh Sao và hồ Bán Nguyệt, nhiều bàn dài cho gia đình và nhóm bạn cuối tuần.',
  },
  {
    id: 'binh-thanh',
    name: 'Phú Nhuận — Phan Xích Long',
    street: '28 Phan Xích Long, P. 1',
    city: 'Q. Phú Nhuận, TP.HCM',
    zip: '70000',
    phone: '028 3517 4545',
    opens: 10,
    closes: 25,
    features: ['drive-thru', 'late-night', 'delivery', 'dine-in'],
    x: 46,
    y: 20,
    note: 'Giữ xe máy miễn phí trước cửa, mở tới 1 giờ sáng phục vụ burger và gà giòn nóng.',
  },
]

// ---------------------------------------------------------------------------
// Ví tích điểm

export const TIERS = [
  {
    id: 'single',
    name: 'Tân Binh',
    min: 0,
    perks: ['1 điểm cho mỗi 1.000đ chi tiêu', 'Tặng 1 Kem sữa lắc vani vào tháng sinh nhật'],
  },
  {
    id: 'double',
    name: 'Sành Bếp',
    min: 500,
    perks: ['1,2 điểm cho mỗi 1.000đ chi tiêu', 'Tặng 1 phần Khoai lắc trứng muối mỗi tháng', 'Thử trước món giới hạn theo mùa'],
  },
  {
    id: 'triple',
    name: 'Trùm Ăn Đêm',
    min: 1500,
    perks: ['1,5 điểm cho mỗi 1.000đ chi tiêu', 'Miễn phí giao hàng cho mọi đơn', 'Mở khóa thực đơn bí mật cuối tuần'],
  },
] as const

export interface Reward {
  id: string
  name: string
  cost: number
  /** Món tương ứng được mở khóa 0đ ở trang thanh toán. */
  itemId: string
  note: string
}

export const REWARDS: Reward[] = [
  { id: 'r-lemonade', name: 'Trà Chanh Dâu Tươi 0đ', cost: 450, itemId: 'pink-lemonade', note: 'Pha tươi tại quầy khi lên đơn.' },
  { id: 'r-fries', name: 'Khoai Tây Lắc Trứng Muối 0đ', cost: 500, itemId: 'crinkle-fries', note: 'Áp dụng cho mọi đơn bất kỳ.' },
  { id: 'r-shake', name: 'Kem Sữa Lắc Vani 0đ', cost: 650, itemId: 'vanilla-shake', note: 'Xay đặc kèm kem tươi phủ trên.' },
  { id: 'r-classic', name: 'Burger Bò Áp Chảo 0đ', cost: 1100, itemId: 'classic-stack', note: 'Món bán chạy nhất từ ngày đầu mở bếp.' },
  { id: 'r-tower', name: 'Burger Bò 2 Tầng Phô Mai 0đ', cost: 1600, itemId: 'tower', note: 'Hai tầng bò Úc, gấp đôi phô mai chảy.' },
]

export const REWARD_STEPS = [
  { title: 'Mở ví trong 20 giây', body: 'Đăng ký miễn phí và nhận ngay 100 điểm chào sân vào ví.' },
  { title: 'Đặt món tích điểm', body: 'Mỗi 1.000đ hóa đơn được cộng 1 điểm, áp dụng cả tại quán lẫn giao hàng.' },
  { title: 'Đổi món 0 đồng', body: 'Dùng điểm đổi thẳng khoai lắc, trà chanh dâu hoặc nguyên cái burger.' },
]

// ---------------------------------------------------------------------------
// Tiệc công ty (Catering)

export interface CateringPackage {
  id: string
  name: string
  serves: string
  minGuests: number
  maxGuests: number
  /** Giá dự kiến mỗi khách (VNĐ). */
  perGuest: number
  includes: string[]
  image: ImageKey
}

export const CATERING_PACKAGES: CateringPackage[] = [
  {
    id: 'slider-party',
    name: 'Tiệc Mini Burger Nhóm Nhỏ',
    serves: '10 – 40 khách',
    minGuests: 10,
    maxGuests: 40,
    perGuest: 145000,
    image: 'catering',
    includes: ['2 mini burger bò & gà giòn mỗi khách', 'Khay khoai tây lắc trứng muối dùng chung', 'Bình trà chanh dâu tươi ướp lạnh'],
  },
  {
    id: 'stack-bar',
    name: 'Quầy Tự Phối Burger Tại Chỗ',
    serves: '20 – 150 khách',
    minGuests: 20,
    maxGuests: 150,
    perGuest: 210000,
    image: 'burgerClassic',
    includes: ['Khay giữ nóng bò áp chảo & gà giòn tại sảnh', '10 loại topping và 4 loại xốt Bếp Nướng', '1 bếp trưởng đứng quầy phục vụ suốt tiệc'],
  },
  {
    id: 'box-lunch',
    name: 'Hộp Trưa Văn Phòng',
    serves: '10 – 500 khách',
    minGuests: 10,
    maxGuests: 500,
    perGuest: 125000,
    image: 'burgerChicken',
    includes: ['1 burger, khoai lắc & trà chanh dâu đóng hộp giữ nhiệt', 'Dán tên từng thành viên theo danh sách', 'Có sẵn suất Burger Nấm Nướng cho khách ăn chay'],
  },
]

export const CATERING_FAQ = [
  { q: 'Cần đặt trước bao lâu?', a: 'Báo trước 2 ngày cho đơn dưới 150 khách. Từ 150 khách trở lên, bạn báo trước 1 tuần để bếp xếp đủ nhân sự và xe giao.' },
  { q: 'Bếp có giao và bày tiệc tận nơi không?', a: 'Có, giao tận văn phòng khắp nội thành TP.HCM. Đơn từ 3.000.000đ được miễn phí vận chuyển và sắp xếp bàn tiệc.' },
  { q: 'Công ty cần xuất hóa đơn VAT và suất chay thì sao?', a: 'Bếp xuất hóa đơn VAT điện tử trong ngày. Mỗi hộp đều dán nhãn rõ tên món, có tách riêng suất Burger Nấm Nướng hoặc không cay.' },
  { q: 'Đặt tiệc có cần cọc trước không?', a: 'Đơn dưới 5.000.000đ không cần đặt cọc. Đội phụ trách tiệc gọi xác nhận trong 1 ngày làm việc và thanh toán khi nhận tiệc.' },
]

// ---------------------------------------------------------------------------
// Đánh giá khách hàng

export const REVIEWS = [
  { name: 'Minh Khang', where: 'Quận 1 — Nguyễn Huệ', stars: 5, text: 'Đặt Burger Bò 2 Tầng lúc 11 giờ đêm mà giao tới vẫn nóng hổi, vỏ brioche không bị ỉu. Viền bò ép cháy cạnh ăn thơm nức.' },
  { name: 'Thảo Vy', where: 'Thảo Điền — Thủ Đức', stars: 5, text: 'Ghiền nhất Burger Gà Giòn Xốt Ớt Rim với khoai lắc trứng muối. Xốt cay vừa miệng, uống kèm trà chanh dâu hết ngấy liền.' },
  { name: 'Hoàng Nam', where: 'Quận 3 — Võ Văn Tần', stars: 5, text: 'Trưa đặt 18 hộp cho team ở công ty, bếp dán tên từng người gọn gàng. Giao đúng 11h45 không trễ một phút.' },
  { name: 'Lan Anh', where: 'Bình Thạnh — Phan Xích Long', stars: 5, text: 'Thích mục tự phối burger trên web, mình chọn cuộn xà lách với 2 lát bò và trứng ốp la lòng đào. Quán làm đúng y ghi chú.' },
  { name: 'Quốc Bảo', where: 'Phú Mỹ Hưng — Quận 7', stars: 4, text: 'Cuối tuần chở gia đình ra chi nhánh gần hồ Bán Nguyệt. Kem sữa lắc vani đặc mịn, hành tây chiên giòn rụm cả nhà ăn sạch đĩa.' },
]

export const TICKER = [
  'Burger bò tươi',
  'Gà giòn xốt ớt rim',
  'Khoai lắc trứng muối',
  'Kem sữa lắc vani',
  'Hành tây chiên giòn',
  'Gà miếng không xương',
  'Trà chanh dâu tươi',
  'Burger nấm nướng',
]

export const HOME = {
  photoStrip: [
    { image: 'photoBite' as ImageKey, alt: 'Tay cầm chiếc burger bò phô mai chảy bọc giấy nóng hổi' },
    { image: 'photoFries' as ImageKey, alt: 'Khay khoai tây lắc trứng muối cùng burger bò áp chảo' },
    { image: 'photoShake' as ImageKey, alt: 'Ly kem sữa lắc vani đặt cạnh burger tại bàn quán' },
  ],
  stripCard: {
    title: 'Thứ Ba mua 1 tặng 1',
    body: 'Thành viên Ví tích điểm được tặng thêm 1 Burger Bò Áp Chảo Truyền Thống vào mỗi thứ Ba.',
    cta: 'Mở ví tích điểm',
  },
  adventure: {
    title: 'Đói bụng rồi? Bếp đang đỏ lửa',
    body: 'Bò Úc xay mới ép cháy cạnh, gà chiên giòn áo xốt ớt rim — giao nóng tận cửa trong 25 phút.',
    cta: 'Xem thực đơn ngay',
  },
  ribbon: 'Bếp đang đỏ lửa · Giao nóng 25 phút',
  reviewsTitle: 'Khách Sài Gòn ăn xong nói gì?',
  fuel: {
    kicker: 'Thèm burger đêm nay?',
    title: 'Lên đơn ngay kẻo nguội!',
    body: 'Tự phối tầng thịt theo gu, nhập mã SAIGON20 giảm 20% và tích điểm đổi món miễn phí.',
  },
  builderTeaser: {
    title: 'Tự tay phối chiếc burger của bạn',
    body: 'Chọn tối đa 4 lát thịt áp chảo, 6 loại topping giòn rụm và 4 vị xốt đậm gu Sài Gòn. Bạn chọn sao, bếp nướng y vậy.',
    cta: 'Tự phối Burger',
  },
}
