// Toàn bộ danh mục xe, phụ kiện, giá niêm yết VNĐ và điểm bán Honda DreamWing.
// Worker nhập trực tiếp file này để tính giá đơn hàng đồng bộ tuyệt đối với giao diện.

export const SITE = {
  name: 'Honda BigBike Việt Nam',
  brand: 'Honda',
  tagline: 'Sức mạnh của những giấc mơ — Phân phối & dịch vụ Honda BigBike chính hãng tại Việt Nam.',
  email: 'bigbike-demo@hondavietnam.example',
  phone: '1800 8001',
  currency: 'VND',
}

// ---------------------------------------------------------------------------
// Màu sơn theo từng dòng xe (giữ nguyên mã màu để khớp ảnh /images/bike-*-<id>.webp)

export type Paint = { id: string; name: string; hex: string; price: number }

export const PAINTS: Record<string, Paint> = {
  rosso: { id: 'rosso', name: 'Đỏ Grand Prix', hex: '#d81f26', price: 0 },
  giallo: { id: 'giallo', name: 'Vàng Racing', hex: '#f2c40f', price: 4_500_000 },
  blu: { id: 'blu', name: 'Xanh Tricolor HRC', hex: '#1c3f94', price: 5_000_000 },
  argento: { id: 'argento', name: 'Bạc ánh kim', hex: '#d9dadc', price: 3_500_000 },
  nero: { id: 'nero', name: 'Đen nhám Matte', hex: '#232323', price: 0 },
  verde: { id: 'verde', name: 'Xanh rêu Matte', hex: '#3f5a3a', price: 4_500_000 },
  sabbia: { id: 'sabbia', name: 'Cát sa mạc Dakar', hex: '#c7a87a', price: 3_500_000 },
}

// ---------------------------------------------------------------------------
// Danh mục mô tô phân khối lớn Honda Việt Nam (giữ nguyên slug khớp ảnh .webp)

export type BikeShape = 'cruiser' | 'naked' | 'sport' | 'adventure' | 'cafe'
export type Category = 'SuperSport' | 'Naked' | 'Cruiser' | 'Adventure' | 'Neo Sports Café'

export type Spec = { icon: SpecIcon; value: string; label: string }
export type SpecIcon = 'fuel' | 'year' | 'accel' | 'body' | 'engine' | 'range' | 'power' | 'weight' | 'seat'

export type Pack = { id: string; name: string; price: number; detail: string }

export type Bike = {
  slug: string
  name: string
  watermark: string
  category: Category
  shape: BikeShape
  price: number
  tagline: string
  description: string
  paints: string[]
  defaultPaint: string
  a2: boolean
  badge?: string
  specs: Spec[]
  extended: { label: string; value: string }[]
  packs: Pack[]
  highlights: { title: string; body: string }[]
}

const COMMON_PACKS: Pack[] = [
  { id: 'comfort', name: 'Gói Đường Trường', price: 14_500_000, detail: 'Sưởi tay lái chính hãng, yên touring dày êm và bộ ga tự động Cruise Control.' },
  { id: 'travel', name: 'Gói Thùng Phượt', price: 24_900_000, detail: 'Cặp thùng hông khóa nhanh theo chìa xe, túi bình xăng chống nước và cổng sạc 12V.' },
  { id: 'track', name: 'Gói Hiệu Năng HRC', price: 32_000_000, detail: 'Ống xả Titanium Slip-on, bộ sang số nhanh Quickshifter 2 chiều và ốp sợi carbon.' },
]

export const BIKES: Bike[] = [
  {
    slug: 'vanta-v4',
    name: 'Honda CBR1000RR-R Fireblade',
    watermark: 'FIREBLADE',
    category: 'SuperSport',
    shape: 'cruiser',
    price: 949_000_000,
    tagline: 'Cấu trúc khí động học từ đường đua, hợp chuẩn lưu thông đường phố.',
    description:
      'Động cơ 4 xi-lanh thẳng hàng 999cc chia sẻ kích thước đường kính và hành trình pít-tông từ xe đua RC213V. Cánh gió hai tầng tạo lực ép đầu xe khi bứt tốc, đi cùng phanh ABS góc cua và ga điện tử TBW phản hồi sát tay ga.',
    paints: ['rosso', 'giallo', 'blu', 'argento', 'nero'],
    defaultPaint: 'rosso',
    a2: true,
    badge: 'Bản mới 2026',
    specs: [
      { icon: 'fuel', value: 'Xăng A95', label: 'Nhiên liệu' },
      { icon: 'year', value: '2026', label: 'Đời xe' },
      { icon: 'accel', value: '2,9 giây', label: '0–100 km/h' },
      { icon: 'body', value: 'SuperSport', label: 'Kiểu dáng' },
      { icon: 'engine', value: 'I4 999 cc', label: 'Động cơ' },
      { icon: 'range', value: '214 mã lực', label: 'Công suất' },
    ],
    extended: [
      { label: 'Công suất tối đa', value: '214,5 mã lực tại 14.500 vòng/phút' },
      { label: 'Mô-men xoắn cực đại', value: '113 Nm tại 12.500 vòng/phút' },
      { label: 'Trọng lượng bản thân', value: '201 kg' },
      { label: 'Chiều cao yên', value: '830 mm' },
      { label: 'Dung tích bình xăng', value: '16,1 lít' },
      { label: 'Lốp sau', value: '200/55 ZR17' },
      { label: 'Hệ thống điện tử', value: 'IMU 6 trục, HSTC 9 mức, kiểm soát bốc đầu & phanh động cơ' },
      { label: 'Bảo hành chính hãng', value: '3 năm, không giới hạn km tại DreamWing' },
    ],
    packs: COMMON_PACKS,
    highlights: [
      { title: 'Cánh gió tạo lực ép thực tế', body: 'Giữ bánh trước bám mặt đường khi mở ga mạnh, hạn chế hệ thống chống trượt phải cắt công suất.' },
      { title: 'Khung nhôm đôi tinh chỉnh độ cứng', body: 'Phản hồi rõ mặt nhựa đường khi nghiêng xe sâu ở cua tốc độ cao.' },
      { title: '3 chế độ lái tùy biến sâu', body: 'Chỉnh riêng công suất, lực phanh động cơ và độ can thiệp kiểm soát lực kéo ngay trên cùm công tắc.' },
    ],
  },
  {
    slug: 'vanta-v4-s',
    name: 'Honda CBR1000RR-R Fireblade SP',
    watermark: 'FIREBLADE SP',
    category: 'SuperSport',
    shape: 'cruiser',
    price: 1_050_500_000,
    tagline: 'Phuộc điện tử Öhlins Smart EC, phanh Brembo Stylema và sang số nhanh 2 chiều.',
    description:
      'Phiên bản SP trang bị đầy đủ dàn chân đầu bảng của Honda Racing: phuộc trước sau bán chủ động Öhlins tự chỉnh độ nén theo tốc độ và góc nghiêng, kẹp phanh Brembo Stylema và bộ Quickshifter 2 chiều lắp sẵn từ nhà máy.',
    paints: ['blu', 'rosso', 'nero'],
    defaultPaint: 'blu',
    a2: true,
    badge: 'Phiên bản SP',
    specs: [
      { icon: 'fuel', value: 'Xăng A95', label: 'Nhiên liệu' },
      { icon: 'year', value: '2026', label: 'Đời xe' },
      { icon: 'accel', value: '2,8 giây', label: '0–100 km/h' },
      { icon: 'body', value: 'SuperSport', label: 'Kiểu dáng' },
      { icon: 'engine', value: 'I4 999 cc', label: 'Động cơ' },
      { icon: 'range', value: '214 mã lực', label: 'Công suất' },
    ],
    extended: [
      { label: 'Công suất tối đa', value: '214,5 mã lực tại 14.500 vòng/phút' },
      { label: 'Mô-men xoắn cực đại', value: '113 Nm tại 12.500 vòng/phút' },
      { label: 'Trọng lượng bản thân', value: '201 kg' },
      { label: 'Chiều cao yên', value: '830 mm' },
      { label: 'Hệ thống treo', value: 'Öhlins NPX 43 mm & TTX36 bán chủ động Smart EC 2.0' },
      { label: 'Hệ thống phanh', value: 'Đĩa đôi 330 mm, kẹp Brembo Stylema 4 pít-tông' },
      { label: 'Bảo hành chính hãng', value: '3 năm, không giới hạn km tại DreamWing' },
    ],
    packs: COMMON_PACKS,
    highlights: [
      { title: 'Phuộc Öhlins tự đọc mặt đường', body: 'Van điện tử điều chỉnh độ nén và độ hồi liên tục theo lực phanh và góc nghiêng.' },
      { title: 'Kẹp phanh Brembo Stylema', body: 'Tản nhiệt nhanh, giữ lực bóp phanh ổn định từ đầu đến cuối phiên chạy track.' },
      { title: 'Sang số nhanh 2 chiều tiêu chuẩn', body: 'Lên và xuống số mượt không cần bóp côn, có 3 mức nhạy tùy chỉnh.' },
    ],
  },
  {
    slug: 'vanta-nero',
    name: 'Honda CB1000R Black Edition',
    watermark: 'CB1000R',
    category: 'Naked',
    shape: 'cruiser',
    price: 525_500_000,
    tagline: 'Naked 1.000cc phối đen toàn thân, gắp đơn thể thao và sang số nhanh lắp sẵn.',
    description:
      'Chiếc Neo Sports Café đầu bảng với khối máy 998cc kéo mạnh ngay từ dải tua giữa. Bản Black Edition phủ đen sâu từ chảng ba, ống xả đến nắp động cơ, đi kèm kính chắn gió nhỏ và bộ Quickshifter 2 chiều.',
    paints: ['argento', 'nero'],
    defaultPaint: 'argento',
    a2: true,
    badge: 'Bản giới hạn',
    specs: [
      { icon: 'fuel', value: 'Xăng A95', label: 'Nhiên liệu' },
      { icon: 'year', value: '2026', label: 'Đời xe' },
      { icon: 'accel', value: '3,2 giây', label: '0–100 km/h' },
      { icon: 'body', value: 'Naked 1000cc', label: 'Kiểu dáng' },
      { icon: 'engine', value: 'I4 998 cc', label: 'Động cơ' },
      { icon: 'range', value: '143 mã lực', label: 'Công suất' },
    ],
    extended: [
      { label: 'Công suất tối đa', value: '143 mã lực tại 10.500 vòng/phút' },
      { label: 'Mô-men xoắn cực đại', value: '104 Nm tại 8.250 vòng/phút' },
      { label: 'Trọng lượng bản thân', value: '213 kg' },
      { label: 'Chiều cao yên', value: '830 mm' },
      { label: 'Kết nối', value: 'Màn hình TFT 5 inch hỗ trợ Honda RoadSync' },
      { label: 'Bảo hành chính hãng', value: '3 năm, không giới hạn km tại DreamWing' },
    ],
    packs: COMMON_PACKS.slice(0, 2),
    highlights: [
      { title: 'Gắp đơn lộ mâm đa chấu', body: 'Khoe trọn bộ mâm sau phay CNC và giúp tháo lắp bánh, tăng sên nhanh gọn.' },
      { title: 'Hoàn thiện kim loại tối màu', body: 'Hầu hết chi tiết nhôm đều được anod hóa đen hoặc phay xước thay vì nhựa sơn.' },
      { title: 'Dải tua giữa dễ chạy phố', body: 'Kéo gọn từ 4.000 vòng/phút, đi phố hằng ngày không bị gằn máy.' },
    ],
  },
  {
    slug: 'kestrel-900',
    name: 'Honda XL750 Transalp',
    watermark: 'TRANSALP',
    category: 'Adventure',
    shape: 'naked',
    price: 309_000_000,
    tagline: 'Gầm cao, vành căm 21 inch, chạy đèo lẫn đường đất đều nhẹ tay.',
    description:
      'Chiếc adventure tầm trung được biker Việt chọn nhiều cho cung đường Tây Bắc và miền Trung. Động cơ 755cc Unicam gọn nhẹ giúp tổng trọng lượng chỉ 208 kg, đủ mạnh trên quốc lộ và đủ dễ xoay trở khi gặp đường sỏi đá.',
    paints: ['giallo', 'rosso', 'nero', 'argento'],
    defaultPaint: 'giallo',
    a2: true,
    specs: [
      { icon: 'fuel', value: 'Xăng A95', label: 'Nhiên liệu' },
      { icon: 'year', value: '2026', label: 'Đời xe' },
      { icon: 'accel', value: '3,8 giây', label: '0–100 km/h' },
      { icon: 'body', value: 'Adventure', label: 'Kiểu dáng' },
      { icon: 'engine', value: 'Twin 755 cc', label: 'Động cơ' },
      { icon: 'range', value: '380 km', label: 'Tầm chạy' },
    ],
    extended: [
      { label: 'Công suất tối đa', value: '90,5 mã lực tại 9.500 vòng/phút' },
      { label: 'Mô-men xoắn cực đại', value: '75 Nm tại 7.250 vòng/phút' },
      { label: 'Trọng lượng bản thân', value: '208 kg' },
      { label: 'Chiều cao yên', value: '850 mm (có tùy chọn yên thấp 820 mm)' },
      { label: 'Dung tích bình xăng', value: '16,9 lít' },
      { label: 'Bảo hành chính hãng', value: '3 năm, không giới hạn km tại DreamWing' },
    ],
    packs: COMMON_PACKS,
    highlights: [
      { title: '5 chế độ lái có riêng chế độ Gravel', body: 'Giảm ga đầu và cho phép tắt ABS bánh sau khi vào đường đất đỏ hoặc sỏi trơn.' },
      { title: 'Vành trước 21 inch, hành trình phuộc 200 mm', body: 'Nuốt ổ gà và gờ giảm tốc quốc lộ êm, không bị dội lên cổ tay.' },
      { title: 'Phù hợp vóc dáng người Việt', body: 'Hông yên vuốt gọn, có sẵn phụ kiện yên thấp chính hãng tại DreamWing.' },
    ],
  },
  {
    slug: 'brava-660',
    name: 'Honda CB650R Neo Sports Café',
    watermark: 'CB650R',
    category: 'Neo Sports Café',
    shape: 'naked',
    price: 246_990_000,
    tagline: '4 xi-lanh thẳng hàng dễ làm quen, có tùy chọn ly hợp điện tử Honda E-Clutch.',
    description:
      'Mẫu phân khối lớn hạng trung bán chạy hàng đầu tại Việt Nam. Khối máy 649cc 4 máy hú tròn tiếng, khung sườn cân đối và ly hợp chống trượt giúp người mới lên bằng A2 chạy phố giờ cao điểm vẫn nhẹ tay.',
    paints: ['rosso', 'verde', 'nero'],
    defaultPaint: 'rosso',
    a2: true,
    badge: 'Dễ làm quen PKL',
    specs: [
      { icon: 'fuel', value: 'Xăng A95', label: 'Nhiên liệu' },
      { icon: 'year', value: '2026', label: 'Đời xe' },
      { icon: 'accel', value: '3,9 giây', label: '0–100 km/h' },
      { icon: 'body', value: 'Neo Sports Café', label: 'Kiểu dáng' },
      { icon: 'engine', value: 'I4 649 cc', label: 'Động cơ' },
      { icon: 'range', value: '94 mã lực', label: 'Công suất' },
    ],
    extended: [
      { label: 'Công suất tối đa', value: '94 mã lực tại 12.000 vòng/phút' },
      { label: 'Trọng lượng bản thân', value: '205 kg' },
      { label: 'Chiều cao yên', value: '810 mm' },
      { label: 'Dung tích bình xăng', value: '15,4 lít' },
      { label: 'Phuộc trước', value: 'Showa SFF-BP hành trình ngược 41 mm' },
      { label: 'Bảo hành chính hãng', value: '3 năm, không giới hạn km tại DreamWing' },
    ],
    packs: COMMON_PACKS.slice(0, 2),
    highlights: [
      { title: 'Công nghệ Honda E-Clutch tùy chọn', body: 'Đề-pa, dừng đèn đỏ và sang số không cần bóp côn, vẫn bóp côn tay bình thường bất cứ lúc nào.' },
      { title: '4 cổ pô đồng xếp lệch đặc trưng', body: 'Tạo dáng khỏe khoắn và âm thanh 4 xi-lanh gọn, êm ở tua thấp.' },
      { title: 'Chi phí nuôi xe hợp lý', body: 'Tiêu hao khoảng 4,9 lít/100 km, phụ tùng thay thế sẵn kho tại các đại lý DreamWing.' },
    ],
  },
  {
    slug: 'strega-1100',
    name: 'Honda Rebel 1100 DCT',
    watermark: 'REBEL 1100',
    category: 'Cruiser',
    shape: 'sport',
    price: 449_500_000,
    tagline: 'Yên thấp 700 mm, hộp số tự động ly hợp kép DCT 6 cấp.',
    description:
      'Dáng cruiser gọn gàng dễ chống cả hai bàn chân, kết hợp động cơ 1.084cc mô-men xoắn dày từ Africa Twin và hộp số tự động ly hợp kép DCT. Chạy phố kẹt xe không mỏi tay côn, ra cao tốc bật ga tự động Cruise Control nhàn tênh.',
    paints: ['rosso', 'argento', 'nero'],
    defaultPaint: 'rosso',
    a2: true,
    badge: 'Hộp số DCT',
    specs: [
      { icon: 'fuel', value: 'Xăng A95', label: 'Nhiên liệu' },
      { icon: 'year', value: '2026', label: 'Đời xe' },
      { icon: 'accel', value: '3,6 giây', label: '0–100 km/h' },
      { icon: 'body', value: 'Cruiser DCT', label: 'Kiểu dáng' },
      { icon: 'engine', value: 'Twin 1.084 cc', label: 'Động cơ' },
      { icon: 'range', value: '700 mm', label: 'Chiều cao yên' },
    ],
    extended: [
      { label: 'Công suất tối đa', value: '85,8 mã lực tại 7.000 vòng/phút' },
      { label: 'Mô-men xoắn cực đại', value: '98 Nm tại 4.750 vòng/phút' },
      { label: 'Trọng lượng bản thân', value: '233 kg' },
      { label: 'Chiều cao yên', value: '700 mm' },
      { label: 'Hộp số', value: 'Ly hợp kép DCT 6 cấp (tự động hoặc bấm lẫy +/- trên tay lái)' },
      { label: 'Bảo hành chính hãng', value: '3 năm, không giới hạn km tại DreamWing' },
    ],
    packs: COMMON_PACKS,
    highlights: [
      { title: 'Yên 700 mm chống chân thoải mái', body: 'Người cao từ 1m62 đặt trọn hai bàn chân xuống mặt đường khi dừng đèn đỏ.' },
      { title: 'Hộp số DCT mượt, không khựng', body: 'Chuyển giữa chế độ chạy tự động và bấm số tay bằng nút ngón cái ngay khi đang chạy.' },
      { title: 'Góc nghiêng 35 độ hiếm có ở cruiser', body: 'Vào cua đèo dứt khoát, ít bị cạ gác chân như cruiser truyền thống.' },
    ],
  },
  {
    slug: 'talus-1200',
    name: 'Honda CRF1100L Africa Twin',
    watermark: 'AFRICA TWIN',
    category: 'Adventure',
    shape: 'adventure',
    price: 540_990_000,
    tagline: 'Bình xăng lớn, bánh căm không săm 21 inch, chạy xuyên Việt không ngại địa hình.',
    description:
      'Chiếc adventure đường trường thực thụ cho những chuyến đi dài từ đèo Hải Vân đến Tây Nguyên. Động cơ 1.084cc lực kéo 112 Nm ở tua thấp, phuộc hành trình dài, màn hình cảm ứng 6,5 inch tích hợp dẫn đường Apple CarPlay.',
    paints: ['sabbia', 'argento', 'nero'],
    defaultPaint: 'sabbia',
    a2: true,
    specs: [
      { icon: 'fuel', value: 'Xăng A95', label: 'Nhiên liệu' },
      { icon: 'year', value: '2026', label: 'Đời xe' },
      { icon: 'accel', value: '3,7 giây', label: '0–100 km/h' },
      { icon: 'body', value: 'Adventure', label: 'Kiểu dáng' },
      { icon: 'engine', value: 'Twin 1.084 cc', label: 'Động cơ' },
      { icon: 'range', value: '480 km', label: 'Tầm chạy' },
    ],
    extended: [
      { label: 'Công suất tối đa', value: '100,5 mã lực tại 7.500 vòng/phút' },
      { label: 'Mô-men xoắn cực đại', value: '112 Nm tại 5.500 vòng/phút' },
      { label: 'Trọng lượng bản thân', value: '231 kg' },
      { label: 'Chiều cao yên', value: '850 – 870 mm (chỉnh 2 nấc không cần dụng cụ)' },
      { label: 'Dung tích bình xăng', value: '18,8 lít (bản tiêu chuẩn)' },
      { label: 'Bảo hành chính hãng', value: '3 năm, không giới hạn km tại DreamWing' },
    ],
    packs: COMMON_PACKS.slice(0, 2),
    highlights: [
      { title: 'Vành căm không săm 21 inch', body: 'Vượt sống trâu và đá hộc dễ dàng, thủng lốp giữa đường đèo chỉ cần vá dùi.' },
      { title: 'Bình xăng 18,8 lít chạy đường dài', body: 'Đủ đi hơn 360 km mỗi lần đổ đầy cho chặng Đà Nẵng – Quy Nhơn – Gia Lai.' },
      { title: 'Màn hình TFT 6,5 inch có Apple CarPlay', body: 'Xem bản đồ Google Maps và nghe chỉ đường qua tai nghe Bluetooth mũ bảo hiểm.' },
    ],
  },
  {
    slug: 'corsa-800',
    name: 'Honda CB750 Hornet',
    watermark: 'HORNET',
    category: 'Naked',
    shape: 'cafe',
    price: 259_000_000,
    tagline: 'Nặng chỉ 190 kg, động cơ 755cc kéo bốc, luồn lách phố lẫn leo đèo gọn gàng.',
    description:
      'Khung thép kim cương siêu nhẹ kết hợp máy 2 xi-lanh trục khuỷu 270° cho cảm giác vặn ga lanh và tiếng pô trầm đặc trưng. Xe nhẹ đầu, dễ xoay trở trong nội đô TP.HCM và Hà Nội, cuối tuần chạy đèo vẫn dư lực.',
    paints: ['verde', 'nero', 'argento'],
    defaultPaint: 'verde',
    a2: true,
    badge: 'Nhẹ & linh hoạt',
    specs: [
      { icon: 'fuel', value: 'Xăng A95', label: 'Nhiên liệu' },
      { icon: 'year', value: '2026', label: 'Đời xe' },
      { icon: 'accel', value: '3,6 giây', label: '0–100 km/h' },
      { icon: 'body', value: 'Streetfighter', label: 'Kiểu dáng' },
      { icon: 'engine', value: 'Twin 755 cc', label: 'Động cơ' },
      { icon: 'range', value: '190 kg', label: 'Trọng lượng' },
    ],
    extended: [
      { label: 'Công suất tối đa', value: '90,5 mã lực tại 9.500 vòng/phút' },
      { label: 'Mô-men xoắn cực đại', value: '75 Nm tại 7.250 vòng/phút' },
      { label: 'Trọng lượng bản thân', value: '190 kg' },
      { label: 'Chiều cao yên', value: '795 mm' },
      { label: 'Dung tích bình xăng', value: '15,2 lít' },
      { label: 'Bảo hành chính hãng', value: '3 năm, không giới hạn km tại DreamWing' },
    ],
    packs: COMMON_PACKS.slice(0, 1),
    highlights: [
      { title: 'Tỷ lệ công suất/trọng lượng nổi bật', body: '90,5 mã lực trên xác xe 190 kg, vặn ga vượt xe tải trên quốc lộ dứt khoát.' },
      { title: 'Chiều cao yên 795 mm thân thiện', body: 'Tư thế ngồi thẳng lưng, ghi-đông rộng giúp quan sát giao thông thoáng.' },
      { title: '4 chế độ lái gồm chế độ User', body: 'Tự chọn mức công suất, kiểm soát lực kéo HSTC và phanh động cơ theo thói quen.' },
    ],
  },
]

export const CATEGORIES: Category[] = ['SuperSport', 'Naked', 'Cruiser', 'Adventure', 'Neo Sports Café']

export const findBike = (slug: string) => BIKES.find((b) => b.slug === slug)

// ---------------------------------------------------------------------------
// Phụ kiện bảo hộ & phụ tùng chính hãng (giữ nguyên slug khớp /images/gear-*.webp)

export type GearKind = 'helmet' | 'jacket' | 'gloves' | 'boots' | 'bag' | 'exhaust'
export type GearCategory = 'Mũ bảo hiểm' | 'Trang phục bảo hộ' | 'Hành lý & Túi' | 'Phụ tùng chính hãng'

export type Gear = {
  slug: string
  name: string
  kind: GearKind
  category: GearCategory
  price: number
  blurb: string
  description: string
  color: string
  sizes?: string[]
  badge?: string
  stock: number
  details: string[]
}

export const GEAR: Gear[] = [
  {
    slug: 'apex-carbon-helmet',
    name: 'Mũ bảo hiểm fullface Carbon Honda Racing',
    kind: 'helmet',
    category: 'Mũ bảo hiểm',
    price: 9_850_000,
    blurb: 'Vỏ sợi carbon 1.290 g, đạt chuẩn an toàn ECE 22.06.',
    description: 'Vỏ sợi carbon nhẹ giúp chạy tour dài không mỏi cổ, 5 khe gió mát khi chạy trời nắng Việt Nam, đi kèm tấm chống đọng sương Pinlock 120 trong hộp.',
    color: '#d81f26',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    badge: 'Bán chạy',
    stock: 14,
    details: ['Đạt chuẩn ECE 22.06', 'Nặng 1.290 g (size M)', 'Kèm tấm chống sương Pinlock 120', 'Lót kháng khuẩn tháo giặt được'],
  },
  {
    slug: 'apex-helmet-stealth',
    name: 'Mũ bảo hiểm fullface Carbon Đen Nhám',
    kind: 'helmet',
    category: 'Mũ bảo hiểm',
    price: 10_200_000,
    blurb: 'Đen nhám kèm sẵn kính khói đi ngày và kính trong đi đêm.',
    description: 'Cùng vỏ carbon siêu nhẹ của dòng Honda Racing, phủ sơn đen nhám chống bám dấu tay. Hộp gồm hai kính chắn gió thay nhanh không cần dụng cụ.',
    color: '#262626',
    sizes: ['S', 'M', 'L', 'XL'],
    stock: 6,
    details: ['Đạt chuẩn ECE 22.06', 'Kèm 2 kính (khói & trong)', 'Khóa chữ D đôi & ốp má tháo khẩn cấp'],
  },
  {
    slug: 'ridge-leather-jacket',
    name: 'Áo khoác da touring bảo hộ Honda',
    kind: 'jacket',
    category: 'Trang phục bảo hộ',
    price: 12_900_000,
    blurb: 'Da bò dày 1,1 mm đục lỗ thoáng khí, giáp vai & khuỷu tay Level 2.',
    description: 'Cắt form vừa người châu Á, da bò nguyên tấm dày 1,1 mm kèm mảng đục lỗ thoáng khí ngực và lưng cho khí hậu nóng ẩm. Gắn sẵn giáp Level 2 ở vai và khuỷu tay.',
    color: '#1f1f1f',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    stock: 9,
    details: ['Đạt chuẩn EN 17092 AA', 'Giáp bảo hộ vai & khuỷu tay Level 2', 'Khóa kéo nối quần bảo hộ', 'Mảng da đục lỗ thoáng khí'],
  },
  {
    slug: 'grip-gauntlet-gloves',
    name: 'Găng tay da bảo hộ cổ dài gù Carbon',
    kind: 'gloves',
    category: 'Trang phục bảo hộ',
    price: 2_450_000,
    blurb: 'Lòng bàn tay da dê mềm bám ga, gù khớp sợi carbon.',
    description: 'Lòng bàn tay may từ da dê thật giữ cảm giác bóp phanh và côn nhạy, gù khớp carbon bảo vệ mu bàn tay, đầu ngón trỏ hỗ trợ chạm màn hình điện thoại.',
    color: '#2b2b2b',
    sizes: ['S', 'M', 'L', 'XL'],
    stock: 22,
    details: ['Đạt chuẩn EN 13594 Level 1', 'Cảm ứng màn hình đầu ngón tay', 'Khóa dán 2 lớp cổ tay chắc chắn'],
  },
  {
    slug: 'tarmac-riding-boots',
    name: 'Giày bảo hộ cổ cao chống nước Touring',
    kind: 'boots',
    category: 'Trang phục bảo hộ',
    price: 5_900_000,
    blurb: 'Chống nước mưa, nẹp bảo vệ mắt cá và đế bám chống trượt.',
    description: 'Giày cổ cao ôm mắt cá chân, có lớp màng chống nước khi chạy đèo gặp mưa rào, miếng đệm gẩy số và đế cao su mềm đi bộ thoải mái khi dừng nghỉ.',
    color: '#1b1b1b',
    sizes: ['40', '41', '42', '43', '44', '45'],
    stock: 0,
    details: ['Đạt chuẩn EN 13634', 'Màng chống nước thoáng khí', 'Gù trượt mũi giày thay thế được'],
  },
  {
    slug: 'tail-bag-18',
    name: 'Túi yên sau chống nước 18L khóa nhanh',
    kind: 'bag',
    category: 'Hành lý & Túi',
    price: 3_850_000,
    blurb: 'Dung tích 18 lít, ép nhiệt chống mưa tuyệt đối, gắn nhanh lên yên sau.',
    description: 'Vừa đủ đồ cho chuyến đi 2–3 ngày hoặc chứa trọn bộ áo mưa và laptop 14 inch. Miệng túi cuộn chống nước ép đường hàn nhiệt, tháo lắp khỏi yên xe trong 10 giây.',
    color: '#2a2a2a',
    stock: 18,
    details: ['Dung tích 18 lít', 'Chống nước chuẩn IPX6', 'Kèm dây đai khóa nhanh và dây đeo vai'],
  },
  {
    slug: 'titanium-slip-on',
    name: 'Ống xả Titanium Slip-on Honda Racing',
    kind: 'exhaust',
    category: 'Phụ tùng chính hãng',
    price: 18_900_000,
    blurb: 'Nhẹ hơn pô zin 3,4 kg, chụp đuôi sợi carbon, âm trầm gọn.',
    description: 'Chế tác từ hợp kim Titanium chịu nhiệt cao kèm chụp cuối carbon. Lắp vừa khít cổ pô nguyên bản không cần cắt hàn, giữ độ êm hợp chuẩn khi gắn tiêu âm.',
    color: '#9aa0a6',
    badge: 'Lắp vừa Fireblade & CB',
    stock: 4,
    details: ['Hợp kim Titanium & sợi Carbon', 'Giảm 3,4 kg trọng lượng', 'Có tiêu âm tháo lắp nhanh', 'Hỗ trợ lắp đặt tại xưởng DreamWing'],
  },
  {
    slug: 'apex-helmet-solar',
    name: 'Mũ bảo hiểm fullface Carbon Vàng Racing',
    kind: 'helmet',
    category: 'Mũ bảo hiểm',
    price: 9_850_000,
    blurb: 'Màu vàng nổi bật tăng nhận diện trên quốc lộ và trời sương mù.',
    description: 'Phiên bản màu Vàng Racing đồng bộ màu sơn xe, tăng độ nhận diện khi chạy đường đèo sương sớm hay mưa lớn. Vỏ carbon siêu nhẹ đạt chuẩn ECE 22.06.',
    color: '#f2c40f',
    sizes: ['S', 'M', 'L'],
    stock: 3,
    details: ['Đạt chuẩn ECE 22.06', 'Phối màu đồng bộ Vàng Racing', 'Kèm tấm chống sương Pinlock 120'],
  },
]

export const GEAR_CATEGORIES: GearCategory[] = ['Mũ bảo hiểm', 'Trang phục bảo hộ', 'Hành lý & Túi', 'Phụ tùng chính hãng']

export const findGear = (slug: string) => GEAR.find((g) => g.slug === slug)

// ---------------------------------------------------------------------------
// Hệ thống showroom Honda DreamWing, dịch vụ bảo dưỡng & tour trải nghiệm

export type Dealer = { id: string; name: string; city: string; address: string; hours: string; phone: string }

export const DEALERS: Dealer[] = [
  { id: 'hcm', name: 'Honda DreamWing Phát Tiến', city: 'Quận 3, TP. Hồ Chí Minh', address: '165 Pasteur, P. Võ Thị Sáu, Q.3, TP.HCM', hours: 'Thứ 2–Thứ 7, 08:00–18:00', phone: '028 3822 1888' },
  { id: 'hn', name: 'Honda DreamWing Doanh Thu', city: 'Cầu Giấy, Hà Nội', address: 'Tòa nhà D’Office, Thành Thái, Cầu Giấy, Hà Nội', hours: 'Thứ 2–Thứ 7, 08:00–18:00', phone: '024 3793 8868' },
  { id: 'dn', name: 'Honda DreamWing Đà Nẵng', city: 'Hải Châu, Đà Nẵng', address: '218 Nguyễn Hữu Thọ, Hải Châu, Đà Nẵng', hours: 'Thứ 2–Thứ 7, 08:00–18:00', phone: '0236 3655 999' },
]

export const TIME_SLOTS = ['08:30', '10:00', '11:30', '13:30', '15:00', '16:30'] as const

export type ServiceType = { id: string; name: string; price: number; duration: string; detail: string }

export const SERVICE_TYPES: ServiceType[] = [
  { id: 'first', name: 'Bảo dưỡng lần đầu (1.000 km)', price: 0, duration: '1,5 giờ', detail: 'Kiểm tra tổng thể, xiết lực bu-lông khung gầm và vệ sinh nhông sên. Miễn phí công cho xe mới.' },
  { id: 'annual', name: 'Bảo dưỡng định kỳ 6.000 km', price: 2_850_000, duration: '3 giờ', detail: 'Thay nhớt tổng hợp Honda Pro, lọc nhớt, kiểm tra dầu phanh, sên đĩa và chạy thử kiểm định.' },
  { id: 'major', name: 'Bảo dưỡng cấp lớn (24.000 km)', price: 7_900_000, duration: '1 ngày', detail: 'Kiểm tra khe hở xu-páp, thay bugi, lọc gió, nước làm mát và toàn bộ hạng mục định kỳ.' },
  { id: 'tyres', name: 'Thay lốp & cân bằng động', price: 650_000, duration: '1 giờ', detail: 'Công tháo lắp và cân mâm bằng máy chuyên dụng cho mỗi bánh (chưa gồm giá lốp).' },
  { id: 'diagnostic', name: 'Đọc lỗi ECU & kiểm tra điện tử', price: 550_000, duration: '1 giờ', detail: 'Kết nối máy chẩn đoán Honda MCS, xuất báo cáo mã lỗi và báo giá phương án xử lý rõ ràng.' },
]

export type Experience = {
  slug: string
  name: string
  kind: 'Học viện' | 'Tour phượt' | 'Track Day'
  date: string
  length: string
  price: number
  seats: number
  place: string
  body: string
}

export const EXPERIENCES: Experience[] = [
  {
    slug: 'riding-academy-one',
    name: 'Khóa Lái Xe An Toàn BigBike — Cấp 1',
    kind: 'Học viện',
    date: '2027-03-13',
    length: '1 ngày',
    price: 2_900_000,
    seats: 8,
    place: 'TP. Hồ Chí Minh',
    body: 'Thực hành tư thế ngồi, phanh khẩn cấp không khóa bánh và cua hẹp tốc độ thấp cùng hướng dẫn viên Honda, chạy xe của bạn hoặc xe mẫu tại sân tập.',
  },
  {
    slug: 'cascades-loop',
    name: 'Tour Đèo Hải Vân – Lăng Cô – Quy Nhơn',
    kind: 'Tour phượt',
    date: '2027-04-24',
    length: '3 ngày',
    price: 14_500_000,
    seats: 2,
    place: 'Đà Nẵng – Quy Nhơn',
    body: 'Cung đường ven biển và đèo Hải Vân dài 680 km, nghỉ 2 đêm resort, có xe bán tải kỹ thuật chở hành lý và thợ máy DreamWing đi cùng đoàn.',
  },
  {
    slug: 'high-plains-track',
    name: 'Honda Track Day — Trường Đua Đại Nam',
    kind: 'Track Day',
    date: '2027-05-15',
    length: '1 ngày',
    price: 4_200_000,
    seats: 0,
    place: 'TP.HCM (Trường Đua Đại Nam)',
    body: 'Chia 4 nhóm theo tốc độ chạy sân, hướng dẫn chọn điểm mở ga và vào cua sau mỗi lượt. Có sẵn xe CBR1000RR-R Fireblade trải nghiệm.',
  },
  {
    slug: 'hill-country-run',
    name: 'Hành Trình Cao Nguyên Sài Gòn – Đà Lạt',
    kind: 'Tour phượt',
    date: '2027-06-19',
    length: '2 ngày',
    price: 8_900_000,
    seats: 11,
    place: 'TP.HCM – Đà Lạt',
    body: 'Chạy qua đèo Bảo Lộc và cung đường ven hồ Tuyền Lâm, đã bao gồm phòng nghỉ và tùy chọn mượn xe CRF1100L Africa Twin.',
  },
]

export const FAQS = [
  { q: 'Tôi có thể ngồi chờ lấy xe khi làm bảo dưỡng không?', a: 'Với các gói dưới 2 giờ như thay nhớt, thay lốp hay đọc lỗi ECU, bạn có thể nghỉ tại phòng chờ DreamWing có cà phê, Wi-Fi và kính nhìn trực tiếp xuống khoang sửa chữa.' },
  { q: 'Xưởng DreamWing có nhận bảo dưỡng xe nhập ngoài không?', a: 'Hệ thống xưởng nhận đầy đủ dịch vụ cho xe Honda BigBike chính hãng; các xe Honda phân khối lớn khác vẫn được hỗ trợ thay lốp, bảo dưỡng định kỳ và đọc lỗi máy chẩn đoán.' },
  { q: 'Bảo dưỡng tại DreamWing có giữ nguyên bảo hành 3 năm không?', a: 'Có. Mọi lần bảo dưỡng đều được cập nhật lên sổ bảo hành điện tử toàn quốc của Honda Việt Nam.' },
  { q: 'Cần mang theo gì khi đến lái thử BigBike?', a: 'Bạn cần mang bản gốc bằng lái Hạng A / A2 hợp lệ, CCCD và giày kín mũi. Mũ bảo hiểm fullface và găng tay bảo hộ có sẵn tại showroom.' },
]

export const HOME = {
  gearPick: 'apex-carbon-helmet',
  styleTitle: 'Chọn đúng màu xe',
  styleBody: 'đổi phối màu thực tế ngay trên màn hình và xem chênh lệch giá tùy chọn.',
  priceCaption: 'Xem bảng giá tất cả dòng xe.',
}

export const STORAGE_KEYS = {
  cart: 'hondabigbike:cart:v1',
  orders: 'hondabigbike:orders:v1',
  garage: 'hondabigbike:garage:v1',
  bookings: 'hondabigbike:bookings:v1',
}

// Thanh toán demo: miễn phí giao phụ kiện cho đơn từ 3.000.000đ, thuế VAT 10% áp dụng chuẩn cho xe mô tô >125cc & phụ kiện.
export const SHIPPING = { freeOver: 3_000_000, gear: 50_000, bikeDelivery: 0, taxRate: 0.1 }

// ---------------------------------------------------------------------------
// Toàn bộ ảnh xe và phụ kiện đi qua PHOTOS, giữ nguyên 100% đường dẫn /images/*.webp

export type Photo = { src: string; alt: string } | null

const bikePhotos = () =>
  Object.fromEntries(
    BIKES.map((b) => [
      b.slug,
      Object.fromEntries(b.paints.map((p) => [p, { src: `/images/bike-${b.slug}-${p}.webp`, alt: `${b.name} màu ${PAINTS[p].name}, góc nhìn ngang` } as Photo])),
    ]),
  ) as Record<string, Record<string, Photo>>

export const PHOTOS = {
  /** bikes[slug][paint]: một ảnh cho mỗi màu sơn của từng dòng xe */
  bikes: bikePhotos(),
  /** góc chính diện cho thẻ chọn màu trên trang chủ */
  fronts: Object.fromEntries(
    ['rosso', 'giallo', 'blu', 'argento', 'nero', 'verde', 'sabbia'].map((p) => [p, { src: `/images/front-${p}.webp`, alt: '' } as Photo]),
  ) as Record<string, Photo>,
  /** ảnh phụ kiện gear[slug] */
  gear: Object.fromEntries(GEAR.map((g) => [g.slug, { src: `/images/gear-${g.slug}.webp`, alt: g.name } as Photo])) as Record<string, Photo>,
  scenes: {
    experience: { src: '/images/scene-experience.webp', alt: 'Mô tô phân khối lớn dừng ngắm cảnh trên cung đường đèo núi Việt Nam lúc chiều muộn' } as Photo,
    testRide: { src: '/images/scene-test-ride.webp', alt: '' } as Photo,
  },
}
