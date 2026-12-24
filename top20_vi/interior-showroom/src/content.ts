// Toàn bộ chữ và dữ liệu mẫu cho website Nhà Xinh — Showroom Nội Thất.
// Ảnh lấy qua IMG bên dưới; giữ nguyên tên file trong public/images.

const img = (name: string) => `/images/${name}.webp`

export const IMG = {
  hero: img('hero'),
  bedroom: img('bedroom'),
  fireside: img('fireside'),
  mirror: img('mirror'),
  curtain: img('curtain'),
  linen: img('linen'),
  shadow: img('shadow'),
  showroom: img('showroom'),
  dining: img('dining'),
  kitchen: img('kitchen'),
  sofa: img('p-sofa'),
  chair: img('p-chair'),
  table: img('p-table'),
  diningTable: img('p-dining'),
  lamp: img('p-lamp'),
  stool: img('p-stool'),
  bed: img('p-bed'),
  vessels: img('p-vessel'),
} as const

export const SITE = {
  name: 'Nhà Xinh',
  role: 'Showroom nội thất và xưởng thiết kế',
  email: 'xinchao@nhaxinh.vn',
  phone: '028 7300 1729',
  address: ['189 Nguyễn Văn Hưởng, Thảo Điền, TP.HCM', '68 Lê Lợi, Bến Nghé, Quận 1, TP.HCM', '12 Tràng Tiền, Hoàn Kiếm, Hà Nội'],
  hours: [
    { days: 'Thứ 2 – Thứ 6', time: '8:30 – 18:00' },
    { days: 'Thứ 7', time: '9:00 – 18:00' },
    { days: 'Chủ nhật', time: '9:00 – 17:00' },
  ],
  social: [
    { label: 'Instagram', href: 'https://instagram.com' },
    { label: 'Pinterest', href: 'https://pinterest.com' },
  ],
  currency: 'VND',
}

export const NAV = [
  { to: '/collection', label: 'Bộ sưu tập' },
  { to: '/projects', label: 'Dự án' },
  { to: '/studio', label: 'Showroom' },
  { to: '/journal', label: 'Tạp chí' },
  { to: '/consultation', label: 'Đặt lịch xem' },
] as const

// Dòng tiêu đề dùng {X} để đánh dấu chữ cái đầu in kiểu thư pháp.
export const HOME = {
  hero: {
    lines: ['Chất liệu.', '{N}ghề tay.', 'Không gian.'],
    body: 'Nhà Xinh là showroom nội thất và xưởng thiết kế tại TP.HCM. Chúng tôi chọn gỗ óc chó, sồi tự nhiên, đá cẩm thạch và vải lanh, rồi làm từng món cho vừa đúng căn nhà bạn.',
    cta: { label: 'Đặt lịch tư vấn', to: '/consultation' },
    scroll: 'Cuộn xuống để xem',
  },
  about: {
    eyebrow: 'Về Nhà Xinh',
    title: ['{L}àm nghề', 'đã 14 năm'],
    body: 'Chúng tôi tin một căn phòng đẹp phải đẹp từ trong ra ngoài: đúng ánh sáng, đúng chất liệu, vừa vặn với cách bạn sống mỗi ngày. Từng món nội thất đều có lý do để ở lại.',
    cta: { label: 'Xem showroom', to: '/studio' },
    stats: [
      { value: '14', label: 'Năm làm nghề' },
      { value: '320+', label: 'Căn hộ đã hoàn thiện' },
      { value: '38', label: 'Xưởng mộc đồng hành' },
    ],
  },
  approach: {
    eyebrow: 'Quy trình',
    title: '{C}ách chúng tôi làm',
    sub: 'Bốn bước rõ ràng',
  },
  collection: {
    eyebrow: 'Showroom',
    title: ['{N}hững món', 'để ở lâu dài'],
    body: 'Sofa, bàn, đèn và đồ trang trí từ xưởng mộc của Nhà Xinh cùng vài xưởng thủ công quen mặt. Món nào cũng có sẵn trên sàn showroom Thảo Điền để bạn ngồi thử.',
    cta: { label: 'Xem bộ sưu tập', to: '/collection' },
  },
  projects: {
    eyebrow: 'Dự án tiêu biểu',
    title: ['Những căn nhà', 'đã {x}ong'],
    cta: { label: 'Tất cả dự án', to: '/projects' },
  },
  journal: {
    eyebrow: 'Tạp chí',
    title: ['Ghi chép từ', '{x}ưởng'],
    cta: { label: 'Đọc tạp chí', to: '/journal' },
  },
  visit: {
    eyebrow: 'Ghé showroom',
    title: ['Đến {n}gồi', 'một lát'],
    body: 'Đặt một tiếng cùng nhà thiết kế Nhà Xinh để đi quanh showroom và thử từng món, hoặc một buổi tư vấn trọn vẹn cho một phòng hay cả căn hộ. Cứ mang theo bản vẽ, ảnh chụp và mẫu vải bạn thích.',
    cta: { label: 'Đặt lịch tham quan', to: '/consultation' },
  },
}

export type Step = { n: number; title: string; body: string; image: string; duration: string; deliverables: string[] }

export const STEPS: Step[] = [
  {
    n: 1,
    title: 'Khảo sát và lắng nghe',
    body: 'Bắt đầu bằng việc đo hiện trạng và nghe bạn kể về nếp sinh hoạt: nhà mấy người, ăn cơm ở đâu, có hay tiếp khách không. Từ đó mới bàn tới hình dung cho không gian.',
    image: IMG.mirror,
    duration: '2–3 tuần',
    deliverables: ['Khảo sát và đo đạc hiện trạng', 'Phỏng vấn nhu cầu sử dụng', 'Định hướng màu, chất liệu'],
  },
  {
    n: 2,
    title: 'Phương án và vật liệu',
    body: 'Mặt bằng, phối cảnh và một bảng vật liệu thật: gỗ, đá, vải, kính. Bạn được cầm trên tay từng mẫu trước khi đặt hàng.',
    image: IMG.linen,
    duration: '4–6 tuần',
    deliverables: ['Các phương án bố trí', 'Bảng vật liệu và hoàn thiện', 'Ý tưởng chiếu sáng', 'Dự toán sơ bộ'],
  },
  {
    n: 3,
    title: 'Thiết kế chi tiết và sản xuất',
    body: 'Xưởng Nhà Xinh triển khai bản vẽ từng khớp gỗ, đặt đóng sofa, đèn và bàn theo kích thước phòng. Đội công trình theo sát từng ngày thi công tại nhà.',
    image: IMG.kitchen,
    duration: '8–16 tuần',
    deliverables: ['Bản vẽ đồ gỗ và chiếu sáng', 'Danh mục nội thất, vải bọc', 'Giám sát thi công tại chỗ'],
  },
  {
    n: 4,
    title: 'Lắp đặt và hoàn thiện',
    body: 'Nội thất về nhà, tranh treo lên, giường kê xong là dọn lại một lượt. Chúng tôi bàn giao kèm sổ bảo quản từng loại chất liệu.',
    image: IMG.curtain,
    duration: '1–2 tuần',
    deliverables: ['Giao và lắp đặt', 'Bày biện, treo tranh', 'Sổ hướng dẫn bảo quản'],
  },
]

export type Finish = { name: string; hex: string }
export type Product = {
  slug: string
  name: string
  category: Category
  material: Material
  price: number
  image: string
  maker: string
  leadTime: string
  dimensions: { w: number; d: number; h: number }
  finishes: Finish[]
  summary: string
  details: string[]
  isNew?: boolean
}

export const CATEGORIES = ['Sofa & ghế', 'Bàn', 'Đèn', 'Phòng ngủ', 'Trang trí'] as const
export type Category = (typeof CATEGORIES)[number]
export const MATERIALS = ['Vải bố', 'Gỗ sồi', 'Gỗ óc chó', 'Đá travertine', 'Vải lanh', 'Giấy washi', 'Gốm đá'] as const
export type Material = (typeof MATERIALS)[number]

export const SORTS = [
  { value: 'featured', label: 'Nổi bật' },
  { value: 'price-asc', label: 'Giá thấp đến cao' },
  { value: 'price-desc', label: 'Giá cao đến thấp' },
  { value: 'name', label: 'Tên A – Z' },
] as const
export type Sort = (typeof SORTS)[number]['value']

const BOUCLE: Finish[] = [
  { name: 'Vải bố màu yến mạch', hex: '#e9e0d2' },
  { name: 'Vải bố màu đất nung', hex: '#c7a58a' },
  { name: 'Vải bố màu tro', hex: '#a29d95' },
]

export const PRODUCTS: Product[] = [
  {
    slug: 'ora-sofa',
    name: 'Sofa Ora',
    category: 'Sofa & ghế',
    material: 'Vải bố',
    price: 48900000,
    image: IMG.sofa,
    maker: 'Xưởng Nhà Xinh, Thảo Điền',
    leadTime: '10–12 tuần',
    dimensions: { w: 284, d: 102, h: 72 },
    finishes: BOUCLE,
    summary: 'Sofa module dáng thấp, bo cong, bọc vải bố len dày. Ba module ghép lại thành vòng cung hoặc kéo dài thành một hàng.',
    details: ['Khung sắt thép sơn tĩnh điện, lò xo đàn hồi', 'Đệm mút nỉ phủ lông vũ', 'Vỏ bọc tháo rời, giặt khô được', 'Ba cách ghép cho ba kiểu phòng khách'],
    isNew: true,
  },
  {
    slug: 'lune-lounge-chair',
    name: 'Ghế thư giãn Lune',
    category: 'Sofa & ghế',
    material: 'Vải bố',
    price: 19500000,
    image: IMG.chair,
    maker: 'Xưởng Nhà Xinh, Thảo Điền',
    leadTime: '8–10 tuần',
    dimensions: { w: 92, d: 86, h: 74 },
    finishes: BOUCLE,
    summary: 'Ghế lòng chảo bọc vải bố trên chân gỗ sồi tiện tròn. Sâu vừa đủ để ngồi xếp chân, dựng vừa đủ để đọc sách buổi tối.',
    details: ['Chân gỗ sồi tiện tròn', 'Xoay 360°, tự trả về nhẹ', 'Vải bố len phối lông cừu', 'Đóng theo đơn tại Thảo Điền'],
  },
  {
    slug: 'sill-coffee-table',
    name: 'Bàn trà Sill',
    category: 'Bàn',
    material: 'Đá travertine',
    price: 16400000,
    image: IMG.table,
    maker: 'Xưởng đá Bình Dương',
    leadTime: '6–8 tuần',
    dimensions: { w: 110, d: 110, h: 34 },
    finishes: [
      { name: 'Đá travertine mài mịn', hex: '#d9c6ad' },
      { name: 'Đá travertine trám', hex: '#cbb497' },
    ],
    summary: 'Mặt bàn tròn nguyên tấm đá travertine trên chân trống dày. Mài tay tới bề mặt nhám mát, chạm vào thấy dịu.',
    details: ['Đá travertine nhập khẩu, trám hoặc để lỗ tự nhiên', 'Phủ dung dịch chống thấm, chống ố cà phê', 'Hai người giao và đặt bàn tại nhà', 'Mỗi tấm đá một vân riêng'],
  },
  {
    slug: 'tor-dining-table',
    name: 'Bàn ăn Tor',
    category: 'Bàn',
    material: 'Gỗ sồi',
    price: 36800000,
    image: IMG.diningTable,
    maker: 'Xưởng Nhà Xinh, Thảo Điền',
    leadTime: '12–14 tuần',
    dimensions: { w: 200, d: 110, h: 75 },
    finishes: [
      { name: 'Sồi hun khói', hex: '#6e4b31' },
      { name: 'Sồi tự nhiên', hex: '#b88a5c' },
      { name: 'Sồi tẩy trắng', hex: '#d8c3a4' },
    ],
    summary: 'Mặt gỗ sồi nguyên tấm dày 4 cm, chân trụ soi rãnh dọc. Đủ chỗ cho tám người ngồi ăn cơm tối.',
    details: ['Gỗ sồi FSC, độ ẩm 8–10% phù hợp khí hậu miền Nam', 'Phủ dầu lau gỗ tự nhiên', 'Ngồi 6–8 người', 'Nhận đặt kích thước dài hơn'],
  },
  {
    slug: 'veil-floor-lamp',
    name: 'Đèn cây Veil',
    category: 'Đèn',
    material: 'Giấy washi',
    price: 6900000,
    image: IMG.lamp,
    maker: 'Xưởng đèn thủ công, Huế',
    leadTime: '4–6 tuần',
    dimensions: { w: 32, d: 32, h: 168 },
    finishes: [
      { name: 'Giấy washi, chân sồi', hex: '#efe4cf' },
      { name: 'Giấy washi, chân óc chó', hex: '#5c4130' },
    ],
    summary: 'Cột giấy washi dán tay trên chân gỗ ba cạnh. Ánh sáng vàng đều, như chiếc đèn lồng để quên bên hiên.',
    details: ['Giấy dâu tằm dán thủ công từng lớp', 'Đui E27, kèm bóng LED 2700K', 'Công tắc giảm sáng bằng chân, dây dù', 'Có bán chụp thay thế'],
    isNew: true,
  },
  {
    slug: 'burl-stool',
    name: 'Đôn gỗ Burl',
    category: 'Sofa & ghế',
    material: 'Gỗ óc chó',
    price: 4200000,
    image: IMG.stool,
    maker: 'Xưởng Nhà Xinh, Thảo Điền',
    leadTime: '3–4 tuần',
    dimensions: { w: 38, d: 38, h: 46 },
    finishes: [
      { name: 'Óc chó lau dầu', hex: '#5a3a25' },
      { name: 'Sồi đốt', hex: '#2f2521' },
    ],
    summary: 'Tiện từ một khúc gỗ nguyên, để lại vết đục tay. Vừa làm đôn ngồi, vừa làm bàn để ly nước.',
    details: ['Gỗ óc chó hoặc sồi đốt nguyên khối', 'Đục tay nên mỗi chiếc một dáng', 'Phủ dầu tự nhiên', 'Dán nỉ phía dưới'],
  },
  {
    slug: 'dune-bed',
    name: 'Giường Dune',
    category: 'Phòng ngủ',
    material: 'Vải lanh',
    price: 41500000,
    image: IMG.bed,
    maker: 'Xưởng Nhà Xinh, Thảo Điền',
    leadTime: '10–12 tuần',
    dimensions: { w: 186, d: 218, h: 96 },
    finishes: [
      { name: 'Lanh màu sồi non', hex: '#d8ccb8' },
      { name: 'Lanh màu vỏ cây', hex: '#8b7462' },
    ],
    summary: 'Sàn gỗ sồi thấp, đầu giường bo tròn bọc lanh giặt mềm. Đóng khít cho nệm 180 × 200 cm.',
    details: ['Sàn và nan gỗ sồi nguyên khối', 'Áo đầu giường tháo rời', 'Vừa nệm 180 × 200 cm', 'Lắp ráp tận phòng ngủ'],
  },
  {
    slug: 'kiln-vessels',
    name: 'Bình gốm Kiln, bộ ba',
    category: 'Trang trí',
    material: 'Gốm đá',
    price: 1980000,
    image: IMG.vessels,
    maker: 'Xưởng gốm Bát Tràng',
    leadTime: 'Sẵn hàng',
    dimensions: { w: 22, d: 22, h: 38 },
    finishes: [
      { name: 'Đất, tro và than', hex: '#8c7867' },
    ],
    summary: 'Ba bình gốm nung củi, men xỉ tro. Cắm cành khô hay để trống trên kệ đều đẹp.',
    details: ['Gốm nung củi, men tro tự nhiên', 'Tráng men kín trong, giữ nước được', 'Cao 38, 30 và 22 cm', 'Mỗi bộ một vẻ riêng'],
  },
]

export type Project = {
  slug: string
  name: string
  location: string
  year: number
  type: string
  area: number
  scope: string[]
  cover: string
  gallery: string[]
  summary: string
  story: string[]
  pieces: string[]
}

export const PROJECTS: Project[] = [
  {
    slug: 'house-in-the-pines',
    name: 'Nhà vườn Thảo Điền',
    location: 'Thảo Điền, TP.HCM',
    year: 2026,
    type: 'Biệt thự vườn',
    area: 240,
    scope: ['Trọn gói nội thất', 'Đồ gỗ', 'Sofa, bàn ăn'],
    cover: IMG.bedroom,
    gallery: [IMG.bedroom, IMG.fireside, IMG.linen],
    summary: 'Căn nhà cuối tuần giữa vườn cây, vách gỗ tiện sóng bao lấy khung cửa như treo một bức tranh nhiệt đới.',
    story: [
      'Chủ nhà muốn một chỗ để chậm lại sau tuần làm việc. Chúng tôi bắt đầu từ các ô cửa: phòng nào cũng quay ra vườn, còn vách quanh đó là những dải gỗ sồi tiện tay sóng đón nắng chiều.',
      'Bên trong, bảng màu đi sát đất vườn: lanh màu yến mạch, óc chó, đá mát dưới chân. Không bề mặt nào bóng loáng, chỗ nào cũng chạm được.',
    ],
    pieces: ['dune-bed', 'burl-stool', 'veil-floor-lamp'],
  },
  {
    slug: 'atelier-flat',
    name: 'Căn hộ xưởng vẽ',
    location: 'Phường Đa Kao, Quận 1',
    year: 2025,
    type: 'Căn hộ',
    area: 118,
    scope: ['Cải tạo', 'Chiếu sáng', 'Bày biện'],
    cover: IMG.mirror,
    gallery: [IMG.mirror, IMG.shadow, IMG.curtain],
    summary: 'Căn hộ tầng bốn của một hoạ sĩ, sắp lại quanh nắng chiều và một tấm gương tròn lớn.',
    story: [
      'Căn hộ hướng tây nên tới 3 giờ chiều mới có nắng. Chúng tôi đổi vị trí bếp, mở thông sảnh và treo tấm gương sồi ghép đối diện cửa sổ để hắt nắng trở lại phòng.',
      'Tường quét vôi, bàn đá travertine và một chiếc ghế bọc duy nhất để lại đủ chỗ trống cho giá vẽ.',
    ],
    pieces: ['lune-lounge-chair', 'sill-coffee-table'],
  },
  {
    slug: 'linden-townhouse',
    name: 'Nhà phố Vĩnh Hội',
    location: 'Quận 4, TP.HCM',
    year: 2025,
    type: 'Nhà phố',
    area: 310,
    scope: ['Trọn gói nội thất', 'Bếp', 'Đồ gỗ âm tường'],
    cover: IMG.dining,
    gallery: [IMG.dining, IMG.kitchen, IMG.showroom],
    summary: 'Nhà phố ống bốn tầng, nối các tầng bằng một câu chuyện vật liệu: gỗ sồi, tường vôi và đá.',
    story: [
      'Gia đình năm người, mặt bằng hẹp và nhiều cầu thang. Mỗi tầng làm đúng một việc, dùng một vật liệu, còn cầu thang gỗ sồi là sợi dây nối tất cả lại.',
      'Bếp và phòng ăn chung tầng trệt: đảo bếp gỗ soi rãnh, mặt đá travertine và bàn dài đủ cho cả nhà vừa ăn vừa học bài.',
    ],
    pieces: ['tor-dining-table', 'kiln-vessels', 'veil-floor-lamp'],
  },
  {
    slug: 'harbour-loft',
    name: 'Penthouse Cầu Ba Son',
    location: 'Bình Thạnh, TP.HCM',
    year: 2024,
    type: 'Penthouse',
    area: 164,
    scope: ['Kiến trúc nội thất', 'Nội thất rời', 'Tranh, nghệ thuật'],
    cover: IMG.hero,
    gallery: [IMG.hero, IMG.fireside, IMG.shadow],
    summary: 'Một kho hàng cũ cải tạo, làm mềm bằng tường vôi cong, sofa sâu và sàn gỗ sồi hun khói.',
    story: [
      'Bê tông, thép và tầm nhìn ra sông. Chúng tôi uốn một mảng tường vôi cong bao lấy phòng khách, trải sàn sồi hun khói và để ánh sáng thật thấp, thật ấm.',
      'Tấm gương vòm treo trên dầm gỗ tái sử dụng làm phòng rộng gấp đôi lúc chiều muộn.',
    ],
    pieces: ['ora-sofa', 'burl-stool', 'kiln-vessels'],
  },
]

export type Post = {
  slug: string
  title: string
  category: 'Không gian' | 'Vật liệu' | 'Xưởng'
  date: string
  minutes: number
  image: string
  excerpt: string
  body: { heading?: string; text: string }[]
}

export const POSTS: Post[] = [
  {
    slug: 'spaces-that-breathe',
    title: 'Góc phòng biết thở',
    category: 'Không gian',
    date: '2026-10-28',
    minutes: 6,
    image: IMG.curtain,
    excerpt: 'Vì sao góc trống trong phòng thường là chỗ quan trọng nhất, và cách để nó yên.',
    body: [
      { text: 'Dự án nào cũng có lúc chủ nhà hỏi góc đó kê gì. Câu trả lời của chúng tôi thường là: chưa cần gì cả. Phòng cần một chỗ cho mắt nghỉ, giống như trang giấy cần lề.' },
      { heading: 'Ánh sáng trước', text: 'Trước khi vẽ nội thất, chúng tôi ngồi xem ánh nắng đi qua phòng cả ngày. 8 giờ sáng nó rọi vào đâu, 4 giờ chiều đọng ở đâu. Những chỗ yên thường tự lộ ra.' },
      { heading: 'Ít món hơn, nặng hơn', text: 'Một chiếc tủ console gỗ sồi đủ sức giữ phòng hơn ba món nhẹ tênh. Đồ nặng cho cảm giác yên tâm, lại ít phải lau bụi hơn.' },
      { text: 'Rèm lanh mỏng buông kín cửa làm dịu buổi chiều mà không đóng phòng lại. Đây là thay đổi rẻ nhất và cũng là điều khách nhắc nhiều nhất.' },
    ],
  },
  {
    slug: 'on-limewash',
    title: 'Về tường vôi',
    category: 'Vật liệu',
    date: '2026-10-09',
    minutes: 4,
    image: IMG.shadow,
    excerpt: 'Tường vôi đổi màu theo nắng theo cách sơn phẳng không bao giờ làm được. Vài dòng kinh nghiệm sống cùng nó.',
    body: [
      { text: 'Vôi là đá vôi nghiền, nước và bột màu, quét chồng lớp bằng cọ. Tường khô dần bằng cách hút CO₂ trong không khí, nên mỗi mảng tường một vẻ.' },
      { heading: 'Nên chờ đợi gì', text: 'Loang nhẹ, vết cọ, bề mặt mịn như phấn. Đó chính là cái hay. Tường có thể xước, nhưng xước sẽ mờ dần sau một vài lần lau ẩm ẩm.' },
      { heading: 'Dùng ở đâu', text: 'Phòng khách, phòng ngủ và cầu thang – nơi ánh sáng đổi qua ngày. Phòng tắm thì chúng tôi dùng vữa tadelakt.' },
    ],
  },
  {
    slug: 'touch-first',
    title: 'Chạm trước: chọn vải',
    category: 'Vật liệu',
    date: '2026-09-18',
    minutes: 5,
    image: IMG.linen,
    excerpt: 'Chúng tôi chọn vải bằng cách nhắm mắt. Cách dựng bảng vải cho cả căn nhà.',
    body: [
      { text: 'Ở trong phòng người ta chủ yếu chạm, chứ không chỉ nhìn. Tay vịn sofa, ga giường, rèm kéo mỗi sáng. Nên bảng vải luôn bắt đầu từ sờ tay.' },
      { heading: 'Ba độ dày', text: 'Một loại dày (vải bố, len), một loại trung (lanh giặt) và một loại mỏng (voan cotton). Phòng nào cũng có đủ ba, chỉ khác tỷ lệ.' },
      { heading: 'Màu sau cùng', text: 'Khi đã ưng tay rồi mới chỉnh màu theo sàn và ánh sáng, thường trong khoảng yến mạch, đất nung và vỏ cây.' },
    ],
  },
  {
    slug: 'a-softer-minimalism',
    title: 'Tối giản kiểu mềm hơn',
    category: 'Xưởng',
    date: '2026-08-30',
    minutes: 7,
    image: IMG.fireside,
    excerpt: 'Tối giản không có nghĩa là lạnh lẽo. Vài ghi chép về hơi ấm, đồ đạc và những thứ người ta thật sự giữ lại.',
    body: [
      { text: 'Chúng tôi hay bị gọi là tối giản. Thật ra chúng tôi tự gọi là biên tập lại. Phòng gọn gàng vẫn có chỗ cho chồng sách, tấm khăn vắt ghế và một bếp lửa nhỏ.' },
      { heading: 'Trắng ấm', text: 'Chúng tôi không chọn trắng lạnh. Màu trắng của Nhà Xinh pha chút vàng đất hoặc nâu nhẹ, để buổi tối dưới đèn vàng vẫn thấy thân thiện.' },
      { heading: 'Chỗ cất không nhìn thấy', text: 'Bí quyết căn phòng yên là hệ tủ đóng. Nếu món nào cũng có chỗ sau cánh cửa, kệ mở mới dám để thưa và thoáng.' },
    ],
  },
  {
    slug: 'inside-the-showroom',
    title: 'Bên trong showroom Thảo Điền',
    category: 'Xưởng',
    date: '2026-08-04',
    minutes: 3,
    image: IMG.showroom,
    excerpt: 'Tầng sàn mới bên trong nhà xưởng cũ ở Thảo Điền: vì sao chúng tôi muốn bạn ngồi thử cả tiếng.',
    body: [
      { text: 'Nhiều năm khách chỉ xem nội thất qua file ảnh. Bây giờ thì khác. Showroom bày thành từng phòng, không bày thành dãy, để bạn thấy sofa nằm cạnh tấm thảm, dưới đèn và bên cửa sổ ra sao.' },
      { heading: 'Mang theo bản vẽ', text: 'Cầm theo bản vẽ, ảnh chụp hoặc mẫu vải bạn thích. Nhà thiết kế ngồi cùng bạn cả tiếng, cà phê thì ngon.' },
    ],
  },
]

export const STUDIO = {
  eyebrow: 'Showroom & xưởng',
  title: ['Một xưởng nhỏ', 'cho phòng {y}ên'],
  intro: 'Nhà Xinh khởi đầu năm 2012 tại TP.HCM từ một kiến trúc sư và một thợ mộc suốt ngày gặp nhau ở cùng công trình. Hiện có 11 người làm thiết kế, sản xuất và quản lý dự án, với xưởng mộc ngay sau showroom Thảo Điền.',
  values: [
    { title: 'Ánh sáng trước nội thất', body: 'Chúng tôi lên phương án theo ánh sáng căn phòng có, rồi mới chọn món để đặt vào.' },
    { title: 'Vật liệu đẹp dần theo thời gian', body: 'Gỗ nguyên khối, đá tự nhiên, vôi, len và lanh. Những thứ càng dùng càng có tuổi.' },
    { title: 'Làm gần nhà', body: 'Phần lớn nội thất rời được đóng trong xưởng của chúng tôi hoặc bởi các xưởng cách TP.HCM vài giờ xe.' },
  ],
  services: [
    { title: 'Thiết kế nội thất trọn gói', body: 'Từ khảo sát tới bày biện, cho cả căn nhà hoặc nhà xây mới.', from: 'Từ 180 triệu đ' },
    { title: 'Theo từng phòng', body: 'Một phòng khách, phòng bếp hoặc phòng ngủ, thiết kế và bố trí trọn vẹn.', from: 'Từ 45 triệu đ' },
    { title: 'Tư vấn tại showroom', body: '90 phút cùng nhà thiết kế để chọn nội thất, màu và ánh sáng.', from: '1,8 triệu đ, trừ vào đơn hàng' },
  ],
  team: [
    { name: 'Nguyễn Thu Hà', role: 'Nhà sáng lập, kiến trúc sư nội thất' },
    { name: 'Trần Minh Quân', role: 'Nhà sáng lập, phụ trách xưởng' },
    { name: 'Lê Ngọc Mai', role: 'Nhà thiết kế chính' },
    { name: 'Phạm Đức Anh', role: 'Quản lý dự án' },
  ],
}

export const CONSULT = {
  types: [
    { id: 'showroom', title: 'Tham quan showroom', duration: '60 phút', price: 'Miễn phí', body: 'Đi quanh showroom cùng nhà thiết kế và thử từng món.' },
    { id: 'design', title: 'Tư vấn thiết kế', duration: '90 phút', price: '1,8 triệu đ', body: 'Mang bản vẽ, ảnh chụp; ra về với mặt bằng và bảng màu.' },
    { id: 'virtual', title: 'Gọi video', duration: '45 phút', price: 'Miễn phí', body: 'Trao đổi ban đầu về dự án của bạn, ở đâu cũng được.' },
  ],
  rooms: ['Phòng khách', 'Bếp & phòng ăn', 'Phòng ngủ', 'Cả căn hộ / căn nhà', 'Văn phòng', 'Chưa quyết'],
  budgets: ['Dưới 100 triệu', '100 – 300 triệu', '300 – 800 triệu', 'Trên 800 triệu', 'Chưa quyết'],
  faq: [
    { q: 'Đi xem có cần đặt lịch không?', a: 'Khách ghé ngang được chào đón từ thứ 2 đến chủ nhật. Đặt lịch trước thì chắc chắn có nhà thiết kế ngồi cùng bạn cả tiếng.' },
    { q: 'Phí tư vấn thiết kế có được trừ không?', a: 'Có. Phí 1,8 triệu đ được trừ vào đơn nội thất đầu tiên hoặc hợp đồng thiết kế.' },
    { q: 'Có nhận công trình ngoài TP.HCM không?', a: 'Chúng tôi nhận ở toàn miền Nam, Hà Nội và Đà Nẵng; giao hàng đi các tỉnh theo xe đối tác.' },
    { q: 'Có đổi lịch được không?', a: 'Được. Trả lời email xác nhận của bạn trước giờ hẹn 24 tiếng là xong.' },
  ],
}

export const QUOTE = {
  title: 'Danh sách báo giá',
  intro: 'Thêm món bạn ưng vào đây. Trong hai ngày làm việc chúng tôi phản hồi giá, thời gian đóng và chi phí giao tới địa chỉ của bạn.',
  empty: { title: 'Danh sách báo giá đang trống', body: 'Thêm món từ bộ sưu tập rồi gửi một lần duy nhất.' },
  timelines: ['Càng sớm càng tốt', 'Trong 1–3 tháng', 'Trong 3–6 tháng', 'Chỉ xem trước'],
}

export const FOOTER = {
  newsletter: { title: 'Thư từ xưởng', body: 'Mỗi tháng một lá thư ngắn: món mới, căn nhà vừa hoàn thiện, buổi mở showroom.' },
}
