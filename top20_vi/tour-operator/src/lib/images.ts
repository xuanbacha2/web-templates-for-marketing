// Mọi hình ảnh trên website đều đi qua bản đồ này để đồng bộ đường dẫn
// và mô tả alt tiếng Việt trên toàn bộ trang.
export const IMAGES = {
  hero: '/images/hero.webp',
  heroFront: '/images/hero-front.webp',
  camel: '/images/camel.webp',
  dunes: '/images/dunes.webp',
  temple: '/images/temple.webp',
  felucca: '/images/felucca.webp',
  balloons: '/images/balloons.webp',
  abuSimbel: '/images/abu-simbel.webp',
  redSea: '/images/red-sea.webp',
  whiteDesert: '/images/white-desert.webp',
  cairo: '/images/cairo.webp',
  dahabiya: '/images/dahabiya.webp',
  philae: '/images/philae.webp',
} as const

export type PhotoKey = keyof typeof IMAGES

/** Mô tả ngắn dùng làm thuộc tính alt cho từng ảnh địa danh Việt Nam. */
export const IMAGE_ALT: Record<PhotoKey, string> = {
  hero: 'Sống Lưng Khủng Long Tà Xùa nổi lên giữa biển mây lúc bình minh',
  heroFront: '',
  camel: 'Lối mòn trekking xuyên rừng nguyên sinh rêu phong ở Măng Đen',
  dunes: 'Đồi cát bay Mũi Né uốn sóng dưới nắng sớm',
  temple: 'Ánh sáng xuyên qua giếng trời vào lòng hang động Phong Nha, Quảng Bình',
  felucca: 'Thuyền nan lướt trên sông giữa núi đá vôi Tràng An, Ninh Bình',
  balloons: 'Biển mây buổi sáng phủ qua đồi thông Cầu Đất, Đà Lạt',
  abuSimbel: 'Thác Liêng Ài đổ trắng xóa giữa đại ngàn Tây Nguyên',
  redSea: 'Làn nước trong xanh quanh đảo Hòn Móng Tay, Phú Quốc',
  whiteDesert: 'Ruộng bậc thang Mù Cang Chải vàng rực mùa lúa chín tháng Chín',
  cairo: 'Đèn lồng thắp sáng dọc các mái ngói rêu phong ở phố cổ Hội An',
  dahabiya: 'Du thuyền gỗ neo đậu giữa làn nước xanh ngọc vịnh Lan Hạ',
  philae: 'Đèo Mã Pí Lèng uốn lượn bên hẻm vực sông Nho Quế, Hà Giang',
}
