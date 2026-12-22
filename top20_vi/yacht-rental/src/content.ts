// Toàn bộ dữ liệu và nội dung của Sóng Xanh Du Thuyền.
import { addDays, today } from './shared/dates'

export const site = {
  name: 'Sóng Xanh Du Thuyền',
  short: 'Sóng Xanh',
  tagline: 'Cho thuê du thuyền riêng tại 6 vịnh biển Việt Nam',
  email: 'charter@songxanh.demo.vn',
  phone: '0938 660 888',
  phoneHref: 'tel:+84938660888',
  address: [
    'Bến du thuyền Ana Marina Nha Trang',
    'Cảng Quốc tế Hạ Long · Marina Phú Quốc',
  ],
  hours: 'Điều phối viên trực mỗi ngày, 07:30 – 21:30 (GMT+7)',
}

/**
 * Bản đồ hình ảnh của đội tàu và 6 vịnh biển Việt Nam.
 * Giữ nguyên toàn bộ đường dẫn tệp trong `public/images/`.
 */
export const images = {
  hero: '/images/hero.webp',
  tern: '/images/yacht-tern.webp',
  motor: '/images/yacht-motor.webp',
  sail: '/images/yacht-sail.webp',
  cat: '/images/yacht-cat.webp',
  explorer: '/images/yacht-explorer.webp',
  sport: '/images/yacht-sport.webp',
  classic: '/images/yacht-classic.webp',
  flybridge: '/images/yacht-flybridge.webp',
  salon: '/images/salon.webp',
  cabin: '/images/cabin.webp',
  deck: '/images/deck.webp',
  conDao: '/images/dest-riviera.webp',
  haLong: '/images/dest-amalfi.webp',
  lanHa: '/images/dest-cyclades.webp',
  ninhVan: '/images/dest-croatia.webp',
  vinhHy: '/images/dest-gulf.webp',
  phuQuoc: '/images/dest-caribbean.webp',
} as const
export type ImageKey = keyof typeof images

export const nav = {
  left: [
    { label: 'Về chúng tôi', to: '/about' },
    { label: 'Dịch vụ', to: '/services' },
    { label: 'Hải trình', to: '/destinations' },
  ],
  right: [{ label: 'Đội tàu', to: '/collection' }],
  trips: { label: 'Chuyến đi', to: '/trips' },
  cta: { label: 'Liên hệ', to: '/contact' },
}

export const yachtTypes = [
  'Du thuyền động cơ',
  'Du thuyền buồm',
  'Du thuyền hai thân',
  'Du thuyền thám hiểm',
  'Du thuyền thể thao',
  'Du thuyền cổ điển',
] as const
export type YachtType = (typeof yachtTypes)[number]

export const priceRanges = [
  { id: 'any', label: 'Mọi mức giá', min: 0, max: Infinity },
  { id: 'u45', label: 'Dưới 45 triệu/ngày', min: 0, max: 45_000_000 },
  { id: '45-75', label: '45 – 75 triệu/ngày', min: 45_000_000, max: 75_000_000 },
  { id: '75-115', label: '75 – 115 triệu/ngày', min: 75_000_000, max: 115_000_000 },
  { id: '115', label: 'Từ 115 triệu/ngày', min: 115_000_000, max: Infinity },
] as const

export const lengthRanges = [
  { id: 'any', label: 'Mọi chiều dài', min: 0, max: Infinity },
  { id: 'u30', label: 'Dưới 30 m', min: 0, max: 30 },
  { id: '30-40', label: '30 – 40 m', min: 30, max: 40 },
  { id: '40', label: 'Từ 40 m trở lên', min: 40, max: Infinity },
] as const

export const sorts = [
  { id: 'recommended', label: 'Đề xuất' },
  { id: 'price-asc', label: 'Giá thấp đến cao' },
  { id: 'price-desc', label: 'Giá cao đến thấp' },
  { id: 'length', label: 'Chiều dài lớn nhất' },
  { id: 'newest', label: 'Tàu mới đóng' },
] as const

export const features = [
  'Bể sục Jacuzzi',
  'Đồ chơi mặt nước & SUP',
  'Cân bằng chống lắc khi neo',
  'Câu mực đêm',
  'Sàn bơi mở rộng',
  'Wi-Fi vệ tinh Starlink',
  'Nhận thú cưng',
] as const

export type Destination = {
  slug: string
  name: string
  label: string
  country: string
  image: ImageKey
  season: string
  water: string
  bestFor: string
  blurb: string
  intro: string
  ports: string[]
  highlights: { title: string; text: string }[]
  itinerary: { day: number; title: string; text: string; nm: number }[]
}

export const destinations: Destination[] = [
  {
    slug: 'ha-long',
    name: 'Vịnh Hạ Long',
    label: 'Quảng Ninh, Vịnh Hạ Long',
    country: 'Quảng Ninh',
    image: 'haLong',
    season: 'Tháng 4 đến tháng 10',
    water: '26 °C vào mùa hè',
    bestFor: 'Ngủ đêm giữa vịnh, tiệc gia đình & doanh nghiệp',
    blurb: 'Hàng nghìn núi đá vôi chắn gió tạo mặt vịnh phẳng lặng quanh năm, thuận lợi neo đêm ở vùng lõi ít tàu khách.',
    intro:
      'Đi tàu riêng ở Hạ Long khác hẳn tuyến tàu ghép 4 tiếng. Thuyền trưởng chạy thẳng ra rìa vịnh Bái Tử Long và bãi Soi Sim sau 16h, khi tàu ngày đã quay về bến, giữ trọn khoảng nước yên tĩnh để bơi và đốt bếp nướng hải sản.',
    ports: ['Cảng Quốc tế Hạ Long', 'Bến tàu Tuần Châu'],
    highlights: [
      { title: 'Vùng neo Bái Tử Long', text: 'Ít tàu du lịch qua lại, mặt nước lặng từ chiều muộn đến sáng hôm sau.' },
      { title: 'Hang Sửng Sốt & bãi Ti Tốp sớm', text: 'Cập xuồng cao su từ 7h00 trước giờ cao điểm tàu ngày.' },
      { title: 'Làng chài Vung Viêng', text: 'Mua trực tiếp mực ống, ghẹ xanh và tu hài tươi tại bè để đầu bếp xử lý ngay trên boong.' },
    ],
    itinerary: [
      { day: 1, title: 'Cảng Quốc tế Hạ Long — Bãi Soi Sim', text: 'Nhận tàu lúc 12h00, ăn trưa giữa vịnh, chèo SUP quanh chân đảo và tiệc BBQ hoàng hôn.', nm: 11 },
      { day: 2, title: 'Hang Sáng Tối — Làng chài Vung Viêng', text: 'Chèo kayak xuyên vòm đá lúc con nước ròng, câu mực đêm dưới đèn cao áp sau bữa tối.', nm: 16 },
      { day: 3, title: 'Vịnh Bái Tử Long — Đảo Cống Đỏ', text: 'Tắm biển tại bãi cát hoang, thưởng trà chiều trên boong thượng rồi neo đêm khuất gió.', nm: 19 },
      { day: 4, title: 'Hang Trống — Quay về bến', text: 'Ăn sáng trên boong khi sương sớm tan, chạy nhẹ về Cảng Quốc tế Hạ Long trước 11h00.', nm: 15 },
    ],
  },
  {
    slug: 'phu-quoc',
    name: 'Đảo Ngọc Phú Quốc',
    label: 'Kiên Giang, Phú Quốc',
    country: 'Kiên Giang',
    image: 'phuQuoc',
    season: 'Tháng 11 đến tháng 5',
    water: '28 °C suốt mùa khô',
    bestFor: 'Lặn ngắm san hô, câu mực đêm, cầu hôn hoàng hôn',
    blurb: 'Mùa gió chướng mặt biển phía Nam đảo phẳng như gương, di chuyển nhanh giữa quần đảo An Thới và Hòn Mây Rút.',
    intro:
      'Từ tháng 11 đến tháng 5, nước biển An Thới trong nhìn rõ đáy ở độ sâu 6–8 mét. Du thuyền hai thân mớn nước nông tiến sát bãi cát trắng Hòn Móng Tay, tối neo vùng khuất gió thả cần câu mực và ngắm hoàng hôn phía tây.',
    ports: ['Marina Phú Quốc', 'Cảng An Thới'],
    highlights: [
      { title: 'Hòn Mây Rút Ngoài & Hòn Gầm Ghì', text: 'Rạn san hô tự nhiên sát bờ, phù hợp lặn ống thở cho cả trẻ nhỏ.' },
      { title: 'Hoàng hôn mũi Dinh Cậu nhìn từ biển', text: 'Thả neo hướng tây lúc 17h15, phục vụ set cocktail lạnh và nhạc acoustic trên boong.' },
      { title: 'Câu mực đêm vịnh An Thới', text: 'Thủy thủ đoàn bật đèn dụ mực từ 20h00, hấp gừng hoặc nướng sa tế ngay tại chỗ.' },
    ],
    itinerary: [
      { day: 1, title: 'Marina Phú Quốc — Hòn Móng Tay', text: 'Xuất bến 10h00, ăn trưa hải sản tươi sống, tắm biển và chèo SUP đến hoàng hôn.', nm: 14 },
      { day: 2, title: 'Hòn Gầm Ghì — Hòn Mây Rút', text: 'Lặn bình khí ngắm san hô buổi sáng, tiệc BBQ trên bãi cát buổi chiều, câu mực đêm.', nm: 9 },
      { day: 3, title: 'Hòn Thơm — Bãi Kem', text: 'Chơi mô tô nước và e-foil ở khoảng nước rộng, ăn tối trên boong lộng gió.', nm: 12 },
      { day: 4, title: 'Vịnh Bãi Sao — Về Marina Phú Quốc', text: 'Bơi sáng sớm ở Bãi Sao rồi chạy êm về bến trước 12h00.', nm: 16 },
    ],
  },
  {
    slug: 'ninh-van',
    name: 'Vịnh Ninh Vân — Nha Trang',
    label: 'Khánh Hòa, Nha Trang',
    country: 'Khánh Hòa',
    image: 'ninhVan',
    season: 'Tháng 2 đến tháng 9',
    water: '27 °C vào tháng 6',
    bestFor: 'Tiệc công ty, thể thao biển, nghỉ dưỡng kín đáo',
    blurb: 'Nước xanh ngọc tầm nhìn 15 mét, vách đá bán đảo Hòn Hèo che chắn sóng lớn và bến du thuyền quốc tế ngay nội đô.',
    intro:
      'Xuất phát từ Ana Marina Nha Trang chỉ mất 45 phút chạy tàu là sang tới vịnh Ninh Vân — khu vực gần như tách biệt đường bộ. Thủy thủ đoàn chọn điểm neo theo hướng gió nồm mỗi sáng để boong tàu luôn êm khi dùng bữa.',
    ports: ['Bến du thuyền Ana Marina Nha Trang', 'Cảng Vĩnh Trường'],
    highlights: [
      { title: 'Bán đảo Ninh Vân', text: 'Bờ đá granite và bãi cát vắng, chỉ tiếp cận thuận tiện bằng đường thủy.' },
      { title: 'Hòn Mun & Hòn Tằm', text: 'Khu bảo tồn sinh vật biển nhiều đàn cá rạn, lý tưởng cho buổi lặn sáng.' },
      { title: 'Vịnh Đầm Bấy', text: 'Hồ nước mặn kín gió nằm cuối đảo Hòn Tre, êm tuyệt đối để tổ chức tiệc tối trên boong.' },
    ],
    itinerary: [
      { day: 1, title: 'Ana Marina — Hòn Mun — Đầm Bấy', text: 'Rời bến 9h30, lặn ống thở gần Hòn Mun, về neo đêm tại Đầm Bấy mở tiệc BBQ tôm hùm.', nm: 13 },
      { day: 2, title: 'Vịnh Ninh Vân', text: 'Vượt eo biển buổi sáng khi sóng êm, chèo SUP sát ghềnh đá và thư giãn spa trên tàu.', nm: 18 },
      { day: 3, title: 'Vịnh Vân Phong — Đảo Điệp Sơn', text: 'Hải trình dài lên phía bắc khám phá con đường cát nổi theo lịch thủy triều.', nm: 28 },
      { day: 4, title: 'Hòn Miễu — Ana Marina', text: 'Bơi sáng, cà phê trên boong thượng rồi cập bến Ana Marina lúc 11h30.', nm: 24 },
    ],
  },
  {
    slug: 'lan-ha',
    name: 'Vịnh Lan Hạ — Cát Bà',
    label: 'Hải Phòng, Cát Bà',
    country: 'Hải Phòng',
    image: 'lanHa',
    season: 'Tháng 4 đến tháng 10',
    water: '26 °C vào tháng 7',
    bestFor: 'Du thuyền buồm, chèo SUP xuyên hang, nhóm bạn',
    blurb: 'Hơn 300 đảo đá vôi xanh rì và hàng chục bãi cát nhỏ chỉ lộ ra khi triều rút, thoáng đãng hơn hẳn tuyến trung tâm.',
    intro:
      'Lan Hạ có mật độ tàu thấp và nhiều eo biển đủ sâu cho du thuyền buồm giương cánh đón gió đông nam. Buổi sáng bạn chèo SUP qua hang Sáng Tối khi nước rút, buổi chiều thả neo cạnh bãi Ba Trái Đào không một bóng tàu ghép.',
    ports: ['Cảng Cái Bèo — Cát Bà', 'Bến Phà Gót'],
    highlights: [
      { title: 'Bãi tắm Ba Trái Đào', text: 'Ba bãi cát ôm chân núi đá, lộ rõ nhất trong khoảng 3 tiếng lúc nước ròng.' },
      { title: 'Áng Vẹm & khu vực Trà Báu', text: 'Lòng chảo nước xanh ngăn ngắt, không có sóng lớn ngay cả khi gió ngoài khơi mạnh.' },
      { title: 'Làng chài Việt Hải', text: 'Đạp xe 5 km xuyên rừng quốc gia Cát Bà rồi quay lại tàu ăn trưa.' },
    ],
    itinerary: [
      { day: 1, title: 'Cảng Cái Bèo — Khu vực Trà Báu', text: 'Lên tàu 12h00, giương buồm chạy dọc dãy đảo đá, bơi chiều và thưởng thức cocktail trên boong.', nm: 9 },
      { day: 2, title: 'Ba Trái Đào — Làng Việt Hải', text: 'Tắm bãi cát theo giờ triều rút buổi sáng, chiều vào bến Việt Hải đạp xe xuyên rừng.', nm: 14 },
      { day: 3, title: 'Hang Sáng Tối — Đảo Nam Cát', text: 'Chèo kayak qua vòm hang đá vôi, tiệc tối BBQ hải sản Cát Bà và câu mực đêm.', nm: 11 },
      { day: 4, title: 'Vịnh Cái Bèo — Trả tàu', text: 'Ăn sáng nóng với phở bò và trái cây, cập bến Cái Bèo lúc 11h00.', nm: 8 },
    ],
  },
  {
    slug: 'vinh-hy',
    name: 'Vịnh Vĩnh Hy',
    label: 'Ninh Thuận, Vịnh Vĩnh Hy',
    country: 'Ninh Thuận',
    image: 'vinhHy',
    season: 'Tháng 2 đến tháng 9',
    water: '27 °C quanh mùa nắng',
    bestFor: 'Chạy tàu thể thao tốc độ cao, gói nửa ngày, lặn san hô',
    blurb: 'Một bên là núi Chúa khô ráo quanh năm, một bên là vịnh sâu nước xanh thẫm với ghềnh đá Hang Rái và bãi Chuối hoang sơ.',
    intro:
      'Ninh Thuận có số ngày nắng cao nhất miền Trung nên lịch ra khơi ở Vĩnh Hy rất hiếm khi phải hoãn vì mưa. Tàu thể thao chạy 20 phút là tới Bãi Hỏm hoặc đảo Bình Hưng, phù hợp cả gói nửa ngày 4 tiếng lẫn hải trình 2 ngày 1 đêm.',
    ports: ['Cảng Vĩnh Hy', 'Bến Bãi Kinh — Bình Hưng'],
    highlights: [
      { title: 'Bãi Chuối & Bãi Thùng', text: 'Bờ cát mịn nước trong vắt, hoàn toàn không có đường ô tô xuống bãi.' },
      { title: 'Vách đá Hang Rái nhìn từ biển', text: 'Cận cảnh tầng san hô cổ và thềm đá tự nhiên từ khoảng cách an toàn trên boong.' },
      { title: 'Lồng bè tôm hùm Bình Hưng', text: 'Chọn tôm hùm xanh, cầu gai và ốc mặt trăng tươi sống cho bữa BBQ trưa.' },
    ],
    itinerary: [
      { day: 1, title: 'Cảng Vĩnh Hy — Bãi Hỏm — Bình Hưng', text: 'Chạy tốc độ cao dọc chân núi Chúa, lặn ngắm san hô và dùng tiệc tôm hùm trên boong.', nm: 12 },
      { day: 2, title: 'Bãi Chuối — Hang Rái', text: 'Chèo SUP buổi sáng ở Bãi Chuối, chiều quay mũi qua Hang Rái đón hoàng hôn rồi về bến.', nm: 14 },
      { day: 3, title: 'Bình Lập — Vịnh Cam Ranh', text: 'Mở rộng hải trình ra vịnh Cam Ranh, bơi ở Bãi Ngang trước khi trả tàu.', nm: 22 },
    ],
  },
  {
    slug: 'con-dao',
    name: 'Côn Đảo',
    label: 'Bà Rịa – Vũng Tàu, Côn Đảo',
    country: 'Bà Rịa – Vũng Tàu',
    image: 'conDao',
    season: 'Tháng 3 đến tháng 9',
    water: '28 °C vào mùa biển êm',
    bestFor: 'Hải trình biển xa, lặn sâu, nhóm khách kín tiếng',
    blurb: 'Quần đảo 16 hòn ngoài khơi với rạn san hô nguyên sơ bậc nhất Việt Nam, thích hợp cho hải trình 3–5 ngày riêng tư.',
    intro:
      'Côn Đảo là vùng biển dành cho tàu thân thép và du thuyền tầm xa. Từ tháng 3 đến tháng 9, vịnh Côn Sơn êm ả giúp tàu dễ dàng cập Hòn Bảy Cạnh, Hòn Cau và Hòn Tài; còn mùa gió đông bắc thuyền trưởng chuyển sang bờ tây Bãi Đầm Trầu khuất sóng.',
    ports: ['Cảng Bến Đầm', 'Cầu tàu 914 — Côn Sơn'],
    highlights: [
      { title: 'Hòn Bảy Cạnh & Hòn Cau', text: 'Khu bảo tồn rùa biển xanh và thảm san hô còn giữ mật độ cá dày đặc.' },
      { title: 'Bãi Nhát & Đỉnh Tình Yêu', text: 'Bãi đá cuội chỉ hiện ra vài giờ mỗi ngày theo con nước thủy triều.' },
      { title: 'Lặn bình khí Hòn Tài', text: 'Tầm nhìn dưới nước mùa hè đạt 15–20 mét, có thể gặp rùa biển và cá đuối.' },
    ],
    itinerary: [
      { day: 1, title: 'Cảng Bến Đầm — Vịnh Côn Sơn', text: 'Lên tàu buổi trưa, chạy dọc mũi Cá Mập, bơi chiều tại Hòn Bà và ăn tối trên boong.', nm: 10 },
      { day: 2, title: 'Hòn Bảy Cạnh — Rừng ngập mặn', text: 'Lặn sáng tại rạn san hô phía đông, chiều thăm trạm kiểm lâm bảo tồn rùa biển.', nm: 14 },
      { day: 3, title: 'Hòn Cau — Bãi Đầm Trầu', text: 'Tắm biển ở Hòn Cau, chiều sang bờ tây ngắm hoàng hôn và câu mực đêm.', nm: 22 },
      { day: 4, title: 'Hòn Tre Lớn — Cảng Bến Đầm', text: 'Lặn ống thở sáng sớm, dùng bữa trưa nhẹ rồi cập cảng Bến Đầm trả tàu.', nm: 16 },
    ],
  },
]

export type Yacht = {
  slug: string
  name: string
  type: YachtType
  destination: string
  length: number
  guests: number
  cabins: number
  crew: number
  builder: string
  year: number
  refit?: number
  cruise: number
  max: number
  beam: number
  daily: number
  halfDay?: number
  minNights: number
  rating: number
  reviews: number
  image: ImageKey
  gallery: ImageKey[]
  tagline: string
  description: string[]
  features: (typeof features)[number][]
  amenities: string[]
  toys: string[]
  captain: string
  crewList: { role: string; name: string; note: string }[]
  /** Các đêm đã có lịch, tính theo [số ngày kể từ hôm nay, số đêm]. */
  booked: [number, number][]
}

export const yachts: Yacht[] = [
  {
    slug: 'hai-au-bac',
    name: 'Hải Âu Bạc',
    type: 'Du thuyền động cơ',
    destination: 'ha-long',
    length: 42,
    guests: 12,
    cabins: 6,
    crew: 9,
    builder: 'Xưởng đóng tàu Sanlorenzo',
    year: 2022,
    cruise: 14,
    max: 18,
    beam: 8.4,
    daily: 125_000_000,
    halfDay: 68_000_000,
    minNights: 1,
    rating: 4.9,
    reviews: 38,
    image: 'tern',
    gallery: ['tern', 'salon', 'cabin', 'deck'],
    tagline: 'Du thuyền 3 tầng boong chạy êm cho hải trình Hạ Long — Bái Tử Long',
    description: [
      'Hải Âu Bạc dài 42 mét với 6 cabin ngủ đêm cho tối đa 12 khách (nhận tới 24 khách nếu tổ chức tiệc ngày). Bộ cân bằng thủy lực khi neo giúp bàn tiệc tối trên boong sau giữ thăng bằng ngay cả lúc tàu lớn chạy ngang vịnh.',
      'Thuyền trưởng Nguyễn Văn Hùng đã có 18 năm chạy tuyến Hạ Long – Bái Tử Long, nắm rõ lịch con nước vào các áng khuất gió. Bếp trưởng lên thực đơn trực tiếp từ bè hải sản Vung Viêng mỗi sáng.',
    ],
    features: ['Bể sục Jacuzzi', 'Đồ chơi mặt nước & SUP', 'Cân bằng chống lắc khi neo', 'Câu mực đêm', 'Sàn bơi mở rộng', 'Wi-Fi vệ tinh Starlink'],
    amenities: ['Bể sục Jacuzzi trên boong thượng', 'Sàn bơi mở rộng sát mặt nước', 'Phòng khách trình chiếu phim', 'Bàn tiệc BBQ ngoài trời 12 chỗ', 'Quầy rượu vang ướp lạnh', 'Wi-Fi vệ tinh Starlink'],
    toys: ['Hai mô tô nước Jet Ski', '4 ván chèo SUP', '2 kayak đôi xuyên hang', 'Bộ cần câu mực & đèn cao áp', 'Bộ lặn ống thở', 'Xuồng cao su 7 m đưa đón bãi cát'],
    captain: 'Thuyền trưởng Nguyễn Văn Hùng',
    crewList: [
      { role: 'Thuyền trưởng', name: 'Nguyễn Văn Hùng', note: '18 năm chạy tuyến Hạ Long – Bái Tử Long' },
      { role: 'Bếp trưởng', name: 'Trần Hoàng Long', note: 'Chuyên hải sản nướng than hoa & thực đơn Âu – Á' },
      { role: 'Quản gia trưởng', name: 'Lê Thu Hà', note: 'Điều phối tiệc doanh nghiệp & set cocktail' },
    ],
    booked: [[3, 3], [19, 4], [32, 5], [48, 3]],
  },
  {
    slug: 'hoang-hon-vinh',
    name: 'Hoàng Hôn Vịnh',
    type: 'Du thuyền động cơ',
    destination: 'ninh-van',
    length: 35,
    guests: 10,
    cabins: 5,
    crew: 7,
    builder: 'Xưởng đóng tàu Azimut',
    year: 2021,
    cruise: 13,
    max: 17,
    beam: 7.6,
    daily: 86_000_000,
    halfDay: 48_000_000,
    minNights: 1,
    rating: 4.8,
    reviews: 52,
    image: 'motor',
    gallery: ['motor', 'salon', 'cabin', 'deck'],
    tagline: 'Boong thượng rộng thoáng cho tiệc hoàng hôn vịnh Ninh Vân — Nha Trang',
    description: [
      'Đậu cố định tại Bến du thuyền Ana Marina Nha Trang, Hoàng Hôn Vịnh mất 45 phút chạy máy để đưa đoàn vào vịnh Ninh Vân hoặc Đầm Bấy. Boong thượng bố trí sẵn quầy bar, bếp nướng BBQ và ghế nằm phơi nắng cho 10 khách.',
      'Năm cabin đều có phòng tắm riêng, trong đó phòng chủ nằm trọn chiều ngang tầng chính. Thủy thủ đoàn có kinh nghiệm tổ chức tiệc sinh nhật, kỷ niệm ngày cưới và buổi tiếp khách đối tác ngoài khơi.',
    ],
    features: ['Bể sục Jacuzzi', 'Đồ chơi mặt nước & SUP', 'Câu mực đêm', 'Sàn bơi mở rộng', 'Wi-Fi vệ tinh Starlink'],
    amenities: ['Bể sục và quầy cocktail boong thượng', 'Cabin chủ tầng chính toàn bề ngang', 'Sàn bơi hạ thủy lực', 'Dàn âm thanh ngoài trời', 'Wi-Fi vệ tinh Starlink'],
    toys: ['Mô tô nước Jet Ski', '4 ván chèo SUP', 'Phao nổi khổng lồ', 'Bộ câu mực đêm', 'Bộ kính lặn & chân vịt'],
    captain: 'Thuyền trưởng Trần Quốc Bảo',
    crewList: [
      { role: 'Thuyền trưởng', name: 'Trần Quốc Bảo', note: '14 năm tuyến vịnh Nha Trang – Vân Phong' },
      { role: 'Bếp trưởng', name: 'Võ Minh Quân', note: 'Hải sản Nha Trang, tôm hùm nướng bơ tỏi' },
      { role: 'Quản gia trưởng', name: 'Nguyễn Ngọc Ánh', note: 'Chuyên tổ chức tiệc cầu hôn & sự kiện' },
    ],
    booked: [[4, 3], [21, 4], [38, 4]],
  },
  {
    slug: 'nam-du-ii',
    name: 'Nam Du II',
    type: 'Du thuyền hai thân',
    destination: 'phu-quoc',
    length: 24,
    guests: 10,
    cabins: 5,
    crew: 4,
    builder: 'Xưởng đóng tàu Sunreef',
    year: 2023,
    cruise: 10,
    max: 14,
    beam: 11.2,
    daily: 46_000_000,
    halfDay: 26_000_000,
    minNights: 1,
    rating: 4.9,
    reviews: 27,
    image: 'cat',
    gallery: ['cat', 'salon', 'cabin', 'deck'],
    tagline: 'Hai thân rộng 11,2 m chống say sóng, áp sát bãi cạn An Thới',
    description: [
      'Nam Du II có mớn nước chỉ 1,1 mét nên thả neo được sát bãi cát Hòn Móng Tay và Hòn Mây Rút — nơi tàu một thân phải dừng ngoài xa. Kết cấu hai thân rộng giúp gia đình có người lớn tuổi và trẻ nhỏ di chuyển thoải mái, rất ít say sóng.',
      'Lưới nằm mũi tàu đón gió biển cả ngày, tầng cầu lái trên có quầy pha chế cocktail hoàng hôn, bếp nướng hải sản và mái che nắng toàn phần.',
    ],
    features: ['Đồ chơi mặt nước & SUP', 'Câu mực đêm', 'Wi-Fi vệ tinh Starlink', 'Nhận thú cưng'],
    amenities: ['Lưới phơi nắng mũi tàu rộng 22 m²', 'Quầy bar & bếp nướng BBQ tầng trên', '5 cabin khép kín máy lạnh độc lập', 'Sàn bơi thủy lực phía lái'],
    toys: ['4 ván chèo SUP', '2 kayak trong suốt', 'Bộ lặn bình khí cho 4 khách', 'Bộ câu mực đêm & câu cá đáy', 'Kính lặn ống thở đủ cỡ'],
    captain: 'Thuyền trưởng Lê Minh Tuấn',
    crewList: [
      { role: 'Thuyền trưởng', name: 'Lê Minh Tuấn', note: 'Chứng chỉ lặn PADI, 12 năm tại Phú Quốc' },
      { role: 'Bếp trưởng', name: 'Phan Thanh Hậu', note: 'Gỏi cá trích, mực câu đêm & BBQ hải sản' },
    ],
    booked: [[7, 4], [24, 5], [43, 4]],
  },
  {
    slug: 'con-son-vien-duong',
    name: 'Côn Sơn Viễn Dương',
    type: 'Du thuyền thám hiểm',
    destination: 'con-dao',
    length: 50,
    guests: 12,
    cabins: 6,
    crew: 11,
    builder: 'Xưởng đóng tàu Damen',
    year: 2021,
    cruise: 12,
    max: 15,
    beam: 9.8,
    daily: 165_000_000,
    minNights: 2,
    rating: 5.0,
    reviews: 14,
    image: 'explorer',
    gallery: ['explorer', 'salon', 'cabin', 'deck'],
    tagline: 'Thân thép tầm xa cho hải trình biển khơi Côn Đảo — Phú Quý',
    description: [
      'Côn Sơn Viễn Dương đóng theo chuẩn tàu viễn dương với tầm hoạt động hơn 3.500 hải lý, trang bị trạm nạp bình khí lặn, xuồng kín 9 mét và sàn đỗ trực thăng. Tàu giữ ổn định tốt khi vượt sóng mở ngoài khơi Côn Đảo.',
      'Đoàn 11 thủy thủ phục vụ tối đa 12 khách ngủ đêm, đảm bảo lịch lặn Hòn Bảy Cạnh, câu cá biển sâu và bữa tối riêng tư trên boong diễn ra đúng giờ.',
    ],
    features: ['Bể sục Jacuzzi', 'Đồ chơi mặt nước & SUP', 'Cân bằng chống lắc khi neo', 'Câu mực đêm', 'Sàn bơi mở rộng', 'Wi-Fi vệ tinh Starlink'],
    amenities: ['Sàn đỗ trực thăng chuẩn kỹ thuật', 'Trạm nạp bình khí lặn riêng', 'Phòng massage trên tàu', 'Phòng quan sát toàn cảnh mũi tàu', 'Sàn bơi mở rộng'],
    toys: ['Xuồng cao tốc cabin kín 9 m', 'Hai mô tô nước Jet Ski', 'Bộ lặn bình khí cho 8 khách', 'Ván lướt điện E-foil', '4 ván chèo SUP & kayak', 'Cần câu cá lớn ngoài khơi'],
    captain: 'Thuyền trưởng Phạm Hoàng Nam',
    crewList: [
      { role: 'Thuyền trưởng', name: 'Phạm Hoàng Nam', note: 'Thuyền trưởng hạng nhất, chuyên tuyến biển xa' },
      { role: 'Bếp trưởng', name: 'Ngô Thị Kim Dung', note: 'Thực đơn hải sản Côn Đảo & tiệc fine-dining' },
      { role: 'Hướng dẫn lặn', name: 'Đặng Văn Khoa', note: 'Chứng chỉ PADI Dive Master' },
    ],
    booked: [[2, 5], [16, 6], [34, 7]],
  },
  {
    slug: 'buom-trang-lan-ha',
    name: 'Buồm Trắng Lan Hạ',
    type: 'Du thuyền buồm',
    destination: 'lan-ha',
    length: 33,
    guests: 8,
    cabins: 4,
    crew: 5,
    builder: 'Xưởng đóng tàu Nautor Swan',
    year: 2019,
    refit: 2024,
    cruise: 10,
    max: 13,
    beam: 7.4,
    daily: 64_000_000,
    halfDay: 36_000_000,
    minNights: 1,
    rating: 4.8,
    reviews: 31,
    image: 'sail',
    gallery: ['sail', 'salon', 'cabin', 'deck'],
    tagline: 'Du thuyền buồm thân nhẹ chạy gió đông nam giữa vịnh Lan Hạ',
    description: [
      'Khi tắt máy kéo buồm ở rìa vịnh Lan Hạ, Buồm Trắng đạt tốc độ 10 hải lý/giờ trong không gian gần như chỉ còn tiếng nước rẽ mạn. Boong gỗ tếch phẳng rộng đặt bàn ăn trưa ngay giữa làn gió vịnh.',
      'Khoang dưới bố trí 4 cabin ốp gỗ sồi sáng cho 8 khách. Năm 2024 tàu vừa thay mới toàn bộ buồm sợi carbon và hệ thống điều hòa không khí êm cho giấc ngủ ban đêm.',
    ],
    features: ['Đồ chơi mặt nước & SUP', 'Câu mực đêm', 'Wi-Fi vệ tinh Starlink'],
    amenities: ['Boong gỗ tếch phẳng toàn chiều dài', 'Hai vô lăng lái đôi', 'Phòng khách ngập ánh sáng tự nhiên', '4 cabin khép kín'],
    toys: ['Xuồng máy đưa vào bãi Ba Trái Đào', '4 ván chèo SUP', 'Bộ lặn ống thở', 'Bộ câu mực đêm'],
    captain: 'Thuyền trưởng Vũ Đình Thắng',
    crewList: [
      { role: 'Thuyền trưởng', name: 'Vũ Đình Thắng', note: '20 năm điều khiển thuyền buồm vùng vịnh Bắc Bộ' },
      { role: 'Bếp trưởng', name: 'Hoàng Minh Đức', note: 'Hải sản Cát Bà, bún bề bề & BBQ boong tàu' },
    ],
    booked: [[5, 4], [20, 4], [33, 5]],
  },
  {
    slug: 'dong-duong-co-dien',
    name: 'Đông Dương Cổ Điển',
    type: 'Du thuyền cổ điển',
    destination: 'ha-long',
    length: 29,
    guests: 8,
    cabins: 4,
    crew: 5,
    builder: 'Xưởng đóng tàu Hải Phòng',
    year: 1998,
    refit: 2023,
    cruise: 9,
    max: 11,
    beam: 6.6,
    daily: 52_000_000,
    halfDay: 29_000_000,
    minNights: 1,
    rating: 4.9,
    reviews: 44,
    image: 'classic',
    gallery: ['classic', 'salon', 'cabin', 'deck'],
    tagline: 'Thân gỗ tếch & đồng thau phục dựng năm 2023 cho nhịp đi chậm ở Hạ Long',
    description: [
      'Đông Dương Cổ Điển được đóng mới lại toàn bộ sàn gỗ tếch, lan can đồng thau và khoang máy êm vào năm 2023. Tàu chạy chậm 9 hải lý/giờ để bạn ăn trưa thong thả và ngắm trọn vách đá Hạ Long mà không bị rung lắc.',
      'Bên ngoài giữ nét tàu gỗ truyền thống, bên trong là 4 cabin máy lạnh hiện đại. Rất hợp cho gia đình ba thế hệ hoặc nhóm khách chụp ảnh kỷ niệm.',
    ],
    features: ['Đồ chơi mặt nước & SUP', 'Câu mực đêm', 'Nhận thú cưng'],
    amenities: ['Phòng khách ốp gỗ gụ phục dựng', 'Bàn ăn boong sau có mái che nắng', '4 cabin máy lạnh riêng biệt', 'Giường phơi nắng boong mũi'],
    toys: ['Xuồng gỗ cổ điển có động cơ', '2 ván chèo SUP', 'Bộ câu mực đêm', 'Kính lặn ống thở'],
    captain: 'Thuyền trưởng Đỗ Quang Minh',
    crewList: [
      { role: 'Thuyền trưởng', name: 'Đỗ Quang Minh', note: 'Trực tiếp giám sát đợt phục dựng năm 2023' },
      { role: 'Bếp trưởng', name: 'Bùi Thị Lan', note: 'Món Việt truyền thống & chả mực giã tay' },
    ],
    booked: [[4, 3], [14, 4], [29, 4], [46, 4]],
  },
  {
    slug: 'tia-chop-bien',
    name: 'Tia Chớp Biển',
    type: 'Du thuyền thể thao',
    destination: 'vinh-hy',
    length: 27,
    guests: 8,
    cabins: 3,
    crew: 4,
    builder: 'Xưởng đóng tàu Riva',
    year: 2024,
    cruise: 24,
    max: 36,
    beam: 6.2,
    daily: 38_000_000,
    halfDay: 21_000_000,
    minNights: 1,
    rating: 4.7,
    reviews: 19,
    image: 'sport',
    gallery: ['sport', 'salon', 'cabin', 'deck'],
    tagline: 'Đạt 36 hải lý/giờ cho tuyến Vĩnh Hy — Bình Hưng — Cam Ranh trong ngày',
    description: [
      'Tia Chớp Biển dành cho những lịch trình gọn gàng: sáng lặn san hô Bãi Hỏm, trưa ăn tôm hùm Bình Hưng, chiều ngắm hoàng hôn Hang Rái rồi về bờ trước tối. Tàu nhận thuê linh hoạt cả gói nửa ngày 4 tiếng lẫn ngủ đêm.',
      'Thân tàu lướt sóng ngọt, nệm nằm rộng phía mũi và 3 cabin nghỉ trưa hoặc ngủ đêm tiện nghi cho nhóm tối đa 8 khách.',
    ],
    features: ['Đồ chơi mặt nước & SUP', 'Sàn bơi mở rộng', 'Wi-Fi vệ tinh Starlink'],
    amenities: ['Đệm nằm tắm nắng mũi tàu', 'Sàn bơi hạ thủy lực', '3 cabin nghỉ ngơi điều hòa', 'Mui cứng mở cửa sổ trời'],
    toys: ['Ván lướt điện E-foil', '2 ván chèo SUP', 'Bộ lặn ống thở', 'Phao kéo sau tàu'],
    captain: 'Thuyền trưởng Bùi Thanh Phong',
    crewList: [
      { role: 'Thuyền trưởng', name: 'Bùi Thanh Phong', note: 'Chuyên tàu tốc độ cao vùng biển Ninh Thuận' },
      { role: 'Tiếp viên & pha chế', name: 'Nguyễn Hữu Phước', note: 'Pha chế cocktail & hỗ trợ quay flycam' },
    ],
    booked: [[1, 2], [9, 3], [18, 3], [28, 4]],
  },
  {
    slug: 'anh-trang-phu-quoc',
    name: 'Ánh Trăng Phú Quốc',
    type: 'Du thuyền động cơ',
    destination: 'phu-quoc',
    length: 30,
    guests: 10,
    cabins: 5,
    crew: 6,
    builder: 'Xưởng đóng tàu Ferretti',
    year: 2020,
    refit: 2024,
    cruise: 12,
    max: 16,
    beam: 7.0,
    daily: 68_000_000,
    halfDay: 39_000_000,
    minNights: 1,
    rating: 4.8,
    reviews: 23,
    image: 'flybridge',
    gallery: ['flybridge', 'salon', 'cabin', 'deck'],
    tagline: 'Boong thượng mở rộng rãi cho tiệc công ty, sinh nhật và cầu hôn hoàng hôn',
    description: [
      'Ánh Trăng Phú Quốc có phòng khách tầng chính chứa tới 20 khách cho sự kiện trong ngày và boong sau mở thông ra mặt biển. Tàu trang bị sẵn dàn loa ngoài trời, đèn chiếu boong và khu bếp nướng BBQ riêng biệt.',
      'Thủy thủ đoàn quen chạy lịch tiệc công ty và lễ cầu hôn tại Phú Quốc, phối hợp chặt với ê-kíp flycam, hoa tươi và bartender theo đúng khung giờ mặt trời lặn.',
    ],
    features: ['Bể sục Jacuzzi', 'Đồ chơi mặt nước & SUP', 'Câu mực đêm', 'Wi-Fi vệ tinh Starlink'],
    amenities: ['Bể sục trên boong thượng', 'Phòng khách tổ chức tiệc cho 20 khách', 'Quầy cocktail boong sau', 'Hệ thống âm thanh ngoài trời'],
    toys: ['Mô tô nước Jet Ski', '3 ván chèo SUP', 'Bộ câu mực đêm & đèn dụ mực', 'Kính lặn ngắm san hô'],
    captain: 'Thuyền trưởng Huỳnh Tấn Đạt',
    crewList: [
      { role: 'Thuyền trưởng', name: 'Huỳnh Tấn Đạt', note: '11 mùa biển khô tại quần đảo An Thới' },
      { role: 'Bếp trưởng', name: 'Trương Mỹ Linh', note: 'Tiệc BBQ hải sản & canapé hoàng hôn' },
    ],
    booked: [[3, 2], [11, 4], [27, 4], [37, 5]],
  },
]

export const findYacht = (slug?: string) => yachts.find((y) => y.slug === slug)
export const findDestination = (slug?: string) => destinations.find((d) => d.slug === slug)

/** Danh sách các đêm đã có lịch của tàu theo định dạng `YYYY-MM-DD`. */
export function bookedNights(y: Yacht, from = today()) {
  const out = new Set<string>()
  for (const [start, len] of y.booked) for (let i = 0; i < len; i++) out.add(addDays(from, start + i))
  return out
}

export const home = {
  title: ['Thuê du thuyền riêng', 'giữa 6 vịnh biển Việt Nam'],
  lede: 'Tám chiếc du thuyền kèm thủy thủ đoàn bản địa, lịch trình linh hoạt theo con nước và gió mùa tại Hạ Long, Lan Hạ, Nha Trang, Vĩnh Hy, Phú Quốc và Côn Đảo.',
  primary: 'Xem đội tàu',
  secondary: 'Về chúng tôi',
  search: 'Tìm du thuyền',
  defaults: { location: 'ninh-van', type: 'Du thuyền động cơ', price: '75-115' },
  stats: [
    { value: '8', label: 'Du thuyền đã kiểm định trực tiếp tại bến' },
    { value: '6', label: 'Vịnh biển trải dọc Bắc – Trung – Nam' },
    { value: '4,8', label: 'Điểm đánh giá trung bình từ khách thuê' },
    { value: '24 giờ', label: 'Xác nhận lịch tàu và gửi hợp đồng thuê' },
  ],
  introEyebrow: 'Đội tàu tuyển chọn',
  introTitle: 'Những con tàu chúng tôi trực tiếp kiểm tra',
  introText: 'Sóng Xanh chỉ giữ 8 du thuyền đang vận hành ổn định nhất. Điều phối viên nắm rõ từng cabin, tay nghề bếp tàu và độ êm của vỏ tàu khi neo giữa vịnh.',
  destinationsEyebrow: 'Hải trình Việt Nam',
  destinationsTitle: 'Sáu vịnh biển, chọn đúng mùa êm',
  stepsEyebrow: 'Quy trình đặt tàu',
  stepsTitle: 'Từ lúc chọn tàu đến khi rời bến',
  steps: [
    { title: 'Chọn du thuyền', text: 'Lọc theo vịnh biển, ngày đi, số khách ngủ đêm và ngân sách VNĐ/ngày minh bạch.' },
    { title: 'Ghép dịch vụ trên boong', text: 'Chọn tiệc BBQ hải sản, set cocktail hoàng hôn, chèo SUP, câu mực đêm hoặc flycam quay phim.' },
    { title: 'Chốt lịch trong 24 giờ', text: 'Điều phối viên kiểm tra lịch trống tại bến, gửi báo giá chi tiết và hợp đồng thuê tàu.' },
    { title: 'Lên tàu đúng giờ con nước', text: 'Thủy thủ đoàn đón bạn ngay cầu cảng, chuẩn bị sẵn đồ uống lạnh và chạy theo tuyến đã chốt.' },
  ],
  quotesEyebrow: 'Phản hồi khách thuê',
  quotes: [
    { text: 'Bếp tàu mua mực và ghẹ tươi ngay làng chài Vung Viêng buổi chiều, nướng than hoa trên boong ăn nóng hổi. Cả nhà 10 người ai cũng khen.', by: 'Anh Minh & chị Thảo', where: 'Hải Âu Bạc, Vịnh Hạ Long' },
    { text: 'Sáng gió đông nam hơi mạnh nên thuyền trưởng chủ động đổi sang neo ở Đầm Bấy, mặt nước phẳng lặng cả ngày để công ty họp và chèo SUP.', by: 'Chị Phương Anh', where: 'Hoàng Hôn Vịnh, Ninh Vân — Nha Trang' },
    { text: 'Đặt gói cầu hôn hoàng hôn ở Phú Quốc trước đúng 5 ngày, ê-kíp flycam và set cocktail chuẩn bị gọn ghẽ không thiếu chi tiết nào.', by: 'Anh Hoàng Nam', where: 'Ánh Trăng Phú Quốc, Đảo Ngọc Phú Quốc' },
  ],
  ctaTitle: 'Chưa biết chọn vịnh hay cỡ tàu nào?',
  ctaText: 'Cho điều phối viên biết ngày dự kiến và số lượng khách. Trong vòng 24 giờ bạn sẽ nhận 3 phương án tàu phù hợp nhất kèm lịch trình theo mùa gió.',
  ctaButton: 'Trao đổi với điều phối viên',
}

export const extras = {
  crew: [
    { id: 'chef-plus', label: 'Đầu bếp hải sản chuyên biệt', text: 'Bếp trưởng 5 sao đi cùng đoàn, đi chợ sáng tại bến.', price: 4_500_000, unit: 'day' },
    { id: 'bartender', label: 'Bartender pha chế trên boong', text: 'Phục vụ set cocktail hoàng hôn và rượu vang ướp lạnh.', price: 3_200_000, unit: 'day' },
    { id: 'spa', label: 'Kỹ thuật viên spa trên tàu', text: 'Massage thư giãn tinh dầu sả chanh ngay tại cabin hoặc boong.', price: 2_800_000, unit: 'day' },
    { id: 'dive', label: 'Hướng dẫn viên lặn bình khí', text: 'Chứng chỉ PADI, kèm trực tiếp người mới lặn ngắm san hô.', price: 3_500_000, unit: 'day' },
    { id: 'nanny', label: 'Bảo mẫu trông trẻ trên tàu', text: 'Theo sát áo phao và trông giữ trẻ nhỏ trong suốt hải trình.', price: 2_200_000, unit: 'day' },
  ],
  toys: [
    { id: 'jetski', label: 'Mô tô nước Jet Ski bổ sung', text: 'Thêm một chiếc để cả nhóm chơi luân phiên không phải đợi.', price: 3_500_000, unit: 'day' },
    { id: 'sup', label: 'Bộ 4 ván chèo SUP & kayak', text: 'Chèo xuyên hang luồn Lan Hạ, vịnh Vĩnh Hy hoặc bãi cạn.', price: 1_500_000, unit: 'day' },
    { id: 'squid', label: 'Bộ câu mực đêm & đèn dụ mực', text: 'Cần câu, đèn cao áp và bếp hấp mực tươi tại boong sau.', price: 1_800_000, unit: 'day' },
    { id: 'efoil', label: 'Ván lướt điện E-foil', text: 'Ván cánh ngầm chạy điện êm trên mặt vịnh lặng.', price: 4_200_000, unit: 'day' },
  ],
  services: [
    { id: 'transfer', label: 'Xe Limousine sân bay – bến tàu', text: 'Đưa đón 2 chiều tại Cam Ranh, Vân Đồn hoặc Phú Quốc.', price: 2_800_000, unit: 'trip' },
    { id: 'sunset-set', label: 'Set cocktail hoàng hôn & hoa tươi', text: 'Vang nổ, hải sản khai vị và trang trí hoa tươi bàn tiệc.', price: 4_500_000, unit: 'trip' },
    { id: 'flycam', label: 'Flycam quay phim sự kiện / cầu hôn', text: 'Quay 4K flycam & máy ảnh, giao clip dựng sau 48 giờ.', price: 8_500_000, unit: 'trip' },
    { id: 'event-decor', label: 'Âm thanh & trang trí tiệc công ty', text: 'Loa ngoài trời, backdrop tối giản và bánh kem theo yêu cầu.', price: 6_500_000, unit: 'trip' },
  ],
  catering: [
    { id: 'chef', label: 'Tiệc BBQ hải sản tươi sống trên boong', text: 'Bữa sáng, bữa trưa và tiệc nướng hải sản tươi sống do bếp tàu chuẩn bị.', perGuestDay: 0 },
    { id: 'full', label: 'Trọn gói 3 bữa & quầy cocktail hoàng hôn', text: 'Đủ 3 bữa hải sản cao cấp (tôm hùm, cá bớp) kèm cocktail không giới hạn.', perGuestDay: 1_800_000 },
    { id: 'light', label: 'Chỉ bữa sáng & trái cây nhiệt đới', text: 'Dùng sáng trên tàu, bữa trưa và tối ghé nhà bè hoặc nhà hàng ven bờ.', perGuestDay: -800_000 },
  ],
} as const

export const occasions = [
  'Nghỉ dưỡng gia đình',
  'Cầu hôn hoặc kỷ niệm',
  'Sinh nhật',
  'Sự kiện công ty & tiếp đối tác',
  'Nhóm bạn cuối tuần',
  'Dịp khác',
] as const

export const countries = [
  'TP. Hồ Chí Minh',
  'Hà Nội',
  'Đà Nẵng',
  'Hải Phòng',
  'Khánh Hòa',
  'Quảng Ninh',
  'Tỉnh / thành khác tại Việt Nam',
  'Khách quốc tế',
] as const

export const booking = {
  steps: ['Hải trình', 'Dịch vụ boong', 'Thông tin khách', 'Xác nhận'],
  apaNote: 'Quỹ dự chi hành trình (APA 20%) dùng để thanh toán nhiên liệu chạy thực tế, đồ uống gọi thêm và phí bến cảng. Thuyền trưởng giữ đủ hóa đơn và hoàn lại toàn bộ phần còn dư khi kết thúc chuyến.',
  depositNote: 'Chưa thu phí ngay hôm nay. Điều phối viên xác nhận lịch tàu trong 24 giờ, sau đó đặt cọc 50% để giữ lịch.',
  sent: 'Đã gửi yêu cầu thuê du thuyền',
}

export const services = {
  eyebrow: 'Dịch vụ',
  title: 'Đủ mọi hạng mục cho một hải trình trọn vẹn',
  lede: 'Từ thuê trọn ngày ngủ đêm giữa vịnh đến gói nửa ngày 4 tiếng đón hoàng hôn, mọi khâu hậu cần đều do một điều phối viên phụ trách.',
  items: [
    {
      title: 'Thuê tàu ngủ đêm có thủy thủ đoàn',
      text: 'Hải trình 1 đến 5 đêm kèm thuyền trưởng, bếp trưởng và thủy thủ đoàn phục vụ riêng theo lịch của đoàn.',
      image: 'deck' as ImageKey,
      points: ['Lộ trình chỉnh linh hoạt theo con nước và gió mùa', 'Thực đơn BBQ hải sản chốt trước khi lên tàu', 'Một điều phối viên theo sát suốt chuyến'],
    },
    {
      title: 'Gói nửa ngày 4 tiếng & hoàng hôn',
      text: 'Xuất bến sáng tắm biển hoặc rời cảng lúc 15h00 đón hoàng hôn với set cocktail lạnh và chèo SUP.',
      image: 'sport' as ImageKey,
      points: ['Từ 21 triệu VNĐ / gói 4 tiếng', 'Sẵn ván SUP, kính lặn và loa ngoài trời', 'Chạy tại Hạ Long, Nha Trang, Vĩnh Hy, Phú Quốc'],
    },
    {
      title: 'Tiệc cầu hôn, sinh nhật & kỷ niệm',
      text: 'Trang trí hoa tươi tối giản trên boong, bánh kem, set cocktail hoàng hôn và ê-kíp flycam bắt trọn khoảnh khắc.',
      image: 'flybridge' as ImageKey,
      points: ['Hoa tươi, bánh kem và set cocktail', 'Ê-kíp flycam 4K giao phim trong 48 giờ', 'Neo tại góc vịnh vắng người theo giờ mặt trời lặn'],
    },
    {
      title: 'Sự kiện công ty & tiếp đãi đối tác',
      text: 'Họp chiến lược kín đáo, tiệc tri ân khách hàng hoặc ra mắt sản phẩm cho nhóm từ 10 đến 24 khách.',
      image: 'salon' as ImageKey,
      points: ['Phòng khách trình chiếu & Wi-Fi Starlink', 'Tiệc BBQ hải sản hoặc thực đơn Âu – Á theo yêu cầu', 'Hỗ trợ xuất hóa đơn VAT doanh nghiệp'],
    },
  ],
  ownersEyebrow: 'Dành cho chủ tàu',
  ownersTitle: 'Ký gửi du thuyền cùng Sóng Xanh',
  ownersText: 'Mỗi mùa biển chúng tôi chỉ nhận thêm 2–3 tàu đạt chuẩn kỹ thuật và đội ngũ thủy thủ ổn định. Gửi thông số tàu, kỹ thuật viên sẽ liên hệ hẹn kiểm tra trực tiếp tại bến trong vòng 5 ngày.',
  faqs: [
    {
      q: 'Giá thuê theo ngày đã bao gồm những gì?',
      a: 'Giá niêm yết đã gồm thuê trọn chiếc du thuyền riêng, thuyền trưởng, bếp trưởng, thủy thủ đoàn, bảo hiểm hành khách, tiệc BBQ hải sản cơ bản (với gói tiêu chuẩn) và đồ chơi mặt nước sẵn có trên tàu. Nhiên liệu vượt định mức, đồ uống gọi thêm và phí cảng phát sinh được tính từ quỹ APA 20%.',
    },
    {
      q: 'Quỹ dự chi hành trình (APA 20%) hoạt động ra sao?',
      a: 'Đây là khoản tạm ứng 20% giá thuê tàu để thuyền trưởng chủ động thanh toán nhiên liệu chạy thêm tuyến, phí cập bến riêng hoặc đồ uống đặc biệt khách yêu cầu. Cuối chuyến, thuyền trưởng đối chiếu hóa đơn thực tế và hoàn lại phần chưa sử dụng.',
    },
    {
      q: 'Có thể thuê gói nửa ngày 4 tiếng thay vì ngủ đêm không?',
      a: 'Có. Hầu hết đội tàu tại Hạ Long, Lan Hạ, Nha Trang, Vĩnh Hy và Phú Quốc đều có gói nửa ngày 4 tiếng (sáng 08h30–12h30 hoặc hoàng hôn 14h30–18h30), mức giá từ 21 đến 68 triệu VNĐ tùy cỡ tàu.',
    },
    {
      q: 'Nếu thời tiết biển xấu hoặc cảng vụ tạm dừng xuất bến thì sao?',
      a: 'Khi có gió lớn cục bộ, thuyền trưởng sẽ chuyển tuyến sang vùng vịnh khuất gió để đảm bảo tàu chạy êm. Trường hợp Cảng vụ ra lệnh cấm biển vì bão hoặc áp thấp, bạn được dời ngày miễn phí hoặc hoàn cọc 100%.',
    },
    {
      q: 'Nên đặt lịch trước bao lâu?',
      a: 'Với cuối tuần mùa hè (tháng 5–8 ở Hạ Long, Nha Trang) hoặc dịp lễ Tết (tháng 12–3 ở Phú Quốc), bạn nên chốt trước 3–4 tuần. Ngày thường chúng tôi vẫn có thể sắp xếp tàu trong vòng 48 giờ.',
    },
  ],
}

export const about = {
  eyebrow: 'Về chúng tôi',
  title: 'Điều phối viên từng ăn ngủ trên mỗi con tàu',
  lede: 'Sóng Xanh vận hành theo một nguyên tắc đơn giản: không đưa lên danh sách bất kỳ chiếc du thuyền nào mà đội ngũ chưa trực tiếp chạy thử, ăn cơm bếp tàu và kiểm tra độ êm khi neo đêm.',
  story: [
    'Đội điều phối của chúng tôi bám bến trực tiếp tại Ana Marina Nha Trang, Cảng Quốc tế Hạ Long và Marina Phú Quốc. Trước mỗi mùa gió, kỹ thuật viên kiểm tra lại máy phát, điều hòa cabin, áo phao và quy trình sơ cứu của thủy thủ đoàn.',
    'Chính vì kiểm soát chặt từng đầu tàu nên danh mục chỉ có 8 chiếc. Đổi lại, chiếc tàu bạn thấy trong ảnh, kích thước cabin và khẩu vị bếp tàu đúng như những gì bạn nhận được khi bước lên cầu cảng.',
  ],
  values: [
    { title: 'Kiểm định trực tiếp tại bến', text: 'Mỗi con tàu đều được kiểm tra định kỳ trước mùa biển bởi chính người tư vấn cho bạn.' },
    { title: 'Báo giá VNĐ rõ từng khoản', text: 'Giá thuê ngày, gói nửa ngày và quỹ APA 20% đều hiển thị trước khi bạn xác nhận cọc.' },
    { title: 'Một đầu mối xuyên suốt', text: 'Người lên lịch trình và thực đơn cùng bạn cũng là người trực điện thoại suốt thời gian tàu ngoài khơi.' },
  ],
  careersEyebrow: 'Tuyển dụng',
  careersTitle: 'Gia nhập đội ngũ vận hành trên bờ & bến tàu',
  careersText: 'Chúng tôi tìm người am hiểu vùng biển Việt Nam, xử lý việc bình tĩnh và quen làm việc theo giờ con nước.',
  roles: [
    { id: 'broker-nhatrang', title: 'Chuyên viên điều phối hải trình', place: 'Nha Trang', type: 'Toàn thời gian', text: 'Tư vấn chọn tàu, chốt thực đơn BBQ và điều phối lịch bến Ana Marina.' },
    { id: 'inspector-halong', title: 'Kỹ thuật viên kiểm định tàu', place: 'Hạ Long & Cát Bà', type: 'Theo mùa', text: 'Trực tiếp kiểm tra tình trạng cabin, máy tàu và quy chuẩn an toàn hàng hải.' },
    { id: 'event-phuquoc', title: 'Điều phối tiệc & sự kiện trên boong', place: 'Phú Quốc', type: 'Toàn thời gian', text: 'Phụ trách tiệc công ty, cầu hôn hoàng hôn, hoa tươi và ê-kíp flycam.' },
    { id: 'frontend', title: 'Kỹ sư giao diện web', place: 'Làm việc từ xa (Việt Nam)', type: 'Toàn thời gian', text: 'Phát triển công cụ lọc lịch trống và báo giá trực tiếp cho khách và điều phối viên.' },
  ],
}

export const contact = {
  eyebrow: 'Liên hệ',
  title: 'Trao đổi với điều phối viên',
  lede: 'Gửi ngày dự kiến, vịnh biển muốn đi và số lượng khách. Điều phối viên phản hồi trong vòng 4 giờ làm việc.',
  topics: [
    'Tư vấn thuê du thuyền',
    'Gói nửa ngày 4 tiếng',
    'Tiệc công ty & cầu hôn',
    'Ký gửi du thuyền',
    'Thay đổi lịch đã đặt',
    'Yêu cầu khác',
  ],
  offices: [
    { city: 'Nha Trang', lines: ['Bến du thuyền Ana Marina', 'Đường Nguyễn Cơ Thạch, Vĩnh Hòa, Nha Trang'], phone: '0938 660 888' },
    { city: 'Hạ Long', lines: ['Cảng tàu khách Quốc tế Hạ Long', 'Bãi Cháy, Hạ Long, Quảng Ninh'], phone: '0938 660 888' },
    { city: 'Phú Quốc', lines: ['Marina Phú Quốc — Bãi Trường', 'Dương Tơ, Phú Quốc, Kiên Giang'], phone: '0938 660 888' },
  ],
}

export const footer = {
  blurb: 'Cho thuê du thuyền riêng kèm thủy thủ đoàn tại 6 vịnh biển Việt Nam: Hạ Long, Lan Hạ, Ninh Vân, Vĩnh Hy, Phú Quốc và Côn Đảo.',
  newsletterTitle: 'Bản tin mùa biển',
  newsletterText: 'Mỗi tháng một thư ngắn: lịch tàu trống cuối tuần, thời điểm nước trong đẹp nhất và ưu đãi gói nửa ngày.',
  columns: [
    {
      title: 'Hải trình',
      links: [
        { label: 'Đội tàu', to: '/collection' },
        { label: '6 vịnh biển', to: '/destinations' },
        { label: 'Dịch vụ boong', to: '/services' },
        { label: 'Chuyến đi của tôi', to: '/trips' },
      ],
    },
    {
      title: 'Sóng Xanh',
      links: [
        { label: 'Về chúng tôi', to: '/about' },
        { label: 'Tuyển dụng', to: '/about#careers' },
        { label: 'Ký gửi du thuyền', to: '/services#owners' },
        { label: 'Liên hệ', to: '/contact' },
      ],
    },
  ],
  legal: '© Sóng Xanh Du Thuyền · Website Concept Demo · Trình diễn giao diện mẫu cho thuê du thuyền Việt Nam.',
  styleguide: { label: 'Quy chuẩn giao diện', to: '/styleguide' },
}
