import { ButtonLink } from '../components/Button'
import { Frame, FrameTitle } from '../components/Frame'
import { Nav } from '../components/Nav'
import { useDocumentTitle } from '../lib/useDocumentTitle'

export function NotFound() {
  useDocumentTitle('Không tìm thấy trang')
  return (
    <Frame image="hike" height="page" position="50% 40%" dim={0.3}>
      <Nav />
      <div className="flex flex-1 flex-col items-center justify-center px-5 pb-16 text-center text-white">
        <p className="caps mb-6 text-white/85">Lỗi 404</p>
        <FrameTitle lines={['Lạc giữa biển mây']} className="!text-[clamp(2.6rem,1.2rem+4.6vw,5.6rem)]" />
        <p className="mt-6 max-w-md text-[17px] text-white/90">Đường dẫn bạn vừa mở không còn tồn tại. Lối quay lại đồi Đắk Som ở ngay bên dưới.</p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <ButtonLink to="/" variant="light">
            Về trang chủ
          </ButtonLink>
          <ButtonLink to="/rooms" variant="glass">
            Xem phòng & bungalow
          </ButtonLink>
        </div>
      </div>
    </Frame>
  )
}
