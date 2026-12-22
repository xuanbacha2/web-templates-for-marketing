// Toàn bộ nội dung văn bản, điều hướng và dữ liệu cung đường của Giải Chạy Quốc Tế TP.HCM Techcombank (Concept Demo).
// Quy tắc giá BIB, cự ly và kiểm tra form nằm tại src/shared/.

/** Đường dẫn ảnh gốc trong public/images — giữ nguyên không thay đổi. */
export const IMAGES = {
  hero1: '/images/hero-1.webp',
  hero2: '/images/hero-2.webp',
  hero3: '/images/hero-3.webp',
  hero4: '/images/hero-4.webp',
  track: '/images/tile-track.webp',
  program: '/images/program.webp',
  social: '/images/social.webp',
  news1: '/images/news-1.webp',
  news2: '/images/news-2.webp',
  news3: '/images/news-3.webp',
  spectators: '/images/spectators.webp',
  charity: '/images/charity.webp',
  volunteer: '/images/volunteer.webp',
  training: '/images/training.webp',
} as const

export const SITE = {
  name: 'Giải Chạy Quốc Tế TP.HCM Techcombank',
  short: 'Techcombank HCMC',
  year: 2027,
  dateLabel: 'Chủ Nhật, 05/12/2027',
  timeLabel: 'Xuất phát từ 03:30 sáng',
  city: 'TP. Hồ Chí Minh',
  startLine: 'Lê Duẩn – Dinh Độc Lập (Quận 1)',
  finishLine: 'Empire City Thủ Thiêm (TP. Thủ Đức)',
  email: 'support@hcmcmarathon-demo.vn',
  demoBadge: 'Interactive Concept Demo · Trình diễn giao diện mẫu Pitching',
}

export type NavItem = { label: string; to?: string; children?: { label: string; to: string; note?: string }[] }

export const NAV: NavItem[] = [
  { label: 'Trang chủ', to: '/' },
  {
    label: 'Giải chạy',
    children: [
      { label: 'Đăng ký BIB', to: '/enter', note: '4 cự ly + Kids Run, từ 690.000đ' },
      { label: 'Bản đồ cung đường', to: '/course', note: 'Lộ trình Q.1 – Thủ Thiêm, trạm tiếp nước' },
      { label: 'Giáo án & Tính Pace', to: '/training', note: 'Lịch tập 16 tuần theo mục tiêu Sub 3–5h' },
    ],
  },
  {
    label: 'Cự ly',
    children: [
      { label: 'Marathon · 42,195 km', to: '/enter?distance=marathon' },
      { label: 'Bán Marathon · 21,1 km', to: '/enter?distance=half' },
      { label: 'Cự ly 10 km', to: '/enter?distance=10k' },
      { label: '5 km & Kids Run', to: '/enter?distance=5k' },
    ],
  },
  {
    label: 'Thông tin',
    children: [
      { label: 'Cẩm nang cổ vũ', to: '/spectators', note: '6 điểm đón VĐV & giờ phân luồng đường' },
      { label: 'Tình nguyện viên', to: '/volunteer', note: 'Tuyển 2.400 thành viên hỗ trợ' },
      { label: 'Tin tức', to: '/news' },
      { label: 'Câu hỏi thường gặp', to: '/faq' },
    ],
  },
  { label: 'Chạy thiện nguyện', to: '/charity' },
  {
    label: 'Kết quả',
    children: [
      { label: 'Tra cứu kết quả 2026', to: '/results' },
      { label: 'Theo dõi VĐV', to: '/track', note: 'Xem lại lộ trình 2026, trực tiếp ngày race' },
    ],
  },
]

export const SOCIALS = [
  { id: 'instagram', label: 'Instagram', handle: '@techcombank.hcmcmarathon', href: 'https://instagram.com/' },
  { id: 'facebook', label: 'Facebook', handle: 'Giải Chạy Quốc Tế TP.HCM Techcombank', href: 'https://facebook.com/' },
  { id: 'twitter', label: 'X / Tin nhanh', handle: '@hcmcmarathon', href: 'https://x.com/' },
  { id: 'youtube', label: 'YouTube', handle: 'Video cung đường & recap mùa giải', href: 'https://youtube.com/' },
] as const

export const HERO = {
  title: ['Bước chạy vì một', 'Việt Nam vượt trội'],
  body: '42,195 km xuất phát lúc 3h30 sáng dưới nền nhiệt 26°C Sài Gòn: từ Lê Duẩn – Dinh Độc Lập, qua Nhà thờ Đức Bà, Bến Bạch Đằng, vượt Cầu Ba Son về đích tại Empire City Thủ Thiêm.',
  cta: 'Đăng ký BIB ngay',
  slides: [
    { src: IMAGES.hero1, alt: 'Vận động viên vào tư thế sẵn sàng trên đường chạy' },
    { src: IMAGES.hero2, alt: 'Hàng nghìn runner xuất phát sáng sớm qua cung đường ven sông' },
    { src: IMAGES.hero3, alt: 'Đoàn VĐV băng qua cầu dây văng trong ánh bình minh' },
    { src: IMAGES.hero4, alt: 'VĐV giơ cao hai tay khi cán vạch đích' },
  ],
  tile: { src: IMAGES.track, alt: 'Hai vận động viên chạy trên đường piste lúc hoàng hôn', label: 'Xem bản đồ cung đường' },
}

// Danh sách đơn vị đồng hành minh họa cho Concept Demo (chỉ hiển thị dạng chữ & ký hiệu).
export const SPONSORS: { name: string; style: string; mark?: 'wave' | 'bolt' | 'ring' | 'bus' | 'peak' | 'leaf' }[] = [
  { name: 'TECHCOMBANK', style: 'font-extrabold tracking-tight text-[1.1rem] uppercase bg-[#c42a3c] text-white px-2.5 py-1 rounded-sm' },
  { name: 'Sunrise Events', style: 'font-semibold text-[1.02rem] text-[#23306b]', mark: 'ring' },
  { name: 'Sở Du lịch TP.HCM', style: 'font-bold text-[0.92rem] text-[#1d7352]', mark: 'leaf' },
  { name: 'VinaSport', style: 'font-bold text-[0.78rem] uppercase tracking-[0.16em] text-[#b5352b]', mark: 'peak' },
  { name: 'Revive Điện Giải', style: 'font-extrabold italic text-[0.95rem] text-[#2b3fa8]', mark: 'wave' },
  { name: 'SAIGON PACE', style: 'font-black italic text-[0.95rem] tracking-[0.06em] text-[#c0263c]', mark: 'bolt' },
  { name: 'Shuttle Thủ Thiêm', style: 'font-bold text-[0.88rem] text-ink', mark: 'bus' },
  { name: 'VnRun Timing', style: 'font-extrabold text-[0.82rem] tracking-[0.14em] uppercase text-[#2b3fa8]' },
  { name: 'Empire City', style: 'font-semibold text-[0.85rem] text-[#463f9c] uppercase tracking-[0.08em]' },
]

export const PROGRAM = {
  title: 'Giáo án 16 tuần & Tính Pace',
  body: 'Chia sẵn giáo án theo mục tiêu Sub 3, Sub 3:30, Sub 4 đến Về đích, kèm bảng tính pace phút/km và phân nhóm xuất phát.',
  to: '/training',
}

export const ANNOUNCEMENTS = [
  { title: 'Mở cổng BIB mùa giải 2027 (Early Bird)', body: '4 cự ly 42,2 km · 21,1 km · 10 km · 5 km (+ Kids Run). Giá Early Bird từ 690.000đ đến 1.490.000đ giữ đến hết 31/03/2027.', to: '/enter' },
  { title: 'Mở đăng ký suất BIB Chạy Thiện Nguyện', body: '8 quỹ cộng đồng tại TP.HCM đang giữ suất BIB đảm bảo cho VĐV cự ly 42,2 km và 21,1 km cam kết gây quỹ.', to: '/charity' },
  { title: '6.412 VĐV góp ý: 4 thay đổi lớn cho mùa giải 2027', body: 'Thêm 120 nhà vệ sinh tại cổng Lê Duẩn, đẩy trạm gel đầu tiên lên km 15 và mở rộng làn trả đồ tại Empire City.', to: '/news/khao-sat-vdv-2026' },
]

export const NEWS = [
  {
    slug: 'nguyen-hoang-lam-vo-dich-2026',
    label: 'Vô địch Nam 2026',
    image: IMAGES.news1,
    alt: 'Nhà vô địch nam bung dây về đích với hai tay dang rộng',
    date: '2026-12-06',
    title: 'Nguyễn Hoàng Lâm phá kỷ lục đường chạy Thủ Thiêm với mốc 2:19:42',
    dek: 'Tách tốp đơn độc ngay trên đại lộ Mai Chí Thọ ở km 31, chân chạy CLB Saigon Runners về đích nhanh hơn kỷ lục cũ 46 giây.',
    body: [
      'Nhóm dẫn đầu 7 VĐV bám sát nhau ở pace 3:18 phút/km suốt nửa đầu từ Lê Duẩn qua Đồng Khởi, Bến Bạch Đằng, Cầu Ba Son (km 13) và vòng sang bán đảo Thủ Thiêm dưới nền nhiệt 25°C sáng sớm.',
      'Đúng mốc 31 km trên đại lộ Mai Chí Thọ hướng về Cầu Thời Đại, Nguyễn Hoàng Lâm chủ động đẩy nhịp lên 3:12 phút/km. Không ai trong tốp đầu theo kịp cú tăng tốc này.',
      'Anh hoàn thành 10 km cuối trong 32 phút 05 giây, chạm vạch đích Empire City Thủ Thiêm ở 2:19:42. "Gió sông lúc 5 giờ rưỡi rất mát, còn tiếng hò reo từ Cầu Ba Son đến đại lộ Thủ Thiêm đẩy mình chạy luôn không thấy mỏi," Lâm chia sẻ sau vạch đích.',
    ],
  },
  {
    slug: 'le-thi-kim-oanh-bao-ve-ngoi-vuong',
    label: 'Vô địch Nữ 2026',
    image: IMAGES.news3,
    alt: 'Nhà vô địch nữ giơ cao hai tay ăn mừng trên đại lộ rợp bóng cây',
    date: '2026-12-06',
    title: 'Lê Thị Kim Oanh chạy negative split, bảo vệ ngôi vô địch nữ 2:42:18',
    dek: 'Chân chạy CLB VietRunners hoàn thành nửa sau nhanh hơn nửa đầu 68 giây bất chấp độ ẩm ven sông tăng cao sau 5h30 sáng.',
    body: [
      'Ở mốc bán marathon (21,1 km), Lê Thị Kim Oanh xếp thứ tư và kém nhóm dẫn đầu gần một phút. Cô giữ kỷ luật tuyệt đối với kế hoạch nạp gel mỗi 35 phút và hạ nhiệt bằng mút lạnh tại mọi trạm nước.',
      'Từ km 28 dọc đại lộ Mai Chí Thọ, khi nắng bắt đầu lên khiến nhiều đối thủ tụt pace, Oanh vẫn giữ đều 3:48 phút/km và lần lượt vượt lên dẫn đầu ở km 36.',
      'Thông số 2:42:18 giúp cô có danh hiệu vô địch thứ hai liên tiếp tại TP.HCM và đã xác nhận quay lại bảo vệ thành tích vào tháng 12/2027.',
    ],
  },
  {
    slug: 'khao-sat-vdv-2026',
    label: 'Khảo sát 2026',
    image: IMAGES.news2,
    alt: 'VĐV giơ nắm đấm ăn mừng dưới cổng vạch đích màu xanh',
    date: '2026-12-18',
    title: '6.412 VĐV góp ý sau giải 2026 và những nâng cấp cho mùa 2027',
    dek: 'Tăng 120 nhà vệ sinh tại cổng Lê Duẩn, đặt trạm gel từ km 15, thêm nhóm Pacer Sub 3:15 và mở rộng khu giữ đồ Empire City.',
    body: [
      'Sau mùa giải tháng 12/2026, Ban tổ chức nhận được 6.412 phiếu khảo sát chi tiết từ runner cả 4 cự ly. 92% VĐV sẵn sàng giới thiệu giải cho bạn bè, đồng thời chỉ thẳng các điểm nghẽn cần xử lý ngay.',
      'Cho mùa giải 05/12/2027, khu vực xuất phát Lê Duẩn – Dinh Độc Lập sẽ bổ sung thêm 120 nhà vệ sinh di động, tách riêng làn khởi động cho nhóm A/B. Trạm tiếp gel năng lượng đầu tiên được kéo sớm từ km 25 về km 15.',
      'Đội ngũ Pacer chính thức bổ sung thêm nhóm 3:15 và 3:45 để giảm ùn ứ quanh nhóm Sub 4. Khu trả túi gửi đồ tại Làng Marathon Empire City tăng gấp đôi quầy theo đầu số BIB để VĐV nhận đồ dưới 3 phút.',
    ],
  },
]

export const FAQS: { q: string; a: string; group: 'Ngày thi đấu' | 'Đăng ký BIB' | 'Cung đường' | 'Cổ động viên' | 'Tình nguyện viên' }[] = [
  { group: 'Ngày thi đấu', q: 'Giải Chạy Quốc Tế TP.HCM Techcombank 2027 diễn ra ngày nào?', a: 'Ngày thi đấu chính thức là Chủ Nhật, 05/12/2027. Các hoạt động nhận Race Kit và Kids Run diễn ra vào Thứ Sáu (03/12) và Thứ Bảy (04/12/2027) tại Làng Marathon Thủ Thiêm.' },
  { group: 'Ngày thi đấu', q: 'Giờ xuất phát từng cự ly như thế nào?', a: 'Marathon 42,195 km xuất phát lúc 03:30 sáng; Bán Marathon 21,1 km lúc 04:30; 10 km lúc 05:30 và 5 km lúc 06:15. Giờ tập trung vào khu xuất phát (corral) in rõ trên mặt trước số BIB của bạn.' },
  { group: 'Cung đường', q: 'Điểm xuất phát, đích đến và nhận Race Kit ở đâu?', a: 'Tất cả cự ly xuất phát tại đường Lê Duẩn – trước Dinh Độc Lập (Quận 1) và về đích tại Empire City Thủ Thiêm (TP. Thủ Đức). VĐV nhận bộ Race Kit (BIB, chip điện tử, áo chạy) tại Làng Marathon Thủ Thiêm vào Thứ Sáu & Thứ Bảy trước ngày race.' },
  { group: 'Đăng ký BIB', q: 'Người mới chạy chậm hoặc đi bộ nhanh có kịp Cut-off time không?', a: 'Có. Cự ly 42,195 km có thời gian giới hạn (Cut-off time) là 6 giờ 30 phút (tương đương pace trung bình ~9:15 phút/km), cự ly 21,1 km là 3 giờ 30 phút. Bạn chỉ cần chọn đúng nhóm xuất phát Nhóm D hoặc Nhóm E khi đăng ký.' },
  { group: 'Tình nguyện viên', q: 'Làm sao để đăng ký làm Tình nguyện viên mùa giải 2027?', a: 'Ban tổ chức tuyển 2.400 tình nguyện viên cho trạm tiếp nước, điều phối đường chạy, trao huy chương, giữ đồ và phát Race Kit. Mỗi TNV nhận áo đồng phục, suất ăn, chứng nhận và ưu đãi BIB mùa giải 2028.' },
  { group: 'Đăng ký BIB', q: 'Tôi có được chuyển nhượng BIB hoặc đổi cự ly không?', a: 'Cổng chuyển nhượng BIB và thay đổi cự ly chính thức mở từ 01/09 đến hết 31/10/2027 với phí hành chính 200.000đ. Tuyệt đối không chạy bằng BIB chưa sang tên vì ảnh hưởng bảo hiểm và kết quả thành tích.' },
  { group: 'Đăng ký BIB', q: 'Nếu bận đột xuất hoặc chấn thương không thể chạy thì sao?', a: 'Nếu có mua gói Bảo hiểm hoàn phí BIB (8%), bạn được hoàn 100% lệ phí khi nộp giấy xác nhận y tế trước giờ xuất phát 48 giờ. Trường hợp không mua bảo hiểm, bạn có thể chuyển nhượng sang người khác trong thời hạn quy định.' },
  { group: 'Cung đường', q: 'Dọc đường chạy có bao nhiêu trạm tiếp nước và điện giải?', a: 'Cự ly Marathon có 8 trạm nước lọc & điện giải (mỗi 5 km, có đá mát và mút lạnh hạ nhiệt), 3 trạm gel năng lượng – chuối tại km 15, 25, 35 và 4 chốt y tế lưu động. Xem vị trí chính xác trên Bản đồ cung đường.' },
  { group: 'Cung đường', q: 'Cung đường có đạt chứng nhận đo đạc quốc tế AIMS không?', a: 'Có. Đường chạy Marathon 42,195 km và Bán Marathon 21,1 km được đo đạc và cấp chứng nhận bởi AIMS & Liên đoàn Điền kinh, kết quả hợp lệ để xét chuẩn các giải Marathon lớn trên thế giới.' },
  { group: 'Cổ động viên', q: 'Người nhà nên đứng cổ vũ ở đâu để dễ thấy VĐV nhất?', a: 'Hai điểm đẹp nhất là khu vực Nhà thờ Đức Bà – Đồng Khởi (km 4,7) và chân Cầu Ba Son phía Thủ Thiêm (km 13). Xem mục Cẩm nang cổ vũ để tính sẵn giờ VĐV chạy ngang từng mốc.' },
  { group: 'Cổ động viên', q: 'Làm sao theo dõi vị trí VĐV trực tuyến trong ngày thi đấu?', a: 'Vào mục Theo dõi VĐV trên website này, nhập số BIB để xem mốc km vừa đi qua, pace trung bình và giờ dự kiến cán đích Empire City.' },
  { group: 'Ngày thi đấu', q: 'Gửi đồ ở điểm xuất phát rồi lấy đồ ở đích bằng cách nào?', a: 'Xe tải chuyển đồ của Ban tổ chức đậu sẵn dọc đường Lê Duẩn từ 02:30 đến 04:15 sáng. Bạn dùng túi trong suốt trong Race Kit, dán tem số BIB và gửi trước giờ xuất phát 20 phút; đồ sẽ được chở thẳng sang khu đích Empire City Thủ Thiêm.' },
]

export const FOOTER = {
  blurb: 'Bước chạy vì một Việt Nam vượt trội. Cung đường di sản từ Lê Duẩn – Dinh Độc Lập qua Cầu Ba Son về đích Empire City Thủ Thiêm vào sáng Chủ Nhật đầu tháng 12.',
  columns: [
    { title: 'Đường chạy', links: [{ label: 'Đăng ký BIB', to: '/enter' }, { label: 'Bản đồ cung đường', to: '/course' }, { label: 'Giáo án & Pace', to: '/training' }, { label: 'Kết quả 2026', to: '/results' }] },
    { title: 'Sự kiện', links: [{ label: 'Cẩm nang cổ vũ', to: '/spectators' }, { label: 'Chạy thiện nguyện', to: '/charity' }, { label: 'Tình nguyện viên', to: '/volunteer' }, { label: 'Theo dõi VĐV', to: '/track' }] },
    { title: 'Thông tin', links: [{ label: 'Tin tức', to: '/news' }, { label: 'Câu hỏi thường gặp', to: '/faq' }] },
  ],
  legal: 'Interactive Concept Demo · Trình diễn giao diện mẫu Pitching · Giải Chạy Quốc Tế TP.HCM Techcombank. Dữ liệu VĐV, giá BIB và thanh toán chỉ phục vụ minh họa.',
}

// ---------------- Cung đường TP.HCM (SVG Map) ----------------

export type StationKind = 'water' | 'energy' | 'medical' | 'cheer'
export type Station = { km: number; kind: StationKind; name: string }
export type CourseId = 'marathon' | 'half' | '10k'

export const STATION_KINDS: { id: StationKind; label: string; detail: string }[] = [
  { id: 'water', label: 'Tiếp nước', detail: 'Nước lọc ướp lạnh, điện giải & mút lạnh hạ nhiệt' },
  { id: 'energy', label: 'Năng lượng', detail: 'Gel năng lượng, chuối, dưa hấu & muối khoáng' },
  { id: 'medical', label: 'Y tế', detail: 'Bác sĩ cấp cứu, xịt lạnh cơ & lều hồi sức' },
  { id: 'cheer', label: 'Điểm cổ vũ', detail: 'Trống cổ động, DJ & khu vực đứng cho người nhà' },
]

export type Course = {
  id: CourseId
  name: string
  km: number
  points: [number, number][]
  hills: [number, number, number][]
  stations: Station[]
  highlights: { km: number; title: string; body: string }[]
}

const water = (kms: number[]): Station[] => kms.map((km) => ({ km, kind: 'water', name: `Tiếp nước & điện giải · km ${km}` }))

export const COURSES: Course[] = [
  {
    id: 'marathon',
    name: 'Marathon 42,195 km',
    km: 42.195,
    points: [
      [330, 330], [450, 334], [560, 336], [612, 352], [622, 400], [640, 452], [720, 474], [800, 488], [880, 520], [930, 548], [900, 580], [820, 548], [740, 520],
      [640, 498], [520, 478], [400, 470], [290, 462], [214, 420], [196, 340], [172, 250], [130, 170], [170, 96], [280, 82], [350, 140], [330, 210], [430, 228],
      [560, 214], [680, 176], [800, 160], [900, 210], [930, 280], [860, 312], [740, 318], [600, 318], [470, 316], [345, 318],
    ],
    hills: [[4.7, 8, 0.5], [12.5, 22, 1.5], [26.5, 28, 2.2], [36.5, 14, 0.8]],
    stations: [
      ...water([5, 10, 15, 20, 25, 30, 35, 40]),
      { km: 15, kind: 'energy', name: 'Năng lượng · Đầu bán đảo Thủ Thiêm' },
      { km: 25, kind: 'energy', name: 'Năng lượng · Đại lộ Mai Chí Thọ' },
      { km: 35, kind: 'energy', name: 'Năng lượng · Cầu Thời Đại' },
      { km: 10, kind: 'medical', name: 'Y tế · Bến Bạch Đằng' },
      { km: 21.1, kind: 'medical', name: 'Y tế · Nửa chặng Đại lộ Vòng Cung' },
      { km: 30, kind: 'medical', name: 'Y tế · Mai Chí Thọ – Thủ Thiêm' },
      { km: 40, kind: 'medical', name: 'Y tế · Cổng Empire City' },
      { km: 4.7, kind: 'cheer', name: 'Cổ vũ · Nhà thờ Đức Bà' },
      { km: 13, kind: 'cheer', name: 'Cổ vũ · Cầu Ba Son' },
      { km: 27, kind: 'cheer', name: 'Cổ vũ · Công viên Thủ Thiêm' },
      { km: 41.2, kind: 'cheer', name: 'Cổ vũ · 1 km cuối Empire City' },
    ],
    highlights: [
      { km: 0, title: 'Lê Duẩn – Dinh Độc Lập (Quận 1)', body: 'Xuất phát lúc 03:30 dưới hàng cây cổ thụ đường Lê Duẩn, nền nhiệt 25–26°C mát nhất trong ngày.' },
      { km: 4.7, title: 'Nhà thờ Đức Bà · Bưu điện TP · Đồng Khởi', body: 'Đoạn đường di sản trung tâm Quận 1 bằng phẳng, thích hợp để bắt nhịp pace mục tiêu.' },
      { km: 12.5, title: 'Bến Bạch Đằng & Cầu Ba Son', body: 'Đón gió sông Sài Gòn rồi leo dốc cầu dài 1,4 km sang bán đảo Thủ Thiêm — giữ nhịp đều, đừng ham tốc.' },
      { km: 26.5, title: 'Khu đô thị Thủ Thiêm – Mai Chí Thọ', body: 'Mặt đường rộng và thẳng, ánh bình minh bắt đầu lên. Nhớ lấy mút lạnh và điện giải ở mọi trạm.' },
      { km: 38, title: 'Cầu Thời Đại → Empire City Thủ Thiêm', body: 'Con dốc ngắn cuối cùng trước khi bung sức 2 km cuối về thẳng Làng Marathon Empire City.' },
    ],
  },
  {
    id: 'half',
    name: 'Bán Marathon 21,1 km',
    km: 21.0975,
    points: [
      [330, 330], [450, 334], [560, 336], [612, 352], [622, 400], [640, 452], [560, 470], [430, 468], [300, 460], [220, 420], [196, 340], [176, 252], [150, 180], [220, 130], [300, 150], [320, 230], [340, 300], [345, 318],
    ],
    hills: [[4.7, 8, 0.5], [15.5, 22, 1.6]],
    stations: [
      ...water([5, 10, 15, 20]),
      { km: 12, kind: 'energy', name: 'Năng lượng · Bến Bạch Đằng' },
      { km: 10, kind: 'medical', name: 'Y tế · Đường Đồng Khởi' },
      { km: 20, kind: 'medical', name: 'Y tế · Cổng Empire City' },
      { km: 4.7, kind: 'cheer', name: 'Cổ vũ · Nhà thờ Đức Bà' },
      { km: 16, kind: 'cheer', name: 'Cổ vũ · Cầu Ba Son' },
    ],
    highlights: [
      { km: 0, title: 'Lê Duẩn – Dinh Độc Lập', body: 'Xuất phát lúc 04:30 sáng, sau cự ly 42,2 km đúng 1 tiếng từ cùng cổng xuất phát.' },
      { km: 4.7, title: 'Nhà thờ Đức Bà – Đồng Khởi', body: 'Trục đường di sản khóa xe hoàn toàn, mặt nhựa êm để chạy đều chân.' },
      { km: 15.5, title: 'Cầu Ba Son → Empire City Thủ Thiêm', body: 'Vượt sông Sài Gòn ngay thời khắc bình minh rồi thả dốc nhẹ về khu đích Thủ Thiêm.' },
    ],
  },
  {
    id: '10k',
    name: 'Cự ly 10 km',
    km: 10,
    points: [[330, 330], [450, 334], [560, 336], [612, 352], [622, 400], [600, 456], [480, 468], [350, 462], [250, 440], [214, 390], [240, 340], [345, 318]],
    hills: [[3.9, 12, 0.5], [8.4, 5, 0.8]],
    stations: [...water([3.5, 7]), { km: 7, kind: 'medical', name: 'Y tế · Bờ sông Thủ Thiêm' }, { km: 3.9, kind: 'cheer', name: 'Cổ vũ · Cầu Ba Son' }],
    highlights: [
      { km: 0, title: 'Lê Duẩn – Dinh Độc Lập', body: 'Xuất phát 05:30 sáng, trời vừa hửng nắng nhẹ, lý tưởng cho cả người chạy lần đầu lẫn săn PR 10K.' },
      { km: 3.9, title: 'Bến Bạch Đằng & Cầu Ba Son', body: 'Đoạn dốc duy nhất trên lộ trình 10 km, sau đó toàn bộ 4 km cuối đều bằng phẳng về Empire City.' },
    ],
  },
]

export const MAP_LABELS: { x: number; y: number; text: string; kind: 'place' | 'water' | 'park' }[] = [
  { x: 225, y: 132, text: 'Dinh Độc Lập · Q.1', kind: 'park' },
  { x: 470, y: 260, text: 'Đường Đồng Khởi', kind: 'place' },
  { x: 765, y: 218, text: 'Bến Bạch Đằng', kind: 'place' },
  { x: 420, y: 405, text: 'Sông Sài Gòn', kind: 'water' },
  { x: 860, y: 428, text: 'Thủ Thiêm', kind: 'water' },
  { x: 830, y: 616, text: 'Empire City Thủ Thiêm', kind: 'place' },
  { x: 642, y: 298, text: 'Cầu Ba Son', kind: 'place' },
]

// ---------------- Cẩm nang cổ động viên ----------------

export const CHEER_POINTS = [
  { id: 'leduan', name: 'Lê Duẩn – Dinh Độc Lập', km: [0], tram: 'Gửi xe Công viên 30/4 · Ga Metro Bến Thành', note: 'Điểm xuất phát chính. Nên có mặt trước 03:15 để đón không khí khai mạc.', image: IMAGES.hero2 },
  { id: 'ducba', name: 'Nhà thờ Đức Bà – Đồng Khởi', km: [4.7], tram: 'Đi bộ 5 phút từ Ga Metro Nhà hát TP', note: 'Góc chụp ảnh đẹp nhất Quận 1 khi đoàn VĐV còn đông và đầy năng lượng.', image: IMAGES.hero3 },
  { id: 'bachdang', name: 'Bến Bạch Đằng – Cầu Ba Son', km: [13], tram: 'Ga Metro Ba Son (tuyến số 1)', note: 'Điểm cổ vũ sôi động nhất với dàn trống cổ động ngay chân cầu.', image: IMAGES.training },
  { id: 'thuthiem', name: 'Công viên Bờ sông Thủ Thiêm', km: [26.5], tram: 'Xe trung chuyển từ Bến Bạch Đằng / Hầm Thủ Thiêm', note: 'Giai đoạn nắng lên, VĐV rất cần bảng cổ vũ và tiếng gọi tên tại đây.', image: IMAGES.spectators },
  { id: 'thoidai', name: 'Cầu Thời Đại – Đảo Kim Cương', km: [35], tram: 'Khu vực đường Mai Chí Thọ – Đồng Văn Cống', note: 'Mốc km 35 dễ "đụng tường". Một tiếng cổ vũ đúng lúc cứu cả chặng cuối.', image: IMAGES.volunteer },
  { id: 'empire', name: 'Về đích · Empire City Thủ Thiêm', km: [42.195], tram: 'Làng Marathon Thủ Thiêm (có bãi xe rộng)', note: 'Khán đài vạch đích, khu đón gia đình và gian hàng phục hồi cho VĐV.', image: IMAGES.hero4 },
]

export const ROAD_CLOSURES = [
  { road: 'Đường Lê Duẩn (từ Thảo Cầm Viên đến Nam Kỳ Khởi Nghĩa)', from: '01:30', to: '07:30' },
  { road: 'Trục Đồng Khởi – Nguyễn Huệ – Tôn Đức Thắng (Bến Bạch Đằng)', from: '03:00', to: '08:30' },
  { road: 'Cầu Ba Son (hướng Quận 1 sang Thủ Thiêm)', from: '03:15', to: '09:00' },
  { road: 'Đường Trần Bạch Đằng – Nguyễn Thiện Thành (Thủ Thiêm)', from: '03:30', to: '10:30' },
  { road: 'Đại lộ Mai Chí Thọ (làn xe hỗn hợp) & Cầu Thời Đại', from: '04:00', to: '10:30' },
]

export const SPECTATOR_TIPS = [
  { title: 'Di chuyển bằng Metro số 1 & Shuttle', body: 'Xuống ga Nhà hát TP hoặc ga Ba Son để đón VĐV ở Quận 1, sau đó đi xe trung chuyển của giải sang thẳng đích Empire City.' },
  { title: 'Chuẩn bị bảng cổ vũ chữ to', body: 'Viết rõ tên VĐV bằng màu nổi. Từ mốc km 30 trở đi giữa nắng Sài Gòn, runner đọc từng tấm bảng ven đường.' },
  { title: 'Hẹn trước cổng chữ cái A–Z', body: 'Khu đoàn tụ tại Làng Marathon Empire City có bảng chữ cái A–Z rất lớn. Hãy hẹn trước 1 chữ cái vì sóng 4G dễ nghẽn lúc cao điểm.' },
  { title: 'Không cắt ngang đường chạy', body: 'Chỉ qua đường tại vị trí có tình nguyện viên điều phối cầm cờ để tránh va chạm với nhóm VĐV đang tăng tốc.' },
]

// ---------------- Tình nguyện viên ----------------

export const VOLUNTEER_ROLE_INFO = [
  { id: 'water', name: 'Trạm tiếp nước & điện giải', needed: 900, filled: 642, body: 'Rót nước mát, phát điện giải, mút lạnh và dọn ly nhựa sạch mặt đường cho nhóm chạy sau.' },
  { id: 'marshal', name: 'Điều phối cung đường (Marshal)', needed: 600, filled: 495, body: 'Hướng dẫn lộ trình tại các giao lộ, giữ an toàn làn chạy và tiếp lửa cho VĐV. Tập huấn online 90 phút.' },
  { id: 'finish', name: 'Khu đích & Trao huy chương', needed: 300, filled: 288, body: 'Đeo huy chương Finisher, phát khăn lạnh, nước dừa tươi và hỗ trợ VĐV vừa cán đích Empire City.' },
  { id: 'bags', name: 'Nhận & trả túi gửi đồ', needed: 250, filled: 158, body: 'Nhận túi tại Lê Duẩn hoặc phân loại – trả túi theo đầu số BIB tại Làng Marathon Thủ Thiêm.' },
  { id: 'expo', name: 'Phát bộ Race Kit (Expo)', needed: 200, filled: 112, body: 'Kiểm tra mã QR, giao BIB gắn chip và áo thi đấu trong 2 ngày Thứ Sáu & Thứ Bảy tại Thủ Thiêm.' },
  { id: 'medical', name: 'Hỗ trợ Y tế & Sơ cứu', needed: 150, filled: 108, body: 'Dành cho bác sĩ, điều dưỡng, kỹ thuật viên vật lý trị liệu và sinh viên Y Dược có chứng chỉ sơ cứu.' },
] as const

export const VOLUNTEER_SHIFT_INFO = [
  { id: 'early', label: 'Ca sáng sớm ngày thi đấu', time: 'CN · 02:15 – 07:30' },
  { id: 'morning', label: 'Ca chính ngày thi đấu', time: 'CN · 04:30 – 10:30' },
  { id: 'afternoon', label: 'Ca khu đích & thu dọn', time: 'CN · 07:00 – 12:30' },
  { id: 'expo-fri', label: 'Phát Race Kit Thứ Sáu', time: 'T6 · 10:00 – 19:00' },
  { id: 'expo-sat', label: 'Phát Race Kit Thứ Bảy', time: 'T7 · 08:30 – 18:00' },
] as const

export const VOLUNTEER_PERKS = ['Áo đồng phục & nón TNV chính thức', 'Suất ăn sáng, nước uống & hỗ trợ đi lại', 'Giấy chứng nhận Tình nguyện viên', 'Ưu đãi giảm 50% BIB mùa giải 2028']

// ---------------- Giáo án & Pace ----------------

export type GoalId = 'sub3' | 'sub330' | 'sub4' | 'sub430' | 'finish'
export const GOALS: { id: GoalId; label: string; target: string; seconds: number; level: string; peakKm: number; days: number; blurb: string }[] = [
  { id: 'sub3', label: 'Sub 3:00', target: '2:59', seconds: 2 * 3600 + 59 * 60, level: 'Nâng cao', peakKm: 95, days: 6, blurb: 'Dành cho runner đã chạy Bán Marathon dưới 1:25 và duy trì đều đặn trên 60 km/tuần.' },
  { id: 'sub330', label: 'Sub 3:30', target: '3:29', seconds: 3 * 3600 + 29 * 60, level: 'Kinh nghiệm', peakKm: 80, days: 5, blurb: 'Hai buổi chất lượng trong tuần kèm bài chạy dài cuối tuần có đoạn đẩy về pace Marathon.' },
  { id: 'sub4', label: 'Sub 4:00', target: '3:59', seconds: 3 * 3600 + 59 * 60, level: 'Trung cấp', peakKm: 65, days: 5, blurb: 'Giáo án được nhiều runner Việt chọn nhất: 1 buổi tempo, 2 buổi nhẹ và 1 bài long run sáng sớm.' },
  { id: 'sub430', label: 'Sub 4:30', target: '4:29', seconds: 4 * 3600 + 29 * 60, level: 'Tăng tiến', peakKm: 55, days: 4, blurb: '4 buổi chạy mỗi tuần kết hợp 1 buổi tập bổ trợ để bảo vệ đầu gối khi tăng khối lượng.' },
  { id: 'finish', label: 'Về đích khỏe', target: '5:00+', seconds: 5 * 3600 + 15 * 60, level: 'FM đầu tiên', peakKm: 45, days: 4, blurb: 'Phù hợp chạy xen đi bộ nhanh (run-walk). Mục tiêu cán đích Empire City trước COT 6h30 mà không chấn thương.' },
]

export const PACE_DISTANCES = [
  { id: '5k', label: '5 km', km: 5 },
  { id: '10k', label: '10 km', km: 10 },
  { id: 'half', label: 'Bán Marathon (21,1 km)', km: 21.0975 },
  { id: 'marathon', label: 'Marathon (42,195 km)', km: 42.195 },
] as const

export const COUNTRIES = ['Việt Nam', 'Nhật Bản', 'Hàn Quốc', 'Singapore', 'Thái Lan', 'Malaysia', 'Úc', 'Hoa Kỳ', 'Pháp', 'Anh', 'Đức', 'Kenya', 'Canada', 'Khác']
