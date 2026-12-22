import { Mail, RotateCcw, SearchX } from 'lucide-react'
import { motion } from 'motion/react'
import { useState, type ReactNode } from 'react'

import { Accordion } from '../components/Accordion'
import { Badge, type BadgeTone } from '../components/Badge'
import { BookingBar } from '../components/BookingBar'
import { ArrowButton, ArrowLink, Button, IconButton, TextLink, type ButtonSize, type ButtonVariant } from '../components/Button'
import { Calendar, type Range } from '../components/Calendar'
import { Chip } from '../components/Chip'
import { CurrencySwitch } from '../components/CurrencySwitch'
import { DateField, DateRangeField } from '../components/DateField'
import { EmptyState } from '../components/EmptyState'
import { ExperienceCard } from '../components/ExperienceCard'
import { Checkbox, Field, FormMessage, Input, Select, Textarea } from '../components/Field'
import { Frame, FrameTitle } from '../components/Frame'
import { Listbox } from '../components/Listbox'
import { Logo } from '../components/Logo'
import { Modal } from '../components/Modal'
import { Nav, StickyNav } from '../components/Nav'
import { OfferCard } from '../components/OfferCard'
import { Quote } from '../components/Quote'
import { RoomCard } from '../components/RoomCard'
import { Container, SectionHeading } from '../components/Section'
import { Segmented } from '../components/Segmented'
import { Stat } from '../components/Stat'
import { Stepper } from '../components/Stepper'
import { TimeChips } from '../components/TimeChips'
import { useToast } from '../components/Toast'
import { ValleyMap } from '../components/ValleyMap'
import { EXPERIENCES, FAQ, OFFERS, ROOM_TYPES, ROOMS, TESTIMONIALS } from '../content'
import { cx } from '../lib/cx'
import { useDocumentTitle } from '../lib/useDocumentTitle'

// Mirrors @theme in src/styles.css.
const COLORS = [
  { name: 'Nền sương', token: '--color-snow', hex: '#f4f5f3', use: 'Nền trang chính' },
  { name: 'Bề mặt thẻ', token: '--color-surface', hex: '#fbfbfa', use: 'Thẻ, biểu mẫu, popover' },
  { name: 'Sương mờ', token: '--color-frost', hex: '#e6eaec', use: 'Khung ảnh, nền hover' },
  { name: 'Đường kẻ mảnh', token: '--color-line', hex: '#d8dde0', use: 'Đường phân cách' },
  { name: 'Đường kẻ đậm', token: '--color-line-strong', hex: '#b4bdc3', use: 'Ô nhập, chip' },
  { name: 'Chữ chính', token: '--color-ink', hex: '#1d252c', use: 'Nội dung chính, nút đậm' },
  { name: 'Chữ hover', token: '--color-ink-2', hex: '#2e3943', use: 'Trạng thái hover nút đậm' },
  { name: 'Chữ phụ', token: '--color-muted', hex: '#55616b', use: 'Mô tả phụ (đạt AA)' },
  { name: 'Chữ nhạt', token: '--color-faint', hex: '#8a949c', use: 'Gợi ý ô nhập, trang trí' },
  { name: 'Xanh mây', token: '--color-glacier', hex: '#8fa6b5', use: 'Mảng màu nhận diện' },
  { name: 'Xanh hồ đậm', token: '--color-glacier-deep', hex: '#3d5b70', use: 'Nhãn mục, liên kết, viền focus' },
  { name: 'Xanh sương nhạt', token: '--color-glacier-soft', hex: '#e2eaef', use: 'Dải nền nhấn, khoảng chọn ngày' },
  { name: 'Chạng vạng', token: '--color-dusk', hex: '#1f272e', use: 'Khối ẩm thực, chân trang, menu' },
  { name: 'Khói sáng', token: '--color-mist', hex: '#c3ccd2', use: 'Đường kẻ sáng trên nền tối' },
  { name: 'Thành công', token: '--color-success', hex: '#3c6a50', use: 'Thông báo xác nhận' },
  { name: 'Cảnh báo', token: '--color-danger', hex: '#a33f2e', use: 'Báo lỗi, hết phòng' },
  { name: 'Lớp phủ tối', token: '--color-scrim', hex: '#10161b', use: 'Lớp phủ ảnh và hộp thoại' },
]

function luminance(hex: string) {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4)
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}
const contrast = (a: string, b: string) => {
  const [x, y] = [luminance(a), luminance(b)].sort((m, n) => n - m)
  return (x + 0.05) / (y + 0.05)
}

const TYPE = [
  { name: 'Hero', cls: 'font-display-italic text-hero', spec: 'Newsreader nghiêng 600 · clamp(2.6rem → 6.4rem) / 1.04', sample: 'Giữa biển mây' },
  { name: 'Display', cls: 'font-display text-display', spec: 'Newsreader 400 · clamp(2.4rem → 4.5rem) / 1.06', sample: 'Gà nướng cơm lam và phin cà phê sáng' },
  { name: 'Title', cls: 'font-display text-title', spec: 'Newsreader 400 · clamp(1.75rem → 2.6rem) / 1.12', sample: 'Chọn phòng & gói giá' },
  { name: 'Heading', cls: 'font-display text-[26px] leading-tight', spec: 'Newsreader 400 · 26px', sample: 'Bungalow Gỗ Kính Panorama' },
  { name: 'Lead', cls: 'text-[17px] leading-relaxed', spec: 'Be Vietnam Pro 300 · 17px / 1.65', sample: 'Trên đỉnh đồi 800m, mở cửa ra là biển mây và 40 đảo xanh hồ Tà Đùng.' },
  { name: 'Body', cls: 'text-[15px]', spec: 'Be Vietnam Pro 300 · 15–16px / 1.6', sample: 'Nhận phòng từ 14:00, trả phòng trước 12:00.' },
  { name: 'Eyebrow', cls: 'eyebrow', spec: 'Be Vietnam Pro 400 · 13px · chữ hoa · 0.06em', sample: 'Danh mục · Liên hệ · Đặt phòng' },
  { name: 'Caps', cls: 'caps', spec: 'Be Vietnam Pro 400 · 12px · chữ hoa · 0.14em', sample: 'Phòng & Bungalow' },
]

const SPACING = [4, 8, 12, 16, 24, 32, 54, 63, 80, 112]
const RADII = [
  { name: 'xs', value: '2px', use: 'Nút bấm, ô nhập, ảnh' },
  { name: 'sm', value: '4px', use: 'Popover, hộp thoại' },
  { name: 'md', value: '8px', use: 'Khung trượt di động' },
  { name: 'full', value: '9999px', use: 'Chip, bộ đếm, nút icon' },
]
const SHADOWS = [
  { name: 'card', use: 'Thẻ tóm tắt đặt phòng' },
  { name: 'float', use: 'Popover, hộp thoại, thông báo nổi' },
  { name: 'frame', use: 'Khung ảnh mở đầu' },
]
const MOTION = [
  { name: 'rise', token: '--animate-rise', spec: '1400ms ease-out-soft, blur 6px → 0', cls: 'animate-rise' },
  { name: 'fade-up', token: '--animate-fade-up', spec: '700ms ease-out-soft, 14px', cls: 'animate-fade-up' },
  { name: 'drift', token: '--animate-drift', spec: '24s ease-in-out-soft, alternate', cls: 'animate-drift' },
  { name: 'shimmer', token: '--animate-shimmer', spec: '1.4s linear (loading)', cls: 'skeleton' },
]

function Block({ id, title, children, note }: { id: string; title: string; children: ReactNode; note?: ReactNode }) {
  return (
    <section aria-labelledby={id} className="border-t border-line py-14">
      <div className="mb-8 flex flex-col gap-2">
        <h2 id={id} className="font-display text-title">
          {title}
        </h2>
        {note && <p className="max-w-2xl text-[15px] text-muted">{note}</p>}
      </div>
      {children}
    </section>
  )
}

function State({ label, children, dark }: { label: string; children: ReactNode; dark?: boolean }) {
  return (
    <div className="flex flex-col items-start gap-2">
      <span className="caps !text-[10px] text-muted">{label}</span>
      <div className={cx(dark && 'bg-dusk p-3')}>{children}</div>
    </div>
  )
}

const STATES = ['default', 'hover', 'focus', 'pressed', 'disabled', 'loading'] as const

export function Styleguide() {
  useDocumentTitle('Quy chuẩn giao diện')
  const toast = useToast()
  const [replay, setReplay] = useState(0)
  const [modal, setModal] = useState(false)
  const [seg, setSeg] = useState('winter')
  const [range, setRange] = useState<Range>({ from: null, to: null })
  const [single, setSingle] = useState<string | null>(null)
  const [type, setType] = useState<(typeof ROOM_TYPES)[number]['value']>('suite')
  const [guests, setGuests] = useState(2)
  const [time, setTime] = useState<string | null>('19:30')
  const [chip, setChip] = useState(true)

  return (
    <>
      <StickyNav after={0.3} />
      <div className="on-dark bg-dusk text-white">
        <Nav />
      </div>
      <Container className="py-16">
        <p className="caps text-glacier-deep">Hệ thống thiết kế</p>
        <h1 className="mt-4 font-display text-display">Quy chuẩn giao diện Tà Đùng Topview</h1>
        <p className="mt-5 max-w-2xl text-[17px] text-muted">
          Toàn bộ bảng màu, kiểu chữ và thành phần đang chạy trên website mẫu, hiển thị trực tiếp từ component thật.
        </p>

        <Block id="sg-colour" title="Bảng màu" note="Các màu mang chữ đạt chuẩn tương phản WCAG AA trên nền sương. Sắc xanh mây dùng cho mảng nhấn và tiêu đề lớn.">
          <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {COLORS.map((c) => (
              <li key={c.token} className="border border-line bg-surface">
                <div className="h-20 border-b border-line" style={{ background: c.hex }} />
                <div className="p-3">
                  <p className="text-[15px] text-ink">{c.name}</p>
                  <p className="text-sm text-muted tabular-nums">{c.hex}</p>
                  <p className="mt-1 text-xs text-muted">{c.use}</p>
                  <p className="mt-1 text-xs text-muted tabular-nums">{contrast(c.hex, '#f4f5f3').toFixed(1)}:1 on snow</p>
                </div>
              </li>
            ))}
          </ul>
        </Block>

        <Block id="sg-type" title="Kiểu chữ" note="Newsreader cho tiêu đề hiển thị, Be Vietnam Pro kết hợp Outfit cho giao diện và nội dung tiếng Việt sắc nét.">
          <ul className="grid gap-8">
            {TYPE.map((t) => (
              <li key={t.name} className="grid gap-2 md:grid-cols-[200px_1fr] md:items-baseline">
                <div>
                  <p className="text-[15px] text-ink">{t.name}</p>
                  <p className="text-xs text-muted">{t.spec}</p>
                </div>
                <p className={cx(t.cls, 'min-w-0 break-words')}>{t.sample}</p>
              </li>
            ))}
          </ul>
        </Block>

        <Block id="sg-space" title="Khoảng cách, bo góc & đổ bóng" note="Các nhịp 54px và 63px giữ đúng khoảng thở cho thanh đặt phòng và khung ảnh mở đầu.">
          <div className="grid gap-12 lg:grid-cols-3">
            <ul className="grid gap-2">
              {SPACING.map((s) => (
                <li key={s} className="flex items-center gap-4 text-sm text-muted tabular-nums">
                  <span className="w-12">{s}px</span>
                  <span className="h-3 bg-glacier" style={{ width: s * 2 }} />
                </li>
              ))}
            </ul>
            <ul className="grid grid-cols-2 gap-4">
              {RADII.map((r) => (
                <li key={r.name} className="flex flex-col gap-2">
                  <span className="h-16 border border-line-strong bg-surface" style={{ borderRadius: r.value }} />
                  <span className="text-[15px]">
                    {r.name} · {r.value}
                  </span>
                  <span className="text-xs text-muted">{r.use}</span>
                </li>
              ))}
            </ul>
            <ul className="grid gap-6">
              {SHADOWS.map((s) => (
                <li key={s.name} className="flex items-center gap-5">
                  <span className="size-16 shrink-0 bg-surface" style={{ boxShadow: `var(--shadow-${s.name})` }} />
                  <span>
                    <span className="block text-[15px]">--shadow-{s.name}</span>
                    <span className="text-xs text-muted">{s.use}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </Block>

        <Block id="sg-motion" title="Chuyển động" note="Nhịp thời lượng: nhanh 160ms, chuẩn 280ms, chậm 700ms, mở màn 1400ms. Tự động tắt khi bật chế độ giảm chuyển động.">
          <Button variant="outline" size="sm" icon={<RotateCcw className="size-4" strokeWidth={1.5} />} onClick={() => setReplay((n) => n + 1)}>
            Phát lại
          </Button>
          <ul key={replay} className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {MOTION.map((m) => (
              <li key={m.name} className="border border-line bg-surface p-5">
                <div className="flex h-24 items-center justify-center overflow-hidden bg-frost">
                  <span className={cx('block h-12 w-20 bg-glacier', m.cls)} />
                </div>
                <p className="mt-4 text-[15px]">{m.name}</p>
                <p className="text-xs text-muted">
                  {m.token} · {m.spec}
                </p>
              </li>
            ))}
          </ul>
        </Block>

        <Block id="sg-buttons" title="Nút bấm & liên kết">
          <div className="grid gap-10">
            {(['solid', 'outline', 'ghost', 'light', 'glass'] as ButtonVariant[]).map((v) => (
              <div key={v}>
                <p className="mb-3 text-[15px] capitalize">{v}</p>
                <div className={cx('flex flex-wrap gap-6', (v === 'light' || v === 'glass') && 'on-dark bg-[url(/images/hero.webp)] bg-cover bg-center p-5')}>
                  {STATES.map((s) => (
                    <State key={s} label={s}>
                      <Button variant={v} force={s === 'hover' || s === 'focus' || s === 'pressed' ? s : undefined} disabled={s === 'disabled'} loading={s === 'loading'}>
                        Đặt phòng
                      </Button>
                    </State>
                  ))}
                </div>
              </div>
            ))}
            <div className="flex flex-wrap items-end gap-6">
              {(['sm', 'md', 'lg'] as ButtonSize[]).map((s) => (
                <State key={s} label={`cỡ ${s}`}>
                  <Button size={s}>Đặt bàn</Button>
                </State>
              ))}
            </div>
            <div className="flex flex-wrap items-end gap-8">
              <State label="arrow link">
                <ArrowLink to="/rooms">Tất cả hạng phòng</ArrowLink>
              </State>
              <State label="arrow hover">
                <ArrowLink to="/rooms" force="hover">
                  Tất cả hạng phòng
                </ArrowLink>
              </State>
              <State label="arrow focus">
                <ArrowLink to="/rooms" force="focus">
                  Tất cả hạng phòng
                </ArrowLink>
              </State>
              <State label="arrow loading">
                <ArrowButton loading>Đăng ký</ArrowButton>
              </State>
              <State label="arrow light" dark>
                <ArrowButton tone="light">Đặt phòng</ArrowButton>
              </State>
              <State label="text link">
                <p className="text-[15px]">
                  Nhắn về <TextLink href="mailto:datphong@tadungtopview.demo.vn">datphong@tadungtopview.demo.vn</TextLink>
                </p>
              </State>
              <State label="icon">
                <IconButton aria-label="Gửi email" className="border border-line-strong">
                  <Mail className="size-4" strokeWidth={1.5} />
                </IconButton>
              </State>
              <State label="icon hover">
                <IconButton aria-label="Gửi email, hover" force="hover" className="border border-line-strong">
                  <Mail className="size-4" strokeWidth={1.5} />
                </IconButton>
              </State>
              <State label="icon ink">
                <IconButton aria-label="Gửi email, đậm" tone="ink">
                  <Mail className="size-4" strokeWidth={1.5} />
                </IconButton>
              </State>
              <State label="icon disabled">
                <IconButton aria-label="Gửi email, khóa" disabled className="border border-line-strong">
                  <Mail className="size-4" strokeWidth={1.5} />
                </IconButton>
              </State>
            </div>
          </div>
        </Block>

        <Block id="sg-forms" title="Biểu mẫu nhập liệu" note="Ô nhập đường kẻ mảnh trên nền sáng. Thông báo lỗi luôn đi kèm biểu tượng và chữ rõ ràng.">
          <div className="grid gap-10 md:grid-cols-3">
            <Field label="Mặc định">
              <Input placeholder="Họ và tên" />
            </Field>
            <Field label="Hover">
              <Input placeholder="Họ và tên" force="hover" />
            </Field>
            <Field label="Focus">
              <Input defaultValue="Nguyễn Minh Quân" force="focus" />
            </Field>
            <Field label="Vô hiệu hóa">
              <Input defaultValue="Nguyễn Minh Quân" disabled />
            </Field>
            <Field label="Lỗi nhập" error="Địa chỉ email chưa đúng định dạng.">
              <Input defaultValue="minhquan@" />
            </Field>
            <Field label="Có gợi ý" optional hint="Để tài xế liên hệ khi đón sân bay">
              <Input type="tel" />
            </Field>
            <Field label="Danh sách chọn">
              <Select defaultValue="Đặt bàn Bếp Chú Đông">
                <option>Đặt phòng mới</option>
                <option>Đặt bàn Bếp Chú Đông</option>
              </Select>
            </Field>
            <Field label="Ghi chú dài" className="md:col-span-2">
              <Textarea rows={2} placeholder="Dị ứng món ăn, đặt gà nướng không cay cho bé" />
            </Field>
            <Checkbox label="Tôi đồng ý điều kiện đặt phòng" defaultChecked />
            <Checkbox label="Chưa chọn" />
            <Checkbox label="Kèm báo lỗi" error="Vui lòng đồng ý với điều kiện đặt phòng." />
            <DateRangeField value={range} onChange={setRange} />
            <DateField value={single} onChange={setSingle} />
            <DateField label="Ngày báo lỗi" value={null} onChange={() => {}} error="Bếp Chú Đông tạm nghỉ ngày này." />
            <Stepper label="Số khách" value={guests} min={1} max={6} onChange={setGuests} />
            <div className="md:col-span-2">
              <TimeChips times={['17:30', '18:00', '18:30', '19:00', '19:30']} value={time} onChange={setTime} disabled={(t) => t === '19:30'} />
            </div>
            <div className="flex flex-col gap-3">
              <FormMessage tone="success">Đã giữ bàn. Mã xác nhận BP-4K2P9Q.</FormMessage>
              <FormMessage tone="error">Không thể kết nối tới máy chủ.</FormMessage>
            </div>
          </div>
        </Block>

        <Block id="sg-select" title="Bộ lọc & chọn ngày">
          <div className="grid gap-10 lg:grid-cols-[auto_1fr]">
            <div className="flex flex-col gap-8">
              <div className="flex flex-wrap gap-2">
                <Chip pressed={chip} onClick={() => setChip(!chip)}>
                  Đang chọn (bật/tắt)
                </Chip>
                <Chip pressed={false}>Mặc định</Chip>
                <Chip pressed={false} force="hover">
                  Hover
                </Chip>
                <Chip pressed={false} force="focus">
                  Focus
                </Chip>
                <Chip pressed={false} disabled>
                  Khóa
                </Chip>
              </div>
              <Segmented
                label="Mùa trải nghiệm"
                value={seg}
                onChange={setSeg}
                options={[
                  { value: 'winter', label: 'Mùa khô' },
                  { value: 'summer', label: 'Mùa mưa' },
                  { value: 'all', label: 'Quanh năm' },
                ]}
              />
              <CurrencySwitch tone="ink" />
              <div className="w-64 bg-surface shadow-[var(--shadow-float)]">
                <Listbox label="Loại phòng" options={ROOM_TYPES} value={type} onChange={setType} />
              </div>
              <div className="flex flex-wrap gap-2">
                {(['neutral', 'glacier', 'success', 'danger'] as BadgeTone[]).map((t) => (
                  <Badge key={t} tone={t}>
                    {t}
                  </Badge>
                ))}
                <span className="bg-dusk p-1">
                  <Badge tone="glass">glass</Badge>
                </span>
              </div>
            </div>
            <div className="max-w-[680px] border border-line bg-surface p-6">
              <Calendar mode="range" value={range} onChange={setRange} isDisabled={(iso) => iso.endsWith('-25')} />
            </div>
          </div>
        </Block>

        <Block id="sg-bar" title="Khung ảnh, thanh điều hướng & thanh đặt phòng" note="Điểm nhấn giao diện: khung ảnh lồng hai lớp, thanh điều hướng đường kẻ mảnh và thanh đặt phòng kính mờ.">
          <Frame image="hero" height="page" position="50% 22%" zoom={1.2} origin="50% 40%">
            <Nav />
            <div className="flex flex-1 flex-col items-center px-4 pt-10">
              <FrameTitle as="h2" lines={['Khung cảnh hồ Tà Đùng']} className="!text-[clamp(2.2rem,1rem+3.6vw,4.4rem)]" />
            </div>
            <BookingBar className="mx-3 mb-3 md:mx-[54px] md:mb-[43px]" />
          </Frame>
          <div className="mt-6 flex flex-wrap items-center gap-8">
            <Logo />
            <Logo full />
          </div>
        </Block>

        <Block id="sg-cards" title="Thẻ nội dung">
          <div className="grid gap-10 md:grid-cols-3">
            <RoomCard room={ROOMS[1]} ratio="4/3" />
            <ExperienceCard item={EXPERIENCES[0]} />
            <OfferCard offer={OFFERS[1]} />
          </div>
          <div className="mt-14 grid gap-10 md:grid-cols-[1fr_1fr]">
            <div className="grid grid-cols-2 gap-6">
              <Stat value="800 m" label="độ cao trên mực nước biển" />
              <Stat value="40+" label="đảo xanh hồ Tà Đùng" />
            </div>
            <Quote {...TESTIMONIALS[1]} size="md" />
          </div>
          <div className="mt-14 grid gap-10 md:grid-cols-2">
            <SectionHeading eyebrow="Nhãn mục" title="Tiêu đề khối nội dung" intro="Đoạn dẫn ngắn gọn dưới tiêu đề chính." />
            <Accordion items={FAQ.slice(0, 3)} />
          </div>
          <div className="mt-14 grid gap-10 md:grid-cols-2">
            <EmptyState icon={<SearchX className="size-6" strokeWidth={1.5} />} title="Trạng thái trống" action={<Button variant="outline">Xóa bộ lọc</Button>}>
              Hiển thị khi bộ lọc hoặc danh sách chưa có kết quả phù hợp.
            </EmptyState>
            <div className="grid gap-3" aria-label="Trạng thái đang tải">
              <p className="caps text-muted">Khung chờ tải dữ liệu</p>
              <div className="skeleton h-40" />
              <div className="skeleton h-6 w-2/3" />
              <div className="skeleton h-6 w-1/2" />
            </div>
          </div>
          <ValleyMap className="mt-14 max-w-xl" />
        </Block>

        <Block id="sg-overlays" title="Hộp thoại & thông báo nổi" note="Hộp thoại giữ tiêu điểm Tab bên trong, đóng bằng phím Esc hoặc bấm nền mờ.">
          <div className="flex flex-wrap gap-4">
            <Button onClick={() => setModal(true)}>Mở hộp thoại mẫu</Button>
            <Button variant="outline" onClick={() => toast('Thông báo nổi: hiển thị gọn trong 3 giây')}>
              Hiện thông báo nổi
            </Button>
          </div>
          <Modal open={modal} onClose={() => setModal(false)} title="Hủy lịch đặt này?" description="Bungalow Gỗ Kính Panorama, 12 – 15 Th2">
            <p className="text-[15px] text-muted">Lịch này được hủy miễn phí. Nhà sẽ gửi email xác nhận hủy cho bạn.</p>
            <div className="mt-6 flex justify-end gap-3">
              <Button variant="ghost" onClick={() => setModal(false)}>
                Giữ lại lịch
              </Button>
              <Button onClick={() => setModal(false)}>Xác nhận hủy</Button>
            </div>
          </Modal>
          <motion.div className="mt-8 inline-flex rounded-full bg-ink px-5 py-2.5 text-sm text-white shadow-[var(--shadow-float)]">Mẫu thông báo nổi</motion.div>
        </Block>
      </Container>
    </>
  )
}
