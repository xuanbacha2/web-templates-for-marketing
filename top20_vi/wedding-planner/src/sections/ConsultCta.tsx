import { ButtonLink } from '../components/Button'
import { Photo } from '../components/Photo'
import { CONSULTATION } from '../data'

export function ConsultCta() {
  return (
    <section aria-labelledby="cta-title" className="border-t border-line">
      <div className="frame grid md:grid-cols-2">
        <Photo name="studioDesk" alt="Mẫu vải lanh, ruy băng và giấy in thiệp trên bàn làm việc của văn phòng Mùa Yêu" className="min-h-[320px] md:min-h-[520px]" />
        <div className="flex flex-col justify-center gap-6 px-5 py-16 sm:px-10 lg:px-20">
          <h2 id="cta-title" className="display text-[clamp(42px,4.6vw,64px)]">
            Kể cho chúng tôi nghe về ngày vui của hai bạn
          </h2>
          <p className="max-w-md text-[16px] leading-relaxed text-body">{CONSULTATION.body}</p>
          <div className="flex flex-wrap gap-3">
            <ButtonLink to="/consultation" size="lg" className="h-12" arrow>
              Đặt lịch tư vấn
            </ButtonLink>
            <ButtonLink to="/services" variant="outline" size="lg" className="h-12">
              Xem bảng gói dịch vụ
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  )
}
