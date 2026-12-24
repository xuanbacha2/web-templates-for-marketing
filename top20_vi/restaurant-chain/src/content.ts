// Toàn bộ chữ, giá và dữ liệu mẫu của website Lửa & Muối — Chuỗi Nướng Than Hoa.

export const PHOTOS = {
  hero: '/images/hero.webp',
  wings: '/images/hero.webp',
  skewers: '/images/skewers.webp',
  flatbread: '/images/flatbread.webp',
  cheesecake: '/images/cheesecake.webp',
  leeks: '/images/leeks.webp',
  chef: '/images/chef.webp',
  privateRoom: '/images/private-room.webp',
  eastVillage: '/images/loc-east-village.webp',
  williamsburg: '/images/loc-williamsburg.webp',
  westLoop: '/images/loc-west-loop.webp',
  eastAustin: '/images/loc-east-austin.webp',
  silverLake: '/images/loc-silver-lake.webp',
  capitolHill: '/images/loc-capitol-hill.webp',
} as const

export type PhotoKey = keyof typeof PHOTOS

export const BRAND = {
  name: 'Lửa & Muối',
  first: 'Lửa &',
  second: 'Muối',
  founded: 2011,
  founder: 'Bếp trưởng Nguyễn Văn Thành',
  service: 'Nướng than hoa',
  email: 'xinchao@lua-muoi.vn',
  phone: '1900 6368',
  tagline: 'Sáu chi nhánh, một bếp than. Thịt nướng than hoa, muối biển và rau theo mùa, ở TP.HCM, Hà Nội và Đà Nẵng.',
}

export const NAV = [
  { to: '/', label: 'Trang chủ' },
  { to: '/about', label: 'Câu chuyện' },
  { to: '/menu', label: 'Thực đơn' },
  { to: '/locations', label: 'Chi nhánh' },
  { to: '/events', label: 'Sự kiện' },
  { to: '/reservations', label: 'Đặt bàn' },
  { to: '/contact', label: 'Liên hệ' },
] as const

export const FOOTER = {
  columns: [
    {
      title: 'Ghé quán',
      links: [
        { to: '/locations', label: 'Tất cả chi nhánh' },
        { to: '/reservations', label: 'Đặt bàn' },
        { to: '/bookings', label: 'Lịch đặt của bạn' },
        { to: '/menu', label: 'Thực đơn' },
      ],
    },
    {
      title: 'Tụ họp',
      links: [
        { to: '/events', label: 'Sự kiện' },
        { to: '/events#private-dining', label: 'Tiệc riêng' },
        { to: '/gift-cards', label: 'Thẻ quà tặng' },
      ],
    },
    {
      title: 'Về quán',
      links: [
        { to: '/about', label: 'Câu chuyện của quán' },
        { to: '/careers', label: 'Tuyển dụng' },
        { to: '/contact', label: 'Liên hệ' },
      ],
    },
  ],
  newsletterTitle: 'Thư từ bếp than',
  newsletterBody: 'Mỗi tháng một email: thực đơn mới, khách mời nấu và vài công thức nướng. Không spam.',
  legal: `© ${new Date().getFullYear()} Lửa & Muối. Website demo: đặt bàn và đơn hàng chỉ lưu trong trình duyệt.`,
}

/* ------------------------------------------------------------------ */
/* Chi nhánh                                                           */
/* ------------------------------------------------------------------ */

export type Hours = ([number, number] | null)[]

export type Location = {
  slug: string
  name: string
  city: string
  region: string
  address: string
  postcode: string
  phone: string
  email: string
  opened: number
  chef: string
  seats: number
  lon: number
  lat: number
  photo: PhotoKey
  hours: Hours
  features: string[]
  privateRoom?: { name: string; seated: number; standing: number }
  blurb: string
  transit: string
}

const h = (open: string, close: string): [number, number] => {
  const m = (t: string) => {
    const [hh, mm] = t.split(':').map(Number)
    return hh * 60 + mm
  }
  return [m(open), m(close)]
}

export const LOCATIONS: Location[] = [
  {
    slug: 'east-village',
    name: 'Lê Thánh Tôn',
    city: 'TP.HCM',
    region: 'Quận 1',
    address: '24 Lê Thánh Tôn, Bến Nghé',
    postcode: 'Quận 1, TP.HCM',
    phone: '028 3822 0111',
    email: 'quan1@lua-muoi.vn',
    opened: 2011,
    chef: 'Nguyễn Văn Thành',
    seats: 72,
    lon: 106.705,
    lat: 10.778,
    photo: 'eastVillage',
    hours: [h('11:00', '22:30'), h('11:00', '22:30'), h('11:00', '22:30'), h('11:00', '22:30'), h('11:00', '23:00'), h('11:00', '23:30'), h('11:00', '23:30')],
    features: ['Bếp mở nhìn thấy bếp than', 'Quầy rượu tối muộn', 'Chiều cuối tuần có bữa trưa', 'Có lối cho xe lăn'],
    privateRoom: { name: 'Hầm rượu', seated: 18, standing: 30 },
    blurb: 'Chi nhánh đầu tiên trên Lê Thánh Tôn: một bếp than giữa nhà, mười hai ghế quầy. Khách ngồi quầy vẫn thường là những người đầu tiên của tối.',
    transit: 'Cách chợ Bến Thành 5 phút đi bộ, có bãi xe hầm Bitexco cách 200 m.',
  },
  {
    slug: 'williamsburg',
    name: 'Thảo Điền',
    city: 'TP.HCM',
    region: 'Thủ Đức',
    address: '43 Nguyễn Văn Hưởng, Thảo Điền',
    postcode: 'Thủ Đức, TP.HCM',
    phone: '028 3744 0222',
    email: 'thaodien@lua-muoi.vn',
    opened: 2014,
    chef: 'Trần Thị Hồng Nhung',
    seats: 120,
    lon: 106.733,
    lat: 10.805,
    photo: 'williamsburg',
    hours: [h('11:00', '22:30'), h('11:00', '22:30'), h('11:00', '22:30'), h('11:00', '22:30'), h('11:00', '23:00'), h('11:00', '23:30'), h('11:00', '23:30')],
    features: ['Sân vườn bên hồ bơi', 'Chủ nhật nướng nguyên con', 'Sân đón chó mèo', 'Có lối cho xe lăn'],
    privateRoom: { name: 'Nhà khói', seated: 28, standing: 45 },
    blurb: 'Ngôi nhà vườn cũ cạnh sông Sài Gòn, sân ngoài trời mở ngay khi chiều xuống là mát. Thích hợp cho gia đình và nhóm bạn đông người.',
    transit: 'Đường Nguyễn Văn Hưởng, gần cầu Sài Gòn. Có chỗ đậu xe miễn phí trước quán.',
  },
  {
    slug: 'west-loop',
    name: 'Phú Mỹ Hưng',
    city: 'TP.HCM',
    region: 'Quận 7',
    address: '68 Nguyễn Lương Bằng, Tân Phú',
    postcode: 'Quận 7, TP.HCM',
    phone: '028 5416 0333',
    email: 'phumyhung@lua-muoi.vn',
    opened: 2016,
    chef: 'Lê Quốc Dũng',
    seats: 96,
    lon: 106.721,
    lat: 10.729,
    photo: 'westLoop',
    hours: [h('11:00', '22:00'), h('11:00', '22:00'), h('11:00', '22:00'), h('11:00', '22:00'), h('11:00', '22:30'), h('11:00', '23:00'), h('11:00', '23:00')],
    features: ['Bếp than mở', 'Tường rượu vang', 'Bữa trưa cuối tuần'],
    privateRoom: { name: 'Tầng lửng', seated: 40, standing: 70 },
    blurb: 'Nhà kho gạch cũ trong khu Phú Mỹ Hưng với bếp than dài hai mét và tường rượu vang phải leo thang mới lấy được chai trên cùng.',
    transit: 'Cách hồ Bán Nguyệt 300 m, đối diện chung cư Scenic Valley.',
  },
  {
    slug: 'east-austin',
    name: 'Hoàn Kiếm',
    city: 'Hà Nội',
    region: 'Hoàn Kiếm',
    address: '37 Hàng Bè, phường Hàng Bạc',
    postcode: 'Hoàn Kiếm, Hà Nội',
    phone: '024 3926 0444',
    email: 'hoankiem@lua-muoi.vn',
    opened: 2018,
    chef: 'Phạm Minh Tuấn',
    seats: 140,
    lon: 105.852,
    lat: 21.032,
    photo: 'eastAustin',
    hours: [h('11:00', '22:00'), h('11:00', '22:00'), h('11:00', '22:00'), h('11:00', '22:00'), h('11:00', '22:30'), h('11:00', '23:00'), h('11:00', '23:00')],
    features: ['Sân trong', 'Nhạc sống tối thứ năm', 'Thực đơn cho trẻ', 'Có lối cho xe lăn'],
    privateRoom: { name: 'Sân trong cổ', seated: 36, standing: 60 },
    blurb: 'Nhà phố cổ cải tạo gần Hồ Gươm, giếng trời phía sau thành sân nướng. Than nhãn Hưng Yên, thịt bò nướng vào thứ năm hằng tuần.',
    transit: 'Cách Hồ Gươm 250 m, đi bộ từ phố cổ 3 phút. Gửi xe ở phố Hàng Thùng.',
  },
  {
    slug: 'silver-lake',
    name: 'Tây Hồ',
    city: 'Hà Nội',
    region: 'Tây Hồ',
    address: '15 Nguyễn Đình Thi, Quảng An',
    postcode: 'Tây Hồ, Hà Nội',
    phone: '024 3718 0555',
    email: 'tayho@lua-muoi.vn',
    opened: 2021,
    chef: 'Đỗ Thị Thu Trang',
    seats: 88,
    lon: 105.825,
    lat: 21.063,
    photo: 'silverLake',
    hours: [h('10:30', '22:30'), h('10:30', '22:30'), h('10:30', '22:30'), h('10:30', '22:30'), h('10:30', '23:00'), h('10:30', '23:30'), h('10:30', '23:30')],
    features: ['Sân thượng nhìn hồ', 'Rượu vang tự nhiên', 'Bữa trưa cuối tuần'],
    privateRoom: { name: 'Sân thượng', seated: 24, standing: 40 },
    blurb: 'Sân thượng trên bờ Tây Hồ, thực đơn theo rau quả chợ Quảng Bá mỗi sáng và danh sách rượu vang tự nhiên dài nhất của chuỗi.',
    transit: 'Đường Nguyễn Đình Thi ven hồ, có bãi xe bên hông quán. Valet sau 18 giờ.',
  },
  {
    slug: 'capitol-hill',
    name: 'Đà Nẵng',
    city: 'Đà Nẵng',
    region: 'Sơn Trà',
    address: '102 Võ Nguyên Giáp, Phước Mỹ',
    postcode: 'Sơn Trà, Đà Nẵng',
    phone: '0236 3956 0666',
    email: 'danang@lua-muoi.vn',
    opened: 2023,
    chef: 'Hoàng Nhật Nam',
    seats: 110,
    lon: 108.241,
    lat: 16.063,
    photo: 'capitolHill',
    hours: [h('11:00', '22:30'), h('11:00', '22:30'), h('11:00', '22:30'), h('11:00', '22:30'), h('11:00', '23:00'), h('11:00', '23:30'), h('11:00', '23:30')],
    features: ['Quầy bếp nhìn thẳng ra bếp than', 'Quầy hải sản tươi', 'Có lối cho xe lăn'],
    blurb: 'Chi nhánh mới nhất, ngay dải biển Phạm Văn Đồng – Võ Nguyên Giáp. Hải sản Quảng Nam mua trong ngày, nướng than hoa ngay trước mặt khách.',
    transit: 'Mặt đường biển Võ Nguyên Giáp, cách cầu Sông Hàn 6 km về phía Đông.',
  },
]

export const LOCATIONS_COPY = {
  title: 'Chi nhánh',
  aside: '(sáu chi nhánh)',
  intro: 'Mỗi bếp đốt than hoa mua trong miền và lấy nguyên liệu từ các chợ đầu mối quanh tỉnh, nên thực đơn mỗi quán hơi khác nhau một chút.',
  searchLabel: 'Tìm theo thành phố hoặc tên chi nhánh',
  openNow: 'Đang mở',
  allCities: 'Tất cả thành phố',
  empty: { title: 'Không có chi nhánh phù hợp', body: 'Chọn thành phố khác hoặc xoá bộ lọc để xem cả sáu chi nhánh.' },
  mapLabel: 'Bản đồ sáu chi nhánh Lửa & Muối tại Việt Nam',
}

/* ------------------------------------------------------------------ */
/* Thực đơn                                                            */
/* ------------------------------------------------------------------ */

export type Diet = 'v' | 'vg' | 'gf' | 'spicy'

export const DIETS: Record<Diet, { label: string; short: string }> = {
  v: { label: 'Chay có trứng/sữa', short: 'C' },
  vg: { label: 'Thuần chay', short: 'TC' },
  gf: { label: 'Không gluten', short: 'KG' },
  spicy: { label: 'Cay', short: 'Cay' },
}

export type MenuItem = {
  id: string
  name: string
  description: string
  price: number
  diets: Diet[]
  signature?: boolean
  photo?: PhotoKey
  notAt?: string[]
}

export type MenuSection = { id: string; title: string; note?: string; items: MenuItem[] }

export const MENU: MenuSection[] = [
  {
    id: 'snacks',
    title: 'Khai vị',
    note: 'Bánh mì nướng mỗi sáng, dùng cùng bơ lên men và muối khói.',
    items: [
      { id: 'bread', name: 'Bánh mì bếp than', description: 'Bánh mì men tự nhiên, bơ lên men, muối khói', price: 65000, diets: ['v'] },
      { id: 'oysters', name: 'Hàu nướng than', description: 'Sáu con, bơ nâu, ớt, chanh vàng', price: 245000, diets: ['gf'], notAt: ['east-austin'] },
      { id: 'olives', name: 'Ô liu hâm nóng', description: 'Vỏ cam, hạt thì là, hương thảo', price: 85000, diets: ['vg', 'gf'] },
      { id: 'croquettes', name: 'Croquet thịt hun khói', description: 'Sốt aioli, hành kiệu ngâm', price: 135000, diets: [], notAt: ['capitol-hill'] },
      { id: 'flatbread', name: 'Bánh dẹt nướng lửa', description: 'Phô mai stracciatella, cà chua, dầu húng quế', price: 165000, diets: ['v'], signature: true, photo: 'flatbread' },
    ],
  },
  {
    id: 'small',
    title: 'Món nhắm',
    items: [
      { id: 'wings', name: 'Cánh gà sốt than', description: 'Tỏi đen, mật ong, vừng rang', price: 165000, diets: ['spicy'], signature: true, photo: 'wings' },
      { id: 'leeks', name: 'Hành boaro nướng', description: 'Sốt romesco, hạt phỉ, giấm rượu sherry', price: 145000, diets: ['vg', 'gf'], signature: true, photo: 'leeks' },
      { id: 'carrots', name: 'Cà rốt nướng than', description: 'Sữa chua labneh, dukkah, sốt lá cà rốt', price: 135000, diets: ['v', 'gf'] },
      { id: 'tartare', name: 'Bò tái kiểu Pháp', description: 'Lòng đỏ trứng xông khói, caper, bánh lúa mạch', price: 195000, diets: [] },
      { id: 'squid', name: 'Mực nướng', description: 'Sốt nduja, đậu trắng, gremolata', price: 185000, diets: ['gf', 'spicy'] },
      { id: 'burrata', name: 'Burrata', description: 'Đào nướng, hạt dẻ cười, giấm balsamic lâu năm', price: 175000, diets: ['v', 'gf'] },
    ],
  },
  {
    id: 'fire',
    title: 'Từ bếp than',
    note: 'Nướng trên than nhãn, rắc muối biển Phú Quốc. Phần lớn dành cho hai người trở lên.',
    items: [
      { id: 'skewers', name: 'Xiên đùi gà nướng', description: 'Sốt tare, hành lá nướng', price: 245000, diets: ['gf'], signature: true, photo: 'skewers' },
      { id: 'halibut', name: 'Cá nguyên con nướng', description: 'Cá chợ sáng, sốt salsa verde, chanh nướng', price: 385000, diets: ['gf'] },
      { id: 'shortrib', name: 'Sườn non hun khói', description: 'Hun mười hai tiếng, kem cải ngựa, dưa góp', price: 425000, diets: ['gf'] },
      { id: 'pork', name: 'Sườn heo nướng', description: 'Mứt táo mù tạt, xô thơm, da giòn', price: 345000, diets: ['gf'] },
      { id: 'ribeye', name: 'Bò ribeye ủ khô', description: '900 g cho hai người, bơ tuỷ xương', price: 1290000, diets: ['gf'] },
      { id: 'celeriac', name: 'Củ cần tây bọc muối nướng', description: 'Bơ nâu miso, óc chó, xô thơm chiên', price: 265000, diets: ['v', 'gf'] },
      { id: 'brisket', name: 'Ức bò nướng than nhãn', description: 'Chỉ thứ năm, hành ngâm, bánh mì trắng', price: 365000, diets: [], notAt: ['east-village', 'williamsburg', 'west-loop', 'silver-lake', 'capitol-hill'] },
    ],
  },
  {
    id: 'sides',
    title: 'Món ăn kèm',
    items: [
      { id: 'potatoes', name: 'Khoai tây than', description: 'Đập dập, mỡ bò, muối hương thảo', price: 95000, diets: ['gf'] },
      { id: 'greens', name: 'Rau xanh nướng', description: 'Tỏi, ớt, chanh', price: 95000, diets: ['vg', 'gf', 'spicy'] },
      { id: 'salad', name: 'Salad xà lách', description: 'Sữa bơ, hẹ, hạt rang', price: 105000, diets: ['v', 'gf'] },
      { id: 'corn', name: 'Bắp nướng than', description: 'Bơ chipotle, phô mai cotija, chanh xanh', price: 95000, diets: ['v', 'gf', 'spicy'] },
    ],
  },
  {
    id: 'sweet',
    title: 'Tráng miệng',
    items: [
      { id: 'cheesecake', name: 'Bánh phô mai cháy', description: 'Kiểu Basque, anh đào, muối biển', price: 125000, diets: ['v'], signature: true, photo: 'cheesecake' },
      { id: 'sundae', name: 'Kem sundae mật ong khói', description: 'Vụn bơ nâu, kẹo mật', price: 115000, diets: ['v'] },
      { id: 'pear', name: 'Lê nướng than', description: 'Vụn yến mạch, kem sorbet dừa', price: 115000, diets: ['vg'] },
    ],
  },
  {
    id: 'drinks',
    title: 'Đồ uống',
    note: 'Danh sách rượu vang đầy đủ có ở mọi chi nhánh. Hỏi danh sách hầm rượu ở Phú Mỹ Hưng.',
    items: [
      { id: 'smoke', name: 'Khói & gương', description: 'Mezcal, Aperol, bưởi hồng, muối', price: 185000, diets: ['vg', 'gf'] },
      { id: 'martini', name: 'Martini than', description: 'Gin, vermouth khô, ô liu xông khói', price: 195000, diets: ['vg', 'gf'] },
      { id: 'spritz', name: 'Spritz vườn', description: 'Không cồn, nước nho xanh, tonic, cỏ xạ hương', price: 115000, diets: ['vg', 'gf'] },
      { id: 'lager', name: 'Bia vàng nhà nấu', description: 'Nấu riêng cho từng thành phố, 330 ml', price: 95000, diets: ['vg'] },
    ],
  },
]

export const MENU_COPY = {
  title: 'Thực đơn',
  aside: '(mùa thu)',
  intro: 'Thực đơn theo mùa nướng trên than nhãn. Giá tính bằng VNĐ; nhóm từ sáu khách trở lên cộng 10% phí phục vụ.',
  location: 'Đang xem món có ở',
  allLocations: 'Tất cả chi nhánh',
  search: 'Tìm món',
  filters: 'Khẩu vị',
  notHere: 'Không có ở',
  allergens: 'Vui lòng báo phục vụ trước khi gọi món nếu bạn dị ứng. Bếp dùng chung chậu, chảo có hạt, gluten, sữa và hải sản, nên không thể cam kết món nào hoàn toàn không có dấu vết.',
  empty: { title: 'Không có món phù hợp', body: 'Xoá bộ lọc hoặc thử từ khác, như “than” hoặc “muối”.' },
  signatures: 'Đặc trưng',
}

/* ------------------------------------------------------------------ */
/* Trang chủ                                                           */
/* ------------------------------------------------------------------ */

export const HOME = {
  meta: {
    service: { label: 'Bếp', value: 'Nướng than hoa' },
    location: { label: 'Chi nhánh đầu', value: 'Lê Thánh Tôn', sub: 'Quận 1, TP.HCM', to: '/locations/east-village' },
    founder: { label: 'Sáng lập', value: 'Nguyễn Văn Thành' },
  },
  heroAlt: 'Cánh gà sốt than rắc vừng trên giấy nến, bát sốt ớt bên cạnh',
  intro: {
    eyebrow: 'Từ năm 2011',
    text: 'Chúng tôi bắt đầu với mười hai ghế quầy quanh một bếp than. Giờ đã có sáu chi nhánh ở TP.HCM, Hà Nội và Đà Nẵng; quán nào cũng nướng than, rắc muối bằng tay và đóng bếp khi than tàn.',
    stats: [
      { value: '6', label: 'Chi nhánh' },
      { value: '610', label: 'Chỗ ngồi mỗi tối' },
      { value: '41', label: 'Nông trại, vựa liên kết' },
      { value: '1', label: 'Bếp than mỗi quán' },
    ],
  },
  signatures: { title: 'Từ bếp than', aside: '(món đặc trưng)', cta: 'Xem toàn bộ thực đơn' },
  locations: { title: 'Sáu chi nhánh', aside: '(một bếp than)', cta: 'Tất cả chi nhánh' },
  chef: {
    eyebrow: 'Sáng lập & bếp trưởng',
    quote: '“Lửa không nói dối. Nó cho thấy đúng thứ bạn đặt lên, nên chúng tôi chỉ đặt lên đó nguyên liệu tử tế.”',
    name: 'Nguyễn Văn Thành',
    role: 'Sáng lập, bếp trưởng điều hành',
    cta: 'Đọc câu chuyện của quán',
  },
  events: { title: 'Quanh bàn ăn', aside: '(sự kiện)', cta: 'Tất cả sự kiện' },
  privateDining: {
    title: 'Tiệc riêng',
    body: 'Bốn chi nhánh có phòng riêng cho 18 tới 70 khách: sinh nhật, tiệc cưới nhỏ, bữa tối của đội bạn cứ hoãn mãi.',
    cta: 'Lên kế hoạch tiệc',
  },
  reserve: {
    title: 'Kéo ghế ngồi',
    body: 'Đặt bàn trước tối đa 60 ngày. Vài ghế quầy luôn được giữ lại cho khách ghé ngang.',
    cta: 'Đặt bàn',
  },
}

/* ------------------------------------------------------------------ */
/* Đặt bàn                                                             */
/* ------------------------------------------------------------------ */

export const RESERVATIONS = {
  title: 'Đặt bàn',
  aside: '(trước tối đa 60 ngày)',
  intro: 'Chọn chi nhánh, ngày và số khách rồi chọn giờ. Nhóm từ chín khách trở lên vui lòng liên hệ đặt tiệc riêng.',
  steps: ['Chi nhánh & ngày', 'Giờ', 'Thông tin'],
  location: 'Chi nhánh',
  party: 'Số khách',
  date: 'Ngày',
  findTimes: 'Xem giờ trống',
  loadingTimes: 'Đang kiểm tra bàn trống',
  noTimes: { title: 'Hết bàn', body: 'Hôm đó kín bàn. Chọn ngày khác, hoặc ghé nhận số/ghế quầy cho khách tới trực tiếp.' },
  closed: { title: 'Hôm đó quán nghỉ', body: 'Chi nhánh này nghỉ đúng ngày trong tuần bạn chọn. Chọn ngày khác hoặc quán khác.' },
  timesTitle: 'Giờ còn bàn',
  seating: 'Khu vực',
  seatingOptions: [
    { value: 'dining', label: 'Phòng ăn' },
    { value: 'counter', label: 'Quầy bếp' },
    { value: 'patio', label: 'Sân vườn / sân thượng' },
  ],
  occasion: 'Dịp gì',
  occasions: ['Không có', 'Sinh nhật', 'Kỷ niệm', 'Hẹn hò', 'Tiếp khách', 'Ăn mừng'],
  name: 'Họ và tên',
  email: 'Email',
  phone: 'Số điện thoại',
  notes: 'Cần lưu ý thêm điều gì?',
  notesHint: 'Dị ứng, xe lăn, ghế em bé. Tối đa 300 ký tự.',
  policy: 'Tôi hiểu bàn được giữ 15 phút và cần huỷ trước 24 giờ.',
  submit: 'Xác nhận đặt bàn',
  back: 'Quay lại',
  next: 'Tiếp tục',
  confirmed: {
    title: 'Đã giữ bàn cho bạn',
    body: 'Chúng tôi đã lưu lịch này trong trình duyệt. Trang thật sẽ gửi email xác nhận ngay lúc này.',
    reference: 'Mã đặt bàn',
    manage: 'Xem lịch đặt của tôi',
    another: 'Đặt thêm bàn khác',
  },
  conflict: 'Vừa có khách lấy mất giờ đó. Chọn giờ khác nhé.',
  genericError: 'Không kết nối được sổ đặt bàn. Kiểm tra mạng rồi thử lại.',
}

export const BOOKINGS = {
  title: 'Lịch đặt của bạn',
  aside: '(trên máy này)',
  intro: 'Bàn và vé sự kiện bạn đã đặt trên máy này. Huỷ trước giờ tối thiểu 24 tiếng.',
  upcoming: 'Sắp tới',
  past: 'Đã qua và đã huỷ',
  empty: { title: 'Chưa có lịch đặt nào', body: 'Khi bạn đặt bàn hoặc đặt chỗ sự kiện, chúng sẽ hiện ở đây.', cta: 'Đặt bàn' },
  cancel: 'Huỷ lịch',
  cancelTitle: 'Huỷ lịch đặt này?',
  cancelBody: 'Bàn sẽ trả lại sổ đặt, nếu đổi ý chúng tôi không giữ được nữa.',
  keep: 'Giữ lại',
  confirmCancel: 'Huỷ luôn',
  cancelled: 'Đã huỷ',
  cancelledToast: 'Đã huỷ lịch đặt',
}

/* ------------------------------------------------------------------ */
/* Sự kiện và tiệc riêng                                               */
/* ------------------------------------------------------------------ */

export type EventItem = {
  id: string
  title: string
  date: string
  time: string
  location: string
  price: number
  seats: number
  seatsLeft: number
  kind: 'Supper' | 'Class' | 'Tasting' | 'Music'
  description: string
  photo: PhotoKey
}

export const EVENTS: EventItem[] = [
  { id: 'whole-hog', title: 'Tiệc heo nguyên con', date: '2026-11-22', time: '19:00', location: 'williamsburg', price: 950000, seats: 40, seatsLeft: 12, kind: 'Supper', description: 'Một con heo nuôi thả, tám món từ đầu tới đuôi. Bàn dài, món chia chung, kèm rượu táo vùng Đồng Nai.', photo: 'williamsburg' },
  { id: 'fire-class', title: 'Học nướng than', date: '2026-11-29', time: '11:00', location: 'west-loop', price: 1400000, seats: 12, seatsLeft: 4, kind: 'Class', description: 'Ba tiếng bên bếp than cùng bếp trưởng Lê Quốc Dũng: nhóm lửa, canh than, nướng xong thì cả lớp ngồi ăn.', photo: 'chef' },
  { id: 'natural-wine', title: 'Đêm rượu vang tự nhiên', date: '2026-12-04', time: '18:30', location: 'silver-lake', price: 650000, seats: 30, seatsLeft: 0, kind: 'Tasting', description: 'Sáu chai vang tự nhiên, nói chuyện trực tuyến cùng nhà sản xuất, kèm món nhắm từ bếp sân thượng.', photo: 'silverLake' },
  { id: 'courtyard-sessions', title: 'Nhạc sân trong', date: '2026-12-10', time: '20:00', location: 'east-austin', price: 0, seats: 120, seatsLeft: 64, kind: 'Music', description: 'Nhạc sống miễn phí ở sân trong tối thứ năm. Tuần này: ban nhạc sáu người hát dân ca Bắc Bộ. Đặt bàn trước để chắc chắn có ghế.', photo: 'eastAustin' },
  { id: 'shellfish', title: 'Hải sản & khói', date: '2026-12-13', time: '19:00', location: 'east-village', price: 850000, seats: 24, seatsLeft: 9, kind: 'Supper', description: 'Cua, ghẹ và hàu xông khói than: bữa tối năm món ở quầy cùng bếp trưởng Hoàng Nhật Nam từ Đà Nẵng ra.', photo: 'capitolHill' },
  { id: 'new-year', title: 'Bếp than cuối năm', date: '2026-12-31', time: '20:30', location: 'east-village', price: 1850000, seats: 64, seatsLeft: 22, kind: 'Supper', description: 'Thực đơn tất niên tại quầy đầu tiên trên Lê Thánh Tôn, kèm một ly rượu sâm banh lúc giao thừa.', photo: 'eastVillage' },
]

export const EVENTS_COPY = {
  title: 'Sự kiện',
  aside: '(và tiệc riêng)',
  intro: 'Tiệc tối, lớp học và đêm nếm rượu ở cả sáu chi nhánh. Số chỗ có hạn, ai đặt trước được trước.',
  filterAll: 'Tất cả chi nhánh',
  book: 'Đặt chỗ',
  soldOut: 'Hết chỗ',
  free: 'Miễn phí',
  left: (n: number) => (n === 1 ? 'Còn 1 chỗ' : `Còn ${n} chỗ`),
  perGuest: 'mỗi khách',
  empty: { title: 'Chi nhánh này chưa có sự kiện', body: 'Lịch sự kiện của quán đang trống. Chọn quán khác, hoặc đăng ký nhận thư để biết trước.' },
  modal: {
    title: 'Đặt chỗ',
    seats: 'Số chỗ',
    name: 'Họ và tên',
    email: 'Email',
    total: 'Tạm tính',
    note: 'Demo: chưa thu tiền. Trang thật sẽ chuyển sang cổng thanh toán ở bước này.',
    submit: 'Giữ chỗ',
    done: 'Đã giữ chỗ',
    doneBody: 'Lưu vào lịch đặt của bạn trong trình duyệt này.',
  },
}

export const PRIVATE_DINING = {
  title: 'Tiệc riêng',
  intro: 'Kể sơ qua ý định của bạn, quản lý sự kiện của chi nhánh sẽ phản hồi trong một ngày làm việc kèm thực đơn và báo giá.',
  location: 'Chi nhánh mong muốn',
  date: 'Ngày mong muốn',
  guests: 'Số khách',
  format: 'Hình thức',
  formats: ['Tiệc ngồi bàn', 'Tiệc đứng', 'Tiệc trưa', 'Bao trọn quán'],
  budget: 'Ngân sách mỗi khách',
  budgets: ['Dưới 800.000 đ', '800.000 – 1.500.000 đ', '1,5 – 2,5 triệu đ', 'Trên 2,5 triệu đ'],
  name: 'Họ và tên',
  email: 'Email',
  company: 'Công ty (không bắt buộc)',
  message: 'Kể về buổi tiệc',
  submit: 'Gửi yêu cầu',
  done: { title: 'Đã gửi yêu cầu', body: 'Cảm ơn bạn. Chúng tôi trả lời trong một ngày làm việc. Mã tham chiếu của bạn là' },
}

/* ------------------------------------------------------------------ */
/* Câu chuyện                                                          */
/* ------------------------------------------------------------------ */

export const ABOUT = {
  title: 'Câu chuyện',
  aside: '(từ năm 2011)',
  meta: [
    { label: 'Thành lập', value: '2011, TP.HCM' },
    { label: 'Chi nhánh', value: 'Sáu quán, ba thành phố' },
    { label: 'Đội ngũ', value: '320 người' },
  ],
  story: [
    'Bếp trưởng Nguyễn Văn Thành mở Lửa & Muối đầu tiên trên Lê Thánh Tôn với một bếp than mượn, mười hai ghế quầy và mấy thùng than nhãn mua từ Bến Tre. Thực đơn đêm đó là bất cứ thứ gì nướng vừa chín tới, rắc muối biển Phú Quốc.',
    'Khách quay lại vì cánh gà. Rồi vì hành boaro. Rồi vì cảm giác được ngồi ăn ngay cạnh bếp. Chi nhánh nào mở sau cũng làm theo cách đó: một bếp than ở giữa, than địa phương, chợ sáng trong tỉnh và một bếp trưởng tự viết thực đơn riêng dựa trên nền chung.',
  ],
  timeline: [
    { year: '2011', text: 'Lê Thánh Tôn mở cửa với mười hai ghế quầy và một bếp than.' },
    { year: '2014', text: 'Thảo Điền, ngôi nhà vườn cạnh sông Sài Gòn.' },
    { year: '2016', text: 'Phú Mỹ Hưng mở tầng lửng tiệc riêng đầu tiên.' },
    { year: '2018', text: 'Hoàn Kiếm, Hà Nội: sân trong cổ, bếp than nhãn Hưng Yên.' },
    { year: '2021', text: 'Tây Hồ mở sân thượng nhìn hồ và quầy rượu vang tự nhiên.' },
    { year: '2023', text: 'Đà Nẵng, chi nhánh ven biển đầu tiên với quầy hải sản.' },
  ],
  values: [
    { title: 'Một bếp than', body: 'Quán nào cũng nướng bằng than. Than tàn là bếp đóng.' },
    { title: 'Gần nguồn hàng', body: 'Chúng tôi lấy từ 41 nông trại và vựa, mỗi nơi cách quán trong vòng một ngày xe.' },
    { title: 'Làm công bằng', body: 'Phí phục vụ tính trong lương, mọi người có bảo hiểm và bếp nghỉ hai tối mỗi tuần.' },
  ],
  chef: {
    title: 'Bếp trưởng',
    name: 'Nguyễn Văn Thành',
    body: 'Lớn lên giữa Sài Gòn và Vũng Tàu, anh Thành học nghề ở khách sạn ven biển rồi làm bếp trưởng nhiều nhà hàng trong nước trước khi mở quán nhỏ đủ để tự đứng bếp. Tối thứ sáu anh vẫn đứng quầy Lê Thánh Tôn.',
  },
  press: [
    { quote: 'Lý lẽ thuyết phục nhất cho bếp nướng than ở Sài Gòn.', source: 'Ăn & Chơi' },
    { quote: 'Gọi cánh gà hai lần. Bạn kiểu gì cũng gọi lại.', source: 'Sài Gòn Cuối Tuần' },
    { quote: 'Chuỗi mà quán nào cũng như quán đầu tiên.', source: 'Tạp chí Ẩm thực Việt' },
  ],
}

/* ------------------------------------------------------------------ */
/* Thẻ quà tặng                                                        */
/* ------------------------------------------------------------------ */

export const GIFT_CARDS = {
  title: 'Thẻ quà tặng',
  aside: '(dùng ở mọi chi nhánh)',
  intro: 'Gửi thẻ quà tặng qua email, ngay hôm nay hoặc vào ngày bạn chọn. Không hết hạn, dùng được ở cả sáu chi nhánh.',
  amount: 'Giá trị',
  amounts: [500000, 1000000, 1500000, 2500000],
  custom: 'Giá trị khác',
  customHint: 'Từ 250.000 đ tới 10.000.000 đ',
  design: 'Mẫu',
  designs: [
    { id: 'ember', label: 'Than hồng', bg: '#b23a1a', fg: '#fff7ef' },
    { id: 'salt', label: 'Muối', bg: '#f2ead9', fg: '#111111' },
    { id: 'char', label: 'Than', bg: '#1b1a18', fg: '#f2ead9' },
  ],
  to: 'Tên người nhận',
  toEmail: 'Email người nhận',
  from: 'Tên bạn',
  fromEmail: 'Email của bạn',
  message: 'Lời nhắn (không bắt buộc)',
  sendOn: 'Gửi vào ngày',
  submit: 'Gửi thẻ quà tặng',
  note: 'Demo: chưa thu tiền. Cần nối cổng thanh toán trong Worker trước khi chạy thật.',
  done: { title: 'Thẻ quà tặng đang trên đường gửi', body: 'Chúng tôi sẽ gửi email vào ngày bạn chọn. Mã quà tặng là' },
  previewTo: 'Kính gửi',
  previewFrom: 'Người gửi',
}

/* ------------------------------------------------------------------ */
/* Tuyển dụng                                                          */
/* ------------------------------------------------------------------ */

export type Role = { id: string; title: string; team: 'Kitchen' | 'Front of house' | 'Bar' | 'Support'; location: string; type: string; pay: string; summary: string }

export const CAREERS = {
  title: 'Tuyển dụng',
  aside: '(về với bếp than)',
  intro: 'Chúng tôi tuyển người thích nấu cho người khác ăn. Phí phục vụ tính trong lương, bếp nghỉ hai tối mỗi tuần và mọi người có bảo hiểm từ ngày đầu.',
  perks: [
    { title: 'Bốn ngày một tuần', body: 'Bếp nghỉ hai tối nên phần lớn vị trí làm bốn ca.' },
    { title: 'Cơm nhân viên', body: 'Bữa ngồi ăn tử tế trước mỗi ca.' },
    { title: 'Bảo hiểm từ ngày đầu', body: 'Bảo hiểm y tế, nha khoa, không cần chờ.' },
    { title: 'Học nghề ở quán khác', body: 'Mỗi năm một tuần có lương làm ở chi nhánh khác của chuỗi.' },
  ],
  filterTeam: 'Bộ phận',
  filterLocation: 'Chi nhánh',
  all: 'Tất cả',
  apply: 'Ứng tuyển',
  empty: { title: 'Hiện chưa có vị trí trống phù hợp', body: 'Cứ gửi thư cho chúng tôi. Thư hay chúng tôi luôn giữ lại.' },
  modal: {
    title: 'Ứng tuyển',
    name: 'Họ và tên',
    email: 'Email',
    phone: 'Số điện thoại (không bắt buộc)',
    link: 'Link CV hoặc hồ sơ (không bắt buộc)',
    message: 'Vì sao bạn chọn vị trí này?',
    submit: 'Gửi hồ sơ',
    done: 'Đã gửi hồ sơ',
    doneBody: 'Cảm ơn bạn. Bếp trưởng hoặc quản lý quán sẽ trả lời trong một tuần.',
  },
  roles: [
    { id: 'sous-ev', title: 'Bếp phó', team: 'Kitchen', location: 'east-village', type: 'Toàn thời gian', pay: '18–22 triệu/tháng', summary: 'Đứng quầy ba tối mỗi tuần và phụ trách sơ chế, gọi hàng cho bếp than.' },
    { id: 'line-wb', title: 'Nhân viên bếp nướng', team: 'Kitchen', location: 'williamsburg', type: 'Toàn thời gian', pay: '10–13 triệu/tháng', summary: 'Đứng bếp than suốt giờ tối. Hai năm kinh nghiệm bếp nóng, ưu tiên đã làm bếp nướng.' },
    { id: 'server-wl', title: 'Phục vụ', team: 'Front of house', location: 'west-loop', type: 'Toàn thời gian hoặc bán thời gian', pay: '9–12 triệu/tháng kèm phí phục vụ', summary: 'Phụ trách khu tám bàn và tầng lửng tiệc riêng các tối có sự kiện.' },
    { id: 'bar-ea', title: 'Bartender', team: 'Bar', location: 'east-austin', type: 'Toàn thời gian', pay: '10–13 triệu/tháng kèm phí phục vụ', summary: 'Quầy bar đông nhất chuỗi. Pha cho 140 khách mỗi tối và sân trong tối thứ năm.' },
    { id: 'host-sl', title: 'Lễ tân đón khách', team: 'Front of house', location: 'silver-lake', type: 'Bán thời gian', pay: '7–9 triệu/tháng kèm phí phục vụ', summary: 'Gương mặt đầu tiên và cuối cùng của tối: sổ đặt bàn, cửa ra vào và danh sách chờ sân thượng.' },
    { id: 'pastry-ch', title: 'Nhân viên bánh ngọt', team: 'Kitchen', location: 'capitol-hill', type: 'Toàn thời gian', pay: '9–12 triệu/tháng', summary: 'Bánh mì buổi sáng, tráng miệng cho giờ tối. Biết gấp lớp bơ là một lợi thế.' },
    { id: 'events-ny', title: 'Quản lý sự kiện', team: 'Support', location: 'east-village', type: 'Toàn thời gian', pay: '20–26 triệu/tháng', summary: 'Lên kế hoạch và điều phối tiệc riêng ở hai chi nhánh TP.HCM, từ lúc nhận yêu cầu tới khi tiễn khách cuối cùng.' },
  ] satisfies Role[],
}

/* ------------------------------------------------------------------ */
/* Liên hệ                                                             */
/* ------------------------------------------------------------------ */

export const CONTACT = {
  title: 'Liên hệ',
  aside: '(chúng tôi đọc hết)',
  intro: 'Cần hỏi về đặt bàn, gọi trực tiếp chi nhánh. Mọi việc khác, viết cho chúng tôi và chúng tôi trả lời trong hai ngày làm việc.',
  channels: [
    { label: 'Chung', value: 'xinchao@lua-muoi.vn', href: 'mailto:xinchao@lua-muoi.vn' },
    { label: 'Tiệc riêng', value: 'tiecrieng@lua-muoi.vn', href: 'mailto:tiecrieng@lua-muoi.vn' },
    { label: 'Báo chí', value: 'baochi@lua-muoi.vn', href: 'mailto:baochi@lua-muoi.vn' },
  ],
  topic: 'Chủ đề',
  topics: ['Câu hỏi chung', 'Góp ý sau bữa ăn', 'Đồ bỏ quên', 'Báo chí', 'Nhà cung cấp'],
  location: 'Chi nhánh (không bắt buộc)',
  noLocation: 'Không liên quan chi nhánh nào',
  name: 'Họ và tên',
  email: 'Email',
  message: 'Nội dung',
  submit: 'Gửi lời nhắn',
  done: { title: 'Đã gửi lời nhắn', body: 'Cảm ơn bạn đã viết. Chúng tôi trả lời trong hai ngày làm việc.' },
  faqTitle: 'Câu hỏi hay gặp',
  faq: [
    { q: 'Có nhận khách ghé ngang không?', a: 'Có. Mỗi tối quán đều giữ ghế quầy và ghế bar cho khách tới trực tiếp. Cuối tuần nên tới sớm.' },
    { q: 'Có phục vụ được khách dị ứng không?', a: 'Bạn báo lúc đặt bàn và báo lại khi ngồi xuống. Phần lớn món điều chỉnh được, nhưng bếp dùng chung nhiều loại nguyên liệu gây dị ứng.' },
    { q: 'Có quy định trang phục không?', a: 'Không. Cứ mặc thoải mái.' },
    { q: 'Có phí phục vụ không?', a: 'Phí phục vụ đã tính trong giá món. Nhóm từ sáu khách cộng thêm 10%, toàn bộ phần này dành cho nhân viên.' },
    { q: 'Tôi có được mang bánh kem vào không?', a: 'Được. Quán bày ra đĩa và không thu phí bánh cho tiệc sinh nhật.' },
  ],
}

/* ------------------------------------------------------------------ */
/* Khác                                                                */
/* ------------------------------------------------------------------ */

export const NOT_FOUND = {
  title: 'Không tìm thấy trang',
  aside: '(404)',
  body: 'Trang này tắt lửa rồi. Có thể trang đã chuyển chỗ, hoặc link gõ sai.',
  home: 'Về trang chủ',
  menu: 'Xem thực đơn',
}

export const COMMON = {
  reserve: 'Đặt bàn',
  skip: 'Bỏ qua tới nội dung',
  menuOpen: 'Mở menu',
  menuClose: 'Đóng menu',
  newsletterLabel: 'Địa chỉ email',
  newsletterSubmit: 'Đăng ký',
  newsletterDone: 'Đã thêm vào danh sách. Hẹn gặp trong hộp thư.',
  openNow: 'Đang mở',
  closedNow: 'Đang đóng',
  opensAt: (t: string) => `Mở lúc ${t}`,
  closesAt: (t: string) => `Đến ${t}`,
  directions: 'Chỉ đường',
  call: 'Gọi điện',
  reserveHere: 'Đặt bàn ở đây',
  hours: 'Giờ mở cửa',
  details: 'Chi tiết',
  features: 'Tại chi nhánh này',
  privateRoom: 'Phòng riêng',
  gettingHere: 'Đi lại thế nào',
  upcoming: 'Sắp tới ở quán này',
  required: 'Bắt buộc',
}

export const DAYS = ['Chủ nhật', 'Thứ hai', 'Thứ ba', 'Thứ tư', 'Thứ năm', 'Thứ sáu', 'Thứ bảy']
