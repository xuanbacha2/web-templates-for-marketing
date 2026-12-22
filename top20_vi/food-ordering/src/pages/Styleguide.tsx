import { Bike, CreditCard, Plus, RotateCcw, Search, ShoppingBag, Store, Wallet, X } from 'lucide-react'
import { motion } from 'motion/react'
import { useState, type ReactNode } from 'react'

import { BUTTON_VARIANTS, Button, ICON_TONES, IconButton, type ButtonVariant } from '../components/Button'
import { CategoryTile, DealCard, DishCard, PromoChicken, PromoFresh, PromoRibs, ReviewCard, SaveButton } from '../components/Cards'
import {
  AvatarStack,
  BADGE_TONES,
  Badge,
  Chip,
  Countdown,
  DishCardSkeleton,
  EmptyState,
  Logo,
  OrderNowLink,
  QtyStepper,
  RatingPill,
  SectionHeading,
  StarInput,
  Stars,
} from '../components/Display'
import { CheckRow, ChoiceGroup, Field, FormMessage, Input, Segmented, Select, Textarea } from '../components/Form'
import { FreeDeliveryMeter, NewsletterForm, PageHeader } from '../components/Layout'
import { Drawer, Modal, ToastPreview, useToast } from '../components/Overlay'
import { CATEGORIES, FLASH_DEALS, MENU, PROMO_CODES, REVIEWS } from '../data'
import { cx, useDocumentTitle } from '../lib/hooks'
import type { Order } from '../lib/store'
import { CouponCard } from './Offers'
import { OrderProgress } from './Orders'

// Phản ánh hệ màu @theme trong src/styles.css
const COLORS = [
  { name: 'Forest', token: 'forest', hex: '#104a2f', use: 'Hero, thanh điều hướng, chân trang' },
  { name: 'Forest 2', token: 'forest-2', hex: '#0b3923', use: 'Nền xanh đậm khi nhấn' },
  { name: 'Leaf', token: 'leaf', hex: '#17603c', use: 'Nút thêm món, liên kết, viền focus' },
  { name: 'Leaf 2', token: 'leaf-2', hex: '#1d7449', use: 'Trạng thái hover màu xanh lá' },
  { name: 'Sun', token: 'sun', hex: '#f7c32e', use: 'Nút CTA chính, điểm nhấn tiêu đề, huy hiệu giảm giá' },
  { name: 'Sun 2', token: 'sun-2', hex: '#ffd659', use: 'Hover nút vàng' },
  { name: 'Sun soft', token: 'sun-soft', hex: '#fde68a', use: 'Thẻ ưu đãi vàng, thông báo' },
  { name: 'Lime', token: 'lime', hex: '#c4e2a3', use: 'Dải nhóm món ăn' },
  { name: 'Lime soft', token: 'lime-soft', hex: '#e9f4dc', use: 'Dòng đang chọn, thành công' },
  { name: 'Tomato', token: 'tomato', hex: '#ef5a2f', use: 'Nền thẻ ưu đãi cơm sườn nổi bật' },
  { name: 'Tomato ink', token: 'tomato-ink', hex: '#c03d17', use: 'Chữ báo lỗi, giá khuyến mãi đỏ' },
  { name: 'Paper', token: 'paper', hex: '#ffffff', use: 'Nền trang chính' },
  { name: 'Card', token: 'card', hex: '#f4f4f1', use: 'Thẻ món ăn, khung ảnh' },
  { name: 'Card 2', token: 'card-2', hex: '#ebebe6', use: 'Hover thẻ món' },
  { name: 'Line', token: 'line', hex: '#e4e5df', use: 'Đường kẻ mảnh' },
  { name: 'Line strong', token: 'line-strong', hex: '#cfd1c8', use: 'Viền ô nhập liệu' },
  { name: 'Ink', token: 'ink', hex: '#121813', use: 'Chữ chính' },
  { name: 'Muted', token: 'muted', hex: '#535b55', use: 'Chữ phụ (đạt chuẩn AA)' },
  { name: 'Faint', token: 'faint', hex: '#9aa09b', use: 'Placeholder, chi tiết trang trí' },
  { name: 'On forest muted', token: 'on-forest-muted', hex: '#c9d8cf', use: 'Chữ phụ trên nền xanh đậm' },
]

function lum(hex: string) {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}
const ratio = (a: string, b: string) => {
  const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m)
  return (x + 0.05) / (y + 0.05)
}

const TYPE = [
  { label: 'Hero', spec: '74px / 700 / -0.03em', cls: 'text-[clamp(2.5rem,1.4rem+3.8vw,4.6rem)] leading-[1.12] font-bold tracking-[-0.03em]', sample: 'Cơm Tấm Nóng' },
  { label: 'Tiêu đề trang', spec: '60px / 700', cls: 'text-[clamp(2.3rem,1.4rem+3vw,3.8rem)] leading-[1.08] font-bold', sample: 'Thực đơn Phúc Lộc Thọ' },
  { label: 'Tiêu đề mục', spec: '42px / 600', cls: 'text-[clamp(1.9rem,1.2rem+1.8vw,2.6rem)] leading-[1.12] font-semibold', sample: 'Món được gọi nhiều nhất' },
  { label: 'Tiêu đề ưu đãi', spec: '34px / 700', cls: 'text-[34px] leading-[1.1] font-bold', sample: 'Sườn nướng than hoa' },
  { label: 'Tiêu đề thẻ', spec: '17px / 600', cls: 'text-[17px] font-semibold', sample: 'Cơm Sườn Nướng Than Hoa' },
  { label: 'Nội dung', spec: '16px / 400 / 1.7', cls: 'text-[16px] leading-relaxed', sample: 'Sườn cốt lết ướp mật ong nướng trên bếp than hồng cháy cạnh.' },
  { label: 'Nhỏ', spec: '14px / 400', cls: 'text-[14px] text-muted', sample: 'Combo Cơm Canh Nước' },
  { label: 'Siêu nhỏ', spec: '12–13px / 500', cls: 'text-[13px] font-medium', sample: '15 phút | 680 kcal' },
]

const SPACING = [4, 8, 12, 16, 24, 32, 40, 64, 96]
const RADII = [
  { name: 'xs', v: '10px' },
  { name: 'sm', v: '14px', use: 'Ô nhập, thẻ nhỏ' },
  { name: 'md', v: '20px', use: 'Thẻ món ăn' },
  { name: 'lg', v: '28px', use: 'Thẻ ưu đãi, hộp thoại' },
  { name: 'xl', v: '40px', use: 'Khối nổi bật' },
  { name: 'full', v: '9999px', use: 'Nút bấm, chip lọc' },
]
const SHADOWS = ['card', 'float', 'drawer', 'food']
const MOTION = [
  { name: '--duration-fast', v: '150ms', use: 'Hover, nhấn nút' },
  { name: '--duration-base', v: '260ms', use: 'Thẻ món, gạch chân menu' },
  { name: '--duration-slow', v: '520ms', use: 'Phóng ảnh, thanh tiến độ' },
  { name: '--ease-out', v: 'cubic-bezier(.22,1,.36,1)', use: 'Chuyển động mượt' },
  { name: '--ease-spring', v: 'cubic-bezier(.34,1.56,.64,1)', use: 'Hiệu ứng nảy giỏ hàng' },
]
const KEYFRAMES = ['animate-float', 'animate-spin-slow', 'animate-pop', 'animate-wiggle', 'animate-ping-soft']

const STATES = [
  { label: 'Mặc định', force: undefined },
  { label: 'Hover', force: 'hover' },
  { label: 'Focus', force: 'focus' },
  { label: 'Đang nhấn', force: 'pressed' },
] as const

function Block({ id, title, children, note }: { id: string; title: string; children: ReactNode; note?: string }) {
  return (
    <section id={id} className="scroll-mt-32 border-t py-12" aria-labelledby={`${id}-h`}>
      <h2 id={`${id}-h`} className="text-[26px] font-semibold">
        {title}
      </h2>
      {note && <p className="mt-1 max-w-[640px] text-[15px] text-muted">{note}</p>}
      <div className="mt-6">{children}</div>
    </section>
  )
}

function Cell({ label, children, dark }: { label: string; children: ReactNode; dark?: boolean }) {
  return (
    <div className="flex flex-col gap-2">
      <span className="text-[12px] font-medium text-muted">{label}</span>
      <div className={cx('flex min-h-16 items-center rounded-[var(--radius-sm)] p-3', dark ? 'on-dark bg-forest' : 'bg-card')}>{children}</div>
    </div>
  )
}

const DEMO_ORDER: Order = {
  reference: 'PLT-DEMO1',
  createdAt: Date.now(),
  method: 'delivery',
  name: 'Minh Quân',
  phone: '',
  slot: 'asap',
  payment: 'cash',
  lines: [],
  quote: { subtotal: 0, discount: 0, deliveryFee: 0, serviceFee: 0, tax: 0, tip: 0, total: 0 },
}

const SG_NAV = [
  { id: 'colours', label: 'Màu sắc' },
  { id: 'type', label: 'Kiểu chữ' },
  { id: 'spacing', label: 'Khoảng cách' },
  { id: 'radii', label: 'Bo góc' },
  { id: 'shadows', label: 'Đổ bóng' },
  { id: 'motion', label: 'Chuyển động' },
  { id: 'buttons', label: 'Nút bấm' },
  { id: 'badges', label: 'Huy hiệu' },
  { id: 'controls', label: 'Điều khiển' },
  { id: 'forms', label: 'Biểu mẫu' },
  { id: 'cards', label: 'Thẻ món' },
  { id: 'feedback', label: 'Phản hồi' },
  { id: 'overlays', label: 'Lớp phủ' },
]

export function Styleguide() {
  useDocumentTitle('Hệ thống giao diện (Nội bộ)')
  const toast = useToast()
  const [replay, setReplay] = useState(0)
  const [qty, setQty] = useState(2)
  const [rating, setRating] = useState(5)
  const [method, setMethod] = useState<'delivery' | 'pickup'>('delivery')
  const [pay, setPay] = useState<'card' | 'wallet' | 'cash'>('cash')
  const [seg, setSeg] = useState<'all' | 'combo' | 'spicy'>('all')
  const [check, setCheck] = useState(true)
  const [modal, setModal] = useState(false)
  const [drawer, setDrawer] = useState(false)
  const dish = MENU[0]

  return (
    <>
      <PageHeader title="Hệ thống giao diện nội bộ" body="Thư viện thành phần UI của bản Concept Demo Cơm Tấm Phúc Lộc Thọ (trang nội bộ, ẩn khỏi chân trang khách hàng).">
        <nav aria-label="Danh mục hệ thống giao diện" className="mt-8 flex flex-wrap gap-2">
          {SG_NAV.map((n) => (
            <a key={n.id} href={`#${n.id}`} className="round inline-flex h-10 items-center rounded-full border border-white/30 px-4 text-[14px] hover:bg-white hover:text-forest">
              {n.label}
            </a>
          ))}
        </nav>
      </PageHeader>

      <div className="container-page pb-24">
        <Block id="colours" title="Bảng màu" note="Kiểm tra tương phản với chữ đen (ink) và chữ trắng. Màu Tomato chỉ dùng cho mảng lớn, chữ lỗi dùng Tomato ink.">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {COLORS.map((c) => (
              <div key={c.token} className="overflow-hidden rounded-[var(--radius-md)] border">
                <div className="h-24" style={{ background: c.hex }} />
                <div className="p-3">
                  <p className="text-[14px] font-semibold">{c.name}</p>
                  <p className="font-mono text-[12px] text-muted">
                    {c.hex} --color-{c.token}
                  </p>
                  <p className="mt-1 text-[12px] text-muted">{c.use}</p>
                  <p className="mt-1 text-[12px] text-muted tabular-nums">
                    Đen {ratio(c.hex, '#121813').toFixed(1)} · Trắng {ratio(c.hex, '#ffffff').toFixed(1)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Block>

        <Block id="type" title="Kiểu chữ" note="Be Vietnam Pro (Google Fonts), trọng lượng 400 đến 800, hiển thị sắc nét đầy đủ dấu tiếng Việt.">
          <div className="flex flex-col divide-y">
            {TYPE.map((t) => (
              <div key={t.label} className="grid gap-2 py-4 md:grid-cols-[180px_1fr] md:items-baseline">
                <div>
                  <p className="text-[14px] font-semibold">{t.label}</p>
                  <p className="text-[12px] text-muted">{t.spec}</p>
                </div>
                <p className={cx(t.cls, 'min-w-0 truncate')}>{t.sample}</p>
              </div>
            ))}
          </div>
        </Block>

        <Block id="spacing" title="Khoảng cách" note="Thang đo 4px của Tailwind. Lề trang clamp(16px, 5vw, 100px).">
          <div className="flex flex-wrap items-end gap-5">
            {SPACING.map((s) => (
              <div key={s} className="flex flex-col items-center gap-2">
                <div className="rounded-[4px] bg-leaf" style={{ width: s, height: s }} />
                <span className="text-[12px] text-muted">{s}px</span>
              </div>
            ))}
          </div>
        </Block>

        <Block id="radii" title="Bo góc" note="Bo góc squircle trên thẻ, hình tròn dùng lớp .round.">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {RADII.map((r) => (
              <div key={r.name} className="flex flex-col gap-2">
                <div className={cx('h-24 border-2 border-leaf bg-lime-soft', r.name === 'full' && 'round')} style={{ borderRadius: r.name === 'full' ? 9999 : `var(--radius-${r.name})` }} />
                <span className="text-[13px] font-medium">
                  {r.name} {r.v}
                </span>
                {r.use && <span className="text-[12px] text-muted">{r.use}</span>}
              </div>
            ))}
          </div>
        </Block>

        <Block id="shadows" title="Đổ bóng">
          <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
            {SHADOWS.map((s) => (
              <div key={s} className="flex h-28 items-end rounded-[var(--radius-md)] bg-white p-4 text-[13px] font-medium" style={{ boxShadow: `var(--shadow-${s})` }}>
                --shadow-{s}
              </div>
            ))}
          </div>
        </Block>

        <Block id="motion" title="Chuyển động" note="Hiệu ứng hiện mượt khi cuộn và tự tắt dưới chế độ prefers-reduced-motion.">
          <div className="grid gap-8 lg:grid-cols-2">
            <dl className="flex flex-col divide-y">
              {MOTION.map((m) => (
                <div key={m.name} className="grid grid-cols-[1fr_1fr] gap-3 py-3 text-[14px]">
                  <dt className="font-mono text-[13px]">{m.name}</dt>
                  <dd>
                    {m.v} <span className="block text-[12px] text-muted">{m.use}</span>
                  </dd>
                </div>
              ))}
            </dl>
            <div>
              <Button variant="outline" size="sm" icon={<RotateCcw className="size-4" aria-hidden />} onClick={() => setReplay((n) => n + 1)}>
                Chạy lại
              </Button>
              <div key={replay} className="mt-5 grid grid-cols-3 gap-4 sm:grid-cols-5">
                {KEYFRAMES.map((k) => (
                  <div key={k} className="flex flex-col items-center gap-2">
                    <div className="flex size-20 items-center justify-center rounded-[var(--radius-md)] bg-card">
                      <span className={cx('round block size-8 rounded-full bg-sun', k)} />
                    </div>
                    <span className="text-center text-[11px] text-muted">{k}</span>
                  </div>
                ))}
              </div>
              <motion.div key={`r${replay}`} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }} className="mt-5 rounded-[var(--radius-md)] bg-lime-soft p-4 text-[14px]">
                Reveal: trượt lên 18px trong 550ms theo đường cong ease-out.
              </motion.div>
            </div>
          </div>
        </Block>

        <Block id="buttons" title="Nút bấm">
          <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="Biến thể và trạng thái nút bấm">
            <table className="w-full min-w-[760px] border-separate border-spacing-2 text-left">
              <thead>
                <tr className="text-[12px] text-muted">
                  <th className="font-medium">Biến thể</th>
                  {[...STATES.map((s) => s.label), 'Vô hiệu', 'Đang tải'].map((s) => (
                    <th key={s} className="font-medium">
                      {s}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {BUTTON_VARIANTS.map((v: ButtonVariant) => (
                  <tr key={v}>
                    <td className="text-[13px] font-medium">{v}</td>
                    {STATES.map((s) => (
                      <td key={s.label} className={cx('rounded-[var(--radius-sm)] p-3', v === 'outline-light' ? 'on-dark bg-forest' : 'bg-card')}>
                        <Button variant={v} size="sm" force={s.force} tabIndex={-1}>
                          Đặt ngay
                        </Button>
                      </td>
                    ))}
                    <td className={cx('rounded-[var(--radius-sm)] p-3', v === 'outline-light' ? 'on-dark bg-forest' : 'bg-card')}>
                      <Button variant={v} size="sm" disabled>
                        Đặt ngay
                      </Button>
                    </td>
                    <td className={cx('rounded-[var(--radius-sm)] p-3', v === 'outline-light' ? 'on-dark bg-forest' : 'bg-card')}>
                      <Button variant={v} size="sm" loading>
                        Đặt ngay
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <Cell label="Kích cỡ: sm, md, lg">
              <div className="flex flex-wrap items-center gap-2">
                <Button size="sm">Nhỏ</Button>
                <Button size="md">Vừa</Button>
                <Button size="lg">Lớn</Button>
              </div>
            </Cell>
            <Cell label="Có biểu tượng">
              <Button variant="leaf" icon={<ShoppingBag className="size-4" aria-hidden />}>
                Thêm vào giỏ
              </Button>
            </Cell>
            <Cell label="Nút Đặt ngay có ngọn lửa">
              <div className="flex flex-wrap gap-2">
                <OrderNowLink to="/menu">Đặt ngay</OrderNowLink>
                <OrderNowLink to="/menu" force="hover">
                  Đặt ngay
                </OrderNowLink>
                <OrderNowLink to="/menu" force="focus">
                  Đặt ngay
                </OrderNowLink>
              </div>
            </Cell>
          </div>
          <h3 className="mt-10 mb-3 text-[17px] font-semibold">Nút biểu tượng tròn</h3>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {ICON_TONES.map((t) => (
              <Cell key={t} label={t} dark={t === 'outline-light'}>
                <div className="flex gap-2">
                  {STATES.map((s) => (
                    <IconButton key={s.label} tone={t} size="sm" force={s.force} aria-label={`${t} ${s.label}`} tabIndex={-1}>
                      <Plus aria-hidden />
                    </IconButton>
                  ))}
                  <IconButton tone={t} size="sm" aria-label={`${t} vô hiệu`} disabled>
                    <X aria-hidden />
                  </IconButton>
                </div>
              </Cell>
            ))}
          </div>
        </Block>

        <Block id="badges" title="Huy hiệu, sao đánh giá và logo">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Cell label="Tông huy hiệu">
              <div className="flex flex-wrap gap-2">
                {BADGE_TONES.filter((t) => t !== 'forest').map((t) => (
                  <Badge key={t} tone={t}>
                    {t}
                  </Badge>
                ))}
              </div>
            </Cell>
            <Cell label="Huy hiệu trên nền tối" dark>
              <Badge tone="forest">Món mới tuần này</Badge>
            </Cell>
            <Cell label="Sao và điểm đánh giá">
              <div className="flex flex-wrap items-center gap-4">
                <Stars value={4.9} />
                <RatingPill value={4.9} />
              </div>
            </Cell>
            <Cell label="Nhóm ảnh đại diện" dark>
              <AvatarStack count={4} />
            </Cell>
            <Cell label="Logo thật trên nền sáng và tối">
              <div className="flex flex-wrap items-center gap-4">
                <Logo tone="dark" />
                <span className="on-dark rounded-[10px] bg-forest p-2">
                  <Logo />
                </span>
              </div>
            </Cell>
          </div>
        </Block>

        <Block id="controls" title="Bộ điều khiển">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <Cell label="Chip lọc trạng thái">
              <div className="flex flex-wrap gap-2">
                <Chip>Bán chạy</Chip>
                <Chip force="hover">Bán chạy</Chip>
                <Chip force="focus">Bán chạy</Chip>
                <Chip selected>Bán chạy</Chip>
                <Chip disabled>Bán chạy</Chip>
              </div>
            </Cell>
            <Cell label="Tăng giảm số lượng">
              <div className="flex flex-wrap gap-2">
                <QtyStepper value={qty} onChange={setQty} />
                <QtyStepper value={1} onChange={() => {}} size="sm" label="Tối thiểu" />
                <QtyStepper value={3} onChange={() => {}} size="sm" disabled label="Vô hiệu" />
              </div>
            </Cell>
            <Cell label="Đồng hồ đếm ngược Flash Deal">
              <div className="flex flex-wrap items-center gap-4">
                <Countdown seconds={6332} tone="white" />
                <Countdown seconds={6332} size="md" tone="white" />
                <Countdown seconds={0} />
              </div>
            </Cell>
            <Cell label="Phân đoạn">
              <Segmented
                label="Khẩu vị"
                value={seg}
                onChange={setSeg}
                options={[
                  { value: 'all', label: 'Tất cả' },
                  { value: 'combo', label: 'Combo' },
                  { value: 'spicy', label: 'Cay nhẹ' },
                ]}
              />
            </Cell>
            <Cell label="Nút yêu thích">
              <span className="flex items-center gap-1">
                <SaveButton slug={dish.slug} name={dish.name} />
                <SaveButton slug={dish.slug} name={dish.name} force="hover" />
                <SaveButton slug={dish.slug} name={dish.name} force="focus" />
              </span>
            </Cell>
            <Cell label="Chọn sao đánh giá">
              <StarInput value={rating} onChange={setRating} name="sg-rating" />
            </Cell>
          </div>
        </Block>

        <Block id="forms" title="Biểu mẫu">
          <div className="grid gap-6 lg:grid-cols-3">
            <Field label="Mặc định">
              <Input placeholder="ban@email.vn" />
            </Field>
            <Field label="Focus">
              <Input force="focus" defaultValue="Minh Quân" />
            </Field>
            <Field label="Hover">
              <Input force="hover" defaultValue="538 Nguyễn Thị Minh Khai" />
            </Field>
            <Field label="Lỗi nhập liệu" error="Nhập số điện thoại hợp lệ để tài xế liên hệ.">
              <Input defaultValue="090" />
            </Field>
            <Field label="Vô hiệu">
              <Input disabled defaultValue="TP. Hồ Chí Minh" />
            </Field>
            <Field label="Có gợi ý" hint="Dùng cho tài xế giao cơm." optional>
              <Input type="tel" />
            </Field>
            <Field label="Danh sách chọn">
              <Select defaultValue="asap">
                <option value="asap">Giao ngay (25–35 phút)</option>
                <option value="12:00">Hôm nay lúc 12:00</option>
              </Select>
            </Field>
            <Field label="Tìm kiếm">
              <div className="relative">
                <Search className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-muted" aria-hidden />
                <Input className="pl-10" placeholder="Tìm cơm sườn, đùi gà..." />
              </div>
            </Field>
            <Field label="Ghi chú nhiều dòng">
              <Textarea rows={3} placeholder="Gửi bảo vệ sảnh, để riêng nước mắm..." />
            </Field>
          </div>
          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            <ChoiceGroup
              legend="Hình thức nhận món"
              value={method}
              onChange={setMethod}
              options={[
                { value: 'delivery', label: 'Giao tận nơi', detail: '25–35 phút', icon: <Bike aria-hidden /> },
                { value: 'pickup', label: 'Ghé lấy tại quán', detail: '10–15 phút', icon: <Store aria-hidden /> },
              ]}
            />
            <ChoiceGroup
              legend="Thanh toán có lỗi và tuỳ chọn khoá"
              value={pay}
              onChange={setPay}
              columns={3}
              error="Chọn phương thức thanh toán."
              options={[
                { value: 'cash', label: 'Tiền mặt', icon: <CreditCard aria-hidden /> },
                { value: 'wallet', label: 'Ví điện tử', icon: <Wallet aria-hidden /> },
                { value: 'card', label: 'Thẻ', disabled: true },
              ]}
            />
            <div className="-mx-3">
              <CheckRow checked={check} onChange={setCheck} label="Bì thính" aside="+12.000đ" />
              <CheckRow checked={false} onChange={() => {}} label="Chả trứng hấp (vô hiệu)" aside="+14.000đ" disabled />
            </div>
            <div className="flex flex-col gap-3">
              <FormMessage tone="error">Chưa kết nối được tới bếp. Kiểm tra mạng và thử lại nhé.</FormMessage>
              <FormMessage tone="success">Cảm ơn bạn! Đánh giá đã được hiển thị.</FormMessage>
            </div>
            <div className="on-dark rounded-[var(--radius-md)] bg-forest p-5">
              <p className="mb-3 text-[14px] font-medium text-white">Form nhận mã ưu đãi (nền xanh đậm)</p>
              <NewsletterForm />
            </div>
            <div className="rounded-[var(--radius-md)] border p-5">
              <p className="mb-3 text-[14px] font-medium">Form nhận mã ưu đãi (nền sáng)</p>
              <NewsletterForm tone="light" />
            </div>
          </div>
        </Block>

        <Block id="cards" title="Thẻ hiển thị món ăn" note="Thẻ món nâng nhẹ khi hover, toàn bộ thẻ là liên kết tới trang chi tiết món.">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 [&>*]:min-w-0">
            <div>
              <p className="mb-2 text-[12px] font-medium text-muted">Thẻ món mặc định</p>
              <DishCard dish={dish} />
            </div>
            <div>
              <p className="mb-2 text-[12px] font-medium text-muted">Hover, lưu được, có Flash Deal</p>
              <DishCard dish={MENU.find((d) => d.slug === FLASH_DEALS[3].slug)!} force="hover" saveable />
            </div>
            <div>
              <p className="mb-2 text-[12px] font-medium text-muted">Đang tải</p>
              <DishCardSkeleton />
            </div>
            <div>
              <p className="mb-2 text-[12px] font-medium text-muted">Flash Deal đã hết giờ</p>
              <DealCard deal={FLASH_DEALS[1]} featured secondsOverride={0} />
            </div>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3 [&>*]:min-w-0">
            <div>
              <p className="mb-2 text-[12px] font-medium text-muted">Flash Deal thu gọn</p>
              <DealCard deal={FLASH_DEALS[0]} />
            </div>
            <div>
              <p className="mb-2 text-[12px] font-medium text-muted">Đánh giá khách hàng</p>
              <ReviewCard review={REVIEWS[0]} />
            </div>
            <div>
              <p className="mb-2 text-[12px] font-medium text-muted">Thẻ mã giảm giá</p>
              <CouponCard promo={PROMO_CODES[0]} />
            </div>
          </div>
          <p className="mt-8 mb-2 text-[12px] font-medium text-muted">Thẻ nhóm món</p>
          <div className="flex flex-wrap gap-4 rounded-[var(--radius-md)] bg-lime p-6">
            <CategoryTile category={CATEGORIES[0]} onClick={() => {}} />
            <CategoryTile category={CATEGORIES[1]} onClick={() => {}} force="hover" />
            <CategoryTile category={CATEGORIES[2]} onClick={() => {}} force="focus" />
            <CategoryTile category={CATEGORIES[3]} onClick={() => {}} selected />
          </div>
          <p className="mt-8 mb-2 text-[12px] font-medium text-muted">Thẻ ưu đãi nổi bật</p>
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="grid gap-6">
              <PromoFresh />
              <PromoChicken />
            </div>
            <PromoRibs />
          </div>
          <div className="mt-8">
            <SectionHeading align="split" title="Tiêu đề chia 2 cột" body="Đoạn mô tả nằm bên phải trên máy tính và xếp xuống dưới trên di động." />
          </div>
        </Block>

        <Block id="feedback" title="Phản hồi và tiến trình">
          <div className="grid gap-6 lg:grid-cols-2">
            <EmptyState icon={<ShoppingBag aria-hidden />} title="Giỏ hàng chưa có món nào" body="Chọn một đĩa cơm sườn hoặc combo nóng hổi để bắt đầu." action={<Button variant="leaf">Xem thực đơn</Button>} />
            <div className="flex flex-col gap-4">
              <FreeDeliveryMeter subtotal={95000} />
              <FreeDeliveryMeter subtotal={165000} />
              <ToastPreview>Đã thêm Cơm Sườn Nướng Than Hoa Phúc Lộc Thọ</ToastPreview>
              <Button variant="outline" size="sm" className="self-start" onClick={() => toast('Đây là thông báo nổi trực tiếp.')}>
                Thử thông báo nổi
              </Button>
            </div>
          </div>
          <div className="mt-8 rounded-[var(--radius-lg)] border p-6">
            <p className="mb-4 text-[12px] font-medium text-muted">Tiến trình đơn hàng (chặng 2/5)</p>
            <OrderProgress order={DEMO_ORDER} stage={1} />
          </div>
        </Block>

        <Block id="overlays" title="Hộp thoại và ngăn kéo" note="Hỗ trợ giữ Tab bên trong, đóng bằng Escape và trả focus về nút mở.">
          <div className="flex flex-wrap gap-3">
            <Button variant="leaf" onClick={() => setModal(true)}>
              Mở hộp thoại
            </Button>
            <Button variant="outline" onClick={() => setDrawer(true)}>
              Mở ngăn kéo
            </Button>
          </div>
          <Modal
            open={modal}
            onClose={() => setModal(false)}
            title="Thưởng thêm cho tài xế?"
            footer={
              <div className="flex justify-end gap-2">
                <Button variant="ghost" onClick={() => setModal(false)}>
                  Để sau
                </Button>
                <Button variant="sun" onClick={() => setModal(false)}>
                  Thưởng 10.000đ
                </Button>
              </div>
            }
          >
            <p className="text-[15px] text-muted">Toàn bộ khoản thưởng chuyển trực tiếp tới tài xế giao cơm của bạn.</p>
          </Modal>
          <Drawer open={drawer} onClose={() => setDrawer(false)} title="Ngăn kéo trượt">
            <div className="p-6 text-[15px] text-muted">Giỏ hàng và menu di động dùng chung thành phần ngăn kéo này.</div>
          </Drawer>
        </Block>
      </div>
    </>
  )
}
