// Các quỹ thiện nguyện đồng hành có suất BIB đảm bảo. Dùng chung với Worker.
export type Cause = 'health' | 'children' | 'environment' | 'community' | 'animals'

export type Charity = {
  id: string
  name: string
  cause: Cause
  blurb: string
  places: number
  left: number
  minPledge: number
  raised: number
}

export const CAUSES: { id: Cause | 'all'; label: string }[] = [
  { id: 'all', label: 'Tất cả lĩnh vực' },
  { id: 'health', label: 'Sức khỏe' },
  { id: 'children', label: 'Trẻ em' },
  { id: 'environment', label: 'Môi trường' },
  { id: 'community', label: 'Cộng đồng' },
  { id: 'animals', label: 'Động vật' },
]

export const CHARITIES: Charity[] = [
  { id: 'nhip-tim-viet', name: 'Quỹ Nhịp Tim Trẻ Thơ TP.HCM', cause: 'health', blurb: 'Tài trợ chi phí phẫu thuật tim bẩm sinh cho bệnh nhi có hoàn cảnh khó khăn tại khu vực phía Nam.', places: 120, left: 34, minPledge: 5000000, raised: 1850000000 },
  { id: 'nu-cuoi-nhi', name: 'Học Bổng Chạm Ước Mơ', cause: 'children', blurb: 'Cấp học bổng dài hạn, xe đạp và dụng cụ học tập cho học sinh vùng ven Cần Giờ và Củ Chi.', places: 90, left: 12, minPledge: 4000000, raised: 1240000000 },
  { id: 'song-sai-gon-xanh', name: 'Sài Gòn Xanh – Sạch Bờ Kênh', cause: 'environment', blurb: 'Tổ chức đội tình nguyện thu gom rác nhựa, trồng cây ngập mặn và phục hồi mảng xanh dọc sông Sài Gòn.', places: 60, left: 27, minPledge: 3000000, raised: 620000000 },
  { id: 'bep-com-0-dong', name: 'Bếp Ăn Nghĩa Tình Bệnh Viện', cause: 'community', blurb: 'Duy trì 1.500 suất cơm nóng mỗi ngày cho bệnh nhân và người nhà đang điều trị dài ngày tại Quận 1 và Quận 5.', places: 80, left: 0, minPledge: 3500000, raised: 980000000 },
  { id: 'suc-khoe-tinh-than', name: 'Đường Dây Nóng Tâm Lý Trẻ', cause: 'health', blurb: 'Cung cấp phiên tham vấn tâm lý miễn phí và nhóm hỗ trợ cộng đồng cho sinh viên, người đi làm trẻ.', places: 100, left: 41, minPledge: 3500000, raised: 890000000 },
  { id: 'tram-cuu-ho-thu-cung', name: 'Trạm Cứu Hộ Chó Mèo Sài Gòn', cause: 'animals', blurb: 'Cứu hộ, chữa trị thú y, triệt sản nhân đạo và tìm chủ mới cho thú cưng bị bỏ rơi tại TP.HCM.', places: 40, left: 9, minPledge: 2500000, raised: 380000000 },
  { id: 'the-thao-hoc-duong', name: 'Giày Chạy Cho Em', cause: 'children', blurb: 'Trang bị giày chạy bộ và mở lớp điền kinh ngoại khóa miễn phí cho thiếu nhi tại các mái ấm TP. Thủ Đức.', places: 70, left: 22, minPledge: 3000000, raised: 540000000 },
  { id: 'rung-ngap-man', name: 'Bảo Tồn Rừng Sác Cần Giờ', cause: 'environment', blurb: 'Trồng mới rừng đước chắn sóng và bảo vệ hệ sinh thái chim di cư tại khu dự trữ sinh quyển Cần Giờ.', places: 50, left: 18, minPledge: 3000000, raised: 470000000 },
]

export const findCharity = (id: unknown) => CHARITIES.find((c) => c.id === id)
