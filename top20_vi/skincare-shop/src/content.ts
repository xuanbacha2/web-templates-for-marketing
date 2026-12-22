// Toàn bộ dữ liệu sản phẩm, câu chuyện thương hiệu và đánh giá khách hàng cho Cocoon Vietnam (Concept Demo).

export const brand = {
  name: 'Cocoon Vietnam',
  shortName: 'Cocoon',
  tagline: 'Mỹ phẩm thuần chay từ thực vật Việt Nam · 100% Vegan · Không thử nghiệm trên động vật · Leaping Bunny',
  conceptNote: 'Website Concept Demo · Đề xuất giao diện nâng cấp trình diễn cho Cocoon Vietnam',
  email: 'cskh@cocoon.demo.vn',
  hotline: '1900 9300',
  city: 'TP.HCM',
  currency: 'VND',
  freeShippingFrom: 300000,
  promo: { code: 'COCOON10', percent: 10 },
  promos: [
    { code: 'COCOON10', percent: 10 },
    { code: 'THUANCHAY', percent: 15 },
  ],
}

/**
 * Ảnh sản phẩm và nhân vật được giữ nguyên đúng tên tệp trong public/images/.
 */
const productSlugs = [
  'centella-ampoule-foam', 'calming-toner-pads', 'centella-facial-serum', 'barrier-recovery-gel',
  'rice-milk-cleansing-balm', 'dew-milk-toner', 'blemish-clearing-serum', 'vitamin-c-glow-drops',
  'peptide-eye-balm', 'cica-sleeping-mask', 'daily-sheer-spf', 'rose-water-mist',
]
export const PHOTOS: { hero?: string; about?: string; avatars: string[]; products: Record<string, string | undefined> } = {
  hero: '/images/hero.webp',
  about: '/images/about.webp',
  avatars: [1, 2, 3, 4].map((n) => `/images/avatar-${n}.webp`),
  products: Object.fromEntries(productSlugs.map((s) => [s, `/images/${s}.webp`])),
}

export const nav = [
  { label: 'Câu chuyện', to: '/about' },
  { label: 'Sản phẩm', to: '/shop' },
  { label: 'Trắc nghiệm da', to: '/quiz' },
  { label: 'Liên hệ', to: '/contact' },
]

export const hero = {
  title: ['Thuần chay', 'từ đất Việt'],
  body: 'Bí đao, cà phê Đắk Lắk, nghệ Hưng Yên, vỏ bưởi và hoa sen Hậu Giang. Công thức 100% thuần chay, không thử nghiệm trên động vật, làm dịu làn da giữa khí hậu nóng ẩm Việt Nam.',
  community: { value: '480K+', label: 'khách hàng chọn dưỡng da thuần chay' },
  featured: 'daily-sheer-spf',
  cards: ['centella-ampoule-foam', 'vitamin-c-glow-drops', 'blemish-clearing-serum'],
}

export type ArtKind = 'dropper' | 'tube' | 'jar' | 'pump' | 'pads' | 'mist' | 'stick'
export type Category = 'Làm sạch' | 'Cân bằng' | 'Mặt nạ & Đặc trị' | 'Cơ thể & Tóc' | 'Chống nắng'
export type Concern = 'Da dầu mụn' | 'Da xỉn màu' | 'Nhạy cảm & Lỗ chân lông' | 'Tóc gãy rụng' | 'Khô ráp cơ thể'
export type SkinType = 'Da dầu mụn' | 'Da hỗn hợp' | 'Da khô nhạy cảm' | 'Da xỉn màu sau nắng'

export interface Art {
  kind: ArtKind
  fill: string
  cap: string
  body?: string
}

export interface Size {
  label: string
  oz: string
  price: number
}

export interface Product {
  slug: string
  name: string
  category: Category
  concerns: Concern[]
  skinTypes: SkinType[]
  sizes: Size[]
  rating: number
  reviews: number
  badge?: string
  short: string
  description: string
  ingredients: { name: string; role: string }[]
  howTo: string
  fullIngredients: string
  art: Art
  step: number
}

export const products: Product[] = [
  {
    slug: 'dew-milk-toner',
    name: 'Nước Bí Đao Cân Bằng Da 140ml',
    category: 'Cân bằng',
    concerns: ['Da dầu mụn', 'Nhạy cảm & Lỗ chân lông'],
    skinTypes: ['Da dầu mụn', 'Da hỗn hợp', 'Da khô nhạy cảm'],
    sizes: [{ label: '140 ml', oz: 'Thuần chay · Không cồn', price: 195000 }],
    rating: 4.8,
    reviews: 2840,
    badge: 'Bán chạy',
    short: 'Cân bằng pH sau bước rửa mặt, giảm bóng dầu vùng chữ T mà không chứa cồn.',
    description:
      'Chiết xuất bí đao thanh mát kết hợp 5% Niacinamide, rau má và tinh dầu tràm trà. Kết cấu lỏng nhẹ thấm nhanh ngay trên nền da nóng ẩm, hỗ trợ làm dịu nốt mụn đỏ và giảm cảm giác bí bách ở lỗ chân lông.',
    ingredients: [
      { name: 'Chiết xuất bí đao', role: 'Làm mát, giảm dầu thừa và làm dịu mụn' },
      { name: 'Niacinamide (Vitamin B3)', role: 'Kiểm soát bã nhờn, đều màu da' },
      { name: 'Rau má & tinh dầu tràm trà', role: 'Hỗ trợ giảm sưng đỏ vùng mụn' },
    ],
    howTo: 'Sau khi rửa mặt, thấm một lượng vừa đủ ra bông tẩy trang hoặc lòng bàn tay, vỗ nhẹ khắp mặt vào buổi sáng và buổi tối.',
    fullIngredients:
      'Aqua/Water, Benincasa Cerifera Fruit Extract, Niacinamide, Centella Asiatica Extract, Glycerin, Betaine, Sodium Hyaluronate, Melaleuca Alternifolia Leaf Oil, Panthenol, Allantoin.',
    art: { kind: 'pump', fill: '#f3eee6', cap: '#1d1a17', body: '#efe8de' },
    step: 2,
  },
  {
    slug: 'centella-facial-serum',
    name: 'Nước Tẩy Trang Bí Đao 500ml',
    category: 'Làm sạch',
    concerns: ['Da dầu mụn', 'Nhạy cảm & Lỗ chân lông'],
    skinTypes: ['Da dầu mụn', 'Da hỗn hợp', 'Da khô nhạy cảm', 'Da xỉn màu sau nắng'],
    sizes: [{ label: '500 ml', oz: 'Chai lớn tiết kiệm', price: 295000 }],
    rating: 4.9,
    reviews: 4620,
    badge: 'Bán chạy',
    short: 'Công nghệ Micellar lau sạch kem chống nắng, bụi mịn và dầu thừa, không cay mắt.',
    description:
      'Được pha chế riêng cho làn da dầu mụn và nhạy cảm ở khí hậu nóng ẩm. Công nghệ Micellar kéo sạch lớp kem chống nắng, bụi đường và lớp trang điểm nhẹ chỉ sau vài đường bông, không chứa cồn, không sulfate và không để lại màng nhờn.',
    ingredients: [
      { name: 'Chiết xuất bí đao', role: 'Giảm dầu thừa và làm dịu da sau khi đi nắng' },
      { name: 'Betaine từ củ cải đường', role: 'Giữ ẩm tự nhiên, tránh khô rát khi lau bông' },
      { name: 'Rau má & tràm trà', role: 'Hỗ trợ làm sạch lỗ chân lông dễ lên mụn' },
    ],
    howTo: 'Thấm ướt bông tẩy trang, lau nhẹ theo chiều từ trong ra ngoài cho tới khi bông sạch hẳn. Dùng mỗi tối trước bước rửa mặt.',
    fullIngredients:
      'Aqua/Water, Polyglyceryl-4 Laurate/Sebacate, Polyglyceryl-6 Caprylate/Caprate, Betaine, Benincasa Cerifera Fruit Extract, Centella Asiatica Extract, O-Cymen-5-Ol, Melaleuca Alternifolia Leaf Oil.',
    art: { kind: 'dropper', fill: '#d8a13c', cap: '#c8923c' },
    step: 1,
  },
  {
    slug: 'centella-ampoule-foam',
    name: 'Gel Bí Đao Rửa Mặt 140ml',
    category: 'Làm sạch',
    concerns: ['Da dầu mụn', 'Nhạy cảm & Lỗ chân lông'],
    skinTypes: ['Da dầu mụn', 'Da hỗn hợp', 'Da khô nhạy cảm'],
    sizes: [{ label: '140 ml', oz: 'pH 5.5 · Không sulfate', price: 195000 }],
    rating: 4.8,
    reviews: 3510,
    badge: 'Bán chạy',
    short: 'Gel rửa mặt pH 5.5 tạo bọt mịn nhẹ, rửa sạch bã nhờn mà da vẫn mềm.',
    description:
      'Dạng gel trong suốt chiết xuất từ bí đao, rau má, tinh dầu tràm trà cùng Vitamin B3 và B5. Làm sạch dầu thừa tích tụ suốt ngày dài nhưng giữ nguyên màng ẩm tự nhiên, không gây căng rít hai bên má.',
    ingredients: [
      { name: 'Bí đao & rau má', role: 'Làm dịu vùng da nhạy cảm và giảm nhờn' },
      { name: 'Vitamin B3 & B5', role: 'Củng cố hàng rào ẩm, hạn chế mất nước' },
      { name: 'Chất làm sạch gốc thực vật', role: 'Không sulfate, giữ pH 5.5 ổn định' },
    ],
    howTo: 'Lấy lượng gel cỡ hạt đậu, tạo bọt với nước ẩm rồi mát-xa nhẹ 30 giây, tập trung vùng chữ T. Rửa sạch lại bằng nước mát sáng và tối.',
    fullIngredients:
      'Aqua/Water, Potassium Laureth Phosphate, Cocamidopropyl Betaine, Benincasa Cerifera Fruit Extract, Centella Asiatica Extract, Niacinamide, Panthenol, Melaleuca Alternifolia Leaf Oil, Salicylic Acid.',
    art: { kind: 'tube', fill: '#c9a46a', cap: '#f3efe9', body: '#d6b98a' },
    step: 1,
  },
  {
    slug: 'cica-sleeping-mask',
    name: 'Mặt Nạ Bí Đao Giảm Dầu Mụn 30ml',
    category: 'Mặt nạ & Đặc trị',
    concerns: ['Da dầu mụn', 'Nhạy cảm & Lỗ chân lông'],
    skinTypes: ['Da dầu mụn', 'Da hỗn hợp'],
    sizes: [{ label: '30 ml', oz: 'Hũ thuần chay', price: 145000 }],
    rating: 4.7,
    reviews: 1890,
    short: 'Hút bớt dầu thừa, làm thoáng lỗ chân lông và hạ nhiệt vùng da đang bí mụn.',
    description:
      'Chất mặt nạ mịn mát dễ tán đều từ chiết xuất bí đao, rau má và tinh dầu tràm trà. Phù hợp đắp 2–3 lần mỗi tuần vào những ngày thời tiết oi bức hoặc khi vùng mũi, trán tiết nhiều dầu.',
    ingredients: [
      { name: 'Bí đao tươi', role: 'Thanh mát da, hỗ trợ kiểm soát nhờn' },
      { name: 'Chiết xuất rau má', role: 'Làm dịu vùng da ửng đỏ do mụn' },
      { name: 'Tinh dầu tràm trà', role: 'Giữ bề mặt lỗ chân lông thông thoáng' },
    ],
    howTo: 'Thoa một lớp vừa phải lên da sạch (tránh vùng mắt và môi), thư giãn 15–20 phút rồi rửa sạch bằng nước. Dùng 2–3 buổi tối mỗi tuần.',
    fullIngredients:
      'Aqua/Water, Kaolin, Benincasa Cerifera Fruit Extract, Glycerin, Centella Asiatica Extract, Niacinamide, Melaleuca Alternifolia Leaf Oil, Betaine, Allantoin.',
    art: { kind: 'jar', fill: '#c9d4bf', cap: '#8fa58a', body: '#eef1ea' },
    step: 3,
  },
  {
    slug: 'barrier-recovery-gel',
    name: 'Cà Phê Đắk Lắk Làm Sạch Da Chết Cơ Thể 200ml',
    category: 'Cơ thể & Tóc',
    concerns: ['Khô ráp cơ thể', 'Da xỉn màu'],
    skinTypes: ['Da khô nhạy cảm', 'Da hỗn hợp', 'Da xỉn màu sau nắng', 'Da dầu mụn'],
    sizes: [{ label: '200 ml', oz: 'Hũ chuẩn · Không vi nhựa', price: 125000 }],
    rating: 4.9,
    reviews: 6180,
    badge: 'Bán chạy',
    short: 'Hạt cà phê Đắk Lắk nguyên chất hòa cùng bơ ca cao Tiền Giang, tắm xong da mềm mượt ngay.',
    description:
      'Sản phẩm quen thuộc trong phòng tắm của nhiều gia đình Việt. Hạt cà phê Đắk Lắk xay nhuyễn cuốn đi lớp tế bào chết sần sùi ở khuỷu tay, đầu gối và lưng, còn bơ ca cao Tiền Giang giữ lại lớp ẩm mịn cùng mùi cà phê rang xay dễ chịu.',
    ingredients: [
      { name: 'Cà phê Đắk Lắk nguyên chất', role: 'Làm sạch tế bào chết, giúp da đều màu' },
      { name: 'Bơ ca cao Tiền Giang', role: 'Dưỡng ẩm sâu, hạn chế khô mốc vùng da dày' },
      { name: 'Vitamin E thuần chay', role: 'Giữ da cơ thể mềm mại sau khi tắm' },
    ],
    howTo: 'Làm ướt da cơ thể, lấy một lượng vừa đủ mát-xa tròn nhẹ từ cổ xuống chân khoảng 3–5 phút rồi tắm sạch bằng nước. Dùng 2–3 lần mỗi tuần.',
    fullIngredients:
      'Aqua/Water, Coffea Arabica Seed Powder, Theobroma Cacao Seed Butter, Glycerin, Cetearyl Alcohol, Glycine Soja Sterols, Tocopheryl Acetate, Butyrospermum Parkii Butter.',
    art: { kind: 'jar', fill: '#f2ece2', cap: '#e9e4dd', body: '#f5f2ee' },
    step: 4,
  },
  {
    slug: 'rice-milk-cleansing-balm',
    name: 'Cà Phê Đắk Lắk Làm Sạch Da Chết Mặt 150ml',
    category: 'Làm sạch',
    concerns: ['Da xỉn màu', 'Da dầu mụn'],
    skinTypes: ['Da hỗn hợp', 'Da dầu mụn', 'Da xỉn màu sau nắng'],
    sizes: [{ label: '150 ml', oz: 'Hạt siêu mịn cho da mặt', price: 165000 }],
    rating: 4.7,
    reviews: 2140,
    short: 'Hạt cà phê xay siêu mịn lấy sạch tế bào chết trên mặt mà không làm rát da.',
    description:
      'Phiên bản hạt nhuyễn dành riêng cho da mặt từ cà phê Đắk Lắk và bơ ca cao Tiền Giang. Kết cấu kem ẩm giúp các hạt cà phê lướt êm trên da, hỗ trợ giảm mụn đầu đen quanh cánh mũi và giúp bước dưỡng sau thấm đều hơn.',
    ingredients: [
      { name: 'Hạt cà phê Đắk Lắk xay mịn', role: 'Cuốn đi lớp sừng già gây sạm da' },
      { name: 'Bơ ca cao Tiền Giang', role: 'Giữ bề mặt da ẩm mượt, không khô rát' },
      { name: 'Dầu hoa rum & Vitamin E', role: 'Hỗ trợ làm mềm và chống oxy hóa' },
    ],
    howTo: 'Làm ướt mặt, mát-xa nhẹ một lượng nhỏ theo chuyển động tròn trong 1 phút (tránh vùng mắt), sau đó rửa sạch với nước. Dùng 1–2 lần mỗi tuần.',
    fullIngredients:
      'Aqua/Water, Coffea Arabica Seed Powder, Theobroma Cacao Seed Butter, Carthamus Tinctorius Seed Oil, Glycerin, Tocopheryl Acetate, Glyceryl Stearate.',
    art: { kind: 'jar', fill: '#f4ead6', cap: '#d7c3a1', body: '#f8f3ea' },
    step: 1,
  },
  {
    slug: 'vitamin-c-glow-drops',
    name: 'Mặt Nạ Nghệ Hưng Yên Sáng Da 100ml',
    category: 'Mặt nạ & Đặc trị',
    concerns: ['Da xỉn màu', 'Nhạy cảm & Lỗ chân lông'],
    skinTypes: ['Da xỉn màu sau nắng', 'Da hỗn hợp', 'Da khô nhạy cảm'],
    sizes: [{ label: '100 ml', oz: 'Hũ thủy tinh · Không ám vàng', price: 345000 }],
    rating: 4.9,
    reviews: 3290,
    badge: 'Nổi bật',
    short: 'Tinh bột nghệ Hưng Yên kết hợp yến mạch và Vitamin B3 giúp da sáng đều, rửa xong không vàng da.',
    description:
      'Chiết xuất từ củ nghệ trồng tại Hưng Yên có hàm lượng Curcuminoid cao, phối cùng bột yến mạch làm dịu và Vitamin B3. Đắp đều đặn giúp làm mờ vết thâm sau mụn, cải thiện nền da sạm nắng mà rửa sạch cực nhanh bằng nước thường.',
    ingredients: [
      { name: 'Tinh bột nghệ Hưng Yên', role: 'Chống oxy hóa, hỗ trợ mờ thâm và sáng da' },
      { name: 'Chiết xuất yến mạch', role: 'Làm dịu da nhạy cảm sau khi đi nắng' },
      { name: 'Vitamin B3 (Niacinamide)', role: 'Cải thiện vùng da kém đều màu' },
    ],
    howTo: 'Thoa đều lớp mỏng lên da sạch, đợi 20 phút rồi rửa sạch với nước ấm. Dùng 2–3 buổi tối mỗi tuần.',
    fullIngredients:
      'Aqua/Water, Curcuma Longa Root Extract, Avena Sativa Kernel Flour, Niacinamide, Glycerin, Walnut Shell Powder, Curcumin, Tocopherol, Allantoin.',
    art: { kind: 'dropper', fill: '#e8892c', cap: '#b9772f' },
    step: 3,
  },
  {
    slug: 'blemish-clearing-serum',
    name: 'Nước Dưỡng Tóc Tinh Dầu Bưởi 140ml',
    category: 'Cơ thể & Tóc',
    concerns: ['Tóc gãy rụng'],
    skinTypes: ['Da dầu mụn', 'Da hỗn hợp', 'Da khô nhạy cảm', 'Da xỉn màu sau nắng'],
    sizes: [{ label: '140 ml', oz: 'Xịt trực tiếp chân tóc', price: 165000 }],
    rating: 4.9,
    reviews: 5410,
    badge: 'Bán chạy',
    short: 'Tinh dầu vỏ bưởi Việt Nam ép lạnh, thơm mùi bưởi tươi thật, giảm rụng và nuôi tóc con chắc khỏe.',
    description:
      'Hai tầng dưỡng chất từ tinh dầu vỏ bưởi truyền thống, Xylishine và Vitamin B5. Lắc đều trước khi xịt giúp dưỡng chất thấm nhanh vào chân tóc mà không gây bết dính da đầu giữa tiết trời nóng ẩm.',
    ingredients: [
      { name: 'Tinh dầu vỏ bưởi Việt Nam', role: 'Làm sạch nhẹ da đầu, hỗ trợ giảm rụng tóc' },
      { name: 'Xylishine', role: 'Cấp ẩm và tăng độ bóng mượt thân tóc' },
      { name: 'Vitamin B5 & Baicapil', role: 'Nuôi dưỡng chân tóc, hỗ trợ mọc tóc con' },
    ],
    howTo: 'Lắc đều chai để hòa hai lớp dung dịch. Xịt trực tiếp vào chân tóc và mát-xa nhẹ 2 phút khi tóc sạch, ẩm hoặc khô. Dùng mỗi ngày sáng và tối.',
    fullIngredients:
      'Aqua/Water, C15-19 Alkane, Citrus Grandis Peel Oil, Panthenol, Xylitylglucoside, Anhydroxylitol, Maltitol, Xylitol, Pelvetia Canaliculata Extract, Glycerin.',
    art: { kind: 'dropper', fill: '#bfcfb2', cap: '#8fa58a' },
    step: 4,
  },
  {
    slug: 'daily-sheer-spf',
    name: 'Sữa Chống Nắng Sen Hậu Giang SPF50+ PA++++',
    category: 'Chống nắng',
    concerns: ['Da xỉn màu', 'Nhạy cảm & Lỗ chân lông', 'Da dầu mụn'],
    skinTypes: ['Da dầu mụn', 'Da hỗn hợp', 'Da khô nhạy cảm', 'Da xỉn màu sau nắng'],
    sizes: [{ label: '50 ml', oz: 'SPF50+ PA++++ · Không cay mắt', price: 395000 }],
    rating: 4.9,
    reviews: 4120,
    badge: 'Mới',
    short: 'Dạng sữa mỏng ráo nhanh, bảo vệ phổ rộng dưới nắng gắt, không cay mắt và không nâng tông bệch.',
    description:
      'Chiết xuất hoa sen Hậu Giang hữu cơ kết hợp hệ màng lọc chống nắng thế hệ mới (Tinosorb S, Uvinul A Plus) và Madecassoside. Tệp hoàn toàn vào da sau 15 giây, chịu được mồ hôi khi đi xe máy ngoài trời và không vón cục dưới lớp trang điểm.',
    ingredients: [
      { name: 'Chiết xuất hoa sen Hậu Giang', role: 'Chống oxy hóa, làm dịu da dưới tia UV' },
      { name: 'Hệ màng lọc phổ rộng thế hệ mới', role: 'Bảo vệ UVA/UVB ổn định, không cay mắt' },
      { name: 'Madecassoside từ rau má', role: 'Hỗ trợ phục hồi làn da nhạy cảm' },
    ],
    howTo: 'Lắc nhẹ trước khi dùng. Lấy lượng sữa khoảng hai đốt ngón tay thoa đều mặt và cổ trước khi ra nắng 15 phút. Thoa lại sau 2–3 giờ nếu hoạt động ngoài trời.',
    fullIngredients:
      'Aqua/Water, Dibutyl Adipate, Diethylamino Hydroxybenzoyl Hexyl Benzoate, Bis-Ethylhexyloxyphenol Methoxyphenyl Triazine, Nelumbo Nucifera Flower Extract, Madecassoside, Niacinamide.',
    art: { kind: 'tube', fill: '#f2e9dd', cap: '#d3a35a', body: '#faf6f0' },
    step: 5,
  },
  {
    slug: 'rose-water-mist',
    name: 'Dầu Gội Bồ Kết Giảm Gãy Rụng 500ml',
    category: 'Cơ thể & Tóc',
    concerns: ['Tóc gãy rụng'],
    skinTypes: ['Da dầu mụn', 'Da hỗn hợp', 'Da khô nhạy cảm', 'Da xỉn màu sau nắng'],
    sizes: [{ label: '500 ml', oz: 'Không sulfate · Không silicone', price: 375000 }],
    rating: 4.8,
    reviews: 2310,
    short: 'Dịch chiết bồ kết nướng truyền thống không sulfate, làm sạch da đầu nhẹ tênh và giảm tóc rụng.',
    description:
      'Nấu chiết từ bồ kết nướng thơm dịu trong công thức không sulfate và không silicone. Làm sạch bã nhờn trên da đầu nhưng vẫn giữ độ suôn mềm tự nhiên, hợp dùng cùng Nước Dưỡng Tóc Tinh Dầu Bưởi.',
    ingredients: [
      { name: 'Dịch chiết quả bồ kết', role: 'Làm sạch dịu nhẹ, giúp chân tóc chắc khỏe' },
      { name: 'Tinh dầu vỏ bưởi', role: 'Hương thảo mộc thư giãn, giảm bết tóc' },
      { name: 'Vitamin B5 & chiết xuất hoa cúc', role: 'Dưỡng ẩm da đầu, giảm khô xơ ngọn tóc' },
    ],
    howTo: 'Làm ướt tóc hoàn toàn, lấy lượng dầu gội vừa đủ tạo bọt rồi mát-xa da đầu 2–3 phút, xả sạch với nước mát.',
    fullIngredients:
      'Aqua/Water, Sodium Cocoyl Isethionate, Gleditsia Australis Fruit Extract, Cocamidopropyl Betaine, Citrus Grandis Peel Oil, Panthenol, Glycerin, Betaine.',
    art: { kind: 'mist', fill: '#f0d6cf', cap: '#e8e2dc' },
    step: 4,
  },
  {
    slug: 'calming-toner-pads',
    name: 'Tẩy Da Chết Cơ Thể Nghệ Hưng Yên 200ml',
    category: 'Cơ thể & Tóc',
    concerns: ['Da xỉn màu', 'Khô ráp cơ thể'],
    skinTypes: ['Da khô nhạy cảm', 'Da xỉn màu sau nắng', 'Da hỗn hợp'],
    sizes: [{ label: '200 ml', oz: 'Đường nâu mịn & Nghệ Hưng Yên', price: 165000 }],
    rating: 4.7,
    reviews: 1470,
    short: 'Hạt đường nâu tan nhanh cùng tinh bột nghệ Hưng Yên giúp da cơ thể đều màu và mịn màng.',
    description:
      'Lựa chọn dành cho vùng da cơ thể sạm nắng, thâm lưng hoặc thô ráp. Hạt đường nâu mịn hòa tan dần khi gặp nước giúp làm sạch nhẹ nhàng, kết hợp nghệ Hưng Yên và bơ ca cao Tiền Giang để lại nền da ẩm mướt.',
    ingredients: [
      { name: 'Tinh bột nghệ Hưng Yên', role: 'Hỗ trợ làm sáng vùng da cơ thể sạm nắng' },
      { name: 'Hạt đường nâu tự nhiên', role: 'Làm sạch da chết êm dịu, dễ rửa sạch' },
      { name: 'Bơ ca cao Tiền Giang', role: 'Giữ da cơ thể mềm mịn sau khi tắm' },
    ],
    howTo: 'Thoa đều lên da cơ thể đã làm ướt, mát-xa nhẹ 3 phút đặc biệt ở vùng cổ, lưng, đầu gối rồi xả sạch bằng nước. Dùng 2 lần mỗi tuần.',
    fullIngredients:
      'Sucrose, Aqua/Water, Curcuma Longa Root Extract, Theobroma Cacao Seed Butter, Glycerin, Carthamus Tinctorius Seed Oil, Tocopheryl Acetate.',
    art: { kind: 'pads', fill: '#efe2c4', cap: '#f7f5f2', body: '#eadcbd' },
    step: 4,
  },
  {
    slug: 'peptide-eye-balm',
    name: 'Bộ Đôi Làm Sạch & Giảm Mụn Bí Đao',
    category: 'Mặt nạ & Đặc trị',
    concerns: ['Da dầu mụn', 'Nhạy cảm & Lỗ chân lông'],
    skinTypes: ['Da dầu mụn', 'Da hỗn hợp'],
    sizes: [{ label: 'Bộ 2 sản phẩm', oz: 'Gel rửa mặt 140ml + Toner 140ml', price: 365000 }],
    rating: 4.9,
    reviews: 1960,
    badge: 'Tiết kiệm',
    short: 'Trọn bộ Gel Bí Đao Rửa Mặt 140ml và Nước Bí Đao Cân Bằng Da 140ml — tiết kiệm 25.000đ.',
    description:
      'Cặp đôi nền tảng cho người mới bắt đầu chu trình chăm da dầu mụn thuần chay. Làm sạch dịu nhẹ ở pH 5.5 và cân bằng độ ẩm không cồn ngay sau đó, giúp giảm bóng nhờn rõ rệt sau 2 tuần dùng đều đặn.',
    ingredients: [
      { name: 'Gel Bí Đao Rửa Mặt 140ml', role: 'Làm sạch bã nhờn, không sulfate, không khô căng' },
      { name: 'Nước Bí Đao Cân Bằng Da 140ml', role: 'Cân bằng pH, 5% Niacinamide giảm bóng dầu' },
      { name: 'Chiết xuất bí đao, rau má & tràm trà', role: 'Bộ ba làm dịu da mụn quen thuộc của Cocoon' },
    ],
    howTo: 'Bước 1: Rửa mặt với Gel Bí Đao sáng và tối. Bước 2: Thấm Nước Bí Đao Cân Bằng Da ra bông hoặc tay, vỗ đều khắp mặt ngay khi da còn ẩm nhẹ.',
    fullIngredients:
      'Gồm đầy đủ thành phần thuần chay của Gel Bí Đao Rửa Mặt 140ml và Nước Bí Đao Cân Bằng Da 140ml. Không cồn, không paraben, không sulfate, không dầu khoáng.',
    art: { kind: 'stick', fill: '#efe4d6', cap: '#cdbca9', body: '#f5efe8' },
    step: 3,
  },
]

export const categories: Category[] = ['Làm sạch', 'Cân bằng', 'Mặt nạ & Đặc trị', 'Cơ thể & Tóc', 'Chống nắng']
export const concerns: Concern[] = ['Da dầu mụn', 'Da xỉn màu', 'Nhạy cảm & Lỗ chân lông', 'Tóc gãy rụng', 'Khô ráp cơ thể']
export const skinTypes: SkinType[] = ['Da dầu mụn', 'Da hỗn hợp', 'Da khô nhạy cảm', 'Da xỉn màu sau nắng']

export const sortOptions = [
  { value: 'featured', label: 'Nổi bật' },
  { value: 'rating', label: 'Đánh giá cao nhất' },
  { value: 'price-asc', label: 'Giá thấp đến cao' },
  { value: 'price-desc', label: 'Giá cao đến thấp' },
] as const

export const bySlug = (slug: string) => products.find((p) => p.slug === slug)

export interface Review {
  id: string
  product: string
  name: string
  rating: number
  title: string
  body: string
  skinType: SkinType
  date: string
  avatar?: number
}

export const seedReviews: Review[] = [
  {
    id: 'r1',
    product: 'centella-facial-serum',
    name: 'Ngọc Ánh',
    rating: 5,
    title: 'Lau sạch kem chống nắng, không hề cay mắt',
    body: 'Chạy xe máy đi làm ở Sài Gòn nắng bụi, tối về mình lau 2 miếng bông là sạch bóng vùng chữ T. Điểm thích nhất là không mùi cồn gắt và lau sát viền mắt vẫn êm ru.',
    skinType: 'Da dầu mụn',
    date: '2026-11-18',
    avatar: 0,
  },
  {
    id: 'r2',
    product: 'centella-ampoule-foam',
    name: 'Ngọc Ánh',
    rating: 5,
    title: 'Rửa xong da thoáng, không căng rít',
    body: 'Mình thuộc da dầu mụn vùng trán và mũi. Trước dùng mấy loại tạo bọt mạnh thì trưa càng đổ dầu hơn, đổi sang gel bí đao thấy dịu hẳn, mụn ẩn hai bên má cũng bớt sưng.',
    skinType: 'Da dầu mụn',
    date: '2026-11-05',
    avatar: 0,
  },
  {
    id: 'r3',
    product: 'daily-sheer-spf',
    name: 'Minh Quân',
    rating: 5,
    title: 'Đi nắng trưa đổ mồ hôi không cay mắt',
    body: 'Bôi dạng sữa này lên mặt tầm 15 giây là ráo mặt, không bị trắng bệch hay chảy vệt trắng khi đi ngoài đường nắng nóng. Mình dùng tới tuýp thứ 3 rồi.',
    skinType: 'Da hỗn hợp',
    date: '2026-11-22',
    avatar: 1,
  },
  {
    id: 'r4',
    product: 'barrier-recovery-gel',
    name: 'Minh Quân',
    rating: 5,
    title: 'Thơm đúng mùi cà phê rang xay Đắk Lắk',
    body: 'Mở nắp hũ ra là nghe mùi cà phê rang rất thật, không bị hắc kiểu hương liệu. Tắm xong vùng khuỷu tay với lưng mịn rõ rệt mà không cần bôi thêm lotion ngay.',
    skinType: 'Da hỗn hợp',
    date: '2026-10-28',
    avatar: 1,
  },
  {
    id: 'r5',
    product: 'vitamin-c-glow-drops',
    name: 'Bảo Trâm',
    rating: 5,
    title: 'Đắp nghệ nhưng rửa sạch không bị vàng da',
    body: 'Hồi trước ngại đắp nghệ tươi vì bám màu gối với khăn mặt. Hũ nghệ Hưng Yên này rửa nước ấm là trôi sạch, mình đắp đều 2 tối/tuần thấy mấy vết thâm mụn cũ nhạt đi rõ.',
    skinType: 'Da xỉn màu sau nắng',
    date: '2026-11-14',
    avatar: 2,
  },
  {
    id: 'r6',
    product: 'blemish-clearing-serum',
    name: 'Bảo Trâm',
    rating: 5,
    title: 'Thơm mùi vỏ bưởi tươi, không làm bết tóc',
    body: 'Mình gội xong lau ráo rồi xịt thẳng vào chân tóc, mùi vỏ bưởi dễ chịu lắm. Dùng hết hơn một chai thấy đường ngôi có nhiều tóc con mọc lởm chởm lên hẳn.',
    skinType: 'Da xỉn màu sau nắng',
    date: '2026-11-02',
    avatar: 2,
  },
  {
    id: 'r7',
    product: 'rose-water-mist',
    name: 'Chị Thanh Hằng',
    rating: 5,
    title: 'Gội sạch nhẹ da đầu, giảm rụng tóc rõ',
    body: 'Sau sinh tóc mình rụng từng mảng mỗi lần chải. Chuyển sang dầu gội bồ kết không sulfate kết hợp xịt bưởi tầm 1 tháng thì lượng tóc rụng ở cống phòng tắm giảm hơn nửa.',
    skinType: 'Da khô nhạy cảm',
    date: '2026-11-19',
    avatar: 3,
  },
  {
    id: 'r8',
    product: 'dew-milk-toner',
    name: 'Chị Thanh Hằng',
    rating: 5,
    title: 'Dịu nhẹ cho da nhạy cảm khi trời chuyển mùa',
    body: 'Da mình dễ ửng đỏ mỗi khi đổi gió, dùng nước bí đao không cồn này vỗ 2 lớp thấy mát và êm da ngay, không bị châm chích.',
    skinType: 'Da khô nhạy cảm',
    date: '2026-10-30',
    avatar: 3,
  },
]

export const testimonials = [
  {
    quote: 'Đi làm chạy xe máy ngoài nắng Sài Gòn về vùng chữ T đổ dầu liên tục. Mình dùng bộ tẩy trang và gel rửa mặt bí đao 2 tháng nay, không cay mắt, da sạch thoáng mà hai bên má không căng rít.',
    name: 'Ngọc Ánh',
    detail: 'Quận 3, TP.HCM · Da dầu mụn',
    avatar: 0,
  },
  {
    quote: 'Sữa chống nắng Sen Hậu Giang ráo nhanh, trưa đi công trình đổ mồ hôi cũng không cay mắt hay vệt trắng. Còn hũ tẩy da chết cà phê Đắk Lắk mở nắp ra thơm đúng mùi cà phê rang thật.',
    name: 'Minh Quân',
    detail: 'TP. Thủ Đức, TP.HCM · Da hỗn hợp',
    avatar: 1,
  },
  {
    quote: 'Mặt nạ nghệ Hưng Yên đắp tuần 2 lần rửa sạch nhanh, không ám vàng khăn mặt mà vết thâm sau nắng mờ dần. Xịt bưởi thơm mùi vỏ bưởi tự nhiên, tóc con mọc đều quanh trán.',
    name: 'Bảo Trâm',
    detail: 'Đà Nẵng · Da xỉn màu sau nắng',
    avatar: 2,
  },
  {
    quote: 'Da mình nhạy cảm nên rất kỹ bảng thành phần. Dùng dầu gội bồ kết và nước cân bằng bí đao của Cocoon thấy nhẹ da đầu, giảm rụng tóc rõ rệt, thuần chay nên dùng lâu dài rất yên tâm.',
    name: 'Chị Thanh Hằng',
    detail: 'Hà Nội · Da khô nhạy cảm',
    avatar: 3,
  },
]

export const promises = [
  { title: '100% Thuần chay', body: 'Không sử dụng nguyên liệu có nguồn gốc từ động vật, đạt chứng nhận The Vegan Society.' },
  { title: 'Chứng nhận Leaping Bunny', body: 'Cam kết không thử nghiệm trên động vật ở mọi khâu nguyên liệu và thành phẩm.' },
  { title: 'Nguyên liệu bản địa Việt', body: 'Thu mua trực tiếp bí đao, cà phê Đắk Lắk, nghệ Hưng Yên, bơ ca cao Tiền Giang và sen Hậu Giang.' },
  { title: 'Minh bạch bảng thành phần', body: 'Không cồn khô, không paraben, không dầu khoáng, không hạt vi nhựa gây hại môi trường.' },
]

export const routineSteps = [
  { step: 1, name: 'Làm sạch dịu nhẹ', body: 'Tẩy trang Micellar bí đao buổi tối và rửa mặt gel bí đao pH 5.5 sáng – tối.' },
  { step: 2, name: 'Cân bằng độ ẩm', body: 'Nước bí đao không cồn làm dịu da và giữ vùng chữ T ráo mịn.' },
  { step: 3, name: 'Mặt nạ chuyên sâu', body: 'Mặt nạ bí đao giảm dầu mụn hoặc nghệ Hưng Yên sáng da 2–3 lần mỗi tuần.' },
  { step: 4, name: 'Chăm sóc cơ thể & tóc', body: 'Tẩy da chết cà phê Đắk Lắk, dầu gội bồ kết và nước dưỡng tóc vỏ bưởi.' },
  { step: 5, name: 'Chống nắng mỗi sáng', body: 'Sữa chống nắng Sen Hậu Giang SPF50+ PA++++ bảo vệ phổ rộng, không cay mắt.' },
]

export const quiz = {
  title: 'Tìm chu trình dưỡng da trong 1 phút',
  intro: 'Trả lời 4 câu hỏi ngắn, không cần đăng ký tài khoản. Hệ thống gợi ý chu trình sáng và tối từ sản phẩm thuần chay Cocoon kèm tổng chi phí minh bạch.',
  questions: [
    {
      id: 'type',
      question: 'Làn da của bạn hiện tại thuộc nhóm nào?',
      options: [
        { value: 'Da dầu mụn', label: 'Da dầu mụn', hint: 'Đổ dầu nhiều vùng chữ T, dễ nổi mụn đầu đen hoặc mụn viêm' },
        { value: 'Da hỗn hợp', label: 'Da hỗn hợp', hint: 'Trán và mũi bóng dầu buổi trưa, hai bên má bình thường hoặc hơi khô' },
        { value: 'Da khô nhạy cảm', label: 'Da khô nhạy cảm', hint: 'Dễ khô căng sau khi rửa mặt, dễ ửng đỏ khi đổi thời tiết' },
        { value: 'Da xỉn màu sau nắng', label: 'Da xỉn màu sau nắng', hint: 'Kém đều màu, có vết thâm sau mụn hoặc sạm khi đi nắng nhiều' },
      ],
    },
    {
      id: 'concern',
      question: 'Mục tiêu bạn muốn cải thiện trước tiên là gì?',
      options: [
        { value: 'Da dầu mụn', label: 'Giảm bóng dầu và mụn vùng chữ T' },
        { value: 'Da xỉn màu', label: 'Làm sáng da, mờ vết thâm sau mụn & sau nắng' },
        { value: 'Nhạy cảm & Lỗ chân lông', label: 'Làm sạch dịu nhẹ, không khô căng hay cay mắt' },
        { value: 'Tóc gãy rụng', label: 'Chăm da mặt kết hợp giảm rụng tóc & làm mịn da cơ thể' },
      ],
    },
    {
      id: 'sun',
      question: 'Mức độ tiếp xúc nắng và khói bụi mỗi ngày của bạn?',
      options: [
        { value: 'high', label: 'Thường xuyên đi xe máy hoặc làm việc ngoài trời' },
        { value: 'medium', label: 'Đi làm văn phòng, có di chuyển ngoài đường sáng và trưa' },
        { value: 'low', label: 'Chủ yếu ở trong nhà, ít tiếp xúc nắng trực tiếp' },
      ],
    },
    {
      id: 'length',
      question: 'Bạn muốn bộ chu trình ở mức độ nào?',
      options: [
        { value: 'compact', label: 'Gọn nhẹ mỗi ngày (3 sản phẩm cốt lõi sáng & tối)' },
        { value: 'full', label: 'Đầy đủ chuyên sâu (4–5 sản phẩm gồm mặt nạ / tẩy trang)' },
      ],
    },
  ],
}

export const about = {
  eyebrow: 'Câu chuyện Cocoon Vietnam',
  title: 'Mỹ phẩm thuần chay được tạo nên từ nông sản Việt',
  body: 'Ra đời từ tình yêu với thảo mộc bản địa Việt Nam, Cocoon nghiên cứu cách đưa bí đao, cà phê Đắk Lắk, nghệ Hưng Yên, hoa sen Hậu Giang và vỏ bưởi vào công thức làm đẹp hiện đại. Mỗi sản phẩm đều 100% thuần chay, không thử nghiệm trên động vật và đạt chuẩn Leaping Bunny quốc tế.',
  stats: [
    { value: '100%', label: 'thành phần thuần chay, không chiết xuất từ động vật' },
    { value: '0%', label: 'thử nghiệm trên động vật (chứng nhận Leaping Bunny)' },
    { value: '5 vùng', label: 'nguyên liệu nông sản Việt: Đắk Lắk, Hưng Yên, Tiền Giang, Hậu Giang và Bến Tre' },
  ],
  values: [
    { title: 'Thuần chay minh bạch', body: 'Công bố đầy đủ danh mục thành phần, không cồn khô, không paraben, không dầu khoáng và không hạt vi nhựa.' },
    { title: 'Tôn trọng động vật', body: 'Cocoon là thương hiệu mỹ phẩm Việt Nam đầu tiên được tổ chức Cruelty Free International cấp chứng nhận Leaping Bunny.' },
    { title: 'Phù hợp khí hậu nhiệt đới', body: 'Kết cấu mỏng nhẹ, ráo nhanh, giảm bết dính và hạn chế bít tắc lỗ chân lông trong thời tiết nóng ẩm quanh năm.' },
  ],
}

export const contact = {
  title: 'Đội ngũ tư vấn da luôn sẵn sàng',
  body: 'Bạn cần chọn sản phẩm theo tình trạng da, tra cứu đơn hàng hoặc hỏi về bảng thành phần thuần chay? Nhắn cho chúng tôi, chuyên viên sẽ phản hồi trong ngày làm việc.',
  topics: ['Tư vấn chu trình dưỡng da', 'Đơn hàng & giao nhận', 'Đổi trả sản phẩm', 'Hợp tác đại lý / B2B', 'Nội dung khác'],
  details: [
    { label: 'Khu vực', value: 'TP.HCM, Việt Nam' },
    { label: 'Hotline', value: '1900 9300' },
    { label: 'Email', value: 'cskh@cocoon.demo.vn' },
    { label: 'Giờ hỗ trợ', value: 'Thứ 2 – Thứ 7, 8:30 – 17:30' },
  ],
  faq: [
    { q: 'Phí giao hàng và thời gian nhận hàng tại Việt Nam?', a: 'Đơn từ 300.000đ được miễn phí vận chuyển toàn quốc. Nội thành TP.HCM giao trong 24 giờ, các tỉnh thành khác từ 2 đến 4 ngày làm việc.' },
    { q: 'Hiện có mã ưu đãi nào khi đặt hàng trực tuyến không?', a: 'Khách đặt lần đầu có thể nhập mã COCOON10 (giảm 10%) hoặc THUANCHAY (giảm 15%) ngay ở bước thanh toán.' },
    { q: 'Sản phẩm Cocoon có an toàn cho da nhạy cảm và mẹ bầu?', a: 'Công thức 100% thuần chay, không cồn khô và không paraben. Với mẹ bầu, bạn nên ưu tiên dòng không chứa Salicylic Acid và tham khảo thêm ý kiến bác sĩ sản khoa nếu cần.' },
    { q: 'Cocoon có thực sự không thử nghiệm trên động vật?', a: 'Đúng vậy. Cocoon đạt chứng nhận Leaping Bunny từ Cruelty Free International và chứng nhận thuần chay từ The Vegan Society.' },
  ],
}

export const shipping = [
  { id: 'standard', label: 'Giao tiêu chuẩn', detail: '2 – 4 ngày làm việc toàn quốc', price: 25000 },
  { id: 'express', label: 'Giao nhanh 24H', detail: 'Nhận trong 24 giờ tại TP.HCM & trung tâm tỉnh', price: 45000 },
] as const

export const footer = {
  blurb: 'Mỹ phẩm thuần chay từ thực vật Việt Nam · 100% Vegan · Không thử nghiệm trên động vật · Leaping Bunny.',
  columns: [
    {
      title: 'Sản phẩm',
      links: [
        { label: 'Tất cả sản phẩm', to: '/shop' },
        { label: 'Dòng Bí Đao', to: '/shop?q=B%C3%AD%20%C4%90ao' },
        { label: 'Trắc nghiệm chọn chu trình', to: '/quiz' },
        { label: 'Danh sách yêu thích', to: '/wishlist' },
      ],
    },
    {
      title: 'Hỗ trợ khách hàng',
      links: [
        { label: 'Câu chuyện thương hiệu', to: '/about' },
        { label: 'Tra cứu đơn hàng', to: '/orders' },
        { label: 'Liên hệ & Hỏi đáp', to: '/contact' },
      ],
    },
  ],
  legal: 'Website Concept Demo · Đề xuất giao diện nâng cấp trình diễn cho Cocoon Vietnam',
}

export const newsletter = {
  title: 'Nhận tin sản phẩm thuần chay mới',
  body: 'Cập nhật mẹo chăm da mùa nóng ẩm, vùng nguyên liệu mới và ưu đãi thành viên. Không gửi thư rác.',
}

export const notFound = {
  title: 'Không tìm thấy trang này',
  body: 'Đường dẫn có thể đã thay đổi hoặc sản phẩm tạm hết. Bạn có thể xem toàn bộ sản phẩm hoặc làm trắc nghiệm chọn chu trình phù hợp.',
}
