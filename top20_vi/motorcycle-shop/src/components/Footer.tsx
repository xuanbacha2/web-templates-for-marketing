import { Link } from 'react-router'

import { DEALERS, SITE } from '../data'
import { LogoMark } from './art/Logo'
import { NewsletterForm } from './NewsletterForm'

const COLUMNS = [
  {
    title: 'Showroom',
    links: [
      { to: '/models', label: 'Tất cả dòng xe' },
      { to: '/gear', label: 'Phụ kiện & bảo hộ' },
      { to: '/cart', label: 'Giỏ hàng' },
      { to: '/account', label: 'Đơn hàng & Garage' },
    ],
  },
  {
    title: 'Dịch vụ',
    links: [
      { to: '/test-ride', label: 'Đăng ký lái thử' },
      { to: '/services', label: 'Đặt lịch bảo dưỡng' },
      { to: '/experience', label: 'Học viện & Tour phượt' },
    ],
  },
  {
    title: 'Phân khúc',
    links: [
      { to: '/models?category=SuperSport', label: 'SuperSport' },
      { to: '/models?category=Naked', label: 'Naked & Street' },
      { to: '/models?category=Adventure', label: 'Adventure' },
      { to: '/models?category=Cruiser', label: 'Cruiser DCT' },
    ],
  },
]

export function Footer() {
  return (
    <footer className="on-dark mt-16 bg-ink text-white">
      <div className="container-page grid gap-12 py-14 lg:grid-cols-[1.3fr_2fr]">
        <div className="flex flex-col gap-5">
          <div className="flex items-center gap-3">
            <LogoMark className="h-9 w-12" />
            <span className="text-xl font-semibold tracking-tight">{SITE.name}</span>
          </div>
          <p className="inline-flex w-fit items-center rounded-full border border-white/15 bg-white/8 px-3.5 py-1 text-xs font-medium text-white/90">
            Website Concept Demo · Đề xuất giao diện showroom Moto &amp; BigBike trình diễn cho Honda Việt Nam
          </p>
          <p className="max-w-sm text-white/75">Phân phối chính hãng mô tô phân khối lớn, phụ kiện bảo hộ đạt chuẩn châu Âu và xưởng dịch vụ DreamWing trên toàn quốc.</p>
          <NewsletterForm id="footer-newsletter" />
        </div>
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
          {COLUMNS.map((c) => (
            <div key={c.title}>
              <h2 className="mb-3 text-[15px] text-white/60">{c.title}</h2>
              <ul className="flex flex-col">
                {c.links.map((l) => (
                  <li key={l.to}>
                    <Link to={l.to} className="inline-flex min-h-10 min-w-10 items-center text-[15px] hover:text-[#ff8a90]">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div>
            <h2 className="mb-3 text-[15px] text-white/60">Honda DreamWing</h2>
            <ul className="flex flex-col gap-2 text-[15px] text-white/85">
              {DEALERS.map((d) => (
                <li key={d.id}>{d.city}</li>
              ))}
              <li>
                <a href={`mailto:${SITE.email}`} className="inline-flex min-h-10 items-center break-all hover:text-[#ff8a90]">
                  {SITE.email}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div className="container-page flex flex-col gap-2 border-t border-white/10 py-6 text-sm text-white/60 sm:flex-row sm:justify-between">
        <p>© {new Date().getFullYear()} {SITE.name}. Website Concept Demo — không phát sinh giao dịch thanh toán thật.</p>
        <p>Giá bán lẻ đề xuất đã bao gồm VAT 8%, chưa gồm lệ phí trước bạ và biển số.</p>
      </div>
    </footer>
  )
}
