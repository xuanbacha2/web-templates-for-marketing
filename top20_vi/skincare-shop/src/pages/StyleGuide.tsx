import { Heart, Package, Play, ShoppingBag, ShoppingCart } from 'lucide-react'
import { motion } from 'motion/react'
import { useState, type ReactNode } from 'react'

import { Avatar, AvatarStack, HeroArt, Logo } from '../components/Art'
import { NewsletterForm } from '../components/Chrome'
import { Drawer } from '../components/Drawer'
import { Packshot, ProductArt } from '../components/ProductArt'
import { ProductCard, ProductCardCompact, ProductCardSkeleton } from '../components/ProductCard'
import {
  Accordion,
  ActionPill,
  Alert,
  Badge,
  Breadcrumbs,
  Button,
  Card,
  Chip,
  Container,
  CountBadge,
  EmptyState,
  Field,
  IconButton,
  Input,
  OptionCard,
  RatingInput,
  SectionHeading,
  Select,
  Skeleton,
  Spinner,
  Stars,
  Stepper,
  Textarea,
  TextLink,
  type ButtonVariant,
} from '../components/ui'
import { bySlug, products } from '../content'
import { useStore } from '../lib/store'
import { useTitle } from '../lib/title'
import { colorTokens, motionTokens, radii, shadows, spacing, typeScale } from '../lib/tokens'

const sections = [
  ['colours', 'Màu sắc'],
  ['type', 'Kiểu chữ'],
  ['space', 'Khoảng cách & bo góc'],
  ['motion', 'Chuyển động'],
  ['buttons', 'Nút bấm'],
  ['fields', 'Ô nhập liệu'],
  ['selection', 'Thẻ lọc & chọn'],
  ['feedback', 'Phản hồi'],
  ['products', 'Thẻ sản phẩm'],
  ['identity', 'Nhận diện'],
  ['overlays', 'Ngăn kéo'],
] as const

const states = [
  ['Mặc định', undefined],
  ['Di chuột', 'hover'],
  ['Đang chọn', 'focus'],
  ['Nhấn giữ', 'pressed'],
] as const

export function StyleGuide() {
  useTitle('Hệ thống thiết kế')
  return (
    <Container className="mt-12">
      <SectionHeading as="h1" eyebrow="Hệ thống thiết kế nội bộ" title="Quy chuẩn giao diện Cocoon Demo" body="Toàn bộ màu sắc, kiểu chữ Be Vietnam Pro + Outfit và thành phần giao diện được dùng trong bản Concept Demo Cocoon Vietnam." />
      <nav aria-label="Mục lục hệ thống thiết kế" className="sticky top-3 z-10 -mx-1 mt-8 flex gap-2 overflow-x-auto rounded-pill bg-page/85 p-1 backdrop-blur scrollbar-none">
        {sections.map(([id, label]) => (
          <a key={id} href={`#${id}`} className="inline-flex h-10 shrink-0 items-center rounded-pill px-4 text-[14px] font-medium text-ink-2 hover:bg-white">
            {label}
          </a>
        ))}
      </nav>

      <Section id="colours" title="Màu sắc">
        {colorTokens.map((g) => (
          <div key={g.group} className="mb-8">
            <h3 className="mb-3 text-[15px] font-medium text-muted">{g.group}</h3>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
              {g.items.map((c) => (
                <div key={c.name} className="overflow-hidden rounded-[22px] bg-surface shadow-card">
                  <div className="h-20 border-b border-line" style={{ background: c.hex }} />
                  <div className="p-3">
                    <p className="font-medium">{c.name}</p>
                    <p className="text-[13px] uppercase tabular-nums text-muted">{c.hex}</p>
                    <p className="mt-1 text-[12px] leading-snug text-muted">{c.use}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
        <div className="grid gap-3 sm:grid-cols-2">
          {[
            ['hero-wall', 'Vùng sáng sau ảnh sản phẩm, viền tối hơn để chữ trắng đạt độ tương phản AA.'],
            ['wall-calm', 'Nền trầm đều màu dành cho khối nhiều văn bản chữ trắng.'],
          ].map(([name, use]) => (
            <div key={name} className="overflow-hidden rounded-[22px] bg-surface shadow-card">
              <div className={`h-28 ${name}`} />
              <div className="p-3">
                <p className="font-medium">{name}</p>
                <p className="text-[13px] text-muted">{use}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section id="type" title="Kiểu chữ: Be Vietnam Pro & Outfit">
        <div className="divide-y divide-line">
          {typeScale.map((t) => (
            <div key={t.name} className="grid items-baseline gap-2 py-5 md:grid-cols-[160px_1fr]">
              <div>
                <p className="font-medium">{t.name}</p>
                <p className="text-[13px] text-muted">{t.spec}</p>
              </div>
              <p className={`${t.className} min-w-0 break-words`}>{t.sample}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section id="space" title="Khoảng cách, bo góc, đổ bóng">
        <h3 className="mb-3 text-[15px] font-medium text-muted">Khoảng cách (px)</h3>
        <div className="flex flex-wrap items-end gap-4">
          {spacing.map((s) => (
            <div key={s} className="flex flex-col items-center gap-2">
              <div className="rounded-[4px] bg-amber" style={{ width: s, height: s }} />
              <span className="text-[13px] tabular-nums text-muted">{s}</span>
            </div>
          ))}
        </div>
        <h3 className="mb-3 mt-10 text-[15px] font-medium text-muted">Bo góc (squircle)</h3>
        <div className="flex flex-wrap gap-4">
          {radii.map((r) => (
            <div key={r.name} className="text-center">
              <div className="size-24 border border-line-strong bg-surface" style={{ borderRadius: r.value }} />
              <p className="mt-2 text-[14px] font-medium">{r.name}</p>
              <p className="text-[13px] text-muted">{r.value}</p>
            </div>
          ))}
        </div>
        <h3 className="mb-3 mt-10 text-[15px] font-medium text-muted">Đổ bóng</h3>
        <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
          {shadows.map((s) => (
            <div key={s.name} className="grid h-28 place-items-center rounded-card bg-surface" style={{ boxShadow: s.value }}>
              <span className="font-medium">{s.name}</span>
            </div>
          ))}
        </div>
      </Section>

      <MotionSection />

      <Section id="buttons" title="Nút bấm">
        {(['primary', 'secondary', 'light', 'ghost', 'danger'] as ButtonVariant[]).map((v) => (
          <Row key={v} label={v} dark={v === 'light'}>
            {states.map(([label, force]) => (
              <Button key={label} variant={v} force={force}>
                {label}
              </Button>
            ))}
            <Button variant={v} disabled>
              Vô hiệu hóa
            </Button>
            <Button variant={v} loading>
              Đang xử lý
            </Button>
          </Row>
        ))}
        <Row label="Kích thước">
          <Button size="sm">Nhỏ 40</Button>
          <Button size="md">Vừa 48</Button>
          <Button size="lg">Lớn 56</Button>
          <Button>
            <ShoppingBag aria-hidden /> Kèm biểu tượng
          </Button>
        </Row>
        <Row label="Nút hành động" dark>
          {states.map(([label, force]) => (
            <ActionPill key={label} force={force} icon={<ShoppingCart aria-hidden />}>
              {label}
            </ActionPill>
          ))}
          <ActionPill icon={<ShoppingCart aria-hidden />} disabled>
            Vô hiệu hóa
          </ActionPill>
          <ActionPill icon={<ShoppingCart aria-hidden />} loading>
            Đang xử lý
          </ActionPill>
        </Row>
        {(['glass', 'solid', 'dark', 'plain'] as const).map((tone) => (
          <Row key={tone} label={`Biểu tượng ${tone}`} dark={tone === 'glass'}>
            {states.map(([label, force]) => (
              <IconButton key={label} label={`${label} ${tone}`} tone={tone} force={force}>
                <Heart aria-hidden />
              </IconButton>
            ))}
            <IconButton label={`Vô hiệu hóa ${tone}`} tone={tone} disabled>
              <Heart aria-hidden />
            </IconButton>
            <div className="flex items-center">
              <CountBadge count={12} className="relative z-10 -mr-2 ring-0" />
              <IconButton label="Kèm số lượng" tone={tone} size="lg">
                <Heart className="fill-current" aria-hidden />
              </IconButton>
            </div>
          </Row>
        ))}
        <Row label="Liên kết">
          <TextLink to="/shop">Liên kết chữ</TextLink>
          <Breadcrumbs items={[{ label: 'Trang chủ', to: '/' }, { label: 'Sản phẩm', to: '/shop' }, { label: 'Nước Tẩy Trang Bí Đao' }]} />
        </Row>
      </Section>

      <Section id="fields" title="Ô nhập liệu">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <Field label="Mặc định">{(p) => <Input {...p} placeholder="ban@email.vn" />}</Field>
          <Field label="Di chuột">{(p) => <Input {...p} force="hover" placeholder="ban@email.vn" />}</Field>
          <Field label="Đang nhập">{(p) => <Input {...p} force="focus" defaultValue="ngocanh@email.vn" />}</Field>
          <Field label="Lỗi nhập liệu" error="Vui lòng nhập địa chỉ email hợp lệ.">
            {(p) => <Input {...p} invalid defaultValue="ngocanh@" />}
          </Field>
          <Field label="Vô hiệu hóa" hint="Chú thích hiển thị ngay dưới ô nhập.">
            {(p) => <Input {...p} disabled defaultValue="Đã khóa" />}
          </Field>
          <Field label="Danh sách chọn">
            {(p) => (
              <Select {...p}>
                <option>Tất cả loại da</option>
                <option>Da dầu mụn</option>
              </Select>
            )}
          </Field>
          <Field label="Ô văn bản dài" className="md:col-span-2">
            {(p) => <Textarea {...p} placeholder="Cảm nhận làn da sau 2 tuần sử dụng..." />}
          </Field>
          <Field label="Danh sách báo lỗi" error="Vui lòng chọn chủ đề.">
            {(p) => (
              <Select {...p} invalid>
                <option>Chọn chủ đề</option>
              </Select>
            )}
          </Field>
        </div>
        <Row label="Bộ đếm số lượng">
          <StepperDemo />
        </Row>
        <Row label="Đánh giá sao">
          <RatingDemo />
          <Stars value={4.9} size={18} />
        </Row>
        <Row label="Đăng ký nhận tin">
          <NewsletterForm />
        </Row>
      </Section>

      <Section id="selection" title="Thẻ lọc và tùy chọn">
        <Row label="Thẻ lọc">
          {states.map(([label, force]) => (
            <Chip key={label} force={force}>
              {label}
            </Chip>
          ))}
          <Chip selected>Đang chọn</Chip>
          <Chip disabled>Vô hiệu hóa</Chip>
        </Row>
        <OptionDemo />
        <div className="mt-8">
          <Accordion
            defaultOpen={0}
            items={[
              { q: 'Mục mở sẵn', a: 'Nội dung giải đáp hiển thị gọn gàng và đóng mở được bằng bàn phím.' },
              { q: 'Mục đóng sẵn', a: 'Nội dung ẩn cho tới khi người dùng bấm mở.' },
            ]}
          />
        </div>
      </Section>

      <Section id="feedback" title="Phản hồi trạng thái">
        <Row label="Nhãn">
          <Badge>Trung tính</Badge>
          <Badge tone="amber">Đang xử lý</Badge>
          <Badge tone="success">Thuần chay</Badge>
          <Badge tone="danger">Hết hàng</Badge>
          <Badge tone="dark">Bán chạy</Badge>
          <CountBadge count={3} />
        </Row>
        <div className="grid gap-3 md:grid-cols-3">
          <Alert>Vui lòng kiểm tra lại các trường báo đỏ.</Alert>
          <Alert tone="success">Đánh giá của bạn đã được đăng.</Alert>
          <Alert tone="neutral">Bản Concept Demo: không phát sinh thanh toán thật.</Alert>
        </div>
        <Row label="Đang tải">
          <Spinner />
          <Skeleton className="h-4 w-40" />
          <Skeleton className="h-12 w-48 rounded-pill" />
        </Row>
        <Row label="Thông báo nổi">
          <ToastDemo />
        </Row>
        <Card className="mt-6">
          <EmptyState icon={<Package aria-hidden />} title="Trạng thái trống" body="Dùng cho giỏ hàng trống, danh sách yêu thích, lịch sử đơn hoặc bộ lọc chưa có kết quả." action={<Button size="sm">Hành động</Button>} />
        </Card>
      </Section>

      <Section id="products" title="Thẻ sản phẩm">
        <div className="grid gap-6 lg:grid-cols-[auto_1fr]">
          <div className="hero-wall flex flex-wrap gap-4 rounded-card p-6">
            <div className="w-[192px]">
              <ProductCardCompact product={bySlug('centella-facial-serum')!} className="h-[296px]" />
            </div>
            <div className="w-[192px]">
              <ProductCardCompact product={bySlug('vitamin-c-glow-drops')!} className="h-[296px]" force="hover" />
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            <ProductCard product={bySlug('daily-sheer-spf')!} />
            <ProductCard product={bySlug('barrier-recovery-gel')!} force="hover" />
            <ProductCardSkeleton />
          </div>
        </div>
      </Section>

      <Section id="identity" title="Nhận diện và hình ảnh">
        <Row label="Logo trên nền tối" dark>
          <Logo />
        </Row>
        <Row label="Logo trên nền sáng">
          <Logo tone="solid" withName />
        </Row>
        <Row label="Ảnh khách hàng">
          {[0, 1, 2, 3].map((i) => (
            <Avatar key={i} index={i} size={52} />
          ))}
          <AvatarStack size={44} />
        </Row>
        <h3 className="mb-3 mt-6 text-[15px] font-medium text-muted">Ảnh sản phẩm thực tế và minh họa dự phòng</h3>
        <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 lg:grid-cols-7">
          {(['dropper', 'tube', 'jar', 'pads', 'pump', 'mist', 'stick'] as const).map((k) => {
            const p = products.find((x) => x.art.kind === k)!
            return (
              <div key={k} className="rounded-[22px] bg-surface p-3 text-center shadow-card">
                <div className="grid h-28 grid-cols-2 gap-1 rounded-[16px] bg-surface-2 p-2">
                  <ProductArt product={p} />
                  <Packshot art={p.art} label={k} />
                </div>
                <p className="mt-2 text-[13px] text-muted">{k}</p>
              </div>
            )
          })}
        </div>
        <div className="hero-wall mt-6 h-[420px] overflow-hidden rounded-card">
          <HeroArt className="mx-auto h-full w-full max-w-md" />
        </div>
      </Section>

      <Section id="overlays" title="Ngăn kéo trượt">
        <Row label="Ngăn kéo">
          <DrawerDemo />
        </Row>
      </Section>
    </Container>
  )
}

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className="mt-16 scroll-mt-20">
      <h2 id={`${id}-h`} className="mb-6 text-[30px] font-medium tracking-[-0.03em]">
        {title}
      </h2>
      {children}
    </section>
  )
}

function Row({ label, children, dark }: { label: string; children: ReactNode; dark?: boolean }) {
  return (
    <div className={`mb-4 flex flex-col gap-3 rounded-card p-5 md:flex-row md:items-center ${dark ? 'wall-calm on-dark' : 'bg-surface shadow-card'}`}>
      <p className={`w-36 shrink-0 text-[14px] font-medium ${dark ? 'text-white' : 'text-muted'}`}>{label}</p>
      <div className="flex flex-wrap items-center gap-3">{children}</div>
    </div>
  )
}

function MotionSection() {
  const [run, setRun] = useState(0)
  return (
    <Section id="motion" title="Chuyển động">
      <div className="grid gap-4 lg:grid-cols-[1fr_1.2fr]">
        <Card className="p-6">
          <ul className="divide-y divide-line">
            {motionTokens.map((m) => (
              <li key={m.name} className="flex flex-wrap justify-between gap-2 py-3 text-[14px]">
                <span className="font-medium">{m.name}</span>
                <span className="text-muted">
                  {m.value} · {m.use}
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-[13px] text-muted">Chế độ giảm chuyển động: tự động dừng vòng lặp và hiển thị tức thì.</p>
        </Card>
        <Card className="flex flex-col p-6">
          <div key={run} className="grid flex-1 grid-cols-3 gap-4">
            <div className="flex flex-col items-center gap-2">
              <div className="size-16 animate-rise rounded-[18px] bg-ink" />
              <span className="text-[13px] text-muted">rise</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <motion.div initial={{ x: -40, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }} className="size-16 rounded-[18px] bg-amber" />
              <span className="text-[13px] text-muted">drawer</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <div className="h-16 w-10 animate-float rounded-[12px] bg-sage" />
              <span className="text-[13px] text-muted">float</span>
            </div>
          </div>
          <Button variant="secondary" size="sm" className="mt-6 self-start" onClick={() => setRun((r) => r + 1)}>
            <Play aria-hidden /> Chạy lại
          </Button>
        </Card>
      </div>
    </Section>
  )
}

function StepperDemo() {
  const [v, setV] = useState(2)
  return (
    <>
      <Stepper label="Số lượng chuẩn" value={v} onChange={setV} />
      <Stepper label="Số lượng nhỏ" size="sm" value={v} onChange={setV} />
    </>
  )
}

function RatingDemo() {
  const [v, setV] = useState(4)
  return <RatingInput value={v} onChange={setV} />
}

function OptionDemo() {
  const [v, setV] = useState('standard')
  return (
    <div className="grid gap-3 md:grid-cols-2">
      <OptionCard name="sg-ship" value="standard" checked={v === 'standard'} onChange={setV} title="Giao tiêu chuẩn" detail="2 – 4 ngày làm việc" aside="25.000đ" />
      <OptionCard name="sg-ship" value="express" checked={v === 'express'} onChange={setV} title="Giao nhanh 24H" detail="Nội thành TP.HCM" aside="45.000đ" />
      <OptionCard name="sg-ship-2" value="h" checked={false} onChange={() => {}} title="Di chuột" force="hover" />
      <OptionCard name="sg-ship-3" value="f" checked={false} onChange={() => {}} title="Đang chọn" force="focus" />
      <OptionCard name="sg-ship-4" value="d" checked={false} onChange={() => {}} title="Vô hiệu hóa" disabled />
    </div>
  )
}

function ToastDemo() {
  const { toast } = useStore()
  return (
    <>
      <Button variant="secondary" size="sm" onClick={() => toast('Đã lưu vào danh sách yêu thích')}>
        Thông báo mặc định
      </Button>
      <Button variant="secondary" size="sm" onClick={() => toast('Đã thêm vào giỏ hàng', 'success')}>
        Thông báo thành công
      </Button>
      <Button variant="secondary" size="sm" onClick={() => toast('Không thể kết nối máy chủ', 'error')}>
        Thông báo lỗi
      </Button>
    </>
  )
}

function DrawerDemo() {
  const [open, setOpen] = useState(false)
  return (
    <>
      <Button onClick={() => setOpen(true)}>Mở ngăn kéo</Button>
      <Drawer open={open} onClose={() => setOpen(false)} title="Ngăn kéo" footer={<Button className="w-full" onClick={() => setOpen(false)}>Đóng</Button>}>
        <p className="text-muted">Vùng lấy nét được giữ gọn bên trong ngăn kéo. Nhấn Escape hoặc nút đóng để quay về vị trí cũ.</p>
      </Drawer>
    </>
  )
}
