// Toàn bộ nội dung, mức giá VNĐ, thực đơn, rượu vang, sự kiện và giờ mở cửa
// đều nằm tập trung tại tệp này. Worker cũng đọc cùng nguồn dữ liệu để kiểm tra
// giá và sức chứa ở phía máy chủ.

export const BRAND = {
  name: 'Bếp Nhà Mộc',
  short: 'Nhà Mộc',
  tagline: 'Ẩm thực Việt đương đại nấu trên bếp củi & than hoa',
  chef: 'Trần Minh Khôi',
  address: ['28 Ngô Văn Năm, P. Bến Nghé', 'Quận 1, TP.HCM'],
  phone: '028 3824 9190',
  phoneHref: 'tel:+842838249190',
  email: 'datban@bepnhamoc.demo.vn',
  emailHref: 'mailto:datban@bepnhamoc.demo.vn',
  hoursNote: 'Thứ Tư đến Chủ Nhật, 17:30 – 22:00 (Thứ Sáu & Thứ Bảy nhận bàn cuối lúc 22:00, các ngày khác 21:30).',
}

/**
 * Toàn bộ ảnh trên trang đều trỏ tới public/images/*.webp.
 */
export const PHOTOS = {
  heroRoom: '/images/hero-room.webp',
  roomEvening: '/images/room-evening.webp',
  roomCorner: '/images/room-corner.webp',
  salad: '/images/salad.webp',
  prawns: '/images/prawns.webp',
  chef: '/images/chef.webp',
  eventFish: '/images/event-fish.webp',
  eventSupper: '/images/event-supper.webp',
  eventClass: '/images/event-class.webp',
  chefsTable: '/images/chefs-table.webp',
  tasting: '/images/tasting.webp',
  wine: '/images/wine.webp',
  takeaway: '/images/takeaway.webp',
  smallPlates1: '/images/t-small-1.webp',
  smallPlates2: '/images/t-small-2.webp',
  salads1: '/images/t-salad-1.webp',
  salads2: '/images/t-salad-2.webp',
  grill1: '/images/t-grill-1.webp',
  grill2: '/images/t-grill-2.webp',
  sea1: '/images/t-sea-1.webp',
  sea2: '/images/t-sea-2.webp',
  rice1: '/images/t-rice-1.webp',
  rice2: '/images/t-rice-2.webp',
  sweets1: '/images/t-sweet-1.webp',
  sweets2: '/images/t-sweet-2.webp',
} as const

export const NAV = [
  { to: '/menu', label: 'Thực đơn' },
  { to: '/tasting', label: 'Thực đơn trải nghiệm' },
  { to: '/chefs-table', label: 'Quầy bếp trưởng' },
  { to: '/wine', label: 'Rượu vang & trà' },
  { to: '/takeaway', label: 'Mang về' },
  { to: '/about', label: 'Về bếp' },
] as const

export const COMMON = {
  skip: 'Đi tới nội dung chính',
  reserve: 'Đặt bàn',
  menuOpen: 'Mở danh mục',
  menuClose: 'Đóng danh mục',
  bag: 'Giỏ mang về',
}

// ---------------------------------------------------------------------------
// Giờ mở cửa. Chỉ số 0 là Chủ Nhật. Mỗi ngày mở là [giờ mở, giờ nhận bàn cuối]
// tính bằng phút kể từ 00:00; null là ngày nghỉ.

export const DAYS = ['Chủ Nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'] as const
export const DAYS_SHORT = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'] as const
export type Hours = readonly ([number, number] | null)[]
export const HOURS: Hours = [
  [17 * 60 + 30, 21 * 60 + 30],
  null,
  null,
  [17 * 60 + 30, 21 * 60 + 30],
  [17 * 60 + 30, 21 * 60 + 30],
  [17 * 60 + 30, 22 * 60],
  [17 * 60 + 30, 22 * 60],
]
/** Nhận đơn mang về từ 17:00 đến 20:45 các ngày mở cửa. */
export const PICKUP: [number, number] = [17 * 60, 20 * 60 + 45]

// ---------------------------------------------------------------------------
// Trang chủ

export const HOME = {
  intro: 'Cơm niêu cháy giòn, khói than hoa và hải sản ghe ngày giữa lòng Quận 1.',
  lede: 'Bếp trưởng Trần Minh Khôi lớn lên từ gian bếp miền Trung, có 12 năm đứng bếp tại TP.HCM. Bếp chỉ dùng nước mắm nhĩ Phú Quốc ủ thùng gỗ, tiêu đỏ Phú Quốc và hải sản đánh bắt trong ngày từ Phan Thiết, Nha Trang. Một phòng ăn 40 chỗ và quầy bếp mở 8 ghế.',
  seeMenu: 'Xem thực đơn',
  menuHeading: 'Thực đơn',
  atmosphere: {
    eyebrow: 'Không gian phòng ăn',
    heading: ['Bếp lửa mở và phòng ăn', 'giữ hơi ấm của bữa cơm nhà'],
    body: 'Tường ốp gỗ sồi, ghế băng nệm dạ và đèn treo ánh vàng dịu. Phòng ăn vừa vặn để ngồi lâu, chuyền tay nhau từng đĩa đồ nướng nóng hổi và gọi thêm một ly vang hay ấm trà ngon.',
    cta: 'Đặt bàn ngay',
  },
  quote: {
    name: `Bếp trưởng ${BRAND.chef}`,
    role: 'Bếp trưởng & người sáng lập',
    text: '“Quê tôi ở miền Trung, mời nhau một bữa cơm nóng là cách đón khách chân thành nhất. Món ở đây giữ đúng vị nước mắm nhĩ ủ thùng gỗ, tiêu đỏ Phú Quốc và mùi khói củi nhãn, nấu gọn gàng từ hải sản ghe ngày vừa cập bến sáng nay.”',
  },
  gallery: [
    { src: PHOTOS.roomEvening, alt: 'Phòng ăn Bếp Nhà Mộc buổi tối với bàn gỗ và đèn thả ánh vàng ấm' },
    { src: PHOTOS.heroRoom, alt: 'Không gian chính ốp gỗ sồi, ghế băng dài và bàn đặt sẵn chén đĩa gốm' },
    { src: PHOTOS.roomCorner, alt: 'Một góc phòng ăn cạnh kệ sách với khăn ăn màu đỏ đất' },
    { src: PHOTOS.chefsTable, alt: 'Quầy bếp trưởng 8 ghế hướng thẳng về khu bếp than hoa mở' },
  ],
  events: { eyebrow: 'Sắp diễn ra', heading: 'Những buổi tối tại Bếp Nhà Mộc', drag: 'Kéo xem', all: 'Xem tất cả sự kiện' },
  takeaway: {
    eyebrow: 'Bữa tối tại nhà',
    heading: 'Đặt mang về, Thứ Tư đến Chủ Nhật',
    body: 'Hộp cơm Việt mang về cho bữa tối gia đình và tiệc tại gia: cơm niêu giữ lớp cháy giòn, đồ nướng than hoa nóng và gỏi tách sốt riêng. Đặt trước rồi ghé cửa hông 28 Ngô Văn Năm nhận từ 17:00.',
    cta: 'Đặt mang về',
  },
}

// ---------------------------------------------------------------------------
// Thực đơn gọi món (À la carte)

export type Diet = 'v' | 'vg' | 'gf' | 'n'
export const DIETS: { id: Diet; label: string; short: string }[] = [
  { id: 'v', label: 'Ăn chay', short: 'Chay' },
  { id: 'vg', label: 'Thuần chay', short: 'Thuần chay' },
  { id: 'gf', label: 'Không gluten', short: 'Không gluten' },
  { id: 'n', label: 'Có hạt / đậu', short: 'Có hạt' },
]

export type Dish = {
  id: string
  name: string
  description: string
  price: number
  diet: Diet[]
  takeaway: boolean
  signature?: boolean
}

export type Category = { id: string; title: string; note: string; photos: [string, string]; dishes: Dish[] }

export const MENU: Category[] = [
  {
    id: 'small-plates',
    title: 'Khai vị & món ăn chung',
    note: 'Gọi vài đĩa đặt giữa bàn để cả nhóm cùng gắp. Dùng kèm bánh đa mè nướng than.',
    photos: [PHOTOS.smallPlates1, PHOTOS.smallPlates2],
    dishes: [
      {
        id: 'goi-buoi-tom-su',
        name: 'Gỏi bưởi Năm Roi tôm sú nướng & bánh đa mè',
        description: 'Tép bưởi Vĩnh Long giòn ráo, tôm sú nướng than hoa, đậu phộng rang, nước mắm chua ngọt Phú Quốc',
        price: 195000,
        diet: ['gf', 'n'],
        takeaway: true,
        signature: true,
      },
      {
        id: 'bo-nuong-la-lot',
        name: 'Bò nướng lá lốt mỡ chài & đồ chua củ cải',
        description: 'Bắp bò băm trộn sả, bọc mỡ chài nướng than, củ cải cà rốt ngâm giấm gạo và mắm nêm pha thơm',
        price: 215000,
        diet: ['gf'],
        takeaway: true,
        signature: true,
      },
      {
        id: 'cha-gio-cua-be',
        name: 'Chả giò cua bể & khoai môn sáp',
        description: 'Thịt cua gạch, nấm mèo, miến dong cuốn rế giòn, ăn kèm rau sống vườn và nước mắm ớt tỏi',
        price: 185000,
        diet: [],
        takeaway: true,
      },
      {
        id: 'ca-tim-nuong-mo-hanh',
        name: 'Cà tím nướng củi nhãn mỡ hành & đậu phộng',
        description: 'Cà tím nướng nguyên trái trên than hồng, mỡ hành phi thơm, xì dầu tỏi ớt',
        price: 125000,
        diet: ['v', 'gf', 'n'],
        takeaway: true,
      },
      {
        id: 'dau-hu-non-tuong-ban',
        name: 'Đậu hũ non chiên giòn sốt tương Bần',
        description: 'Vỏ đậu giòn rụm, ruột mềm béo, nấm đông cô xào gừng và hành boa-rô',
        price: 115000,
        diet: ['vg'],
        takeaway: true,
      },
      {
        id: 'banh-da-mam-ruoc',
        name: 'Bánh đa mè nướng & mắm ruốc kho ba rọi',
        description: 'Bánh đa nướng phồng trên than hoa, mắm ruốc Huế kho thịt băm và sả ớt',
        price: 95000,
        diet: ['gf'],
        takeaway: true,
      },
      {
        id: 'cu-sen-chanh-day',
        name: 'Củ sen giòn ngâm chanh dây & rau răm',
        description: 'Củ sen thái mỏng, ớt sừng bỏ hạt, nước cốt chanh dây Đà Lạt',
        price: 110000,
        diet: ['vg', 'gf'],
        takeaway: true,
      },
      {
        id: 'oc-buou-nhoi-thit',
        name: 'Ốc bươu nhồi thịt hấp lá gừng',
        description: 'Ốc bươu đồng băm cùng giò sống, nấm hương, chấm nước mắm gừng giã tay',
        price: 190000,
        diet: ['gf'],
        takeaway: false,
      },
    ],
  },
  {
    id: 'salads',
    title: 'Gỏi & rau vườn',
    note: 'Trộn mới ngay khi lên món với rau hữu cơ Đà Lạt, dầu ép lạnh và chanh vườn.',
    photos: [PHOTOS.salads1, PHOTOS.salads2],
    dishes: [
      {
        id: 'ca-chua-burrata',
        name: 'Cà chua giống cũ Đà Lạt & phô mai burrata tươi',
        description: 'Cà chua chín cây nhiều màu, dầu nghệ tươi ép lạnh, bánh mì nướng giòn, lá quế tây',
        price: 235000,
        diet: ['v'],
        takeaway: false,
        signature: true,
      },
      {
        id: 'goi-rau-thom-cu-cai',
        name: 'Gỏi rau thơm củ cải đỏ & dưa leo baby',
        description: 'Bạc hà, thì là, củ cải đỏ thái lát, bánh mì nướng than, dầu tiêu đỏ Phú Quốc',
        price: 155000,
        diet: ['vg'],
        takeaway: true,
      },
      {
        id: 'goi-dua-leo-ca-chua',
        name: 'Gỏi dưa leo cà chua hành tím xắt hạt lựu',
        description: 'Chanh xanh vắt tươi, húng lủi, muối tiêu rừng và dầu mè thơm',
        price: 145000,
        diet: ['vg', 'gf'],
        takeaway: true,
      },
      {
        id: 'cu-den-nuong-sua-chua',
        name: 'Củ dền nướng củi & sữa chua nhà ủ',
        description: 'Hạt điều rang Bình Phước, thì là tươi, vỏ cam vàng bào sợi',
        price: 175000,
        diet: ['v', 'gf', 'n'],
        takeaway: true,
      },
    ],
  },
  {
    id: 'grill',
    title: 'Nướng bếp củi & than hoa',
    note: 'Nướng trực tiếp trên than hoa và củi nhãn, dùng kèm cà chua nướng và rau thơm.',
    photos: [PHOTOS.grill1, PHOTOS.grill2],
    dishes: [
      {
        id: 'suon-bo-mac-mat',
        name: 'Sườn bò nướng lá mắc mật & cà chua nướng',
        description: 'Sườn bò ướp lá mắc mật tươi, tiêu đỏ Phú Quốc, mật ong rừng, ăn kèm cà chua nướng cháy cạnh',
        price: 690000,
        diet: ['gf'],
        takeaway: false,
        signature: true,
      },
      {
        id: 'cha-thit-nuong-trung',
        name: 'Chả thịt nướng than hoa ăn kèm trứng lòng đào',
        description: 'Thịt nạc vai băm quết tay nướng xém lửa, trứng gà ta lòng đào, hành tím nướng và rau thơm',
        price: 320000,
        diet: ['gf'],
        takeaway: true,
        signature: true,
      },
      {
        id: 'ga-ta-nuong-la-chanh',
        name: 'Gà thả vườn nướng muối ớt & lá chanh',
        description: 'Nửa con gà ta ướp muối hạt, ớt xiêm xanh, chấm muối tiêu chanh lá chúc',
        price: 340000,
        diet: ['gf'],
        takeaway: true,
      },
      {
        id: 'suon-non-sa-nghe',
        name: 'Sườn non heo nướng sả nghệ & hành phi',
        description: 'Sườn sụn ướp nghệ tươi giã, nước mắm nhĩ Phú Quốc và mật mía Quảng Ngãi',
        price: 360000,
        diet: ['gf'],
        takeaway: true,
      },
      {
        id: 'nam-dui-ga-nuong',
        name: 'Nấm đùi gà nướng tiêu đỏ Phú Quốc',
        description: 'Bơ tỏi nướng, thì là tươi, sốt sữa chua tỏi nướng trên than hồng',
        price: 240000,
        diet: ['v', 'gf'],
        takeaway: true,
      },
    ],
  },
  {
    id: 'sea',
    title: 'Hải sản ghe ngày',
    note: 'Đánh bắt trong ngày từ Phan Thiết và Nha Trang. Hỏi nhân viên về mẻ hải sản vừa về sáng nay.',
    photos: [PHOTOS.sea1, PHOTOS.sea2],
    dishes: [
      {
        id: 'bach-tuoc-phan-thiet',
        name: 'Bạch tuộc Phan Thiết nướng sa tế & sốt nghệ tươi',
        description: 'Râu bạch tuộc giòn sần sật, sa tế sả nhà thắng, sốt nghệ tươi sánh mịn và rau thơm',
        price: 385000,
        diet: ['gf'],
        takeaway: false,
        signature: true,
      },
      {
        id: 'ca-chem-la-chuoi',
        name: 'Cá chẽm nguyên con nướng lá chuối & chanh muối',
        description: 'Cá chẽm biển nguyên con bọc lá chuối nướng than, gừng sợi, chanh muối lâu năm, phần cho 2–3 người',
        price: 890000,
        diet: ['gf'],
        takeaway: false,
      },
      {
        id: 'tom-su-muoi-ot-xanh',
        name: 'Tôm sú biển nướng muối ớt xanh trên than hoa',
        description: 'Tôm sú tươi nướng vỏ giòn, bơ nâu tỏi, chanh xanh và muối ớt xiêm giã tay',
        price: 440000,
        diet: ['gf'],
        takeaway: false,
        signature: true,
      },
      {
        id: 'ca-thu-ap-chao',
        name: 'Cá thu Nha Trang áp chảo sốt nghệ & thì là',
        description: 'Phi lê cá thu dày thịt, sốt kem nghệ gừng, cải bó xôi và tiêu đỏ Phú Quốc',
        price: 410000,
        diet: ['gf'],
        takeaway: true,
      },
    ],
  },
  {
    id: 'rice',
    title: 'Cơm niêu & món kho',
    note: 'Gạo ST25 vo sạch, nấu trong niêu đất trên bếp lửa để lên lớp cơm cháy vàng giòn ở đáy nồi.',
    photos: [PHOTOS.rice1, PHOTOS.rice2],
    dishes: [
      {
        id: 'com-nieu-ca-bong',
        name: 'Cơm niêu cháy giòn cá bống kho tộ nước mắm nhĩ',
        description: 'Cơm niêu ST25 cháy vàng, cá bống sông Trà kho keo với nước mắm Phú Quốc ủ thùng gỗ và tiêu đỏ',
        price: 285000,
        diet: ['gf'],
        takeaway: true,
        signature: true,
      },
      {
        id: 'com-hap-la-sen-cua',
        name: 'Cơm hấp lá sen cua gạch Năm Căn',
        description: 'Gạo dẻo hấp trong lá sen tươi cùng thịt cua gạch Cà Mau, hạt sen Huế và hành lá',
        price: 420000,
        diet: ['gf'],
        takeaway: true,
        signature: true,
      },
      {
        id: 'vit-kho-gung-mang',
        name: 'Vịt đồng kho gừng sẻ & măng tre tươi',
        description: 'Đùi vịt nấu chậm cùng gừng sẻ đập dập, nước dừa xiêm và nước mắm cốt',
        price: 335000,
        diet: ['gf'],
        takeaway: true,
      },
      {
        id: 'ba-roi-kho-tieu-xanh',
        name: 'Ba rọi kho tiêu xanh & trứng cút lòng đào',
        description: 'Nước màu thắng từ đường thốt nốt An Giang, tiêu xanh nguyên chùm và hành tím',
        price: 265000,
        diet: ['gf'],
        takeaway: true,
      },
      {
        id: 'ca-ri-dau-lang',
        name: 'Cà ri đậu lăng đỏ & khoai lang mật Đà Lạt',
        description: 'Sả cây đập dập, nghệ tươi, nước cốt dừa Bến Tre và hành tím phi giòn',
        price: 215000,
        diet: ['vg', 'gf'],
        takeaway: true,
      },
    ],
  },
  {
    id: 'sweets',
    title: 'Chè & tráng miệng',
    note: 'Nấu mới mỗi buổi chiều tại bếp bánh, ngọt thanh từ đường phèn và nước cốt dừa tươi.',
    photos: [PHOTOS.sweets1, PHOTOS.sweets2],
    dishes: [
      {
        id: 'che-hat-sen-nhan-nhuc',
        name: 'Chè hạt sen nhãn nhục đường phèn ướp hoa mộc',
        description: 'Hạt sen tươi hầm bở mềm, nhãn nhục Hưng Yên, nước đường phèn thanh nhẹ thoảng hương hoa mộc',
        price: 115000,
        diet: ['vg', 'gf'],
        takeaway: true,
        signature: true,
      },
      {
        id: 'chuoi-nep-nuong-cot-dua',
        name: 'Chuối nếp nướng nước cốt dừa Bến Tre & mè rang',
        description: 'Chuối sứ bọc nếp dẻo nướng lá chuối cháy cạnh, chan cốt dừa lá dứa, rắc mè và đậu phộng rang',
        price: 125000,
        diet: ['vg', 'gf', 'n'],
        takeaway: true,
        signature: true,
      },
      {
        id: 'kem-tra-shan-tuyet',
        name: 'Kem trà Shan Tuyết & mứt vỏ bưởi',
        description: 'Kem ủ lá trà cổ thụ Hà Giang, mứt vỏ bưởi sấy dẻo, bánh quế giòn',
        price: 135000,
        diet: ['v'],
        takeaway: false,
      },
    ],
  },
]

export const ALL_DISHES = MENU.flatMap((c) => c.dishes.map((d) => ({ ...d, category: c.id })))

export const MENU_PAGE = {
  title: 'Thực đơn',
  intro: 'Gọi vài món rồi cùng gắp chung như bữa cơm nhà. Thực đơn thay đổi theo mẻ hải sản và rau củ trong tuần; dưới đây là những món bếp đang nấu tuần này.',
  search: 'Tìm món hoặc nguyên liệu',
  filters: 'Lọc theo chế độ ăn',
  clear: 'Xoá bộ lọc',
  empty: 'Không có món nào khớp với bộ lọc đang chọn.',
  signature: 'Món bếp khuyên thử',
  allergy: 'Báo trước cho bếp nếu bạn dị ứng thực phẩm khi đặt bàn. Hầu hết món có thể điều chỉnh; gian bếp có sử dụng đậu phộng, gluten, sữa và hải sản có vỏ.',
  addToBag: 'Thêm mang về',
  inBag: 'Đã trong giỏ',
  dineInOnly: 'Chỉ dùng tại quán',
}

// ---------------------------------------------------------------------------
// Thực đơn nếm thử (Tasting menus)

export type TastingMenu = {
  id: string
  name: string
  courses: { name: string; detail: string }[]
  price: number
  nights: string
  note: string
  photo: string
}

export const PAIRINGS = [
  { id: 'none', label: 'Không ghép đồ uống', price: 0 },
  { id: 'classic', label: 'Ghép rượu vang & trà thủ công', price: 650000 },
  { id: 'reserve', label: 'Ghép rượu vang hảo hạng', price: 1250000 },
  { id: 'zero', label: 'Ghép trà thủ công (0% cồn)', price: 450000 },
] as const
export type PairingId = (typeof PAIRINGS)[number]['id']

export const TASTING: TastingMenu[] = [
  {
    id: 'bep-nha-moc',
    name: 'Thực đơn Bếp Nhà Mộc',
    price: 1450000,
    nights: 'Thứ Tư đến Chủ Nhật',
    note: '7 món theo mùa, thời lượng khoảng 2 tiếng rưỡi. Cả bàn dùng chung một thực đơn.',
    photo: PHOTOS.tasting,
    courses: [
      { name: 'Gỏi bưởi Năm Roi tôm sú nướng & bánh đa mè', detail: 'Tép bưởi Vĩnh Long, tôm sú nướng than, nước mắm chua ngọt Phú Quốc' },
      { name: 'Sò điệp áp chảo sốt nghệ & bánh giòn gạo lứt', detail: 'Sò điệp Phan Thiết áp chảo bơ nâu, sốt nghệ tươi, bánh gạo lứt rang' },
      { name: 'Bò nướng lá lốt mỡ chài', detail: 'Bắp bò băm trộn sả, đồ chua củ cải và mắm nêm pha thơm' },
      { name: 'Bạch tuộc Phan Thiết nướng sa tế', detail: 'Sa tế sả nhà thắng, sốt nghệ tươi, rau thơm vườn' },
      { name: 'Sườn bò nướng lá mắc mật', detail: 'Tiêu đỏ Phú Quốc, cà chua nướng lửa củi, sốt tiêu đen' },
      { name: 'Cơm niêu cháy giòn cá bống kho tộ', detail: 'Gạo ST25 cháy đáy niêu, cá bống kho nước mắm nhĩ Phú Quốc ủ thùng gỗ' },
      { name: 'Chè hạt sen nhãn nhục & chuối nếp nướng', detail: 'Đường phèn ướp hoa mộc, cốt dừa Bến Tre, trà Shan Tuyết nóng' },
    ],
  },
  {
    id: 'vuon-moc',
    name: 'Thực đơn Vườn Mộc (Chay)',
    price: 1150000,
    nights: 'Thứ Tư đến Chủ Nhật',
    note: '6 món chay từ rau củ Đà Lạt và nấm rừng, điều chỉnh thuần chay nếu báo trước một ngày.',
    photo: PHOTOS.salad,
    courses: [
      { name: 'Củ sen ngâm chanh dây & bánh đa mè', detail: 'Rau răm, ớt sừng, bánh đa nướng phồng trên than hoa' },
      { name: 'Cà chua giống cũ Đà Lạt & phô mai burrata tươi', detail: 'Sốt dầu nghệ Phú Quốc, bánh mì nướng giòn, lá quế tây' },
      { name: 'Cà tím nướng củi nhãn & đậu hũ tương Bần', detail: 'Hành phi, đậu phộng rang, nấm đông cô xào gừng' },
      { name: 'Nấm đùi gà nướng tiêu đỏ Phú Quốc', detail: 'Bơ tỏi nướng, thì là tươi, sốt sữa chua tỏi nướng' },
      { name: 'Cơm niêu cháy giòn & cà ri đậu lăng khoai lang mật', detail: 'Gạo ST25 cháy vàng, cốt dừa Bến Tre, hành tím phi' },
      { name: 'Chè hạt sen nhãn nhục đường phèn ướp hoa mộc', detail: 'Hạt sen Huế, nhãn nhục Hưng Yên, trà hoa lài ủ ấm' },
    ],
  },
]

export const TASTING_PAGE = {
  title: 'Thực đơn nếm thử',
  intro: 'Hai thực đơn trọn bữa thay đổi theo mùa, phục vụ đồng loạt cho cả bàn. Chọn gói ghép rượu vang hoặc trà thủ công để nhân viên rót kèm từng món.',
  guests: 'Số khách',
  pairing: 'Ghép rượu vang / trà thủ công',
  perGuest: '/ khách',
  total: 'Tạm tính',
  totalNote: 'Chưa bao gồm thuế VAT và 10% phí phục vụ chia đều cho cả bếp và sảnh.',
  book: 'Đặt thực đơn này',
  courses: 'món',
  dietary: 'Bếp điều chỉnh món theo dị ứng nếu bạn báo trước khi đặt bàn. Với Thực đơn Vườn Mộc thuần chay, vui lòng báo trước ít nhất 1 ngày.',
}

// ---------------------------------------------------------------------------
// Quầy bếp trưởng (Chef's table)

export const CHEFS_TABLE = {
  title: 'Quầy bếp trưởng',
  intro: '8 ghế ngồi sát khu bếp mở, ba tối mỗi tuần. Bếp trưởng Trần Minh Khôi lên thực đơn riêng theo mẻ hải sản và rau củ trong ngày, trò chuyện trực tiếp về từng món khi vừa nhấc khỏi bếp than.',
  seats: 8,
  price: 1950000,
  time: '19:00',
  nights: [4, 5, 6] as number[],
  facts: [
    { label: 'Số ghế', value: '8 ghế tại một quầy mở' },
    { label: 'Lịch mở', value: 'Thứ Năm, Thứ Sáu, Thứ Bảy' },
    { label: 'Khung giờ', value: '19:00, khoảng 3 tiếng' },
    { label: 'Mức giá', value: '1.950.000đ / khách, chưa gồm đồ uống ghép món' },
  ],
  pick: 'Chọn buổi tối',
  seatsLabel: 'Số ghế',
  seatsLeft: (n: number) => (n === 0 ? 'Đã hết ghế' : `Còn ${n} ghế`),
  request: 'Gửi yêu cầu giữ ghế',
  policy: 'Bếp giữ ghế trong 48 giờ trong lúc xác nhận qua email. Hủy trong vòng 72 giờ trước giờ dùng bữa sẽ tính toàn bộ chi phí suất ăn.',
  success: 'Đã nhận yêu cầu giữ ghế',
  successBody: (ref: string) => `Mã giữ ghế ${ref}. Bếp sẽ xác nhận qua email trong vòng 1 ngày. Yêu cầu đã được lưu trong mục Lịch đặt của bạn.`,
}

// ---------------------------------------------------------------------------
// Rượu vang & trà thủ công

export type WineStyle = 'sparkling' | 'white' | 'orange' | 'rose' | 'red' | 'sweet'
export const WINE_STYLES: { id: WineStyle; label: string }[] = [
  { id: 'sparkling', label: 'Vang sủi' },
  { id: 'white', label: 'Vang trắng' },
  { id: 'orange', label: 'Vang cam (ủ vỏ)' },
  { id: 'rose', label: 'Vang hồng' },
  { id: 'red', label: 'Vang đỏ' },
  { id: 'sweet', label: 'Vang ngọt & trà ủ' },
]

export type Wine = {
  id: string
  name: string
  producer: string
  region: string
  vintage: number | 'NV'
  style: WineStyle
  glass?: number
  bottle: number
  note: string
}

export const WINES: Wine[] = [
  { id: 'w1', name: 'Brut Rosé', producer: 'Billecart-Salmon', region: 'Champagne, Pháp', vintage: 'NV', style: 'sparkling', glass: 420000, bottle: 2650000, note: 'Dâu rừng, bánh mì nướng, bọt mịn đều' },
  { id: 'w2', name: 'Crémant de Loire Blanc de Blancs', producer: 'Domaine de la Taille aux Loups', region: 'Loire, Pháp', vintage: 2021, style: 'sparkling', bottle: 1580000, note: 'Chanh vàng, đá vôi, hạnh nhân rang' },
  { id: 'w3', name: 'Pét-Nat Chenin', producer: 'Les Capriades', region: 'Touraine, Pháp', vintage: 'NV', style: 'sparkling', glass: 290000, bottle: 1350000, note: 'Táo xanh, hoa kim ngân, sủi bọt nhẹ' },
  { id: 'w4', name: 'Chablis 1er Cru Vaillons', producer: 'Domaine Christian Moreau', region: 'Burgundy, Pháp', vintage: 2022, style: 'white', glass: 390000, bottle: 2150000, note: 'Vỏ chanh, khoáng mặn, hợp hải sản nướng' },
  { id: 'w5', name: 'Grüner Veltliner', producer: 'Hiedler', region: 'Kamptal, Áo', vintage: 2023, style: 'white', glass: 260000, bottle: 1180000, note: 'Tiêu trắng, chanh xanh, đậu Hà Lan giòn' },
  { id: 'w6', name: 'Assyrtiko', producer: 'Gaia', region: 'Santorini, Hy Lạp', vintage: 2023, style: 'white', bottle: 1650000, note: 'Vị mặn biển, bưởi hồng, hậu vị sắc gọn' },
  { id: 'w7', name: 'Riesling Trocken', producer: 'Dr. Loosen', region: 'Mosel, Đức', vintage: 2022, style: 'white', glass: 270000, bottle: 1290000, note: 'Lê chín, đào trắng, độ chua tươi cắt béo' },
  { id: 'w8', name: 'Rkatsiteli Qvevri', producer: 'Pheasant’s Tears', region: 'Kakheti, Georgia', vintage: 2021, style: 'orange', glass: 310000, bottle: 1490000, note: 'Mơ khô, trà đen, chát nhẹ hợp món kho' },
  { id: 'w9', name: 'Ribolla Gialla', producer: 'Gravner', region: 'Friuli, Ý', vintage: 2015, style: 'orange', bottle: 4650000, note: 'Màu hổ phách, hạt óc chó, vỏ cam khô' },
  { id: 'w10', name: 'Côtes de Provence Rosé', producer: 'Château Minuty', region: 'Provence, Pháp', vintage: 2023, style: 'rose', glass: 260000, bottle: 1220000, note: 'Dưa hấu, bưởi đào, khô thanh dễ uống' },
  { id: 'w11', name: 'Bandol Rosé', producer: 'Domaine Tempier', region: 'Provence, Pháp', vintage: 2023, style: 'rose', bottle: 2280000, note: 'Đào chín, thảo mộc khô, hậu vị đậm đà' },
  { id: 'w12', name: 'Pinot Noir', producer: 'Felton Road', region: 'Central Otago, New Zealand', vintage: 2021, style: 'red', glass: 440000, bottle: 2550000, note: 'Anh đào đen, đất ẩm, cấu trúc mượt' },
  { id: 'w13', name: 'Morgon Côte du Py', producer: 'Jean Foillard', region: 'Beaujolais, Pháp', vintage: 2023, style: 'red', glass: 320000, bottle: 1620000, note: 'Trái cây đỏ giòn, hoa tím, uống mát nhẹ' },
  { id: 'w14', name: 'Côte-Rôtie Syrah', producer: 'Domaine Jamet', region: 'Rhône, Pháp', vintage: 2019, style: 'red', bottle: 4800000, note: 'Thịt xông khói, tiêu đen, mâm xôi chín' },
  { id: 'w15', name: 'Barbaresco', producer: 'Produttori del Barbaresco', region: 'Piedmont, Ý', vintage: 2020, style: 'red', glass: 460000, bottle: 2450000, note: 'Hoa hồng khô, mận chín, hợp sườn bò nướng' },
  { id: 'w16', name: 'Saperavi', producer: 'Orgo', region: 'Kakheti, Georgia', vintage: 2020, style: 'red', bottle: 1480000, note: 'Mận đen, lựu đỏ, vị chát chắc tay' },
  { id: 'w17', name: 'Trà Shan Tuyết ủ lạnh lên men nhẹ', producer: 'Bếp Nhà Mộc', region: 'Hà Giang, Việt Nam', vintage: 2026, style: 'sweet', glass: 180000, bottle: 780000, note: 'Mật hoa rừng, hậu ngọt thanh, 0% cồn' },
  { id: 'w18', name: 'Tokaji Aszú 5 Puttonyos', producer: 'Royal Tokaji', region: 'Tokaj, Hungary', vintage: 2017, style: 'sweet', glass: 390000, bottle: 2350000, note: 'Mứt cam, gừng tươi, mật ong rừng' },
]

export const WINE_PAGE = {
  title: 'Rượu vang & trà',
  intro: 'Khoảng 180 đầu chai chọn lọc để đi cùng nước mắm nhĩ, khói than hoa và vị chua cay của món Việt, bên cạnh các dòng trà Shan Tuyết ủ lạnh không cồn. Hỏi sommelier Nguyễn Quốc Bảo nếu bạn muốn thử chai ngoài danh sách.',
  search: 'Tìm tên rượu, giống nho hoặc vùng trồng',
  byGlass: 'Chỉ xem loại rót theo ly',
  sortLabel: 'Sắp xếp',
  sorts: [
    { value: 'style', label: 'Theo dòng rượu' },
    { value: 'price-asc', label: 'Giá từ thấp đến cao' },
    { value: 'price-desc', label: 'Giá từ cao đến thấp' },
  ],
  glass: 'Ly',
  bottle: 'Chai',
  shortlist: 'Danh sách đã lưu',
  shortlistEmpty: 'Chạm biểu tượng đánh dấu ở bất kỳ chai nào để giữ danh sách chọn sẵn cho bữa tối. Danh sách lưu ngay trên thiết bị này.',
  save: 'Lưu vào danh sách',
  saved: 'Đã lưu vào danh sách',
  empty: 'Không tìm thấy chai nào phù hợp. Thử dòng khác hoặc xoá từ khoá tìm kiếm.',
  corkage: 'Phí mở chai mang theo là 550.000đ/chai, tối đa 2 chai mỗi bàn; miễn phí mở 1 chai cho mỗi chai bạn chọn từ hầm rượu của quán.',
}

// ---------------------------------------------------------------------------
// Đặt mang về (Takeaway)

export const TAKEAWAY = {
  title: 'Mang về',
  intro: 'Hộp cơm Việt mang về cho bữa tối tại nhà và tiệc nhỏ, nhận tại cửa hông 28 Ngô Văn Năm từ 17:00. Đóng hộp bã mía phân hủy sinh học, cơm niêu giữ riêng lớp cháy giòn, nước chấm đóng hũ thủy tinh nhỏ.',
  pickupDay: 'Ngày nhận',
  pickupTime: 'Giờ nhận',
  bagTitle: 'Giỏ mang về',
  bagEmpty: 'Giỏ đang trống. Thêm món từ thực đơn bên cạnh để bắt đầu đặt.',
  subtotal: 'Tạm tính',
  checkout: 'Thông tin người nhận',
  place: 'Đặt đơn mang về',
  name: 'Họ và tên',
  phone: 'Số điện thoại',
  email: 'Email',
  notes: 'Ghi chú cho bếp',
  notesHint: 'Dị ứng thực phẩm, số bộ muỗng đũa, tách riêng nước chấm hoặc ít cay.',
  maxItems: 30,
  payNote: 'Thanh toán khi đến nhận món. Đây là biểu mẫu demo: hệ thống không thu tiền thật.',
  success: 'Đã ghi nhận đơn mang về',
  successBody: (ref: string, when: string) => `Đơn ${ref} sẽ sẵn sàng vào ${when}. Bếp sẽ nhắn tin nếu có thay đổi.`,
  another: 'Đặt thêm đơn mới',
  recent: 'Đơn gần đây trên thiết bị này',
  categoriesLabel: 'Chuyển nhanh tới nhóm món',
}

// ---------------------------------------------------------------------------
// Sự kiện

export type RestaurantEvent = {
  id: string
  title: string
  date: string
  time: string
  price: number
  seats: number
  seatsLeft: number
  photo: string
  summary: string
}

export const EVENTS: RestaurantEvent[] = [
  {
    id: 'tiec-dong-chi',
    title: 'Tiệc bàn dài đêm Đông Chí',
    date: '2026-12-20',
    time: '19:00',
    price: 1350000,
    seats: 40,
    seatsLeft: 14,
    photo: PHOTOS.eventSupper,
    summary: 'Bàn tiệc dài quây quần cuối năm với 6 món nướng than hoa, cơm niêu cá bống kho tộ và một ly vang đỏ đầu bữa.',
  },
  {
    id: 'lop-nau-hai-san',
    title: 'Lớp bếp sáng: cá biển & nước mắm nhĩ',
    date: '2026-12-06',
    time: '11:00',
    price: 980000,
    seats: 12,
    seatsLeft: 3,
    photo: PHOTOS.eventClass,
    summary: 'Một buổi sáng trong bếp cùng bếp trưởng Trần Minh Khôi: sơ chế cá chẽm, pha sốt nghệ nướng lá chuối rồi ngồi dùng bữa trưa tại quầy.',
  },
  {
    id: 'dem-vang-tra',
    title: 'Đêm thử rượu vang ủ vỏ & trà Shan Tuyết',
    date: '2027-01-14',
    time: '18:30',
    price: 890000,
    seats: 24,
    seatsLeft: 9,
    photo: PHOTOS.wine,
    summary: 'Sommelier Nguyễn Quốc Bảo rót 6 dòng vang ủ vỏ và trà lên men lạnh, đi kèm các đĩa đồ nướng than hoa cỡ nhỏ.',
  },
  {
    id: 'tiec-xuan',
    title: 'Bữa tối giao mùa: hải sản đầu xuân',
    date: '2027-03-20',
    time: '19:00',
    price: 1550000,
    seats: 40,
    seatsLeft: 0,
    photo: PHOTOS.eventFish,
    summary: 'Thực đơn 7 món đón mẻ cá biển, tôm sú và rau mầm đầu mùa, kết thúc bằng chè hạt sen ướp hoa mộc.',
  },
]

export const EVENTS_COPY = {
  book: 'Đặt chỗ',
  soldOut: 'Đã hết chỗ',
  seatsLeft: (n: number) => (n === 0 ? 'Đã hết chỗ' : n <= 4 ? `Chỉ còn ${n} chỗ` : `Còn ${n} chỗ`),
  seatsLabel: 'Số chỗ',
  perSeat: '/ khách',
  confirm: 'Xác nhận đặt chỗ',
  success: 'Đã giữ chỗ sự kiện',
  successBody: (ref: string) => `Mã tham chiếu ${ref}. Vé của bạn đã lưu trong mục Lịch đặt của bạn và gửi qua email.`,
}

// ---------------------------------------------------------------------------
// Đặt bàn & Lịch đặt của bạn

export const RESERVE = {
  title: 'Đặt bàn',
  intro: 'Nhận đặt bàn trước tối đa 60 ngày cho nhóm từ 1 đến 6 khách. Với nhóm đông hơn hoặc đặt tiệc riêng, hãy gửi tin nhắn cho bếp.',
  date: 'Ngày dùng bữa',
  party: 'Số khách',
  time: 'Khung giờ',
  menu: 'Hình thức thực đơn',
  menus: [
    { value: 'a-la-carte', label: 'Gọi món (À la carte)' },
    { value: 'bep-nha-moc', label: 'Thực đơn Bếp Nhà Mộc — 1.450.000đ/khách' },
    { value: 'vuon-moc', label: 'Thực đơn Vườn Mộc (Chay) — 1.150.000đ/khách' },
  ],
  seating: 'Khu vực chỗ ngồi',
  seatings: [
    { value: 'dining', label: 'Phòng ăn chính' },
    { value: 'window', label: 'Cạnh cửa sổ' },
    { value: 'bar', label: 'Quầy rượu' },
  ],
  occasion: 'Dịp đặc biệt',
  occasions: [
    { value: '', label: 'Bữa tối thường ngày' },
    { value: 'birthday', label: 'Sinh nhật' },
    { value: 'anniversary', label: 'Kỷ niệm' },
    { value: 'business', label: 'Tiếp khách / đối tác' },
    { value: 'celebration', label: 'Tụ họp gia đình' },
  ],
  name: 'Họ và tên',
  email: 'Email',
  phone: 'Số điện thoại',
  notes: 'Dị ứng thực phẩm và ghi chú',
  policy: 'Tôi đồng ý rằng bàn được giữ tối đa 15 phút, và việc hủy thực đơn trải nghiệm trong vòng 24 giờ trước giờ hẹn sẽ tính phí 500.000đ/khách.',
  submit: 'Xác nhận đặt bàn',
  loadingTimes: 'Đang kiểm tra lịch bàn trống',
  closed: 'Quán nghỉ vào ngày này. Bếp Nhà Mộc mở cửa từ Thứ Tư đến Chủ Nhật.',
  full: 'Ngày này đã kín bàn. Bạn thử chọn ngày khác hoặc xem Quầy bếp trưởng nhé.',
  pickDate: 'Chọn ngày để xem các khung giờ còn trống.',
  success: 'Đã xác nhận đặt bàn',
  successBody: (ref: string) => `Mã đặt bàn ${ref}. Thư xác nhận đang được gửi đi và lịch hẹn đã lưu tại mục Lịch đặt của bạn.`,
  plans: 'Lịch đặt của bạn',
  plansIntro: 'Các lượt đặt bàn, yêu cầu Quầy bếp trưởng và vé sự kiện đã thực hiện trên thiết bị này.',
  plansEmpty: 'Chưa có lịch đặt nào. Bàn đã đặt và vé sự kiện sẽ hiển thị ngay tại đây.',
  cancel: 'Hủy lịch',
  cancelled: 'Đã hủy',
  cancelTitle: 'Hủy lượt đặt này?',
  cancelBody: 'Bếp sẽ nhường lại chỗ cho khách khác. Thao tác này không thể hoàn tác.',
  keep: 'Giữ lại lịch',
  confirmCancel: 'Xác nhận hủy',
  past: 'Đã qua',
}

// ---------------------------------------------------------------------------
// Về bếp

export const ABOUT = {
  title: 'Về bếp',
  heading: 'Từ gian bếp miền Trung đến phòng ăn 40 chỗ giữa Quận 1',
  body: [
    'Bếp trưởng Trần Minh Khôi lớn lên bên gian bếp củi miền Trung, rồi dành 12 năm đứng bếp tại TP.HCM trước khi mở Bếp Nhà Mộc trong căn nhà phố cũ trên đường Ngô Văn Năm.',
    'Món ăn giữ cốt vị Việt bằng nguyên liệu đi thẳng từ vùng gốc: nước mắm Phú Quốc ủ thùng gỗ hơn 12 tháng, tiêu đỏ Phú Quốc giã dập ngay trước khi lên đĩa, hải sản đánh bắt trong ngày từ Phan Thiết và Nha Trang, rau củ hữu cơ từ nhà vườn Đà Lạt.',
  ],
  values: [
    { title: 'Lửa củi nhãn & than hoa', body: 'Mọi món nướng đều đi qua vỉ than hoa nóng già để lớp vỏ xém thơm mà thịt bên trong vẫn giữ nước.' },
    { title: 'Cơm niêu nấu từng nồi', body: 'Gạo ST25 vo ráo, nấu trong niêu đất đến khi dậy mùi thơm và tạo lớp cháy vàng giòn ở đáy nồi.' },
    { title: 'Nguyên liệu rõ vùng gốc', body: 'Nước mắm nhĩ ủ thùng gỗ Phú Quốc, cua gạch Năm Căn, bưởi Năm Roi và hải sản ghe ngày cập bến mỗi sáng.' },
  ],
  producersTitle: 'Nguồn nguyên liệu của bếp',
  producers: [
    { name: 'Nhà thùng Phú Quốc', what: 'Nước mắm nhĩ cá cơm ủ thùng gỗ và tiêu đỏ chín cây' },
    { name: 'Ghe ngày Phan Thiết & Nha Trang', what: 'Bạch tuộc, cá chẽm biển, sò điệp và tôm sú tươi' },
    { name: 'Vựa cua Năm Căn, Cà Mau', what: 'Cua gạch tuyển chọn từng con mỗi tuần' },
    { name: 'Nhà vườn hữu cơ Đà Lạt', what: 'Cà chua giống cũ, củ cải đỏ, củ dền và rau thơm' },
    { name: 'Nông trại Bến Tre & Vĩnh Long', what: 'Bưởi Năm Roi, dừa xiêm và nước cốt dừa ép tươi' },
  ],
  team: [
    { name: 'Trần Minh Khôi', role: 'Bếp trưởng & người sáng lập' },
    { name: 'Nguyễn Quốc Bảo', role: 'Chuyên gia rượu vang & trà' },
    { name: 'Lê Thanh Thảo', role: 'Bếp trưởng bánh & chè' },
    { name: 'Phạm Gia Huy', role: 'Quản lý phòng ăn' },
  ],
  visit: 'Tìm đến Bếp Nhà Mộc',
  contactTitle: 'Nhắn cho bếp',
  contactIntro: 'Đặt tiệc riêng, báo chí hoặc câu hỏi trước chuyến ghé thăm. Bếp phản hồi trong vòng 1 ngày.',
  topics: [
    { value: '', label: 'Chọn chủ đề' },
    { value: 'private', label: 'Đặt tiệc riêng, 10 đến 40 khách' },
    { value: 'visit', label: 'Câu hỏi về bữa tối sắp tới' },
    { value: 'press', label: 'Truyền thông & báo chí' },
    { value: 'other', label: 'Nội dung khác' },
  ],
  topic: 'Chủ đề',
  name: 'Họ và tên',
  email: 'Email',
  message: 'Lời nhắn',
  send: 'Gửi tin nhắn',
  sent: 'Cảm ơn bạn, bếp đã nhận được tin nhắn và sẽ phản hồi trong vòng 1 ngày.',
}

export const FOOTER = {
  newsletter: 'Thư từ gian bếp',
  newsletterBody: 'Mỗi mùa một bức thư ngắn: thực đơn mới, buổi tiệc tối và đôi khi là vài mẹo kho nấu từ gian bếp.',
  email: 'Địa chỉ email',
  subscribe: 'Đăng ký',
  subscribed: 'Bạn đã có tên trong danh sách. Lá thư tiếp theo sẽ gửi khi sang mùa mới.',
  visit: 'Địa chỉ',
  hours: 'Giờ mở cửa',
  explore: 'Khám phá',
  styleguide: 'Hệ thống thiết kế',
  legal: 'Website Concept Demo · Trình diễn giao diện mẫu nhà hàng ẩm thực Việt đương đại',
}

export const NOT_FOUND = {
  title: 'Trang này không có trong thực đơn',
  body: 'Đường dẫn bạn tìm đã được chuyển đi hoặc không tồn tại. Gian bếp vẫn đang đỏ lửa.',
  home: 'Về trang chủ',
  menu: 'Xem thực đơn',
}
