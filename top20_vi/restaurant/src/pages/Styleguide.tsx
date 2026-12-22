import { ArrowLeft, Bookmark } from 'lucide-react'
import { useState, type ReactNode } from 'react'

import { ArrowLink, Button, IconButton, type ButtonVariant, type Force } from '../components/Button'
import { Carousel, DragRail } from '../components/Carousel'
import { Chip, Segmented } from '../components/Chip'
import { CategoryRow, EmptyState, Fact, Notice, Photo, SectionHead, Stepper, Swoosh, Tag, Wordmark } from '../components/Display'
import { EventBooking, EventCard } from '../components/EventBooking'
import { Checkbox, SelectField, TextArea, TextField } from '../components/Field'
import { Drawer, Modal, useToast } from '../components/Overlay'
import { Spinner } from '../components/Spinner'
import { BRAND, EVENTS, HOME, MENU, type RestaurantEvent } from '../content'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import { DishRow } from './Menu'

// Đồng bộ với @theme trong src/styles.css.
const COLOURS = [
  { name: 'cream', hex: '#efebe4', use: 'Nền trang' },
  { name: 'paper', hex: '#f7f4ef', use: 'Thẻ, ô nhập' },
  { name: 'sand', hex: '#e6e0d6', use: 'Nền ảnh, hover' },
  { name: 'line', hex: '#d6cfc4', use: 'Đường kẻ' },
  { name: 'line-strong', hex: '#a79e91', use: 'Viền ô nhập' },
  { name: 'ink', hex: '#1d1916', use: 'Chữ chính' },
  { name: 'ink-2', hex: '#3a332d', use: 'Nội dung đoạn văn' },
  { name: 'muted', hex: '#625a52', use: 'Chữ phụ' },
  { name: 'rust', hex: '#7b3324', use: 'Màu thương hiệu, nút chính' },
  { name: 'rust-deep', hex: '#62271b', use: 'Trạng thái nhấn và hover' },
  { name: 'rust-soft', hex: '#a65543', use: 'Đường sóng trên dải đất nung' },
  { name: 'rust-tint', hex: '#f1e2dc', use: 'Nhãn gắn thẻ' },
  { name: 'amber', hex: '#e0a23a', use: 'Nền nhấn, không dùng làm màu chữ' },
  { name: 'success', hex: '#2f6045', use: 'Xác nhận' },
  { name: 'danger', hex: '#a8261c', use: 'Báo lỗi' },
]

const TYPE = [
  { name: 'Wordmark', className: 'wordmark text-[4rem] text-rust', note: 'Be Vietnam Pro 600, giãn khớp chiều ngang khung' },
  { name: 'Display', className: 'caps text-display', note: 'Tiêu đề trang, 28 đến 44px' },
  { name: 'Headline', className: 'caps text-headline', note: 'Tiêu đề mục, 22 đến 30px' },
  { name: 'Hàng thực đơn', className: 'caps text-[1.75rem] font-medium tracking-[0.07em]', note: 'Danh sách nhóm món trang chủ, 28px' },
  { name: 'Đoạn văn', className: 'text-[0.9375rem] leading-relaxed text-ink-2', note: '15px, line-height 1.6' },
  { name: 'Chữ nhỏ', className: 'text-[0.8125rem] text-muted', note: '13px nhãn nhỏ và gợi ý' },
]

const SPACE = [4, 8, 12, 16, 20, 24, 32, 40, 56, 96, 160]
const RADII = ['xs', 'sm', 'md', 'lg', 'pill']
const SHADOWS = ['card', 'float', 'focus']
const MOTION = [
  { name: 'rise', anim: 'animate-rise', note: 'Hiển thị wordmark, 1200ms' },
  { name: 'fade-up', anim: 'animate-fade-up', note: 'Hiển thị nội dung, 700ms' },
  { name: 'settle', anim: 'animate-settle', note: 'Ảnh chính trang chủ, 1800ms' },
  { name: 'nudge', anim: 'animate-nudge', note: 'Mũi tên xem thực đơn khi di chuột' },
]
const STATES: (Force | 'default' | 'disabled' | 'loading')[] = ['default', 'hover', 'focus', 'pressed', 'disabled', 'loading']

function Block({ title, id, children }: { title: string; id: string; children: ReactNode }) {
  return (
    <section aria-labelledby={id} className="border-t border-line py-12">
      <h2 id={id} className="caps text-headline mb-8">
        {title}
      </h2>
      {children}
    </section>
  )
}

function Label({ children }: { children: ReactNode }) {
  return <p className="mb-2 text-xs text-muted">{children}</p>
}

export function Styleguide() {
  useDocumentTitle('Hệ thống thiết kế')
  const toast = useToast()
  const [replay, setReplay] = useState(0)
  const [modal, setModal] = useState(false)
  const [drawer, setDrawer] = useState(false)
  const [event, setEvent] = useState<RestaurantEvent | null>(null)
  const [chip, setChip] = useState(true)
  const [seg, setSeg] = useState('dining')
  const [qty, setQty] = useState(2)
  const [check, setCheck] = useState(true)

  return (
    <div className="container-page pb-10">
      <header className="pt-10 pb-10 md:pt-16">
        <p className="mb-3 text-[0.8125rem] text-muted">{BRAND.name}</p>
        <h1 className="caps text-display">Hệ thống thiết kế</h1>
        <p className="mt-3 max-w-xl text-[0.9375rem] text-ink-2">
          Biến màu và chữ khai báo tại <code className="text-ink">src/styles.css</code>, thành phần giao diện tại <code className="text-ink">src/components/</code>.
        </p>
      </header>

      <Block title="Bảng màu" id="sg-colour">
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {COLOURS.map((c) => (
            <li key={c.name}>
              <span className="block h-20 rounded-[var(--radius-sm)] border border-line" style={{ background: c.hex }} />
              <p className="mt-2 text-sm font-semibold">{c.name}</p>
              <p className="text-xs text-muted">
                <span className="tabular-nums">{c.hex}</span>, {c.use}
              </p>
            </li>
          ))}
        </ul>
      </Block>

      <Block title="Kiểu chữ" id="sg-type">
        <div className="space-y-6">
          {TYPE.map((t) => (
            <div key={t.name} className="grid gap-2 md:grid-cols-[12rem_1fr] md:items-baseline">
              <Label>
                {t.name}, {t.note}
              </Label>
              <p className={t.className}>{t.name === 'Wordmark' ? BRAND.short : 'Cơm niêu, than hoa và hải sản'}</p>
            </div>
          ))}
        </div>
      </Block>

      <Block title="Khoảng cách, bo góc và đổ bóng" id="sg-space">
        <div className="flex flex-wrap items-end gap-4">
          {SPACE.map((s) => (
            <div key={s} className="text-center">
              <span className="block bg-rust" style={{ width: s, height: s }} />
              <span className="mt-1 block text-xs text-muted tabular-nums">{s}</span>
            </div>
          ))}
        </div>
        <div className="mt-10 flex flex-wrap gap-6">
          {RADII.map((r) => (
            <div key={r} className="text-center">
              <span className={`${r === 'pill' ? 'round' : ''} block h-16 w-24 border border-line-strong bg-paper`} style={{ borderRadius: `var(--radius-${r})` }} />
              <span className="mt-1 block text-xs text-muted">radius-{r}</span>
            </div>
          ))}
          {SHADOWS.map((s) => (
            <div key={s} className="text-center">
              <span className="block h-16 w-24 rounded-[var(--radius-md)] bg-paper" style={{ boxShadow: `var(--shadow-${s})` }} />
              <span className="mt-1 block text-xs text-muted">shadow-{s}</span>
            </div>
          ))}
        </div>
      </Block>

      <Block title="Chuyển động" id="sg-motion">
        <Button variant="outline" size="sm" onClick={() => setReplay((n) => n + 1)}>
          Chạy lại
        </Button>
        <div key={replay} className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {MOTION.map((m) => (
            <div key={m.name}>
              <span className={`block h-20 rounded-[var(--radius-sm)] bg-rust ${m.anim}`} />
              <p className="mt-2 text-sm font-semibold">{m.name}</p>
              <p className="text-xs text-muted">{m.note}</p>
            </div>
          ))}
          <div className="sm:col-span-2 lg:col-span-4">
            <div className="relative h-28 overflow-hidden rounded-[var(--radius-sm)] bg-rust">
              <Swoosh className="absolute inset-x-0 top-0 w-full" />
            </div>
            <p className="mt-2 text-sm font-semibold">draw</p>
            <p className="text-xs text-muted">Nét vẽ cắt qua ảnh đầu trang, 2200ms.</p>
          </div>
        </div>
      </Block>

      <Block title="Nút bấm" id="sg-buttons">
        <div className="space-y-6">
          {(['primary', 'outline', 'ink', 'ghost'] as ButtonVariant[]).map((v) => (
            <div key={v}>
              <Label>{v}</Label>
              <div className="flex flex-wrap items-center gap-3">
                {STATES.map((s) => (
                  <Button key={s} variant={v} force={s === 'hover' || s === 'focus' || s === 'pressed' ? s : undefined} disabled={s === 'disabled'} loading={s === 'loading'}>
                    {s === 'default' ? 'Đặt bàn' : s}
                  </Button>
                ))}
              </div>
            </div>
          ))}
          <div className="on-dark bg-rust p-5">
            <Label>
              <span className="text-cream/80">nút sáng trên nền đất nung</span>
            </Label>
            <div className="flex flex-wrap items-center gap-3">
              {STATES.map((s) => (
                <Button key={s} variant="light" force={s === 'hover' || s === 'focus' || s === 'pressed' ? s : undefined} disabled={s === 'disabled'} loading={s === 'loading'}>
                  {s === 'default' ? 'Đặt thực đơn này' : s}
                </Button>
              ))}
            </div>
          </div>
          <div>
            <Label>Kích cỡ, mũi tên và nút biểu tượng</Label>
            <div className="flex flex-wrap items-center gap-3">
              <Button size="sm">Nhỏ</Button>
              <Button>Vừa</Button>
              <Button size="lg" arrow>
                Lớn kèm mũi tên
              </Button>
              <IconButton aria-label="Quay lại">
                <ArrowLeft className="size-4" />
              </IconButton>
              <IconButton aria-label="Quay lại, hover" force="hover">
                <ArrowLeft className="size-4" />
              </IconButton>
              <IconButton aria-label="Quay lại, sáng" variant="light">
                <ArrowLeft className="size-4" />
              </IconButton>
              <ArrowLink to="/menu">Xem thực đơn</ArrowLink>
            </div>
          </div>
        </div>
      </Block>

      <Block title="Ô nhập liệu" id="sg-fields">
        <div className="grid gap-6 md:grid-cols-3">
          <TextField label="Mặc định" name="sg-a" placeholder="Họ và tên" />
          <TextField label="Di chuột" name="sg-b" force="hover" defaultValue="Minh Khôi" />
          <TextField label="Đang chọn" name="sg-c" force="focus" defaultValue="Minh Khôi" />
          <TextField label="Có gợi ý" name="sg-d" hint="Bếp sẽ nhắn tin nếu có thay đổi." />
          <TextField label="Có lỗi" name="sg-e" defaultValue="khoi@" error="Nhập email đúng định dạng, ví dụ ten@email.vn." />
          <TextField label="Vô hiệu" name="sg-f" disabled defaultValue="Đã khóa" />
          <SelectField label="Chọn thực đơn" name="sg-g" options={[{ value: 'a', label: 'Gọi món (À la carte)' }, { value: 'b', label: 'Thực đơn Bếp Nhà Mộc' }]} />
          <SelectField label="Chọn mục (lỗi)" name="sg-h" error="Vui lòng chọn dịp dùng bữa." options={[{ value: '', label: 'Chọn' }]} />
          <TextArea label="Ghi chú" name="sg-i" placeholder="Dị ứng thực phẩm và ghi chú" />
        </div>
        <div className="mt-6 flex flex-wrap gap-8">
          <Checkbox name="sg-j" label="Đã chọn" checked={check} onChange={setCheck} />
          <Checkbox name="sg-k" label="Chưa chọn, di chuột" checked={false} force="hover" onChange={() => {}} />
          <Checkbox name="sg-l" label="Đang chọn" checked force="focus" onChange={() => {}} />
          <Checkbox name="sg-m" label="Lỗi" checked={false} error="Vui lòng xác nhận chính sách đặt bàn." onChange={() => {}} />
          <Checkbox name="sg-n" label="Vô hiệu" checked={false} disabled onChange={() => {}} />
        </div>
      </Block>

      <Block title="Thẻ lọc, chọn nhanh, bộ đếm và nhãn" id="sg-controls">
        <div className="space-y-6">
          <div className="flex flex-wrap gap-2">
            <Chip pressed={chip} onClick={() => setChip(!chip)}>
              Ăn chay
            </Chip>
            <Chip pressed={false}>Mặc định</Chip>
            <Chip pressed={false} force="hover">
              Di chuột
            </Chip>
            <Chip pressed={false} force="focus">
              Tiêu điểm
            </Chip>
            <Chip pressed={false} force="pressed">
              Đang nhấn
            </Chip>
            <Chip pressed={false} disabled>
              Vô hiệu
            </Chip>
          </div>
          <Segmented
            label="Khu vực chỗ ngồi"
            name="sg-seg"
            value={seg}
            onChange={setSeg}
            options={[
              { value: 'dining', label: 'Phòng ăn chính' },
              { value: 'window', label: 'Cạnh cửa sổ' },
              { value: 'bar', label: 'Quầy rượu' },
              { value: 'full', label: '21:30', disabled: true },
            ]}
          />
          <div className="flex flex-wrap items-center gap-4">
            <Stepper label="Số khách" value={qty} min={1} max={6} onChange={setQty} />
            <Stepper label="Số khách tối thiểu" value={1} min={1} onChange={() => {}} />
            <Stepper label="Số khách, di chuột" value={3} force="hover" onChange={() => {}} />
          </div>
          <div className="flex flex-wrap gap-2">
            <Tag>Chay</Tag>
            <Tag>Không gluten</Tag>
            <Tag tone="rust">Món bếp khuyên thử</Tag>
            <Tag tone="amber">Chờ xác nhận</Tag>
            <Tag tone="ink">Đã hết chỗ</Tag>
          </div>
        </div>
      </Block>

      <Block title="Phản hồi trạng thái" id="sg-feedback">
        <div className="grid gap-4 md:grid-cols-3">
          <Notice title="Thông tin">Quán nghỉ vào ngày này. Bếp Nhà Mộc mở cửa từ Thứ Tư đến Chủ Nhật.</Notice>
          <Notice tone="success" title="Đã xác nhận đặt bàn">
            Mã tham chiếu BM-4F2A91.
          </Notice>
          <Notice tone="error" title="Khung giờ này vừa kín bàn">
            Vui lòng chọn khung giờ khác.
          </Notice>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <EmptyState title="Không có món nào khớp bộ lọc" action={<Button variant="outline" size="sm">Xoá bộ lọc</Button>}>
            Thử chọn chế độ ăn khác hoặc xoá từ khoá tìm kiếm.
          </EmptyState>
          <div>
            <Label>Đang tải</Label>
            <div className="flex flex-wrap gap-2">
              {Array.from({ length: 5 }, (_, i) => (
                <span key={i} className="skeleton h-11 w-20 rounded-[var(--radius-sm)]" />
              ))}
            </div>
            <div className="mt-4">
              <Spinner label="Đang kiểm tra lịch bàn trống" />
            </div>
          </div>
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button variant="outline" onClick={() => setModal(true)}>
            Mở hộp thoại
          </Button>
          <Button variant="outline" onClick={() => setDrawer(true)}>
            Mở ngăn kéo
          </Button>
          <Button variant="outline" onClick={() => toast('Đã thêm Gỏi bưởi Năm Roi vào giỏ mang về')}>
            Hiện thông báo nhanh
          </Button>
          <Button variant="outline" onClick={() => setEvent(EVENTS[0])}>
            Đặt chỗ sự kiện
          </Button>
        </div>
      </Block>

      <Block title="Nhận diện và bố cục" id="sg-brand">
        <Wordmark text={BRAND.name} />
        <div className="mt-10">
          <SectionHead eyebrow={HOME.atmosphere.eyebrow} heading={HOME.atmosphere.heading.join(' ')} />
        </div>
        <dl className="mt-8 grid grid-cols-2 gap-5 md:grid-cols-4">
          <Fact label="Số ghế">8 ghế tại một quầy mở</Fact>
          <Fact label="Mức giá">1.950.000đ / khách</Fact>
        </dl>
        <div className="mt-10">
          <Label>Hàng nhóm món: đóng, mở (di chuột), tiêu điểm</Label>
          <ul>
            <CategoryRow to="/menu#salads" count={4} title="Gỏi & rau vườn" photos={MENU[1].photos} open={false} />
            <CategoryRow to="/menu#grill" count={5} title="Nướng bếp củi & than hoa" photos={MENU[2].photos} open force="hover" />
            <CategoryRow to="/menu#sea" count={4} title="Hải sản ghe ngày" photos={MENU[3].photos} open force="focus" />
          </ul>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <div>
            <Label>Hàng món ăn: mang về và chỉ dùng tại quán</Label>
            <ul className="border-t border-line">
              <DishRow dish={MENU[0].dishes[0]} />
              <DishRow dish={MENU[3].dishes[0]} />
            </ul>
          </div>
          <div>
            <Label>Ảnh và trình chiếu</Label>
            <Carousel slides={HOME.gallery} label="Trình chiếu mẫu" className="aspect-[16/10]" />
          </div>
        </div>
        <div className="mt-10">
          <Label>Dải thẻ sự kiện kéo ngang</Label>
          <DragRail label="Sự kiện mẫu">
            {EVENTS.map((e, i) => (
              <EventCard key={e.id} event={e} wide={i === 0} onOpen={() => setEvent(e)} />
            ))}
          </DragRail>
        </div>
        <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
          <Photo src={MENU[4].photos[0]} alt="Cơm niêu cháy giòn cá bống kho tộ nước mắm nhĩ" className="aspect-square" />
          <div className="flex aspect-square items-center justify-center bg-sand text-muted">
            <Bookmark aria-hidden className="size-6" />
            <span className="sr-only">Khung nền ảnh trống</span>
          </div>
        </div>
      </Block>

      <Modal open={modal} onClose={() => setModal(false)} title="Hủy lượt đặt này?" description="Thứ Sáu, 4 tháng 12 lúc 19:00">
        <p className="text-[0.9375rem] text-ink-2">Bếp sẽ nhường lại chỗ cho khách khác. Thao tác này không thể hoàn tác.</p>
        <div className="mt-6 flex justify-end gap-3">
          <Button variant="ghost" onClick={() => setModal(false)}>
            Giữ lại lịch
          </Button>
          <Button onClick={() => setModal(false)}>Xác nhận hủy</Button>
        </div>
      </Modal>
      <Drawer open={drawer} onClose={() => setDrawer(false)} label="Ngăn kéo mẫu">
        <p className="caps text-lg">Ngăn kéo</p>
        <p className="mt-2 text-sm text-ink-2">Dùng cho danh mục di động và giỏ mang về. Nhấn Esc để đóng.</p>
        <Button className="mt-6" onClick={() => setDrawer(false)}>
          Đóng
        </Button>
      </Drawer>
      <EventBooking event={event} onClose={() => setEvent(null)} />
    </div>
  )
}
