// Toàn bộ nội dung và dữ liệu mẫu của Chân Trời Trekking nằm tại đây.
// Ảnh được gọi qua khóa (PhotoKey); đường dẫn file ảnh nằm ở src/lib/images.ts.
import type { PhotoKey } from './lib/images'

export const BRAND = {
  name: 'Chân Trời',
  fullName: 'Chân Trời Trekking',
  tagline: 'Tour trekking nhóm nhỏ & khám phá thiên nhiên Việt Nam',
  email: 'hello@chantroitrekking.demo.vn',
  phone: '1900 6889',
  phoneHref: '19006889',
  address: 'Số 42 Nguyễn Đình Chiểu, Quận 3, TP.HCM · Trạm điều hành: 18 Trần Hưng Đạo, Đà Lạt',
  hours: 'Thứ 2 – Thứ 7, 8:00 – 19:00',
  licence: 'Website Concept Demo · Trình diễn giao diện mẫu du lịch & trekking Việt Nam',
  social: [
    { label: 'Instagram', href: 'https://instagram.com/' },
    { label: 'Facebook', href: 'https://facebook.com/' },
    { label: 'LinkedIn', href: 'https://linkedin.com/' },
  ],
}

export const NAV = [
  { label: 'Trang chủ', to: '/' },
  { label: 'Điểm đến', to: '/destinations', menu: true },
  { label: 'Cung đường', to: '/tours' },
  { label: 'Đánh giá', to: '/reviews' },
  { label: 'Liên hệ', to: '/contact' },
] as const

// ---------------------------------------------------------------------------
// Nội dung trang chủ

export const HOME = {
  heroWord: 'TÀ XÙA',
  heroTitle: 'Tour trekking nhóm nhỏ & khám phá thiên nhiên Việt Nam',
  heroLine: 'Dậy từ 4h30 đón biển mây Sống Lưng Khủng Long, băng rừng rêu Măng Đen, chèo thuyền hẻm Tu Sản. Mọi cung đều do đội dẫn đường bản địa tự khảo sát.',
  stats: [
    { value: '12.400+', label: 'Khách đã đi rừng' },
    { value: '380+', label: 'Đoàn mở mỗi năm' },
    { value: '1:3', label: 'Tỷ lệ porter / khách' },
  ],
  discover: {
    eyebrow: 'Đi chậm, chạm sâu',
    title: 'Đi hết Việt Nam theo nhịp bước chân',
    body: 'Từ sống núi 2.400 m ở Tà Xùa, vách đá trắng Mã Pí Lèng đến đồi cát Mũi Né lúc 5h sáng. Chúng tôi tránh khung giờ xe du lịch đổ xuống ồ ạt, chọn lối mòn ít người và nói rõ độ dốc, quãng đường trước ngày bạn đóng balo.',
  },
  statement: {
    lead: 'Leo Tà Xùa đón mây, lội suối trong hang Phong Nha, ngủ đêm du thuyền vịnh Lan Hạ cùng nhóm nhỏ tối đa 12 khách.',
    tail: 'Chọn cung hợp sức và lên đường cuối tuần này.',
  },
  why: {
    eyebrow: 'Địa hình đa dạng',
    title: 'Vì sao nên trekking tại Việt Nam?',
    body: 'Hiếm có dải đất nào chỉ cách vài giờ bay mà đủ cả đỉnh núi gần 3.000 m phủ rêu, hệ thống hang đá vôi lớn hàng đầu thế giới, rừng thông cao nguyên mát 16°C và đảo san hô nước trong vắt. Hết mùa mây phía Bắc lại sang mùa khô Tây Nguyên.',
    photoLabel: 'Hang động Phong Nha',
    cta: 'Xem 6 vùng đất',
  },
  promises: {
    eyebrow: 'Cách Chân Trời vận hành',
    title: 'Điều hành tại TP.HCM & Đà Lạt, có mặt ngoài thực địa',
    note: 'Không bán tour qua trung gian. Đội leader và porter của Chân Trời trực tiếp lo hậu cần từ điểm đón xe đến bữa cơm nóng giữa rừng.',
    items: [
      { title: 'Nói thật độ khó từng cung', body: 'Công khai số km đi bộ, độ cao chênh lệch, đoạn dốc gắt hay khu vực có vắt theo từng tháng để bạn tự chọn đúng thể lực.' },
      { title: 'Hậu cần rừng bài bản', body: 'Tỷ lệ 1 porter hỗ trợ 3 khách. Lều 2 lớp chống mưa, túi ngủ giữ nhiệt theo mùa, đồ ăn nấu nóng ngay tại bãi trại.' },
      { title: 'Nhóm nhỏ tối đa 10–14 khách', body: 'Giữ nhịp di chuyển gọn, không phải chờ đợi kéo dài. Mọi lịch trình đều có phương án tách đoàn riêng cho nhóm bạn hoặc công ty.' },
      { title: 'An toàn & dự phòng thời tiết', body: 'Leader có chứng chỉ sơ cấp cứu dã ngoại, mang bộ đàm và thiết bị định vị GPS. Nếu mưa lũ nguy hiểm, chủ động dời lịch hoặc hoàn tiền.' },
    ],
  },
  featured: {
    eyebrow: 'Cung đường tiêu biểu',
    title: 'Những chuyến đi khách rủ nhau quay lại',
    cta: 'Xem tất cả cung đường',
  },
  places: {
    eyebrow: 'Bản đồ hành trình',
    title: 'Từ Tây Bắc xuống biển đảo phương Nam',
  },
  reviews: {
    eyebrow: 'Phản hồi sau chuyến đi',
    title: '4,9 sao từ 2.140 khách đã hoàn thành cung',
    cta: 'Đọc toàn bộ đánh giá',
  },
}

export const FOOTER = {
  ctaTitle: 'Nhận lịch mở cung sớm và báo cáo thời tiết rừng mỗi tháng',
  ctaBody: 'Mỗi tháng gửi đúng 1 email: lịch săn mây Tà Xùa, mùa lúa Mù Cang Chải, đợt nước cạn ở Phong Nha và suất ưu đãi đặt sớm.',
  columns: [
    {
      title: 'Khám phá',
      links: [
        { label: 'Tất cả cung đường', to: '/tours' },
        { label: '6 vùng điểm đến', to: '/destinations' },
        { label: 'Đánh giá thực tế', to: '/reviews' },
        { label: 'Thiết kế tour riêng', to: '/contact?type=custom' },
      ],
    },
    {
      title: 'Hỗ trợ',
      links: [
        { label: 'Liên hệ điều hành', to: '/contact' },
        { label: 'Chuyến đi của tôi', to: '/trips' },
        { label: 'Câu hỏi thường gặp', to: '/contact#faq' },
      ],
    },
  ],
  legal: 'Chân Trời Trekking.',
  privacy: 'Chính sách bảo mật',
}

// ---------------------------------------------------------------------------
// 6 vùng điểm đến (khớp 100% ảnh địa danh Việt Nam)

export type Destination = {
  slug: string
  name: string
  region: string
  photo: PhotoKey
  summary: string
  intro: string
  bestTime: string
  gettingThere: string
  highlights: { title: string; body: string }[]
}

export const DESTINATIONS: Destination[] = [
  {
    slug: 'tay-bac-ta-xua',
    name: 'Tà Xùa & Mù Cang Chải',
    region: 'Tây Bắc',
    photo: 'whiteDesert',
    summary: 'Sống Lưng Khủng Long giữa biển mây, rừng rêu cổ thụ và ruộng bậc thang mùa lúa chín.',
    intro: 'Hai điểm đến liền kề nhau trên sườn Hoàng Liên Sơn nhưng mang hai sắc thái khác hẳn. Tháng 9–10 đi bộ dọc bờ ruộng bậc thang La Pán Tẩn vàng rực; từ tháng 11 đến tháng 3 lên Háng Đồng – Tà Xùa ngủ lán gỗ, sáng sớm đón mây tràn kín thung lũng ở độ cao hơn 2.000 m.',
    bestTime: 'Tháng 9–10 (lúa chín) & Tháng 11–3 (săn mây Tà Xùa)',
    gettingThere: 'Xe giường nằm hoặc limousine 5–6 giờ từ Hà Nội lên Bắc Yên / Nghĩa Lộ',
    highlights: [
      { title: 'Sống Lưng Khủng Long 4h30 sáng', body: 'Xuất phát sớm bằng đèn pin đội đầu để kịp đứng trên sống núi hẹp trước khi nắng phá tan biển mây.' },
      { title: 'Ruộng bậc thang La Pán Tẩn', body: 'Men theo đường mòn đất đỏ của người H’Mông qua đồi Mâm Xôi và Chế Cu Nha, tránh đoạn xe ôm đông đúc.' },
      { title: 'Lán gỗ & bữa lẩu gà đen', body: 'Tối trời xuống 8–12°C, cả nhóm quây quần ăn lẩu gà đen cải mèo và ngủ túi ngủ chịu lạnh -5°C.' },
    ],
  },
  {
    slug: 'ha-giang-ma-pi-leng',
    name: 'Mã Pí Lèng & Hà Giang',
    region: 'Đông Bắc',
    photo: 'philae',
    summary: 'Vách đá trắng cao 1.500 m, đèo Mã Pí Lèng và hẻm vực sông Nho Quế xanh ngắt.',
    intro: 'Thay vì ngồi ô tô chạy lướt qua đèo rồi chụp vội một tấm ảnh, lộ trình của Chân Trời tách riêng nửa ngày đi bộ 9 km dọc đường mòn Vách Đá Trắng bám sườn núi, rồi xuống bến thuyền chèo kayak ngược vào hẻm Tu Sản.',
    bestTime: 'Tháng 10–12 (khô ráo, hoa tam giác mạch) & Tháng 2–4 (hoa đào, hoa mận)',
    gettingThere: 'Xe cabin đêm 6,5 giờ từ Hà Nội lên TP. Hà Giang, trung chuyển xe 16 chỗ lên Đồng Văn',
    highlights: [
      { title: 'Trekking Vách Đá Trắng', body: 'Lối đi nhỏ vắt ngang vách đá vôi nhìn thẳng xuống dòng sông Nho Quế bên dưới, ít người đi hơn đường đèo chính.' },
      { title: 'Kayak hẻm vực Tu Sản', body: 'Tự chèo 4 km giữa hai vách đá dựng đứng cao gần 800 m, dừng nghỉ trên ghềnh đá giữa sông.' },
      { title: 'Phố cổ & chợ phiên Đồng Văn', body: 'Đi chợ sớm Chủ Nhật, ăn bánh cuốn trứng nóng chấm nước xương và mua mật ong bạc hà nguyên chất.' },
    ],
  },
  {
    slug: 'tay-nguyen-da-lat',
    name: 'Đà Lạt, Măng Đen & Thác Liêng Ài',
    region: 'Tây Nguyên',
    photo: 'balloons',
    summary: 'Săn mây đồi thông Cầu Đất, xuyên rừng nguyên sinh Măng Đen và cắm trại sát chân thác Liêng Ài.',
    intro: 'Cao nguyên mát quanh năm từ 15–23°C, rất hợp cho các chuyến đi cuối tuần từ TP.HCM. Đồi thông Cầu Đất cho cảm giác dễ chịu lúc bình minh, còn Măng Đen và thác Liêng Ài giữ nguyên tán rừng già rêu phong, suối lạnh và tiếng thác đổ suốt đêm.',
    bestTime: 'Tháng 11 đến Tháng 4 (mùa khô, lối mòn bám chân, ít vắt)',
    gettingThere: 'Bay 45 phút từ TP.HCM tới Liên Khương (Đà Lạt) hoặc Pleiku đi Măng Đen',
    highlights: [
      { title: 'Đồi thông Cầu Đất lúc 5h sáng', body: 'Uống cà phê phin rang mộc giữa sương lạnh 13°C khi mây trắng luồn qua tán thông ba lá.' },
      { title: 'Rừng nguyên sinh Măng Đen', body: 'Đi bộ 22 km dưới tán rừng ẩm, ăn gà nướng cơm lam nóng và tắm suối mát giữa trưa.' },
      { title: 'Hạ trại chân thác Liêng Ài', body: 'Lội 4 con suối nông, dựng lều cách thác 150 m và nướng thịt trên bếp than hồng lúc chập tối.' },
    ],
  },
  {
    slug: 'phong-nha-hoi-an',
    name: 'Phong Nha & Phố Cổ Hội An',
    region: 'Miền Trung',
    photo: 'temple',
    summary: 'Cắm trại trong lòng hang đá vôi Quảng Bình, rồi về phố cổ Hội An nghỉ hồi sức bên sông Hoài.',
    intro: 'Chuyến đi ghép hai thái cực rất dễ chịu: ba ngày đầu lội suối ngầm, đội đèn pin khám phá lòng hang khổng lồ ở Phong Nha – Kẻ Bàng; hai ngày sau vượt đèo Hải Vân về Hội An dạo phố đèn lồng, ăn cao lầu và để cơ chân thả lỏng.',
    bestTime: 'Tháng 2 đến Tháng 8 (nước sông Son cạn và trong; tránh mưa lũ tháng 10–11)',
    gettingThere: 'Bay thẳng Đồng Hới hoặc Đà Nẵng (1 giờ 20 phút từ TP.HCM / Hà Nội)',
    highlights: [
      { title: 'Cắm trại trong lòng hang', body: 'Bãi cát mịn bên hồ nước ngầm dưới giếng trời tự nhiên, buổi sáng ánh nắng chiếu thẳng xuống mặt hồ.' },
      { title: 'Đội an toàn hang động bản địa', body: 'Trang bị mũ bảo hộ, đèn pin 800 lumen, áo phao và giày rọ chuyên lội suối cho toàn bộ thành viên.' },
      { title: 'Phố cổ Hội An buổi tối', body: 'Nghỉ boutique gần sông Thu Bồn, đạp xe ra rừng dừa Cẩm Thanh và ăn tối đặc sản địa phương.' },
    ],
  },
  {
    slug: 'trang-an-lan-ha',
    name: 'Tràng An & Vịnh Lan Hạ',
    region: 'Bắc Bộ',
    photo: 'felucca',
    summary: 'Chèo thuyền xuyên hang nước Ninh Bình lúc sáng sớm và ngủ đêm trên du thuyền gỗ vịnh Lan Hạ.',
    intro: 'Dành cho người thích cảnh núi đá vôi hùng vĩ nhưng không muốn leo dốc quá nặng. Sáng sớm đi thuyền nan Tràng An trước giờ đoàn lớn đổ về, sau đó sang vịnh Lan Hạ ngủ du thuyền 10 cabin, chèo kayak và đạp xe xuyên rừng Cát Bà.',
    bestTime: 'Tháng 3–5 & Tháng 9–11 (trời mát, biển lặng, tầm nhìn xa rõ)',
    gettingThere: 'Cao tốc 1,5–2 giờ từ Hà Nội về Ninh Bình hoặc bến phà sang đảo Cát Bà',
    highlights: [
      { title: 'Tràng An khung giờ 7h sáng', body: 'Mặt nước phẳng như gương, chèo xuyên hang động đá vôi không bị kẹt thuyền hay ồn tiếng loa.' },
      { title: 'Du thuyền gỗ 10 cabin', body: 'Neo đậu ở khu vực vắng tàu lớn thuộc vịnh Lan Hạ, nhảy thẳng từ mạn thuyền xuống bơi buổi chiều.' },
      { title: 'Đạp xe làng cổ Việt Hải', body: 'Cung đường nhựa 10 km rợp bóng cây nằm sâu trong Vườn quốc gia Cát Bà, dừng uống nước vối cùng người làng.' },
    ],
  },
  {
    slug: 'phu-quoc-mui-ne',
    name: 'Hòn Móng Tay & Đồi Cát Mũi Né',
    region: 'Biển & Duyên Hải',
    photo: 'redSea',
    summary: 'Đi bộ đón bình minh trên Đồi Cát Bay Mũi Né, rồi ra đảo Hòn Móng Tay Phú Quốc lặn san hô nước trong.',
    intro: 'Lịch trình nhẹ nhàng hợp nhóm bạn hoặc gia đình có trẻ nhỏ từ 6 tuổi. Mở đầu bằng buổi trekking cát sớm ở Mũi Né lúc cát còn mát chân, tiếp nối bằng ba ngày ở Nam đảo Phú Quốc: lặn ống thở rạn san hô cạn và nướng hải sản tươi bên bãi cát trắng.',
    bestTime: 'Tháng 11 đến Tháng 4 (biển Nam đảo êm sóng, nước trong nhìn thấy đáy)',
    gettingThere: 'Cao tốc 2,5 giờ từ TP.HCM đi Mũi Né; bay thẳng 1 giờ ra sân bay Phú Quốc',
    highlights: [
      { title: 'Đồi Cát Bay lúc 5h sáng', body: 'Đi bộ 6 km trên sống cát đỏ khi gió biển thổi mát và dấu chân người còn nguyên vẹn.' },
      { title: 'Lặn ống thở Hòn Móng Tay', body: 'Rạn san hô sâu 2–4 m sát bờ, phát đủ kính lặn chống mờ, ống thở và áo phao cho người chưa biết bơi.' },
      { title: 'BBQ hải sản trên bãi biển', body: 'Mực trứng, nhum nướng mỡ hành và cá bớp đánh bắt trong ngày do ngư dân An Thới chế biến.' },
    ],
  },
]

// ---------------------------------------------------------------------------
// 8 cung đường (Tours) — giá VNĐ, số km & thông số vận hành thật

export const TOUR_STYLES = ['Trekking núi', 'Rừng & thác', 'Hang động', 'Du thuyền vịnh', 'Biển & nghỉ dưỡng'] as const
export type TourStyle = (typeof TOUR_STYLES)[number]

export type Tour = {
  slug: string
  title: string
  summary: string
  days: number
  price: number
  rating: number
  reviews: number
  groupMax: number
  style: TourStyle
  pace: 'Nhẹ nhàng' | 'Trung bình' | 'Thử thách'
  destinations: string[]
  photo: PhotoKey
  gallery: PhotoKey[]
  route: string
  highlights: string[]
  itinerary: { title: string; body: string }[]
  included: string[]
  excluded: string[]
  /** Khởi hành định kỳ theo thứ trong tuần (0 = Chủ Nhật). */
  departs: { weekday: number; every: 7 | 14 }
  badge?: string
}

export const TOURS: Tour[] = [
  {
    slug: 'ta-xua-song-lung-khung-long',
    title: 'Tà Xùa: Sống Lưng Khủng Long & Rừng Rêu',
    summary: '3 ngày 2 đêm tổng cung 14 km ở độ cao 1.800–2.400 m: dậy 4h30 đón biển mây, băng rừng rêu cổ thụ và ngủ lán gỗ Háng Đồng.',
    days: 3,
    price: 3450000,
    rating: 4.9,
    reviews: 612,
    groupMax: 12,
    style: 'Trekking núi',
    pace: 'Trung bình',
    destinations: ['tay-bac-ta-xua'],
    photo: 'hero',
    gallery: ['hero', 'whiteDesert', 'philae'],
    route: 'Hà Nội – Bắc Yên – Háng Đồng – Sống Lưng Khủng Long – Rừng Rêu',
    badge: 'Bán chạy nhất',
    highlights: [
      'Tổng cung 14 km đi bộ, độ dốc vừa, có 2 đoạn sống núi hẹp gió lớn (leader kèm sát)',
      'Tỷ lệ 1 porter / 3 khách, khuân chung đồ cắm trại và nước uống',
      'Ngủ lán gỗ cách nhiệt tại độ cao 2.100 m, phát túi ngủ chịu lạnh -5°C',
      'Thưởng thức lẩu gà đen cải mèo và trà Shan Tuyết cổ thụ nóng',
    ],
    itinerary: [
      { title: 'Hà Nội – Bắc Yên – Bản Háng Đồng', body: 'Xuất phát từ Hà Nội lúc 6h00 bằng xe limousine 16 chỗ. Ăn trưa tại thị trấn Bắc Yên, đổi xe bán tải lên bản Háng Đồng. Chiều đi bộ làm nóng cơ 3 km quanh đồi gió, nhận gậy trekking và nghe phổ biến an toàn.' },
      { title: 'Sống Lưng Khủng Long – Rừng Rêu nguyên sinh', body: 'Báo thức 4h30, uống trà gừng nóng rồi đi dọc sống núi dài 1,5 km đón biển mây bình minh. Ăn sáng xong tiếp tục trek 8 km lên Rừng Rêu ở độ cao 2.400 m. Tối hạ trại tại lán gỗ, ăn cơm nóng và lẩu gà đen.' },
      { title: 'Xuống núi về Háng Đồng – Bắc Yên – Hà Nội', body: 'Dậy lúc 6h30 ngắm mây tan, xuống núi trở lại bản Háng Đồng (3 km dốc xuống). Ngâm chân lá thuốc người Mông tại homestay, ăn trưa rồi đổi xe limousine về lại Hà Nội lúc 20h30.' },
    ],
    included: [
      'Xe limousine khứ hồi Hà Nội – Bắc Yên và xe trung chuyển vào bản',
      '2 đêm lưu trú (1 đêm homestay Háng Đồng, 1 đêm lán gỗ có túi ngủ -5°C)',
      'Đủ 7 bữa ăn chính/phụ, nước uống điện giải và đồ ăn vặt dọc cung',
      'Leader sơ cấp cứu dã ngoại + porter bản địa tỷ lệ 1:3',
      'Gậy trekking, áo mưa bộ, bọc giày chống bùn và bảo hiểm du lịch 100 triệu đồng',
    ],
    excluded: [
      'Vé máy bay từ TP.HCM / Đà Nẵng ra Hà Nội',
      'Đồ uống có cồn gọi thêm ngoài thực đơn đoàn',
      'Thuê porter riêng mang balo cá nhân (650.000đ/người nếu cần)',
    ],
    departs: { weekday: 5, every: 7 },
  },
  {
    slug: 'thac-lieng-ai-tay-nguyen',
    title: 'Thác Liêng Ài & Săn Mây Đồi Thông Cầu Đất',
    summary: '3 ngày 2 đêm dài 18 km băng rừng hỗn giao Tây Nguyên, lội 4 con suối nông, cắm trại sát chân thác Liêng Ài và uống cà phê sớm ở Cầu Đất.',
    days: 3,
    price: 3850000,
    rating: 4.9,
    reviews: 284,
    groupMax: 12,
    style: 'Rừng & thác',
    pace: 'Thử thách',
    destinations: ['tay-nguyen-da-lat'],
    photo: 'abuSimbel',
    gallery: ['abuSimbel', 'balloons', 'camel'],
    route: 'Đà Lạt – Di Linh – Rừng nguyên sinh – Thác Liêng Ài – Cầu Đất (xe trung chuyển)',
    badge: 'Mùa khô đẹp',
    highlights: [
      '18 km băng rừng già, chênh lệch độ cao 620 m, lội 4 con suối đá trơn',
      '1 đêm cắm trại cách chân thác Liêng Ài 150 m, lều 2 lớp có đệm hơi',
      'Sáng ngày 3 lên đồi thông Cầu Đất lúc 5h00 săn mây và pha cà phê phin',
      'Bếp trại nướng thịt heo rừng lai, cơm lam ống nứa và canh chua lá giang',
    ],
    itinerary: [
      { title: 'Đà Lạt – Bìa rừng – Bãi trại Thác Liêng Ài', body: 'Đón đoàn tại trạm điều hành 18 Trần Hưng Đạo (Đà Lạt) lúc 7h00. Di chuyển 1 giờ ra bìa rừng, bắt đầu đi bộ 10 km qua rừng thông chuyển sang rừng lá rộng. Hạ trại gần thác lúc 16h00, tắm suối và ăn BBQ tối.' },
      { title: 'Khám phá tầng thác trên – Quay về đồi Cầu Đất', body: 'Buổi sáng đi thêm 4 km men vách đá lên tầng thác trên (có dây bảo hiểm hỗ trợ đoạn dốc trơn). Ăn trưa bên suối rồi rút ra bìa rừng (4 km), về homestay gỗ gần Cầu Đất tắm nước nóng nghỉ ngơi.' },
      { title: 'Săn mây đồi thông Cầu Đất – Trả khách Đà Lạt', body: '5h00 ra đồi thông Cầu Đất đón biển mây sớm và ăn sáng bánh mì xíu mại. 10h30 về lại trung tâm Đà Lạt, kịp chuyến bay chiều về TP.HCM hoặc Hà Nội.' },
    ],
    included: [
      'Xe 16 chỗ đón trả tại Đà Lạt và xe trung chuyển vào bìa rừng',
      'Lều 2 lớp chống mưa, tấm cách nhiệt, đệm hơi, túi ngủ 10°C',
      '1 đêm homestay Cầu Đất và trọn gói 7 bữa ăn nóng',
      'Leader, porter địa phương, dây bảo hiểm vượt ghềnh và túi thuốc y tế',
      'Bảo hiểm du lịch mạo hiểm trọn cung',
    ],
    excluded: [
      'Vé máy bay hoặc xe khách đến Đà Lạt',
      'Giày trekking cá nhân (nên dùng đế gai sâu bám đá ướt)',
      'Chi phí cá nhân ngoài chương trình',
    ],
    departs: { weekday: 5, every: 7 },
  },
  {
    slug: 'mang-den-rung-nguyen-sinh',
    title: 'Trekking Rừng Nguyên Sinh Măng Đen',
    summary: '4 ngày 3 đêm đi bộ 22 km dưới tán rừng rêu mát 18–22°C, tắm thác Pa Sỹ và ngủ làng văn hóa người Xơ Đăng tại Kon Pring.',
    days: 4,
    price: 4950000,
    rating: 4.8,
    reviews: 196,
    groupMax: 10,
    style: 'Rừng & thác',
    pace: 'Trung bình',
    destinations: ['tay-nguyen-da-lat'],
    photo: 'camel',
    gallery: ['camel', 'abuSimbel', 'balloons'],
    route: 'Pleiku – Măng Đen – Rừng rêu Ngọc Lễ – Thác Pa Sỹ – Làng Kon Pring',
    badge: 'Nhóm nhỏ 10 khách',
    highlights: [
      '22 km đi dưới tán rừng nguyên sinh mát mẻ quanh năm, không nắng gắt',
      'Giới hạn 10 khách để giữ yên tĩnh tuyệt đối trong rừng già Ngọc Lễ',
      'Bữa tối gà nướng tiêu rừng, cơm lam và rượu cần cùng bà con Xơ Đăng',
      'Trang bị sẵn vớ chống vắt miễn phí cho các đợt giao mùa',
    ],
    itinerary: [
      { title: 'Sân bay Pleiku – Măng Đen – Hồ Đăk Ke', body: 'Đón đoàn tại sân bay Pleiku (Gia Lai), di chuyển 2 giờ lên cao nguyên Măng Đen. Nhận phòng homestay gỗ giữa rừng thông, chiều đi bộ nhẹ 4 km quanh hồ Đăk Ke và thác Pa Sỹ.' },
      { title: 'Băng rừng rêu Ngọc Lễ (12 km)', body: 'Xuất phát 7h30 vào lõi rừng nguyên sinh. Địa hình nhiều rễ cây cổ thụ và đá rêu ướt, độ dốc vừa nhưng đòi hỏi bước chắc chân. Ăn trưa cơm nắm thịt nướng giữa rừng, 16h00 dựng trại bên suối Đăk Pne.' },
      { title: 'Vượt suối – Ra làng Kon Pring (6 km)', body: 'Sáng nhổ trại lúc 8h00, đi nốt 6 km đường mòn xuyên nương rẫy ra làng Kon Pring. Chiều tắm nước nóng, tối ăn gà nướng cơm lam và nghe cồng chiêng.' },
      { title: 'Cà phê sáng Măng Đen – Tiễn sân bay Pleiku', body: 'Ăn sáng bánh canh cá lóc nóng, ghé vườn nông sản sạch trước khi xe đưa đoàn ra sân bay Pleiku cho chuyến bay chiều.' },
    ],
    included: [
      'Xe đưa đón khứ hồi sân bay Pleiku – Măng Đen',
      '2 đêm homestay rừng thông + 1 đêm cắm trại đủ lều và túi ngủ',
      'Toàn bộ bữa ăn theo lịch trình, nước lọc và vớ chống vắt',
      'Leader Chân Trời và 3 porter người Xơ Đăng am hiểu địa hình',
      'Vé tham quan, phí vào rừng và bảo hiểm du lịch',
    ],
    excluded: [
      'Vé máy bay khứ hồi tới Pleiku',
      'Phụ thu phòng đơn / lều đơn nếu đăng ký ở riêng',
      'Đồ uống gọi thêm tại quán',
    ],
    departs: { weekday: 4, every: 14 },
  },
  {
    slug: 'mu-cang-chai-mua-vang',
    title: 'Mù Cang Chải: Mùa Vàng Ruộng Bậc Thang',
    summary: '4 ngày 3 đêm trek nhẹ 11 km theo bờ ruộng bậc thang La Pán Tẩn – Chế Cu Nha, ngắm sương sớm đồi Mâm Xôi và tắm khoáng nóng Tú Lệ.',
    days: 4,
    price: 4650000,
    rating: 4.9,
    reviews: 318,
    groupMax: 12,
    style: 'Trekking núi',
    pace: 'Nhẹ nhàng',
    destinations: ['tay-bac-ta-xua'],
    photo: 'whiteDesert',
    gallery: ['whiteDesert', 'hero', 'philae'],
    route: 'Hà Nội – Tú Lệ – Đèo Khau Phạ – La Pán Tẩn – Chế Cu Nha – Móng Ngựa',
    badge: 'Mùa lúa T9–T10',
    highlights: [
      'Đi bộ 11 km đường mòn bờ ruộng, hợp người mới đi trekking lần đầu',
      'Vào đồi Mâm Xôi và đồi Móng Ngựa từ 5h30 sáng trước giờ xe du lịch đông',
      'Ngủ nhà sàn gỗ người Thái ở Tú Lệ, ăn cốm nếp mới giã trong ngày',
      'Ngâm suối khoáng nóng tự nhiên giúp nhả cơ ngay trong hành trình',
    ],
    itinerary: [
      { title: 'Hà Nội – Đèo Khau Phạ – Thung lũng Tú Lệ', body: 'Xe 16 chỗ đón từ Hà Nội đi Nghĩa Lộ, ăn trưa xôi ngũ sắc. Chiều dừng chụp ảnh thung lũng Lìm Mông từ đỉnh đèo Khau Phạ, nhận nhà sàn tại Tú Lệ và ngâm khoáng nóng.' },
      { title: 'Trekking bờ ruộng La Pán Tẩn (7 km)', body: 'Dậy sớm đi bộ xuyên các thửa ruộng bậc thang nối từ bản Dế Xu Phình sang La Pán Tẩn. Ăn trưa tại nhà người H’Mông, chiều lên đồi Mâm Xôi đón nắng xiên.' },
      { title: 'Đồi Móng Ngựa – Rừng trúc Púng Luông (4 km)', body: 'Đi bộ qua đồi Móng Ngựa lúc sương còn phủ thung lũng, sau đó đi dạo 4 km trong rừng trúc xanh mát ở Púng Luông. Tối đốt lửa trại giao lưu.' },
      { title: 'Chợ sớm Mù Cang Chải – Về Hà Nội', body: 'Ghé chợ mua cốm Tú Lệ và táo mèo rừng, ăn trưa tại Nghĩa Lộ rồi về tới Hà Nội khoảng 19h30.' },
    ],
    included: [
      'Xe 16 chỗ đời mới suốt tuyến Hà Nội – Mù Cang Chải',
      '3 đêm homestay nhà sàn phòng riêng/ghép sạch sẽ có nước nóng',
      '9 bữa ăn đặc sản Tây Bắc và nước uống trên xe',
      'Leader bản địa dẫn lối mòn bờ ruộng và vé các điểm',
      'Bảo hiểm du lịch trọn gói',
    ],
    excluded: [
      'Xe ôm trung chuyển tự túc nếu khách không muốn đi bộ đoạn dốc lên đồi Mâm Xôi',
      'Vé bay dù lượn đèo Khau Phạ (hỗ trợ đặt hộ theo thời tiết)',
      'Chi phí cá nhân',
    ],
    departs: { weekday: 4, every: 7 },
  },
  {
    slug: 'ha-giang-ma-pi-leng-nho-que',
    title: 'Mã Pí Lèng & Hẻm Vực Sông Nho Quế',
    summary: '4 ngày 3 đêm chinh phục đường mòn Vách Đá Trắng dài 9 km men mép vực 1.500 m và chèo kayak 4 km ngược hẻm Tu Sản.',
    days: 4,
    price: 5800000,
    rating: 4.9,
    reviews: 342,
    groupMax: 12,
    style: 'Trekking núi',
    pace: 'Trung bình',
    destinations: ['ha-giang-ma-pi-leng'],
    photo: 'philae',
    gallery: ['philae', 'whiteDesert', 'hero'],
    route: 'TP. Hà Giang – Quản Bạ – Yên Minh – Đồng Văn – Mã Pí Lèng – Sông Nho Quế',
    highlights: [
      'Trek 9 km đường Vách Đá Trắng ít người đi, góc nhìn toàn cảnh đèo Mã Pí Lèng',
      'Tự chèo kayak 4 km vào sâu trong hẻm vực Tu Sản, có thuyền máy hộ tống',
      'Nghỉ homestay trình tường cổ tại Lô Lô Chải và phố cổ Đồng Văn',
      'Tài xế vùng cao trên 10 năm chạy đèo, xe 16 chỗ ghế rộng không nhồi khách',
    ],
    itinerary: [
      { title: 'TP. Hà Giang – Cổng Trời Quản Bạ – Yên Minh', body: 'Đón đoàn tại TP. Hà Giang lúc 8h00 (hỗ trợ đặt xe cabin đêm từ Hà Nội). Dừng núi đôi Quản Bạ, ăn trưa tại Yên Minh rồi đi dạo 3 km giữa rừng thông.' },
      { title: 'Dinh Vua Mèo – Lô Lô Chải – Đồng Văn', body: 'Tham quan Dinh thự họ Vương, chạy lên bản Lô Lô Chải sát cột cờ Lũng Cú. Tối dạo phố cổ Đồng Văn ăn cháo ấu tẩu nóng.' },
      { title: 'Trek Vách Đá Trắng (9 km) – Kayak sông Nho Quế', body: 'Sáng đi bộ 9 km đường mòn đá vôi phía trên đèo Mã Pí Lèng (độ cao 1.500 m, gió mát, đường hẹp cần đi giày bám tốt). Trưa xuống bến Tà Làng ăn cơm rồi chèo kayak 4 km vào hẻm Tu Sản.' },
      { title: 'Mèo Vạc – Dốc Thẩm Mã – Về TP. Hà Giang', body: 'Ghé chợ phiên Mèo Vạc buổi sáng, quay về TP. Hà Giang lúc 16h30 để kịp xe cabin tối về Hà Nội.' },
    ],
    included: [
      'Xe 16 chỗ chuyên chạy đèo đón trả tại TP. Hà Giang',
      '3 đêm homestay trình tường/khách sạn boutique sạch sẽ',
      'Đủ bữa ăn đặc sản vùng cao (lẩu gà đen, thắng cố dê, bánh cuốn trứng)',
      'Thuyền kayak đôi, áo phao, túi chống nước và thuyền máy hỗ trợ trên sông Nho Quế',
      'Leader tuyến Đông Bắc và toàn bộ vé tham quan',
    ],
    excluded: [
      'Xe cabin khứ hồi Hà Nội – TP. Hà Giang (hỗ trợ đặt giá gốc 650.000đ khứ hồi)',
      'Đồ uống gọi thêm và chi phí cá nhân',
    ],
    departs: { weekday: 3, every: 7 },
  },
  {
    slug: 'phong-nha-hang-dong-hoi-an',
    title: 'Hang Động Phong Nha & Phố Cổ Hội An',
    summary: '5 ngày 4 đêm gồm 20 km lội suối và cắm trại trong lòng hang đá vôi Quảng Bình, nối tiếp 2 đêm nghỉ hồi sức tại phố cổ Hội An.',
    days: 5,
    price: 7450000,
    rating: 5.0,
    reviews: 219,
    groupMax: 10,
    style: 'Hang động',
    pace: 'Thử thách',
    destinations: ['phong-nha-hoi-an'],
    photo: 'temple',
    gallery: ['temple', 'cairo', 'dunes'],
    route: 'Đồng Hới – Hang Én & Phong Nha – Đèo Hải Vân – Phố cổ Hội An',
    badge: 'Cắm trại trong hang',
    highlights: [
      '20 km đi bộ xuyên rừng và lội hơn 15 lượt suối cạn vào lòng hang',
      'Cấp đủ mũ bảo hộ, đèn pin 800 lumen, găng tay và giày rọ chuyên dụng',
      'Ngủ lều trên bãi cát trắng ngay bên trong cửa hang dưới giếng trời',
      '2 đêm cuối nghỉ tại Hội An, dạo phố đèn lồng và ăn đặc sản miền Trung',
    ],
    itinerary: [
      { title: 'Đồng Hới – Bản Đoòng – Cắm trại trong hang (10 km)', body: 'Đón tại sân bay/ga Đồng Hới lúc 7h30, nhận thiết bị an toàn hang động. Đi bộ 10 km xuống dốc Ba Giàn, ăn trưa tại bản Đoòng của người Bru – Vân Kiều rồi lội suối vào lòng hang hạ trại lúc 15h30.' },
      { title: 'Khám phá hồ ngầm – Ra khỏi rừng (10 km)', body: 'Bơi thư giãn trong hồ nước xanh mát lúc tia nắng rọi qua giếng trời. Ăn sáng nóng trong hang rồi leo ngược dốc ra đường Hồ Chí Minh nhánh Tây, về farmstay Phong Nha tắm rửa nghỉ ngơi.' },
      { title: 'Phong Nha – Vượt đèo Hải Vân – Phố cổ Hội An', body: 'Di chuyển xe riêng vào Hội An, dừng ăn trưa hải sản tại vịnh Lăng Cô và ngắm cảnh trên đỉnh đèo Hải Vân. Tối dạo phố cổ Hội An.' },
      { title: 'Hội An sống chậm – Rừng dừa & làng rau Trà Quế', body: 'Đạp xe buổi sáng ra làng rau Trà Quế, chiều tự do ngồi cà phê ven sông Hoài hoặc đi may áo dài lấy trong ngày.' },
      { title: 'Hội An – Tiễn sân bay Đà Nẵng', body: 'Ăn sáng cao lầu nóng, xe tiễn đoàn ra sân bay quốc tế Đà Nẵng theo giờ bay của từng nhóm.' },
    ],
    included: [
      'Xe đưa đón từ Đồng Hới đến sân bay Đà Nẵng',
      '1 đêm cắm trại trong hang + 1 đêm farmstay Phong Nha + 2 đêm boutique Hội An',
      'Trọn bộ thiết bị thám hiểm hang (mũ, đèn pin, áo phao, giày rọ, túi khô)',
      'Chuyên gia an toàn hang động, porter khiêng đồ và đầu bếp nấu ăn trong hang',
      'Toàn bộ bữa ăn (trừ 1 bữa tối tự do tại Hội An) và vé vào Vườn quốc gia',
    ],
    excluded: [
      'Vé máy bay đến Đồng Hới và về từ Đà Nẵng',
      '1 bữa tối tự do khám phá ẩm thực phố cổ Hội An',
      'Tiền bồi dưỡng tùy tâm cho đội porter hang động',
    ],
    departs: { weekday: 2, every: 14 },
  },
  {
    slug: 'trang-an-du-thuyen-lan-ha',
    title: 'Tràng An & Du Thuyền Gỗ Vịnh Lan Hạ',
    summary: '4 ngày 3 đêm đi thuyền nan Tràng An khung giờ vắng, ngủ 2 đêm trên du thuyền gỗ 10 cabin giữa vịnh Lan Hạ và đạp xe làng cổ Việt Hải.',
    days: 4,
    price: 6850000,
    rating: 4.9,
    reviews: 267,
    groupMax: 16,
    style: 'Du thuyền vịnh',
    pace: 'Nhẹ nhàng',
    destinations: ['trang-an-lan-ha'],
    photo: 'dahabiya',
    gallery: ['dahabiya', 'felucca', 'philae'],
    route: 'Hà Nội – Tràng An – Hang Múa – Bến Gót – Vịnh Lan Hạ – Làng Việt Hải',
    badge: 'Du thuyền 10 cabin',
    highlights: [
      'Xuống đò Tràng An lúc 7h00 sáng để có mặt nước vắng và ánh sáng đẹp',
      '2 đêm trên du thuyền gỗ 10 cabin có ban công riêng nhìn ra vịnh',
      'Chèo kayak xuyên hang Sáng – Tối và bơi trực tiếp tại bãi Ba Trái Đào',
      'Đạp xe 10 km đường rừng vào làng Việt Hải thuộc Vườn quốc gia Cát Bà',
    ],
    itinerary: [
      { title: 'Hà Nội – Hang Múa – Tràng An', body: 'Đón từ Hà Nội lúc 7h30. Buổi trưa ăn thịt dê núi cơm cháy, chiều leo 486 bậc đá Hang Múa ngắm toàn cảnh Tam Cốc rồi nhận phòng lodge giữa cánh đồng lúa.' },
      { title: 'Đò sớm Tràng An – Lên du thuyền vịnh Lan Hạ', body: '7h00 đi tuyến đò dài 3 giờ qua 9 hang nước ở Tràng An. 10h30 lên xe ra bến tàu Cát Bà, nhận cabin trên du thuyền gỗ. Chiều chèo kayak khu vực hang Sáng – Tối.' },
      { title: 'Vịnh Lan Hạ – Đạp xe làng Việt Hải – Bãi vắng', body: 'Sáng đạp xe 10 km xuyên rừng vào làng Việt Hải, ăn trưa hải sản trên tàu. Chiều tàu neo ở khu bãi vắng để cả nhóm bơi và câu mực tối.' },
      { title: 'Bình minh trên vịnh – Về Hà Nội', body: 'Ăn sáng trên boong tàu, trả cabin lúc 10h30. Xe cao tốc đưa đoàn về lại trung tâm Hà Nội lúc 15h00.' },
    ],
    included: [
      'Xe đưa đón Hà Nội – Ninh Bình – Cát Bà – Hà Nội',
      '1 đêm eco-lodge Ninh Bình + 2 đêm cabin ban công trên du thuyền gỗ Lan Hạ',
      'Toàn bộ 10 bữa ăn (có 2 bữa tối hải sản trên vịnh)',
      'Vé đò Tràng An, vé Hang Múa, thuyền kayak, xe đạp làng Việt Hải',
      'Hướng dẫn viên suốt tuyến và bảo hiểm du lịch',
    ],
    excluded: [
      'Vé máy bay tới Hà Nội',
      'Đồ uống gọi thêm tại quầy bar trên du thuyền',
      'Phụ thu cabin đơn nếu khách ngủ một mình',
    ],
    departs: { weekday: 4, every: 7 },
  },
  {
    slug: 'phu-quoc-hon-mong-tay-mui-ne',
    title: 'Hòn Móng Tay Phú Quốc & Đồi Cát Bay Mũi Né',
    summary: '5 ngày 4 đêm kết hợp trekking 6 km đón nắng sớm Đồi Cát Bay Mũi Né và lặn ngắm san hô nước trong tại Hòn Móng Tay – Nam Phú Quốc.',
    days: 5,
    price: 8900000,
    rating: 4.8,
    reviews: 174,
    groupMax: 14,
    style: 'Biển & nghỉ dưỡng',
    pace: 'Nhẹ nhàng',
    destinations: ['phu-quoc-mui-ne'],
    photo: 'redSea',
    gallery: ['redSea', 'dunes', 'cairo'],
    route: 'TP.HCM – Đồi Cát Bay Mũi Né – Bàu Trắng – Đảo Hòn Móng Tay – Nam Phú Quốc',
    badge: 'Phù hợp gia đình',
    highlights: [
      'Trekking 6 km đón bình minh trên Đồi Cát Bay Mũi Né lúc cát mát chân',
      'Cano riêng đi Hòn Móng Tay và Hòn Gầm Ghì, né khung giờ tàu ghép đông',
      'Đủ bộ kính lặn, ống thở, áo phao trẻ em và hướng dẫn lặn kèm người mới',
      'Bữa tối BBQ hải sản tươi trên bãi biển và nghỉ resort sát biển có hồ bơi',
    ],
    itinerary: [
      { title: 'TP.HCM – Mũi Né – Suối Tiên', body: 'Đón từ văn phòng Quận 3 lúc 7h30 theo cao tốc Phan Thiết (2,5 giờ). Nhận phòng resort ven biển, chiều đi chân trần lội Suối Tiên giữa vách cát đỏ trắng.' },
      { title: 'Bình minh Đồi Cát Bay (6 km) – Trung chuyển Bàu Trắng – Bay Phú Quốc', body: '5h00 đi bộ 6 km dọc sống cát Đồi Cát Bay đón mặt trời lên, sau đó xe jeep trung chuyển sang Bàu Trắng chụp ảnh hồ sen giữa đồi cát. Trưa về lại TP.HCM ra sân bay Tân Sơn Nhất đáp chuyến bay 1 giờ ra Phú Quốc.' },
      { title: 'Cano riêng Hòn Móng Tay & Hòn Gầm Ghì', body: 'Lên cano từ cảng An Thới lúc 8h00. Lặn ống thở ngắm rạn san hô cạn ở Hòn Gầm Ghì, ăn trưa hải sản trên Hòn Móng Tay và tự do bơi lội đến chiều.' },
      { title: 'Rừng nguyên sinh Bắc Đảo & Bãi Sao', body: 'Sáng đi bộ nhẹ 4 km xuyên rừng nguyên sinh Gành Dầu (dễ đi cho cả trẻ em từ 6 tuổi). Chiều nghỉ biển, tối ăn BBQ hải sản nướng tại bãi.' },
      { title: 'Chợ Dương Đông – Ra sân bay Phú Quốc', body: 'Ăn sáng bún quậy Kiến Xây, mua nước mắm và tiêu chín đỏ làm quà trước khi ra sân bay kết thúc chuyến đi.' },
    ],
    included: [
      'Xe limousine TP.HCM – Mũi Né – sân bay Tân Sơn Nhất và xe tại Phú Quốc',
      '4 đêm resort sát biển (1 đêm Mũi Né, 3 đêm Phú Quốc) có hồ bơi',
      'Cano riêng tuyến Nam đảo, dụng cụ lặn ống thở và áo phao đủ cỡ',
      'Bữa sáng hàng ngày, 4 bữa trưa và 2 bữa tối hải sản',
      'Leader đi cùng đoàn và bảo hiểm du lịch',
    ],
    excluded: [
      'Vé máy bay khứ hồi TP.HCM – Phú Quốc (hỗ trợ xuất vé theo giá hãng)',
      '2 bữa tối tự do khám phá chợ đêm Phú Quốc',
      'Chi phí lặn bình khí chuyên sâu nếu đăng ký thêm',
    ],
    departs: { weekday: 6, every: 14 },
  },
]

export const ADD_ONS = [
  { id: 'porter', label: 'Porter riêng khuân balo cá nhân (tối đa 12 kg)', price: 650000 },
  { id: 'guide', label: 'Leader dẫn đoàn riêng cho nhóm của bạn', price: 1800000 },
  { id: 'insurance', label: 'Gói đổi lịch linh hoạt & bảo hiểm mở rộng', price: 350000 },
] as const

export const ROOM_TYPES = [
  { id: 'shared', label: 'Lều đôi / phòng ghép 2 người', note: 'Giá tiêu chuẩn đã gồm trong tour', supplement: 0 },
  { id: 'single', label: 'Lều đơn / phòng riêng 1 người', note: 'Phụ thu +25% giá tour', supplement: 0.25 },
] as const

// ---------------------------------------------------------------------------
// Đánh giá thực tế từ khách hàng Việt Nam

export type Review = {
  id: string
  name: string
  from: string
  tour: string
  rating: number
  date: string
  title: string
  body: string
}

export const REVIEWS: Review[] = [
  { id: 'r1', name: 'Minh Quân', from: 'Quận 7, TP.HCM', tour: 'ta-xua-song-lung-khung-long', rating: 5, date: '2026-10-21', title: 'Đứng trên Sống Lưng Khủng Long lúc 5h15 vắng tanh', body: 'Nhóm mình có 8 người. Leader giục dậy từ 4h30, lúc đầu hơi oải nhưng lên tới sống núi thì mây dày đặc ngang chân mà chưa có đoàn nào khác. Tối về lán trời 10 độ, mấy anh porter nấu nồi lẩu gà đen nóng hổi ăn hết sạch.' },
  { id: 'r2', name: 'Thảo Vy', from: 'Cầu Giấy, Hà Nội', tour: 'trang-an-du-thuyen-lan-ha', rating: 5, date: '2026-10-08', title: 'Du thuyền nhỏ 10 phòng yên tĩnh hẳn', body: 'Mình sợ nhất đi vịnh mà tàu đông ồn ào. Du thuyền của Chân Trời nhỏ, thủy thủ nhớ tên từng khách, chiều neo ở góc vắng nhảy xuống bơi luôn từ mạn thuyền. Sáng đi đò Tràng An lúc 7h cũng không bị kẹt thuyền.' },
  { id: 'r3', name: 'Quốc Bảo', from: 'Hải Châu, Đà Nẵng', tour: 'phong-nha-hang-dong-hoi-an', rating: 5, date: '2026-09-29', title: 'Ngủ trong lòng hang mà đồ ăn còn ngon hơn ngoài phố', body: 'Đi lội suối 10 km ngày đầu khá rát đùi, ai ít tập thể dục nhớ chạy bộ trước 2 tuần. Bù lại buổi sáng nắng chiếu qua giếng trời xuống bãi cát đẹp khó tả. Thiết bị mũ đèn đều mới, dây đeo chắc chắn.' },
  { id: 'r4', name: 'Gia đình anh Hoàng', from: 'TP. Thủ Đức, TP.HCM', tour: 'phu-quoc-hon-mong-tay-mui-ne', rating: 5, date: '2026-09-14', title: 'Hai bé 7 và 10 tuổi đi vừa sức, mê nhất Hòn Móng Tay', body: 'Nhịp tour hợp gia đình, sáng đi bộ đồi cát Mũi Né lúc 5h mát rượi nên mấy đứa nhỏ không bị say nắng. Cano riêng ở Phú Quốc chủ động giờ giấc, anh hướng dẫn kèm bé út lặn ngắm san hô rất kiên nhẫn.' },
  { id: 'r5', name: 'Phương Anh', from: 'Biên Hòa, Đồng Nai', tour: 'thac-lieng-ai-tay-nguyen', rating: 4, date: '2026-08-30', title: 'Bãi trại sát thác nghe nước đổ cực đã', body: 'Cung này có mấy đoạn dốc đất ướt trơn nên bắt buộc mang giày gai sâu, mình đi giày chạy bộ thường bị trượt hai lần. Porter hỗ trợ kéo balo nhiệt tình, sáng cuối lên Cầu Đất uống cà phê phin ngắm mây rất đáng.' },
  { id: 'r6', name: 'Tuấn Kiệt', from: 'Ninh Kiều, Cần Thơ', tour: 'ha-giang-ma-pi-leng-nho-que', rating: 5, date: '2026-08-11', title: 'Đi bộ Vách Đá Trắng khác hẳn ngồi ô tô lướt qua', body: 'Trước đây mình từng đi Hà Giang nhưng chỉ dừng chụp ảnh ở trạm dừng chân. Lần này đi bộ 9 km đường đá vôi mới thấy Mã Pí Lèng sâu và rộng cỡ nào. Trưa xuống chèo kayak hẻm Tu Sản mỏi tay nhưng rất sướng.' },
  { id: 'r7', name: 'Ngọc Hân', from: 'Ba Đình, Hà Nội', tour: 'mu-cang-chai-mua-vang', rating: 5, date: '2026-07-26', title: 'Cung nhẹ cho người lần đầu thử đi rừng', body: 'Mình dân văn phòng ít vận động, chọn cung Mù Cang Chải vì dài 11 km chia 2 ngày. Đi đường bờ ruộng vắng người chụp hình thoải mái, tối về Tú Lệ ngâm khoáng nóng xong sáng hôm sau hết hẳn mỏi bắp chân.' },
  { id: 'r8', name: 'Đức Thịnh', from: 'Quận 3, TP.HCM', tour: 'mang-den-rung-nguyen-sinh', rating: 4, date: '2026-07-09', title: 'Rừng Măng Đen mát 19 độ, nhớ mang vớ chống vắt', body: 'Nhóm chỉ có 9 khách nên đi gọn, không phải chờ đợi. Rừng già rêu phong đi mát cả ngày nhưng trời vừa mưa đêm trước nên có vắt, may đội hậu cần phát sẵn vớ chống vắt và dầu gió cho từng người.' },
  { id: 'r9', name: 'Thanh Trúc', from: 'Vũng Tàu', tour: 'ta-xua-song-lung-khung-long', rating: 5, date: '2026-06-18', title: 'Báo trước độ khó rõ ràng, không vẽ vời', body: 'Lúc tư vấn bạn điều hành đã nói thẳng đoạn xuống dốc dễ đau gối và nhắc mang bó gối. Nhờ chuẩn bị đúng đồ nên cả chuyến đi rất nhẹ đầu, xe limousine đón đúng giờ, không phát sinh phí vặt.' },
  { id: 'r10', name: 'Hải Đăng', from: 'Đà Lạt', tour: 'phong-nha-hang-dong-hoi-an', rating: 5, date: '2026-05-30', title: 'Ghép 2 ngày Hội An cuối chuyến rất hợp lý', body: 'Sau 2 ngày lội suối chui hang ở Quảng Bình mà về Hội An tắm bồn, ăn cao lầu, đạp xe ra đồng lúa thì phục hồi sức nhanh hẳn. Cách sắp xếp lịch trình có tính toán thật sự.' },
]

export const RATING_SUMMARY = { average: 4.9, total: 2140, breakdown: [1832, 241, 48, 12, 7] }

// ---------------------------------------------------------------------------
// Câu hỏi thường gặp & trang liên hệ

export const FAQ = [
  { q: 'Chưa từng đi trekking bao giờ có tham gia được không?', a: 'Được, miễn bạn chọn đúng cung hợp sức. Các cung gắn nhãn Nhẹ nhàng (Mù Cang Chải 11 km, Tràng An – Lan Hạ, Phú Quốc – Mũi Né) phù hợp người mới. Với cung Trung bình và Thử thách (Tà Xùa 14 km, Thác Liêng Ài 18 km, Phong Nha 20 km), bạn nên đi bộ nhanh hoặc leo cầu thang 3 buổi/tuần trước chuyến đi ít nhất 2 tuần.' },
  { q: 'Tôi phải tự mang balo bao nhiêu kg khi leo núi?', a: 'Balo cá nhân bạn đeo trong ngày chỉ khoảng 3–5 kg (gồm nước uống 1,5 lít, áo khoác gió, áo mưa, đồ ăn vặt và máy ảnh). Toàn bộ lều trại, túi ngủ, thực phẩm và đồ nấu ăn đã có đội porter tỷ lệ 1:3 khuân riêng. Nếu muốn nhẹ vai hơn nữa, bạn có thể chọn thêm dịch vụ porter riêng khuân balo.' },
  { q: 'Nên đi vào tháng mấy để ít mưa và dễ săn mây?', a: 'Tà Xùa săn mây đẹp từ tháng 11 đến tháng 3; Mù Cang Chải mùa lúa chín rơi vào tháng 9–10. Tây Nguyên (Đà Lạt, Măng Đen, Thác Liêng Ài) và Phú Quốc đẹp nhất vào mùa khô tháng 11–4. Riêng Phong Nha đi đẹp nhất từ tháng 2 đến tháng 8, tránh mùa mưa lũ tháng 10–11.' },
  { q: 'Nếu sát ngày đi trời mưa bão lớn thì xử lý thế nào?', a: 'An toàn luôn đặt lên đầu. Trước ngày khởi hành 48 giờ, nếu cơ quan khí tượng cảnh báo mưa lớn, lũ quét hoặc cấm rừng/cấm biển, Chân Trời sẽ chủ động báo dời sang đợt gần nhất hoặc hoàn 100% tiền cọc, không trừ phí.' },
  { q: 'Chính sách đặt cọc và hủy tour ra sao?', a: 'Bạn chỉ cần cọc 20% để giữ suất (phần còn lại thanh toán trước ngày khởi hành 7 ngày). Báo hủy trước 15 ngày được hoàn cọc hoặc bảo lưu sang cung khác. Lưu ý: đây là website concept demo nên không thu tiền thật.' },
  { q: 'Nhóm công ty hoặc nhóm bạn muốn đi riêng ngày khác được không?', a: 'Được. Nhóm từ 6 người trở lên có thể yêu cầu mở đoàn riêng chọn ngày tự do, điều chỉnh độ dài cung đường và thực đơn ăn uống. Gửi yêu cầu ở trang Liên hệ, điều hành viên tại TP.HCM hoặc Đà Lạt sẽ phản hồi trong 1 ngày làm việc.' },
]

export const CONTACT = {
  eyebrow: 'Trao đổi với điều hành viên',
  title: 'Lên kế hoạch cung đường của bạn',
  body: 'Hỏi kỹ về độ dốc, đồ cần chuẩn bị, hoặc đặt lịch đoàn riêng cho nhóm bạn và công ty. Điều hành viên tại TP.HCM và Đà Lạt phản hồi trong 1 ngày làm việc.',
  topics: ['Hỏi về một cung đường trên web', 'Thiết kế tour riêng cho nhóm / công ty', 'Tra cứu yêu cầu đã đặt', 'Nội dung khác'] as const,
  budgets: ['Dưới 4.000.000đ', '4.000.000đ – 7.000.000đ', '7.000.000đ – 10.000.000đ', 'Trên 10.000.000đ'] as const,
}

export const COUNTRIES = [
  'TP. Hồ Chí Minh',
  'Hà Nội',
  'Đà Nẵng',
  'Đà Lạt – Lâm Đồng',
  'Cần Thơ',
  'Hải Phòng',
  'Đồng Nai',
  'Khánh Hòa',
  'Thừa Thiên Huế',
  'Bà Rịa – Vũng Tàu',
  'Việt Kiều / Nước ngoài',
  'Tỉnh thành khác',
] as const
