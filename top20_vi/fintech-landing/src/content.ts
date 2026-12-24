// Toàn bộ chữ, số và liên kết trên trang nằm ở file này. Sửa ở đây trước.

export const brand = {
  name: 'MoMo',
  tagline: 'Siêu ứng dụng tài chính: chuyển tiền, thanh toán, hóa đơn và quản lý chi tiêu trong một app.',
}

export const nav = {
  links: [
    { href: '/features', label: 'Tính năng' },
    { href: '/pricing', label: 'Biểu phí' },
    { href: '/company', label: 'Về MoMo' },
    { href: '/blog', label: 'Góc tài chính' },
    { href: '/contact', label: 'Liên hệ' },
  ],
  cta: { label: 'Mở ví MoMo', href: '/signup' },
  login: { label: 'Đăng nhập', href: '/login' },
}

export const hero = {
  proof: [
    { text: 'Website Concept Demo · Đề xuất giao diện nâng cấp' },
    { text: 'Được tin dùng bởi hơn ', strong: '30 triệu', after: ' người Việt.' },
  ],
  title: 'MoMo — Ví điện tử cho mọi khoản chi hằng ngày',
  primary: { label: 'Mở ví miễn phí', href: '/signup' },
  secondary: { label: 'Xem tính năng', href: '/features' },
  card: {
    holder: 'NGUYEN VAN AN',
    number: '5423 7890 5623 4512',
    validFrom: '01/25',
    validThru: '01/30',
  },
  account: {
    name: 'Ví MoMo',
    label: 'Ví chính',
    balanceLabel: 'Số dư',
    balance: 12099000,
    change: '+2,09%',
    spark: [12, 14, 13, 17, 16, 19, 18, 22, 21, 25, 24, 29, 28, 33],
  },
  badge: 'Ví điện tử & thanh toán',
}

export const logos = ['VietQR', 'NAPAS 247', 'Visa', 'Mastercard', 'EVN', 'VNPT', 'FPT Play', 'Cake']

export const features = {
  eyebrow: 'Tính năng',
  title: 'Một ví lo hết mọi khoản tiền đi trong ngày',
  body: 'Chuyển tiền bằng VietQR, thanh toán hóa đơn, nạp điện thoại, trả phí bảo hiểm và theo dõi từng giao dịch ngay lúc vừa bấm.',
  stats: [
    { value: 30, suffix: ' triệu', label: 'Người dùng tại Việt Nam' },
    { value: 4.2, suffix: ' triệu', prefix: '', decimals: 1, label: 'Giao dịch mỗi ngày' },
    { value: 38, suffix: '+', label: 'Ngân hàng và ví liên kết' },
  ],
  analytics: {
    title: 'Thấy tiền đi đâu ngay lúc chi',
    body: 'Mỗi giao dịch hiện lên trang tổng quan trong vài giây, chia sẵn theo ngân hàng, nhóm chi tiêu và hạn mức đã đặt.',
    bars: [38, 52, 44, 68, 58, 82, 74, 92, 66, 78, 88, 96],
  },
  cards: {
    title: 'Thẻ ảo tạo trong một lần bấm',
    body: 'Tạo thẻ riêng cho từng dịch vụ, từng dự án hoặc từng người. Đặt thẻ tự khóa sau một lần thanh toán.',
  },
  currencies: {
    title: 'Liên kết 38 ngân hàng nội địa',
    body: 'Nạp rút và chuyển khoản VietQR / NAPAS 247 miễn phí tức thì giữa 38 ngân hàng liên kết tại Việt Nam.',
    rows: [
      { code: 'VND', name: 'Đồng Việt Nam', amount: '12.099.000đ', flag: '#2563eb' },
      { code: 'VQR', name: 'Túi Thần Tài', amount: '28.500.000đ', flag: '#7c3aed' },
      { code: 'TT', name: 'Ví Trả Sau', amount: '10.000.000đ', flag: '#dc2626' },
    ],
  },
  invoices: {
    title: 'Hóa đơn tự nhắc người trả',
    body: 'Gửi hóa đơn có thương hiệu, nhận chuyển khoản hoặc thanh toán bằng mã VietQR và tự đối chiếu khi tiền về.',
  },
  security: {
    title: 'Bảo mật theo chuẩn Ngân hàng Nhà nước',
    body: 'Tiền ký gửi tại ngân hàng liên kết được NHNN cấp phép, xác thực 2 lớp mỗi lần đăng nhập và khóa ví tức thì khi thấy lạ.',
  },
}

export const controls = {
  eyebrow: 'Kiểm soát thẻ',
  title: 'Quy tắc chi tiêu nằm ngay trên thẻ',
  body: 'Đặt hạn mức, chặn nhóm chi tiêu và khóa thẻ ngay khi thấy bất thường. Thay đổi có hiệu lực trước lần quẹt kế tiếp.',
  themes: [
    { id: 'graphite', label: 'Than chì' },
    { id: 'violet', label: 'Tím' },
    { id: 'pearl', label: 'Ngọc trai' },
  ] as const,
  toggles: [
    { id: 'online', label: 'Thanh toán trực tuyến', hint: 'Cho phép mua sắm online và thuê bao', on: true },
    { id: 'intl', label: 'Giao dịch quốc tế', hint: 'Cho phép chi tiêu ở nước ngoài', on: false },
    { id: 'atm', label: 'Rút tiền ATM', hint: 'Rút tiền mặt tới hạn mức ngày', on: true },
  ],
  limit: { min: 500000, max: 20000000, step: 250000, initial: 7500000 },
  recent: [
    { merchant: 'GrabFood', category: 'Ăn uống', amount: -185000 },
    { merchant: 'EVN HCMC', category: 'Hóa đơn', amount: -1284000 },
    { merchant: 'Hoàn tiền đơn 123', category: 'Thu nhập', amount: 920000 },
  ],
}

export const pricing = {
  eyebrow: 'Biểu phí',
  title: 'Gói rõ ràng, lớn lên theo nhu cầu',
  body: 'Dùng cơ bản miễn phí. Nâng gói khi bạn cần thêm hạn mức và tính năng cho gia đình hoặc cửa hàng.',
  yearlyNote: 'Tiết kiệm 20%',
  plans: [
    {
      id: 'starter',
      href: '/signup?plan=starter',
      name: 'Cơ bản',
      monthly: 0,
      yearly: 0,
      blurb: 'Cho người mới dùng ví hằng ngày.',
      features: ['1 ví chính', 'Miễn phí chuyển khoản VietQR tới 5 triệu/lần', 'Thanh toán hóa đơn, nạp điện thoại', 'Hỗ trợ qua chat trong app'],
      cta: 'Dùng miễn phí',
    },
    {
      id: 'growth',
      href: '/signup?plan=growth',
      name: 'Thường xuyên',
      monthly: 49000,
      yearly: 39000,
      blurb: 'Cho gia đình và người bán hàng nhỏ.',
      features: ['Hạn mức chuyển khoản mở tới 50 triệu/ngày', 'Thẻ ảo không giới hạn số lượng', 'Theo dõi và phân loại chi tiêu', 'Hoàn tiền tới 1% khi thanh toán trong app'],
      cta: 'Dùng thử 14 ngày',
      featured: true as boolean,
    },
    {
      id: 'scale',
      href: '/contact?topic=sales',
      name: 'Doanh nghiệp',
      monthly: 149000,
      yearly: 119000,
      blurb: 'Cho hộ kinh doanh và cửa hàng nhiều nhân viên.',
      features: ['Mọi tính năng gói Thường xuyên', 'Quy trình duyệt chi nhiều cấp', 'Đồng bộ kế toán và xuất báo cáo', 'Phân quyền theo vai trò', 'Chuyên viên hỗ trợ riêng'],
      cta: 'Liên hệ kinh doanh',
    },
  ],
}

export const testimonials = {
  eyebrow: 'Khách hàng',
  title: 'Được tin dùng bởi những người quản lý tiền mỗi ngày',
  items: [
    {
      quote: 'Từ ngày dùng MoMo, tôi không còn ghi chép chi tiêu bằng sổ tay. Mỗi lần chuyển khoản xong là thấy ngay trong báo cáo tháng.',
      name: 'Nguyễn Thu Trang',
      role: 'Chủ quán cà phê, Quận 3',
      hue: 262,
    },
    {
      quote: 'Gắn thẻ cho nhân viên mua nguyên liệu, đặt hạn mức riêng. Hết cảnh ứng tiền mặt rồi cuối tháng ngồi đối chiếu hóa đơn.',
      name: 'Trần Quốc Dũng',
      role: 'Quản lý vận hành, chuỗi tiệm bánh',
      hue: 18,
    },
    {
      quote: 'Chuyển tiền cho nhà cung cấp ở nước ngoài trước đây mất nửa ngày. Giờ tỷ giá hiện sẵn, bấm một lần là xong.',
      name: 'Phạm Mai Hân',
      role: 'Kế toán trưởng, công ty xuất khẩu',
      hue: 152,
    },
    {
      quote: 'Một đêm bị giả mạo tin nhắn, tôi khóa thẻ ngay trong app mất chưa tới mười giây. Sáng hôm sau mở lại bình thường.',
      name: 'Lê Hoài Nam',
      role: 'Chủ cửa hàng thiết bị, TP. Thủ Đức',
      hue: 205,
    },
  ],
}

export const blog = {
  eyebrow: 'Góc tài chính',
  title: 'Ghi chép về quản lý chi tiêu gọn gàng',
  more: { label: 'Đọc thêm bài', href: '/blog' },
}

export const faq = {
  eyebrow: 'Hỏi đáp',
  title: 'Câu hỏi thường gặp',
  items: [
    {
      q: 'MoMo có phải ngân hàng không?',
      a: 'Không. MoMo là tổ chức cung cấp dịch vụ ví điện tử và trung gian thanh toán. Tiền trong ví được giữ tại các ngân hàng liên kết được NHNN cấp phép.',
    },
    {
      q: 'Mất bao lâu để mở ví?',
      a: 'Thường dưới ba phút. Bạn cần số điện thoại chính chủ và CCCD để xác thực.',
    },
    {
      q: 'Chuyển tiền ra ngân hàng khác có mất phí không?',
      a: 'Chuyển tới tài khoản ngân hàng qua NAPAS 247 trong ngày thường miễn phí. Chuyển nhanh 24/7 có thể áp dụng mức phí in sẵn trong biểu phí.',
    },
    {
      q: 'Tôi có thanh toán hóa đơn và trả góp được không?',
      a: 'Có. Điện, nước, internet, học phí, bảo hiểm và trả góp 0% từ hơn 300 đối tác đều thanh toán trực tiếp trong app.',
    },
    {
      q: 'Mất điện thoại thì khóa ví bằng cách nào?',
      a: 'Gọi tổng đài hoặc đăng nhập web để khóa tạm thời. Xác thực lại bằng CCCD để mở lại.',
    },
  ],
}

export const cta = {
  title: 'Mở ví MoMo ngay hôm nay',
  body: 'Miễn phí trọn đời, không cần số dư tối thiểu. Mở xong là dùng được ngay.',
  placeholder: 'Email của bạn',
  button: 'Mở ví miễn phí',
  success: 'Bản demo kết thúc. Không có thông tin nào được lưu.',
}

export const footer = {
  columns: [
    {
      title: 'Sản phẩm',
      links: [
        { label: 'Chuyển tiền', href: '/features#cards' },
        { label: 'Thanh toán hóa đơn', href: '/features#payouts' },
        { label: 'Hóa đơn & thu hộ', href: '/features#invoicing' },
        { label: 'Quản lý chi tiêu', href: '/features#analytics' },
        { label: 'Biểu phí', href: '/pricing' },
      ],
    },
    {
      title: 'Về chúng tôi',
      links: [
        { label: 'Giới thiệu', href: '/company' },
        { label: 'Tuyển dụng', href: '/company#careers' },
        { label: 'Góc tài chính', href: '/blog' },
        { label: 'Liên hệ', href: '/contact' },
      ],
    },
    {
      title: 'Tài khoản',
      links: [
        { label: 'Mở ví', href: '/signup' },
        { label: 'Đăng nhập', href: '/login' },
        { label: 'Máy tính biểu phí', href: '/pricing#calculator' },
        { label: 'So sánh gói', href: '/pricing#compare' },
      ],
    },
  ],
  legal: 'Website Concept Demo · Đề xuất giao diện nâng cấp trình diễn cho MoMo. Đây không phải trang chính thức của MoMo.',
  styleguide: { label: 'Trung tâm trợ giúp', href: '/contact' },
}

export const pricingPage = {
  eyebrow: 'Biểu phí',
  title: 'Biểu phí tính theo mức chi thật của bạn',
  body: 'Gói nào cũng gồm ví chính, thẻ ảo và số dư giữ tại ngân hàng liên kết. Bạn trả cho tính năng, không trả phí ẩn mỗi lần quét mã.',
  calculator: {
    eyebrow: 'Máy tính biểu phí',
    title: 'Xem bạn tiết kiệm được bao nhiêu',
    body: 'Kéo thanh trượt cho khớp với tháng chi tiêu bình thường của bạn. Chúng tôi so MoMo với mức phí ngân hàng truyền thống thường thu cho cùng hoạt động đó.',
    inputs: {
      spend: { label: 'Chi tiêu bằng thẻ mỗi tháng', min: 1000000, max: 250000000, step: 1000000, initial: 42000000 },
      fx: { label: 'Phần giao dịch ngoại tệ', min: 0, max: 100, step: 5, initial: 25 },
      payouts: { label: 'Lần chuyển khoản / tháng', min: 0, max: 500, step: 5, initial: 60 },
      cards: { label: 'Số thẻ đang dùng', min: 1, max: 100, step: 1, initial: 12 },
    },
    bank: { fxRate: 0.03, perTransfer: 25000, perCard: 5000, monthly: 30000 },
    revio: {
      starter: { monthly: 0, fxRate: 0.01, perTransfer: 1000, perCard: 0, maxCards: 3 },
      growth: { monthly: 49000, fxRate: 0.005, perTransfer: 0, perCard: 0, maxCards: Infinity },
      scale: { monthly: 149000, fxRate: 0.0025, perTransfer: 0, perCard: 0, maxCards: Infinity },
    },
    cashbackRate: 0.0075,
    note: 'Chỉ là ước tính. Phí ngân hàng truyền thống lấy mức phổ biến: chênh tỷ giá 3%, 25.000đ mỗi lệnh chuyển, 5.000đ phí thẻ mỗi tháng và 30.000đ phí tài khoản.',
    labels: {
      results: 'Chi phí ước tính mỗi tháng',
      bank: 'Ngân hàng truyền thống',
      revio: 'MoMo',
      save: 'Bạn tiết kiệm',
      perMonth: 'mỗi tháng',
      perYear: 'mỗi năm',
      cashback: 'cộng hoàn tiền',
      recommended: 'Gói đề xuất',
      choose: 'Chọn gói',
    },
  },
  compare: {
    eyebrow: 'So sánh gói',
    title: 'Mọi tính năng, đặt cạnh nhau',
    caption: 'Bảng so sánh tính năng của ba gói Cơ bản, Thường xuyên và Doanh nghiệp',
    feature: 'Tính năng',
    pick: 'Hiện gói',
    included: 'Có',
    notIncluded: 'Không có',
    groups: [
      {
        name: 'Ví và số dư',
        rows: [
          { label: 'Ví chính', values: ['1', '5', 'Không giới hạn'] },
          { label: 'Ngoại tệ giữ được', values: ['VND', '38', '38'] },
          { label: 'Bảo hiểm tiền gửi', values: ['50 triệu', '200 triệu', 'Không giới hạn'], hint: 'Theo quy định tại ngân hàng liên kết' },
          { label: 'Lãi trên số dư', values: [false, '2,1%/năm', '3,4%/năm'] },
        ],
      },
      {
        name: 'Thẻ',
        rows: [
          { label: 'Thẻ ảo', values: ['3', 'Không giới hạn', 'Không giới hạn'] },
          { label: 'Mã VietQR thu hộ', values: ['1', '10', 'Không giới hạn'] },
          { label: 'Hạn mức và chặn nhóm chi tiêu', values: [true, true, true] },
          { label: 'Thẻ dùng một lần', values: [false, true, true] },
          { label: 'Hoàn tiền', values: ['0,5%', '0,75%', '1%'] },
        ],
      },
      {
        name: 'Chuyển tiền và thanh toán',
        rows: [
          { label: 'Chuyển khoản trong ngày', values: ['1.000đ mỗi lệnh', 'Miễn phí', 'Miễn phí'] },
          { label: 'Chuyển tiền quốc tế', values: ['1% phí đổi', '0,5% phí đổi', '0,25% phí đổi'] },
          { label: 'Chuyển hàng loạt', values: [false, true, true] },
          { label: 'Hóa đơn tự động', values: [false, true, true] },
        ],
      },
      {
        name: 'Quản lý tài chính',
        rows: [
          { label: 'Phân tích chi tiêu', values: ['Cơ bản', 'Đầy đủ', 'Đầy đủ + xuất file'] },
          { label: 'Đồng bộ kế toán', values: ['CSV', 'MISA, Fast', 'Tất cả, kể cả SAP'] },
          { label: 'Quy trình duyệt chi', values: [false, false, true] },
          { label: 'Phân quyền và đăng nhập một lần', values: [false, false, true] },
          { label: 'Hỗ trợ', values: ['Chat trong app', 'Chat ưu tiên', 'Chuyên viên riêng'] },
        ],
      },
    ] as { name: string; rows: { label: string; values: (string | boolean)[]; hint?: string }[] }[],
  },
  faq: [
    { q: 'Thanh toán quét mã có mất phí không?', a: 'Không. Quét mã VietQR thanh toán tại cửa hàng và chuyển tiền trong mạng lưới đều miễn phí ở mọi gói.' },
    { q: 'Tôi đổi gói giữa kỳ được không?', a: 'Được, nâng hoặc hạ gói bất kỳ lúc nào trong Cài đặt. Phí được tính theo số ngày còn lại.' },
    { q: 'Có ưu đãi cho hộ kinh doanh mới và tổ chức xã hội không?', a: 'Hộ kinh doanh mới thành lập và tổ chức phi lợi nhuận được dùng gói Thường xuyên với giá Cơ bản trong 12 tháng. Liên hệ kinh doanh để đăng ký.' },
  ],
  faqHeading: { eyebrow: 'Hỏi đáp', title: 'Câu hỏi về biểu phí' },
  cta: {
    title: 'Bắt đầu miễn phí, nâng gói khi thật sự cần',
    body: 'Mở ví trong ba phút. Đổi gói bất kỳ lúc nào, tính theo ngày sử dụng.',
    primary: { label: 'Mở ví miễn phí', href: '/signup' },
    secondary: { label: 'Liên hệ kinh doanh', href: '/contact?topic=sales' },
  },
}

export const featuresPage = {
  eyebrow: 'Tính năng',
  title: 'Mọi khoản tiền đi trong ngày, nằm chung một chỗ',
  body: 'Chuyển tiền, thanh toán hóa đơn, thẻ ảo và báo cáo chi tiêu dùng chung một sổ, nên mỗi đồng được phân loại và ghi nhận ngay lúc vừa chuyển.',
  sections: [
    {
      id: 'cards',
      label: 'Thẻ ảo',
      eyebrow: 'Thẻ thanh toán',
      title: 'Mỗi người, mỗi nhà cung cấp một thẻ riêng',
      body: 'Tạo thẻ ảo trong một lần bấm, thẻ vật lý nhận sau vài ngày. Mỗi thẻ có hạn mức, quy tắc merchant và người phụ trách riêng, nên khoản chi đúng chỗ không cần ứng tiền mặt.',
      points: ['Thẻ ảo không giới hạn ở gói Thường xuyên', 'Hạn mức, nhóm chi tiêu và ngày hết hạn theo từng thẻ', 'Hóa đơn khớp ngay khi vừa thanh toán', 'Khóa thẻ trong app bằng một lần bấm'],
      stat: { value: '4 giây', label: 'từ lúc tạo tới lúc dùng được' },
    },
    {
      id: 'payouts',
      label: 'Chuyển tiền',
      eyebrow: 'Chuyển khoản',
      title: 'Chuyển nhanh mọi lúc, tới hơn 38 ngân hàng',
      body: 'Chuyển khoản NAPAS 247 trong ngày, chuyển nhanh 24/7 và chuyển hàng loạt từ file danh sách, gom lại duyệt một lần.',
      points: ['Chuyển trong ngày miễn phí', 'Hỗ trợ 38 ngân hàng và ví liên kết', 'Chuyển hàng loạt duyệt một lần', 'Trạng thái từng lệnh hiện theo thời gian thực'],
      stat: { value: '0,25%', label: 'phí đổi ngoại tệ ở gói Doanh nghiệp' },
    },
    {
      id: 'invoicing',
      label: 'Hóa đơn',
      eyebrow: 'Thu hộ',
      title: 'Hóa đơn tự nhắc người trả',
      body: 'Gửi hóa đơn có thương hiệu kèm mã VietQR và số tài khoản ngân hàng. MoMo nhắc người trả trễ và tự đối chiếu khi tiền về.',
      points: ['Phát hành hóa đơn dưới một phút', 'VietQR, chuyển khoản và thẻ trên cùng một trang', 'Nhắc hạn tự động theo lịch bạn chọn', 'Hóa đơn đã thu ghi thẳng vào sổ sách'],
      stat: { value: '11 ngày', label: 'rút ngắn thời gian thu tiền trung bình' },
    },
    {
      id: 'analytics',
      label: 'Chi tiêu',
      eyebrow: 'Báo cáo chi tiêu',
      title: 'Biết từng đồng đi đâu, ngay khi vừa chi',
      body: 'Bảng tổng quan chia tiền theo nhóm, nhà cung cấp và hạn mức. Đặt cảnh báo cho từng dòng và xuất báo cáo sang phần mềm kế toán.',
      points: ['Chi tiêu theo ngày, nhóm và nhà cung cấp', 'Hạn mức có cảnh báo khi chạm ngưỡng', 'Nhận diện khoản thanh toán định kỳ', 'Xuất file và đồng bộ kế toán một lần bấm'],
      stat: { value: '4 ngày', label: 'chốt sổ tháng sớm hơn' },
    },
  ],
  mocks: {
    cardHolders: [
      { name: 'Nhóm thiết kế', theme: 'violet' as const, last: '4512', limit: '5.000.000đ' },
      { name: 'Quảng cáo Meta', theme: 'graphite' as const, last: '8830', limit: '12.000.000đ' },
      { name: 'Nguyên liệu bếp', theme: 'pearl' as const, last: '2207', limit: '3.500.000đ' },
    ],
    payouts: [
      { name: 'Nguyễn Văn Hải', country: 'Vietcombank', amount: '2.400.000đ', rail: 'NAPAS 247' },
      { name: 'Trần Thị Mai', country: 'Techcombank', amount: '8.150.000đ', rail: 'NAPAS 247' },
      { name: 'Lê Quốc Bảo', country: 'VPBank', amount: '1.850.000đ', rail: 'Ví MoMo' },
      { name: 'Phạm Thu Hà', country: 'BIDV', amount: '4.900.000đ', rail: 'NAPAS 247' },
    ],
    invoice: {
      number: 'HD-2041',
      client: 'Studio Sông Hồng',
      lines: [
        { item: 'Thiết kế bộ nhận diện', qty: 1, amount: 24000000 },
        { item: 'Thiết kế landing page', qty: 1, amount: 7800000 },
        { item: 'Chỉnh sửa theo góp ý (giờ)', qty: 3, amount: 1000000 },
      ],
      statuses: ['Nháp', 'Đã gửi', 'Đã xem', 'Đã thu'],
    },
    analytics: {
      periods: [
        { id: 'week', label: 'Tuần', total: 1842000, change: '−4,1%', bars: [42, 58, 36, 72, 64, 30, 22], labels: ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'] },
        { id: 'month', label: 'Tháng', total: 8421000, change: '−12,4%', bars: [52, 61, 48, 70, 66, 82, 74, 92, 66, 78, 88, 96], labels: ['1', '', '', '', '', '', '', '', '', '', '', '30'] },
        { id: 'quarter', label: 'Quý', total: 24189000, change: '+3,2%', bars: [68, 74, 80], labels: ['Th10', 'Th11', 'Th12'] },
      ],
      categories: [
        { name: 'Ăn uống', share: 38, color: '#6d55ff' },
        { name: 'Hóa đơn', share: 27, color: '#c58ef0' },
        { name: 'Di chuyển', share: 19, color: '#ff5a36' },
        { name: 'Khác', share: 16, color: '#4ade80' },
      ],
    },
  },
  ui: {
    subnav: 'Các mục tính năng',
    cards: {
      label: 'Ảnh động xem trước: chồng thẻ thanh toán',
      issue: 'Tạo thẻ',
      active: 'Đang dùng',
      limit: 'Hạn mức',
      validFrom: '01/25',
      validThru: '01/30',
      issued: [
        { name: 'Marketing', limit: '8.000.000đ' },
        { name: 'Nhân công thời vụ', limit: '15.000.000đ' },
        { name: 'Công tác', limit: '4.000.000đ' },
        { name: 'Thiết bị', limit: '6.500.000đ' },
      ],
    },
    payouts: {
      label: 'Ảnh động xem trước: một lô chuyển khoản',
      from: 'Số dư VND',
      balance: '48.210.000đ',
      batch: 'Lô trả nhân công',
      pending: 'Chờ duyệt',
      sending: 'Đang chuyển',
      sent: 'Đã tới',
    },
    invoice: {
      label: 'Ảnh động xem trước: hóa đơn từ nháp tới đã thu',
      billTo: 'Người nhận',
      total: 'Tổng cộng',
      due: 'Hạn 30/11',
      replay: 'Xem lại ảnh động hóa đơn',
      paid: 'Đã thu',
    },
    analytics: {
      label: 'Ảnh động xem trước: bảng báo cáo chi tiêu',
      spend: 'Tổng chi tiêu',
      vsPrev: 'so với kỳ trước',
      byCategory: 'Theo nhóm',
      period: 'Kỳ',
    },
  },
  cta: { title: 'Xem thử với số liệu của chính bạn', body: 'Mở ví trong ba phút. Không cần số dư tối thiểu, không phí thường niên.', primary: { label: 'Mở ví miễn phí', href: '/signup' }, secondary: { label: 'Liên hệ kinh doanh', href: '/contact?topic=sales' } },
}

export const company = {
  eyebrow: 'Về MoMo',
  title: 'Chúng tôi làm công cụ tài chính cho người Việt mỗi ngày',
  body: 'MoMo bắt đầu từ năm 2010 với ý tưởng đơn giản: để người Việt thanh toán và chuyển tiền bằng điện thoại thay vì tiền mặt. Đến nay hơn 30 triệu người dùng ví mỗi tháng.',
  story: {
    eyebrow: 'Chặng đường',
    title: 'Từ ví điện thoại tới siêu ứng dụng',
    milestones: [
      { year: '2010', title: 'Ra mắt tại TP.HCM', body: 'Những thử nghiệm đầu tiên về thanh toán di động cho các cửa hàng nhỏ.' },
      { year: '2016', title: 'Bùng nổ thanh toán QR', body: 'Quét mã để trả tiền trở thành thói quen ở quán cà phê, chợ và cửa hàng tiện lợi.' },
      { year: '2019', title: 'Chuyển tiền và hóa đơn', body: 'Chuyển khoản trong ngày, thanh toán điện nước, nạp điện thoại trong cùng một app.' },
      { year: '2022', title: 'Tài chính và đầu tư', body: 'Bảo hiểm, đầu tư trái phiếu, quỹ mở và trả góp 0% từ hơn 300 đối tác.' },
      { year: '2026', title: 'Siêu ứng dụng tài chính', body: 'Hơn 30 triệu người dùng, 4,2 triệu giao dịch mỗi ngày và mạng lưới 38 ngân hàng liên kết.' },
    ],
  },
  stats: [
    { value: 30, suffix: ' triệu', label: 'Người dùng' },
    { value: 140, suffix: '', label: 'Người trong đội ngũ' },
    { value: 4, suffix: '', label: 'Văn phòng' },
    { value: 72, suffix: '', label: 'Điểm NPS' },
  ],
  values: {
    eyebrow: 'Giá trị',
    title: 'Những điều chúng tôi tự đặt cho mình',
    items: [
      { icon: 'shield', title: 'Niềm tin là sản phẩm', body: 'Chúng tôi giữ tiền của người khác. Mọi bản đánh giá bảo mật phải xong trước khi tính năng mới được phát hành.' },
      { icon: 'zap', title: 'Nhanh cũng là một tính năng', body: 'Mở app dưới hai giây, chuyển tiền xong trước ba giây, giao diện không giật trên máy giá rẻ.' },
      { icon: 'eye', title: 'Không phí ẩn', body: 'Khoản phí nào giải thích ngay trên màn hình cũng thấy ngại thì chúng tôi không thu.' },
      { icon: 'users', title: 'Người dùng đầu tiên', body: 'Ai ở đây cũng từng đi chợ, từng bán hàng, từng chuyển tiền về quê. Điều đó thể hiện trong từng nút bấm.' },
    ],
  },
  team: {
    eyebrow: 'Đội ngũ',
    title: 'Những người phía sau MoMo',
    people: [
      { name: 'Nguyễn Văn Thắng', role: 'Đồng sáng lập & Tổng giám đốc' },
      { name: 'Trần Thị Hương Giang', role: 'Đồng sáng lập & Giám đốc công nghệ' },
      { name: 'Lê Minh Quân', role: 'Đồng sáng lập & Giám đốc vận hành' },
      { name: 'Phạm Hoàng Yến', role: 'Trưởng bộ phận rủi ro' },
      { name: 'Vũ Ngọc Anh', role: 'Trưởng bộ phận thiết kế' },
      { name: 'Đặng Quốc Huy', role: 'Trưởng kỹ thuật' },
      { name: 'Bùi Thanh Thảo', role: 'Trưởng tài chính' },
      { name: 'Nguyễn Đức Trí', role: 'Trưởng chăm sóc khách hàng' },
    ],
  },
  careers: {
    eyebrow: 'Tuyển dụng',
    title: 'Vị trí đang mở',
    body: 'Chúng tôi tuyển người tại TP.HCM, Hà Nội và làm từ xa trong khung giờ Việt Nam.',
    departments: ['Tất cả', 'Kỹ thuật', 'Thiết kế', 'Vận hành', 'Pháp chế'],
    roles: [
      { title: 'Kỹ sư backend, hệ thống sổ cái', department: 'Kỹ thuật', location: 'TP.HCM hoặc từ xa', type: 'Toàn thời gian' },
      { title: 'Kỹ sư frontend, ứng dụng ví', department: 'Kỹ thuật', location: 'TP.HCM', type: 'Toàn thời gian' },
      { title: 'Kỹ sư hệ thống thanh toán', department: 'Kỹ thuật', location: 'Hà Nội', type: 'Toàn thời gian' },
      { title: 'Nhà thiết kế sản phẩm', department: 'Thiết kế', location: 'TP.HCM', type: 'Toàn thời gian' },
      { title: 'Chuyên viên phân tích rủi ro', department: 'Vận hành', location: 'TP.HCM', type: 'Toàn thời gian' },
      { title: 'Chuyên viên chăm sóc khách hàng doanh nghiệp', department: 'Vận hành', location: 'Hà Nội', type: 'Toàn thời gian' },
    ],
    applyHref: '/contact?topic=careers',
    empty: { title: 'Hiện chưa có vị trí phù hợp', body: 'Chúng tôi vẫn đọc mọi hồ sơ. Hãy kể bạn muốn làm gì cùng MoMo.' },
  },
}

export type PostBlock = { type: 'p'; text: string } | { type: 'h2'; text: string } | { type: 'quote'; text: string; cite?: string } | { type: 'list'; items: string[] }

export type Post = {
  slug: string
  tag: string
  title: string
  excerpt: string
  date: string
  read: string
  author: { name: string; role: string }
  featured?: boolean
  body: PostBlock[]
}

export const blogPage = {
  eyebrow: 'Góc tài chính',
  title: 'Ghi chép về quản lý chi tiêu gọn gàng',
  body: 'Hướng dẫn dùng ví, tin sản phẩm và thỉnh thoảng vài thú nhận của đội MoMo về chuyện tiền bạc.',
  searchPlaceholder: 'Tìm bài viết',
  empty: { title: 'Không có bài phù hợp', body: 'Thử từ khóa khác hoặc bỏ bộ lọc.' },
  subscribe: { title: 'Mỗi tháng một email', body: 'Bài hay nhất và tin cập nhật sản phẩm. Không spam, huỷ nhận một lần bấm.' },
}

export const posts: Post[] = [
  {
    slug: 'han-muc-the-de-nho',
    tag: 'Hướng dẫn',
    title: 'Đặt hạn mức thẻ sao cho nhân viên thấy hợp lý',
    excerpt: 'Hạn mức hay bị lách khi con số nghe vô căn cứ. Đây là cách chúng tôi khuyên các hộ kinh doanh đặt mức chi.',
    date: '28/10/2026',
    read: '6 phút',
    author: { name: 'Bùi Thanh Thảo', role: 'Trưởng tài chính' },
    featured: true,
    body: [
      { type: 'p', text: 'Chuyện quen thuộc: bạn đưa thẻ cho nhân viên, đặt một con số tròn, chưa tới một tháng đã có người xin duyệt ngoại lệ. Một tuần sau đã thành năm ngoại lệ, và con số hạn mức không còn ý nghĩa gì.' },
      { type: 'p', text: 'Hạn mức chỉ bị lách khi người dùng thấy nó tuỳ tiện. Một hạn mức hợp lý không phải là mức chặt hơn, mà là mức được giải thích rõ hơn.' },
      { type: 'h2', text: '1. Đặt theo mục đích, không theo người' },
      { type: 'p', text: 'Hãy tạo thẻ theo từng mục đích thay vì theo từng nhân viên. Thẻ cho “quảng cáo”, thẻ cho “nguyên liệu”, thẻ cho “công tác” đều có mức trần dễ thấy, và không ai tự ái khi thẻ công tác bị từ chối.' },
      { type: 'h2', text: '2. Lấy quý trước làm mốc' },
      { type: 'p', text: 'Kéo dữ liệu 90 ngày của nhóm chi tiêu đó rồi đặt hạn mức bằng mức cao nhất trong tháng cộng 20%. Đủ cao để tháng bình thường không bao giờ chạm, đủ thấp để hóa đơn bất ngờ được xem lại.' },
      { type: 'quote', text: 'Hạn mức tốt nhất là hạn mức không ai để ý cho tới ngày nó giúp bạn tiết kiệm tiền.', cite: 'Nguyễn Thu Trang, chủ quán cà phê Quận 3' },
      { type: 'h2', text: '3. Để đường xin duyệt thật nhanh' },
      { type: 'p', text: 'Một hạn mức kèm quy trình duyệt hai ngày sẽ dạy nhân viên cách đi đường vòng. Trong app MoMo, yêu cầu duyệt gửi thẳng vào thông báo và chỉ cần một lần bấm.' },
      { type: 'list', items: ['Thẻ theo mục đích, có người phụ trách rõ ràng', 'Hạn mức bằng đỉnh quý trước cộng 20%, rà soát mỗi quý', 'Chặn nhóm chi tiêu không bao giờ nên phát sinh', 'Duyệt ngoại lệ bằng một lần bấm'] },
      { type: 'p', text: 'Làm đúng một quý, các ngoại lệ sẽ thành tín hiệu thay vì tiếng ồn: mỗi ca chỉ ra một khoản ngân sách thật sự cần tăng.' },
    ],
  },
  {
    slug: 'quy-trinh-duyet-chi',
    tag: 'Sản phẩm',
    title: 'Ra mắt quy trình duyệt chi cho gói Doanh nghiệp',
    excerpt: 'Duyệt nhiều bước cho thẻ, chuyển khoản và hóa đơn, theo số tiền, nhóm và nhà cung cấp.',
    date: '14/10/2026',
    read: '3 phút',
    author: { name: 'Đặng Quốc Huy', role: 'Trưởng kỹ thuật' },
    body: [
      { type: 'p', text: 'Từ hôm nay, hộ kinh doanh dùng gói Doanh nghiệp có thể đưa yêu cầu tạo thẻ, chuyển khoản và hóa đơn qua chuỗi duyệt dựng từ vài quy tắc đơn giản.' },
      { type: 'h2', text: 'Quy tắc, không phải biểu mẫu' },
      { type: 'p', text: 'Đặt một lần quy tắc như “chuyển khoản trên 10 triệu cần kế toán trưởng duyệt”, mọi yêu cầu khớp điều kiện sẽ tự theo quy tắc đó. Người duyệt xử lý ngay trong thông báo hoặc email.' },
      { type: 'list', items: ['Chuỗi duyệt theo số tiền, nhóm, nhà cung cấp và loại tiền', 'Duyệt song song hoặc lần lượt', 'Lưu vết đầy đủ và xuất kèm từng giao dịch'] },
    ],
  },
  {
    slug: 'chot-so-cuoi-thang',
    tag: 'Tài chính',
    title: 'Danh sách chốt sổ cuối tháng cho tiệm dưới 10 người',
    excerpt: 'Mười hai bước ngắn mà các tiệm chốt sổ nhanh nhất đang làm, theo đúng thứ tự.',
    date: '30/09/2026',
    read: '8 phút',
    author: { name: 'Bùi Thanh Thảo', role: 'Trưởng tài chính' },
    body: [
      { type: 'p', text: 'Tiệm nhỏ không cần bảng tính 40 trang. Cần một danh sách ngắn làm đúng thứ tự mỗi tháng.' },
      { type: 'list', items: ['Chốt nhóm chi tiêu bằng thẻ', 'Truy hóa đơn còn thiếu', 'Đối chiếu sao kê ngân hàng và ví', 'Rà khoản chi chờ phân bổ', 'Ghi lương', 'So lãi lỗ với ngân sách'] },
      { type: 'p', text: 'Khi hóa đơn đã khớp ngay lúc thanh toán, ba bước đầu gần như biến mất.' },
    ],
  },
  {
    slug: 'chuyen-tien-it-mat-ty-gia',
    tag: 'Hướng dẫn',
    title: 'Trả tiền cho nhà cung cấp nước ngoài mà không mất 3% tỷ giá',
    excerpt: 'Phần chênh tỷ giá ẩn nằm ở đâu và cách thanh toán nội địa tránh được nó.',
    date: '12/09/2026',
    read: '5 phút',
    author: { name: 'Phạm Hoàng Yến', role: 'Trưởng bộ phận rủi ro' },
    body: [
      { type: 'p', text: 'Một lệnh chuyển quốc tế “miễn phí” thường tốn 2–4% ở tỷ giá quy đổi. Với hộ kinh doanh nhập hàng đều đặn, đó là khoản tiền thật.' },
      { type: 'h2', text: 'Tỷ giá hiện trước khi chuyển' },
      { type: 'p', text: 'Trong app MoMo, số tiền cuối cùng và phần chênh tỷ giá hiện rõ trước khi bấm xác nhận. Chuyển hàng loạt cũng áp dụng cùng một tỷ giá cho cả lô.' },
    ],
  },
  {
    slug: 'bao-mat-tai-momo',
    tag: 'Bảo mật',
    title: 'Chúng tôi giữ tiền của bạn an toàn thế nào',
    excerpt: 'Ngân hàng liên kết, mã hóa, xác thực hai lớp và đội trực rủi ro lúc 3 giờ sáng.',
    date: '21/08/2026',
    read: '4 phút',
    author: { name: 'Trần Thị Hương Giang', role: 'Đồng sáng lập & Giám đốc công nghệ' },
    body: [
      { type: 'p', text: 'Tiền trong ví nằm tại các ngân hàng liên kết được NHNN cấp phép. Số thẻ và thông tin thanh toán được mã hóa theo token, không lưu dạng thô trên máy chủ ứng dụng.' },
      { type: 'p', text: 'Mỗi lần đăng nhập trên thiết bị mới đều cần xác thực bổ sung, và đội rủi ro theo dõi giao dịch lạ suốt ngày đêm.' },
    ],
  },
  {
    slug: 'vong-tai-tro-moi',
    tag: 'Công ty',
    title: 'Vòng gọi vốn mới và những gì chúng tôi làm tiếp',
    excerpt: 'Thêm nguồn lực, vẫn một mục tiêu: công cụ tài chính đủ tốt cho cả hộ kinh doanh nhỏ nhất.',
    date: '09/07/2026',
    read: '3 phút',
    author: { name: 'Nguyễn Văn Thắng', role: 'Đồng sáng lập & Tổng giám đốc' },
    body: [
      { type: 'p', text: 'Chúng tôi vừa gọi vốn vòng mới để đưa hóa đơn, chuyển khoản và kế toán về chung một hệ thống với ví và thẻ.' },
      { type: 'p', text: 'Cảm ơn hơn 30 triệu người dùng đã tin tay giao tiền cho chúng tôi. Đội ngũ đang tuyển, xem trang tuyển dụng.' },
    ],
  },
]

export const contact = {
  eyebrow: 'Liên hệ',
  title: 'Nói chuyện với người thật ở MoMo',
  body: 'Thắc mắc về biểu phí, cần chuyển dữ liệu hay muốn ứng tuyển? Gửi lời nhắn, chúng tôi trả lời trong một ngày làm việc.',
  topics: [
    { value: 'sales', label: 'Kinh doanh và biểu phí' },
    { value: 'support', label: 'Hỗ trợ tài khoản' },
    { value: 'partnerships', label: 'Hợp tác' },
    { value: 'careers', label: 'Tuyển dụng' },
    { value: 'press', label: 'Báo chí' },
  ],
  channels: [
    { icon: 'mail', title: 'Email', body: 'hotro@momo.demo.vn', href: 'mailto:hotro@momo.demo.vn' },
    { icon: 'message', title: 'Chat trực tuyến', body: 'Thứ Hai – Thứ Sáu, 8:00–20:00', href: '/contact#form' },
    { icon: 'map', title: 'Văn phòng', body: 'Số 6 Nguyễn Chí Thanh, Đống Đa, Hà Nội', href: '/company' },
  ],
  form: {
    name: 'Họ và tên',
    email: 'Email',
    company: 'Cửa hàng / công ty',
    topic: 'Bạn cần hỗ trợ việc gì?',
    message: 'Lời nhắn',
    messageHint: 'Ít nhất 20 ký tự.',
    submit: 'Gửi lời nhắn',
    success: { title: 'Bản demo hoàn tất', body: 'Cảm ơn {name}. Lời nhắn đã được kiểm tra hợp lệ nhưng không được lưu hay gửi đi. Mã demo: {ref}.' },
    again: 'Gửi lời nhắn khác',
    footnote: 'Chúng tôi trả lời trong một ngày làm việc. Không gọi mời chào.',
    topicPlaceholder: 'Chọn chủ đề',
  },
  stat: { label: 'Thời gian phản hồi đầu tiên', value: '2 giờ 14 phút', note: 'Tính trên mọi chủ đề, 30 ngày gần nhất' },
}

export const auth = {
  demoNote: 'Màn hình demo: không gửi và không lưu dữ liệu, không tạo tài khoản thật.',
  signup: {
    title: 'Tạo tài khoản MoMo',
    body: 'Miễn phí khi bắt đầu. Mở ví xong là dùng được ngay.',
    submit: 'Tạo tài khoản',
    terms: 'Tôi đồng ý với Điều khoản sử dụng và Chính sách bảo mật.',
    switch: { text: 'Đã có tài khoản?', label: 'Đăng nhập', href: '/login' },
    success: { title: 'Tài khoản demo đã sẵn sàng', body: 'Trong bản thật, hệ thống sẽ tạo tài khoản {email} và gửi liên kết xác thực. Không có gì được gửi đi.' },
  },
  login: {
    title: 'Chào mừng trở lại',
    body: 'Đăng nhập để quản lý ví, thẻ và hóa đơn.',
    submit: 'Đăng nhập',
    remember: 'Giữ đăng nhập trên thiết bị này',
    forgot: 'Quên mật khẩu?',
    forgotSent: 'Demo: liên kết đặt lại mật khẩu sẽ được gửi tới {email}.',
    switch: { text: 'Mới dùng MoMo?', label: 'Tạo tài khoản', href: '/signup' },
    wrongPassword: 'wrong-password',
    error: 'Email và mật khẩu không khớp. (Demo: dùng mật khẩu bất kỳ trừ “wrong-password”.)',
    success: { title: 'Đã đăng nhập (demo)', body: 'Trong bản thật, bạn sẽ được đưa tới trang tổng quan tài khoản.' },
  },
  panel: {
    quote: 'MoMo thay cho hai ngân hàng, một ứng dụng quản lý chi tiêu và cả cuốn sổ tay. Cài đặt xong trong một buổi chiều.',
    name: 'Phạm Mai Hân',
    role: 'Kế toán trưởng, công ty xuất khẩu',
  },
}

export const notFound = {
  code: '404',
  title: 'Trang này đi lạc mất rồi',
  body: 'Trang bạn tìm đã dời đi hoặc chưa từng tồn tại. Còn số dư trong ví vẫn bình thường.',
  links: [
    { label: 'Trang chủ', href: '/' },
    { label: 'Tính năng', href: '/features' },
    { label: 'Biểu phí', href: '/pricing' },
    { label: 'Liên hệ', href: '/contact' },
  ],
}
