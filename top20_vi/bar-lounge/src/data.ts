export const SITE = {
  name: 'Phố Đêm',
  role: 'Cocktail & Lounge Rooftop',
  tagline: 'Cocktail Việt, nhạc sống và những đêm muộn trên tầng 12 Quận 1.',
  address: ['Tầng 12, 91 Nam Kỳ Khởi Nghĩa', 'Phường Bến Nghé, Quận 1, TP.HCM'],
  phone: '028 3822 0146',
  phoneHref: 'tel:+842838220146',
  email: 'hello@phodem.vn',
  instagram: 'https://www.instagram.com/',
  mapsUrl: 'https://www.openstreetmap.org/',
}

export const HOURS: { day: string; open: string | null; close: string | null }[] = [
  { day: 'Chủ nhật', open: '16:00', close: '23:00' },
  { day: 'Thứ hai', open: null, close: null },
  { day: 'Thứ ba', open: '17:00', close: '00:00' },
  { day: 'Thứ tư', open: '17:00', close: '00:00' },
  { day: 'Thứ năm', open: '17:00', close: '01:00' },
  { day: 'Thứ sáu', open: '17:00', close: '02:00' },
  { day: 'Thứ bảy', open: '16:00', close: '02:00' },
]

export type Photo = { src: string; alt: string }

export const PHOTOS = {
  hero: { src: '/images/hero.webp', alt: 'Khách nâng ly trong không gian lounge ánh nến' },
  hiddenNights: { src: '/images/hidden-nights.webp', alt: 'Bàn dài thắp nến cho bữa tối supper club' },
  shiningSparkle: { src: '/images/shining-sparkle.webp', alt: 'Vũ công mặc sequin dưới ánh đèn neon hồng' },
  jazz: { src: '/images/jazz.webp', alt: 'Bộ ba jazz diễn trên sân khấu nhỏ dưới đèn vàng' },
  backbar: { src: '/images/backbar.webp', alt: 'Quầy bar ngược sáng với kệ chai và đèn thả đồng' },
  garden: { src: '/images/garden.webp', alt: 'Khu vườn trên cao lúc hoàng hôn dưới dây đèn' },
  ballroom: { src: '/images/ballroom.webp', alt: 'Phòng tiệc với đèn chùm pha lê và bàn tròn khăn kem' },
  velvetRoom: { src: '/images/velvet-room.webp', alt: 'Ghế nhung xanh cạnh đèn đồng thấp và máy quay đĩa' },
  coupe: { src: '/images/coupe.webp', alt: 'Cocktail vàng nhạt trong ly coupe với vỏ chanh xoắn' },
  negroni: { src: '/images/negroni.webp', alt: 'Ly negroni với một viên đá lớn' },
  candles: { src: '/images/candles.webp', alt: 'Nến lung linh trên mặt bàn đá cẩm thạch' },
  disco: { src: '/images/disco.webp', alt: 'Quả cầu gương tỏa sáng khắp sàn nhảy' },
  whisky: { src: '/images/whisky.webp', alt: 'Whisky trong ly pha lê cạnh đĩa phô mai' },
  champagne: { src: '/images/champagne.webp', alt: 'Sâm banh rót vào tháp ly coupe' },
  vinyl: { src: '/images/vinyl.webp', alt: 'Đĩa than đang quay trên bàn xoay ở quầy bar' },
} satisfies Record<string, Photo>

export type PhotoKey = keyof typeof PHOTOS

export type EventCategory = 'Nhạc sống' | 'Đêm DJ' | 'Nếm thử' | 'Tiệc tối'
export const EVENT_CATEGORIES: EventCategory[] = ['Nhạc sống', 'Đêm DJ', 'Nếm thử', 'Tiệc tối']

type EventSeed = {
  slug: string
  title: string
  category: EventCategory
  when: [weekday: number, weeksAhead: number]
  start: string
  end: string
  price: number
  capacity: number
  remaining: number
  photo: PhotoKey
  summary: string
  description: string[]
  lineup: string[]
  includes: string[]
}

const EVENT_SEEDS: EventSeed[] = [
  {
    slug: 'hidden-nights',
    title: 'Đêm Kín',
    category: 'Tiệc tối',
    when: [6, 0],
    start: '19:00',
    end: '23:00',
    price: 850000,
    capacity: 40,
    remaining: 0,
    photo: 'hiddenNights',
    summary: 'Bữa tối sau kệ sách, một bàn dài thắp nến, năm món và bộ ba jazz kẹp ở góc phòng.',
    description: [
      'Mỗi tháng một lần, chúng tôi đóng cửa phòng sau, thắp hết nến và kê một bàn dài. Bếp làm năm món nhỏ, quầy bar pha riêng một ly cho từng món.',
      'Bộ ba piano chơi từ 8 giờ đến khuya. Bàn dài ngồi chung, nên hãy đến với tinh thần làm quen người ngồi cạnh.',
    ],
    lineup: ['Bộ ba Phố Đêm', 'Bếp trưởng Thuỳ An', 'Trưởng quầy bar Việt Long'],
    includes: ['Ly chào mừng', 'Năm món kèm cocktail pairing', 'Chỗ ngồi riêng ở bàn dài'],
  },
  {
    slug: 'shining-sparkle',
    title: 'Lấp Lánh',
    category: 'Đêm DJ',
    when: [6, 1],
    start: '21:00',
    end: '02:00',
    price: 250000,
    capacity: 160,
    remaining: 46,
    photo: 'shiningSparkle',
    summary: 'Kim tuyến, disco remix và quả cầu gương quay tới 2 giờ sáng.',
    description: [
      'DJ thường trú lục lại những đĩa disco, boogie và house làm nên tên tuổi Phố Đêm. Dress code là chút lấp lánh, đội cửa luôn tay sẵn kim tuyến.',
      'Vé gồm một ly cocktail tươi mát lúc vào. Nhóm sáu người trở lên có thể giữ bàn.',
    ],
    lineup: ['DJ Minh Tú', 'Faye & The Mirrorball', 'Thường trú: DJ Uyên Nhi'],
    includes: ['Vào cửa từ 21:00', 'Một ly cocktail chào mừng', 'Gửi áo khoác'],
  },
  {
    slug: 'pho-dem-jazz',
    title: 'Jazz Phố Đêm',
    category: 'Nhạc sống',
    when: [4, 1],
    start: '19:30',
    end: '23:00',
    price: 200000,
    capacity: 80,
    remaining: 22,
    photo: 'jazz',
    summary: 'Hai set nhạc chuẩn và phần jam khuya mở cho ai mang theo nhạc cụ.',
    description: [
      'Cách tuần một lần, một ban tứ tấu khách mời chơi hai set gồm nhạc chuẩn, ballad và vài bản bất ngờ. Sau 11 giờ sân khấu mở cho bất kỳ ai cầm theo nhạc cụ.',
      'Ghế lounge theo thứ tự đến trước; vé đặt trước giữ chỗ ở quầy bar hoặc bàn thấp.',
    ],
    lineup: ['Ban tứ tấu Hoài Thu', 'Jam mở từ 23:00'],
    includes: ['Hai set nhạc sống', 'Ghế lounge đặt trước', 'Đồ ăn nhẹ tại quầy'],
  },
  {
    slug: 'negroni-masterclass',
    title: 'Lớp học Negroni',
    category: 'Nếm thử',
    when: [3, 2],
    start: '18:30',
    end: '20:30',
    price: 550000,
    capacity: 16,
    remaining: 0,
    photo: 'negroni',
    summary: 'Cùng đội bar khuấy ba ly kinh điển và ba ly nhà làm, rồi mang công thức về nhà.',
    description: [
      'Gin, vermouth và bitters chia đều nghe rất dễ, cho tới khi bạn bắt đầu đổi một thành phần. Long hướng dẫn từng ly: bản kinh điển, Sbagliato, Boulevardier, rồi ba biến tấu của Phố Đêm.',
      'Bạn tự pha từng ly tại quầy. Lớp giới hạn 16 khách để ai cũng có góc làm riêng.',
    ],
    lineup: ['Việt Long, trưởng quầy bar'],
    includes: ['Sáu ly cocktail tự pha', 'Đồ ăn nhẹ', 'Thẻ công thức in sẵn'],
  },
  {
    slug: 'midnight-disco',
    title: 'Disco Nửa Đêm',
    category: 'Đêm DJ',
    when: [5, 2],
    start: '22:00',
    end: '02:00',
    price: 150000,
    capacity: 160,
    remaining: 88,
    photo: 'disco',
    summary: 'Lounge biến thành sàn nhảy từ 10 giờ tối. Đèn mờ, nhạc đủ lớn.',
    description: [
      'Chúng tôi dời ghế bành sang một bên, hạ đèn và để thùng đĩa than làm việc. Có Italo, soul và những bài bạn quên là mình từng thích.',
    ],
    lineup: ['DJ Quốc Bảo', 'Thường trú: DJ Uyên Nhi'],
    includes: ['Vào cửa từ 22:00', 'Gửi áo khoác'],
  },
  {
    slug: 'smoke-and-oak',
    title: 'Khói & Gỗ Sồi',
    category: 'Nếm thử',
    when: [2, 3],
    start: '19:00',
    end: '21:00',
    price: 650000,
    capacity: 20,
    remaining: 9,
    photo: 'whisky',
    summary: 'Sáu loại whisky từ than bùn tới thùng sherry, kèm đĩa phô mai ghép riêng.',
    description: [
      'Buổi nếm có hướng dẫn với sáu loại whisky, từ Lowland nhẹ tới Islay nồng khói. Mỗi ly đi kèm một miếng phô mai do quầy bếp chọn.',
    ],
    lineup: ['Khách mời nếm: Hoàng Nam'],
    includes: ['Sáu ly nếm', 'Đĩa phô mai ghép', 'Ghi chú nếm mang về'],
  },
  {
    slug: 'vinyl-sundays',
    title: 'Chủ Nhật Đĩa Than',
    category: 'Nhạc sống',
    when: [0, 1],
    start: '16:00',
    end: '22:00',
    price: 0,
    capacity: 90,
    remaining: 90,
    photo: 'vinyl',
    summary: 'Mang đĩa tới, chúng tôi bật. Vào cửa miễn phí, cocktail chiều thong thả.',
    description: [
      'Máy quay đĩa nằm trên quầy bar cả ngày Chủ nhật. Mang đĩa đến và chúng tôi sẽ bật lên; đĩa hay nhất tối đó được một vòng đồ uống cho cả bàn.',
      'Miễn phí vào cửa. Đặt trước để giữ bàn ở khu lounge.',
    ],
    lineup: ['Đội bar Phố Đêm dẫn chuyện'],
    includes: ['Vào cửa miễn phí', 'Bàn lounge đặt trước'],
  },
  {
    slug: 'champagne-supper',
    title: 'Tiệc Sâm Banh',
    category: 'Tiệc tối',
    when: [6, 3],
    start: '19:00',
    end: '23:30',
    price: 1150000,
    capacity: 36,
    remaining: 14,
    photo: 'champagne',
    summary: 'Bốn loại sâm banh nhà vườn, bốn món và tháp ly lúc nửa đêm.',
    description: [
      'Một bàn dài ở khu Atrium, bốn loại sâm banh nhà vườn rót bởi chính người làm ra chúng, thực đơn viết quanh vị bọt.',
    ],
    lineup: ['Bếp trưởng Thuỳ An', 'Nhà vườn khách mời: Maison Albrecht'],
    includes: ['Bốn món', 'Bốn ly sâm banh', 'Tháp ly lúc nửa đêm'],
  },
]

export type VenueEvent = Omit<EventSeed, 'when'> & { date: string }

export function isoDate(d: Date) {
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
}

function nextWeekday(from: Date, weekday: number, weeksAhead: number) {
  const d = new Date(from.getFullYear(), from.getMonth(), from.getDate())
  const diff = (weekday - d.getDay() + 7) % 7 || 7
  d.setDate(d.getDate() + diff + weeksAhead * 7)
  return d
}

export function buildEvents(today = new Date()): VenueEvent[] {
  return EVENT_SEEDS.map(({ when, ...e }) => ({ ...e, date: isoDate(nextWeekday(today, when[0], when[1])) })).sort(
    (a, b) => a.date.localeCompare(b.date) || a.start.localeCompare(b.start),
  )
}

export const EVENTS = buildEvents()
export const findEvent = (slug: string | undefined) => EVENTS.find((e) => e.slug === slug)

export type Space = {
  slug: string
  name: string
  kind: string
  photo: PhotoKey
  summary: string
  seated: number
  standing: number
  minimumSpend: number
  features: string[]
}

export const SPACES: Space[] = [
  {
    slug: 'rooftop-garden',
    name: 'Vườn Trời',
    kind: 'Ngoài trời',
    photo: 'garden',
    summary:
      'Khu vườn trên cao nhìn ra phố, đèn dây, cây cọ và mái che cho đêm se lạnh. Hợp cho tiệc cuối tuần và giờ hoàng hôn kéo dài.',
    seated: 60,
    standing: 120,
    minimumSpend: 25000000,
    features: ['Quầy bar riêng ngoài trời', 'Mái che và đèn sưởi', 'Hệ thống âm thanh cho DJ', 'Lối đi không bậc'],
  },
  {
    slug: 'atrium-backbar',
    name: 'Atrium Quầy Sau',
    kind: 'Tiệc tối',
    photo: 'ballroom',
    summary:
      'Phòng lớn dưới mái kính: đèn chùm, quầy bar riêng và chỗ cho bàn dài hoặc bàn tròn. Dành cho tiệc tối, ra mắt sản phẩm và tiệc cưới.',
    seated: 90,
    standing: 180,
    minimumSpend: 40000000,
    features: ['Quầy bar riêng và bartender', 'Thực đơn set của bếp trưởng', 'Sân khấu và máy chiếu', 'Gửi áo khoác'],
  },
  {
    slug: 'phong-nhung',
    name: 'Phòng Nhung',
    kind: 'Riêng tư',
    photo: 'velvetRoom',
    summary:
      'Sau kệ sách: nhung xanh, đèn thấp và máy quay đĩa. Phòng lounge kín cho sinh nhật, buổi nếm và những đêm chỉ nên biết trong nhóm bạn.',
    seated: 18,
    standing: 30,
    minimumSpend: 9000000,
    features: ['Lối vào kín', 'Nhân viên phụ trách riêng', 'Danh sách nhạc của bạn', 'Set nếm cocktail'],
  },
]

export const EVENT_TYPES = ['Sinh nhật', 'Công ty', 'Cưới hoặc lễ đính hôn', 'Ra mắt sản phẩm', 'Nếm thử', 'Mục khác']

export const PACKAGES = [
  { name: 'Aperitivo', price: 380000, per: 'mỗi khách', items: ['Hai cocktail mỗi khách', 'Ba món ăn nhẹ', 'Hai giờ'] },
  { name: 'Giờ Vàng', price: 720000, per: 'mỗi khách', items: ['Ly chào mừng', 'Năm loại đồ ăn dạng bát', 'Bốn ly mỗi khách', 'Bốn giờ'] },
  { name: 'Trọn Đêm', price: 1200000, per: 'mỗi khách', items: ['Sâm banh lúc đón khách', 'Tiệc tối tại bàn', 'Quầy bar mở tới giờ đóng', 'DJ hoặc ban tam tấu'] },
]

export type MenuTag = 'Được yêu thích' | 'Không cồn' | 'Thuần chay' | 'Không gluten'
export const MENU_TAGS: MenuTag[] = ['Được yêu thích', 'Không cồn', 'Thuần chay', 'Không gluten']

export type MenuItem = { name: string; description: string; price: number; tags: MenuTag[]; abv?: string }
export type MenuSection = { id: string; label: string; intro: string; photo: PhotoKey; items: MenuItem[] }

export const MENU: MenuSection[] = [
  {
    id: 'signatures',
    label: 'Cocktail đặc trưng',
    intro: 'Đồ uống riêng của quán, đội bar viết lại theo mùa.',
    photo: 'coupe',
    items: [
      { name: 'Phố Đêm', description: 'Cognac, sung đen, rượu Amontillado, một giọt ca cao. Khuấy lạnh, rót đá lớn.', price: 250000, tags: ['Được yêu thích', 'Thuần chay', 'Không gluten'], abv: '24%' },
      { name: 'Nam Kỳ', description: 'Gin, đào trắng, hoa cúc, sâm banh.', price: 240000, tags: ['Thuần chay', 'Không gluten'], abv: '12%' },
      { name: 'Vườn Khuya', description: 'Mezcal, chartreuse xanh, dưa leo, chanh, muối biển.', price: 250000, tags: ['Thuần chay', 'Không gluten'], abv: '18%' },
      { name: 'Sour Lá Vàng', description: 'Bourbon, mật ong, chanh, lòng trắng trứng, lá vàng thực phẩm.', price: 260000, tags: ['Được yêu thích', 'Không gluten'], abv: '16%' },
      { name: 'Spritz Sông Sài Gòn', description: 'Aperitivo đại hoàng, verjus, soda, cam.', price: 210000, tags: ['Thuần chay', 'Không gluten'], abv: '8%' },
    ],
  },
  {
    id: 'classics',
    label: 'Kinh điển',
    intro: 'Những ly làm nên quán, pha đúng công thức gốc.',
    photo: 'negroni',
    items: [
      { name: 'Negroni', description: 'Gin, Campari, vermouth đỏ. Khuấy lạnh, vỏ cam.', price: 220000, tags: ['Được yêu thích', 'Thuần chay', 'Không gluten'], abv: '26%' },
      { name: 'Old Fashioned', description: 'Lúa mạch đen, đường demerara, Angostura và bitters cam.', price: 240000, tags: ['Thuần chay', 'Không gluten'], abv: '32%' },
      { name: 'Martini', description: 'Gin hoặc vodka, vermouth khô, oliu hoặc vỏ chanh. Lạnh hết mức có thể.', price: 240000, tags: ['Thuần chay', 'Không gluten'], abv: '30%' },
      { name: 'Daiquiri', description: 'Rum trắng, chanh, đường. Không gì khác.', price: 210000, tags: ['Thuần chay', 'Không gluten'], abv: '20%' },
      { name: 'Espresso Martini', description: 'Vodka, rượu cà phê, espresso pha mới.', price: 220000, tags: ['Thuần chay', 'Không gluten'], abv: '18%' },
    ],
  },
  {
    id: 'zero',
    label: 'Không cồn',
    intro: 'Cùng sự chăm chút, cùng đá, cùng bộ ly.',
    photo: 'champagne',
    items: [
      { name: 'Giờ Yên', description: 'Aperitivo không cồn, bưởi hồng, tonic.', price: 150000, tags: ['Không cồn', 'Thuần chay', 'Không gluten'] },
      { name: 'Vườn Tiệc', description: 'Dưa leo, hoa cơm cháy, chanh, soda, bạc hà.', price: 150000, tags: ['Không cồn', 'Được yêu thích', 'Thuần chay', 'Không gluten'] },
      { name: 'Anh Đào Khói', description: 'Anh đào, trà nhãn xông khói, chanh, một làn khói.', price: 160000, tags: ['Không cồn', 'Thuần chay', 'Không gluten'] },
    ],
  },
  {
    id: 'wine',
    label: 'Vang & bọt',
    intro: 'Danh sách ngắn từ các nhà vườn nhỏ, phần lớn bán theo ly.',
    photo: 'champagne',
    items: [
      { name: 'Crémant de Loire, brut', description: 'Bọt mịn, táo xanh, bánh brioche.', price: 200000, tags: ['Thuần chay', 'Không gluten'] },
      { name: 'Sâm banh nhà vườn, extra brut', description: 'Phấn, chanh, hạnh nhân. Theo ly hoặc chai.', price: 320000, tags: ['Được yêu thích', 'Không gluten'] },
      { name: 'Albariño', description: 'Mặn, đào, sáng. Từ Rías Baixas.', price: 190000, tags: ['Thuần chay', 'Không gluten'] },
      { name: 'Pinot Noir', description: 'Nhẹ, anh đào đỏ, chút đất.', price: 220000, tags: ['Không gluten'] },
    ],
  },
  {
    id: 'plates',
    label: 'Món nhắm',
    intro: 'Bếp phục vụ tới một giờ trước khi đóng cửa.',
    photo: 'candles',
    items: [
      { name: 'Gildas', description: 'Cá cơm, oliu và ớt guindilla xiên que.', price: 120000, tags: ['Không gluten'] },
      { name: 'Khoai tây chiên nấm truffle', description: 'Parmesan, muối hương thảo, sốt aioli.', price: 150000, tags: ['Được yêu thích'] },
      { name: 'Burrata', description: 'Cam đỏ, hạt dẻ cười, dầu húng quế.', price: 220000, tags: ['Không gluten'] },
      { name: 'Nấm giòn', description: 'Nấm sò, mật ớt, mè.', price: 170000, tags: ['Thuần chay'] },
      { name: 'Đĩa phô mai', description: 'Ba loại phô mai, mứt mộc qua, bánh giòn.', price: 280000, tags: [] },
    ],
  },
]

export type GalleryCategory = 'Quầy bar' | 'Sự kiện' | 'Không gian' | 'Đồ uống'
export const GALLERY_CATEGORIES: GalleryCategory[] = ['Quầy bar', 'Sự kiện', 'Không gian', 'Đồ uống']

export const GALLERY: { photo: PhotoKey; caption: string; category: GalleryCategory; tall?: boolean }[] = [
  { photo: 'hero', caption: 'Tối thứ Sáu, 9 giờ', category: 'Quầy bar', tall: true },
  { photo: 'coupe', caption: 'Ly Phố Đêm, cocktail nhà làm', category: 'Đồ uống' },
  { photo: 'garden', caption: 'Vườn Trời lúc chiều muộn', category: 'Không gian' },
  { photo: 'shiningSparkle', caption: 'Đêm Lấp Lánh', category: 'Sự kiện', tall: true },
  { photo: 'backbar', caption: 'Quầy bar sau', category: 'Quầy bar' },
  { photo: 'negroni', caption: 'Negroni, khuấy lạnh', category: 'Đồ uống', tall: true },
  { photo: 'ballroom', caption: 'Khu Atrium trong một tiệc cưới', category: 'Không gian' },
  { photo: 'jazz', caption: 'Jazz Phố Đêm', category: 'Sự kiện' },
  { photo: 'velvetRoom', caption: 'Phòng Nhung', category: 'Không gian', tall: true },
  { photo: 'candles', caption: 'Giờ cuối', category: 'Quầy bar' },
  { photo: 'disco', caption: 'Disco Nửa Đêm', category: 'Sự kiện' },
  { photo: 'whisky', caption: 'Buổi nếm Khói & Gỗ Sồi', category: 'Đồ uống' },
]

export const RESERVATION = {
  minParty: 1,
  maxParty: 10,
  windowDays: 60,
  areas: [
    { id: 'lounge', label: 'Lounge', note: 'Ghế bành và bàn thấp gần sân khấu' },
    { id: 'bar', label: 'Quầy bar', note: 'Nhìn bartender pha chế' },
    { id: 'garden', label: 'Sân vườn', note: 'Có mái che và đèn sưởi, nhìn ra phố' },
  ],
  times: ['17:00', '17:30', '18:00', '18:30', '19:00', '19:30', '20:00', '20:30', '21:00', '21:30', '22:00'],
  holdMinutes: 15,
  largeGroupNote: 'Nhóm từ 11 khách, hãy gửi yêu cầu tiệc riêng để chúng tôi lên kế hoạch cùng bạn.',
}

export const FAQ = [
  { q: 'Có cần đặt bàn trước không?', a: 'Quầy bar luôn nhận khách vãng lai. Đặt trước giữ bàn khu lounge hoặc sân vườn, nên đặt vào tối thứ Sáu và thứ Bảy.' },
  { q: 'Quán có quy định trang phục không?', a: 'Lịch sự thoải mái. Đêm DJ chúng tôi thích chút lấp lánh, nhưng không ai bị từ chối vì đi giày thể thao.' },
  { q: 'Bàn đặt trước được giữ bao lâu?', a: 'Chúng tôi giữ bàn 15 phút. Nếu đến trễ, hãy gọi điện để quán sắp xếp.' },
  { q: 'Có cho trẻ em vào không?', a: 'Khách dưới 18 tuổi đi cùng người lớn được vào khu sân vườn tới 19:00. Sau 19:00 quán dành cho khách 18+ và chúng tôi kiểm tra CCCD.' },
  { q: 'Có phục vụ khách dị ứng không?', a: 'Có. Hãy nói khi đặt bàn hoặc gọi món để bếp và quầy bar điều chỉnh. Thực đơn có đánh dấu món thuần chay và không gluten.' },
  { q: 'Quán có lối đi cho xe lăn không?', a: 'Tầng 12, sân vườn và nhà vệ sinh đều đi không bậc. Phòng Nhung đi xuống một đoạn cầu thang ngắn.' },
]

export const GETTING_HERE = [
  { label: 'Xe máy', text: 'Gửi xe miễn phí ở tầng hầm toà nhà 91 Nam Kỳ Khởi Nghĩa.' },
  { label: 'Taxi / Grab', text: 'Đến số 91 Nam Kỳ Khởi Nghĩa, lối vào sảnh ngay góc giao Lê Lợi.' },
  { label: 'Metro', text: 'Ga Bến Thành, đi bộ 4 phút theo trục Lê Lợi – Nam Kỳ Khởi Nghĩa.' },
]

export const ABOUT = {
  heading: 'Một chỗ ngồi cho mọi kiểu tối',
  body: 'Phố Đêm mở ở tầng 12 một toà nhà cũ trên đường Nam Kỳ Khởi Nghĩa. Chúng tôi pha cocktail kinh điển và cocktail theo mùa, chơi nhạc sống gần như mỗi tối và giữ đèn thấp tới khuya.',
}

export const HOME = {
  eyebrow: 'Sự kiện',
  title: ['Đêm nào cũng có', 'Điều đáng ở lại Phố Đêm'],
  intro: 'Đêm ở Phố Đêm có nhạc, có bạn, có ly cocktail đúng vị. Ghé nghe nhạc sống, đêm DJ hay buổi nếm thử, rồi về muộn hơn dự tính một chút.',
  lineupEyebrow: 'Lịch diễn',
  lineupTitle: 'Tuần này có gì',
  spacesEyebrow: 'Không gian',
  spacesTitle: 'Tiệc riêng & sự kiện đặc biệt',
}

export const EVENTS_PAGE = {
  eyebrow: 'Đang diễn ra',
  title: 'Sự kiện ở Phố Đêm',
  intro: 'Nhạc sống tối thứ Năm, DJ cuối tuần, xen giữa là nếm thử và tiệc tối. Đặt vé ở đây; khách vãng lai được vào nếu còn chỗ.',
}

export const MENU_PAGE = {
  eyebrow: 'Thực đơn',
  title: 'Đồ uống & món nhắm',
  intro: 'Cocktail theo mùa, đồ kinh điển pha đúng vị, đồ không cồn chăm chút như đồ có cồn, món nhắm phục vụ tới một giờ trước khi đóng cửa.',
}

export const PRIVATE_PAGE = {
  eyebrow: 'Tiệc riêng',
  title: 'Thuê trọn không gian',
  intro: 'Ba không gian cho 10 tới 180 khách, đội ngũ đã tổ chức từ lễ cầu hôn tới ra mắt sản phẩm, và thực đơn đồ uống viết riêng cho đêm của bạn.',
}

export const RESERVE_PAGE = {
  eyebrow: 'Đặt bàn',
  title: 'Giữ bàn cho tối nay',
  intro: 'Đặt bàn tối đa 10 khách ở khu lounge, quầy bar hoặc sân vườn. Quầy bar lúc nào cũng nhận khách vãng lai.',
}

export const BOOKINGS_PAGE = {
  eyebrow: 'Lịch của tôi',
  title: 'Những tối bạn đã đặt',
  intro: 'Bàn và vé đặt trong trình duyệt này. Huỷ ở đây, hoặc gọi điện nếu kế hoạch đổi vào phút chót.',
}

export const GALLERY_PAGE = {
  eyebrow: 'Thư viện ảnh',
  title: 'Bên trong Phố Đêm',
  intro: 'Quầy bar, các không gian và vài đêm chúng tôi còn nhớ.',
}

export const VISIT_PAGE = {
  eyebrow: 'Ghé quán',
  title: 'Tìm chúng tôi ở Nam Kỳ Khởi Nghĩa',
  intro: 'Tầng 12 toà nhà số 91, phường Bến Nghé, Quận 1, TP.HCM.',
}

export const NOT_FOUND = {
  page: { title: 'Cánh cửa này không dẫn tới đâu', body: 'Trang bạn tìm đã dời đi hoặc chưa từng tồn tại. Còn quán thì vẫn ở chỗ cũ.', cta: 'Về phòng lounge' },
  event: { title: 'Đêm đó đã qua rồi', body: 'Không tìm thấy sự kiện này. Có thể đã diễn ra hoặc đổi ngày; lịch sắp tới có đủ các đêm còn lại.', cta: 'Xem lịch diễn' },
}

export const NAV = [
  { to: '/events', label: 'Sự kiện' },
  { to: '/menu', label: 'Thực đơn' },
  { to: '/private-events', label: 'Tiệc riêng' },
  { to: '/gallery', label: 'Thư viện ảnh' },
  { to: '/visit', label: 'Ghé quán' },
]
