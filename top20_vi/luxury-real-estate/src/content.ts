// Toàn bộ chữ, giá và dữ liệu mẫu của website Masterise Homes (Concept Demo).

export const SITE = {
  name: 'Masterise Homes',
  short: 'Masterise',
  tagline: 'Bất động sản hạng sang tại TP.HCM & Hà Nội',
  phone: '1900 6898',
  phoneHref: 'tel:19006898',
  email: 'xinchao@masterise-demo.vn',
  licence: 'Website Concept Demo · Đề xuất giao diện nâng cấp trình diễn cho Masterise Homes',
  founded: 2004,
}

/** Mọi ảnh trên site. Giữ nguyên tên file trong public/images. */
export const IMAGES = {
  heroTowers: { src: '/images/hero-towers.webp', alt: 'Hai toà tháp căn hộ sáng màu và một khối nhà thấp dưới nền trời đỏ' },
  aboutFacade: { src: '/images/about-facade.webp', alt: 'Nhìn lên mặt đứng bê tông kẻ ô tối' },
  home1: { src: '/images/home-1.webp', alt: 'Biệt thự gỗ và kính giữa vườn cây cao lúc chiều muộn' },
  home2: { src: '/images/home-2.webp', alt: 'Sân thượng penthouse nhìn ra sông và trung tâm thành phố' },
  home3: { src: '/images/home-3.webp', alt: 'Dãy nhà phố kiểu cũ có cửa sổ bay trên con phố nhiều cây' },
  home4: { src: '/images/home-4.webp', alt: 'Biệt thự ven sông có hồ bơi vô cực nhìn ra mặt nước' },
  home5: { src: '/images/home-5.webp', alt: 'Căn loft cửa sổ thép cao và tường gạch trần' },
  home6: { src: '/images/home-6.webp', alt: 'Dãy nhà phố bê tông ốp lam gỗ' },
  home7: { src: '/images/home-7.webp', alt: 'Mặt bằng thương mại tầng trệt kính nhìn ra phố' },
  home8: { src: '/images/home-8.webp', alt: 'Nhà trên đồi, tường kính nhìn xuống thành phố lúc chạng vạng' },
  intLiving: { src: '/images/int-living.webp', alt: 'Phòng khách thông tầng có lò sưởi đá' },
  intKitchen: { src: '/images/int-kitchen.webp', alt: 'Bếp với đảo đá cẩm thạch và đèn thả' },
  intBedroom: { src: '/images/int-bedroom.webp', alt: 'Phòng ngủ ga lanh nhìn ra thành phố' },
  intBath: { src: '/images/int-bath.webp', alt: 'Bồn tắm đá trước cửa sổ nhìn ra tán cây' },
  dev1: { src: '/images/dev-1.webp', alt: 'Phối cảnh toà tháp mảnh với ban công uốn cong' },
  dev2: { src: '/images/dev-2.webp', alt: 'Phối cảnh toà nhà dạng bậc có vườn cây trên tầng' },
  dev3: { src: '/images/dev-3.webp', alt: 'Phối cảnh hai toà tháp ven sông phía trên lối dạo bộ' },
  agent1: { src: '/images/agent-1.webp', alt: 'Chân dung chuyên viên Nguyễn Thu Hà' },
  agent2: { src: '/images/agent-2.webp', alt: 'Chân dung chuyên viên Trần Minh Quân' },
  agent3: { src: '/images/agent-3.webp', alt: 'Chân dung chuyên viên Lê Ngọc Mai' },
  agent4: { src: '/images/agent-4.webp', alt: 'Chân dung chuyên viên Phạm Đức Anh' },
  agent5: { src: '/images/agent-5.webp', alt: 'Chân dung chuyên viên Võ Hoàng Nam' },
  agent6: { src: '/images/agent-6.webp', alt: 'Chân dung chuyên viên Đặng Thảo Vy' },
  agent7: { src: '/images/agent-7.webp', alt: 'Chân dung chuyên viên Bùi Quốc Huy' },
  agent8: { src: '/images/agent-8.webp', alt: 'Chân dung chuyên viên Ngô Thanh Tâm' },
} as const
export type ImageKey = keyof typeof IMAGES

export const NAV = [
  { to: '/about', label: 'Giới thiệu' },
  { to: '/search', label: 'Bất động sản' },
  { to: '/developments', label: 'Dự án mới' },
  { to: '/agents', label: 'Chuyên viên' },
  { to: '/insights', label: 'Thị trường' },
] as const

export const HERO = {
  headline: 'Masterise',
  paragraphs: [
    'Chúng tôi giúp khách mua, bán và đầu tư bất động sản ở những khu đáng sống nhất Thủ Thiêm, Thảo Điền, Phú Mỹ Hưng và Tây Hồ.',
    'Cách làm của chúng tôi: hiểu kỹ khu phố, tư vấn chậm mà thẳng thắn, và lên kế hoạch theo đúng nhu cầu của bạn.',
  ],
}

// ---------------------------------------------------------------------------
// Từ vựng tìm kiếm
// ---------------------------------------------------------------------------

export type Mode = 'buy' | 'rent' | 'commercial'
export const MODES: { id: Mode; label: string }[] = [
  { id: 'buy', label: 'Mua' },
  { id: 'rent', label: 'Thuê' },
  { id: 'commercial', label: 'Thương mại' },
]

export const LOCATIONS = [
  { id: 'any', label: 'Toàn TP.HCM & Hà Nội' },
  { id: 'vancouver', label: 'Thủ Thiêm, TP.HCM' },
  { id: 'west-vancouver', label: 'Thảo Điền, TP.HCM' },
  { id: 'north-vancouver', label: 'Phú Mỹ Hưng, TP.HCM' },
  { id: 'whistler', label: 'Quận 1, TP.HCM' },
  { id: 'victoria', label: 'Tây Hồ, Hà Nội' },
] as const
export type LocationId = (typeof LOCATIONS)[number]['id']

export type PriceBand = { id: string; label: string; min: number; max: number }
export const PRICE_BANDS: Record<Mode, PriceBand[]> = {
  buy: [
    { id: 'any', label: 'Mọi mức giá', min: 0, max: Infinity },
    { id: 'b1', label: '3 – 6 tỷ', min: 3_000_000_000, max: 6_000_000_000 },
    { id: 'b2', label: '6 – 15 tỷ', min: 6_000_000_000, max: 15_000_000_000 },
    { id: 'b3', label: '15 – 40 tỷ', min: 15_000_000_000, max: 40_000_000_000 },
    { id: 'b4', label: 'Trên 40 tỷ', min: 40_000_000_000, max: Infinity },
  ],
  rent: [
    { id: 'any', label: 'Mọi mức thuê', min: 0, max: Infinity },
    { id: 'r1', label: 'Dưới 30 triệu/tháng', min: 0, max: 30_000_000 },
    { id: 'r2', label: '30 – 60 triệu/tháng', min: 30_000_000, max: 60_000_000 },
    { id: 'r3', label: 'Trên 60 triệu/tháng', min: 60_000_000, max: Infinity },
  ],
  commercial: [
    { id: 'any', label: 'Mọi mức giá', min: 0, max: Infinity },
    { id: 'c1', label: 'Dưới 30 tỷ', min: 0, max: 30_000_000_000 },
    { id: 'c2', label: 'Trên 30 tỷ', min: 30_000_000_000, max: Infinity },
  ],
}

export const PROPERTY_TYPES = [
  { id: 'any', label: 'Mọi loại hình' },
  { id: 'house', label: 'Biệt thự nhà vườn' },
  { id: 'townhouse', label: 'Nhà phố' },
  { id: 'condo', label: 'Căn hộ' },
  { id: 'penthouse', label: 'Penthouse' },
  { id: 'waterfront', label: 'Ven sông' },
  { id: 'office', label: 'Văn phòng' },
  { id: 'retail', label: 'Mặt bằng bán lẻ' },
] as const
export type PropertyType = Exclude<(typeof PROPERTY_TYPES)[number]['id'], 'any'>

export const ROOMS = [
  { id: 'any', label: 'Tất cả', min: 0, max: 99 },
  { id: '1-2', label: '1–2 PN', min: 1, max: 2 },
  { id: '3-5', label: '3–5 PN', min: 3, max: 5 },
  { id: '6+', label: 'Từ 6 PN', min: 6, max: 99 },
] as const

export const SORTS = [
  { id: 'new', label: 'Mới nhất' },
  { id: 'price-asc', label: 'Giá thấp đến cao' },
  { id: 'price-desc', label: 'Giá cao đến thấp' },
  { id: 'size', label: 'Diện tích lớn nhất' },
] as const

export const SEARCH_BAR = {
  location: 'Khu vực',
  price: 'Mức giá',
  type: 'Loại hình',
  rooms: 'Số phòng ngủ',
  submit: 'Tìm kiếm',
}

// ---------------------------------------------------------------------------
// Chuyên viên
// ---------------------------------------------------------------------------

export type Office = 'downtown' | 'west-van' | 'whistler' | 'victoria'
export const OFFICES: { id: Office; name: string; address: string; hours: string; phone: string; x: number; y: number }[] = [
  { id: 'downtown', name: 'Thủ Thiêm, TP.HCM', address: 'Tầng 12, Tháp B, 10 Mai Chí Thọ, Thủ Thiêm, TP.HCM', hours: 'Thứ 2 – Thứ 7, 8:30 – 18:00', phone: '028 7300 8899', x: 52, y: 52 },
  { id: 'west-van', name: 'Thảo Điền, TP.HCM', address: '27 Nguyễn Ư Dĩ, Thảo Điền, TP.HCM', hours: 'Thứ 2 – Thứ 6, 8:30 – 17:30', phone: '028 7300 8877', x: 30, y: 30 },
  { id: 'whistler', name: 'Tây Hồ, Hà Nội', address: 'Tầng 5, 68 Võ Chí Công, Tây Hồ, Hà Nội', hours: 'Thứ 5 – Thứ 2, 9:00 – 18:00', phone: '024 7300 6611', x: 0, y: 0 },
  { id: 'victoria', name: 'Hoàn Kiếm, Hà Nội', address: '18 Lý Thường Kiệt, Hoàn Kiếm, Hà Nội', hours: 'Thứ 2 – Thứ 6, 8:30 – 17:30', phone: '024 7300 6622', x: 0, y: 0 },
]

export type Agent = {
  id: string
  name: string
  role: string
  office: Office
  specialties: string[]
  languages: string[]
  phone: string
  email: string
  image: ImageKey
  years: number
  sold: number
  volume: string
  bio: string
  quote: string
}

export const AGENTS: Agent[] = [
  { id: 'helena-ward', name: 'Nguyễn Thu Hà', role: 'Giám đốc kinh doanh', office: 'downtown', specialties: ['Penthouse', 'Ven sông'], languages: ['Tiếng Việt', 'Tiếng Anh', 'Tiếng Pháp'], phone: '0901 234 111', email: 'thuha@masterise-demo.vn', image: 'agent1', years: 21, sold: 412, volume: '18.500 tỷ', bio: 'Chị Hà phụ trách văn phòng Thủ Thiêm và vẫn trực tiếp dẫn phần lớn giao dịch căn hộ ven sông, penthouse. Khách quen biết chị vì hay giới thiệu hàng kín và nói thẳng giá thật.', quote: 'Định giá đúng thì khách phù hợp sẽ tự tìm tới trong một tuần.' },
  { id: 'marco-bellini', name: 'Trần Minh Quân', role: 'Chuyên viên cấp cao', office: 'downtown', specialties: ['Căn hộ', 'Đầu tư'], languages: ['Tiếng Việt', 'Tiếng Anh'], phone: '0901 234 222', email: 'minhquan@masterise-demo.vn', image: 'agent2', years: 12, sold: 268, volume: '6.400 tỷ', bio: 'Anh Quân làm với khách mua lần đầu và nhà đầu tư ở Thủ Thiêm, Bình Thạnh và Quận 4; số căn hộ hình thành trong tương lai anh bán nhiều hơn bất kỳ ai trong đội.', quote: 'Căn tốt nhất toà nhà hiếm khi là căn đắt nhất.' },
  { id: 'yuna-okafor-lin', name: 'Lê Ngọc Mai', role: 'Trưởng mảng dự án mới', office: 'downtown', specialties: ['Hàng pre-sale', 'Căn hộ'], languages: ['Tiếng Việt', 'Tiếng Anh', 'Tiếng Trung'], phone: '0901 234 333', email: 'ngocmai@masterise-demo.vn', image: 'agent3', years: 9, sold: 530, volume: '8.800 tỷ', bio: 'Chị Mai điều phối các đợt mở bán cho chủ đầu tư đối tác, từ bảng giá đầu tiên tới ngày bàn giao, và ngồi cùng khách qua từng mốc thanh toán.', quote: 'Hãy đọc kỹ phần cam kết hai lần. Tôi sẽ đọc cùng bạn.' },
  { id: 'graham-ashby', name: 'Phạm Đức Anh', role: 'Thành viên góp vốn', office: 'west-van', specialties: ['Biệt thự', 'Ven sông'], languages: ['Tiếng Việt', 'Tiếng Anh'], phone: '0901 234 444', email: 'ducanh@masterise-demo.vn', image: 'agent4', years: 32, sold: 380, volume: '24.000 tỷ', bio: 'Anh Đức Anh bán biệt thự dọc sông Sài Gòn và khu Thảo Điền ba mươi năm nay. Phần lớn khách của anh đã mua tới căn thứ ba.', quote: 'View sông là thứ không một lần sửa nhà nào tạo thêm được.' },
  { id: 'dev-malhotra', name: 'Võ Hoàng Nam', role: 'Giám đốc thương mại', office: 'downtown', specialties: ['Văn phòng', 'Bán lẻ'], languages: ['Tiếng Việt', 'Tiếng Anh'], phone: '0901 234 555', email: 'hoangnam@masterise-demo.vn', image: 'agent5', years: 17, sold: 146, volume: '11.000 tỷ', bio: 'Anh Nam phụ trách bán và cho thuê mặt bằng thương mại, từ shophouse ở Quận 1 tới cả tầng văn phòng ở Mai Chí Thọ, và tư vấn chủ nhà cải tạo tài sản.', quote: 'Mỗi hợp đồng thuê là một câu chuyện dòng tiền. Kể cho rõ.' },
  { id: 'amara-nwosu', name: 'Đặng Thảo Vy', role: 'Chuyên viên cấp cao', office: 'west-van', specialties: ['Nhà phố', 'Nhà cho gia đình'], languages: ['Tiếng Việt', 'Tiếng Anh'], phone: '0901 234 666', email: 'thaovy@masterise-demo.vn', image: 'agent6', years: 11, sold: 204, volume: '7.200 tỷ', bio: 'Chị Thảo Vy giúp các gia đình chuyển về Thảo Điền: trường học, đường đi làm và cả mùa mưa triều cường đầu tiên. Căn nào chị nhận cũng được chăm chút lại trước khi đăng bán.', quote: 'Khách quyết định trong chín mươi giây đầu. Phải làm cho nó đáng.' },
  { id: 'theo-laurent', name: 'Bùi Quốc Huy', role: 'Chuyên viên', office: 'whistler', specialties: ['Biệt thự nghỉ dưỡng', 'Cho thuê'], languages: ['Tiếng Việt', 'Tiếng Anh'], phone: '0901 234 777', email: 'quochuy@masterise-demo.vn', image: 'agent7', years: 5, sold: 88, volume: '2.100 tỷ', bio: 'Anh Huy phụ trách Tây Hồ và khu ven hồ, gồm cả biệt thự cho thuê theo đêm và các quy định đi kèm.', quote: 'Kiểm tra quy hoạch trước khi mê cái bể bơi.' },
  { id: 'ines-castell', name: 'Ngô Thanh Tâm', role: 'Quản lý cho thuê', office: 'victoria', specialties: ['Cho thuê', 'Nhà phố cũ'], languages: ['Tiếng Việt', 'Tiếng Anh', 'Tiếng Nhật'], phone: '0901 234 888', email: 'thanhtam@masterise-demo.vn', image: 'agent8', years: 14, sold: 156, volume: '3.900 tỷ', bio: 'Chị Thanh Tâm điều hành văn phòng Hoàn Kiếm và bàn cho thuê, tìm khách thuê chuyên gia nước ngoài và trông coi nhà phố cổ cho chủ nhà ở xa.', quote: 'Một khách thuê tốt đáng giá cả tháng trống nhà.' },
]

// ---------------------------------------------------------------------------
// Bất động sản
// ---------------------------------------------------------------------------

export type ListingStatus = 'new' | 'reduced' | 'open-house' | 'under-offer' | null

export type Listing = {
  id: string
  title: string
  address: string
  area: string
  location: Exclude<LocationId, 'any'>
  mode: Mode
  type: PropertyType
  price: number
  beds: number
  baths: number
  sqft: number
  lot?: number
  year: number
  image: ImageKey
  gallery: ImageKey[]
  agent: string
  status: ListingStatus
  listed: string
  x: number
  y: number
  summary: string
  description: string[]
  features: string[]
  openHouse?: string
}

export const LISTINGS: Listing[] = [
  { id: 'cedar-ridge-house', title: 'Biệt thự Vườn Sồi', address: 'Đường số 12, khu Thảo Điền', area: 'Thảo Điền', location: 'west-vancouver', mode: 'buy', type: 'house', price: 68_500_000_000, beds: 5, baths: 6, sqft: 570, lot: 1_990, year: 2019, image: 'home1', gallery: ['home1', 'intLiving', 'intKitchen', 'intBedroom', 'intBath'], agent: 'graham-ashby', status: 'new', listed: '2026-11-04', x: 24, y: 22, summary: 'Nhà vườn gỗ và kính trên nửa hecta cây xanh, cách cầu Sài Gòn mười phút.', description: ['Nằm lùi sau hàng cây lớn ở cuối đường cụt, biệt thự được một studio trong nước thiết kế thành ba tầng kính và gỗ sồi Mỹ đua ra vườn.', 'Tầng trệt mở ra sân đá và bãi cỏ dốc xuống rạch nhỏ. Bốn phòng ngủ đều có vệ sinh riêng; phòng ngủ chính quay hướng nam nhìn ra sông.'], features: ['Đất 1.990 m²', 'Sàn sưởi', 'Phòng rượu vang', 'Gara 3 xe', 'Điều hoà trung tâm đời mới', 'Phòng khách riêng'] },
  { id: 'harbour-penthouse', title: 'Penthouse Nguyễn Ngọc', address: 'Căn PH2, 18 Nguyễn Thiện Thành', area: 'Thủ Thiêm', location: 'vancouver', mode: 'buy', type: 'penthouse', price: 94_000_000_000, beds: 3, baths: 4, sqft: 323, year: 2016, image: 'home2', gallery: ['home2', 'intBedroom', 'intKitchen', 'intBath'], agent: 'helena-ward', status: 'open-house', listed: '2026-10-21', x: 55, y: 44, summary: 'Penthouse nguyên tầng với sân thượng bao quanh nhìn ra sông và khu trung tâm.', description: ['Trọn tầng 32, thang máy riêng và 195 m² sân thượng ở ba mặt.', 'Kính kịch trần khung cảnh sông Sài Gòn, công viên bờ sông và cả quận 1. Bếp riêng, thư viện và hai phòng khách nằm quanh phòng khách chung dài 12 m.'], features: ['Thang máy riêng', 'Sân thượng 195 m²', 'Lễ tân phục vụ', '4 chỗ đậu xe', 'Điều hoà trung tâm', 'Hồ bơi và spa'], openHouse: 'Thứ 7 16/11, 14:00–16:00' },
  { id: 'laurel-terrace', title: 'Nhà phố Đồng Khởi', address: '121 Đồng Khởi, Bến Nghé', area: 'Quận 1', location: 'vancouver', mode: 'buy', type: 'townhouse', price: 24_800_000_000, beds: 3, baths: 3, sqft: 199, year: 1911, image: 'home3', gallery: ['home3', 'intLiving', 'intBedroom'], agent: 'marco-bellini', status: 'reduced', listed: '2026-09-30', x: 49, y: 50, summary: 'Nhà phố cũ phục dựng trên con phố rợp bóng cây, cách phố đi bộ Nguyễn Huệ vài phút.', description: ['Một trong năm căn nhà phố xây năm 1911 được phục dựng giữ cửa sổ bay, phào chỉ tường và sàn gỗ thông.', 'Bếp mới mở ra sân sau hướng nam. Tầng trên có ba phòng ngủ; tầng dưới cải tạo có lối đi riêng.'], features: ['Giá trị lịch sử', 'Sân sau hướng nam', 'Chỗ đậu xe trong hẻm', 'Cửa sổ phục dựng', 'Tầng dưới bố trí riêng được'] },
  { id: 'tidewater-villa', title: 'Biệt thự Ven Sông', address: '339 Nguyễn Văn Hưởng, Thảo Điền', area: 'Thảo Điền', location: 'west-vancouver', mode: 'buy', type: 'waterfront', price: 149_000_000_000, beds: 6, baths: 7, sqft: 762, lot: 1_758, year: 2021, image: 'home4', gallery: ['home4', 'intLiving', 'intKitchen', 'intBath', 'intBedroom'], agent: 'graham-ashby', status: null, listed: '2026-08-12', x: 16, y: 38, summary: 'Nhà thấp kéo dài ngay sát mặt sông, hồ bơi vô cực nối liền với mặt nước.', description: ['Tầng trệt một mặt bằng bằng bê tông ván khuôn và kính, nằm trên lô đất thấp sát sông có lối xuống bến riêng.', 'Hồ bơi, phòng khách và phòng ngủ chính đều quay hướng tây nhìn ra bến Bạch Đằng.'], features: ['Mặt sông sát bờ', 'Hồ bơi vô cực', 'Phòng chiếu phim', 'Phòng gym và xông hơi', 'Gara 4 xe', 'Nhà thông minh'] },
  { id: 'foundry-loft', title: 'Loft Bến Vân Đồn', address: '55 Bến Vân Đồn, Quận 4', area: 'Quận 4', location: 'vancouver', mode: 'rent', type: 'condo', price: 62_000_000, beds: 2, baths: 2, sqft: 138, year: 1908, image: 'home5', gallery: ['home5', 'intKitchen', 'intBedroom'], agent: 'ines-castell', status: 'new', listed: '2026-11-06', x: 60, y: 47, summary: 'Căn loft nhà kho có nội thất, trần cao 4,2 m và cửa sổ thép.', description: ['Nhà kho gạch và gỗ cải tạo thành mười một căn loft. Căn góc này có cửa sổ thép hai mặt và dầm gỗ nguyên bản.', 'Cho thuê kèm nội thất, hợp đồng 12 tháng. Đã gồm phí quản lý và một chỗ đậu xe.'], features: ['Có nội thất', 'Hợp đồng 12 tháng', 'Gồm chỗ đậu xe', 'Máy giặt trong căn', 'Xem xét nhận thú nuôi'] },
  { id: 'alder-row', title: 'Nhà phố Phú Mỹ', address: '2245 Nguyễn Văn Linh, Quận 7', area: 'Phú Mỹ Hưng', location: 'north-vancouver', mode: 'buy', type: 'townhouse', price: 16_900_000_000, beds: 3, baths: 3, sqft: 169, year: 2023, image: 'home6', gallery: ['home6', 'intLiving', 'intKitchen'], agent: 'amara-nwosu', status: null, listed: '2026-10-02', x: 58, y: 24, summary: 'Nhà phố bê tông căn góc có sân thượng và vườn riêng.', description: ['Một trong mười hai căn nhà phố trong khu bê tông và gỗ nhỏ, cách hồ Bán Nguyệt vài phút đi bộ.', 'Ba phòng ngủ, sân thượng nhìn ra sông, vườn có hàng rào. Hai chỗ đậu xe có sạc điện.'], features: ['Sân thượng', 'Sạc xe điện', 'Căn góc', 'Hai chỗ đậu xe', 'Bảo hành nhà ở 2–5–10 năm'] },
  { id: 'granville-frontage', title: 'Shophouse Lê Lợi', address: '27 Lê Lợi, Bến Nghé', area: 'Quận 1', location: 'vancouver', mode: 'commercial', type: 'retail', price: 43_500_000_000, beds: 0, baths: 2, sqft: 362, year: 2012, image: 'home7', gallery: ['home7'], agent: 'dev-malhotra', status: 'new', listed: '2026-11-01', x: 46, y: 64, summary: 'Mặt bằng phố với văn phòng tầng trên, đang cho hai khách thuê lâu năm.', description: ['Diện tích bán lẻ có mặt tiền 12 m trên trục Lê Lợi và một tầng lửng làm văn phòng.', 'Bán kèm khách thuê hiện hữu; hợp đồng tới 2031, tăng giá theo năm. Báo cáo tỷ suất và bảng thuê gửi khi yêu cầu.'], features: ['Mặt tiền 12 m', 'Có khách thuê tới 2031', 'Tầng lửng văn phòng', 'Hẻm nhận hàng', 'Quyền treo biển hiệu'] },
  { id: 'skyline-house', title: 'Biệt thự Đồi Xanh', address: '880 Nguyễn Văn Hưởng, Thảo Điền', area: 'Thảo Điền', location: 'west-vancouver', mode: 'buy', type: 'house', price: 52_000_000_000, beds: 4, baths: 5, sqft: 432, lot: 1_375, year: 2008, image: 'home8', gallery: ['home8', 'intLiving', 'intBedroom', 'intBath'], agent: 'amara-nwosu', status: 'under-offer', listed: '2026-09-18', x: 30, y: 18, summary: 'Nhà mái bằng hiện đại nhìn thẳng ra đường chân trời trung tâm.', description: ['Xây theo độ dốc để phòng nào cũng hướng về phía thành phố, kèm sân dài và hồ bơi tầng dưới.', 'Vừa thay bếp, mái và hệ thống cơ điện mới.'], features: ['Nhìn thành phố và sông', 'Hồ bơi', 'Mái mới 2025', 'Thang máy', 'Gara đôi'] },
  { id: 'yaletown-residence', title: 'Căn hộ Bến Nghé', address: '1199 Nguyễn Hữu Cảnh, 2101', area: 'Bình Thạnh', location: 'vancouver', mode: 'buy', type: 'condo', price: 19_800_000_000, beds: 2, baths: 2, sqft: 120, year: 2014, image: 'intLiving', gallery: ['intLiving', 'intKitchen', 'intBedroom', 'intBath'], agent: 'marco-bellini', status: 'open-house', listed: '2026-10-28', x: 57, y: 57, summary: 'Căn góc hai phòng ngủ trên bờ kè, nhìn rạch hai mặt.', description: ['Tầng 21, ban công bao quanh nhìn ra bến thuyền.', 'Hai phòng ngủ đặt hai phía, có phòng làm việc nhỏ và một kho chứa đồ rộng nhất toà.'], features: ['Sát bờ kè', 'Căn góc', 'Lễ tân', 'Gym và hồ bơi', 'Một chỗ đậu xe'], openHouse: 'CN 17/11, 13:00–15:00' },
  { id: 'kits-point-suite', title: 'Nhà phố Thảo Điền thuê', address: '1550 Nguyễn Văn Hưởng, căn 3', area: 'Thảo Điền', location: 'vancouver', mode: 'rent', type: 'townhouse', price: 89_000_000, beds: 3, baths: 3, sqft: 181, year: 2018, image: 'intBedroom', gallery: ['intBedroom', 'intKitchen', 'intBath'], agent: 'ines-castell', status: null, listed: '2026-10-15', x: 40, y: 56, summary: 'Nhà phố ba tầng cách công viên bờ sông hai dãy nhà, cho thuê không nội thất.', description: ['Nhà phố hiện đại trên con đường yên tĩnh gần trường quốc tế và siêu thị.', 'Không nội thất, nhận nhà từ 1/12, hợp đồng một năm.'], features: ['Gần trường quốc tế', 'Gara riêng', 'Sân riêng', 'Điều hoà các phòng'] },
  { id: 'sundial-chalet', title: 'Biệt thự Tây Hồ', address: '48 Âu Cơ, Quảng An', area: 'Tây Hồ', location: 'whistler', mode: 'buy', type: 'house', price: 37_500_000_000, beds: 4, baths: 4, sqft: 269, year: 2005, image: 'intKitchen', gallery: ['intKitchen', 'intLiving', 'intBath'], agent: 'theo-laurent', status: 'reduced', listed: '2026-09-05', x: 70, y: 8, summary: 'Biệt thự ven hồ có giấy phép cho thuê theo đêm, cách phố Tây năm phút.', description: ['Gỗ và đá với phòng khách trần vòm, phòng thay đồ và bồn tắm nóng ngoài sân.', 'Được phép cho thuê theo đêm; lịch sử đặt phòng gửi khi có yêu cầu.'], features: ['Nhìn hồ Tây', 'Giấy phép thuê theo đêm', 'Bồn tắm nóng', 'Phòng đồ trượt tuyết / thay đồ', 'Gara hai xe'] },
  { id: 'fort-street-offices', title: 'Tầng văn phòng Lý Thường Kiệt', address: '18 Lý Thường Kiệt, tầng 3', area: 'Hoàn Kiếm', location: 'victoria', mode: 'commercial', type: 'office', price: 18_500_000_000, beds: 0, baths: 2, sqft: 483, year: 1998, image: 'home7', gallery: ['home7', 'intLiving'], agent: 'dev-malhotra', status: null, listed: '2026-08-30', x: 82, y: 80, summary: 'Nguyên tầng văn phòng nhìn ra phố, sẵn sàng cho một khách thuê.', description: ['Cả tầng mở với hai phòng họp, khu bếp và phòng gửi xe trong toà.', 'Đang trống, phù hợp chủ sử dụng hoặc nhà đầu tư.'], features: ['Nguyên tầng', 'Hai phòng họp', 'Chỗ gửi xe đạp', '4 chỗ đậu ô tô'] },
]

export const LISTING_STATUS_LABEL: Record<Exclude<ListingStatus, null>, string> = {
  new: 'Mới đăng',
  reduced: 'Giảm giá',
  'open-house': 'Mở cửa xem nhà',
  'under-offer': 'Đang thương lượng',
}

// ---------------------------------------------------------------------------
// Dự án mới
// ---------------------------------------------------------------------------

export type UnitStatus = 'available' | 'reserved' | 'sold'
export type Development = {
  id: string
  name: string
  area: string
  location: Exclude<LocationId, 'any'>
  developer: string
  architect: string
  completion: string
  stage: 'Pre-sale' | 'Under construction' | 'Move-in ready'
  image: ImageKey
  from: number
  homes: number
  storeys: number
  summary: string
  description: string[]
  amenities: string[]
  deposit: string[]
  units: { id: string; plan: string; beds: number; baths: number; sqft: number; floor: number; price: number; status: UnitStatus }[]
}

export const DEVELOPMENTS: Development[] = [
  {
    id: 'the-arbour',
    name: 'Masterise Lumière Riverside',
    area: 'Thủ Thiêm',
    location: 'vancouver',
    developer: 'Masterise Homes (demo)',
    architect: 'Studio Fenwick (demo)',
    completion: 'Quý 2/2028',
    stage: 'Pre-sale',
    image: 'dev1',
    from: 4_290_000_000,
    homes: 142,
    storeys: 34,
    summary: 'Tháp mảnh với ban công uốn cong bên công viên ven sông.',
    description: ['Ba mươi bốn tầng căn hộ một tới ba phòng ngủ và bốn căn sub-penthouse, ban công cong chạy liền mặt đứng.', 'Cư dân dùng chung tầng tiện ích hai lớp với hồ bơi, sauna và phòng đọc sách.'], amenities: ['Hồ bơi 25 m', 'Sauna và bể lạnh', 'Phòng thư viện', 'Lễ tân phục vụ', 'Phòng khách cho người thân', 'Xưởng sửa xe đạp'], deposit: ['5% khi ký', '5% sau 90 ngày', '5% sau 180 ngày', '85% khi nhận nhà'],
    units: [
      { id: 'A-0705', plan: 'A1', beds: 1, baths: 1, sqft: 59, floor: 7, price: 4_290_000_000, status: 'sold' },
      { id: 'A-1203', plan: 'B2', beds: 2, baths: 2, sqft: 89, floor: 12, price: 6_840_000_000, status: 'available' },
      { id: 'A-1606', plan: 'B3', beds: 2, baths: 2, sqft: 94, floor: 16, price: 6_990_000_000, status: 'reserved' },
      { id: 'A-2101', plan: 'C1', beds: 3, baths: 2, sqft: 128, floor: 21, price: 9_890_000_000, status: 'available' },
      { id: 'A-2802', plan: 'C2', beds: 3, baths: 3, sqft: 141, floor: 28, price: 13_450_000_000, status: 'available' },
      { id: 'A-3301', plan: 'SPH', beds: 3, baths: 3, sqft: 208, floor: 33, price: 26_200_000_000, status: 'available' },
    ],
  },
  {
    id: 'greenline-terraces',
    name: 'The Global City — Vườn Tầng',
    area: 'Phú Mỹ Hưng',
    location: 'north-vancouver',
    developer: 'Masterise Homes (demo)',
    architect: 'Okun Hale Architects (demo)',
    completion: 'Quý 4/2027',
    stage: 'Under construction',
    image: 'dev2',
    from: 3_895_000_000,
    homes: 68,
    storeys: 9,
    summary: 'Chín tầng căn hộ với vườn lát bậc, cách hồ Bán Nguyệt vài dãy phố.',
    description: ['Căn nào cũng có sân vườn trồng cây, hệ thống tưới và chăm sóc chung, nên cả toà nhìn như sườn đồi.', 'Hệ thống sưởi, làm mát địa nhiệt và sạc điện ở mọi chỗ đậu xe.'], amenities: ['Vườn rau trên mái', 'Điện địa nhiệt', 'Phòng làm việc chung', 'Chỗ tắm chó', 'Sạc xe điện'], deposit: ['10% khi ký', '5% sau 120 ngày', '85% khi nhận nhà'],
    units: [
      { id: 'G-201', plan: 'T1', beds: 1, baths: 1, sqft: 57, floor: 2, price: 3_895_000_000, status: 'sold' },
      { id: 'G-304', plan: 'T2', beds: 2, baths: 2, sqft: 82, floor: 3, price: 5_240_000_000, status: 'sold' },
      { id: 'G-506', plan: 'T2', beds: 2, baths: 2, sqft: 84, floor: 5, price: 5_310_000_000, status: 'available' },
      { id: 'G-702', plan: 'T3', beds: 3, baths: 2, sqft: 115, floor: 7, price: 7_780_000_000, status: 'reserved' },
      { id: 'G-901', plan: 'PH', beds: 3, baths: 3, sqft: 157, floor: 9, price: 11_650_000_000, status: 'available' },
    ],
  },
  {
    id: 'pier-and-park',
    name: 'Grand Marina Saigon',
    area: 'Thủ Thiêm',
    location: 'vancouver',
    developer: 'Masterise Homes (demo)',
    architect: 'Lune Partners (demo)',
    completion: 'Nhận nhà ngay',
    stage: 'Move-in ready',
    image: 'dev3',
    from: 5_150_000_000,
    homes: 310,
    storeys: 28,
    summary: 'Hai toà tháp bên sông với lối dạo bộ, nhà chợ và bến du thuyền.',
    description: ['Vừa hoàn thiện: hai toà tháp trên khối đế gồm cửa hàng, nhà chợ và lối dạo công cộng dọc bờ sông.', 'Còn một số căn, có thể nhận nhà ngay.'], amenities: ['Bến du thuyền', 'Nhà chợ', 'Phòng gym', 'Vườn trên mái', 'Lễ tân phục vụ'], deposit: ['10% khi ký hợp đồng', '90% khi nhận nhà (ngay)'],
    units: [
      { id: 'P-0811', plan: 'E1', beds: 1, baths: 1, sqft: 55, floor: 8, price: 5_150_000_000, status: 'available' },
      { id: 'P-1404', plan: 'E2', beds: 2, baths: 2, sqft: 85, floor: 14, price: 7_720_000_000, status: 'available' },
      { id: 'P-1909', plan: 'W2', beds: 2, baths: 2, sqft: 91, floor: 19, price: 8_960_000_000, status: 'sold' },
      { id: 'P-2602', plan: 'W3', beds: 3, baths: 3, sqft: 150, floor: 26, price: 17_980_000_000, status: 'available' },
    ],
  },
]

// ---------------------------------------------------------------------------
// Thị trường (số liệu mẫu minh hoạ, không phải dữ liệu thật)
// ---------------------------------------------------------------------------

export const MONTHS = ['T12', 'T1', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'T8', 'T9', 'T10', 'T11']

export type AreaInsight = {
  id: string
  name: string
  location: Exclude<LocationId, 'any'>
  median: number
  change: number
  days: number
  listings: number
  index: number[]
  psf: number
}

export const AREA_INSIGHTS: AreaInsight[] = [
  { id: 'west-end', name: 'Thảo Điền', location: 'vancouver', median: 9_400_000_000, change: 3.1, days: 24, listings: 186, psf: 95_000_000, index: [100, 100.4, 101.2, 101.0, 101.9, 102.6, 102.2, 102.8, 103.4, 103.1, 103.0, 103.1] },
  { id: 'coal-harbour', name: 'Thủ Thiêm', location: 'vancouver', median: 14_600_000_000, change: 4.6, days: 31, listings: 94, psf: 128_000_000, index: [100, 100.8, 101.5, 102.4, 102.1, 103.0, 103.6, 104.1, 104.0, 104.4, 104.8, 104.6] },
  { id: 'kitsilano', name: 'Bình Thạnh', location: 'vancouver', median: 8_100_000_000, change: 1.8, days: 19, listings: 142, psf: 88_000_000, index: [100, 99.6, 100.2, 100.8, 101.5, 101.2, 101.9, 102.4, 102.0, 101.8, 101.9, 101.8] },
  { id: 'british-properties', name: 'Phú Mỹ Hưng', location: 'west-vancouver', median: 12_900_000_000, change: -2.4, days: 58, listings: 61, psf: 112_000_000, index: [100, 99.4, 99.0, 98.6, 98.9, 98.2, 97.8, 97.5, 97.9, 97.6, 97.4, 97.6] },
  { id: 'lonsdale', name: 'Quận 2 – An Phú', location: 'north-vancouver', median: 9_200_000_000, change: 2.7, days: 22, listings: 118, psf: 86_000_000, index: [100, 100.2, 100.9, 101.4, 101.2, 101.8, 102.3, 102.0, 102.6, 102.9, 102.8, 102.7] },
  { id: 'whistler', name: 'Tây Hồ', location: 'whistler', median: 16_400_000_000, change: -0.9, days: 47, listings: 73, psf: 145_000_000, index: [100, 100.6, 101.4, 100.8, 100.1, 99.6, 99.2, 99.0, 99.4, 99.3, 99.1, 99.1] },
  { id: 'victoria', name: 'Hoàn Kiếm', location: 'victoria', median: 11_800_000_000, change: 1.2, days: 28, listings: 129, psf: 132_000_000, index: [100, 100.1, 100.3, 100.9, 100.6, 100.9, 101.1, 101.4, 101.0, 101.3, 101.2, 101.2] },
]

export const REPORTS = [
  { id: 'q3-2026', title: 'Quý 3/2026', date: 'Tháng 10/2026', summary: 'Giá giữ ổn định ở khu trung tâm trong khi phân khúc biệt thự Thảo Điền giảm nhẹ quý thứ ba liên tiếp. Thời gian bán lâu nhất ở các căn trên 40 tỷ.', points: ['Giao dịch căn hộ tăng 9% so với quý trước', 'Biệt thự: thời gian bán lâu nhất từ 2019', 'Hàng pre-sale tiêu thụ 62% trong tháng mở bán'] },
  { id: 'rentals-2026', title: 'Thị trường cho thuê, thu 2026', date: 'Tháng 9/2026', summary: 'Tỷ lệ trống căn hộ dịch vụ có nội thất tăng nhẹ do nguồn cung mới ở Thủ Thiêm và Phú Mỹ Hưng. Nhà phố cho gia đình vẫn khan.', points: ['Căn có nội thất trống 3,8%, tăng từ 2,9%', 'Giá thuê ba phòng ngủ đi ngang so với cùng kỳ', 'Hợp đồng thuê trung bình 14 tháng'] },
  { id: 'commercial-h1', title: 'Thương mại, nửa đầu 2026', date: 'Tháng 7/2026', summary: 'Mặt bằng bán lẻ trên các tuyến phố chính cho thuê nhanh; văn phòng ngoại vi chậm hơn và bắt đầu có ưu đãi trở lại.', points: ['Mặt bằng trống trên phố chính 4,1%', 'Ưu đãi văn phòng trung bình bốn tháng tiền thuê', 'Nhà đầu tư shophouse quay lại giao dịch'] },
]

// ---------------------------------------------------------------------------
// Mô hình định giá (dùng chung với Worker, xem src/shared/valuation.ts)
// ---------------------------------------------------------------------------

export const VALUATION = {
  title: 'Nhà bạn đáng giá bao nhiêu?',
  intro: 'Ước tính nhanh theo giao dịch gần đây trong khu vực, rồi nhận định giá miễn phí tại nhà từ chuyên viên phụ trách tuyến phố của bạn.',
  conditions: [
    { id: 'needs-work', label: 'Cần sửa lại' },
    { id: 'good', label: 'Đang tốt' },
    { id: 'renovated', label: 'Vừa cải tạo' },
    { id: 'new', label: 'Nhà mới xây' },
  ],
  extras: [
    { id: 'view', label: 'Nhìn sông hoặc thành phố' },
    { id: 'parking', label: 'Từ hai chỗ đậu xe' },
    { id: 'outdoor', label: 'Vườn, sân hoặc sân thượng' },
    { id: 'suite', label: 'Phòng riêng cho thuê được' },
  ],
  disclaimer: 'Ước tính tự động chỉ để minh hoạ, dựa trên số liệu mẫu trong template. Đây không phải kết quả thẩm định.',
}

// ---------------------------------------------------------------------------
// Nội dung trang
// ---------------------------------------------------------------------------

export const HOME = {
  aboutWord: 'Giới thiệu',
  aboutLead: 'Sàn giao dịch độc lập với ba mươi chuyên viên ở bốn văn phòng, mua bán và cho thuê bất động sản từ ven sông tới trung tâm từ năm 2004.',
  aboutBody: 'Chúng tôi đủ nhỏ để mỗi lời chào bán đều có người góp vốn đọc qua, và đủ lớn để đưa một căn nhà tới người mua ở ba mươi quốc gia. Phần lớn khách đến từ những người đã giao dịch cùng chúng tôi trước đó.',
  stats: [
    { value: '98.000 tỷ', label: 'Giá trị đã giao dịch từ 2004' },
    { value: '30', label: 'Chuyên viên ở bốn văn phòng' },
    { value: '24', label: 'Ngày bán trung bình' },
    { value: '98,6%', label: 'Tỷ lệ trên giá rao trung bình' },
  ],
  featuredWord: 'Bất động sản',
  featuredLead: 'Vài căn chuyên viên của chúng tôi đang dẫn khách xem tuần này.',
  servicesWord: 'Dịch vụ',
  services: [
    { title: 'Mua nhà', body: 'Tìm kiếm, lập danh sách, thương lượng và hoàn tất, với một chuyên viên từ buổi xem đầu tới ngày nhận chìa.', to: '/search' },
    { title: 'Bán nhà', body: 'Định giá, chăm chút không gian, chụp ảnh và giới thiệu tới danh sách khách riêng trước khi rao công khai.', to: '/valuation' },
    { title: 'Cho thuê', body: 'Căn cho chuyên gia và gia đình, tìm khách thuê và quản lý trọn gói cho chủ nhà ở xa.', to: '/search?mode=rent' },
    { title: 'Thương mại', body: 'Mua bán và cho thuê mặt bằng, văn phòng, nhà phức hợp kèm phân tích đầu tư.', to: '/search?mode=commercial' },
  ],
  developmentsWord: 'Dự án mới',
  developmentsLead: 'Các dự án pre-sale và đã bàn giao từ chủ đầu tư chúng tôi đại diện.',
  teamWord: 'Đội ngũ',
  teamLead: 'Chuyên viên sống ngay trong khu họ bán.',
  insightsWord: 'Thị trường',
  insightsLead: 'Giá, thời gian bán và nguồn hàng theo khu, cập nhật mỗi tháng.',
  valuationTitle: 'Đang tính bán nhà?',
  valuationBody: 'Nhận ước tính trong chưa tới một phút, rồi đặt lịch định giá miễn phí cùng chuyên viên khu vực.',
}

export const ABOUT = {
  title: 'Giới thiệu',
  lead: 'Masterise Homes là đơn vị phát triển và phân phối bất động sản hạng sang tại TP.HCM và Hà Nội, từ penthouse ven sông Thủ Thiêm tới biệt thự Tây Hồ.',
  sections: [
    { title: 'Cách chúng tôi làm việc', body: 'Một chuyên viên dẫn mỗi khách hàng, có người góp vốn đọc mọi lời chào bán. Chúng tôi định giá dựa trên giao dịch thực tế, công khai phí và không nhận căn chúng tôi tin là khó bán.' },
    { title: 'Chúng tôi phục vụ ai', body: 'Gia đình đổi nhà lớn hơn hoặc nhỏ lại, chủ nhà ở nước ngoài cần người trông coi, nhà đầu tư xây danh mục và chủ đầu tư mở bán dự án mới.' },
    { title: 'Chúng tôi ở đâu', body: 'Bốn văn phòng: Thủ Thiêm, Thảo Điền, Tây Hồ và Hoàn Kiếm. Đội chuyên viên nói được bảy thứ tiếng.' },
  ],
  values: [
    { title: 'Số liệu thẳng thắn', body: 'Mỗi định giá đều kèm các giao dịch làm căn cứ.' },
    { title: 'Phí công khai', body: 'Phí hoa hồng có trên website và trong buổi gặp đầu tiên.' },
    { title: 'Một đầu mối duy nhất', body: 'Bạn luôn biết nên gọi ai, và người đó sẽ nghe máy.' },
  ],
  contactTitle: 'Liên hệ',
  contactLead: 'Kể cho chúng tôi bạn đang tìm gì, chuyên viên phù hợp sẽ trả lời trong một ngày làm việc.',
}

export const SAVED = {
  title: 'Đã lưu',
  lead: 'Bất động sản và lượt tìm kiếm bạn đã lưu trên máy này.',
  homesEmpty: 'Chưa lưu căn nào. Bấm trái tim ở bất kỳ tin đăng nào để giữ lại đây.',
  searchesEmpty: 'Chưa lưu tìm kiếm nào. Tìm một lượt rồi chọn “Lưu tìm kiếm” để được báo khi có căn mới.',
  enquiriesTitle: 'Yêu cầu của bạn',
  enquiriesEmpty: 'Lịch xem nhà và tin nhắn bạn gửi sẽ hiện ở đây.',
}

export const FOOTER = {
  blurb: 'Đơn vị tư vấn bất động sản độc lập cho người mua, người bán, chủ cho thuê và chủ đầu tư tại TP.HCM và Hà Nội.',
  columns: [
    { title: 'Bất động sản', links: [{ to: '/search', label: 'Nhà bán' }, { to: '/search?mode=rent', label: 'Cho thuê' }, { to: '/search?mode=commercial', label: 'Thương mại' }, { to: '/developments', label: 'Dự án mới' }] },
    { title: 'Tư vấn', links: [{ to: '/valuation', label: 'Định giá' }, { to: '/insights', label: 'Thị trường' }, { to: '/agents', label: 'Tìm chuyên viên' }, { to: '/saved', label: 'Đã lưu' }] },
    { title: 'Công ty', links: [{ to: '/about', label: 'Giới thiệu' }, { to: '/about#contact', label: 'Liên hệ' }] },
  ],
  newsletter: { title: 'Ghi chép thị trường', body: 'Mỗi tháng một email: giá, tin đăng mới và dự án mở bán.', placeholder: 'Địa chỉ email', button: 'Đăng ký', success: 'Cảm ơn bạn. Số tới sẽ đến vào đầu tháng sau.' },
  legal: '© 2026 Masterise Homes. Website Concept Demo · Đề xuất giao diện nâng cấp trình diễn cho Masterise Homes.',
}
