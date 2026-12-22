// Toàn bộ chữ, bảng giá và dữ liệu mẫu của website Gỗ & Lụa Interior.

/** Ảnh đi qua bảng này. Giữ nguyên tên file trong public/images. */
export const IMAGES = {
  hero: '/images/hero.webp',
  house: '/images/house.webp',
  hall: '/images/hall.webp',
  kitchen: '/images/kitchen.webp',
  dining: '/images/dining.webp',
  bedroom: '/images/bedroom.webp',
  bath: '/images/bath.webp',
  study: '/images/study.webp',
  stair: '/images/stair.webp',
  ceramics: '/images/ceramics.webp',
  samples: '/images/samples.webp',
  before: '/images/before.webp',
  after: '/images/after.webp',
  portraitEdith: '/images/p1.webp',
  portraitTomas: '/images/p2.webp',
  portraitAnaya: '/images/p3.webp',
} as const

export type ImageKey = keyof typeof IMAGES

export const BRAND = {
  name: 'Gỗ & Lụa Interior',
  wordmark: 'gỗ&lụa',
  short: 'G&L',
  founded: 2016,
  year: 2026,
  tagline: 'Thiết kế thi công nội thất trọn gói, giá cố định theo m² căn hộ',
  email: 'xinchao@golua.vn',
  phone: '028 7300 2861',
  address: ['Số 42 Nguyễn Văn Hưởng, Thảo Điền', 'TP.HCM · 118 Nguyễn Tuân, Thanh Xuân, Hà Nội'],
  hours: 'Thứ 2 – Thứ 7, 8:30 – 18:00 · Chủ nhật hẹn trước',
}

export const NAV = [
  { label: 'Công trình', to: '/portfolio' },
  { label: 'Bảng giá', to: '/services' },
  { label: 'Quy trình', to: '/process' },
  { label: 'Trắc nghiệm phong cách', to: '/style-quiz' },
  { label: 'Xưởng', to: '/studio' },
] as const

export const HOME = {
  metaLeft: `Làm nghề từ ${BRAND.founded}`,
  metaRight: `(${BRAND.year})`,
  introLabel: 'Giới thiệu',
  intro: 'Chúng tôi làm nội thất trọn gói cho căn hộ và nhà phố, gói gọn từ kiến trúc, nội thất tới cách bạn sống mỗi ngày',
  servicesLabel: 'Bảng giá',
  servicesTitle: 'Ba gói, giá cố định theo m²',
  servicesBody: 'Bắt đầu bằng buổi tư vấn hai tiếng, làm từng phòng một, hoặc giao cả căn hộ cho xưởng. Giá chốt trước khi khởi công, không phát sinh giữa đường.',
  roomsLabel: 'Từng phòng',
  roomsTitle: 'Công trình vừa bàn giao',
  processLabel: 'Quy trình',
  processTitle: 'Năm bước gọn gàng từ buổi xem nhà tới chiếc gối cuối cùng',
  quizLabel: 'Trắc nghiệm phong cách',
  quizTitle: 'Chưa biết gu của mình gọi là gì?',
  quizBody: 'Sáu câu hỏi nhanh, một hồ sơ phong cách, bảng màu gợi ý và gói phù hợp. Câu trả lời sẽ đi cùng bạn tới buổi tư vấn.',
  quizCta: 'Làm trắc nghiệm',
  highlightsLabel: 'Xưởng Gỗ & Lụa',
  highlightsTitle: 'Làm chậm mà kỹ, từ bản vẽ tới thợ mộc',
  highlightsBody:
    'Xưởng mộc 1.800 m² ở Quận 12 tự đóng tủ, sofa và bàn theo bản vẽ. Vật liệu chọn từ nguồn rõ gốc, để căn nhà dùng hai mươi năm vẫn không lỗi thời.',
  stats: [
    { value: '140+', label: 'Căn hộ đã hoàn thiện' },
    { value: '9', label: 'Kiến trúc sư và thợ mộc' },
    { value: '4.9', label: 'Điểm khách hàng bình chọn' },
    { value: '96%', label: 'Công trình đúng dự toán' },
  ],
}

// --- Gói dịch vụ -----------------------------------------------------------

export type PackageId = 'consult' | 'room' | 'home'

export type Package = {
  id: PackageId
  number: string
  name: string
  summary: string
  price: number
  unit: string
  from: boolean
  duration: string
  image: ImageKey
  includes: string[]
}

export const PACKAGES: Package[] = [
  {
    id: 'consult',
    number: '01',
    name: 'Tư vấn nội thất',
    summary: 'Hai tiếng tại nhà cùng kiến trúc sư chính, kèm bản gợi ý bằng văn bản để bạn tự làm tiếp nếu muốn.',
    price: 2500000,
    unit: 'mỗi buổi',
    from: false,
    duration: '2 tiếng, báo cáo sau 5 ngày',
    image: 'samples',
    includes: ['Đi xem tối đa ba phòng', 'Gợi ý bố trí và chiếu sáng', 'Định hướng màu sơn, vật liệu', 'Kế hoạch hành động kèm nguồn mua'],
  },
  {
    id: 'room',
    number: '02',
    name: 'Thiết kế theo phòng',
    summary: 'Thiết kế trọn một phòng: bố trí, màu sắc, đồ gỗ, chiếu sáng và danh mục nội thất có giá cụ thể.',
    price: 32000000,
    unit: 'mỗi phòng 25–40 m²',
    from: true,
    duration: '4 đến 6 tuần mỗi phòng',
    image: 'bedroom',
    includes: ['Khảo sát và đo đạc', 'Hai bảng ý tưởng', 'Mặt bằng và triển khai tường', 'Bản vẽ chiếu sáng, ổ cắm', 'Danh mục nội thất, vật liệu', 'Giá xưởng cho mọi món'],
  },
  {
    id: 'home',
    number: '03',
    name: 'Trọn gói căn hộ',
    summary: 'Thiết kế và thi công cả căn hộ 65–150 m², một đầu mối từ tháo dỡ tới bày biện, do đội thợ của xưởng làm.',
    price: 180000000,
    unit: 'căn 65 m², cộng theo m² thực tế',
    from: true,
    duration: '2,5 đến 4 tháng',
    image: 'house',
    includes: ['Toàn bộ gói theo phòng', 'Bản vẽ kiến trúc và đồ gỗ', 'Chọn thầu phụ, giám sát công trình', 'Đặt hàng và giao nhận', 'Ngày lắp đặt, bày biện', 'Bảo hành 12 tháng'],
  },
]

export const COMPARE = {
  title: 'So sánh các gói',
  rows: [
    { label: 'Kiến trúc sư chính', values: [true, true, true] },
    { label: 'Khảo sát, đo đạc', values: [false, true, true] },
    { label: 'Bảng ý tưởng', values: ['Trao đổi miệng', '2 bảng mỗi phòng', '2 bảng mỗi phòng'] },
    { label: 'Phối cảnh 3D', values: [false, 'Tính thêm', true] },
    { label: 'Bản vẽ đồ gỗ', values: [false, true, true] },
    { label: 'Giá xưởng', values: [false, true, true] },
    { label: 'Giám sát thi công', values: [false, false, true] },
    { label: 'Ngày bày biện', values: [false, 'Tính thêm', true] },
  ] as { label: string; values: (boolean | string)[] }[],
}

export const ADDONS = [
  { id: 'visuals', name: 'Phối cảnh 3D', price: 8000000, note: 'Hai góc phối cảnh mỗi phòng' },
  { id: 'styling', name: 'Ngày bày biện', price: 6000000, note: 'Xưởng treo tranh, đặt sách, phụ kiện' },
  { id: 'art', name: 'Tìm tranh, gốm', price: 4000000, note: 'Danh sách từ gallery và xưởng gốm Việt' },
  { id: 'lighting', name: 'Thiết kế chiếu sáng', price: 5000000, note: 'Kịch bản sáng, dimmer, chọn đèn' },
] as const

export const SERVICES_PAGE = {
  label: 'Bảng giá',
  title: 'Dịch vụ và bảng giá cố định',
  intro: 'Giá chốt bằng hợp đồng trước khi làm. Nội thất và nhân công tính theo giá gốc của xưởng, không đội giá, nên phí thiết kế là khoản duy nhất chúng tôi nhận.',
  estimatorTitle: 'Tính phí dự kiến',
  estimatorBody: 'Chọn gói, số phòng và dịch vụ thêm. Con số bên dưới là phí thiết kế, chưa gồm nội thất.',
  faqTitle: 'Câu hỏi thường gặp',
  faq: [
    { q: 'Có nhận công trình ngoài TP.HCM không?', a: 'Có. Tư vấn tại TP.HCM và Hà Nội; thi công trọn gói nhận ở TP.HCM, Bình Dương, Đồng Nai, Bà Rịa – Vũng Tàu, chi phí đi lại tính riêng.' },
    { q: 'Làm một phòng trước rồi mở rộng được không?', a: 'Được, phần lớn khách bắt đầu vậy. Phí phòng đầu tiên sẽ được trừ nếu bạn nâng lên gói trọn gói trong vòng sáu tháng.' },
    { q: 'Ai mua nội thất?', a: 'Bạn có thể tự đặt theo danh mục, hoặc để xưởng đặt, nhận và lắp. Kiểu nào bạn cũng được hưởng giá xưởng.' },
    { q: 'Không thích phương án đầu tiên thì sao?', a: 'Mỗi gói đều có phương án thứ hai và hai lần chỉnh sửa. Hiếm khi phải dùng, nhưng luôn có sẵn.' },
  ],
}

// --- Công trình và từng phòng ----------------------------------------------

export const ROOM_TYPES = ['Phòng khách', 'Bếp', 'Phòng ăn', 'Phòng ngủ', 'Phòng tắm', 'Phòng làm việc', 'Sảnh'] as const
export type RoomType = (typeof ROOM_TYPES)[number]

export type StyleId = 'warm-minimal' | 'nordic-light' | 'collected' | 'earthy'

export type Room = {
  id: string
  project: string
  type: RoomType
  name: string
  image: ImageKey
  body: string
  materials: string[]
  styles: StyleId[]
}

export type Project = {
  slug: string
  name: string
  location: string
  year: number
  size: string
  duration: string
  package: PackageId
  cover: ImageKey
  summary: string
  brief: string
  palette: { name: string; hex: string }[]
  beforeAfter?: { before: ImageKey; after: ImageKey; caption: string }
  rooms: Room[]
}

export const PROJECTS: Project[] = [
  {
    slug: 'fen-street',
    name: 'Căn hộ Thảo Điền 186m²',
    location: 'Thảo Điền, TP.HCM',
    year: 2026,
    size: '186 m²',
    duration: '4 tháng',
    package: 'home',
    cover: 'hero',
    summary: 'Ba phòng ngủ gộp thành một mặt bằng sinh hoạt dài, ấm, với hệ tủ âm làm việc âm thầm phía sau.',
    brief: 'Hai kiến trúc sư trẻ có cả kệ sách lớn muốn nhà gọn mà không phải giấu thứ mình thích. Xưởng làm hệ tủ trước, xong mới để tranh và ánh sáng quyết định phần còn lại.',
    palette: [
      { name: 'Vôi', hex: '#e8e1d5' },
      { name: 'Gỗ sồi', hex: '#b08a5e' },
      { name: 'Ô liu', hex: '#4b5636' },
      { name: 'Gạch nung', hex: '#b9572a' },
    ],
    rooms: [
      { id: 'fen-living', project: 'fen-street', type: 'Phòng khách', name: 'Phòng khách', image: 'hero', body: 'Một bức tranh chọn sẵn bảng màu; kệ sồi chạy kín tường nên không cần món nào khác.', materials: ['Sồi hun khói', 'Vải bố', 'Tường vôi'], styles: ['warm-minimal', 'collected'] },
      { id: 'fen-study', project: 'fen-street', type: 'Phòng làm việc', name: 'Phòng sách', image: 'study', body: 'Tường sách tự thành một căn phòng riêng, bàn đặt ngay dưới cửa sổ nhìn ra vườn.', materials: ['Sồi lau dầu', 'Da thuộc', 'Thảm len'], styles: ['collected', 'earthy'] },
      { id: 'fen-bedroom', project: 'fen-street', type: 'Phòng ngủ', name: 'Phòng ngủ chính', image: 'bedroom', body: 'Thấp, mềm và tối màu, khung lại bởi tán cây ngoài cửa. Chỗ nào chạm cũng là lanh.', materials: ['Lanh giặt', 'Sồi', 'Đồng'], styles: ['warm-minimal', 'earthy'] },
    ],
  },
  {
    slug: 'alder-house',
    name: 'Nhà phố Vĩnh Hội',
    location: 'Quận 4, TP.HCM',
    year: 2025,
    size: '142 m²',
    duration: '3,5 tháng',
    package: 'home',
    cover: 'dining',
    summary: 'Nhà phố cũ cải tạo thành nơi sinh hoạt sáng sủa quanh một bàn ăn gỗ sồi dài.',
    brief: 'Gia đình năm người muốn cả nhà ăn cơm chung trở lại. Xưởng dời bếp ra phía sân sau, đóng ghế băng cho hai bạn nhỏ và cạo bỏ mấy lớp ốp cũ.',
    palette: [
      { name: 'Phấn trắng', hex: '#efebe3' },
      { name: 'Travertine', hex: '#d8c8ad' },
      { name: 'Rêu', hex: '#5d6b45' },
      { name: 'Đất nung', hex: '#a9573a' },
    ],
    beforeAfter: { before: 'before', after: 'after', caption: 'Phòng khách trước và sau cải tạo. Vẫn khung tường và ô cửa cũ.' },
    rooms: [
      { id: 'alder-living', project: 'alder-house', type: 'Phòng khách', name: 'Phòng khách', image: 'after', body: 'Bỏ thảm cũ, thay sàn sồi và kê bàn travertine thấp cho hai bạn nhỏ ngồi vẽ.', materials: ['Travertine', 'Lanh', 'Sồi'], styles: ['warm-minimal', 'nordic-light'] },
      { id: 'alder-kitchen', project: 'alder-house', type: 'Bếp', name: 'Bếp', image: 'kitchen', body: 'Một đảo đá mài, cánh gỗ sồi và kệ mở đủ để đơm bát đĩa dùng hằng ngày.', materials: ['Đá travertine mài', 'Sồi veneer', 'Tường vôi'], styles: ['warm-minimal', 'nordic-light'] },
      { id: 'alder-dining', project: 'alder-house', type: 'Phòng ăn', name: 'Phòng ăn', image: 'dining', body: 'Bàn dài kết hợp ghế băng bọc dạ màu ô liu, chứa được sáu trẻ hoặc tám người lớn.', materials: ['Sồi nguyên khối', 'Dạ', 'Giấy dán tường'], styles: ['earthy', 'collected'] },
    ],
  },
  {
    slug: 'quarry-hall',
    name: 'Biệt thự vườn Đà Lạt',
    location: 'Đà Lạt, Lâm Đồng',
    year: 2025,
    size: '310 m²',
    duration: '5 tháng',
    package: 'home',
    cover: 'house',
    summary: 'Biệt thự mái dốc giữa vườn thông, bên trong làm dịu bằng gỗ sồi, đá núi và tường vôi.',
    brief: 'Chủ nhà ưng thô kiến trúc gỗ kính nên phần nội thất phải tiết chế. Xưởng vào cùng kiến trúc sư từ bản vẽ đầu để mọi nếp gỗ, mạch đá khớp nhau.',
    palette: [
      { name: 'Bê tông', hex: '#c9c4bb' },
      { name: 'Vôi trắng', hex: '#f4f2ee' },
      { name: 'Sồi hun khói', hex: '#6e5139' },
      { name: 'Bạch đàn', hex: '#8a9a7b' },
    ],
    rooms: [
      { id: 'quarry-hall', project: 'quarry-hall', type: 'Sảnh', name: 'Sảnh đón', image: 'hall', body: 'Sảnh thông hai tầng kính nhìn ra vườn. Chỉ cần một băng ghế gỗ sồi bọc da đủ để ngồi thay giày.', materials: ['Bê tông ván khuôn', 'Sồi', 'Da'], styles: ['earthy', 'warm-minimal'] },
      { id: 'quarry-stair', project: 'quarry-hall', type: 'Sảnh', name: 'Cầu thang', image: 'stair', body: 'Bậc sồi hun khói đúc hẫng trên tường vôi trắng, chỉ có ánh sáng từ cửa sổ chiếu vào.', materials: ['Sồi hun khói', 'Vôi'], styles: ['nordic-light', 'warm-minimal'] },
      { id: 'quarry-bath', project: 'quarry-hall', type: 'Phòng tắm', name: 'Phòng tắm', image: 'bath', body: 'Tường xi măng mịn dưới giếng trời, bồn đá nguyên khối và tủ lavabo gỗ sồi.', materials: ['Xi măng mịn', 'Đá vôi', 'Sồi'], styles: ['nordic-light', 'earthy'] },
    ],
  },
]

export const ROOMS: Room[] = PROJECTS.flatMap((p) => p.rooms)

export const PORTFOLIO_PAGE = {
  label: 'Công trình',
  title: 'Từng phòng một',
  intro: 'Chúng tôi làm theo từng phòng. Lọc phòng bạn đang chuẩn bị, lưu phòng ưng ý vào bảng ý tưởng và mang theo buổi tư vấn.',
  savedOnly: 'Chỉ phòng đã lưu',
  empty: 'Không có phòng phù hợp. Xoá bộ lọc hoặc lưu vài phòng trước.',
}

// --- Quy trình --------------------------------------------------------------

export const PROCESS = [
  {
    number: '01',
    name: 'Tư vấn',
    duration: 'Tuần 1',
    body: 'Chúng tôi đến xem, nghe và nhìn cách bạn dùng từng phòng. Bạn nhận lời góp ý thẳng thắn và đề xuất phí cố định.',
    youGet: ['Đề xuất phí cố định', 'Cảm nhận ban đầu bằng văn bản'],
    weNeed: ['Một giờ của bạn', 'Ảnh những phòng bạn thích'],
    image: 'samples' as ImageKey,
  },
  {
    number: '02',
    name: 'Khảo sát và chốt đề bài',
    duration: 'Tuần 2–3',
    body: 'Đo đạc hiện trạng và viết đề bài từng phòng, để mọi quyết định sau này đều có căn cứ.',
    youGet: ['Bản vẽ đo đạc', 'Đề bài có chữ ký hai bên'],
    weNeed: ['Vào nhà nửa ngày', 'Khoảng ngân sách dự kiến'],
    image: 'hall' as ImageKey,
  },
  {
    number: '03',
    name: 'Ý tưởng',
    duration: 'Tuần 4–6',
    body: 'Hai phương án mỗi phòng kèm mặt bằng, bảng màu và mẫu vật liệu thật để cầm thử dưới nắng nhà bạn.',
    youGet: ['Hai bảng ý tưởng', 'Hộp mẫu giao tận nhà'],
    weNeed: ['Một buổi gặp duyệt', 'Góp ý thật lòng'],
    image: 'ceramics' as ImageKey,
  },
  {
    number: '04',
    name: 'Thiết kế chi tiết',
    duration: 'Tuần 7–10',
    body: 'Bản vẽ, chiếu sáng, đồ gỗ và bảng giá từng món, tính theo giá xưởng không đội giá.',
    youGet: ['Bộ bản vẽ', 'Bảng dự toán chi tiết'],
    weNeed: ['Duyệt bảng dự toán'],
    image: 'kitchen' as ImageKey,
  },
  {
    number: '05',
    name: 'Thi công và bàn giao',
    duration: 'Từ tuần 11',
    body: 'Xưởng lo thợ, giao hàng và lắp đặt, rồi dành một ngày treo tranh, xếp sách và đặt chiếc gối cuối cùng.',
    youGet: ['Giám sát công trình', 'Ngày bày biện', 'Bảo hành 12 tháng'],
    weNeed: ['Chìa khoá', 'Chút kiên nhẫn với bụi'],
    image: 'after' as ImageKey,
  },
]

export const PROCESS_PAGE = {
  label: 'Quy trình',
  title: 'Một công trình diễn ra thế nào',
  intro: 'Năm giai đoạn, dùng chung cho một phòng hay cả căn hộ. Bạn luôn biết bước tiếp theo, chi phí ra sao và cần chuẩn bị gì.',
  youGet: 'Bạn nhận',
  weNeed: 'Cần ở bạn',
}

// --- Trắc nghiệm phong cách ------------------------------------------------

export type StyleProfile = {
  id: StyleId
  name: string
  summary: string
  palette: string[]
  materials: string[]
  package: PackageId
}

export const STYLES: Record<StyleId, StyleProfile> = {
  'warm-minimal': {
    id: 'warm-minimal',
    name: 'Tối giản ấm',
    summary: 'Ít món nhưng chọn kỹ. Sồi nhạt, tường vôi và vải lanh, để một bức tranh nói thay cả phòng.',
    palette: ['#ece6db', '#c9b493', '#8c6a46', '#2b2a27'],
    materials: ['Tường vôi', 'Sồi nhạt', 'Vải lanh', 'Đá travertine'],
    package: 'room',
  },
  'nordic-light': {
    id: 'nordic-light',
    name: 'Bắc Âu sáng',
    summary: 'Thoáng, nhiều nắng và dễ sống. Tường trắng, xám nhẹ và hệ tủ thông minh giữ mặt bàn luôn gọn.',
    palette: ['#f4f2ee', '#d6d3cc', '#9aa394', '#53584c'],
    materials: ['Tường trắng', 'Gỗ tần bì', 'Len', 'Xi măng mịn'],
    package: 'consult',
  },
  collected: {
    id: 'collected',
    name: 'Tích luỹ hiện đại',
    summary: 'Sách, tranh và đồ có kỷ niệm, đặt trong hệ tủ yên tĩnh để thành bộ sưu tập chứ không rối.',
    palette: ['#e7dfd2', '#b9572a', '#4b5636', '#1d1c1a'],
    materials: ['Sồi hun khói', 'Da thuộc', 'Thảm len', 'Đồng'],
    package: 'home',
  },
  earthy: {
    id: 'earthy',
    name: 'Mộc nhiệt đới',
    summary: 'Đất nung, đá và xanh rêu. Dáng cong, tường nhám và cây xanh như một phần kiến trúc.',
    palette: ['#e3d9c8', '#a9573a', '#5d6b45', '#6e5139'],
    materials: ['Vôi đất', 'Đá tự nhiên', 'Dạ', 'Mây tre'],
    package: 'room',
  },
}

export type QuizOption = { id: string; label: string; image?: ImageKey; swatches?: string[]; scores: Partial<Record<StyleId, number>> }
export type QuizQuestion = { id: string; prompt: string; kind: 'image' | 'swatch' | 'text'; options: QuizOption[] }

export const QUIZ: QuizQuestion[] = [
  {
    id: 'room',
    prompt: 'Bạn muốn bước vào phòng nào trước?',
    kind: 'image',
    options: [
      { id: 'a', label: 'Phòng có bức tranh lớn', image: 'hero', scores: { collected: 2, 'warm-minimal': 1 } },
      { id: 'b', label: 'Cầu thang ngập nắng', image: 'stair', scores: { 'nordic-light': 2 } },
      { id: 'c', label: 'Phòng tắm đá', image: 'bath', scores: { earthy: 2, 'nordic-light': 1 } },
      { id: 'd', label: 'Bếp gỗ sồi', image: 'kitchen', scores: { 'warm-minimal': 2 } },
    ],
  },
  {
    id: 'palette',
    prompt: 'Chọn bảng màu bạn sống được lâu dài',
    kind: 'swatch',
    options: [
      { id: 'a', label: 'Vôi và sồi', swatches: STYLES['warm-minimal'].palette, scores: { 'warm-minimal': 2 } },
      { id: 'b', label: 'Phấn và xanh xô thơm', swatches: STYLES['nordic-light'].palette, scores: { 'nordic-light': 2 } },
      { id: 'c', label: 'Gạch nung và ô liu', swatches: STYLES.collected.palette, scores: { collected: 2 } },
      { id: 'd', label: 'Đất và rêu', swatches: STYLES.earthy.palette, scores: { earthy: 2 } },
    ],
  },
  {
    id: 'materials',
    prompt: 'Chất liệu nào bạn muốn chạm vào?',
    kind: 'text',
    options: [
      { id: 'a', label: 'Lanh và sồi nhạt', scores: { 'warm-minimal': 2, 'nordic-light': 1 } },
      { id: 'b', label: 'Đá và tường đất', scores: { earthy: 2 } },
      { id: 'c', label: 'Da thuộc và gỗ tối', scores: { collected: 2 } },
      { id: 'd', label: 'Tần bì trắng và len', scores: { 'nordic-light': 2 } },
    ],
  },
  {
    id: 'living',
    prompt: 'Nhà bạn được dùng thế nào?',
    kind: 'text',
    options: [
      { id: 'a', label: 'Tối yên tĩnh, chỉ vợ chồng và con', scores: { 'warm-minimal': 2 } },
      { id: 'b', label: 'Khách tới chơi suốt', scores: { earthy: 1, collected: 1 } },
      { id: 'c', label: 'Trẻ nhỏ, chó mèo, lộn xộn vui', scores: { 'nordic-light': 2 } },
      { id: 'd', label: 'Làm việc tại nhà mỗi ngày', scores: { collected: 1, 'nordic-light': 1 } },
    ],
  },
  {
    id: 'light',
    prompt: 'Ánh sáng nào cho cảm giác là nhà?',
    kind: 'image',
    options: [
      { id: 'a', label: 'Sáng đều khắp phòng', image: 'stair', scores: { 'nordic-light': 2 } },
      { id: 'b', label: 'Nắng chiều vàng thấp', image: 'study', scores: { collected: 2 } },
      { id: 'c', label: 'Dịu, trời nhiều mây', image: 'bedroom', scores: { 'warm-minimal': 2 } },
      { id: 'd', label: 'Nắng lọt qua tán lá', image: 'hall', scores: { earthy: 2 } },
    ],
  },
  {
    id: 'things',
    prompt: 'Còn đồ đạc của bạn?',
    kind: 'text',
    options: [
      { id: 'a', label: 'Cất hết trong tủ, mặt bàn trống', scores: { 'nordic-light': 1, 'warm-minimal': 1 } },
      { id: 'b', label: 'Vài món, đặt thật kỹ', scores: { 'warm-minimal': 2 } },
      { id: 'c', label: 'Bày hết ra, tôi quý chúng', scores: { collected: 2 } },
      { id: 'd', label: 'Cây xanh cũng là đồ', scores: { earthy: 2 } },
    ],
  },
]

export const QUIZ_PAGE = {
  label: 'Trắc nghiệm phong cách',
  title: 'Tìm gu của bạn',
  intro: 'Sáu câu, khoảng một phút. Câu trả lời được lưu trên máy này để bạn mang theo buổi tư vấn.',
  start: 'Bắt đầu trắc nghiệm',
  resultLabel: 'Gu của bạn',
  matching: 'Phòng phù hợp',
  recommended: 'Nên bắt đầu từ',
  retake: 'Làm lại',
  book: 'Đặt lịch với kết quả này',
}

// --- Xưởng và đội ngũ ------------------------------------------------------

export const TEAM = [
  { number: '01', first: 'Nguyễn', last: 'Thu Hà', role: 'Nhà sáng lập, giám đốc sáng tạo', bio: 'Xuất thân kiến trúc sư, mở xưởng năm 2016 và vẫn trực tiếp đến buổi xem nhà đầu tiên.', image: 'portraitEdith' as ImageKey },
  { number: '02', first: 'Trần', last: 'Minh Quân', role: 'Kiến trúc sư chính', bio: 'Lo phần kiến trúc nhà ở, chú trọng tỷ lệ, sự gọn gàng và ánh sáng tự nhiên.', image: 'portraitTomas' as ImageKey },
  { number: '03', first: 'Lê', last: 'Ngọc Mai', role: 'Nhà thiết kế nội thất cấp cao', bio: 'Dựng ý tưởng: phòng ấm, dùng được hằng ngày và có một điểm bất ngờ.', image: 'portraitAnaya' as ImageKey },
]

export const STUDIO_PAGE = {
  label: 'Xưởng',
  title: 'Chín người, một bàn dài',
  intro: 'Kiến trúc sư, nhà thiết kế và hai thợ mộc chính làm trong xưởng cũ ở Quận 12. Mỗi công trình có một người phụ trách từ buổi xem đầu tới chiếc gối cuối.',
  teamLabel: 'Đội ngũ',
  valuesLabel: 'Điều chúng tôi giữ',
  values: [
    { title: 'Phòng trước, đồ sau', body: 'Chúng tôi làm rõ căn phòng vận hành thế nào rồi mới chọn món để đặt vào.' },
    { title: 'Không đội giá', body: 'Giá xưởng chuyển thẳng cho bạn. Phí cố định là khoản chúng tôi nhận.' },
    { title: 'Làm để dùng lâu', body: 'Vật liệu thật, nội thất sửa được, bề mặt đẹp dần theo năm tháng.' },
  ],
}

// --- Đặt lịch ---------------------------------------------------------------

export const BOOK = {
  label: 'Đặt lịch',
  title: 'Đặt lịch tư vấn nội thất',
  intro: 'Chọn gói, kể về các phòng, chọn giờ. Kiến trúc sư xác nhận trong một ngày làm việc.',
  steps: ['Gói dịch vụ', 'Về căn nhà', 'Ngày và giờ', 'Thông tin'],
  propertyTypes: ['Căn hộ', 'Nhà phố', 'Biệt thự', 'Nhà xây mới', 'Khác'],
  budgets: ['Dưới 200 triệu', '200 – 500 triệu', '500 triệu – 1,5 tỷ', 'Trên 1,5 tỷ'],
  formats: [
    { id: 'home', label: 'Tại nhà bạn' },
    { id: 'studio', label: 'Tại xưởng' },
    { id: 'video', label: 'Gọi video' },
  ],
  noSlots: 'Ngày này hết giờ trống. Chọn ngày khác.',
  closed: 'Xưởng nghỉ chủ nhật và thứ hai.',
  attachQuiz: 'Đính kèm kết quả trắc nghiệm',
  attachBoard: 'Đính kèm bảng ý tưởng',
  successTitle: 'Đã nhận lịch hẹn',
  successBody: 'Chúng tôi đã gửi thông tin vào email của bạn. Kiến trúc sư sẽ gọi xác nhận một ngày trước.',
  existingTitle: 'Lịch hẹn sắp tới của bạn',
  cancel: 'Huỷ lịch hẹn',
  cancelConfirm: 'Huỷ buổi tư vấn này? Bạn có thể đặt lại bất cứ lúc nào.',
}

export const SAVED_PAGE = {
  label: 'Bảng ý tưởng',
  title: 'Bảng ý tưởng của bạn',
  intro: 'Những phòng bạn lưu từ mục công trình, giữ trên máy này. Thêm ghi chú để kiến trúc sư biết điều gì thu hút bạn.',
  empty: 'Chưa lưu phòng nào. Bấm trái tim ở bất kỳ phòng nào trong mục công trình.',
  notePlaceholder: 'Bạn thích điều gì ở phòng này?',
  clear: 'Xoá bảng',
  clearConfirm: 'Xoá mọi phòng đã lưu và ghi chú trên máy này?',
  share: 'Mang theo buổi tư vấn',
}

export const FOOTER = {
  newsletterTitle: 'Thư từ xưởng, mỗi quý một lần',
  newsletterBody: 'Phòng mới, vật liệu xưởng đang thử, không gì khác.',
  columns: [
    { title: 'Xưởng', links: [{ label: 'Công trình', to: '/portfolio' }, { label: 'Bảng giá', to: '/services' }, { label: 'Quy trình', to: '/process' }, { label: 'Xưởng', to: '/studio' }] },
    { title: 'Dự tính', links: [{ label: 'Trắc nghiệm phong cách', to: '/style-quiz' }, { label: 'Bảng ý tưởng', to: '/saved' }, { label: 'Đặt lịch tư vấn', to: '/book' }] },
  ],
  legal: `© ${BRAND.year} ${BRAND.name}. Website Concept Demo · Đề xuất giao diện nâng cấp trình diễn cho Gỗ & Lụa Interior.`,
}

export const NOT_FOUND = {
  title: 'Phòng này còn đang vẽ',
  body: 'Trang bạn tìm không có ở đây. Xem mục công trình, hoặc quay lại từ cửa chính.',
}
