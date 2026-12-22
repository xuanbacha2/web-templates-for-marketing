// Toàn bộ dữ liệu món ăn, bảng giá VNĐ, mã ưu đãi và chi nhánh Cơm Tấm Phúc Lộc Thọ.
// Worker phía server cũng import trực tiếp từ tệp này để đối soát giá chính xác.

export const CONCEPT_NOTICE = 'Website Concept Demo · Đề xuất giao diện đặt món nâng cấp cho Cơm Tấm Phúc Lộc Thọ'

export interface Branch {
  id: string
  district: string
  address: string
  hours: string
}

export const BRANCHES: Branch[] = [
  { id: 'q3', district: 'Quận 3', address: '538 Nguyễn Thị Minh Khai, Quận 3, TP.HCM', hours: '06:30 – 22:00' },
  { id: 'q7', district: 'Quận 7', address: '223 Nguyễn Thị Thập, Quận 7, TP.HCM', hours: '06:30 – 22:00' },
  { id: 'pn', district: 'Phú Nhuận', address: '54 Nguyễn Văn Trỗi, Phú Nhuận, TP.HCM', hours: '06:30 – 22:00' },
  { id: 'bt', district: 'Bình Thạnh', address: '64 Ung Văn Khiêm, Bình Thạnh, TP.HCM', hours: '06:30 – 22:00' },
  { id: 'q10', district: 'Quận 10', address: '144 Lý Thường Kiệt, Quận 10, TP.HCM', hours: '06:30 – 22:00' },
  { id: 'gv', district: 'Gò Vấp', address: '590 Quang Trung, Gò Vấp, TP.HCM', hours: '06:30 – 22:00' },
]

export const SITE = {
  name: 'Cơm Tấm Phúc Lộc Thọ',
  shortName: 'Phúc Lộc Thọ',
  tagline: 'Hệ thống 40+ chi nhánh TP.HCM · Ăn Phúc, Uống Lộc, Sống Thọ',
  phone: '1900 6552',
  phoneHref: 'tel:19006552',
  email: 'cskh@comtamphucloctho.vn',
  website: 'comtamphucloctho.vn',
  address: '538 Nguyễn Thị Minh Khai, Quận 3, TP.HCM (và 40+ chi nhánh TP.HCM)',
  hours: [
    { days: 'Thứ 2 – Thứ 6', time: '06:30 – 22:00' },
    { days: 'Thứ 7 & Chủ Nhật', time: '06:30 – 22:30' },
  ],
  currency: 'VND',
  deliveryFee: 15000,
  freeDeliveryOver: 150000,
  serviceFeeRate: 0,
  taxRate: 0,
  deliveryMinutes: [25, 35] as const,
  pickupMinutes: [10, 15] as const,
}

// ---------------------------------------------------------------------------
// Hình ảnh món ăn thật đã cài đặt sẵn trong public/images/photos/*.webp

const photo = (name: string, alt: string) => ({ src: `/images/photos/${name}.webp`, alt })

export const PHOTOS = {
  comboDacBiet: photo('burger-stack', 'Combo Phúc Lộc Thọ 4 Món Đặc Biệt đầy đặn cho nhóm bạn'),
  comSuonNuong: photo('burger', 'Cơm Sườn Nướng Than Hoa Phúc Lộc Thọ kèm mỡ hành và đồ chua'),
  comboSuonMem: photo('chicken-burger', 'Combo Cơm Sườn Mềm kèm canh nóng và nước mát'),
  comboSuonQue: photo('veggie-burger', 'Combo Cơm Sườn Que nướng thơm kèm canh và nước'),
  comboBaRoi: photo('chicken-bowl', 'Combo Cơm Ba Rọi Nướng Ngũ Vị nóng hổi'),
  comboDoi: photo('pizza-board', 'Combo Đôi 2 Người gồm 2 phần cơm tấm, 2 canh và 2 nước'),
  gaMamToi: photo('pizza-margherita', 'Cơm Đùi Gà Góc Tư Xốt Mắm Tỏi óng mượt'),
  gaChuaCay: photo('pizza-pepperoni', 'Cơm Đùi Gà Góc Tư Xốt Chua Cay đậm vị'),
  gaTieuDen: photo('pasta', 'Cơm Đùi Gà Góc Tư Xốt Tiêu Đen thơm nồng'),
  gaTruyenThong: photo('tacos', 'Cơm Đùi Gà Góc Tư Truyền Thống da vàng giòn'),
  comboGaNuong: photo('wings', 'Combo Cơm Gà Nướng Than Hoa kèm canh và nước'),
  comBaRoi: photo('wrap', 'Cơm Ba Rọi Nướng Ngũ Vị thái lát vừa ăn'),
  trungOpLa: photo('fries', 'Trứng Ốp La Lòng Đào Thêm chiên viền giòn'),
  trungKhoTau: photo('hotdog', 'Trứng Kho Tàu Đậm Đà thấm nước dừa'),
  canhRongBien: photo('salad', 'Canh Rong Biển Thịt Bằm thanh ngọt'),
  canhChua: photo('soup', 'Canh Chua Nam Bộ nấu bạc hà, đậu bắp và thơm'),
  canhKhoQua: photo('cake', 'Canh Khổ Qua Nhồi Thịt hầm mềm'),
  traDao: photo('shake', 'Trà Đào Thạch Giòn mát lạnh'),
} as const

export type PhotoKey = keyof typeof PHOTOS

export const AVATARS = [1, 2, 3, 4, 5, 6].map((n) => `/images/people/avatar-${n}.svg`)

// ---------------------------------------------------------------------------
// Thực đơn Cơm Tấm Phúc Lộc Thọ (18 món khớp 1-1 bộ ảnh thật)

export type CategoryId = 'com-suon' | 'combo-tiet-kiem' | 'com-ga' | 'mon-them' | 'canh-nong' | 'thuc-uong'

export interface Category {
  id: CategoryId
  name: string
  photo: PhotoKey
}

export const CATEGORIES: Category[] = [
  { id: 'com-suon', name: 'Cơm Sườn & Ba Rọi', photo: 'comSuonNuong' },
  { id: 'combo-tiet-kiem', name: 'Combo Cơm Canh Nước', photo: 'comboSuonMem' },
  { id: 'com-ga', name: 'Cơm Đùi Gà Góc Tư', photo: 'gaChuaCay' },
  { id: 'mon-them', name: 'Món Thêm & Trứng', photo: 'trungOpLa' },
  { id: 'canh-nong', name: 'Canh Nóng Mỗi Ngày', photo: 'canhChua' },
  { id: 'thuc-uong', name: 'Thức Uống Mát Lạnh', photo: 'traDao' },
]

export type DietTag = 'ban-chay' | 'combo' | 'vi-cay' | 'thanh-mat'
export const DIET_LABELS: Record<DietTag, string> = {
  'ban-chay': 'Bán chạy',
  combo: 'Combo tiết kiệm',
  'vi-cay': 'Vị đậm / Cay nhẹ',
  'thanh-mat': 'Canh & Giải nhiệt',
}

export interface Option {
  id: string
  label: string
  price: number // cộng thêm vào giá gốc (VNĐ)
}

export interface Dish {
  slug: string
  name: string
  category: CategoryId
  photo: PhotoKey
  price: number
  compareAt?: number
  rating: number
  reviews: number
  minutes: number
  calories: number
  description: string
  diet: DietTag[]
  popular?: boolean
  sizes?: Option[]
  extras?: Option[]
}

const comExtras: Option[] = [
  { id: 'bi-thinh', label: 'Bì thính', price: 12000 },
  { id: 'cha-trung-hap', label: 'Chả trứng hấp', price: 14000 },
  { id: 'trung-op-la', label: 'Trứng ốp la', price: 12000 },
  { id: 'lap-xuong-nuong', label: 'Lạp xưởng nướng', price: 18000 },
  { id: 'com-them', label: 'Cơm thêm', price: 10000 },
  { id: 'mo-hanh-toi-phi', label: 'Mỡ hành tỏi phi', price: 0 },
]

const comSizes: Option[] = [
  { id: 'tieu-chuan', label: 'Phần tiêu chuẩn', price: 0 },
  { id: 'nhieu-com', label: 'Thêm cơm & đồ chua', price: 10000 },
]

const canhTrongCombo: Option[] = [
  { id: 'canh-rong-bien', label: 'Canh rong biển thịt bằm', price: 0 },
  { id: 'canh-chua', label: 'Đổi sang canh chua Nam Bộ', price: 2000 },
  { id: 'canh-kho-qua', label: 'Đổi sang canh khổ qua', price: 2000 },
]

export const MENU: Dish[] = [
  {
    slug: 'com-suon-nuong-than-hoa',
    name: 'Cơm Sườn Nướng Than Hoa Phúc Lộc Thọ',
    category: 'com-suon',
    photo: 'comSuonNuong',
    price: 52000,
    rating: 4.9,
    reviews: 2840,
    minutes: 15,
    calories: 680,
    description: 'Miếng sườn cốt lết ướp mật ong và sả tỏi nướng trên bếp than hồng cháy cạnh, ăn cùng cơm tấm hạt tơi, mỡ hành, đồ chua và nước mắm kẹo pha chuẩn vị Sài Gòn.',
    diet: ['ban-chay'],
    popular: true,
    sizes: comSizes,
    extras: comExtras,
  },
  {
    slug: 'combo-phuc-loc-tho-4-mon-dac-biet',
    name: 'Combo Phúc Lộc Thọ 4 Món Đặc Biệt',
    category: 'combo-tiet-kiem',
    photo: 'comboDacBiet',
    price: 169000,
    compareAt: 196000,
    rating: 4.9,
    reviews: 940,
    minutes: 20,
    calories: 1450,
    description: 'Set đầy đủ cho 2–3 người ăn chung gồm sườn nướng than hoa, đùi gà góc tư, ba rọi ngũ vị, bì chả trứng hấp, cơm tấm nóng, canh nóng tự chọn và nước mắm riêng từng phần.',
    diet: ['ban-chay', 'combo'],
    popular: true,
    sizes: canhTrongCombo,
    extras: comExtras,
  },
  {
    slug: 'combo-com-suon-mem',
    name: 'Combo Cơm Sườn Mềm + Canh + Nước',
    category: 'combo-tiet-kiem',
    photo: 'comboSuonMem',
    price: 79000,
    rating: 4.8,
    reviews: 1620,
    minutes: 15,
    calories: 790,
    description: 'Phần cơm sườn cốt lết nướng mềm thấm vị, đi kèm một chén canh nóng nấu mới trong ngày và một ly trà đào thạch giòn mát lạnh.',
    diet: ['ban-chay', 'combo'],
    popular: true,
    sizes: canhTrongCombo,
    extras: comExtras,
  },
  {
    slug: 'combo-com-suon-que',
    name: 'Combo Cơm Sườn Que + Canh + Nước',
    category: 'combo-tiet-kiem',
    photo: 'comboSuonQue',
    price: 75000,
    rating: 4.8,
    reviews: 1180,
    minutes: 15,
    calories: 760,
    description: 'Sườn que chặt khúc vừa gắp, nướng lửa than vàng óng còn độ ngọt thịt, kèm canh nóng và nước giải nhiệt gọn gàng cho bữa trưa văn phòng.',
    diet: ['combo'],
    sizes: canhTrongCombo,
    extras: comExtras,
  },
  {
    slug: 'combo-com-ba-roi-ngu-vi',
    name: 'Combo Cơm Ba Rọi Nướng Ngũ Vị',
    category: 'combo-tiet-kiem',
    photo: 'comboBaRoi',
    price: 76000,
    rating: 4.8,
    reviews: 895,
    minutes: 16,
    calories: 820,
    description: 'Thịt ba rọi tỉ lệ nạc mỡ đều ướp ngũ vị hương nướng xém cạnh, không bị khô, kèm canh nóng và thức uống mát lạnh.',
    diet: ['combo'],
    sizes: canhTrongCombo,
    extras: comExtras,
  },
  {
    slug: 'combo-doi-2-nguoi',
    name: 'Combo Đôi 2 Người (2 Cơm + 2 Canh + 2 Nước)',
    category: 'combo-tiet-kiem',
    photo: 'comboDoi',
    price: 139000,
    rating: 4.9,
    reviews: 1410,
    minutes: 18,
    calories: 1480,
    description: 'Gói gọn bữa trưa hoặc bữa tối cho 2 người gồm 2 phần cơm sườn nướng than hoa, 2 chén canh nóng hổi và 2 ly nước mát, tiết kiệm hơn gọi lẻ.',
    diet: ['ban-chay', 'combo'],
    popular: true,
    sizes: canhTrongCombo,
    extras: comExtras,
  },
  {
    slug: 'com-dui-ga-xot-mam-toi',
    name: 'Cơm Đùi Gà Góc Tư Xốt Mắm Tỏi',
    category: 'com-ga',
    photo: 'gaMamToi',
    price: 69000,
    rating: 4.9,
    reviews: 1350,
    minutes: 18,
    calories: 740,
    description: 'Đùi gà góc tư chiên da giòn rụm, áo lớp xốt nước mắm tỏi phi mặn ngọt bắt cơm, ăn cùng dưa leo, cà chua và đồ chua giòn.',
    diet: ['ban-chay'],
    popular: true,
    sizes: comSizes,
    extras: comExtras,
  },
  {
    slug: 'com-dui-ga-xot-chua-cay',
    name: 'Cơm Đùi Gà Góc Tư Xốt Chua Cay',
    category: 'com-ga',
    photo: 'gaChuaCay',
    price: 69000,
    rating: 4.8,
    reviews: 980,
    minutes: 18,
    calories: 750,
    description: 'Đùi gà góc tư chiên vàng rưới xốt chua ngọt cay nhẹ kiểu bếp Phúc Lộc Thọ, kích thích vị giác cho ngày nắng nóng Sài Gòn.',
    diet: ['vi-cay'],
    sizes: comSizes,
    extras: comExtras,
  },
  {
    slug: 'com-dui-ga-xot-tieu-den',
    name: 'Cơm Đùi Gà Góc Tư Xốt Tiêu Đen',
    category: 'com-ga',
    photo: 'gaTieuDen',
    price: 69000,
    rating: 4.8,
    reviews: 760,
    minutes: 18,
    calories: 730,
    description: 'Đùi gà góc tư thịt chắc mềm phủ xốt tiêu đen giã thô thơm nồng, cay ấm nhẹ nơi hậu vị, hợp khẩu vị thực khách ăn đậm đà.',
    diet: ['vi-cay'],
    sizes: comSizes,
    extras: comExtras,
  },
  {
    slug: 'com-dui-ga-truyen-thong',
    name: 'Cơm Đùi Gà Góc Tư Truyền Thống',
    category: 'com-ga',
    photo: 'gaTruyenThong',
    price: 65000,
    rating: 4.7,
    reviews: 845,
    minutes: 16,
    calories: 710,
    description: 'Đùi gà góc tư ướp gia vị mộc rồi nướng chín đều, da vàng ươm thịt trong giữ nước, ăn kèm cơm tấm tơi và nước mắm chua ngọt.',
    diet: [],
    sizes: comSizes,
    extras: comExtras,
  },
  {
    slug: 'combo-com-ga-nuong-than-hoa',
    name: 'Combo Cơm Gà Nướng Than Hoa + Canh + Nước',
    category: 'combo-tiet-kiem',
    photo: 'comboGaNuong',
    price: 72000,
    rating: 4.8,
    reviews: 1090,
    minutes: 16,
    calories: 780,
    description: 'Gà nướng than hoa thơm mùi sả mật ong, kèm chén canh nóng và ly nước giải khát mát lạnh — một phần ăn no trọn bữa.',
    diet: ['combo'],
    sizes: canhTrongCombo,
    extras: comExtras,
  },
  {
    slug: 'com-ba-roi-nuong-ngu-vi',
    name: 'Cơm Ba Rọi Nướng Ngũ Vị',
    category: 'com-suon',
    photo: 'comBaRoi',
    price: 56000,
    rating: 4.8,
    reviews: 1120,
    minutes: 15,
    calories: 720,
    description: 'Ba rọi heo tươi ướp ngũ vị nướng than hoa thơm lừng, thái lát vừa miệng ăn cùng cơm tấm mỡ hành và đồ chua ngâm trong ngày.',
    diet: ['ban-chay'],
    popular: true,
    sizes: comSizes,
    extras: comExtras,
  },
  {
    slug: 'trung-op-la-long-dao',
    name: 'Trứng Ốp La Lòng Đào Thêm',
    category: 'mon-them',
    photo: 'trungOpLa',
    price: 12000,
    rating: 4.8,
    reviews: 640,
    minutes: 5,
    calories: 150,
    description: 'Trứng gà tươi chiên viền giòn lòng đào dẻo béo, rắc nhẹ tiêu xay — món gọi thêm quen thuộc trên mỗi đĩa cơm tấm.',
    diet: [],
    sizes: [
      { id: 'long-dao', label: 'Lòng đào béo', price: 0 },
      { id: 'chin-ky', label: 'Chín kỹ', price: 0 },
    ],
  },
  {
    slug: 'trung-kho-tau-dam-da',
    name: 'Trứng Kho Tàu Đậm Đà',
    category: 'mon-them',
    photo: 'trungKhoTau',
    price: 14000,
    rating: 4.7,
    reviews: 495,
    minutes: 5,
    calories: 170,
    description: 'Trứng vịt kho nước dừa tươi liu riu đến khi lòng trắng săn nhẹ, thấm màu cánh gián, chan cùng cơm tấm rất bắt vị.',
    diet: [],
  },
  {
    slug: 'canh-rong-bien-thit-bam',
    name: 'Canh Rong Biển Thịt Bằm',
    category: 'canh-nong',
    photo: 'canhRongBien',
    price: 16000,
    rating: 4.8,
    reviews: 730,
    minutes: 6,
    calories: 120,
    description: 'Rong biển mềm nấu cùng thịt heo bằm tươi và gừng thái sợi, nước canh trong ngọt dịu giúp cân vị món nướng.',
    diet: ['thanh-mat'],
  },
  {
    slug: 'canh-chua-nam-bo',
    name: 'Canh Chua Nam Bộ',
    category: 'canh-nong',
    photo: 'canhChua',
    price: 18000,
    rating: 4.9,
    reviews: 880,
    minutes: 8,
    calories: 140,
    description: 'Nước me chua thanh nấu cùng cà chua, thơm, giá đỗ, đậu bắp, bạc hà và rau om ngò gai thơm nức mũi.',
    diet: ['thanh-mat', 'ban-chay'],
  },
  {
    slug: 'canh-kho-qua-nhoi-thit',
    name: 'Canh Khổ Qua Nhồi Thịt',
    category: 'canh-nong',
    photo: 'canhKhoQua',
    price: 18000,
    rating: 4.8,
    reviews: 690,
    minutes: 8,
    calories: 160,
    description: 'Khổ qua xanh hầm vừa mềm không nát, nhân thịt bằm trộn nấm mèo và bún tàu nêm vừa miệng, thanh mát ngày nóng.',
    diet: ['thanh-mat'],
  },
  {
    slug: 'tra-dao-thach-gion',
    name: 'Trà Đào Thạch Giòn',
    category: 'thuc-uong',
    photo: 'traDao',
    price: 25000,
    rating: 4.8,
    reviews: 910,
    minutes: 5,
    calories: 180,
    description: 'Hồng trà ủ mới pha vị đào thanh nhẹ, thêm miếng đào giòn và thạch dai mát, đóng ly nắp kín giao không đổ.',
    diet: ['thanh-mat', 'ban-chay'],
    sizes: [
      { id: 'vua', label: 'Ly tiêu chuẩn (500ml)', price: 0 },
      { id: 'lon', label: 'Ly lớn (700ml)', price: 6000 },
    ],
  },
]

export const bySlug = (slug: string) => MENU.find((d) => d.slug === slug)
export const categoryById = (id: string) => CATEGORIES.find((c) => c.id === id)

// ---------------------------------------------------------------------------
// Trang chủ

export const HERO = {
  titleAccent: 'Cơm Tấm Nóng',
  titleLine1: 'Sườn Nướng Than Hoa',
  titleLine2: 'Giao Nhanh TP.HCM',
  body: 'Sườn cốt lết ướp mật ong nướng than hồng cháy cạnh, cơm tấm dẻo tơi cùng nước mắm kẹo pha mỗi sáng. Đặt trực tuyến từ hơn 40 chi nhánh Phúc Lộc Thọ — giao nóng tận tay trong 25–35 phút.',
  cta: 'Đặt món ngay',
  quote: 'Sườn nướng thơm mùi than, nước mắm kẹo để riêng nên giao tới văn phòng Quận 3 vẫn nóng hổi.',
  customers: '40+ chi nhánh khắp TP.HCM',
  rating: 4.9,
}

export const PROMOS = {
  fresh: { eyebrow: 'Gọn bữa trưa văn phòng', title: 'Combo cơm, canh, nước nóng hổi', upTo: 15, cta: 'Xem combo', to: '/menu?category=combo-tiet-kiem' },
  chicken: { eyebrow: 'Bán chạy tại quán', title: 'Đùi gà góc tư 4 vị xốt đậm đà', upTo: 15, cta: 'Đặt cơm gà', to: '/menu?category=com-ga' },
  ribs: { title: 'Sườn nướng than hoa Phúc Lộc Thọ', upTo: 20, ribbons: ['Ưu đãi khung giờ trưa', 'Freeship đơn từ 150K'], cta: 'Đặt ngay', to: '/menu?category=com-suon' },
}

export const TOP_PICKS = [
  'com-suon-nuong-than-hoa',
  'combo-com-suon-mem',
  'com-dui-ga-xot-mam-toi',
  'combo-doi-2-nguoi',
  'com-ba-roi-nuong-ngu-vi',
  'canh-chua-nam-bo',
]

export const CATEGORY_BAND = {
  title: 'Chọn nhanh theo nhóm món quen thuộc',
  body: 'Đủ cơm sườn bì chả, cơm đùi gà góc tư, canh nóng và trà đào — chọn món đúng khẩu vị rồi thêm bì, chả, trứng ốp la ngay tại giỏ.',
  cta: 'Xem toàn bộ thực đơn',
}

export interface Deal {
  slug: string
  off: number // phần trăm giảm trên giá gốc
  /** Chu kỳ đếm ngược để bản demo luôn có đồng hồ chạy trực tiếp. */
  cycleHours: number
}

export const FLASH_DEALS: Deal[] = [
  { slug: 'combo-com-suon-mem', off: 15, cycleHours: 2 },
  { slug: 'com-dui-ga-xot-tieu-den', off: 15, cycleHours: 3 },
  { slug: 'combo-doi-2-nguoi', off: 20, cycleHours: 1 },
  { slug: 'combo-com-ba-roi-ngu-vi', off: 15, cycleHours: 4 },
  { slug: 'combo-com-ga-nuong-than-hoa', off: 12, cycleHours: 3 },
]

export const STEPS = [
  { title: 'Chọn món & thêm topping', body: 'Chọn đĩa cơm sườn, đùi gà hay combo; thêm bì thính, chả trứng hấp, trứng ốp la hoặc mỡ hành miễn phí.' },
  { title: 'Áp mã & chọn chi nhánh', body: 'Giao tận nơi hoặc ghé lấy tại chi nhánh gần bạn, áp mã COMTRUA15 hoặc FREESHIPPLT ngay ở giỏ hàng.' },
  { title: 'Theo dõi bếp & tài xế', body: 'Xem trực tiếp trạng thái từ lúc bếp nướng than, đóng hộp giữ nhiệt đến khi tài xế giao tận cửa.' },
]

export const STATS = [
  { value: '40+', label: 'chi nhánh TP.HCM' },
  { value: '25–35p', label: 'giao nóng trung bình' },
  { value: '4.9/5', label: 'đánh giá thực khách' },
  { value: '2005', label: 'phục vụ từ năm' },
]

// ---------------------------------------------------------------------------
// Mã ưu đãi (Worker đối soát theo cùng bảng này)

export interface PromoCode {
  code: string
  kind: 'percent' | 'flat' | 'delivery'
  value: number
  minSubtotal: number
  title: string
  detail: string
}

export const PROMO_CODES: PromoCode[] = [
  { code: 'COMTRUA15', kind: 'percent', value: 15, minSubtotal: 100000, title: 'Giảm 15% đơn cơm trưa', detail: 'Áp dụng cho đơn từ 100.000đ mỗi ngày.' },
  { code: 'FREESHIPPLT', kind: 'delivery', value: 0, minSubtotal: 90000, title: 'Miễn phí giao hàng TP.HCM', detail: 'Áp dụng đơn giao tận nơi từ 90.000đ.' },
  { code: 'NHOMVUIVE30', kind: 'flat', value: 30000, minSubtotal: 220000, title: 'Giảm 30.000đ cho đơn nhóm', detail: 'Áp dụng đơn văn phòng hoặc gia đình từ 220.000đ.' },
]

export const findPromo = (code: string) => PROMO_CODES.find((p) => p.code === code.trim().toUpperCase())

// ---------------------------------------------------------------------------
// Đánh giá khách hàng Việt

export interface Review {
  name: string
  avatar: number
  rating: number
  date: string
  dish: string
  body: string
}

export const REVIEWS: Review[] = [
  { name: 'Minh Quân · Quận 3', avatar: 0, rating: 5, date: '2026-12-10', dish: 'com-suon-nuong-than-hoa', body: 'Đặt chi nhánh Nguyễn Thị Minh Khai tầm 11h45 mà 25 phút đã có cơm. Miếng sườn dày, nướng còn thơm mùi than, nước mắm kẹo để hũ riêng không bị thấm ướt cơm.' },
  { name: 'Thảo Nhi · Phú Nhuận', avatar: 1, rating: 5, date: '2026-12-08', dish: 'combo-com-suon-mem', body: 'Trưa bận họp cứ bấm Combo Sườn Mềm thêm chả trứng hấp là đủ no tới chiều. Canh chua đựng ly nắp gài chắc chắn, giao xe máy không bị sánh.' },
  { name: 'Hoàng Nam · Bình Thạnh', avatar: 2, rating: 5, date: '2026-12-05', dish: 'com-dui-ga-xot-mam-toi', body: 'Đùi gà góc tư to hơn mình nghĩ, lớp xốt mắm tỏi mặn ngọt vừa miệng chứ không quá gắt. Mỡ hành tỏi phi cho thêm miễn phí rất hào phóng.' },
  { name: 'Phương Linh · Quận 7', avatar: 3, rating: 5, date: '2026-12-02', dish: 'combo-doi-2-nguoi', body: 'Hai vợ chồng hay đặt Combo Đôi buổi tối từ chi nhánh Nguyễn Thị Thập, nhập thêm mã FREESHIPPLT tính ra rẻ hơn tự đi mua mà cơm vẫn nóng.' },
  { name: 'Đức Huy · Quận 10', avatar: 4, rating: 4, date: '2026-11-28', dish: 'com-ba-roi-nuong-ngu-vi', body: 'Ba rọi nướng ngũ vị mềm, có chút mỡ xen kẽ nên ăn không ngán. Trưa thứ Sáu hơi đông nên giao mất khoảng 35 phút nhưng đồ ăn vẫn ấm.' },
  { name: 'Ngọc Trâm · Gò Vấp', avatar: 5, rating: 5, date: '2026-11-24', dish: 'canh-chua-nam-bo', body: 'Mình thích nhất là đặt cơm tấm có kèm canh chua Nam Bộ nấu đúng vị bạc hà thơm và rau om. Trà đào thạch giòn cũng thanh, ít ngọt gắt.' },
]

// ---------------------------------------------------------------------------
// Giới thiệu thương hiệu

export const ABOUT = {
  title: 'Ăn Phúc, Uống Lộc, Sống Thọ từ năm 2005',
  lead: 'Từ quán cơm tấm đầu tiên tại Sài Gòn năm 2005 đến hệ thống hơn 40 chi nhánh khắp TP.HCM, Phúc Lộc Thọ giữ nguyên bếp nướng than hoa và nồi nước mắm kẹo pha mới mỗi ngày.',
  body: [
    'Mỗi sáng trước 6h, bếp từng chi nhánh nấu mẻ cơm tấm hạt nhỏ dẻo tơi, xắt đồ chua củ cải cà rốt và nhóm bếp than để nướng sườn cốt lết theo từng khung giờ khách gọi. Nhờ vậy thịt luôn nóng cạnh và giữ được nước ngọt tự nhiên thay vì nướng sẵn rồi hâm lại.',
    'Khi đặt mang đi, cơm, đồ ăn mặn, canh nóng và nước mắm kẹo được đóng tách ngăn trong hộp giữ nhiệt kín nắp. Dù bạn đặt cơm trưa cho cả phòng ở Quận 3 hay ghé lấy nhanh tại Gò Vấp, chất lượng đĩa cơm vẫn đồng đều như ngồi tại quán.',
  ],
  values: [
    { title: 'Nướng than theo ca mỗi ngày', body: 'Sườn cốt lết, sườn que và ba rọi ướp đúng giờ rồi nướng trên bếp than hoa, không hâm lại đồ cũ.' },
    { title: 'Đóng hộp giữ nhiệt tách ngăn', body: 'Cơm nóng, canh nóng, đồ chua và nước mắm kẹo để riêng để hạt cơm tơi ráo khi tới tay khách.' },
    { title: '40+ chi nhánh khắp TP.HCM', body: 'Phủ rộng từ Quận 3, Quận 7, Quận 10 đến Phú Nhuận, Bình Thạnh, Gò Vấp để rút ngắn quãng đường giao.' },
  ],
  contactTopics: ['Hỗ trợ đơn hàng đã đặt', 'Đặt cơm văn phòng / số lượng lớn', 'Góp ý chất lượng món & chi nhánh', 'Hợp tác kinh doanh'],
}

export const NAV = [
  { to: '/', label: 'Trang chủ' },
  { to: '/menu', label: 'Thực đơn' },
  { to: '/offers', label: 'Ưu đãi' },
  { to: '/reviews', label: 'Đánh giá' },
  { to: '/about', label: 'Về chúng tôi' },
]

export const FOOTER = {
  blurb: 'Hệ thống 40+ chi nhánh Cơm Tấm Phúc Lộc Thọ tại TP.HCM — Ăn Phúc, Uống Lộc, Sống Thọ. Đặt món trực tuyến giao nóng trong 25–35 phút.',
  columns: [
    {
      title: 'Đặt món nhanh',
      links: [
        { to: '/menu', label: 'Toàn bộ thực đơn' },
        { to: '/menu?category=combo-tiet-kiem', label: 'Combo cơm canh nước' },
        { to: '/offers', label: 'Mã giảm giá & Flash Deal' },
        { to: '/orders', label: 'Theo dõi đơn hàng' },
      ],
    },
    {
      title: 'Phúc Lộc Thọ',
      links: [
        { to: '/about', label: 'Câu chuyện & chi nhánh' },
        { to: '/reviews', label: 'Đánh giá thực khách' },
        { to: '/about#contact', label: 'Đặt cơm văn phòng' },
      ],
    },
    {
      title: 'Chi nhánh tiêu biểu',
      links: [
        { to: '/about#branches', label: '538 Nguyễn Thị Minh Khai, Q.3' },
        { to: '/about#branches', label: '223 Nguyễn Thị Thập, Q.7' },
        { to: '/about#branches', label: '54 Nguyễn Văn Trỗi, Phú Nhuận' },
        { to: '/about#branches', label: 'Xem tất cả 6 chi nhánh →' },
      ],
    },
  ],
  newsletter: { title: 'Nhận mã giảm cơm trưa', body: 'Gửi mỗi tuần một lần các mã ưu đãi COMTRUA15, FREESHIPPLT và combo mới tại chi nhánh gần bạn.' },
}
