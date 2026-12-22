// Toàn bộ chữ, số liệu và dữ liệu mẫu của website Kiến Trúc Mộc Lan.

export const SITE = {
  name: 'Kiến Trúc Mộc Lan',
  short: 'Mộc Lan',
  role: 'Kiến trúc và nội thất',
  founded: 2012,
  email: 'xinchao@kientrucmoclan.vn',
  press: 'baochi@kientrucmoclan.vn',
  careers: 'tuyendung@kientrucmoclan.vn',
  phone: '028 7300 1724',
  offices: [
    { city: 'TP.HCM', lines: ['31 Nguyễn Bá Lân, Thảo Điền', 'TP.HCM'], hours: 'Thứ 2 – Thứ 6, 8:30 – 18:00' },
    { city: 'Đà Lạt', lines: ['12 Trần Hưng Đạo', 'Đà Lạt, Lâm Đồng'], hours: 'Thứ 2 – Thứ 6, 8:30 – 17:30' },
  ],
  social: [
    { label: 'Instagram', href: 'https://instagram.com' },
    { label: 'LinkedIn', href: 'https://linkedin.com' },
    { label: 'Behance', href: 'https://behance.net' },
  ],
}

export const PHOTOS = {
  monolith: { src: '/images/monolith.webp', alt: 'Nhà bê tông ván khuôn có cửa sổ ngang tối, đứng trên sân sỏi xám' },
  cantilever: { src: '/images/cantilever.webp', alt: 'Nhà bê tông đúc hẫng lúc chạng vạng, đèn sáng từ trong nhìn ra vườn sỏi' },
  courtyard: { src: '/images/courtyard.webp', alt: 'Sân trong bê tông có tường bao, một cây phong và hồ nước đen' },
  pavilion: { src: '/images/pavilion.webp', alt: 'Nhà pavilion mái mỏng trên cột mảnh giữa bãi đất ngập nước' },
  stair: { src: '/images/stair.webp', alt: 'Cầu thang bê tông có khe sáng dài chiếu xuống' },
  stack: { src: '/images/stack.webp', alt: 'Các khối bê tông xếp lệch của khách sạn trên đồi có vườn cây, nhìn ra biển' },
  timber: { src: '/images/timber.webp', alt: 'Nhà mái dốc ốp gỗ đốt giữa đồng cỏ, tường kính sáng đèn' },
  gallery: { src: '/images/gallery.webp', alt: 'Phòng trưng bày trắng trống với giếng trời dài và một băng ghế' },
  lobby: { src: '/images/lobby.webp', alt: 'Sảnh có tường vôi cong và quầy lễ tân đá travertine dài' },
  studio: { src: '/images/studio.webp', alt: 'Văn phòng TP.HCM: bàn gỗ sồi dài với bản vẽ và mẫu vật liệu dưới cửa sổ cao' },
  workshop: { src: '/images/workshop.webp', alt: 'Mô hình bìa và gỗ trên bàn làm việc trong xưởng' },
  personA: { src: '/images/person-a.webp', alt: '' },
  personB: { src: '/images/person-b.webp', alt: '' },
  personC: { src: '/images/person-c.webp', alt: '' },
  personD: { src: '/images/person-d.webp', alt: '' },
  personE: { src: '/images/person-e.webp', alt: '' },
  personF: { src: '/images/person-f.webp', alt: '' },
  clientA: { src: '/images/client-a.webp', alt: '' },
  clientB: { src: '/images/client-b.webp', alt: '' },
  clientC: { src: '/images/client-c.webp', alt: '' },
} as const

export type PhotoKey = keyof typeof PHOTOS

export const NAV = [
  { to: '/work', label: 'Công trình' },
  { to: '/studio', label: 'Văn phòng' },
  { to: '/services', label: 'Dịch vụ' },
  { to: '/journal', label: 'Góc nghề' },
  { to: '/careers', label: 'Tuyển dụng' },
  { to: '/contact', label: 'Liên hệ' },
] as const

export const TYPOLOGIES = ['Nhà ở', 'Công cộng', 'Lưu trú', 'Văn phòng', 'Nội thất'] as const
export type Typology = (typeof TYPOLOGIES)[number]

export type ProjectStatus = 'Hoàn thành' | 'Đang thi công' | 'Đang thiết kế'

export type Project = {
  slug: string
  index: string
  name: string
  noun: string
  kind: string
  city: string
  country: string
  year: number
  typology: Typology
  status: ProjectStatus
  area: number
  tone: 'signal' | 'flare' | 'ash'
  cover: PhotoKey
  gallery: PhotoKey[]
  summary: string
  quote: string
  body: string[]
  metrics: { value: number; unit: string; label: string }[]
  principles: [string, string][]
  client: string
  team: string[]
}

export const PROJECTS: Project[] = [
  {
    slug: 'casa-noma',
    index: '01',
    name: 'Nhà Sân Trong',
    noun: 'Nhà',
    kind: 'Nhà bê tông',
    city: 'TP.HCM',
    country: 'VN',
    year: 2026,
    typology: 'Nhà ở',
    status: 'Hoàn thành',
    area: 320,
    tone: 'signal',
    cover: 'monolith',
    gallery: ['monolith', 'cantilever', 'stair', 'courtyard'],
    summary: 'Nhà bê tông xoay quanh sân trong, lấy sáng tự nhiên và che chắn ánh mắt từ phố.',
    quote: 'Bê tông, nắng và cây vườn gói gọn thành một chỗ ở yên tĩnh.',
    body: [
      'Nhà Sân Trong nằm trên lô đất hẹp kẹp giữa hai con đường đông xe ở Quận 2. Chủ nhà muốn riêng tư mà không mất sáng, không mất vườn cây bà nội trồng ba mươi năm.',
      'Chúng tôi trả lời bằng vỏ bê tông kín phía phố và lòng nhà mở ra sân trong. Phòng nào cũng quay vào sân; cửa sổ mở sâu lấy nắng chiều nhưng không thấy mặt đường. Tường bê tông ván khuôn gỗ sồi, ván sau khi tháo được xẻ lại làm tủ bếp và tay vịn.',
      'Nhà thông gió xuyên sân và mát tự nhiên phần lớn buổi chiều. 95% diện tích sàn dùng ánh sáng ban ngày gần như cả năm.',
    ],
    metrics: [
      { value: 95, unit: '%', label: 'Diện tích có nắng ngày' },
      { value: 70, unit: '%', label: 'Vật liệu địa phương' },
      { value: 320, unit: 'm²', label: 'Diện tích sàn' },
    ],
    principles: [
      ['Ánh sáng', 'Mọi phòng đều mượn nắng từ sân trong.'],
      ['Vật liệu', 'Bê tông ván khuôn gỗ sồi, ván thừa làm đồ gỗ.'],
      ['Tỷ lệ', 'Lưới 2,7 m quy định mọi mặt tường và ô cửa.'],
      ['Công năng', 'Ba thế hệ, chung một tầng trệt.'],
    ],
    client: 'Khách hàng cá nhân',
    team: ['Nguyễn Thu Hà', 'Trần Minh Quân', 'Lê Ngọc Mai'],
  },
  {
    slug: 'saltmarsh-pavilion',
    index: '02',
    name: 'Nhà Trưng Bày Ven Sông',
    noun: 'Pavilion',
    kind: 'Nhà trưng bày',
    city: 'Hội An',
    country: 'VN',
    year: 2025,
    typology: 'Công cộng',
    status: 'Hoàn thành',
    area: 640,
    tone: 'flare',
    cover: 'pavilion',
    gallery: ['pavilion', 'gallery', 'courtyard'],
    summary: 'Mái mỏng trên bãi ngập nước: nhà đón khách nổi trên đường triều cao nhất trong năm.',
    quote: 'Một mái, vài cột và đường chân trời. Chỉ vậy là đủ.',
    body: [
      'Nhà đón khách cho khu bảo tồn rừng ngập mặn ven sông Thu Bồn. Đất yếu, mỗi năm ngập hai lần, và công trình phải tan vào đường chân trời thấp và dài.',
      'Một mái khung thép dài 64 m đặt trên các cột mảnh đóng xuống bùn. Kính lùi vào dưới hiên sâu nên từ xa toà nhà chỉ còn là một nét bóng, không phải một bức tường.',
    ],
    metrics: [
      { value: 88, unit: '%', label: 'Diện tích có nắng ngày' },
      { value: 64, unit: 'm', label: 'Chiều dài mái' },
      { value: 640, unit: 'm²', label: 'Diện tích sàn' },
    ],
    principles: [
      ['Ánh sáng', 'Hiên sâu che nắng chiều thấp.'],
      ['Vật liệu', 'Thép mạ kẽm và sàn gỗ sồi tái sử dụng.'],
      ['Tỷ lệ', 'Cột cách nhau 7,2 m, khớp với sàn gỗ.'],
      ['Công năng', 'Trưng bày, cà phê và phòng học cho trường.'],
    ],
    client: 'Trung tâm Bảo tồn Sông Thu Bồn',
    team: ['Trần Minh Quân', 'Lê Ngọc Mai'],
  },
  {
    slug: 'lumen-stair-house',
    index: '03',
    name: 'Nhà Cầu Thang Nắng',
    noun: 'Nhà',
    kind: 'Nhà phố hẹp',
    city: 'TP.HCM',
    country: 'VN',
    year: 2024,
    typology: 'Nhà ở',
    status: 'Hoàn thành',
    area: 168,
    tone: 'ash',
    cover: 'stair',
    gallery: ['stair', 'monolith', 'gallery'],
    summary: 'Nhà phố bốn tầng tổ chức quanh một cầu thang và một khe sáng cao chạy suốt.',
    quote: 'Cầu thang là ngôi nhà. Mọi thứ khác bám vào đó.',
    body: [
      'Trên lô đất chỉ rộng 4,5 m, cầu thang chiếm hết chiều sâu ngôi nhà. Một khe cửa sổ cao 11 m chiếu sáng từ trên chóp xuống chân.',
      'Các phòng mở ra từ chiếu nghỉ ở nửa tầng, nên nhà rộng hơn diện tích thật và tầng nào cũng thấy trời.',
    ],
    metrics: [
      { value: 92, unit: '%', label: 'Diện tích có nắng ngày' },
      { value: 4.5, unit: 'm', label: 'Chiều ngang lô đất' },
      { value: 168, unit: 'm²', label: 'Diện tích sàn' },
    ],
    principles: [
      ['Ánh sáng', 'Một khe cửa chiếu sáng bốn tầng.'],
      ['Vật liệu', 'Bê tông tại chỗ, tường vôi, gỗ sồi trắng.'],
      ['Tỷ lệ', 'Chiếu nghỉ nửa tầng 1,35 m giữ tầm nhìn liên tục.'],
      ['Công năng', 'Gia đình bốn người và một xưởng làm việc tại nhà.'],
    ],
    client: 'Khách hàng cá nhân',
    team: ['Nguyễn Thu Hà', 'Bùi Quốc Huy'],
  },
  {
    slug: 'terrace-hotel',
    index: '04',
    name: 'Khách Sạn Vườn Tầng',
    noun: 'Khách sạn',
    kind: 'Khách sạn bậc thang',
    city: 'Đà Lạt',
    country: 'VN',
    year: 2027,
    typology: 'Lưu trú',
    status: 'Đang thi công',
    area: 2800,
    tone: 'signal',
    cover: 'stack',
    gallery: ['stack', 'lobby', 'studio'],
    summary: 'Bốn mươi hai phòng trong các khối xếp lệch trên sườn đồi, phòng nào cũng có sân vườn riêng.',
    quote: 'Mỗi phòng có một khu vườn, mỗi khu vườn nhìn ra thung lũng.',
    body: [
      'Khách sạn bước xuống theo sườn đồi dốc nhìn ra hồ Tuyền Lâm. Bốn khối bê tông đặt lệch nhau để mái khối dưới thành vườn cho tầng trên.',
      'Nội thất mộc và dịu: đá travertine, tường vôi và gỗ sồi, chỉ để màu xanh của đồi làm điểm nhấn.',
    ],
    metrics: [
      { value: 42, unit: '', label: 'Phòng' },
      { value: 1200, unit: 'm²', label: 'Vườn trên mái' },
      { value: 2800, unit: 'm²', label: 'Diện tích sàn' },
    ],
    principles: [
      ['Ánh sáng', 'Cửa lùi sâu che nắng chiều cho phòng.'],
      ['Vật liệu', 'Bê tông nhuộm màu đá địa phương.'],
      ['Tỷ lệ', 'Các khối lệch nhau đúng một phòng.'],
      ['Công năng', 'Phòng nghỉ, nhà hàng và vườn mái mở cho khách.'],
    ],
    client: 'Casa Đà Lạt Hotels',
    team: ['Trần Minh Quân', 'Lê Ngọc Mai', 'Đặng Thảo Vy'],
  },
  {
    slug: 'black-barn',
    index: '05',
    name: 'Nhà Kho Gỗ Đốt',
    noun: 'Nhà',
    kind: 'Nhà vườn',
    city: 'Măng Đen',
    country: 'VN',
    year: 2023,
    typology: 'Nhà ở',
    status: 'Hoàn thành',
    area: 240,
    tone: 'flare',
    cover: 'timber',
    gallery: ['timber', 'studio', 'courtyard'],
    summary: 'Nhà mái dốc ốp gỗ thông đốt cháy, một phòng lớn mở kín ra đồi cỏ mùa khô.',
    quote: 'Dáng như nhà kho, sống như nhà ở.',
    body: [
      'Dáng nhà mái dốc ốp gỗ đốt cháy là chỗ nghỉ cuối tuần cho gia đình mê cà phê và lang thang đồi thông.',
      'Mảng tường kính phía bãi cỏ trượt mở hết cỡ, biến phòng khách thành hiên có mái che.',
    ],
    metrics: [
      { value: 80, unit: '%', label: 'Gỗ theo khối tích' },
      { value: 9, unit: 'm', label: 'Chiều cao nóc' },
      { value: 240, unit: 'm²', label: 'Diện tích sàn' },
    ],
    principles: [
      ['Ánh sáng', 'Mặt kính mở hết chiều rộng đón nắng sớm.'],
      ['Vật liệu', 'Gỗ thông đốt cháy, khai thác trong bán kính 40 km.'],
      ['Tỷ lệ', 'Mái 45° thoát nước mưa Tây Nguyên nhanh.'],
      ['Công năng', 'Một phòng lớn, bốn phòng ngủ nhỏ.'],
    ],
    client: 'Khách hàng cá nhân',
    team: ['Bùi Quốc Huy', 'Lê Ngọc Mai'],
  },
  {
    slug: 'kanda-courtyard-offices',
    index: '06',
    name: 'Văn Phòng Sân Trong',
    noun: 'Văn phòng',
    kind: 'Văn phòng studio',
    city: 'TP.HCM',
    country: 'VN',
    year: 2026,
    typology: 'Văn phòng',
    status: 'Đang thiết kế',
    area: 1650,
    tone: 'ash',
    cover: 'courtyard',
    gallery: ['courtyard', 'gallery', 'monolith'],
    summary: 'Văn phòng cho các studio sáng tạo quanh khu vườn có tường bao giữa lòng phố.',
    quote: 'Khu vườn trước, bàn làm việc quanh nó sau.',
    body: [
      'Sân trong được khoét ra từ một khu phố dày đặc và trồng một cây phong giữa sân. Năm tầng văn phòng đều nhìn vào sân.',
      'Mặt bằng để thông, lõi bê tông và trần kỹ thuật hở, để khách thuê tự bài trí theo cách làm việc của họ.',
    ],
    metrics: [
      { value: 90, unit: '%', label: 'Bàn có nắng ngày' },
      { value: 5, unit: '', label: 'Tầng' },
      { value: 1650, unit: 'm²', label: 'Diện tích sàn' },
    ],
    principles: [
      ['Ánh sáng', 'Bàn nào cũng cách cửa sổ dưới 7 m.'],
      ['Vật liệu', 'Bê tông để trần và thép tái sử dụng.'],
      ['Tỷ lệ', 'Lưới kết cấu 3,6 m.'],
      ['Công năng', 'Studio, bếp chung và phòng trưng bày.'],
    ],
    client: 'Công ty Đất Vàng',
    team: ['Nguyễn Thu Hà', 'Bùi Quốc Huy', 'Lê Ngọc Mai'],
  },
  {
    slug: 'halcyon-lobby',
    index: '07',
    name: 'Sảnh Chung Cư Ven Sông',
    noun: 'Sảnh',
    kind: 'Sảnh chung cư',
    city: 'TP.HCM',
    country: 'VN',
    year: 2025,
    typology: 'Nội thất',
    status: 'Hoàn thành',
    area: 310,
    tone: 'signal',
    cover: 'lobby',
    gallery: ['lobby', 'studio', 'gallery'],
    summary: 'Quầy lễ tân đá travertine và mảng tường vôi cong cho sảnh toà chung cư cao tầng.',
    quote: 'Đá ấm, nắng dịu và không có gì phải gào lên.',
    body: [
      'Sảnh toà nhà tối và bị bài trí quá tay. Chúng tôi cạo bỏ về một mảng tường cong và một quầy dài bằng đá travertine xẻ lớp.',
      'Ánh sáng đi từ hốc đèn giấu trong trần và ô cửa lớn nhìn ra vườn.',
    ],
    metrics: [
      { value: 100, unit: '%', label: 'Sàn cũ giữ lại' },
      { value: 14, unit: 'm', label: 'Quầy travertine' },
      { value: 310, unit: 'm²', label: 'Diện tích sàn' },
    ],
    principles: [
      ['Ánh sáng', 'Đèn hắt trong hốc tường làm mềm mảng cong.'],
      ['Vật liệu', 'Travertine, tường vôi và đồng.'],
      ['Tỷ lệ', 'Quầy chạy hết chiều dài mảng tường.'],
      ['Công năng', 'Đón khách, chờ thang máy và phòng nhận hàng.'],
    ],
    client: 'Khu căn hộ Nguyễn Hữu Cảnh',
    team: ['Lê Ngọc Mai', 'Nguyễn Thu Hà'],
  },
  {
    slug: 'kunsthal-annex',
    index: '08',
    name: 'Nhà Triển Lãm Mở Rộng',
    noun: 'Phòng trưng bày',
    kind: 'Mở rộng bảo tàng',
    city: 'Hà Nội',
    country: 'VN',
    year: 2027,
    typology: 'Công cộng',
    status: 'Đang thiết kế',
    area: 960,
    tone: 'flare',
    cover: 'gallery',
    gallery: ['gallery', 'pavilion', 'stair'],
    summary: 'Ba phòng lấy sáng trên cao cho tranh in và bản vẽ, thêm vào nhà kho thế kỷ 19.',
    quote: 'Phòng để cho tác phẩm chứ không phải toà nhà nhận ánh sáng.',
    body: [
      'Phần mở rộng thêm ba phòng trưng bày vào một nhà kho cũ được xếp hạng. Mỗi phòng lấy sáng từ giếng trời hướng bắc, tán xạ hai lớp để tranh giấy không bao giờ bị nắng gắt.',
      'Cầu thang mới nối phần cũ và phần mới mà không chạm vào mặt đứng lịch sử.',
    ],
    metrics: [
      { value: 3, unit: '', label: 'Phòng trưng bày' },
      { value: 50, unit: 'lux', label: 'Độ sáng trên tranh giấy' },
      { value: 960, unit: 'm²', label: 'Diện tích sàn' },
    ],
    principles: [
      ['Ánh sáng', 'Giếng trời hướng bắc, tán xạ hai lớp.'],
      ['Vật liệu', 'Bê tông trắng và sàn gỗ sồi nhạt.'],
      ['Tỷ lệ', 'Phòng theo tỷ lệ 1 : 1,6 : 1.'],
      ['Công năng', 'Phòng trưng bày, phòng tranh in và thư viện.'],
    ],
    client: 'Quỹ Nghệ thuật Hà Nội',
    team: ['Trần Minh Quân', 'Lê Ngọc Mai'],
  },
]
export const FEATURED = ['casa-noma', 'saltmarsh-pavilion', 'terrace-hotel', 'black-barn', 'kunsthal-annex']

export const HOME = {
  title: ['Không gian thật', 'để sống thật'],
  explore: 'Xem công trình',
  view: 'Xem',
  stats: [
    { value: 95, unit: '%', label: 'Ánh sáng tự nhiên' },
    { value: 70, unit: '%', label: 'Vật liệu địa phương' },
    { value: 38, unit: '', label: 'Công trình hoàn thiện' },
  ],
  bigWord: ['Mộc', 'Lan'],
  approach: {
    label: 'Cách chúng tôi làm',
    lead: 'Thiết kế theo ánh sáng, làm để ở lâu, đặt vừa vặn vào cảnh quan quanh nó.',
    rest: 'Kiến trúc phải trả lời bối cảnh, vật liệu và cách người ta thật sự sống mỗi ngày.',
    tags: [
      { label: 'Ánh sáng trước', tone: 'signal' as const },
      { label: 'Theo vật liệu', tone: 'outline' as const },
      { label: 'Theo bối cảnh', tone: 'ink' as const },
    ],
    cards: [
      { value: 95, unit: '%', label: 'Diện tích có nắng ngày' },
      { value: 70, unit: '%', label: 'Vật liệu địa phương' },
      { value: 12, unit: '', label: 'Năm làm nghề' },
    ],
    rating: '4,9 điểm',
    happy: 'Khách hài lòng',
    bigLabel: 'Vật liệu địa phương',
    bigValue: 70,
  },
  selected: { title: 'Công trình tiêu biểu', link: 'Tất cả công trình' },
  cta: { title: ['Có đất rồi?', 'Mình nói chuyện'], body: 'Kể về mảnh đất, người ở và ngân sách. Chúng tôi trả lời mọi đề bài trong ba ngày làm việc.', button: 'Bắt đầu dự án' },
}

export const STUDIO = {
  title: ['Một văn phòng nhỏ', 'cho công trình yên tĩnh'],
  intro:
    'Mộc Lan là văn phòng kiến trúc và nội thất 24 người ở TP.HCM và Đà Lạt. Chúng tôi thiết kế nhà ở, công trình công cộng, khách sạn và văn phòng, và theo mỗi dự án từ buổi xem đất đầu tiên tới ngày trao chìa khoá.',
  stats: [
    { value: 24, unit: '', label: 'Nhân sự' },
    { value: 38, unit: '', label: 'Công trình hoàn thiện' },
    { value: 2, unit: '', label: 'Văn phòng' },
    { value: 11, unit: '', label: 'Giải thưởng' },
  ],
  values: [
    { title: 'Ánh sáng trước', body: 'Dự án nào cũng bắt đầu bằng việc theo chân mặt trời qua khu đất cả ngày, các mùa trong năm.' },
    { title: 'Theo vật liệu', body: 'Chúng tôi làm bằng thứ gần nhất: đá, gỗ, bê tông lấy trong vài giờ xe từ công trình.' },
    { title: 'Theo bối cảnh', body: 'Công trình là hàng xóm trước khi là tác phẩm. Chúng tôi vẽ con phố trước khi vẽ ngôi nhà.' },
  ],
}

export const TEAM = [
  { name: 'Nguyễn Thu Hà', role: 'Kiến trúc sư sáng lập', city: 'TP.HCM', photo: 'personA' as PhotoKey },
  { name: 'Trần Minh Quân', role: 'Thành viên góp vốn', city: 'Đà Lạt', photo: 'personB' as PhotoKey },
  { name: 'Lê Ngọc Mai', role: 'Trưởng bộ phận nội thất', city: 'TP.HCM', photo: 'personE' as PhotoKey },
  { name: 'Bùi Quốc Huy', role: 'Kiến trúc sư cấp cao', city: 'Đà Lạt', photo: 'personD' as PhotoKey },
  { name: 'Đặng Thảo Vy', role: 'Kiến trúc sư', city: 'TP.HCM', photo: 'personC' as PhotoKey },
  { name: 'Võ Hoàng Nam', role: 'Phụ trách phát triển bền vững', city: 'Đà Lạt', photo: 'personF' as PhotoKey },
]

export const AWARDS = [
  { year: 2026, name: 'Giải thưởng Hội Kiến trúc sư Việt Nam', project: 'Nhà Sân Trong' },
  { year: 2025, name: 'Giải Kiến trúc Xanh Việt Nam', project: 'Nhà Trưng Bày Ven Sông' },
  { year: 2025, name: 'Giải Nội thất của năm – Tạp chí Kiến trúc', project: 'Sảnh Chung Cư Ven Sông' },
  { year: 2024, name: 'Giải Vàng Kiến trúc Nhà ở TP.HCM', project: 'Nhà Cầu Thang Nắng' },
  { year: 2023, name: 'Giải Kiến trúc Gỗ', project: 'Nhà Kho Gỗ Đốt' },
]

export const REVIEWS = [
  { quote: 'Anh chị nghe chúng tôi nói suốt mấy tháng mới vẽ nét đầu tiên. Ngôi nhà như thể đã ở đó từ lâu.', name: 'Nguyễn Thị Lan', role: 'Chủ nhà, Nhà Sân Trong', photo: 'clientA' as PhotoKey, rating: 5 },
  { quote: 'Làm việc bình tĩnh, chính xác và thẳng thắn về chi phí. Công trình đúng ngân sách, đúng tiến độ.', name: 'Phạm Văn Hùng', role: 'Giám đốc, Trung tâm Bảo tồn Sông Thu Bồn', photo: 'clientB' as PhotoKey, rating: 5 },
  { quote: 'Đội ngũ biến một sảnh tối thành chỗ đẹp nhất toà nhà.', name: 'Lê Thanh Hương', role: 'Ban quản lý Khu căn hộ Nguyễn Hữu Cảnh', photo: 'clientC' as PhotoKey, rating: 4.8 },
]
export const SERVICES = [
  { title: 'Kiến trúc', body: 'Nhà mới và cải tạo mở rộng, từ khảo sát tính khả thi tới ngày bàn giao.', items: ['Khảo sát hiện trạng và tính khả thi', 'Ý tưởng và hồ sơ xin phép', 'Thiết kế kỹ thuật', 'Quản lý hợp đồng thi công'] },
  { title: 'Nội thất', body: 'Phòng, đồ gỗ và chiếu sáng được thiết kế cùng toà nhà, không làm sau.', items: ['Bố trí công năng', 'Đồ gỗ và nội thất rời', 'Thiết kế chiếu sáng', 'Danh mục vật liệu, hoàn thiện'] },
  { title: 'Cảnh quan', body: 'Sân trong, vườn và mái nhà để công trình thành một phần của nơi chốn.', items: ['Sân trong và vườn mái', 'Phương án trồng cây', 'Cấp thoát nước', 'Cảnh quan cứng'] },
  { title: 'Cải tạo, bảo tồn', body: 'Sửa chữa và tận dụng nhà cũ một cách cẩn thận, dù có được xếp hạng hay không.', items: ['Khảo sát tình trạng', 'Hồ sơ di sản', 'Chuyển đổi công năng', 'Cải tạo giảm carbon'] },
]

export const PROCESS = [
  { title: 'Tiếp nhận đề bài', weeks: '2 đến 4 tuần', body: 'Chúng tôi đến xem đất, nghe và ghi rõ công trình phải làm gì và không được làm gì.' },
  { title: 'Tính khả thi', weeks: '3 đến 6 tuần', body: 'Khối tích, nghiên cứu ánh sáng và dự toán đầu tiên thẳng thắn, để bạn biết cái gì làm được trước khi cam kết.' },
  { title: 'Ý tưởng', weeks: '6 đến 10 tuần', body: 'Mặt bằng, mặt cắt, mô hình và bảng vật liệu. Phương án được thống nhất về nguyên tắc.' },
  { title: 'Xin phép', weeks: '8 đến 16 tuần', body: 'Chúng tôi lập và nộp hồ sơ xin phép quy hoạch, giấy phép xây dựng và làm việc với cơ quan.' },
  { title: 'Kỹ thuật', weeks: '10 đến 20 tuần', body: 'Bản vẽ chi tiết và chỉ dẫn kỹ thuật để nhà thầu báo giá và thi công.' },
  { title: 'Thi công', weeks: 'Thời gian xây dựng', body: 'Chúng tôi xuống công trình mỗi tuần, kiểm chất lượng, duyệt thanh toán và bàn giao.' },
]

export const FAQS = [
  { q: 'Cách tính phí thiết kế thế nào?', a: 'Phần lớn dự án tính phí cố định theo từng giai đoạn, chốt trước khi bắt đầu giai đoạn đó. Dự án nhỏ hoặc chưa rõ phạm vi có thể tính theo giờ kèm mức trần.' },
  { q: 'Dự án nhỏ nhất nhận là bao nhiêu?', a: 'Chúng tôi nhận nhà ở và nội thất từ khoảng 80 m², và các phần việc nhỏ hơn cho khách hàng cũ.' },
  { q: 'Có nhận công trình ngoài TP.HCM và Đà Lạt không?', a: 'Có. Chúng tôi đã làm ở Hà Nội, Hội An, Măng Đen và hợp tác với kiến trúc sư địa phương khi cần.' },
  { q: 'Có làm với nhà thầu đã quen không?', a: 'Được. Chúng tôi có thể tổ chức đấu thầu hoặc thương lượng với nhà thầu bạn tin.' },
  { q: 'Một căn nhà mất bao lâu?', a: 'Từ buổi gặp đầu tới ngày dọn vào thường 14 đến 24 tháng, tùy thủ tục pháp lý và quy mô.' },
]

export type Post = {
  slug: string
  title: string
  category: 'Ghi chép' | 'Tin văn phòng' | 'Quy trình' | 'Giải thưởng'
  date: string
  minutes: number
  photo: PhotoKey
  excerpt: string
  body: string[]
}

export const POSTS: Post[] = [
  {
    slug: 'board-marked-concrete',
    title: 'Vì sao chúng tôi vẫn đổ bê tông ván khuôn gỗ',
    category: 'Quy trình',
    date: '2026-10-14',
    minutes: 6,
    photo: 'monolith',
    excerpt: 'Bê tông ván khuôn gỗ lâu hơn và đắt hơn. Đây là lý do chúng tôi vẫn chọn, và cách chúng tôi dùng lại ván gỗ sau đó.',
    body: [
      'Mỗi tấm ván để lại vân gỗ trên tường. Dấu vết của cách công trình được làm ra là lý do chúng tôi vẫn đổ bê tông ván gỗ, dù cốp pha thép nhanh hơn nhiều.',
      'Ở Nhà Sân Trong, chúng tôi dùng gỗ sồi địa phương làm cốp pha, rồi bào lại và dùng chính những tấm ván đó cho tủ bếp và mặt bậc cầu thang. Không tấm nào phải ra bãi rác.',
      'Chênh lệch chi phí khoảng bốn phần trăm giá trị xây dựng, nhưng đổi lại là mảng tường không cần phủ bảo vệ, không cần sơn và không phải bảo trì cả trăm năm.',
    ],
  },
  {
    slug: 'jia-prize-2026',
    title: 'Nhà Sân Trong nhận giải Kiến trúc 2026',
    category: 'Giải thưởng',
    date: '2026-09-02',
    minutes: 2,
    photo: 'cantilever',
    excerpt: 'Hội Kiến trúc sư Việt Nam trao giải 2026 cho Nhà Sân Trong, ngôi nhà sân trong của chúng tôi ở TP.HCM.',
    body: ['Chúng tôi vui mừng chia sẻ Nhà Sân Trong đã nhận giải 2026 của Hội Kiến trúc sư Việt Nam. Ban giám khảo khen công trình "nhẹ nhàng với con phố và rộng lượng với gia đình".', 'Cảm ơn chủ nhà, đội thi công và mọi người trong văn phòng đã làm dự án này.'],
  },
  {
    slug: 'tracking-the-sun',
    title: 'Một ngày trên đất, theo chân mặt trời',
    category: 'Ghi chép',
    date: '2026-07-21',
    minutes: 8,
    photo: 'stair',
    excerpt: 'Trước khi vẽ gì, chúng tôi dành trọn một ngày trên đất với sổ, la bàn và ghế xếp.',
    body: ['Chúng tôi đến trước khi mặt trời mọc và về sau khi tắt nắng. Mỗi tiếng ghi lại nắng rơi ở đâu, chạm thứ gì và bỏ sót chỗ nào.', 'Ghi chép đó thành bản vẽ đầu tiên của mọi dự án: không phải mặt bằng, mà là bản đồ ánh sáng.'],
  },
  {
    slug: 'lisbon-studio-opens',
    title: 'Văn phòng Đà Lạt chuyển chỗ',
    category: 'Tin văn phòng',
    date: '2026-05-06',
    minutes: 3,
    photo: 'studio',
    excerpt: 'Sau bốn năm ở khu trung tâm, văn phòng Đà Lạt đã chuyển về căn nhà rộng và nhiều nắng hơn trên đường Trần Hưng Đạo.',
    body: ['Văn phòng mới đủ chỗ cho mười hai người, một xưởng mô hình và bàn dài tiếp khách.', 'Mời anh chị ghé chơi; chiều thứ sáu cửa luôn mở.'],
  },
  {
    slug: 'low-carbon-retrofit',
    title: 'Công trình xanh nhất là công trình đã đứng đó',
    category: 'Ghi chép',
    date: '2026-03-18',
    minutes: 7,
    photo: 'gallery',
    excerpt: 'Phần lớn carbon của một công trình tiêu hao trước khi có người dọn vào. Dùng lại cái đã có là việc hiệu quả nhất một kiến trúc sư làm được.',
    body: ['Ở phần mở rộng nhà trưng bày, chúng tôi giữ lại khung nhà kho, vì kèo mái và tường gạch, tiết kiệm khoảng 620 tấn carbon hàm chứa.', 'Dùng lại khó hơn: khảo sát nhiều hơn, kỹ hơn và kiên nhẫn hơn. Nhưng đáng.'],
  },
]

export type Role = {
  slug: string
  title: string
  city: 'TP.HCM' | 'Đà Lạt'
  type: 'Toàn thời gian' | 'Bán thời gian' | 'Thực tập'
  team: string
  summary: string
  duties: string[]
  needs: string[]
}

export const ROLES: Role[] = [
  {
    slug: 'project-architect-tokyo',
    title: 'Kiến trúc sư chủ trì',
    city: 'TP.HCM',
    type: 'Toàn thời gian',
    team: 'Kiến trúc',
    summary: 'Dẫn dắt dự án nhà ở và văn phòng từ ý tưởng tới bàn giao, làm việc sát với thành viên góp vốn.',
    duties: ['Điều hành dự án hằng ngày', 'Phối hợp tư vấn và nhà thầu', 'Lập hồ sơ xin phép và bản vẽ kỹ thuật'],
    needs: ['Có chứng chỉ hành nghề, từ 5 năm kinh nghiệm', 'Tiếng Anh làm việc được', 'Rhino và Archicad'],
  },
  {
    slug: 'interior-designer-lisbon',
    title: 'Nhà thiết kế nội thất',
    city: 'Đà Lạt',
    type: 'Toàn thời gian',
    team: 'Nội thất',
    summary: 'Thiết kế đồ gỗ, nội thất rời và hoàn thiện cho dự án khách sạn và nhà ở.',
    duties: ['Xây bảng vật liệu và chọn mẫu', 'Triển khai chi tiết đồ gỗ, nội thất', 'Đi xưởng và gặp nhà cung cấp'],
    needs: ['Từ 3 năm làm nội thất', 'Mắt thẩm mỹ tốt về vật liệu và chi tiết', 'Tiếng Anh hoặc tiếng Việt tốt'],
  },
  {
    slug: 'architectural-assistant-lisbon',
    title: 'Kiến trúc sư thực hành',
    city: 'Đà Lạt',
    type: 'Toàn thời gian',
    team: 'Kiến trúc',
    summary: 'Hỗ trợ nhóm dự án làm mô hình, bản vẽ và nghiên cứu.',
    duties: ['Dựng mô hình thực và số', 'Vẽ bản vẽ, phối cảnh', 'Nghiên cứu vật liệu, tiền lệ'],
    needs: ['Tốt nghiệp kiến trúc', 'Khéo tay làm mô hình', 'Ham học và cẩn thận'],
  },
  {
    slug: 'model-maker-intern-tokyo',
    title: 'Thực tập sinh xưởng mô hình',
    city: 'TP.HCM',
    type: 'Thực tập',
    team: 'Xưởng mô hình',
    summary: 'Sáu tháng tại xưởng mô hình, làm mô hình nghiên cứu và thuyết trình.',
    duties: ['Làm mô hình gỗ, bìa, thạch cao', 'Chụp ảnh mô hình cho khách', 'Giữ xưởng gọn gàng'],
    needs: ['Đang học kiến trúc hoặc thiết kế', 'Tay nghề ổn định', 'Làm được sáu tháng'],
  },
]

export const BRIEF = {
  steps: ['Dự án', 'Phạm vi', 'Về bạn', 'Xem lại'],
  typologies: ['Nhà mới', 'Mở rộng hoặc cải tạo', 'Nội thất', 'Khách sạn, lưu trú', 'Văn phòng', 'Công cộng', 'Loại khác'],
  stages: ['Đã có đất', 'Đang tìm đất', 'Đã có nhà', 'Mới tìm hiểu'],
  budgets: ['Dưới 2 tỷ', '2 – 6 tỷ', '6 – 20 tỷ', 'Trên 20 tỷ', 'Chưa rõ'],
  timelines: ['Càng sớm càng tốt', 'Trong năm nay', 'Sau một tới hai năm', 'Chưa cố định'],
  sources: ['Bạn bè hoặc khách cũ giới thiệu', 'Báo chí', 'Instagram', 'Tìm kiếm', 'Khác'],
}

export const FOOTER = {
  pitch: 'Kiến trúc và nội thất từ TP.HCM và Đà Lạt.',
  newsletter: { title: 'Ghi chép văn phòng', body: 'Mỗi năm bốn lá thư: công trình mới, bài viết và ngày mở xưởng.', placeholder: 'Địa chỉ email', button: 'Đăng ký', done: 'Cảm ơn bạn. Lá thư tới sẽ vào hộp thư sớm.' },
}
