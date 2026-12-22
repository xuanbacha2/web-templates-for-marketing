// Toàn bộ nội dung và dữ liệu mẫu của Mùa Yêu Wedding & Events.
import { IMAGES, type ImageKey } from './lib/images'

export const BRAND = {
  name: 'Mùa Yêu Wedding & Events',
  shortName: 'Mùa Yêu',
  tagline: 'Tổ chức tiệc cưới trọn gói — TP.HCM · Đà Lạt · Phú Quốc',
  email: 'lienhe@muayeu.demo.vn',
  phone: '0909 882 410',
  studio: '42 Xuân Thủy, Thảo Điền, TP. Thủ Đức, TP.HCM',
  hours: 'Thứ Ba đến Thứ Bảy, 10:00 – 18:00',
}

export const NAV = [
  { label: 'Trang chủ', to: '/' },
  { label: 'Dịch vụ', to: '/services' },
  { label: 'Đám cưới', to: '/weddings' },
  { label: 'Địa điểm', to: '/venues' },
]

export const MENU = [
  { label: 'Trang chủ', to: '/', note: 'Giới thiệu nhanh về Mùa Yêu' },
  { label: 'Dịch vụ & gói cưới', to: '/services', note: 'Phạm vi công việc và bảng phí minh bạch' },
  { label: 'Đám cưới đã tổ chức', to: '/weddings', note: 'Chuyện thật từ các cặp đôi tại TP.HCM, Đà Lạt, Phú Quốc' },
  { label: 'Tìm địa điểm cưới', to: '/venues', note: 'Sân vườn, đồi thông, bãi biển và sảnh tiệc chọn lọc' },
  { label: 'Công cụ lập kế hoạch', to: '/planning', note: 'Ngân sách VNĐ, khách mời RSVP và checklist cưới Việt' },
  { label: 'Về đội ngũ', to: '/about', note: 'Con người đứng sau lịch trình và lời nhận xét thật' },
  { label: 'Đặt lịch tư vấn', to: '/consultation', note: '45 phút trò chuyện miễn phí qua video hoặc tại Thảo Điền' },
]

export const HERO = {
  title: ['Ngày Cưới', 'Thong Thả', 'Trọn Vẹn'],
  body: 'Chúng tôi lo lịch trình từ 5 giờ sáng lễ gia tiên tới lúc khách ra về sau tiệc tối, chốt rõ từng đầu mục chi phí và phương án dự phòng thời tiết, để hai bạn thật sự có mặt bên người thân.',
  cta: 'Đặt lịch tư vấn',
  image: 'heroBride' as ImageKey,
  imageAlt: 'Cô dâu mỉm cười trong khăn voan màu xanh dịu, tay cầm bó hoa cúc họa mi tươi',
}

export const INTRO = {
  title: 'Tổ chức tiệc cưới bằng sự bình tĩnh và tính toán kỹ',
  cards: [
    {
      icon: 'award' as const,
      title: 'Điều phối có nghề',
      body: 'Đội ngũ trực tiếp đứng hiện trường hơn 140 tiệc ngoài trời và khách sạn. Tách rõ giờ lễ gia tiên sáng và tiệc tối để cô dâu chú rể cùng ông bà có 3 tiếng nghỉ ngơi, không chạy sô kiệt sức.',
    },
    {
      icon: 'palette' as const,
      title: 'Thiết kế vừa vặn với hai bạn',
      body: 'Mỗi không gian đều bắt đầu từ ánh sáng thực tế, lối đi rước dâu và sở thích của hai bên gia đình. Hoa theo mùa, bảng màu dịu mắt và không dùng mẫu rập khuôn từ tiệc tuần trước.',
    },
  ],
  stats: [
    { value: 10, suffix: '+', label: 'Năm làm nghề tại Việt Nam' },
    { value: 140, suffix: '+', label: 'Tiệc cưới đã điều phối' },
  ],
}

export type ServiceId = 'planning' | 'decor' | 'photo' | 'venue' | 'food' | 'styling'

export const SERVICES: Array<{ id: ServiceId; name: string; image: ImageKey; summary: string; includes: string[] }> = [
  {
    id: 'planning',
    name: 'Lập kế hoạch & điều phối',
    image: 'bouquetHand',
    summary: 'Một planner chính theo sát từ buổi gặp đầu tiên đến cuối tiệc: ngân sách, hợp đồng nhà cung cấp, kịch bản giờ gia tiên và tiệc tối.',
    includes: [
      'Rà soát ngân sách và thứ tự ưu tiên cùng hai gia đình',
      'Đề xuất nhà cung cấp phù hợp gu và đối chiếu báo giá gốc',
      'Lập kịch bản chi tiết từng khung giờ và sơ đồ bàn tiệc',
      'Nhóm điều phối hiện trường tối thiểu 2 người suốt ngày cưới',
    ],
  },
  {
    id: 'decor',
    name: 'Hoa tươi & trang trí',
    image: 'vVineyard',
    summary: 'Lên phối cảnh bàn tiệc, cổng hoa, bàn gallery và hệ thống ánh sáng vàng ấm cho tiệc ngoài trời lẫn sảnh khách sạn.',
    includes: [
      'Bảng ý tưởng màu sắc và dựng bàn mẫu thử thực tế',
      'Cắm hoa tươi theo mùa tại Đà Lạt hoặc hoa nhập chọn lọc',
      'Bàn ghế, khăn trải vải lanh, ly nến và bảng tên khách',
      'Phương án ánh sáng chiều tối và lều trong suốt tránh mưa',
    ],
  },
  {
    id: 'photo',
    name: 'Ảnh phóng sự & phim cưới',
    image: 'wEmbrace',
    summary: 'Kết nối đúng ekip chụp pre-wedding và phóng sự ngày cưới hợp gu tự nhiên, kèm danh sách khoảnh khắc cần giữ lại với hai họ.',
    includes: [
      'Chọn lọc 3 ekip ảnh/phim đúng phong cách và mức ngân sách',
      'Danh sách chụp ảnh gia đình hai bên rõ ràng, không sót ai',
      'Canh khung giờ nắng chiều 16:30 cho bộ ảnh cặp đôi',
      'Nhận trước 30 ảnh chỉnh màu trong vòng 48 giờ sau tiệc',
    ],
  },
  {
    id: 'venue',
    name: 'Khảo sát địa điểm',
    image: 'vGarden',
    summary: 'Đi xem trực tiếp bãi cỏ, biệt thự đồi thông hay sảnh tiệc, kiểm tra nguồn điện, bãi đỗ xe 45 chỗ, giờ giới nghiêm âm thanh và kế hoạch mưa.',
    includes: [
      'Đi khảo sát thực tế tối đa 5 địa điểm cùng hai bạn',
      'Đọc kỹ điều khoản phụ thu, giờ dựng rạp và phí mang đồ uống ngoài',
      'Lên sẵn phương án chuyển tiệc vào nhà kính khi trời đổ mưa',
      'Lịch điều phối xe tải giao hoa, âm thanh và bếp tiệc',
    ],
  },
  {
    id: 'food',
    name: 'Thực đơn & tiệc đãi khách',
    image: 'vLoft',
    summary: 'Sắp xếp thử món, cân bằng khẩu vị người lớn tuổi và bạn trẻ, tính đủ rượu vang, bia, trà bánh đón khách và suất ăn chay riêng.',
    includes: [
      'Tổ chức 2 buổi thử món trước khi chốt thực đơn chính thức',
      'Ghi nhận riêng khách ăn chay, dị ứng hải sản và suất trẻ em',
      'Quầy trà bánh teabreak đón khách lúc 17:00 tránh để khách đói',
      'Tính định lượng đồ uống theo giờ tiệc, không lãng phí',
    ],
  },
  {
    id: 'styling',
    name: 'Trang phục & làm đẹp',
    image: 'wWindow',
    summary: 'Đặt lịch thử áo dài gia tiên, váy cưới, vest chú rể và buổi trang điểm thử, kèm túi đồ dự phòng luôn có mặt bên cạnh cô dâu.',
    includes: [
      'Đặt lịch thử váy và áo dài cưới tại các nhà may phù hợp dáng',
      'Sắp xếp buổi trang điểm, làm tóc thử cho cả sáng và tối',
      'Phối tông trang phục cho đội bưng quả và bố mẹ hai bên',
      'Túi dự phòng kim chỉ, bàn ủi hơi nước, băng cá nhân ngày cưới',
    ],
  },
]

export const MARQUEE = 'Chúng tôi lo từng đầu việc nhỏ để hai bạn thảnh thơi tận hưởng ngày vui.'

export const STYLES_BANNER = {
  title: 'Năm phong cách tiệc cưới được chọn nhiều nhất',
  body: 'Sân vườn Thảo Điền, bãi biển Phú Quốc, đồi thông Đà Lạt, nhà gỗ Hội An hay sảnh tiệc gọn gàng giữa Quận 1 — mỗi không gian có cách sắp đặt riêng.',
  cta: 'Xem các đám cưới',
  image: 'stylesBeach' as ImageKey,
}

export const MOMENTS = {
  title: 'Những khoảnh khắc gần đây',
  body: 'Các buổi tiệc chúng tôi vừa đồng hành trong hai mùa cưới gần nhất tại TP.HCM, Đà Lạt, Phú Quốc và Hội An.',
  cta: 'Xem toàn bộ câu chuyện',
}

export type WeddingStyle = 'Sân vườn' | 'Biển đảo' | 'Phố thị' | 'Mộc mạc' | 'Cổ điển'
export const WEDDING_STYLES: WeddingStyle[] = ['Sân vườn', 'Biển đảo', 'Phố thị', 'Mộc mạc', 'Cổ điển']

export type Wedding = {
  slug: string
  couple: string
  venue: string
  region: string
  style: WeddingStyle
  season: string
  guests: number
  cover: ImageKey
  gallery: ImageKey[]
  summary: string
  story: string[]
  quote: string
  palette: string[]
  suppliers: Array<{ role: string; name: string }>
}

export const WEDDINGS: Wedding[] = [
  {
    slug: 'minh-anh-va-quoc-bao',
    couple: 'Minh Anh & Quốc Bảo',
    venue: 'Vườn nhiệt đới Thảo Điền',
    region: 'TP.HCM',
    style: 'Sân vườn',
    season: 'Tháng 11',
    guests: 130,
    cover: 'wEmbrace',
    gallery: ['wEmbrace', 'vGarden', 'bouquetHand', 'wFriends', 'wDance'],
    summary: 'Lễ gia tiên gọn gàng buổi sáng ở Quận 3, nghỉ trưa ba tiếng rồi tiệc vườn ngoài trời dưới tán cây xanh Thảo Điền.',
    story: [
      'Minh Anh và Quốc Bảo muốn làm đủ lễ gia tiên truyền thống cho ông bà vui, nhưng buổi tối vẫn được ăn tiệc vườn nhẹ nhàng cùng 130 người thân và bạn bè. Chúng tôi tách lịch nghỉ trưa từ 11:30 đến 15:00 ngay tại khách sạn gần khu vườn để cả hai gia đình lấy lại sức.',
      'Khoảng 16:30 mây kéo về phía sông Sài Gòn. Vì đã dựng sẵn hệ khung mái che trong suốt sát hàng cây từ trưa, đội kỹ thuật kéo bạt trong 12 phút nên khách vẫn ngồi khô ráo, không phải dời bàn tiệc vào phòng kín.',
    ],
    quote: 'Suốt từ 6 giờ sáng tới 10 giờ tối vợ chồng mình không phải nghe một cuộc điện thoại hỏi đường hay giục món nào cả.',
    palette: ['#f3efe4', '#c9d3b8', '#e9b8b1', '#6f7f5a'],
    suppliers: [
      { role: 'Ảnh phóng sự', name: 'Tiệm Ảnh Nắng Sớm' },
      { role: 'Hoa tươi', name: 'Vườn Hoa Cỏ Mềm' },
      { role: 'Tiệc đãi khách', name: 'Bếp Tiệc Thảo Điền' },
    ],
  },
  {
    slug: 'thao-vy-va-hoang-nam',
    couple: 'Thảo Vy & Hoàng Nam',
    venue: 'Bãi biển Phú Quốc',
    region: 'Phú Quốc',
    style: 'Biển đảo',
    season: 'Tháng 3',
    guests: 75,
    cover: 'stylesBeach',
    gallery: ['stylesBeach', 'vCoast', 'wKiss', 'wDance'],
    summary: 'Bảy mươi lăm người thân bay từ hai miền ra đảo, trao lời thề lúc 17 giờ 30 và ăn hải sản nướng ngay trên bãi cát.',
    story: [
      'Gia đình Thảo Vy ở Hà Nội, nhà Hoàng Nam ở Sài Gòn. Hai bạn chọn Bãi Trường Phú Quốc vào tháng Ba khi biển lặng gió nhất trong năm để hai họ gặp nhau gọn gàng trong một cuối tuần.',
      'Chúng tôi kiểm tra lịch thủy triều và giờ mặt trời lặn 17:48 trước ba tháng, đặt hướng ghế quay lưng với gió biển và dùng micro chống gió chuyên dụng để ông bà ngồi hàng cuối vẫn nghe rõ từng câu phát biểu.',
    ],
    quote: 'Các bạn tính tới cả hướng gió biển với khung giờ xe đón khách từ sân bay. Hai bên bố mẹ khen suốt chặng bay về.',
    palette: ['#f6f1e7', '#d9c7a7', '#9fb6be', '#3d5560'],
    suppliers: [
      { role: 'Quay phim', name: 'Sóng Chiều Films' },
      { role: 'Âm thanh biển', name: 'Đảo Ngọc Audio' },
      { role: 'Ban nhạc', name: 'Nhóm Acoustic Gió Nam' },
    ],
  },
  {
    slug: 'phuong-linh-va-duc-huy',
    couple: 'Phương Linh & Đức Huy',
    venue: 'Sảnh tiệc boutique Quận 1',
    region: 'TP.HCM',
    style: 'Phố thị',
    season: 'Tháng 12',
    guests: 190,
    cover: 'vLoft',
    gallery: ['vLoft', 'wButtonhole', 'wFriends', 'wRedBouquet'],
    summary: 'Không gian trần cao giữa trung tâm Quận 1, thắp gần ba trăm cây nến trụ và rút gọn nghi thức sân khấu còn 20 phút.',
    story: [
      'Phương Linh và Đức Huy đặt sảnh tiệc boutique ở Quận 1 trước chín tháng vì tiện đường đi lại cho cô chú lớn tuổi. Điều hai bạn ngại nhất là tiệc khách sạn bị rập khuôn, ồn ào và cô dâu chú rể chỉ kịp đi chúc rượu không ăn được gì.',
      'Chúng tôi giữ trọn phần lễ cảm ơn bố mẹ trong 20 phút đầu với ánh đèn vàng dịu và tứ tấu dây. Sau đó là ba tiếng ăn tối thảnh thơi, có sẵn hai phần ăn nóng cho cô dâu chú rể trước khi vào tiệc.',
    ],
    quote: 'Hai nhà ban đầu bàn rất nhiều ý khác nhau, nhờ chị Khánh Linh đưa bảng phương án rõ ràng mà ai cũng thấy vui vẻ.',
    palette: ['#2b2420', '#a5483a', '#e7c58f', '#f4ede2'],
    suppliers: [
      { role: 'Ảnh phóng sự', name: 'Xưởng Ảnh Phố Thị' },
      { role: 'Tứ tấu dây', name: 'Sài Gòn Strings' },
      { role: 'Bánh cưới', name: 'Lò Bánh Mộc Miên' },
    ],
  },
  {
    slug: 'khanh-chi-va-tuan-kiet',
    couple: 'Khánh Chi & Tuấn Kiệt',
    venue: 'Biệt thự đồi thông Đà Lạt',
    region: 'Đà Lạt',
    style: 'Mộc mạc',
    season: 'Tháng 10',
    guests: 110,
    cover: 'vBarn',
    gallery: ['vBarn', 'wRedBouquet', 'wDance', 'wKiss'],
    summary: 'Bàn tiệc dài giữa rừng thông, hoa cắt ngay vườn Thái Phiên và khăn choàng len chuẩn bị sẵn cho tối 16 độ.',
    story: [
      'Tổ chức cưới ở Đà Lạt vào cuối tháng Mười luôn cần tính hai thứ: cơn mưa bất chợt lúc 15 giờ và cái lạnh xuống nhanh sau 19 giờ. Chúng tôi dựng sẵn khu nhà kính nối liền sân cỏ làm phương án dự phòng và bố trí tám trụ sưởi gas xung quanh bàn tiệc.',
      'Toàn bộ hoa tươi lấy từ vườn địa phương trong bán kính mười cây số, cắt buổi sáng để lên bàn lúc chiều vẫn căng cánh. Mỗi ghế khách đều đặt sẵn một chiếc khăn choàng mỏng màu kem.',
    ],
    quote: 'Mưa lất phất lúc 3 giờ nhưng 4 giờ tạnh ráo, đội ngũ lau khô từng chiếc ghế gỗ trước khi khách bước ra vườn.',
    palette: ['#f2e8d8', '#c57b3c', '#8d3b2c', '#5b6b3f'],
    suppliers: [
      { role: 'Ảnh phóng sự', name: 'Phim Nhựa Cao Nguyên' },
      { role: 'Hoa vườn', name: 'Nông Trại Hoa Thái Phiên' },
      { role: 'Đồ uống nóng', name: 'Quầy Trà Rừng Thông' },
    ],
  },
  {
    slug: 'ngoc-han-va-gia-huy',
    couple: 'Ngọc Hân & Gia Huy',
    venue: 'Nhà gỗ Hội An',
    region: 'Hội An',
    style: 'Cổ điển',
    season: 'Tháng 4',
    guests: 95,
    cover: 'wVintage',
    gallery: ['wVintage', 'wHall', 'wWindow', 'wButtonhole'],
    summary: 'Áo dài cổ phục trong lễ gia tiên buổi sáng, tối thắp đèn lồng lụa quanh hiên nhà gỗ và đãi thực đơn miền Trung.',
    story: [
      'Ngọc Hân thích nét truyền thống mộc mạc nhưng không nặng nề hình thức. Lễ gia tiên làm lúc 8 giờ sáng ngay gian giữa nhà gỗ với tráp cau trầu tươi, chiều mát hai bạn dạo bộ chụp ảnh quanh vườn cau rồi đón khách dùng bữa tối dưới ánh đèn lồng vàng.',
      'Đội điều phối chuẩn bị quạt cầm tay bằng tre và nước sả chanh lạnh khi khách vừa đến, đồng thời sắp xe điện đưa đón từ khu nghỉ dưỡng của khách vào tận cổng nhà gỗ.',
    ],
    quote: 'Mọi thứ rất chỉn chu mà vẫn ấm áp như bữa cơm đoàn tụ ở nhà. Ông nội mình ngồi tới tận khuya không muốn về.',
    palette: ['#f5efe6', '#d8c3a4', '#7d1f22', '#2c2a28'],
    suppliers: [
      { role: 'Ảnh phóng sự', name: 'Ánh Sáng Phố Hội' },
      { role: 'Áo dài cưới', name: 'Nhà May Lụa Xưa' },
      { role: 'Âm nhạc', name: 'Nhóm Nhạc Trúc Xanh' },
    ],
  },
  {
    slug: 'thu-ha-va-minh-tri',
    couple: 'Thu Hà & Minh Trí',
    venue: 'Khu vườn ven sông Thủ Đức',
    region: 'TP.HCM',
    style: 'Sân vườn',
    season: 'Tháng 2',
    guests: 150,
    cover: 'vVineyard',
    gallery: ['vVineyard', 'wKiss', 'bouquetHand', 'wFriends'],
    summary: 'Đón khách bằng tàu nhỏ từ bến Bạch Đằng tránh kẹt xe chiều thứ Bảy, tiệc tối bên bờ sông và nồi phở đêm nóng hổi.',
    story: [
      'Sợ khách đi từ trung tâm TP.HCM sang Thủ Đức bị kẹt xe cuối tuần, chúng tôi bố trí hai chuyến tàu gỗ đón bạn bè từ bến Quận 1 sang thẳng cầu tàu của khu vườn trong 20 phút, vừa mát gió sông vừa có nước trái cây nhẹ trên tàu.',
      'Bàn tiệc xếp hai hàng dọc bãi cỏ sát mặt nước. Sau 21 giờ 30, bếp mở thêm quầy phở bò nóng cho nhóm bạn ở lại hát acoustic tới 23 giờ.',
    ],
    quote: 'Khách ai cũng có tấm bản đồ nhỏ kèm giờ tàu chạy trong thiệp mời. Cảm giác như đang mời bạn đi nghỉ dưỡng cuối tuần.',
    palette: ['#f4eee2', '#c9b27c', '#8a9a6a', '#b0603a'],
    suppliers: [
      { role: 'Ảnh phóng sự', name: 'Góc Sáng Studio' },
      { role: 'Tiệc & phở đêm', name: 'Bếp Ven Sông' },
      { role: 'Vận chuyển', name: 'Tàu Gỗ Sài Gòn' },
    ],
  },
]

/** Lưới ảnh khoảnh khắc trang chủ. */
export const MOMENT_TILES: Array<{ key: ImageKey; alt: string; slug: string }> = [
  { key: 'wEmbrace', alt: 'Minh Anh và Quốc Bảo tựa má nhau trong khu vườn Thảo Điền', slug: 'minh-anh-va-quoc-bao' },
  { key: 'wButtonhole', alt: 'Chú rể Đức Huy cài hoa hồng trắng lên ve áo trước giờ đón khách', slug: 'phuong-linh-va-duc-huy' },
  { key: 'wRedBouquet', alt: 'Bó hoa cưới tông đỏ rượu và thược dược cắt vườn Đà Lạt', slug: 'khanh-chi-va-tuan-kiet' },
  { key: 'wWindow', alt: 'Cô dâu đứng bên khung cửa gỗ sáng nắng cùng bó hoa trắng', slug: 'ngoc-han-va-gia-huy' },
  { key: 'wVintage', alt: 'Ngọc Hân và Gia Huy sánh bước trong không gian cổ điển', slug: 'ngoc-han-va-gia-huy' },
  { key: 'wKiss', alt: 'Thảo Vy và Hoàng Nam cười rạng rỡ bên bờ biển Phú Quốc', slug: 'thao-vy-va-hoang-nam' },
  { key: 'wHall', alt: 'Cô dâu bước qua hành lang gỗ ấm ánh đèn trước giờ vào sảnh', slug: 'ngoc-han-va-gia-huy' },
  { key: 'wDance', alt: 'Khách mời khiêu vũ dưới dãy đèn dây vàng ấm lúc chạng vạng', slug: 'minh-anh-va-quoc-bao' },
  { key: 'wFriends', alt: 'Nhóm phù dâu cười vui nâng ly chúc mừng trước tiệc tối', slug: 'thu-ha-va-minh-tri' },
  { key: 'bouquetHand', alt: 'Cô dâu cầm bó hoa hồng vườn, mao lương và cỏ khô', slug: 'thu-ha-va-minh-tri' },
]

export type PackageTier = { id: string; name: string; price: number; from?: boolean; lead: string; features: string[]; featured?: boolean }

/** Đơn vị `price`: triệu đồng VNĐ (vd 22 = 22 triệu đồng). */
export const PACKAGES: Record<'weddings' | 'celebrations', PackageTier[]> = {
  weddings: [
    {
      id: 'day-of',
      name: 'Điều phối ngày cưới',
      price: 22,
      lead: 'Hai bạn đã tự đặt các dịch vụ. Chúng tôi tiếp nhận trước 6 tuần để ráp lịch và cầm trịch cả ngày cưới.',
      features: [
        'Họp bàn giao đầu mục và rà soát hợp đồng trước 6 tuần',
        'Liên hệ xác nhận giờ giao hàng với toàn bộ nhà cung cấp',
        'Viết kịch bản chi tiết lễ gia tiên sáng và tiệc tối',
        '1 điều phối trưởng và 2 trợ lý trực hiện trường suốt ngày',
      ],
    },
    {
      id: 'partial',
      name: 'Đồng hành bán phần',
      price: 48,
      lead: 'Hai bạn đã chọn được địa điểm. Chúng tôi lo phần còn lại từ chọn nhà cung cấp đến định hướng trang trí.',
      features: [
        'Bao gồm toàn bộ hạng mục Điều phối ngày cưới',
        'Đề xuất nhà cung cấp uy tín cho 6 nhóm dịch vụ chính',
        'Thiết kế bảng ý tưởng hoa, ánh sáng và duyệt bàn mẫu',
        '4 buổi họp rà soát trực tiếp cùng cô dâu chú rể',
      ],
      featured: true,
    },
    {
      id: 'full',
      name: 'Tổ chức trọn gói',
      price: 95,
      from: true,
      lead: 'Từ buổi đi xem địa điểm đầu tiên tới lúc tiễn vị khách cuối cùng. Một planner trưởng theo sát toàn bộ.',
      features: [
        'Bao gồm toàn bộ hạng mục Đồng hành bán phần',
        'Khảo sát địa điểm thực tế và đàm phán điều khoản thuê',
        'Không giới hạn số buổi họp online và gặp trực tiếp',
        'Sắp xếp phòng lưu trú, xe đưa đón cho tiệc tại Đà Lạt / Phú Quốc',
      ],
    },
  ],
  celebrations: [
    {
      id: 'party',
      name: 'Tiệc đính hôn & gia tiên',
      price: 16,
      lead: 'Lễ dạm ngõ, lễ ăn hỏi hoặc tiệc thân mật gia đình quy mô tối đa 80 khách.',
      features: [
        'Điều phối nghi lễ gia tiên, mâm quả và tiếp đón hai họ',
        'Lên phương án trang trí tư gia gọn đẹp',
        'Nhân sự hỗ trợ dẫn chương trình và giữ giờ lễ',
      ],
    },
    {
      id: 'vow-renewal',
      name: 'Kỷ niệm ngày cưới',
      price: 32,
      lead: 'Buổi lễ nhắc lại lời hứa và bữa tối riêng tư bên gia đình, bạn bè thân thiết.',
      features: [
        'Chọn không gian vườn hoặc phòng tiệc riêng',
        'Trang trí bàn tiệc dài, hoa tươi và nến',
        'Sắp xếp thực đơn, ban nhạc acoustic và chụp ảnh',
        'Điều phối viên trực tiếp chăm sóc khách trong buổi tiệc',
      ],
      featured: true,
    },
    {
      id: 'weekend',
      name: 'Tiệc cưới cuối tuần',
      price: 68,
      from: true,
      lead: 'Chuỗi 3 hoạt động trọn cuối tuần tại Đà Lạt, Phú Quốc hoặc Hội An: tiệc chào đón, tiệc chính và bữa sáng chia tay.',
      features: [
        'Một kịch bản xuyên suốt cho cả 3 buổi gặp gỡ',
        'Quản lý đặt phòng khách sạn và xe đón sân bay theo đoàn',
        'In sổ tay lịch trình bỏ túi phát tận phòng cho từng khách',
        'Đội điều phối 3 người có mặt từ chiều hôm trước',
      ],
    },
  ],
}

/** Đơn vị `price`: triệu đồng VNĐ. */
export const ADD_ONS = [
  { id: 'rehearsal', name: 'Điều phối thêm lễ gia tiên & dạm ngõ', price: 8.5 },
  { id: 'stationery', name: 'Thiết kế bộ thiệp, menu & bảng sơ đồ bàn', price: 6.5 },
  { id: 'guest-site', name: 'Website đám cưới & quản lý RSVP online', price: 3.5 },
  { id: 'extra-team', name: 'Bổ sung 1 điều phối viên hiện trường', price: 4.5 },
]

export const FAQ = [
  {
    q: 'Nên đặt lịch trước ngày cưới bao lâu?',
    a: 'Với gói Tổ chức trọn gói (đặc biệt là tiệc ngoài trời ở Đà Lạt, Phú Quốc vào mùa khô tháng 11 – tháng 4), lý tưởng nhất là trước 8 đến 12 tháng để giữ được địa điểm đẹp. Với gói Điều phối ngày cưới, chúng tôi vẫn nhận trước 6–8 tuần nếu lịch nhóm còn trống.',
  },
  {
    q: 'Mùa Yêu có nhận làm tiệc ngoài TP.HCM không?',
    a: 'Có. Khoảng 40% số tiệc mỗi năm của chúng tôi diễn ra tại Đà Lạt, Phú Quốc và Hội An. Chi phí vé máy bay và lưu trú của nhóm điều phối được tính theo hóa đơn thực tế, thống nhất rõ trước khi ký hợp đồng.',
  },
  {
    q: 'Studio có nhận hoa hồng từ nhà cung cấp không?',
    a: 'Không bao giờ. Phí tổ chức là khoản thu duy nhất của Mùa Yêu. Mọi chiết khấu đối tác (nếu có từ nhà hoa, địa điểm hay quay chụp) đều trừ thẳng vào báo giá gốc gửi cho hai bạn.',
  },
  {
    q: 'Lịch trình lễ gia tiên sáng và tiệc tối có bị quá mệt không?',
    a: 'Đây là điều chúng tôi xử lý kỹ nhất. Nếu làm gộp một ngày, lịch sẽ chốt kết thúc lễ gia tiên trước 11:00 để cô dâu chú rể và bố mẹ nghỉ trưa tối thiểu 3 tiếng, chỉ bắt đầu đón khách từ 17:00 và có xe riêng đưa đón người lớn tuổi.',
  },
  {
    q: 'Nếu tiệc ngoài trời ở Đà Lạt hoặc Thảo Điền gặp mưa thì sao?',
    a: 'Mọi tiệc ngoài trời Mùa Yêu nhận đều chốt sẵn Phương án B từ ngày khảo sát địa điểm: có sẵn sảnh nhà kính sát bãi cỏ hoặc dựng khung lều trong suốt từ đầu giờ chiều, nên hai bạn luôn chủ động nếu trời đổ mưa.',
  },
  {
    q: 'Chưa ký hợp đồng có dùng công cụ tính ngân sách và checklist được không?',
    a: 'Hoàn toàn miễn phí. Bạn có thể lập bảng ngân sách VNĐ, quản lý khách mời RSVP và đánh dấu checklist ngay trên trình duyệt mà không cần tạo tài khoản.',
  },
]

export type Venue = {
  id: string
  name: string
  region: 'TP.HCM' | 'Đà Lạt' | 'Phú Quốc' | 'Hội An'
  place: string
  style: WeddingStyle
  capacity: number
  priceBand: 1 | 2 | 3
  image: ImageKey
  blurb: string
  features: string[]
}

export const VENUE_REGIONS: Venue['region'][] = ['TP.HCM', 'Đà Lạt', 'Phú Quốc', 'Hội An']

export const VENUES: Venue[] = [
  {
    id: 'biet-thu-doi-thong',
    name: 'Biệt thự đồi thông Đà Lạt',
    region: 'Đà Lạt',
    place: 'Phường 10, Đà Lạt',
    style: 'Mộc mạc',
    capacity: 140,
    priceBand: 3,
    image: 'vBarn',
    blurb: 'Biệt thự gỗ nằm trên triền đồi thông yên tĩnh, có sân cỏ phẳng dựng bàn dài và khu nhà kính dự phòng mưa ngay bên cạnh.',
    features: ['Sẵn nhà kính tránh mưa', 'Xe 45 chỗ vào tận cổng', 'Có 12 phòng cho gia đình'],
  },
  {
    id: 'vuon-nhiet-doi-thao-dien',
    name: 'Vườn nhiệt đới Thảo Điền',
    region: 'TP.HCM',
    place: 'Thảo Điền, TP. Thủ Đức',
    style: 'Sân vườn',
    capacity: 150,
    priceBand: 3,
    image: 'vGarden',
    blurb: 'Khu vườn nhiều cây xanh lâu năm ngay Thảo Điền, giữ trọn sự riêng tư, cách trung tâm Quận 1 chỉ 15 phút đi xe.',
    features: ['Bao trọn khu vườn riêng', 'Sảnh kính máy lạnh dự phòng', 'Bãi đỗ xe rộng'],
  },
  {
    id: 'bai-bien-phu-quoc',
    name: 'Bãi biển Phú Quốc',
    region: 'Phú Quốc',
    place: 'Bãi Trường, Phú Quốc',
    style: 'Biển đảo',
    capacity: 90,
    priceBand: 2,
    image: 'vCoast',
    blurb: 'Khoảng bãi cát riêng hướng thẳng mặt trời lặn, nối liền thảm cỏ phẳng và quầy bar ngoài trời đón gió biển nhẹ.',
    features: ['Ngắm hoàng hôn trực diện', 'Khu lưu trú sát bãi biển', 'Bếp hải sản tại chỗ'],
  },
  {
    id: 'nha-go-hoi-an',
    name: 'Nhà gỗ Hội An',
    region: 'Hội An',
    place: 'Cẩm Thanh, Hội An',
    style: 'Cổ điển',
    capacity: 110,
    priceBand: 2,
    image: 'wHall',
    blurb: 'Gian nhà gỗ truyền thống giữa vườn dừa nước, rất hợp làm lễ gia tiên buổi sáng và tiệc tối đèn lồng ấm cúng.',
    features: ['Tổ chức được lễ gia tiên', 'Sân vườn đèn lồng', 'Thực đơn miền Trung'],
  },
  {
    id: 'sanh-tiec-boutique-q1',
    name: 'Sảnh tiệc boutique Quận 1',
    region: 'TP.HCM',
    place: 'Bến Nghé, Quận 1',
    style: 'Phố thị',
    capacity: 220,
    priceBand: 3,
    image: 'vLoft',
    blurb: 'Sảnh trần cao cửa sổ vòm ở trung tâm thành phố, không cột che tầm nhìn, điều hòa mát và hệ thống âm thanh ánh sáng chuẩn.',
    features: ['Trung tâm dễ đi lại', 'Âm thanh ánh sáng sẵn có', 'Phòng chờ riêng cho gia đình'],
  },
  {
    id: 'khu-vuon-ven-song-thu-duc',
    name: 'Khu vườn ven sông Thủ Đức',
    region: 'TP.HCM',
    place: 'Trường Thọ, TP. Thủ Đức',
    style: 'Sân vườn',
    capacity: 180,
    priceBand: 2,
    image: 'vVineyard',
    blurb: 'Thảm cỏ trải dài dọc bờ sông Sài Gòn gió mát, có bến tàu riêng để đón khách từ bến Bạch Đằng tránh kẹt xe.',
    features: ['Có bến tàu đón khách', 'Không gian thoáng gió sông', 'Được mang bếp ngoài'],
  },
  {
    id: 'nha-kinh-thung-lung-suong',
    name: 'Nhà kính thung lũng sương',
    region: 'Đà Lạt',
    place: 'Xuân Thọ, Đà Lạt',
    style: 'Sân vườn',
    capacity: 120,
    priceBand: 2,
    image: 'wDance',
    blurb: 'Nhà kính khung thép mở trọn góc nhìn thung lũng, an tâm tuyệt đối vào mùa mưa mà vẫn đón ánh sáng tự nhiên cả ngày.',
    features: ['Chủ động mọi thời tiết', 'Góc nhìn đồi thoáng rộng', 'Khu vực đốt lửa trại tối'],
  },
  {
    id: 'vinh-hoang-hon-an-thoi',
    name: 'Vịnh hoàng hôn An Thới',
    region: 'Phú Quốc',
    place: 'Nam đảo Phú Quốc',
    style: 'Biển đảo',
    capacity: 130,
    priceBand: 3,
    image: 'wVintage',
    blurb: 'Sân thượng lát đá hướng vịnh biển yên sóng, thích hợp tiệc cưới cuối tuần 3 ngày kết hợp nghỉ dưỡng hai bên gia đình.',
    features: ['Sân lễ hướng vịnh', 'Hỗ trợ giữ phòng đoàn', 'Sảnh trong nhà dự phòng'],
  },
]

export const CAPACITY_OPTIONS = [
  { label: 'Mọi quy mô khách', value: 0 },
  { label: 'Từ 80 khách trở lên', value: 80 },
  { label: 'Từ 120 khách trở lên', value: 120 },
  { label: 'Từ 150 khách trở lên', value: 150 },
]

export const TEAM = [
  {
    name: 'Nguyễn Ngọc Khánh Linh',
    role: 'Nhà sáng lập & Wedding Planner trưởng',
    image: 'plannerPortrait' as ImageKey,
    bio: '10 năm trực tiếp điều phối hơn 140 tiệc cưới ngoài trời và khách sạn tại TP.HCM, Đà Lạt và Phú Quốc. Bắt đầu từ tiệc cưới ngoài vườn của chị gái năm 2016, tới nay Linh vẫn tự tay kiểm tra đường điện và phương án mưa trước mỗi buổi tiệc.',
  },
  {
    name: 'Trần Minh Khôi',
    role: 'Giám đốc thiết kế không gian',
    bio: 'Xuất thân kiến trúc nội thất, luôn tính trước góc nắng chiều, lối đi rước dâu và tầm nhìn bàn họ hàng lớn tuổi trước khi chọn một cành hoa.',
  },
  {
    name: 'Lê Thảo Nguyên',
    role: 'Điều phối trưởng ngày cưới',
    bio: 'Người giữ bộ đàm từ 5 giờ sáng lễ gia tiên tới lúc tiễn khách cuối cùng. Nhiều cặp đôi hay nói cứ thấy Nguyên đứng đầu sảnh là tự nhiên hết run.',
  },
  {
    name: 'Phạm Quang Nhật',
    role: 'Phụ trách tiệc cưới điểm đến',
    bio: 'Thuộc lòng khung giờ gió biển Phú Quốc, độ dốc đường xe 45 chỗ ở Đà Lạt và cách gom phòng khách sạn cho khách bay từ cả ba miền.',
  },
]

export const TESTIMONIALS = [
  {
    quote: 'Suốt từ 6 giờ sáng tới 10 giờ tối vợ chồng mình không phải nghe một cuộc điện thoại hỏi đường hay giục món nào cả.',
    name: 'Minh Anh & Quốc Bảo',
    detail: 'Vườn nhiệt đới Thảo Điền, Tháng 11',
  },
  {
    quote: 'Các bạn tính tới cả hướng gió biển với khung giờ xe đón khách từ sân bay. Hai bên bố mẹ khen suốt chặng bay về.',
    name: 'Thảo Vy & Hoàng Nam',
    detail: 'Bãi biển Phú Quốc, Tháng 3',
  },
  {
    quote: 'Hai nhà ban đầu bàn rất nhiều ý khác nhau, nhờ chị Khánh Linh đưa bảng phương án rõ ràng mà ai cũng thấy vui vẻ.',
    name: 'Phương Linh & Đức Huy',
    detail: 'Sảnh tiệc boutique Quận 1, Tháng 12',
  },
  {
    quote: 'Mưa lất phất lúc 3 giờ nhưng 4 giờ tạnh ráo, đội ngũ lau khô từng chiếc ghế gỗ trước khi khách bước ra vườn.',
    name: 'Khánh Chi & Tuấn Kiệt',
    detail: 'Biệt thự đồi thông Đà Lạt, Tháng 10',
  },
  {
    quote: 'Mọi thứ rất chỉn chu mà vẫn ấm áp như bữa cơm đoàn tụ ở nhà. Ông nội mình ngồi tới tận khuya không muốn về.',
    name: 'Ngọc Hân & Gia Huy',
    detail: 'Nhà gỗ Hội An, Tháng 4',
  },
  {
    quote: 'Khách ai cũng có tấm bản đồ nhỏ kèm giờ tàu chạy trong thiệp mời. Cảm giác như đang mời bạn đi nghỉ dưỡng cuối tuần.',
    name: 'Thu Hà & Minh Trí',
    detail: 'Khu vườn ven sông Thủ Đức, Tháng 2',
  },
]

export const AWARDS = [
  { year: '2026', name: 'Đơn vị điều phối tiệc ngoài trời tiêu biểu', by: 'Hội thảo Ngành Cưới Việt Nam' },
  { year: '2025', name: 'Tiệc cưới điểm đến xuất sắc (Đà Lạt & Phú Quốc)', by: 'Triển lãm Cưới & Sự kiện Sài Gòn' },
  { year: '2024', name: 'Thiết kế không gian tiệc ứng dụng hoa bản địa', by: 'Diễn đàn Hoa Cưới Miền Nam' },
]

export const ABOUT = {
  title: 'Một văn phòng nhỏ chỉ nhận vừa đủ tiệc để làm cho kỹ',
  body: [
    'Mùa Yêu Wedding & Events được Nguyễn Ngọc Khánh Linh thành lập từ năm 2016 tại TP.HCM. Sau 10 năm và hơn 140 tiệc cưới ngoài trời lẫn khách sạn trên khắp TP.HCM, Đà Lạt và Phú Quốc, chúng tôi vẫn giữ giới hạn tối đa 25 tiệc mỗi năm để mỗi cặp đôi có một planner trưởng nắm rõ từng chi tiết.',
    'Chúng tôi không nhận hoa hồng ẩn từ nhà cung cấp, ghi ra giấy mọi đầu mục chi phí và luôn có mặt sớm trước khi đội dựng rạp đầu tiên tới nơi.',
  ],
}

export const CONSULTATION = {
  title: 'Đặt lịch tư vấn miễn phí',
  body: '45 phút trò chuyện trực tiếp cùng planner trưởng qua video hoặc tại văn phòng Thảo Điền. Bạn cứ mang theo con số khách mời dự kiến, khoảng ngân sách và những băn khoăn thật nhất — chưa cần chốt bất kỳ cam kết nào.',
  types: [
    { id: 'video', label: 'Gọi video trực tuyến', note: '45 phút, tiện cho cặp đôi ở xa hoặc bận giờ hành chính' },
    { id: 'studio', label: 'Gặp tại văn phòng Thảo Điền', note: '60 phút tại 42 Xuân Thủy, xem trực tiếp mẫu vải và thiệp' },
  ],
  interests: ['Tổ chức trọn gói', 'Đồng hành bán phần', 'Điều phối ngày cưới', 'Tiệc cưới cuối tuần', 'Chưa rõ, muốn được tư vấn thêm'],
}

// Hạng mục ngân sách mẫu cưới Việt Nam (tỷ trọng gợi ý).
export const BUDGET_CATEGORIES = [
  { id: 'venue', name: 'Địa điểm & sảnh tiệc', share: 0.22 },
  { id: 'catering', name: 'Tiệc mặn & đồ uống', share: 0.32 },
  { id: 'ceremony', name: 'Lễ gia tiên & dạm ngõ', share: 0.07 },
  { id: 'decor', name: 'Hoa tươi & trang trí', share: 0.12 },
  { id: 'photo', name: 'Pre-wedding & phóng sự', share: 0.09 },
  { id: 'attire', name: 'Váy cưới, áo dài & trang điểm', share: 0.07 },
  { id: 'music', name: 'MC, ban nhạc & âm thanh', share: 0.05 },
  { id: 'planner', name: 'Điều phối & thiệp cưới', share: 0.06 },
]

export type BudgetItem = { id: string; category: string; label: string; estimate: number; actual: number; paid: boolean }

/** Đơn vị trong Budget Planner: triệu đồng VNĐ (vd 420 = 420 triệu VNĐ). */
export const BUDGET_SEED: { total: number; items: BudgetItem[] } = {
  total: 420,
  items: [
    { id: 'b1', category: 'venue', label: 'Thuê sân vườn & sảnh kính dự phòng mưa', estimate: 85, actual: 88, paid: true },
    { id: 'b2', category: 'catering', label: 'Tiệc tối 15 bàn (150 khách)', estimate: 112, actual: 0, paid: false },
    { id: 'b3', category: 'catering', label: 'Đồ uống & quầy trà bánh đón khách', estimate: 24, actual: 0, paid: false },
    { id: 'b4', category: 'ceremony', label: 'Lễ gia tiên, mâm quả & trang trí tư gia', estimate: 26, actual: 26, paid: true },
    { id: 'b5', category: 'decor', label: 'Cổng hoa tươi, bàn gallery & ánh sáng tối', estimate: 48, actual: 0, paid: false },
    { id: 'b6', category: 'photo', label: 'Chụp pre-wedding & quay phóng sự ngày cưới', estimate: 36, actual: 36, paid: true },
    { id: 'b7', category: 'attire', label: 'Áo dài cặp, váy cưới, vest & trang điểm', estimate: 28, actual: 31, paid: false },
    { id: 'b8', category: 'music', label: 'MC song ngữ & ban nhạc acoustic', estimate: 18, actual: 0, paid: false },
    { id: 'b9', category: 'planner', label: 'In thiệp cưới, menu & sơ đồ bàn', estimate: 8, actual: 7.5, paid: true },
  ],
}

export type RsvpStatus = 'attending' | 'declined' | 'awaiting'
export type Guest = { id: string; name: string; side: 'Nhà gái' | 'Nhà trai' | 'Bạn chung'; party: number; email: string; status: RsvpStatus; meal: string }

export const RSVP_LABELS: Record<RsvpStatus, string> = { attending: 'Tham dự', declined: 'Báo bận', awaiting: 'Chưa phản hồi' }
export const MEALS = ['Chưa chọn', 'Tiệc mặn tiêu chuẩn', 'Thực đơn chay', 'Không hải sản', 'Suất trẻ em']

export const GUEST_SEED: Guest[] = [
  { id: 'g1', name: 'Gia đình chú Hùng – cô Lan', side: 'Nhà gái', party: 4, email: 'chuhung@demo.vn', status: 'attending', meal: 'Tiệc mặn tiêu chuẩn' },
  { id: 'g2', name: 'Vợ chồng Minh Quân & Hà My', side: 'Nhà trai', party: 2, email: 'minhquan@demo.vn', status: 'awaiting', meal: 'Chưa chọn' },
  { id: 'g3', name: 'Chị Phương Thảo', side: 'Nhà gái', party: 1, email: 'phuongthao@demo.vn', status: 'attending', meal: 'Thực đơn chay' },
  { id: 'g4', name: 'Nhóm bạn Đại học Kiến trúc', side: 'Bạn chung', party: 5, email: 'nhomkientruc@demo.vn', status: 'attending', meal: 'Tiệc mặn tiêu chuẩn' },
  { id: 'g5', name: 'Anh Hoàng Long', side: 'Bạn chung', party: 1, email: 'hoanglong@demo.vn', status: 'declined', meal: 'Chưa chọn' },
  { id: 'g6', name: 'Cô Út Bích Ngọc', side: 'Nhà gái', party: 2, email: '', status: 'awaiting', meal: 'Chưa chọn' },
  { id: 'g7', name: 'Vợ chồng Đức Anh & Khánh Vy', side: 'Nhà trai', party: 2, email: 'ducanh@demo.vn', status: 'attending', meal: 'Không hải sản' },
]

export type Task = { id: string; title: string; phase: string; done: boolean; custom?: boolean }

/** Các giai đoạn đếm ngược từ ngày cưới. */
export const PHASES = [
  { id: '12', label: 'Trước 12 tháng trở lên', months: 12 },
  { id: '9', label: 'Trước 9 – 12 tháng', months: 9 },
  { id: '6', label: 'Trước 6 – 9 tháng', months: 6 },
  { id: '3', label: 'Trước 3 – 6 tháng', months: 3 },
  { id: '1', label: 'Trước 1 – 3 tháng', months: 1 },
  { id: '0', label: 'Tháng cuối cùng', months: 0 },
]

export const TASK_SEED: Task[] = [
  { id: 't1', title: 'Hai bên gia đình gặp mặt, thống nhất ngày lành và ngân sách chung', phase: '12', done: true },
  { id: 't2', title: 'Lên danh sách khách mời dự kiến (nhà trai, nhà gái, bạn bè)', phase: '12', done: true },
  { id: 't3', title: 'Đi khảo sát và đặt cọc địa điểm tổ chức tiệc tối', phase: '12', done: true },
  { id: 't4', title: 'Đặt ekip chụp ảnh phóng sự và quay phim ngày cưới', phase: '12', done: false },
  { id: 't5', title: 'Tổ chức lễ dạm ngõ và chốt lịch trình lễ gia tiên', phase: '9', done: false },
  { id: 't6', title: 'Thử món ăn và chốt thực đơn tiệc mặn, thực đơn chay', phase: '9', done: false },
  { id: 't7', title: 'Chụp pre-wedding và đặt may/thuê áo dài cưới, váy cưới, vest', phase: '9', done: false },
  { id: 't8', title: 'Đặt MC, ban nhạc acoustic và hệ thống âm thanh ánh sáng', phase: '6', done: false },
  { id: 't9', title: 'Chốt ý tưởng hoa tươi, trang trí tư gia lễ gia tiên và phương án mưa', phase: '6', done: false },
  { id: 't10', title: 'Đặt phòng khách sạn và xe đưa đón cho họ hàng ở xa', phase: '6', done: false },
  { id: 't11', title: 'Thiết kế, in thiệp cưới và bắt đầu gửi thiệp mời', phase: '3', done: false },
  { id: 't12', title: 'Trang điểm thử, thử váy lần cuối và đặt mâm quả lễ gia tiên', phase: '3', done: false },
  { id: 't13', title: 'Làm thủ tục đăng ký kết hôn tại UBND', phase: '3', done: false },
  { id: 't14', title: 'Chốt danh sách khách xác nhận tham dự (RSVP) và suất ăn chay', phase: '1', done: false },
  { id: 't15', title: 'Sắp xếp sơ đồ bàn tiệc theo nhóm gia đình, đồng nghiệp, bạn bè', phase: '1', done: false },
  { id: 't16', title: 'Chốt lịch giờ chi tiết (gia tiên sáng — nghỉ trưa — tiệc tối) với các nhà cung cấp', phase: '0', done: false },
  { id: 't17', title: 'Chuẩn bị lễ nạp tài, túi đồ dự phòng ngày cưới và bàn giao cho điều phối', phase: '0', done: false },
]

export const PLANNING = {
  title: 'Công cụ lập kế hoạch cưới',
  body: 'Bộ công cụ miễn phí từ văn phòng Mùa Yêu: bảng ngân sách VNĐ, quản lý khách mời RSVP và checklist cưới Việt đếm ngược từ ngày lành. Dữ liệu tự lưu trên trình duyệt của bạn.',
  tabs: [
    { to: '/planning', label: 'Ngân sách', end: true },
    { to: '/planning/guests', label: 'Khách mời & RSVP' },
    { to: '/planning/checklist', label: 'Checklist cưới' },
  ],
}

export const FOOTER = {
  blurb: 'Tổ chức tiệc cưới trọn gói từ văn phòng Thảo Điền — đồng hành cùng các cặp đôi tại TP.HCM, Đà Lạt, Phú Quốc và Hội An.',
  newsletter: {
    title: 'Thư từ văn phòng Mùa Yêu',
    body: 'Mỗi mùa một lá thư gọn: câu chuyện tiệc cưới thật, địa điểm mới khảo sát và kinh nghiệm tránh phát sinh chi phí.',
  },
  columns: [
    {
      title: 'Kế hoạch',
      links: [
        { label: 'Dịch vụ & gói cưới', to: '/services' },
        { label: 'Tìm địa điểm cưới', to: '/venues' },
        { label: 'Đặt lịch tư vấn', to: '/consultation' },
      ],
    },
    {
      title: 'Công cụ miễn phí',
      links: [
        { label: 'Bảng ngân sách VNĐ', to: '/planning' },
        { label: 'Khách mời & RSVP', to: '/planning/guests' },
        { label: 'Checklist cưới Việt', to: '/planning/checklist' },
      ],
    },
    {
      title: 'Văn phòng',
      links: [
        { label: 'Đám cưới đã tổ chức', to: '/weddings' },
        { label: 'Về đội ngũ', to: '/about' },
      ],
    },
  ],
}

export { IMAGES }
