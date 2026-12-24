// Toàn bộ chữ, liên kết và dữ liệu mẫu của website Dentsu Creative Vietnam.

export const SITE = {
  name: 'Dentsu Creative Vietnam',
  tagline: 'Thiết kế thương hiệu, chiến dịch và sản phẩm số cho doanh nghiệp Việt',
  email: 'xinchao@dentsucreative.vn',
  phone: '028 7300 8686',
  address: ['Dentsu Creative Vietnam', 'Tầng 18, Bitexco Financial Tower', '2 Hải Triều, Quận 1, TP.HCM'],
  hours: 'Thứ 2 tới Thứ 6, 8:30–18:00',
  socials: [
    { label: 'Instagram', href: 'https://instagram.com' },
    { label: 'Behance', href: 'https://www.behance.net' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com' },
    { label: 'YouTube', href: 'https://youtube.com' },
  ],
}

export const NAV = [
  { label: 'Về chúng tôi', to: '/studio' },
  { label: 'Dịch vụ', to: '/services' },
  { label: 'Dự án', to: '/work' },
  { label: 'Khách nói gì', to: '/#testimony' },
]
export const MENU = [
  { label: 'Trang chủ', to: '/' },
  { label: 'Dự án', to: '/work' },
  { label: 'Dịch vụ', to: '/services' },
  { label: 'Xưởng sáng tạo', to: '/studio' },
  { label: 'Tuyển dụng', to: '/careers' },
  { label: 'Bắt đầu dự án', to: '/contact' },
]

export const IMAGES = {
  aurora: { src: '/images/aurora.webp', alt: 'Các khối 3D mờ màu bạc hà, đào và tím nhạt trên nền sáng' },
  fold: { src: '/images/fold.webp', alt: 'Hình khối ép trên giấy cotton kem cạnh chồng bìa sách in mảng màu' },
  halcyon: { src: '/images/halcyon.webp', alt: 'Sảnh khách sạn yên tĩnh với quầy lễ tân đá travertine cong và đèn gián tiếp ấm' },
  kite: { src: '/images/kite.webp', alt: 'Áo khoác kỹ thuật màu cam treo trên tường xanh dưới nắng gắt' },
  meridian: { src: '/images/meridian.webp', alt: 'Hai chiếc điện thoại hiển thị ứng dụng ngân hàng trên nền xanh cobalt' },
  nocturne: { src: '/images/nocturne.webp', alt: 'Chất lỏng tím, hồng và xanh ngọc xoáy trên nền đen' },
  portrait: { src: '/images/portrait.webp', alt: 'Bàn làm việc studio với bản in, mẫu màu và bảng moodboard trong nắng sớm' },
  ostra: { src: '/images/ostra.webp', alt: 'Bình gốm và chén đặt trên vải lanh trong nắng sớm ấm' },
  glass: { src: '/images/glass.webp', alt: 'Bình thủy tinh trong và ly đổ bóng xuống mặt xám nhạt' },
  lookbook: { src: '/images/lookbook.webp', alt: 'Ghế gỗ kê tấm chăn gấp cạnh đèn giấy trong phòng sáng' },
  holoKnot: { src: '/images/holo/knot.webp', alt: '' },
  holoSphere: { src: '/images/holo/sphere.webp', alt: '' },
  holoCloud: { src: '/images/holo/cloud.webp', alt: '' },
  holoScissors: { src: '/images/holo/scissors.webp', alt: '' },
  holoStar: { src: '/images/holo/star.webp', alt: '' },
  holoPrism: { src: '/images/holo/prism.webp', alt: '' },
} as const satisfies Record<string, { src: string; alt: string }>
export type ImageKey = keyof typeof IMAGES

export const HOME = {
  stats: [
    { value: 300, label: ['Dự án', 'đã làm'] },
    { value: 200, label: ['Ra mắt', 'sản phẩm'] },
    { value: 100, label: ['Startup', 'gọi vốn xong'] },
  ],
  captionTop: 'Thiết kế nhận diện, chiến dịch và web cho thương hiệu dẫn đầu',
  captionBottom: 'Những nhà thiết kế đưa ý tưởng của bạn thành hình ảnh có sức nặng',
  headline: ['Ý tưởng', 'không', 'giới hạn'],
  reachOut: 'Liên hệ',
  servicesTitle: ['Xem các', 'dịch vụ'],
  manifestoTitle: ['Thiết kế sắc nét', 'bám sát', 'tăng trưởng'],
  manifesto:
    'Tại Dentsu Creative Vietnam, đội ngũ thiết kế và chiến lược đi từ dữ liệu khách hàng thật tại Việt Nam để dựng hệ nhận diện, sản phẩm số và chiến dịch bán hàng đo được hiệu quả.',
  approachTitle: ['Cách chúng tôi', 'làm việc'],
  workTitle: ['Dự án', 'tiêu biểu'],
  testimonyTitle: ['Khách hàng', 'nói gì'],
  clientsLabel: 'Đồng hành cùng các đội ở',
  cta: { title: ['Có dự án', 'trong đầu?'], body: 'Kể chúng tôi nghe bạn đang làm gì. Mọi đề bài được trả lời trong hai ngày làm việc.', action: 'Bắt đầu dự án' },
}

export const CLIENTS = ['Aurora Labs', 'Nhà xuất bản Gấp', 'Halcyon Hotels', 'Kite Outdoor', 'Meridian Bank', 'Nocturne', 'Ostra Home', 'Parallel', 'Sundial', 'Vantage']

export type Service = {
  slug: string
  title: string
  short: string
  art: HoloKind
  intro: string
  deliverables: string[]
}
export type HoloKind = 'knot' | 'sphere' | 'cloud' | 'scissors' | 'star' | 'prism'

export const SERVICES: Service[] = [
  {
    slug: 'brand-identity',
    title: 'Xây dựng nhận diện thương hiệu',
    short: 'Tạo nhận diện thương hiệu riêng và đáng nhớ',
    art: 'star',
    intro: 'Tên gọi, dấu hiệu, chữ và hệ màu đứng vững từ favicon tới bảng hiệu mặt tiền, kèm bộ hướng dẫn mà đội của bạn thật sự mở ra đọc.',
    deliverables: ['Chiến lược và định vị thương hiệu', 'Logo và chữ hiệu', 'Hệ chữ, màu và hình ảnh', 'Bộ hướng dẫn thương hiệu', 'Bộ công cụ ra mắt'],
  },
  {
    slug: 'web-mobile',
    title: 'Thiết kế web & ứng dụng di động',
    short: 'Tạo sản phẩm số riêng và đáng nhớ',
    art: 'cloud',
    intro: 'Website tiếp thị, ứng dụng và hệ thống thiết kế làm để chạy nhanh: hiển thị tốt mọi màn hình, dễ tiếp cận, bàn giao thành thành phần mà kỹ sư có thể đưa lên ngay.',
    deliverables: ['Website tiếp thị', 'Ứng dụng iOS và Android', 'Hệ thống thiết kế', 'Bản mẫu thử', 'Bàn giao cho đội phát triển'],
  },
  {
    slug: 'ux-ui',
    title: 'Thiết kế UX/UI',
    short: 'Trải nghiệm dễ hiểu và dễ chịu cho người dùng',
    art: 'prism',
    intro: 'Nghiên cứu, luồng và giao diện làm cho sản phẩm phức tạp thành dễ hiểu. Chúng tôi thử với người dùng thật trước khi chốt từng chi tiết.',
    deliverables: ['Nghiên cứu người dùng', 'Kiến trúc thông tin', 'Khung dây và luồng', 'Thiết kế giao diện', 'Kiểm thử khả dụng'],
  },
  {
    slug: 'motion-3d',
    title: 'Chuyển động & 3D',
    short: 'Đưa thương hiệu vào chuyển động và chiều sâu',
    art: 'sphere',
    intro: 'Chuyển động logo, ảnh dựng sản phẩm và phim chiến dịch. Những vật thể ánh kim trên website này là phong cách của xưởng; thương hiệu của bạn sẽ có chất riêng.',
    deliverables: ['Chuyển động logo và giao diện', 'Ảnh dựng sản phẩm 3D', 'Phim chiến dịch', 'Bộ nội dung mạng xã hội'],
  },
  {
    slug: 'campaigns',
    title: 'Chiến dịch & nội dung',
    short: 'Ra mắt ý tưởng để người ta nhắc tới',
    art: 'knot',
    intro: 'Chiến dịch ra mắt trên biển ngoài trời, mạng xã hội và phim, từ ý tưởng đầu tới đủ kích cỡ tài nguyên cuối.',
    deliverables: ['Ý tưởng chiến dịch', 'Chỉ đạo nghệ thuật', 'Biển ngoài trời và ấn phẩm in', 'Nội dung mạng xã hội và quảng cáo'],
  },
]

export const APPROACH = [
  { title: 'Chỉ đạo sáng tạo', body: 'Một người dẫn cấp cao giữ ý tưởng từ buổi làm việc đầu tới tệp cuối cùng.', art: 'knot' as HoloKind, tone: 'violet' as const },
  { title: 'Thiết kế riêng', body: 'Không có mẫu dựng sẵn. Mọi hệ thống đều cắt may cho đúng thương hiệu và đội ngũ của bạn.', art: 'scissors' as HoloKind, tone: 'white' as const },
  { title: 'Lặp nhanh', body: 'Duyệt hằng tuần, bản mẫu thử chạy được, quyết định ngay trong phòng.', art: 'star' as HoloKind, tone: 'white' as const },
  { title: 'Ra mắt có đo lường', body: 'Chốt chỉ số quan trọng từ trước khi ra mắt và báo cáo lại sau đó.', art: 'sphere' as HoloKind, tone: 'night' as const },
]

export const PROCESS = [
  { step: '01', title: 'Tìm hiểu', body: 'Làm việc nhóm, phỏng vấn và soát lại những gì bạn đang có. Xong buổi này là một trang đề bài ngắn ai cũng đồng ý.' },
  { step: '02', title: 'Xác định', body: 'Chiến lược, định vị và hai tới ba hướng sáng tạo, mỗi hướng lập luận bằng lời thường.' },
  { step: '03', title: 'Thiết kế', body: 'Một hướng được làm chi tiết, duyệt hằng tuần, thử với người dùng thật và nội dung thật.' },
  { step: '04', title: 'Bàn giao', body: 'Tệp, thành phần, hướng dẫn và kế hoạch ra mắt, kèm 30 ngày hỗ trợ sau khi chạy chính thức.' },
]

export const ENGAGEMENTS = [
  { name: 'Sprint', price: 'Từ 90 triệu', length: '2–3 tuần', body: 'Một đợt làm gọn: làm mới logo, trang đích hoặc ý tưởng sản phẩm.', points: ['Một lĩnh vực', 'Hai vòng duyệt', 'Tệp cuối và bàn giao'] },
  { name: 'Dự án', price: 'Từ 280 triệu', length: '6–12 tuần', body: 'Một bộ nhận diện hoặc thiết kế sản phẩm đầy đủ, từ chiến lược tới ra mắt.', points: ['Chiến lược và hướng sáng tạo', 'Duyệt hằng tuần', 'Hướng dẫn thương hiệu hoặc hệ thống thiết kế', '30 ngày hỗ trợ ra mắt'], featured: true },
  { name: 'Đồng hành', price: 'Từ 80 triệu/tháng', length: 'Dài hạn', body: 'Một đội riêng làm như xưởng sáng tạo nội bộ của bạn.', points: ['Đặt trước năng lực đội', 'Lên kế hoạch hằng tháng', 'Ưu tiên tiến độ'] },
]

export const FAQ = [
  { q: 'Bao lâu thì bắt đầu được?', a: 'Thường ba tới năm tuần sau khi ký đề bài. Gói Sprint đôi khi nhận được ngay tuần sau.' },
  { q: 'Có làm với startup không?', a: 'Có. Khoảng một phần ba khách là công ty từ hạt giống tới vòng A. Chúng tôi đã giúp hơn trăm startup gọi vốn với thương hiệu hoặc sản phẩm mới.' },
  { q: 'Tôi sẽ làm việc trực tiếp với ai?', a: 'Một giám đốc sáng tạo dẫn mỗi dự án cùng hai tới bốn nhà thiết kế. Bạn gặp cả đội ở buổi khởi động và trao đổi trực tiếp.' },
  { q: 'Có làm website không?', a: 'Chúng tôi thiết kế và bàn giao thành thành phần sẵn sàng chạy. Phần lập trình chúng tôi hợp tác với hai studio phát triển tin cậy, hoặc làm cùng kỹ sư của bạn.' },
  { q: 'Văn phòng ở đâu?', a: 'Ở TP.HCM, khách hàng khắp Việt Nam và khu vực. Phần lớn công việc làm từ xa; buổi làm việc nhóm có thể tổ chức ở chỗ nào bạn thấy tiện.' },
]
export type Project = {
  slug: string
  client: string
  title: string
  year: number
  disciplines: string[]
  cover: ImageKey
  gallery: ImageKey[]
  summary: string
  challenge: string
  approach: string
  results: { value: string; label: string }[]
  quote?: { text: string; name: string; role: string }
  accent: string
}

export const DISCIPLINES = ['Thương hiệu', 'Kỹ thuật số', 'Chuyển động', 'Chiến dịch'] as const

export const PROJECTS: Project[] = [
  {
    slug: 'aurora-labs',
    client: 'Aurora Labs',
    title: 'Nhận diện mềm mại cho phòng thí nghiệm vật liệu',
    year: 2026,
    disciplines: ['Thương hiệu', 'Chuyển động'],
    cover: 'aurora',
    gallery: ['aurora', 'nocturne', 'glass'],
    summary: 'Aurora làm polymer sinh học trong mờ. Chúng tôi dựng một thương hiệu trông như chính vật liệu: mềm, nhiều lớp và khó nắm bắt.',
    challenge: 'Aurora có công nghệ tốt nhưng website và tài liệu gọi vốn trông như một phòng thí nghiệm đại học. Nhà đầu tư không nhớ tên sau buổi gặp.',
    approach: 'Chúng tôi xây hệ màu chuyển sắc lấy từ chính mẫu vật liệu, bộ chữ rõ và một nguyên tắc trình bày: luôn để vật liệu làm nhân vật chính. Logo chuyển động thành một khối trong mờ khi đặt cạnh tiêu đề.',
    results: [
      { value: '3 tuần', label: 'Từ đề bài tới bộ nhận diện' },
      { value: '2,4 lần', label: 'Lượt truy cập trang tuyển dụng' },
      { value: '9/10', label: 'Nhà đầu tư nhớ tên sau buổi gặp' },
    ],
    quote: { text: 'Họ cho khoa học của chúng tôi một khuôn mặt. Cuộc họp gọi vốn mở đầu bằng thương hiệu thay vì bằng thông số.', name: 'TS. Nguyễn Thanh Hà', role: 'Nhà sáng lập, Aurora Labs' },
    accent: '#b7a6f5',
  },
  {
    slug: 'meridian',
    client: 'Meridian Bank',
    title: 'Ứng dụng ngân hàng cho người lần đầu dùng dịch vụ số',
    year: 2026,
    disciplines: ['Kỹ thuật số'],
    cover: 'meridian',
    gallery: ['meridian', 'glass', 'portrait'],
    summary: 'Thiết kế lại luồng chuyển tiền và mở tài khoản cho ứng dụng ngân hàng số, đặt người dùng lớn tuổi làm trung tâm.',
    challenge: 'Nửa số người dùng mới bỏ ngang khi mở tài khoản. Chữ nhỏ, nhiều bước và thông báo lỗi không nói rõ cần làm gì.',
    approach: 'Chúng tôi ngồi xem dữ liệu 40 buổi thử với khách hàng lớn tuổi, rút luồng mở tài khoản từ 11 bước xuống 5, viết lại toàn bộ thông báo lỗi bằng câu người thật nói và dựng bộ thành phần để đội phía ngân hàng tự ghép tiếp.',
    results: [
      { value: '−46%', label: 'Tỉ lệ bỏ ngang khi mở tài khoản' },
      { value: '11 → 5', label: 'Số bước mở tài khoản' },
      { value: '4,6/5', label: 'Điểm hài lòng trên cửa hàng ứng dụng' },
    ],
    quote: { text: 'Họ ngồi với kỹ sư chúng tôi mỗi tuần. Bàn giao không phải một khoảnh khắc mà là cả dự án.', name: 'Trần Minh Đức', role: 'Phó tổng giám đốc sản phẩm, Meridian Bank' },
    accent: '#2b4bd6',
  },
  {
    slug: 'kite-outdoor',
    client: 'Kite Outdoor',
    title: 'Chiến dịch mùa xuân cho áo khoác dã ngoại Việt',
    year: 2025,
    disciplines: ['Chiến dịch', 'Chuyển động'],
    cover: 'kite',
    gallery: ['kite', 'nocturne', 'aurora'],
    summary: 'Một chiến dịch ngoài trời kể chuyện đi bụi quanh Việt Nam bằng hình ảnh gắt nắng và chữ lớn.',
    challenge: 'Kite muốn bán áo khoác cho người thành thị đi cắm trại cuối tuần, nhưng hình ảnh cũ chỉ có núi tuyết châu Âu, khách Việt không thấy mình trong đó.',
    approach: 'Chúng tôi đổi toàn bộ hình ảnh sang đất đỏ Tây Nguyên, mưa rừng Bạch Mã và cung đường Hà Giang, giữ khẩu hiệu ngắn và in khổ lớn trên xe buýt, bến tàu, kèm phim dọc cho mạng xã hội.',
    results: [
      { value: '+38%', label: 'Doanh thu mùa xuân so với năm trước' },
      { value: '6,2 triệu', label: 'Lượt xem phim chiến dịch' },
      { value: '42', label: 'Điểm bán hết hàng trong ba tuần' },
    ],
    quote: { text: 'Đề bài táo bạo nhất chúng tôi từng viết, và họ làm nó trông thật hiển nhiên. Mùa xuân bán tốt nhất lịch sử công ty.', name: 'Nguyễn Thu Trà', role: 'Giám đốc thương hiệu, Kite Outdoor' },
    accent: '#f26b2a',
  },
  {
    slug: 'halcyon',
    client: 'Halcyon Hotels',
    title: 'Một gia đình thương hiệu cho bảy khu nghỉ dưỡng',
    year: 2025,
    disciplines: ['Thương hiệu', 'Kỹ thuật số'],
    cover: 'halcyon',
    gallery: ['halcyon', 'ostra', 'lookbook'],
    summary: 'Bộ nhận diện chung cho bảy khu nghỉ dưỡng ven biển, mỗi nơi vẫn giữ được nét riêng.',
    challenge: 'Bảy khu nghỉ mua lại từ nhiều chủ cũ, mỗi nơi một logo, một kiểu đặt phòng, một giọng khác nhau. Khách trung thành không biết chúng cùng nhà.',
    approach: 'Chúng tôi làm một hệ thống mẹ: một dấu hiệu chung, một bộ chữ và sáu mẫu màu theo vùng địa lý, rồi thiết kế lại trang đặt phòng dùng chung cho cả bảy. Mỗi khu giữ ảnh và câu chuyện của mình.',
    results: [
      { value: '7 → 1', label: 'Hệ thống đặt phòng chung' },
      { value: '+27%', label: 'Đặt phòng trực tiếp' },
      { value: '−35%', label: 'Chi phí in ấn mỗi năm' },
    ],
    quote: { text: 'Bình tĩnh, chính xác và rất nhanh. Bảy khách sạn cuối cùng trông như một gia đình.', name: 'Đỗ Hải Nam', role: 'Tổng giám đốc, Halcyon Hotels' },
    accent: '#c7a26b',
  },
  {
    slug: 'fold-press',
    client: 'Nhà xuất bản Gấp',
    title: 'Hệ chữ và bìa sách cho nhà xuất bản độc lập',
    year: 2024,
    disciplines: ['Thương hiệu'],
    cover: 'fold',
    gallery: ['fold', 'glass', 'ostra'],
    summary: 'Nhận diện và bộ chữ riêng cho nhà xuất bản sách nghệ thuật, từ bìa sách tới hội chợ sách.',
    challenge: 'Gấp làm sách nghệ thuật đẹp nhưng bán ra như sách giáo trình: bìa mỗi cuốn một kiểu, không có thứ gì giữ chúng thành một danh mục.',
    approach: 'Chúng tôi đặt riêng một bộ chữ có dấu tiếng Việt đầy đủ và dựng công thức bìa: một lưới cố định, tác phẩm nghệ sĩ làm chính, chữ nhỏ và kiên nhẫn. Logo là một nếp gấp giấy làm từ hình học đơn giản.',
    results: [
      { value: '60+', label: 'Bìa sách theo hệ thống mới' },
      { value: '+52%', label: 'Doanh thu bán lẻ' },
      { value: '2', label: 'Giải thưởng thiết kế sách' },
    ],
    accent: '#e4d7b8',
  },
  {
    slug: 'ostra-home',
    client: 'Ostra Home',
    title: 'Thương hiệu gốm gia dụng mềm mại cho bàn ăn Việt',
    year: 2024,
    disciplines: ['Thương hiệu', 'Kỹ thuật số'],
    cover: 'ostra',
    gallery: ['ostra', 'lookbook', 'glass'],
    summary: 'Nhận diện và trang thương mại điện tử cho xưởng gốm gia dụng ở Bát Tràng.',
    challenge: 'Xưởng gia đình ba đời làm gốm tốt nhưng chỉ bán qua sạp chợ và mạng xã hội, giá thấp và khách không biết tới xưởng.',
    approach: 'Chúng tôi giữ tên cũ, làm lại dấu hiệu và chọn bảng màu từ men tro thật của xưởng. Trang bán hàng kể quy trình nung và có ảnh chụp trên bàn ăn thật của người Việt, không phải bàn trắng studio.',
    results: [
      { value: '×2,1', label: 'Giá bán trung bình mỗi sản phẩm' },
      { value: '+64%', label: 'Đơn hàng trực tuyến' },
      { value: '3', label: 'Cửa hàng khách sạn ký hợp đồng' },
    ],
    accent: '#d8c3a5',
  },
]

export const TESTIMONIALS = [
  { quote: 'Họ cho khoa học của chúng tôi một khuôn mặt. Cuộc họp gọi vốn mở đầu bằng thương hiệu thay vì bằng thông số.', name: 'TS. Nguyễn Thanh Hà', role: 'Nhà sáng lập, Aurora Labs', project: 'aurora-labs' },
  { quote: 'Họ ngồi với kỹ sư chúng tôi mỗi tuần. Bàn giao không phải một khoảnh khắc mà là cả dự án.', name: 'Trần Minh Đức', role: 'Phó tổng giám đốc sản phẩm, Meridian Bank', project: 'meridian' },
  { quote: 'Đề bài táo bạo nhất chúng tôi từng viết, và họ làm nó trông thật hiển nhiên. Mùa xuân bán tốt nhất lịch sử công ty.', name: 'Nguyễn Thu Trà', role: 'Giám đốc thương hiệu, Kite Outdoor', project: 'kite-outdoor' },
  { quote: 'Bình tĩnh, chính xác và rất nhanh. Bảy khách sạn cuối cùng trông như một gia đình.', name: 'Đỗ Hải Nam', role: 'Tổng giám đốc, Halcyon Hotels', project: 'halcyon' },
]

export const STUDIO = {
  title: ['Độc lập', 'từ khi thành lập'],
  intro: 'Dentsu Creative Vietnam là một xưởng sáng tạo 24 người tại TP.HCM: thiết kế, chiến lược và chuyển động. Chúng tôi làm việc như một studio độc lập nhưng tựa vào mạng lưới toàn cầu của Dentsu để đưa thương hiệu Việt ra khu vực.',
  stats: [
    { value: 24, label: 'Người trong xưởng' },
    { value: 11, label: 'Năm hoạt động' },
    { value: 38, label: 'Giải thưởng thiết kế' },
    { value: 17, label: 'Thị trường phục vụ' },
  ],
  values: [
    { title: 'Táo bạo mặc định', body: 'Phương án an toàn lúc nào cũng có sẵn. Chúng tôi bắt đầu từ phương án dũng cảm rồi tự tìm đường quay lại nếu cần.' },
    { title: 'Nhóm nhỏ toàn người làm lâu năm', body: 'Không có tháp người mới. Người bạn gặp ở buổi chào hàng chính là người thiết kế dự án của bạn.' },
    { title: 'Mở toàn bộ tệp', body: 'Bạn sở hữu mọi thứ: tệp gốc, font chúng tôi đặt riêng, mã nguồn. Không giữ khách bằng cách khoá cửa.' },
  ],
  team: [
    { name: 'Nguyễn Thu Hà', role: 'Nhà sáng lập, Giám đốc sáng tạo' },
    { name: 'Trần Quốc Đạt', role: 'Giám đốc thiết kế số' },
    { name: 'Lê Minh Thư', role: 'Trưởng bộ phận chiến lược' },
    { name: 'Phạm Gia Bảo', role: 'Trưởng nhóm 3D & chuyển động' },
    { name: 'Đặng Hoài Nam', role: 'Nhà thiết kế thương hiệu cấp cao' },
    { name: 'Vũ Thùy Linh', role: 'Quản lý xưởng' },
  ],
  awards: [
    { year: 2026, name: 'D&AD', note: 'Wood Pencil, Thương hiệu — Aurora Labs' },
    { year: 2025, name: 'Awwwards', note: 'Site of the Day — Halcyon Hotels' },
    { year: 2025, name: 'ADC Germany', note: 'Gold, Chiến dịch — Kite Outdoor' },
    { year: 2024, name: 'Type Directors Club', note: 'Certificate of Excellence — Nhà xuất bản Gấp' },
  ],
}

export type Role = {
  slug: string
  title: string
  team: string
  location: string
  type: string
  summary: string
  responsibilities: string[]
  requirements: string[]
}

export const CAREERS = {
  title: ['Làm cùng', 'chúng tôi'],
  intro: 'Chúng tôi tuyển ít và kỹ. Nếu bạn coi trọng tay nghề và thích làm trong nhóm nhỏ toàn người có kinh nghiệm, hãy gửi tác phẩm cho chúng tôi xem.',
  perks: [
    { title: 'Làm việc linh hoạt thứ Sáu', body: 'Thứ Sáu làm từ xa hoặc kết thúc lúc 15h30 sau khi xong mốc bàn giao tuần.' },
    { title: 'Ngân sách học 36 triệu mỗi năm', body: 'Khoá học, sách, hội thảo hay workshop thiết kế chữ. Bạn chọn.' },
    { title: 'Linh hoạt, ưu tiên TP.HCM', body: 'Ba ngày ở xưởng, hai ngày làm ở nơi bạn thấy hiệu quả nhất.' },
    { title: 'Dự án riêng của bạn', body: 'Mỗi tháng một thứ 6 dành cho việc tự làm, trình bày ở buổi góp ý của xưởng.' },
  ],
}

export const ROLES: Role[] = [
  {
    slug: 'senior-brand-designer',
    title: 'Nhà thiết kế thương hiệu cấp cao',
    team: 'Thương hiệu',
    location: 'TP.HCM, kết hợp ở xưởng',
    type: 'Toàn thời gian',
    summary: 'Dẫn dắt dự án nhận diện từ hướng đầu tiên tới hướng dẫn cuối, làm trực tiếp với khách hàng và giám đốc sáng tạo.',
    responsibilities: ['Xây hướng sáng tạo và lập luận cho hướng đó', 'Dựng hệ chữ, màu và hình ảnh', 'Trình bày với khách và điều hành buổi duyệt', 'Kèm hai nhà thiết kế mức trung'],
    requirements: ['Từ sáu năm làm thiết kế thương hiệu', 'Hồ sơ có những nhận diện bạn từng dẫn dắt', 'Xếp chữ rất tốt', 'Tiếng Anh làm việc được'],
  },
  {
    slug: 'product-designer',
    title: 'Nhà thiết kế sản phẩm',
    team: 'Kỹ thuật số',
    location: 'TP.HCM hoặc làm từ xa trong nước',
    type: 'Toàn thời gian',
    summary: 'Thiết kế ứng dụng và hệ thống thiết kế cho khách như Meridian Bank, từ nghiên cứu tới bàn giao cho đội phát triển.',
    responsibilities: ['Lên kế hoạch và chạy kiểm thử khả dụng', 'Thiết kế luồng, giao diện và bản mẫu thử', 'Dựng và ghi tài liệu thành phần', 'Làm cùng đội kỹ sư của khách'],
    requirements: ['Từ ba năm làm thiết kế sản phẩm', 'Thành thạo biến và bố cục tự động trong Figma', 'Đọc được mã giao diện cơ bản', 'Viết rõ ràng'],
  },
  {
    slug: '3d-motion-designer',
    title: 'Nhà thiết kế 3D & chuyển động',
    team: 'Chuyển động',
    location: 'TP.HCM, kết hợp ở xưởng',
    type: 'Toàn thời gian',
    summary: 'Làm những vật thể ánh kim, ảnh dựng sản phẩm và chuyển động logo mà khách hàng của chúng tôi được biết tới.',
    responsibilities: ['Dựng hình, chiếu sáng và render bằng Blender hoặc Cinema 4D', 'Làm chuyển động logo và giao diện', 'Sản xuất phim chiến dịch', 'Xây bộ tài nguyên dùng lại được'],
    requirements: ['Showreel thể hiện gu và độ rộng tay nghề', 'Chiếu sáng và vật liệu tốt', 'After Effects và một công cụ 3D', 'Biết dựng thời gian thực là lợi thế'],
  },
  {
    slug: 'new-business-lead',
    title: 'Trưởng phát triển khách hàng mới',
    team: 'Xưởng',
    location: 'TP.HCM',
    type: 'Toàn thời gian',
    summary: 'Tìm và chốt những dự án chúng tôi muốn gắn tên mình, chăm sóc khách từ cuộc gọi đầu tới đề bài đã ký.',
    responsibilities: ['Sàng lọc đề bài gửi tới', 'Viết đề xuất và dự toán', 'Lên kế hoạch nguồn việc cùng nhà sáng lập', 'Đại diện xưởng tại sự kiện ngành'],
    requirements: ['Từ bốn năm phát triển kinh doanh ở agency', 'Yêu thiết kế và nói về nó được', 'Ngăn nắp, bình tĩnh với hạn giao'],
  },
]

export const CONTACT = {
  title: ['Bắt đầu', 'dự án'],
  intro: 'Ba bước ngắn. Mọi đề bài chúng tôi tự đọc và trả lời trong hai ngày làm việc.',
  budgets: ['Dưới 100 triệu', '100 – 250 triệu', '250 – 500 triệu', 'Trên 500 triệu'] as const,
  timelines: ['Càng sớm càng tốt', 'Trong 1–3 tháng', 'Trong 3–6 tháng', 'Mới tìm hiểu'] as const,
  services: ['Nhận diện thương hiệu', 'Web & ứng dụng', 'UX/UI', 'Chuyển động & 3D', 'Chiến dịch'] as const,
  steps: ['Bạn cần gì', 'Ngân sách và thời gian', 'Về bạn'],
}

export const FOOTER = {
  newsletter: { title: 'Ghi chép xưởng', body: 'Mỗi tháng một email: dự án mới, vị trí đang tuyển, không gì khác.' },
  legal: `© ${new Date().getFullYear()} Dentsu Creative Vietnam · Website Concept Demo · Đề xuất giao diện nâng cấp trình diễn cho Dentsu Creative Vietnam`,
}
