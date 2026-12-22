import { ArrowRight, Plus, RotateCcw, ShoppingBag, X } from 'lucide-react'
import { useState, type ReactNode } from 'react'

import { BUTTON_VARIANTS, Button, ICON_TONES, IconButton } from '../components/Button'
import { BurgerStack } from '../components/BurgerStack'
import { Disclosure, MenuCard, PackageCard, RewardCard, ReviewCard, StoreCard } from '../components/Cards'
import { Badge, EmptyState, Img, LinkArrow, Marquee, Notice, PageHero, Price, Progress, Skeleton, StatTile, Stars, TagBadge, Ticker, WavyRibbon } from '../components/Display'
import { BurgerDoodle, Cloud, CupDoodle, DrumstickDoodle, FriesDoodle, RingDoodle, ShakeDoodle, SquiggleArrow } from '../components/Doodles'
import { Checkbox, ChoiceGroup, Chip, SelectField, Stepper, Switch, TextArea, TextField } from '../components/Form'
import { Modal, ToastPreview, useToast } from '../components/Overlay'
import { CATERING_PACKAGES, MENU, REVIEWS, REWARDS, SITE, STORES, TICKER, type Tag } from '../data'
import { cx, useDocumentTitle } from '../lib/hooks'
import { useStore } from '../lib/store'

const COLORS = [
  { group: 'Màu thương hiệu', items: [['ketchup', '#d7141a', 'Hero, dải nhấn, nút chính'], ['ketchup-2', '#b80f15', 'Trạng thái hover và nhấn'], ['ketchup-ink', '#c11117', 'Chữ đỏ nhỏ trên nền kem'], ['mustard', '#f5b31b', 'Phô mai, sao đánh giá, nhãn nổi bật'], ['pickle', '#2f6b2c', 'Món chay, trạng thái thành công'], ['pickle-soft', '#dcebc9', 'Nền nhãn món chay']] },
  { group: 'Màu trung tính', items: [['cream', '#fdf8e9', 'Nền trang'], ['bun', '#f5ecd3', 'Thẻ món và khung nội dung'], ['bun-2', '#ebdfbe', 'Viền, nền hover'], ['ink', '#0b0b0b', 'Thanh điều hướng, chữ chính, thẻ tối'], ['ink-2', '#242019', 'Hover trên nền tối'], ['muted', '#5b5245', 'Chữ phụ'], ['on-red-muted', '#fff4ec', 'Chữ phụ trên nền đỏ'], ['on-ink-muted', '#cfc6b3', 'Chữ phụ trên nền đen']] },
]

const TYPE = [
  ['Display XL', 'display text-[96px]', '96 / 1.02, 800 chữ in đậm'],
  ['Display L', 'display text-[60px]', '60 / 1.02, tiêu đề phân khu'],
  ['Display M', 'display text-[40px]', '40, tiêu đề thẻ & biểu mẫu'],
  ['Display S', 'display text-[28px]', '28, tên món'],
  ['Condensed', 'condensed text-[22px]', '22, giá tiền, nhãn, nút bấm'],
  ['Body L', 'text-[18px]', '18 / 1.6, đoạn mở đầu'],
  ['Body', 'text-[16px]', '16 / 1.5, chữ nội dung'],
  ['Small', 'text-[14px]', '14, gợi ý & siêu dữ liệu'],
  ['Caption', 'text-[13px]', '13, chú thích nhỏ'],
]

const SPACING = [4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96]
const RADII = [['xs', 8], ['sm', 12], ['md', 18], ['lg', 26], ['xl', 40]] as const
const SHADOWS = [['hard', 'var(--shadow-hard)'], ['hard-sm', 'var(--shadow-hard-sm)'], ['card', 'var(--shadow-card)'], ['float', 'var(--shadow-float)']] as const
const MOTION = [
  ['marquee', 'animate-marquee', '38s chạy đều, băng chữ lớn'],
  ['bob', 'animate-bob', '2.6s nhịp nổi nhẹ'],
  ['pop', 'animate-pop', '380ms nảy số lượng giỏ'],
  ['wiggle', 'animate-wiggle', '2.8s lắc thu hút chú ý'],
  ['drift', 'animate-drift', '9s mây trôi'],
] as const

function Section({ id, title, children, note }: { id: string; title: string; children: ReactNode; note?: string }) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className="scroll-mt-28 border-t-2 border-ink pt-8">
      <div className="mb-6 flex flex-col gap-1">
        <h2 id={`${id}-h`} className="display text-[42px]">
          {title}
        </h2>
        {note && <p className="text-[15px] text-muted">{note}</p>}
      </div>
      {children}
    </section>
  )
}

function Label({ children }: { children: ReactNode }) {
  return <p className="mb-2 text-[13px] font-semibold text-muted">{children}</p>
}

const STATES = ['default', 'hover', 'focus', 'pressed'] as const

export function Styleguide() {
  useDocumentTitle('Hệ thống giao diện')
  const toast = useToast()
  const { setBagOpen } = useStore()
  const [replay, setReplay] = useState(0)
  const [modal, setModal] = useState(false)
  const [choice, setChoice] = useState('pickup')
  const [chips, setChips] = useState<string[]>(['xà lách'])
  const [qty, setQty] = useState(2)
  const [sw, setSw] = useState(true)
  const [check, setCheck] = useState(true)

  return (
    <>
      <PageHero kicker="Hệ thống thiết kế" title="Thư viện giao diện" body="Toàn bộ biến màu, kiểu chữ và thành phần dùng để dựng giao diện Bếp Nướng Sài Gòn." />
      <div className="container-page mt-20 flex flex-col gap-16">
        <Section id="colour" title="Bảng màu" note="Chữ kem trên nền đỏ đạt độ tương phản AA (4.9:1).">
          {COLORS.map((g) => (
            <div key={g.group} className="mb-8">
              <Label>{g.group}</Label>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
                {g.items.map(([name, hex, use]) => (
                  <div key={name} className="overflow-hidden rounded-[var(--radius-md)] border-2 border-bun-2">
                    <div className="h-20" style={{ background: hex }} />
                    <div className="p-3">
                      <p className="font-semibold">{name}</p>
                      <p className="font-mono text-[13px] text-muted">{hex}</p>
                      <p className="text-[13px] text-muted">{use}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </Section>

        <Section id="type" title="Kiểu chữ" note="Bricolage Grotesque cho tiêu đề lớn kết hợp Be Vietnam Pro cho nội dung tiếng Việt rõ dấu.">
          <div className="flex flex-col divide-y-2 divide-bun-2">
            {TYPE.map(([name, cls, spec]) => (
              <div key={name} className="flex flex-col gap-2 py-4 lg:flex-row lg:items-baseline lg:gap-8">
                <div className="w-48 shrink-0">
                  <p className="font-semibold">{name}</p>
                  <p className="text-[13px] text-muted">{spec}</p>
                </div>
                <p className={cx(cls, 'min-w-0 break-words')}>Ép mỏng cháy cạnh</p>
              </div>
            ))}
          </div>
        </Section>

        <Section id="space" title="Khoảng cách, bo góc & đổ bóng">
          <Label>Khoảng cách (px)</Label>
          <div className="mb-8 flex flex-wrap items-end gap-3">
            {SPACING.map((s) => (
              <div key={s} className="flex flex-col items-center gap-1">
                <div className="bg-ketchup" style={{ width: s, height: s }} />
                <span className="text-[13px] text-muted">{s}</span>
              </div>
            ))}
          </div>
          <Label>Bo góc</Label>
          <div className="mb-8 flex flex-wrap gap-4">
            {RADII.map(([n, r]) => (
              <div key={n} className="flex flex-col items-center gap-2">
                <div className="size-24 border-2 border-ink bg-bun" style={{ borderRadius: r }} />
                <span className="text-[13px] text-muted">
                  {n} {r}px
                </span>
              </div>
            ))}
          </div>
          <Label>Đổ bóng</Label>
          <div className="flex flex-wrap gap-6">
            {SHADOWS.map(([n, v]) => (
              <div key={n} className="flex flex-col items-center gap-2">
                <div className="size-28 rounded-[var(--radius-md)] border-2 border-ink bg-cream" style={{ boxShadow: v }} />
                <span className="text-[13px] text-muted">{n}</span>
              </div>
            ))}
          </div>
        </Section>

        <Section id="motion" title="Chuyển động">
          <Button variant="ink" size="sm" icon={<RotateCcw aria-hidden />} onClick={() => setReplay((r) => r + 1)} className="mb-6">
            Chạy lại
          </Button>
          <div key={replay} className="grid grid-cols-2 gap-4 sm:grid-cols-5">
            {MOTION.map(([n, cls, spec]) => (
              <div key={n} className="flex flex-col items-center gap-3 overflow-hidden rounded-[var(--radius-md)] bg-bun p-5">
                <div className={cx('flex size-14 items-center justify-center rounded-[var(--radius-sm)] bg-ketchup text-cream', n !== 'marquee' && cls)}>
                  <BurgerDoodle className="size-8" />
                </div>
                <p className="font-semibold">{n}</p>
                <p className="text-center text-[13px] text-muted">{spec}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 overflow-hidden rounded-[var(--radius-md)] bg-bun py-3">
            <Marquee>
              <span className="display px-6 text-[36px]">{SITE.marquee}</span>
            </Marquee>
          </div>
        </Section>

        <Section id="buttons" title="Nút bấm">
          <div className="flex flex-col gap-6">
            {BUTTON_VARIANTS.map((v) => {
              const dark = v === 'outline-light'
              return (
                <div key={v} className={cx('rounded-[var(--radius-md)] p-4', dark ? 'on-red bg-ketchup text-cream' : v === 'cream' ? 'on-ink bg-ink text-cream' : 'bg-bun')}>
                  <Label>
                    <span className={dark || v === 'cream' ? 'text-cream' : ''}>{v}</span>
                  </Label>
                  <div className="flex flex-wrap items-center gap-3">
                    {STATES.map((s) => (
                      <Button key={s} variant={v} force={s === 'default' ? undefined : s}>
                        {s === 'default' ? 'Thêm vào giỏ' : s}
                      </Button>
                    ))}
                    <Button variant={v} disabled>
                      Tạm khóa
                    </Button>
                    <Button variant={v} loading>
                      Đang xử lý
                    </Button>
                  </div>
                </div>
              )
            })}
            <div className="flex flex-wrap items-center gap-3">
              <Label>Kích thước</Label>
              <Button size="sm">Nhỏ</Button>
              <Button size="md">Vừa</Button>
              <Button size="lg" iconRight={<ArrowRight aria-hidden />}>
                Lớn
              </Button>
              <LinkArrow to="/menu">Xem thực đơn</LinkArrow>
            </div>
            <div>
              <Label>Nút biểu tượng</Label>
              <div className="flex flex-wrap items-center gap-3">
                {ICON_TONES.map((t) => (
                  <IconButton key={t} tone={t} aria-label={`Nút biểu tượng ${t}`}>
                    <Plus aria-hidden />
                  </IconButton>
                ))}
                <IconButton tone="ink" force="focus" aria-label="Nút đang focus">
                  <X aria-hidden />
                </IconButton>
                <IconButton tone="ketchup" disabled aria-label="Nút tạm khóa">
                  <ShoppingBag aria-hidden />
                </IconButton>
              </div>
            </div>
          </div>
        </Section>

        <Section id="forms" title="Biểu mẫu">
          <div className="grid gap-6 md:grid-cols-2">
            <TextField label="Mặc định" placeholder="Họ và tên" />
            <TextField label="Đang nhập" force="focus" defaultValue="Minh Khang" />
            <TextField label="Báo lỗi" defaultValue="khang@" error="Vui lòng nhập địa chỉ email hợp lệ." />
            <TextField label="Tạm khóa" disabled defaultValue="Không sửa được" />
            <TextField label="Có gợi ý" optional hint="Tài xế gọi khi tới nơi" />
            <SelectField label="Chọn chi nhánh">
              <option>Quận 1 — Nguyễn Huệ</option>
              <option>Thảo Điền — Thủ Đức</option>
            </SelectField>
            <TextArea label="Ô ghi chú" wrapClass="md:col-span-2" placeholder="Không hành tây, thêm dưa leo muối…" />
            <ChoiceGroup
              label="Chọn một mục"
              value={choice}
              onChange={setChoice}
              options={[
                { value: 'pickup', label: 'Ghé quán lấy', note: 'Khoảng 12 phút' },
                { value: 'delivery', label: 'Giao tận nơi', note: '25.000đ' },
                { value: 'off', label: 'Tạm khóa', disabled: true },
              ]}
              columns={3}
            />
            <div className="flex flex-col gap-4">
              <Checkbox checked={check} onChange={setCheck} label="Ô đánh dấu" />
              <Checkbox checked={false} onChange={() => {}} label="Đang focus" force="focus" />
              <Checkbox checked={false} onChange={() => {}} label="Có lỗi" error="Bạn cần đồng ý điều khoản." />
              <Switch checked={sw} onChange={setSw} label="Công tắc" note="Lên combo tiết kiệm" />
            </div>
            <div>
              <Label>Thẻ chọn nhanh</Label>
              <div className="flex flex-wrap gap-2">
                {['xà lách', 'cà chua'].map((c) => (
                  <Chip key={c} selected={chips.includes(c)} onClick={() => setChips((p) => (p.includes(c) ? p.filter((x) => x !== c) : [...p, c]))}>
                    {c}
                  </Chip>
                ))}
                <Chip selected={false} disabled onClick={() => {}}>
                  Tạm khóa
                </Chip>
                <Chip selected onClick={() => {}} count={4}>
                  Có số lượng
                </Chip>
              </div>
            </div>
            <div>
              <Label>Bộ tăng giảm</Label>
              <div className="flex items-center gap-4">
                <Stepper value={qty} onChange={setQty} label="số lượng" />
                <Stepper value={1} onChange={() => {}} label="số lượng nhỏ" size="sm" />
              </div>
            </div>
          </div>
        </Section>

        <Section id="feedback" title="Phản hồi & hộp thoại">
          <div className="grid gap-6 md:grid-cols-2">
            <div className="flex flex-col gap-3">
              <Notice>Thông tin: đơn hàng lưu trực tiếp trên trình duyệt.</Notice>
              <Notice tone="success">Thành công: đã tiếp nhận yêu cầu.</Notice>
              <Notice tone="error">Lỗi: vui lòng kiểm tra lại các mục đánh dấu.</Notice>
            </div>
            <div className="flex flex-col gap-4">
              <div className="flex flex-wrap gap-2">
                {(['bun', 'ink', 'ketchup', 'mustard', 'pickle'] as const).map((t) => (
                  <Badge key={t} tone={t}>
                    {t}
                  </Badge>
                ))}
              </div>
              <div className="flex flex-wrap gap-2">
                {(['new', 'spicy', 'veg', 'best'] as Tag[]).map((t) => (
                  <TagBadge key={t} tag={t} />
                ))}
              </div>
              <div className="flex items-center gap-4 text-ketchup-ink">
                <Stars count={4} />
                <Price value={89000} className="text-[24px] text-ink" />
                <Price value={0} className="text-[24px] text-ink" />
              </div>
              <Progress value={150000} max={250000} label="Tiến độ mẫu" />
              <ToastPreview>Đã thêm Burger Bò Áp Chảo vào giỏ</ToastPreview>
              <div className="flex flex-wrap gap-2">
                <Button variant="ink" size="sm" onClick={() => toast('Thông báo thử nghiệm')}>
                  Hiện thông báo
                </Button>
                <Button variant="outline" size="sm" onClick={() => setModal(true)}>
                  Mở hộp thoại
                </Button>
                <Button variant="outline" size="sm" onClick={() => setBagOpen(true)}>
                  Mở giỏ hàng
                </Button>
              </div>
            </div>
            <EmptyState icon={<ShoppingBag aria-hidden />} title="Trạng thái trống" body="Chưa có món nào trên chảo." action={<Button size="sm">Xem thực đơn</Button>} />
            <div className="flex flex-col gap-3">
              <Label>Khung tải tạm</Label>
              <Skeleton className="h-40" />
              <Skeleton className="h-6 w-2/3" />
              <Skeleton className="h-6 w-1/3" />
            </div>
            <div className="grid grid-cols-3 gap-3 md:col-span-2">
              <StatTile tone="ketchup" label="Điểm" value="420" note="1 điểm / 1.000đ" />
              <StatTile tone="ink" label="Hạng" value="Sành Bếp" />
              <StatTile label="Quà sẵn sàng" value={2} />
            </div>
            <div className="md:col-span-2">
              <Disclosure q="Cần đặt tiệc trước bao lâu?" a="Báo trước 2 ngày cho đơn dưới 150 khách." />
            </div>
          </div>
        </Section>

        <Section id="cards" title="Thẻ nội dung">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <Label>Thẻ món ăn</Label>
              <MenuCard item={MENU[0]} onOpen={() => {}} onQuickAdd={() => {}} />
            </div>
            <div>
              <Label>Thẻ món ăn (hover)</Label>
              <MenuCard item={MENU[2]} onOpen={() => {}} onQuickAdd={() => {}} force="hover" />
            </div>
            <div>
              <Label>Quà đổi điểm (đủ điểm)</Label>
              <RewardCard reward={REWARDS[0]} points={300} member onRedeem={() => {}} image={<Img src="lemonade" alt="" className="h-full max-h-[150px] w-auto object-contain" />} />
            </div>
            <div>
              <Label>Quà đổi điểm (chưa đủ)</Label>
              <RewardCard reward={REWARDS[4]} points={300} member onRedeem={() => {}} image={<Img src="burgerDouble" alt="" className="h-full max-h-[150px] w-auto object-contain" />} />
            </div>
            <div className="sm:col-span-2">
              <Label>Thẻ chi nhánh</Label>
              <div className="flex flex-col gap-3">
                <StoreCard store={STORES[0]} onSelect={() => {}} />
                <StoreCard store={STORES[1]} onSelect={() => {}} active selected />
              </div>
            </div>
            <div className="sm:col-span-2">
              <Label>Thẻ gói tiệc</Label>
              <PackageCard pkg={CATERING_PACKAGES[0]} selected onSelect={() => {}} />
            </div>
            <ReviewCard {...REVIEWS[0]} tone="ketchup" />
            <ReviewCard {...REVIEWS[1]} />
          </div>
        </Section>

        <Section id="brand" title="Nhận diện thương hiệu">
          <div className="grid gap-6 md:grid-cols-[1fr_2fr]">
            <div className="flex flex-col items-center rounded-[var(--radius-lg)] bg-bun p-6">
              <Label>Minh họa Burger tự phối</Label>
              <BurgerStack build={{ bun: 'potato', protein: 'beef', patties: 2, cheese: 'cheddar', toppings: ['bacon', 'egg', 'rings'], sauce: 'tieu-den' }} label="Mẫu burger tự phối" className="max-w-[240px]" />
            </div>
            <div className="flex flex-col gap-6">
              <div>
                <Label>Biểu tượng vẽ tay</Label>
                <div className="flex flex-wrap items-center gap-5 text-ink">
                  {[BurgerDoodle, FriesDoodle, ShakeDoodle, DrumstickDoodle, RingDoodle, CupDoodle].map((D, i) => (
                    <D key={i} className="size-10" />
                  ))}
                  <Cloud className="w-24" />
                  <SquiggleArrow className="w-14" />
                </div>
              </div>
              <div className="on-ink rounded-[var(--radius-md)] bg-ink p-5">
                <Label>
                  <span className="text-on-ink-muted">Chữ thương hiệu</span>
                </Label>
                <span className="wordmark text-[48px] leading-none">{SITE.name}</span>
              </div>
              <div className="on-red overflow-hidden rounded-[var(--radius-md)] bg-ketchup">
                <div className="doodles h-24" />
                <div className="scallop -mb-px rotate-180 [--scallop:var(--color-cream)]" />
              </div>
            </div>
          </div>
          <div className="mt-6 overflow-hidden">
            <Ticker words={TICKER} />
          </div>
          <div className="relative mt-6 h-48 overflow-hidden">
            <WavyRibbon text="Bếp đang đỏ lửa · Giao nóng 25 phút" className="absolute inset-0 h-full" />
          </div>
        </Section>
      </div>
      <Modal open={modal} onClose={() => setModal(false)} title="Hộp thoại mẫu" footer={<Button onClick={() => setModal(false)}>Xong</Button>}>
        <p className="text-[16px] text-muted">Phím Tab được giữ gọn bên trong hộp thoại. Nhấn Esc để đóng và trả con trỏ về nút vừa bấm.</p>
      </Modal>
    </>
  )
}
