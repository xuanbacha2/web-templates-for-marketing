// Toàn bộ chữ, số liệu và dữ liệu mẫu của Vietnam Tech & AI Summit 2026.
import type { TierId } from './shared/tickets'

export { TIERS, PROMOS } from './shared/tickets'

export const PHOTOS = {
  summit: { src: '/images/summit.webp', alt: 'Hội trường chật kín nhìn về sân khấu ánh xanh, nhiều cánh tay giơ lên' },
  past1: { src: '/images/past-1.webp', alt: 'Hội trường mái kính bên sông sáng đèn lúc chạng vạng, in bóng xuống mặt nước' },
  past2: { src: '/images/past-2.webp', alt: 'Khán phòng đông nghe phiên chính dưới ánh đèn vàng và hồng' },
  past3: { src: '/images/past-3.webp', alt: 'Diễn giả một mình trong vệt đèn trên sân khấu xanh tối, khán giả thành bóng đen' },
  venue: { src: '/images/venue.webp', alt: 'Nhà kho gạch cải tạo với khung cửa thép sáng đèn bên sông lúc chiều muộn' },
  workshop: { src: '/images/workshop.webp', alt: 'Mọi người quanh bàn dài với laptop và mẫu giấy trong phòng workshop sáng sủa' },
  networking: { src: '/images/networking.webp', alt: 'Người tham dự trò chuyện từng nhóm nhỏ trong sảnh kính ngập nắng giờ giải lao' },
  quote: { src: '/images/quote.webp', alt: 'Chân dung diễn giả trên phông đỏ' },
} as const

export const SITE = {
  name: 'Vietnam Tech & AI Summit',
  edition: 'VTAS 2026',
  tagline: 'Hội nghị hai ngày dành cho người làm công nghệ và AI tại Việt Nam.',
  dates: '17–18 tháng 12 năm 2026',
  dayShort: '17–18',
  monthYear: 'Tháng 12, 2026',
  startsAt: '2026-12-17T08:30:00+07:00',
  city: 'TP.HCM',
  venue: 'GEM Center',
  venueArea: 'Quận 1, TP.HCM',
  address: '8 Nguyễn Bỉnh Khiêm, Quận 1, TP.HCM',
  email: 'xinchao@vtas.vn',
  sponsorsEmail: 'hoptac@vtas.vn',
  timezone: 'giờ Việt Nam',
  social: [
    { label: 'Facebook', href: 'https://facebook.com' },
    { label: 'LinkedIn', href: 'https://linkedin.com' },
    { label: 'YouTube', href: 'https://youtube.com' },
    { label: 'Zalo', href: 'https://zalo.me' },
  ],
}

export const NAV = [
  { to: '/', label: 'Trang chủ', end: true },
  { to: '/agenda', label: 'Lịch trình' },
  { to: '/speakers', label: 'Diễn giả' },
  { to: '/recordings', label: 'Bản ghi' },
  { to: '/tickets', label: 'Vé' },
]

export const HOME = {
  heroLine: ['Nơi người làm nghề', 'gặp nhau thật sự'],
  summitTitle: 'Vietnam Tech & AI Summit 2026, TP.HCM',
  summitIntro:
    'Hai ngày, bốn sân khấu và hơn 60 phiên từ kỹ sư, nhà thiết kế và người làm sản phẩm đằng sau những công cụ anh chị dùng mỗi ngày. Không chào hàng, không tọa đàm năm người, chỉ là người làm nghề kể cách họ giải quyết việc thật.',
  stats: [
    { value: '1.200', label: 'người tham dự' },
    { value: '64', label: 'phiên và workshop' },
    { value: '4', label: 'sân khấu' },
    { value: '18', label: 'quốc gia' },
  ],
  marquee: ['Hệ thống thiết kế', 'AI vào vận hành', 'Phát hành hằng tuần', 'Tay nghề', 'Nhóm nền tảng', 'Nghiên cứu người dùng', 'Chữ và chuyển động', 'Sản phẩm độc lập'],
  speakersTitle: 'Gặp những người làm thật',
  speakersIntro: 'Mười hai diễn giả ngày nào cũng giao sản phẩm. Đây là một vài người.',
  agendaTitle: 'Hai ngày, bốn sân khấu',
  testimonials: [
    {
      quote: 'Sau khi tài trợ, số khách hàng tiềm năng đủ điều kiện tăng gấp ba. Đây là quyết định thương hiệu tốt nhất của chúng tôi năm nay.',
      name: 'Nguyễn Đức Thịnh',
      role: 'Giám đốc tiếp thị, Fernway Việt Nam',
      photo: 'quote' as const,
    },
    {
      quote: 'Tôi đến vì chuyên đề hệ thống thiết kế và ra về với ba người phỏng vấn xong và một lộ trình rõ ràng. Riêng chuyện trò hành lang đã đáng tiền vé.',
      name: 'Trần Thị Ngọc Diệp',
      role: 'Giám đốc thiết kế, Fieldnote',
      speaker: 'nadia-okafor',
    },
    {
      quote: 'Hội nghị duy nhất mà kỹ sư ở lại nghe phần thiết kế và nhà thiết kế ở lại nghe phần hạ tầng.',
      name: 'Lâm Thanh Trúc',
      role: 'Phó tổng giám đốc kỹ thuật, Kiln',
      speaker: 'lucia-ferrer',
    },
  ],
  previousTitle: 'Các kỳ trước của VTAS',
  earlyBird: { title: ['Đăng ký sớm', 'sắp hết hạn'], cta: 'Giữ chỗ ngay', deadline: '2026-11-30T23:59:00+07:00' },
}

export const PAST_EDITIONS = [
  { year: '2023', city: 'Hà Nội', photo: 'past3' as const, note: '900 người · 40 phiên' },
  { year: '2024', city: 'Đà Nẵng', photo: 'past1' as const, note: '1.000 người · 48 phiên' },
  { year: '2025', city: 'TP.HCM', photo: 'past2' as const, note: '1.100 người · 56 phiên' },
]

export type TrackId = 'design' | 'engineering' | 'product' | 'ai' | 'leadership'

export const TRACKS: Record<TrackId, { label: string; tone: 'pink' | 'cobalt' | 'tangerine' | 'lime' | 'forest' }> = {
  design: { label: 'Thiết kế', tone: 'pink' },
  engineering: { label: 'Kỹ thuật', tone: 'cobalt' },
  product: { label: 'Sản phẩm', tone: 'tangerine' },
  ai: { label: 'AI', tone: 'lime' },
  leadership: { label: 'Lãnh đạo', tone: 'forest' },
}

export type Speaker = {
  slug: string
  name: string
  role: string
  company: string
  photo: string
  track: TrackId
  pronouns?: string
  bio: string
  links: { label: string; href: string }[]
  featured?: boolean
}

const p = (n: string) => `/images/sp-${n}.webp`

export const SPEAKERS: Speaker[] = [
  {
    slug: 'nadia-okafor',
    name: 'Nguyễn Hải Anh',
    role: 'Giám đốc thiết kế',
    company: 'Fieldnote',
    photo: p('01'),
    track: 'design',
    featured: true,
    bio: 'Chị Hải Anh dẫn một nhóm thiết kế 40 người làm ứng dụng ghi chú cho chín triệu người dùng. Chị đã làm lại hệ thống thiết kế hai lần và đều có ý kiến riêng về cả hai.',
    links: [{ label: 'Website', href: 'https://example.com' }],
  },
  {
    slug: 'tomas-lindqvist',
    name: 'Trần Quốc Bảo',
    role: 'Kỹ sư chính',
    company: 'Halcyon Systems',
    photo: p('02'),
    track: 'engineering',
    featured: true,
    bio: 'Anh Quốc Bảo làm cho thứ chậm thành nhanh suốt mười lăm năm, gần nhất là cỗ máy đồng bộ phục vụ hai tỷ yêu cầu mỗi ngày với nhóm sáu người.',
    links: [{ label: 'Blog', href: 'https://example.com' }],
  },
  {
    slug: 'mei-tanaka-ross',
    name: 'Lê Thu Trang',
    role: 'Nhà sáng lập',
    company: 'Paperplane',
    photo: p('03'),
    track: 'product',
    featured: true,
    bio: 'Chị Thu Trang khởi nghiệp Paperplane trong căn phòng trống rồi phát triển lên 30 người mà không cần một cuộc gọi bán hàng nào. Bản tin sản phẩm chị viết được nửa số diễn giả đọc.',
    links: [{ label: 'Bản tin', href: 'https://example.com' }],
  },
  {
    slug: 'arjun-mehra',
    name: 'Đặng Minh Khoa',
    role: 'Trưởng bộ phận AI',
    company: 'Lumen Health',
    photo: p('04'),
    track: 'ai',
    featured: true,
    bio: 'Anh Minh Khoa đưa mô hình ngôn ngữ vào tay bác sĩ, nên phần lớn thời gian là đánh giá, đặt rào chắn và nói không.',
    links: [{ label: 'Website', href: 'https://example.com' }],
  },
  {
    slug: 'helena-vasquez-hart',
    name: 'Phạm Ngọc Lan',
    role: 'Giám đốc sản phẩm',
    company: 'Tallow',
    photo: p('05'),
    track: 'leadership',
    featured: true,
    bio: 'Chị Ngọc Lan từng dẫn sản phẩm ở ba công ty qua giai đoạn tăng trưởng nóng và một lần xoay chuyển công khai. Chị sẽ nói về lần xoay chuyển đó.',
    links: [{ label: 'LinkedIn', href: 'https://linkedin.com' }],
  },
  {
    slug: 'marcus-bello',
    name: 'Vũ Thành Đạt',
    role: 'Nhà thiết kế sản phẩm chính',
    company: 'Openroad',
    photo: p('06'),
    track: 'design',
    featured: true,
    bio: 'Anh Thành Đạt thiết kế phần lập kế hoạch chuyến đi trong ứng dụng bản đồ dùng ở hơn 140 nước, và dựng mẫu thử bằng code trước khi đưa ra họp duyệt.',
    links: [{ label: 'Hồ sơ', href: 'https://example.com' }],
  },
  {
    slug: 'lucia-ferrer',
    name: 'Hoàng Minh Châu',
    role: 'Phó tổng giám đốc kỹ thuật',
    company: 'Kiln',
    photo: p('07'),
    track: 'leadership',
    featured: true,
    bio: 'Chị Minh Châu đưa nhóm kỹ thuật Kiln từ 12 lên 140 người mà vẫn phát hành hằng ngày và trực đêm êm ả. Chị quản lý các quản lý tốt hơn mình tưởng.',
    links: [{ label: 'Website', href: 'https://example.com' }],
  },
  {
    slug: 'callum-reid',
    name: 'Bùi Anh Tuấn',
    role: 'Kỹ sư nền tảng',
    company: 'Harborline',
    photo: p('08'),
    track: 'engineering',
    bio: 'Anh Tuấn giữ cho hệ thống thanh toán chạy ổn định qua mùa mua sắm cuối năm, và tin rằng tài liệu tốt là công cụ kỹ thuật chưa được đánh giá đúng.',
    links: [{ label: 'Blog', href: 'https://example.com' }],
  },
  {
    slug: 'samira-haddad',
    name: 'Đinh Thùy Dương',
    role: 'Trưởng bộ phận nghiên cứu',
    company: 'Fieldnote',
    photo: p('09'),
    track: 'product',
    bio: 'Chị Thùy Dương phụ trách hơn 300 cuộc phỏng vấn người dùng mỗi năm mà không bị kiệt sức, nhờ quy trình ghi chép và tổng hợp rất kỷ luật.',
    links: [{ label: 'Website', href: 'https://example.com' }],
  },
  {
    slug: 'walter-brandt',
    name: 'Ngô Gia Huy',
    role: 'Nhà sáng lập',
    company: 'Commonplace',
    photo: p('10'),
    track: 'ai',
    bio: 'Anh Gia Huy xây sản phẩm AI cho doanh nghiệp nhỏ và kể thẳng về những lần mô hình trả lời sai sát giờ giao hàng.',
    links: [{ label: 'Website', href: 'https://example.com' }],
  },
  {
    slug: 'robin-achterberg',
    name: 'Lý Tùng Lâm',
    role: 'Giám đốc sáng tạo',
    company: 'Tallow',
    photo: p('11'),
    track: 'design',
    bio: 'Anh Tùng Lâm làm việc ở ranh giới giữa thiết kế, chuyển động và code, từng dựng hệ thống biểu tượng cho ba thương hiệu bán lẻ',
    links: [{ label: 'Portfolio', href: 'https://example.com' }],
  },
  {
    slug: 'daniel-santos',
    name: 'Trương Mỹ Linh',
    role: 'Kiến trúc sư hệ thống',
    company: 'Harborline',
    photo: p('12'),
    track: 'engineering',
    bio: 'Chị Mỹ Linh chuyển hệ thống ngân hàng cũ sang kiến trúc mới từng bước một, và nói được vì sao đôi khi phải viết lại thay vì vá tiếp.',
    links: [{ label: 'Blog', href: 'https://example.com' }],
  },
]
export type Room = 'Sân khấu chính' | 'Phòng Rèn' | 'Tầng Lửng' | 'Xưởng'
export const ROOMS: Room[] = ['Sân khấu chính', 'Phòng Rèn', 'Tầng Lửng', 'Xưởng']

export type Session = {
  id: string
  day: 1 | 2
  start: string
  end: string
  title: string
  kind: 'keynote' | 'talk' | 'workshop' | 'break' | 'social'
  track?: TrackId
  room: Room
  speakers: string[]
  abstract?: string
  level?: 'Mọi trình độ' | 'Trung cấp' | 'Chuyên sâu'
}

export const DAYS = [
  { day: 1 as const, label: 'Ngày 1', date: 'Thứ 5, 17/12', iso: '2026-12-17' },
  { day: 2 as const, label: 'Ngày 2', date: 'Thứ 6, 18/12', iso: '2026-12-18' },
]

export const SESSIONS: Session[] = [
  { id: 'd1-doors', day: 1, start: '08:00', end: '08:45', title: 'Nhận thẻ, cà phê sáng', kind: 'break', room: 'Sân khấu chính', speakers: [] },
  { id: 'd1-open', day: 1, start: '09:00', end: '09:40', title: 'Khai mạc: Làm thứ bạn ước mình đã có', kind: 'keynote', track: 'leadership', room: 'Sân khấu chính', speakers: ['helena-vasquez-hart'], level: 'Mọi trình độ', abstract: 'Chị Ngọc Lan mở đầu hội nghị bằng câu chuyện một sản phẩm gần như dừng sống, ba quyết định cứu nó, và vì sao phần lớn lộ trình chỉ là danh sách ý tưởng của người khác.' },
  { id: 'd1-ds', day: 1, start: '09:50', end: '10:30', title: 'Hệ thống thiết kế của bạn là một sản phẩm. Hãy cấp người như vậy.', kind: 'talk', track: 'design', room: 'Sân khấu chính', speakers: ['nadia-okafor'], level: 'Trung cấp', abstract: 'Hai lần làm lại, một lần chuyển đổi và sơ đồ tổ chức cuối cùng đã giữ được nó. Chị Hải Anh chia sẻ số người dùng thật, mô hình quản trị và những thành phần đã bị xoá.' },
  { id: 'd1-sync', day: 1, start: '09:50', end: '10:30', title: 'Đồng bộ ưu tiên cục bộ ở hai tỷ yêu cầu mỗi ngày', kind: 'talk', track: 'engineering', room: 'Phòng Rèn', speakers: ['tomas-lindqvist'], level: 'Chuyên sâu', abstract: 'CRDT, ngân sách xung đột và cái bảng Postgres mà mọi thứ đều phụ thuộc. Một vòng quanh kiến trúc cỗ máy đồng bộ do sáu người vận hành.' },
  { id: 'd1-research', day: 1, start: '09:50', end: '10:30', title: '300 cuộc phỏng vấn một năm mà không kiệt sức', kind: 'talk', track: 'product', room: 'Tầng Lửng', speakers: ['samira-haddad'], level: 'Mọi trình độ', abstract: 'Cách ghi chép, gắn thẻ và tổng hợp phỏng vấn để nhóm sản phẩm đọc thật, thay vì lưu vào thư mục rồi quên.' },
  { id: 'd1-ws-proto', day: 1, start: '09:50', end: '11:20', title: 'Workshop: Dựng mẫu thử bằng code trong 90 phút', kind: 'workshop', track: 'design', room: 'Xưởng', speakers: ['marcus-bello'], level: 'Trung cấp', abstract: 'Mang laptop. Cùng dựng một luồng đặt chỗ đơn giản, đủ thật để mang đi hỏi người dùng.' },
  { id: 'd1-break1', day: 1, start: '10:30', end: '11:00', title: 'Giải lao, trò chuyện hành lang', kind: 'break', room: 'Sân khấu chính', speakers: [] },
  { id: 'd1-evals', day: 1, start: '11:00', end: '11:40', title: 'Đưa mô hình ngôn ngữ vào bệnh viện: chuyện đánh giá', kind: 'talk', track: 'ai', room: 'Sân khấu chính', speakers: ['arjun-mehra'], level: 'Trung cấp', abstract: 'Khi câu trả lời sai gây hậu quả thật, việc đánh giá mô hình quan trọng hơn cả việc chọn mô hình.' },
  { id: 'd1-indie', day: 1, start: '11:00', end: '11:40', title: 'Sản phẩm độc lập: doanh thu đầu tiên không cần gọi bán hàng', kind: 'talk', track: 'product', room: 'Tầng Lửng', speakers: ['mei-tanaka-ross'], level: 'Mọi trình độ', abstract: 'Chị Thu Trang kể cách Paperplane có khách trả tiền đầu tiên, và những giả định sai đã tốn của chị sáu tháng.' },
  { id: 'd1-payments', day: 1, start: '11:00', end: '11:40', title: 'Giữ hệ thống thanh toán sống qua mùa cao điểm', kind: 'talk', track: 'engineering', room: 'Phòng Rèn', speakers: ['callum-reid'], level: 'Trung cấp', abstract: 'Một mùa cuối năm không sự cố: chuyện giới hạn tải, hàng đợi và những bảng tài liệu cứu cả nhóm lúc ba giờ sáng.' },
  { id: 'd1-lunch', day: 1, start: '11:45', end: '13:00', title: 'Ăn trưa và gặp gỡ', kind: 'break', room: 'Sân khấu chính', speakers: [], abstract: 'Cơm trưa và cà phê được phục vụ tại sảnh tầng 1.' },
  { id: 'd1-brand-ai', day: 1, start: '13:00', end: '13:40', title: 'AI trong thiết kế thương hiệu: chỗ dùng được và chỗ không', kind: 'talk', track: 'ai', room: 'Phòng Rèn', speakers: ['walter-brandt'], level: 'Mọi trình độ', abstract: 'Một năm đưa AI vào quy trình thiết kế, kể cả những lần sản phẩm trả lời sai sát giờ giao khách.' },
  { id: 'd1-motion', day: 1, start: '13:00', end: '13:45', title: 'Chuyển động không cần hiệu ứng kêu', kind: 'talk', track: 'design', room: 'Sân khấu chính', speakers: ['robin-achterberg'], level: 'Mọi trình độ', abstract: 'Hệ thống biểu tượng và chuyển động cho ba thương hiệu bán lẻ Việt, và một nguyên tắc: chuyển động để giải thích, không để khoe.' },
  { id: 'd1-maps', day: 1, start: '13:00', end: '13:40', title: 'Thiết kế bản đồ cho đường phố Việt Nam', kind: 'talk', track: 'product', room: 'Tầng Lửng', speakers: ['marcus-bello'], level: 'Trung cấp', abstract: 'Dữ liệu hẻm, đường một chiều theo giờ, và những gì bản đồ nước ngoài làm không được.' },
  { id: 'd1-scale-ai', day: 1, start: '13:00', end: '14:30', title: 'Workshop: Đánh giá mô hình AI trước khi cho người dùng dùng', kind: 'workshop', track: 'ai', room: 'Xưởng', speakers: ['arjun-mehra'], level: 'Chuyên sâu', abstract: 'Cùng viết bộ câu hỏi kiểm thử cho một trợ lý chăm sóc khách hàng và đọc kết quả cho đúng.' },
  { id: 'd1-platform', day: 1, start: '13:50', end: '14:30', title: 'Nhóm nền tảng: Nội bộ làm cho chậm, làm lại cho đúng', kind: 'talk', track: 'engineering', room: 'Phòng Rèn', speakers: ['daniel-santos'], level: 'Trung cấp', abstract: 'Chuyển một hệ thống ngân hàng cũ sang kiến trúc mới từng bước, và vì sao đôi khi phải viết lại thay vì vá tiếp.' },
  { id: 'd1-close', day: 1, start: '14:45', end: '15:30', title: 'Hỏi đáp cuối ngày: Mình làm nghề để giữ cái gì?', kind: 'talk', track: 'leadership', room: 'Sân khấu chính', speakers: ['helena-vasquez-hart', 'lucia-ferrer'], level: 'Mọi trình độ', abstract: 'Hai người quản lý nói thật về ngân sách, tuyển người, và những lần phải cho đội nghỉ ngơi.' },
  { id: 'd1-party', day: 1, start: '17:30', end: '20:30', title: 'Tiệc tối khai mạc tại sân thượng GEM', kind: 'social', room: 'Sân khấu chính', speakers: [] },
  { id: 'd2-doors', day: 2, start: '08:30', end: '09:00', title: 'Ăn sáng, nhận thẻ ngày hai', kind: 'break', room: 'Sân khấu chính', speakers: [] },
  { id: 'd2-open', day: 2, start: '09:00', end: '09:40', title: 'Khai mạc ngày hai: Xây nhóm kỹ thuật 140 người mà vẫn phát hành hằng ngày', kind: 'keynote', track: 'leadership', room: 'Sân khấu chính', speakers: ['lucia-ferrer'], level: 'Mọi trình độ', abstract: 'Chị Minh Châu kể chuyện tuyển người, chia nhóm và giữ nhịp phát hành khi tổ chức lớn gấp mười.' },
  { id: 'd2-ws-research', day: 2, start: '09:50', end: '11:20', title: 'Workshop: Phỏng vấn người dùng không dẫn dắt', kind: 'workshop', track: 'product', room: 'Xưởng', speakers: ['samira-haddad'], level: 'Mọi trình độ', abstract: 'Luyện hỏi câu mở, giữ im lặng và ghi lại đúng điều người dùng nói.' },
  { id: 'd2-ai-prod', day: 2, start: '09:50', end: '10:30', title: 'AI vào vận hành: đo lường cái gì cho khỏi tự lừa mình', kind: 'talk', track: 'ai', room: 'Phòng Rèn', speakers: ['walter-brandt'], level: 'Trung cấp', abstract: 'Chỉ số nào nói thật về chất lượng, chỉ số nào chỉ nói về tốc độ tạo chữ.' },
  { id: 'd2-design-sys', day: 2, start: '09:50', end: '10:30', title: 'Từ thư viện thành phần tới sản phẩm dùng được', kind: 'talk', track: 'design', room: 'Tầng Lửng', speakers: ['robin-achterberg'], level: 'Trung cấp', abstract: 'Một thư viện đẹp không đủ; chuyện thuyết phục nhóm sản phẩm dùng chung nó mới là phần khó.' },
  { id: 'd2-pricing', day: 2, start: '09:50', end: '10:30', title: 'Định giá sản phẩm Việt: tính bằng gì, thu bằng gì', kind: 'talk', track: 'product', room: 'Sân khấu chính', speakers: ['mei-tanaka-ross'], level: 'Mọi trình độ', abstract: 'Chuyện giá theo tháng, trả theo năm và những khách hàng doanh nghiệp nhỏ rất sợ hoá đơn không rõ.' },
  { id: 'd2-break', day: 2, start: '10:30', end: '11:00', title: 'Giải lao, ghé khu vực nhà tài trợ', kind: 'break', room: 'Sân khấu chính', speakers: [] },
  { id: 'd2-evals2', day: 2, start: '11:00', end: '11:40', title: 'Dữ liệu tiếng Việt: thiếu gì và bù bằng cách nào', kind: 'talk', track: 'ai', room: 'Phòng Rèn', speakers: ['arjun-mehra'], level: 'Trung cấp', abstract: 'Từ việc gắn nhãn tới ưu tiên dữ liệu nội bộ, và vì sao lấy dữ liệu nước ngoài về là chưa đủ.' },
  { id: 'd2-oncall', day: 2, start: '11:00', end: '11:40', title: 'Trực đêm êm ả: văn hoá hơn là công cụ', kind: 'talk', track: 'engineering', room: 'Sân khấu chính', speakers: ['callum-reid', 'daniel-santos'], level: 'Mọi trình độ', abstract: 'Hai kỹ sư nói về cảnh báo, xoay ca và cách xin lỗi nhóm sau một tuần sự cố.' },
  { id: 'd2-lunch', day: 2, start: '11:45', end: '13:00', title: 'Ăn trưa và thuyết trình ngắn', kind: 'break', room: 'Sân khấu chính', speakers: [] },
  { id: 'd2-leadership', day: 2, start: '13:00', end: '13:40', title: 'Người quản lý đầu tiên: từ người làm giỏi thành người dẫn nhóm', kind: 'talk', track: 'leadership', room: 'Sân khấu chính', speakers: ['nadia-okafor', 'helena-vasquez-hart'], level: 'Mọi trình độ', abstract: 'Hai giám đốc nói về lần đầu phải nhận việc, giao việc và ngồi lại nghe người khác làm theo cách khác.' },
  { id: 'd2-maps2', day: 2, start: '13:00', end: '13:40', title: 'Nghiên cứu người dùng cho sản phẩm tài chính', kind: 'talk', track: 'product', room: 'Tầng Lửng', speakers: ['samira-haddad'], level: 'Trung cấp', abstract: 'Hỏi người dùng về tiền luôn khó: cách đặt câu hỏi để họ nói thật.' },
  { id: 'd2-close', day: 2, start: '14:00', end: '15:00', title: 'Bế mạc: Năm tới chúng ta làm gì khác đi', kind: 'keynote', track: 'leadership', room: 'Sân khấu chính', speakers: ['helena-vasquez-hart', 'lucia-ferrer', 'mei-tanaka-ross'], level: 'Mọi trình độ', abstract: 'Ba diễn giả cùng nhìn lại hai ngày và chọn ra ba việc mỗi người sẽ thử vào tháng 1.' },
]
export type Recording = {
  id: string
  title: string
  speaker: string
  year: '2026' | '2025' | '2024'
  track: TrackId
  duration: string
  poster: string
  views: string
}

export const RECORDINGS: Recording[] = [
  { id: 'r1', title: 'Giao thứ nhỏ nhất dạy bạn điều mới', speaker: 'mei-tanaka-ross', year: '2026', track: 'product', duration: '32:14', poster: '/images/past-2.webp', views: '48 nghìn' },
  { id: 'r2', title: 'Token, giao diện và ngày tàn của bản vẽ đỏ', speaker: 'nadia-okafor', year: '2026', track: 'design', duration: '28:40', poster: '/images/sp-01.webp', views: '61 nghìn' },
  { id: 'r3', title: 'Postgres là đủ (cho tới khi không đủ)', speaker: 'tomas-lindqvist', year: '2026', track: 'engineering', duration: '41:02', poster: '/images/past-3.webp', views: '92 nghìn' },
  { id: 'r4', title: 'Đánh giá mô hình AI trong sản phẩm thật', speaker: 'arjun-mehra', year: '2026', track: 'ai', duration: '36:18', poster: '/images/summit.webp', views: '55 nghìn' },
  { id: 'r5', title: 'Thuê người đầu tiên: sai lầm và bài học', speaker: 'lucia-ferrer', year: '2025', track: 'leadership', duration: '27:45', poster: '/images/past-1.webp', views: '38 nghìn' },
  { id: 'r6', title: 'Nghiên cứu người dùng với ngân sách eo hẹp', speaker: 'samira-haddad', year: '2025', track: 'product', duration: '30:12', poster: '/images/sp-09.webp', views: '29 nghìn' },
  { id: 'r7', title: 'Thiết kế bản đồ cho đô thị Việt Nam', speaker: 'marcus-bello', year: '2025', track: 'design', duration: '25:50', poster: '/images/past-2.webp', views: '31 nghìn' },
  { id: 'r8', title: 'Nền tảng nội bộ: làm cho đúng hay làm cho nhanh', speaker: 'daniel-santos', year: '2025', track: 'engineering', duration: '33:27', poster: '/images/past-3.webp', views: '27 nghìn' },
  { id: 'r9', title: 'Hệ thống thiết kế bắt đầu từ đâu', speaker: 'robin-achterberg', year: '2024', track: 'design', duration: '24:10', poster: '/images/sp-11.webp', views: '44 nghìn' },
  { id: 'r10', title: 'Máy làm nghệ thuật: AI và bản quyền', speaker: 'robin-achterberg', year: '2024', track: 'ai', duration: '22:05', poster: '/images/summit.webp', views: '33 nghìn' },
  { id: 'r11', title: 'Khi sản phẩm gần chết: ba quyết định', speaker: 'helena-vasquez-hart', year: '2024', track: 'leadership', duration: '29:33', poster: '/images/sp-05.webp', views: '40 nghìn' },
  { id: 'r12', title: 'Thanh toán mùa cao điểm không ngủ', speaker: 'callum-reid', year: '2026', track: 'engineering', duration: '31:08', poster: '/images/sp-08.webp', views: '26 nghìn' },
]

export const TICKETS = {
  title: 'Chọn vé của bạn',
  intro: 'Giá sớm hết hạn ngày 30 tháng 11. Vé tham dự trực tiếp gồm ăn trưa hai ngày và một năm xem lại bản ghi.',
  compare: [
    { label: 'Phiên sân khấu chính', tiers: ['online', 'community', 'full', 'team'] as TierId[] },
    { label: 'Cả bốn sân khấu', tiers: ['community', 'full', 'team'] as TierId[] },
    { label: 'Ăn trưa và cà phê', tiers: ['community', 'full', 'team'] as TierId[] },
    { label: 'Suất workshop', tiers: ['full', 'team'] as TierId[] },
    { label: 'Tiệc tối khai mạc', tiers: ['full', 'team'] as TierId[] },
    { label: 'Ghế dành riêng cho phiên chính', tiers: ['full', 'team'] as TierId[] },
    { label: 'Thư viện bản ghi (12 tháng)', tiers: ['online', 'community', 'full', 'team'] as TierId[] },
  ],
  guarantee: 'Hoàn tiền 100% tới hết ngày 30 tháng 11 năm 2026. Đổi tên miễn phí tới trước ngày diễn ra.',
}

export const CHECKOUT = {
  demoNote: 'Thanh toán minh hoạ: không trừ tiền thẻ và thông tin thẻ không rời khỏi trình duyệt. Dùng số 4242 4242 4242 4242, ngày hết hạn bất kỳ trong tương lai và mã bảo mật bất kỳ.',
  testCard: '4242424242424242',
}

export const VENUE = {
  title: 'GEM Center, Quận 1',
  intro:
    'Trung tâm hội nghị tại số 8 Nguyễn Bỉnh Khiêm, sát Thảo Cầm Viên Sài Gòn và sân bay Tân Sơn Nhất 20 phút. Bốn hội trường, sảnh kính lớn và sân thượng nhìn thành phố về đêm.',
  facts: [
    { label: 'Địa chỉ', value: '8 Nguyễn Bỉnh Khiêm, Quận 1, TP.HCM' },
    { label: 'Mở cửa', value: '08:00 cả hai ngày' },
    { label: 'Tiếp cận', value: 'Có đường dốc và thang máy mọi hội trường' },
    { label: 'Phòng yên tĩnh', value: 'Tầng 1, mở cả ngày' },
  ],
  travel: [
    { mode: 'Xe buýt', detail: 'Tuyến 36 tới Nguyễn Bỉnh Khiêm, đi bộ 3 phút. Tuyến 18, 19 dừng Lê Duẩn, đi bộ 8 phút.' },
    { mode: 'Metro', detail: 'Ga Bến Thành, tuyến metro số 1, rồi đi bộ khoảng 15 phút hoặc bắt xe đến cổng GEM Center.' },
    { mode: 'Xe máy, taxi', detail: 'Có hầm giữ xe máy và xe ô tô tòa nhà, giá vé theo giờ. Taxi đón trả ở cổng Nguyễn Bỉnh Khiêm.' },
    { mode: 'Máy bay', detail: 'Sân bay Tân Sơn Nhất cách 7 km, đi taxi khoảng 20 tới 30 phút tùy giờ.' },
  ],
  hotels: [
    { name: 'Khách sạn Sofitel Saigon Plaza', distance: 'đi bộ 4 phút', rate: 'từ 2.400.000đ', code: 'VTAS26' },
    { name: 'Khách sạn Lê Duẩn Central', distance: 'đi bộ 8 phút', rate: 'từ 1.890.000đ', code: 'VTAS26' },
    { name: 'Nhà nghỉ Nguyễn Du', distance: 'đi bộ 12 phút', rate: 'từ 650.000đ', code: 'VTAS-HOSTEL' },
  ],
}

export const SPONSORS = {
  title: 'Đồng hành cùng VTAS',
  intro: 'Đưa đội của bạn tới trước 1.200 người quyết định công cụ công ty họ mua. Chúng tôi giới hạn 24 nhà tài trợ để ai cũng được nhìn thấy.',
  packages: [
    { id: 'headline', name: 'Nhà tài trợ chính', price: '1,4 tỷ', seats: 'còn 2 suất', perks: ['Tên trên sân khấu phiên chính', '10 vé tham dự đầy đủ', 'Gian hàng ở sảnh chính', 'Logo trên mọi bản ghi'] },
    { id: 'stage', name: 'Tài trợ sân khấu', price: '600 triệu', seats: 'còn 5 suất', perks: ['Đặt tên một sân khấu một ngày', '5 vé tham dự đầy đủ', 'Gian hàng ở khu nhà tài trợ'] },
    { id: 'community', name: 'Tài trợ cộng đồng', price: '190 triệu', seats: 'còn 9 suất', perks: ['Tài trợ quỹ vé cho sinh viên', '2 vé tham dự đầy đủ', 'Logo trên website và thẻ tên'] },
  ],
  current: ['Fernway', 'Kiln', 'Halcyon', 'Paperplane', 'Openroad', 'Tallow', 'Fieldnote', 'Harborline', 'Commonplace', 'Lumen'],
  packageOptions: [
    { value: 'headline', label: 'Nhà tài trợ chính' },
    { value: 'stage', label: 'Tài trợ sân khấu' },
    { value: 'community', label: 'Tài trợ cộng đồng' },
    { value: 'unsure', label: 'Chưa quyết' },
  ],
}

export const FAQS = [
  { q: 'Tôi có thể hoàn vé không?', a: 'Được. Hoàn 100% tới hết ngày 30 tháng 11 năm 2026, sau đó hoàn 50% tới hết ngày 10 tháng 12. Bạn có thể nhượng vé cho người khác miễn phí tới trước ngày diễn ra.' },
  { q: 'VTAS dành cho ai?', a: 'Nhà thiết kế, kỹ sư, quản lý sản phẩm, nhà nghiên cứu và người sáng lập làm phần mềm. Phiên trình bày giả định bạn đang làm nghề; không ai giảng lại hệ thống thiết kế là gì.' },
  { q: 'Các phiên có được ghi lại không?', a: 'Mọi phiên ở sân khấu chính và Phòng Rèn đều được ghi và đưa lên thư viện bản ghi trong hai tuần. Workshop không ghi hình.' },
  { q: 'Workshop có mất thêm phí không?', a: 'Không. Vé đầy đủ và vé doanh nghiệp gồm hai suất workshop. Đặt từ lịch trình sau khi có vé; mỗi lớp giới hạn 40 người.' },
  { q: 'Có giá cho sinh viên không?', a: 'Vé cộng đồng dành cho sinh viên, người sáng lập công ty dưới mười người và người làm độc lập. Các nhà tài trợ cộng đồng tài trợ thêm 150 vé miễn phí; đơn mở từ tháng 9.' },
  { q: 'Hội trường có tiếp cận cho người khuyết tật không?', a: 'Mọi hội trường có đường dốc, tầng Lửng có thang máy. Sân khấu chính có phụ đề trực tiếp, có phòng yên tĩnh và nhà vệ sinh chung cho mọi giới ở mỗi tầng.' },
  { q: 'Tôi có thể thanh toán bằng hoá đơn công ty không?', a: 'Được, từ năm vé trở lên. Chọn vé doanh nghiệp, hoặc gửi email cho chúng tôi để nhận hoá đơn với điều khoản thanh toán 30 ngày.' },
]

export const CONDUCT = [
  'VTAS là của mọi người. Chúng tôi không dung thứ quấy rối với người tham dự, diễn giả, tình nguyện viên hay nhân viên dưới bất kỳ hình thức nào.',
  'Hãy tử tế trong phòng và trên mạng. Phê bình ý tưởng, không phê bình con người.',
  'Hỏi trước khi chụp ảnh người khác. Thẻ có dây vàng nghĩa là không muốn bị chụp.',
  'Nếu có chuyện gì xảy ra, tìm tình nguyện viên áo hồng hoặc gửi email tới antoan@vtas.vn. Chúng tôi phản hồi trong 15 phút trong thời gian hội nghị.',
]

export const FOOTER = {
  columns: [
    {
      title: 'Trang chính',
      links: [
        { to: '/', label: 'Trang chủ' },
        { to: '/agenda', label: 'Lịch trình' },
        { to: '/speakers', label: 'Diễn giả' },
        { to: '/tickets', label: 'Vé' },
        { to: '/schedule', label: 'Lịch của tôi' },
      ],
    },
    {
      title: 'Trang khác',
      links: [
        { to: '/recordings', label: 'Bản ghi' },
        { to: '/venue', label: 'Địa điểm và đi lại' },
        { to: '/sponsors', label: 'Nhà tài trợ' },
        { to: '/faq', label: 'Hỏi đáp' },
        { to: '/faq#conduct', label: 'Quy tắc ứng xử' },
      ],
    },
    {
      title: 'Tiện ích',
      links: [
        { to: '/orders', label: 'Vé của tôi' },
        { to: '/this-page-does-not-exist', label: 'Trang 404' },
      ],
    },
  ],
  newsletter: { title: 'Nhận tin diễn giả trước mọi người', placeholder: 'ban@congty.vn', cta: 'Đăng ký' },
  bottom: { left: 'Làm cho người làm nghề', mid: `© 2026 Vietnam Tech & AI Summit. Giữ mọi quyền.`, right: 'Website Concept Demo · Đề xuất giao diện nâng cấp trình diễn cho Vietnam Tech & AI Summit' },
}
