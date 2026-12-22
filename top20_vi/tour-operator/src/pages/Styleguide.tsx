import { ArrowRight, Heart, Mail, RotateCcw, Search } from 'lucide-react'
import { useState, type ReactNode } from 'react'

import { Accordion } from '../components/Accordion'
import { Badge, Chip, type BadgeTone } from '../components/Badge'
import { ArrowCircleLink, Button, IconButton, type ButtonVariant } from '../components/Button'
import { Counter } from '../components/Counter'
import { DestinationCard } from '../components/DestinationCard'
import { EmptyState } from '../components/EmptyState'
import { FeatureCard } from '../components/FeatureCard'
import { Checkbox, Field, FormMessage, Input, Select, Textarea } from '../components/Field'
import { Logo } from '../components/Logo'
import { Modal } from '../components/Modal'
import { NewsletterForm } from '../components/NewsletterForm'
import { PageHero } from '../components/PageHero'
import { ReviewCard } from '../components/ReviewCard'
import { SectionHeading } from '../components/SectionHeading'
import { Segmented } from '../components/Segmented'
import { Stat } from '../components/Stat'
import { StarInput, Stars } from '../components/Stars'
import { Steps } from '../components/Steps'
import { useToast } from '../components/Toast'
import { TourCard, TourCardSkeleton } from '../components/TourCard'
import { DESTINATIONS, REVIEWS, TOURS } from '../data'
import { cx } from '../lib/cx'
import { useDocumentTitle } from '../lib/useDocumentTitle'

const COLORS = [
  { name: 'Giấy ấm (Paper)', token: '--color-paper', hex: '#f7f5f1', use: 'Nền trang chính' },
  { name: 'Bề mặt (Surface)', token: '--color-surface', hex: '#ffffff', use: 'Thẻ, ô nhập liệu' },
  { name: 'Cát (Sand)', token: '--color-sand', hex: '#efe9e0', use: 'Nền hover, khung ảnh' },
  { name: 'Đường mảnh (Line)', token: '--color-line', hex: '#e4ded4', use: 'Đường kẻ phân tách' },
  { name: 'Viền đậm', token: '--color-line-strong', hex: '#cfc7ba', use: 'Viền ô điều khiển' },
  { name: 'Mực đậm (Ink)', token: '--color-ink', hex: '#36425e', use: 'Tiêu đề, chữ nhấn mạnh' },
  { name: 'Mực đậm 2', token: '--color-ink-2', hex: '#2a344b', use: 'Trạng thái nhấn và hover' },
  { name: 'Nội dung (Body)', token: '--color-body', hex: '#586073', use: 'Chữ đoạn văn (đạt AA trên nền giấy)' },
  { name: 'Mờ (Faint)', token: '--color-faint', hex: '#8a909d', use: 'Placeholder, chữ cuộn chưa hiện' },
  { name: 'Thương hiệu (Brand)', token: '--color-brand', hex: '#3e5b93', use: 'Nút Đặt tour, viền focus, liên kết' },
  { name: 'Thương hiệu 2', token: '--color-brand-2', hex: '#324c7d', use: 'Trạng thái hover thương hiệu' },
  { name: 'Thương hiệu nhạt', token: '--color-brand-soft', hex: '#e3e9f4', use: 'Hàng đang chọn, huy hiệu' },
  { name: 'Cam đào (Peach)', token: '--color-peach', hex: '#fde3c6', use: 'Dải nổi bật, ảnh đại diện' },
  { name: 'Cam đào 2', token: '--color-peach-2', hex: '#f6cfa4', use: 'Hover cam đào, bôi đen chữ' },
  { name: 'Xám đá (Slate)', token: '--color-slate', hex: '#46536d', use: 'Khối chân trang' },
  { name: 'Nắng (Sun)', token: '--color-sun', hex: '#e39a52', use: 'Sao đánh giá, biểu đồ mùa đẹp' },
  { name: 'Thành công', token: '--color-success', hex: '#2f6b4f', use: 'Xác nhận, còn chỗ' },
  { name: 'Cảnh báo', token: '--color-danger', hex: '#b23b2e', use: 'Báo lỗi, tim đã lưu' },
  { name: 'Lớp phủ tối', token: '--color-scrim', hex: '#1d1a16', use: 'Nền hộp thoại, phủ bóng ảnh' },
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
  { label: 'Chữ Hero', spec: 'Bricolage 800, 14.2vw, -0.04em', cls: 'display text-[clamp(3.6rem,9vw,7.5rem)] leading-[0.86] tracking-[-0.04em]', sample: 'TÀ XÙA' },
  { label: 'Display XL', spec: 'Bricolage 800, clamp(48px → 90px)', cls: 'display text-[clamp(3rem,1.6rem+4.4vw,5.6rem)]', sample: 'Đi hết Việt Nam' },
  { label: 'Display L', spec: 'Bricolage 800, clamp(38px → 64px)', cls: 'display text-[clamp(2.4rem,1.5rem+2.8vw,4rem)]', sample: 'Vì sao nên trekking tại Việt Nam?' },
  { label: 'Display M', spec: 'Bricolage 800, clamp(30px → 44px)', cls: 'display text-[clamp(1.9rem,1.4rem+1.6vw,2.75rem)]', sample: 'Các đợt sắp mở' },
  { label: 'Thông số', spec: 'Be Vietnam Pro 400, clamp(34px → 51px)', cls: 'font-sans text-[clamp(2.1rem,1.4rem+1.8vw,3.2rem)] leading-none tracking-[-0.02em]', sample: '12.400+' },
  { label: 'Tiêu đề thẻ', spec: 'Be Vietnam Pro 600, 18px', cls: 'font-sans text-[18px] font-semibold', sample: 'Tràng An & Du Thuyền Gỗ Vịnh Lan Hạ' },
  { label: 'Đoạn văn', spec: 'Be Vietnam Pro 400, 15px / 1.65', cls: 'text-[15px] leading-relaxed text-body', sample: 'Tổng cung 14 km đi bộ ở độ cao 1.800–2.400 m, tỷ lệ 1 porter hỗ trợ 3 khách.' },
  { label: 'Chữ nhỏ', spec: 'Be Vietnam Pro 400–500, 13px', cls: 'text-[13px] text-body', sample: 'Tối đa 12 · 4,9 (612)' },
  { label: 'Nhãn mục', spec: 'Be Vietnam Pro 600, 12px, +0.08em caps', cls: 'eyebrow text-ink', sample: 'Đi chậm, chạm sâu' },
]

const SPACING = [4, 8, 12, 16, 20, 24, 32, 48, 64, 96, 128]
const RADII = [
  { name: 'xs', v: '6px' },
  { name: 'sm', v: '10px' },
  { name: 'md', v: '14px' },
  { name: 'lg', v: '20px' },
  { name: 'pill', v: '999px' },
]
const SHADOWS = [
  { name: 'card', v: 'var(--shadow-card)' },
  { name: 'lift', v: 'var(--shadow-lift)' },
  { name: 'glass', v: 'var(--shadow-glass)' },
]
const MOTION = [
  { name: '--duration-fast', v: '160ms', use: 'Đổi màu, nhấn nút' },
  { name: '--duration-base', v: '320ms', use: 'Nâng thẻ, mũi tên' },
  { name: '--duration-slow', v: '700ms', use: 'Phóng ảnh khi hover' },
  { name: '--ease-out-soft', v: 'cubic-bezier(.22,1,.36,1)', use: 'Mọi hiệu ứng xuất hiện' },
  { name: '--animate-rise', v: 'rise 0.9s', use: 'Hiện khối nội dung' },
  { name: '--animate-drift', v: 'drift 14s alternate', use: 'Ảnh nền Hero' },
  { name: '--animate-shimmer', v: 'shimmer 1.4s', use: 'Khung tải skeleton' },
]

const STATES = ['default', 'hover', 'focus', 'pressed'] as const
const VARIANTS: ButtonVariant[] = ['brand', 'light', 'ink', 'outline', 'ghost', 'glass']

function Block({ id, title, children, note }: { id: string; title: string; children: ReactNode; note?: string }) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className="scroll-mt-6 border-t border-line pt-12">
      <h2 id={`${id}-h`} className="display text-[2rem]">{title}</h2>
      {note && <p className="mt-2 max-w-2xl text-[14px] text-body">{note}</p>}
      <div className="mt-8">{children}</div>
    </section>
  )
}

function Label({ children }: { children: ReactNode }) {
  return <p className="mb-2 text-[12px] font-medium tracking-wide text-body uppercase">{children}</p>
}

export function Styleguide() {
  useDocumentTitle('Hệ thống giao diện')
  const toast = useToast()
  const [replay, setReplay] = useState(0)
  const [modal, setModal] = useState(false)
  const [count, setCount] = useState(2)
  const [stars, setStars] = useState(4)
  const [seg, setSeg] = useState<'a' | 'b'>('a')
  const [chip, setChip] = useState(true)

  const toc = [
    ['colors', 'Bảng màu'],
    ['type', 'Kiểu chữ'],
    ['space', 'Khoảng cách & bo góc'],
    ['motion', 'Chuyển động'],
    ['buttons', 'Nút bấm'],
    ['badges', 'Nhãn & chip lọc'],
    ['forms', 'Biểu mẫu'],
    ['controls', 'Điều khiển'],
    ['cards', 'Thẻ hiển thị'],
    ['feedback', 'Phản hồi'],
  ]

  return (
    <>
      <PageHero photo="philae" size="sm" eyebrow="Hệ thống thiết kế" title="Hệ thống giao diện" lead="Toàn bộ bảng màu, kiểu chữ và thành phần giao diện thực tế đang dùng trên Chân Trời Trekking." crumbs={[{ label: 'Trang chủ', to: '/' }, { label: 'Hệ thống giao diện' }]} />
      <div className="mx-auto mt-12 grid max-w-[1600px] gap-12 px-5 sm:px-8 lg:grid-cols-[200px_1fr] lg:px-12">
        <nav aria-label="Mục lục hệ thống giao diện" className="lg:sticky lg:top-6 lg:self-start">
          <ul className="flex flex-wrap gap-2 lg:flex-col lg:gap-0">
            {toc.map(([id, l]) => (
              <li key={id}>
                <a href={`#${id}`} className="inline-flex min-h-10 items-center rounded-full px-3 text-[14px] text-ink hov:bg-sand lg:rounded-md">{l}</a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex min-w-0 flex-col gap-16">
          <Block id="colors" title="Bảng màu" note="Độ tương phản đo trực tiếp trên nền giấy ấm (#f7f5f1). Màu Faint và Sun không dùng cho chữ nhỏ.">
            <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-5">
              {COLORS.map((c) => (
                <li key={c.token} className="overflow-hidden rounded-[var(--radius-sm)] bg-surface shadow-card">
                  <div className="h-20 border-b border-line" style={{ background: c.hex }} />
                  <div className="p-3 text-[12px]">
                    <p className="text-[14px] font-semibold text-ink">{c.name}</p>
                    <p className="font-mono text-body">{c.hex}</p>
                    <p className="font-mono text-body">{c.token}</p>
                    <p className="mt-1 text-body">{c.use}</p>
                    <p className="mt-1 font-medium text-ink">{contrast(c.hex, '#f7f5f1').toFixed(2)}:1 trên nền giấy</p>
                  </div>
                </li>
              ))}
            </ul>
          </Block>

          <Block id="type" title="Kiểu chữ" note="Bricolage Grotesque (tiêu đề đậm 800) kết hợp Be Vietnam Pro (nội dung 400–700) hỗ trợ đầy đủ dấu tiếng Việt.">
            <div className="flex flex-col divide-y divide-line">
              {TYPE.map((t) => (
                <div key={t.label} className="grid gap-2 py-5 md:grid-cols-[220px_1fr] md:items-baseline">
                  <div>
                    <p className="text-[14px] font-semibold text-ink">{t.label}</p>
                    <p className="text-[12px] text-body">{t.spec}</p>
                  </div>
                  <p className={cx(t.cls, 'min-w-0 break-words text-ink')}>{t.sample}</p>
                </div>
              ))}
            </div>
          </Block>

          <Block id="space" title="Khoảng cách, bo góc & đổ bóng">
            <Label>Khoảng cách (px)</Label>
            <div className="flex flex-wrap items-end gap-4">
              {SPACING.map((s) => (
                <div key={s} className="flex flex-col items-center gap-2">
                  <div className="bg-brand/80" style={{ width: Math.min(s, 128), height: 24 }} />
                  <span className="text-[12px] text-body">{s}</span>
                </div>
              ))}
            </div>
            <Label>
              <span className="mt-10 block">Bo góc</span>
            </Label>
            <div className="flex flex-wrap gap-4">
              {RADII.map((r) => (
                <div key={r.name} className="flex flex-col items-center gap-2">
                  <div className="size-20 border border-line-strong bg-peach" style={{ borderRadius: r.v }} />
                  <span className="text-[12px] text-body">{r.name} · {r.v}</span>
                </div>
              ))}
            </div>
            <Label>
              <span className="mt-10 block">Đổ bóng</span>
            </Label>
            <div className="flex flex-wrap gap-6">
              {SHADOWS.map((s) => (
                <div key={s.name} className={cx('flex h-24 w-40 items-center justify-center rounded-[var(--radius-sm)] text-[13px]', s.name === 'glass' ? 'bg-slate text-white' : 'bg-surface text-ink')} style={{ boxShadow: s.v }}>
                  {s.name}
                </div>
              ))}
            </div>
          </Block>

          <Block id="motion" title="Chuyển động" note="Mọi hiệu ứng tôn trọng tùy chọn giảm chuyển động (prefers-reduced-motion) của hệ điều hành.">
            <ul className="grid gap-2 sm:grid-cols-2">
              {MOTION.map((m) => (
                <li key={m.name} className="flex justify-between gap-3 rounded-[var(--radius-sm)] bg-surface px-4 py-3 text-[13px] shadow-card">
                  <span className="font-mono text-ink">{m.name}</span>
                  <span className="text-right text-body">{m.v} · {m.use}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap items-center gap-6">
              <Button variant="outline" onClick={() => setReplay((r) => r + 1)} icon={<RotateCcw className="size-4" aria-hidden />}>Chạy lại</Button>
              <div key={`rise-${replay}`} className="animate-rise rounded-[var(--radius-sm)] bg-peach px-5 py-4 text-[14px] font-medium text-ink">rise</div>
              <div key={`fade-${replay}`} className="animate-fade-in rounded-[var(--radius-sm)] bg-brand-soft px-5 py-4 text-[14px] font-medium text-ink">fade-in</div>
              <div className="h-14 w-40 overflow-hidden rounded-[var(--radius-sm)]"><div className="size-full animate-drift bg-[url(/images/dunes.webp)] bg-cover" /></div>
              <div className="skeleton h-14 w-40 rounded-[var(--radius-sm)]" />
            </div>
          </Block>

          <Block id="buttons" title="Nút bấm" note="Các trạng thái tương tác được ghim trực tiếp trên thành phần thật.">
            <div className="flex flex-col gap-6">
              {VARIANTS.map((v) => (
                <div key={v} className={cx('rounded-[var(--radius-md)] p-5', v === 'glass' || v === 'light' ? 'bg-[url(/images/hero.webp)] bg-cover bg-center' : 'bg-surface shadow-card')}>
                  <Label><span className={v === 'glass' || v === 'light' ? 'rounded bg-white/90 px-1.5 text-ink' : ''}>{v}</span></Label>
                  <div className="flex flex-wrap items-center gap-3">
                    {STATES.map((s) => (
                      <Button key={s} variant={v} data-force={s === 'default' ? undefined : s}>{s}</Button>
                    ))}
                    <Button variant={v} disabled>disabled</Button>
                    <Button variant={v} loading>loading</Button>
                  </div>
                </div>
              ))}
              <div className="flex flex-wrap items-center gap-6 rounded-[var(--radius-md)] bg-surface p-5 shadow-card">
                <div><Label>Kích thước</Label><div className="flex items-center gap-3"><Button size="sm">Nhỏ</Button><Button>Vừa</Button><Button size="lg" iconRight={<ArrowRight className="size-4" aria-hidden />}>Lớn</Button></div></div>
                <div><Label>Nút biểu tượng</Label><div className="flex items-center gap-3">
                  <IconButton aria-label="Tìm kiếm"><Search className="size-4" aria-hidden /></IconButton>
                  <IconButton aria-label="Tìm kiếm (hover)" data-force="hover"><Search className="size-4" aria-hidden /></IconButton>
                  <IconButton aria-label="Lưu" tone="ink"><Heart className="size-4" aria-hidden /></IconButton>
                  <IconButton aria-label="Email (khóa)" disabled><Mail className="size-4" aria-hidden /></IconButton>
                </div></div>
                <div className="rounded-[var(--radius-sm)] bg-slate p-3"><Label><span className="text-white">Nút mũi tên</span></Label><div className="flex gap-3"><ArrowCircleLink to="/tours" label="Xem cung" /><ArrowCircleLink to="/tours" label="Xem cung (hover)" data-force="hover" /></div></div>
                <div><Label>Logo</Label><Logo /></div>
              </div>
            </div>
          </Block>

          <Block id="badges" title="Nhãn & chip lọc">
            <div className="flex flex-wrap gap-2">
              {(['neutral', 'peach', 'brand', 'ink', 'success', 'danger', 'glass'] as BadgeTone[]).map((t) => <Badge key={t} tone={t} className={t === 'glass' ? 'border border-line' : ''}>{t}</Badge>)}
            </div>
            <div className="mt-6 flex flex-wrap gap-2">
              <Chip active={chip} onClick={() => setChip(!chip)}>Bấm đổi trạng thái</Chip>
              <Chip>Mặc định</Chip>
              <Chip data-force="hover">Hover</Chip>
              <Chip data-force="focus">Focus</Chip>
              <Chip active>Đang chọn</Chip>
              <Chip disabled>Khóa</Chip>
            </div>
          </Block>

          <Block id="forms" title="Biểu mẫu">
            <div className="grid gap-5 rounded-[var(--radius-md)] bg-surface p-6 shadow-card md:grid-cols-2">
              <Field label="Mặc định" hint="Gợi ý nhập liệu nằm dưới ô"><Input placeholder="Nhập nội dung mẫu" /></Field>
              <Field label="Hover"><Input data-force="hover" defaultValue="Trạng thái hover" /></Field>
              <Field label="Focus"><Input data-force="focus" defaultValue="Trạng thái focus" /></Field>
              <Field label="Báo lỗi" error="Nhập địa chỉ email hợp lệ."><Input defaultValue="minhquan@" /></Field>
              <Field label="Vô hiệu hóa"><Input disabled defaultValue="Không thể chỉnh sửa" /></Field>
              <Field label="Tùy chọn" optional><Select defaultValue=""><option value="">Chọn cung đường</option>{TOURS.map((t) => <option key={t.slug}>{t.title}</option>)}</Select></Field>
              <Field label="Ô văn bản nhiều dòng" className="md:col-span-2"><Textarea defaultValue="Ngày dự kiến, thể lực nhóm, chế độ ăn uống…" /></Field>
              <div className="flex flex-col gap-1">
                <Checkbox label="Chưa chọn" />
                <Checkbox label="Đã chọn" defaultChecked />
                <Checkbox label="Báo lỗi" error="Vui lòng xác nhận điều khoản giữ chỗ để tiếp tục." />
                <Checkbox label="Vô hiệu hóa" disabled />
              </div>
              <div className="flex flex-col gap-3">
                <FormMessage tone="success">Đã gửi yêu cầu thành công. Mã tiếp nhận: TV-4K2P9A.</FormMessage>
                <FormMessage tone="error">Không kết nối được tới máy chủ. Kiểm tra mạng rồi thử lại.</FormMessage>
              </div>
            </div>
          </Block>

          <Block id="controls" title="Điều khiển">
            <div className="grid gap-6 md:grid-cols-2">
              <div className="rounded-[var(--radius-md)] bg-surface px-5 py-2 shadow-card"><Counter label="Người lớn" note="Từ 12 tuổi trở lên" value={count} min={1} max={8} onChange={setCount} /></div>
              <div className="flex flex-col gap-4 rounded-[var(--radius-md)] bg-surface p-5 shadow-card">
                <StarInput value={stars} onChange={setStars} />
                <Stars value={4} />
              </div>
              <div className="rounded-[var(--radius-md)] bg-surface p-5 shadow-card"><Steps steps={['Chọn chuyến', 'Thông tin khách', 'Xác nhận']} current={1} /></div>
              <div className="rounded-[var(--radius-md)] bg-surface p-5 shadow-card"><Segmented label="Mẫu chuyển tab" value={seg} onChange={setSeg} options={[{ value: 'a', label: 'Đã yêu cầu (1)' }, { value: 'b', label: 'Đã lưu (3)' }]} /></div>
              <div className="md:col-span-2"><Accordion items={TOURS[0].itinerary.slice(0, 3).map((d, i) => ({ meta: `Ngày ${i + 1}`, title: d.title, body: d.body }))} /></div>
            </div>
          </Block>

          <Block id="cards" title="Thẻ hiển thị">
            <div className="grid gap-x-6 gap-y-10 md:grid-cols-3">
              <div><Label>Thẻ cung đường</Label><TourCard tour={TOURS[1]} /></div>
              <div className="group" data-force="hover"><Label>Thẻ cung đường (hover)</Label><TourCard tour={TOURS[4]} /></div>
              <div><Label>Đang tải</Label><TourCardSkeleton /></div>
              <div><Label>Điểm đến</Label><DestinationCard d={DESTINATIONS[1]} tours={2} /></div>
              <div><Label>Cam kết</Label><FeatureCard index={1} title="Hậu cần rừng bài bản" body="Tỷ lệ 1 porter hỗ trợ 3 khách, lều 2 lớp chống mưa và đồ ăn nấu nóng." /><FeatureCard index={2} data-force="hover" title="Hover" body="Nâng nhẹ 4px với bóng đổ sâu hơn." className="mt-4" /></div>
              <div><Label>Đánh giá</Label><ReviewCard review={REVIEWS[1]} /></div>
            </div>
            <div className="mt-10 grid gap-6 md:grid-cols-2">
              <div className="rounded-[var(--radius-md)] bg-slate p-6"><dl className="flex gap-10"><Stat value="12.400+" label="Khách đã đi rừng" light /><Stat value="380+" label="Đoàn mở mỗi năm" light /></dl></div>
              <div className="rounded-[var(--radius-md)] bg-surface p-6 shadow-card"><SectionHeading eyebrow="Nhãn mục" title="Tiêu đề khối nội dung" size="md" lead="Đoạn dẫn ngắn giải thích bối cảnh ngay dưới tiêu đề." /></div>
            </div>
          </Block>

          <Block id="feedback" title="Phản hồi">
            <div className="grid gap-6 md:grid-cols-2">
              <EmptyState icon={<Heart className="size-6" aria-hidden />} title="Chưa lưu cung đường nào" body="Bấm biểu tượng trái tim trên bất kỳ cung nào để giữ lại so sánh sau." action={<Button variant="outline" size="sm">Tìm cung đường</Button>} />
              <div className="flex flex-col items-start gap-4 rounded-[var(--radius-md)] bg-surface p-6 shadow-card">
                <Button variant="outline" onClick={() => toast('Đã lưu vào Chuyến đi của tôi')}>Hiện thông báo nhanh</Button>
                <Button variant="outline" onClick={() => setModal(true)}>Mở hộp thoại</Button>
                <div className="w-full rounded-[var(--radius-sm)] bg-slate p-4 on-dark"><NewsletterForm /></div>
              </div>
            </div>
          </Block>
        </div>
      </div>
      <Modal open={modal} onClose={() => setModal(false)} title="Hộp thoại mẫu" description="Phím Tab được khóa trong hộp thoại; bấm Esc hoặc vùng tối bên ngoài để đóng.">
        <div className="flex justify-end gap-3">
          <Button variant="ghost" onClick={() => setModal(false)}>Hủy</Button>
          <Button onClick={() => setModal(false)}>Xác nhận</Button>
        </div>
      </Modal>
    </>
  )
}
