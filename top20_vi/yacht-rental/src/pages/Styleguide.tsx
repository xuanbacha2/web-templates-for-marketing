import { Heart, Inbox, Sailboat } from 'lucide-react'
import { useState, type ReactNode } from 'react'

import { Accordion } from '../components/Accordion'
import { Alert } from '../components/Alert'
import { Badge } from '../components/Badge'
import { Button, ButtonLink, type ButtonVariant } from '../components/Button'
import { Calendar, type Range } from '../components/Calendar'
import { Container } from '../components/Container'
import { Counter } from '../components/Counter'
import { DestinationTile } from '../components/DestinationTile'
import { EmptyState } from '../components/EmptyState'
import { Checkbox, SelectField, TextArea, TextField } from '../components/Field'
import { Modal } from '../components/Modal'
import { OptionCard } from '../components/OptionCard'
import { PageHero } from '../components/PageHero'
import { PriceSummary } from '../components/PriceSummary'
import { SearchBar } from '../components/SearchBar'
import { Segmented } from '../components/Segmented'
import { ShortlistButton } from '../components/Shortlist'
import { YachtCardSkeleton } from '../components/Skeleton'
import { Spec } from '../components/Spec'
import { Stepper } from '../components/Stepper'
import { useToast } from '../components/Toast'
import { YachtCard } from '../components/YachtCard'
import { bookedNights, destinations, yachts } from '../content'
import { defaultSearch } from '../lib/search'
import { useTitle } from '../lib/useTitle'
import { addDays, today } from '../shared/dates'
import { quote } from '../shared/pricing'

const colours = [
  ['paper', '#f5f5f4', 'Nền trang & khung đầu trang'],
  ['paper-2', '#ebebea', 'Dải ngày chọn, khung chờ'],
  ['shell', '#ffffff', 'Thẻ tàu, thanh tìm kiếm'],
  ['line', '#dedede', 'Đường kẻ mảnh phân tách'],
  ['line-strong', '#8c8c8c', 'Viền nút dạng khung'],
  ['ink', '#0a0a0a', 'Chữ chính, nút đặc, chân trang'],
  ['ink-2', '#262626', 'Chữ nội dung'],
  ['muted', '#5e5e5e', 'Nhãn, thông tin phụ'],
  ['faint', '#767676', 'Gợi ý ô nhập, trạng thái khóa'],
  ['deep', '#142231', 'Nền dự phòng ảnh biển'],
  ['tide', '#2f4b63', 'Liên kết khi di chuột'],
  ['mist', '#c9d3dc', 'Chữ phụ trên nền tối'],
  ['success', '#2e6a4c', 'Xác nhận thành công'],
  ['success-soft', '#e4efe8', 'Nền thông báo thành công'],
  ['danger', '#a8352a', 'Cảnh báo lỗi'],
  ['danger-soft', '#f7e5e2', 'Nền thông báo lỗi'],
  ['booked', '#e9e9e8', 'Ngày đã kín lịch'],
]

const type = [
  ['Tiêu đề lớn', 'font-serif text-display', 'Cormorant Garamond, 40–76px, 1.15'],
  ['Tiêu đề mục', 'font-serif text-title', 'Cormorant Garamond, 35–56px, 1.14'],
  ['Đầu mục phụ', 'font-serif text-[34px] leading-tight', 'Cormorant Garamond, 34px'],
  ['Tên tàu', 'font-serif text-[30px] leading-none', 'Cormorant Garamond, 30px'],
  ['Đoạn dẫn', 'text-[17px] leading-relaxed', 'Be Vietnam Pro 400, 17px'],
  ['Nội dung', 'text-[15px] leading-relaxed', 'Be Vietnam Pro 400, 15px'],
  ['Nhãn trường', 'text-[14px] font-medium text-muted', 'Be Vietnam Pro 500, 14px'],
]

const spacing = [4, 8, 12, 16, 24, 32, 48, 64, 96, 128]
const radii = [
  ['none', '0px', 'Nút, ô nhập, thẻ tàu vuông sắc nét'],
  ['xs', '2px', 'Nhãn trạng thái, ô kiểm'],
  ['sm', '4px', ''],
  ['md', '8px', ''],
  ['lg', '14px', ''],
]
const shadows = [
  ['bar', 'shadow-bar', 'Thanh tìm kiếm'],
  ['card', 'shadow-card', 'Khung báo giá đặt tàu'],
  ['float', 'shadow-float', 'Lịch bật lên, hộp thoại, thông báo nổi'],
]
const motions = [
  ['rise', 'animate-rise', 'Dòng tiêu đề, 900ms ease-out-soft'],
  ['bar-in', 'animate-bar-in', 'Thanh tìm kiếm, 1s, trễ 350ms'],
  ['drift', 'animate-drift', 'Ảnh đầu trang, 26s lặp nhẹ'],
  ['shimmer', 'skeleton', 'Hiệu ứng khung chờ, 1.4s'],
]

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className="scroll-mt-6 border-t border-line py-14">
      <h2 id={`${id}-h`} className="font-serif text-[34px] text-ink">
        {title}
      </h2>
      <div className="mt-8">{children}</div>
    </section>
  )
}

function State({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex flex-col items-start gap-3">
      <p className="text-[13px] text-muted">{label}</p>
      {children}
    </div>
  )
}

export function Styleguide() {
  useTitle('Quy chuẩn giao diện')
  const toast = useToast()
  const [replay, setReplay] = useState(0)
  const [modal, setModal] = useState(false)
  const [range, setRange] = useState<Range>({ from: addDays(today(), 10), to: addDays(today(), 13) })
  const [search, setSearch] = useState(defaultSearch)
  const [seg, setSeg] = useState<'grid' | 'list'>('grid')
  const [count, setCount] = useState(4)
  const [opt, setOpt] = useState(true)
  const y = yachts[0]
  const booked = bookedNights(y)
  const variants: ButtonVariant[] = ['solid', 'outline', 'ghost']
  const states: [string, Record<string, unknown>][] = [
    ['Mặc định', {}],
    ['Di chuột', { 'data-force': 'hover' }],
    ['Tiêu điểm', { 'data-force': 'focus' }],
    ['Đang nhấn', { 'data-force': 'pressed' }],
    ['Vô hiệu hóa', { disabled: true }],
    ['Đang xử lý', { loading: true }],
  ]
  const navItems = [
    ['colour', 'Màu sắc'],
    ['type', 'Kiểu chữ'],
    ['space', 'Khoảng cách'],
    ['radius', 'Bo góc'],
    ['shadow', 'Đổ bóng'],
    ['motion', 'Chuyển động'],
    ['buttons', 'Nút bấm'],
    ['fields', 'Ô nhập liệu'],
    ['options', 'Tùy chọn'],
    ['search', 'Thanh tìm kiếm'],
    ['calendar', 'Lịch trống'],
    ['cards', 'Thẻ nội dung'],
    ['feedback', 'Phản hồi'],
    ['overlays', 'Hộp thoại'],
  ]

  return (
    <>
      <PageHero compact eyebrow="Hệ thống thiết kế" title="Quy chuẩn giao diện Sóng Xanh" lede="Toàn bộ biến màu, kiểu chữ tiếng Việt và thành phần tương tác đang chạy thực tế trên trang. Các token nằm trong src/styles.css." />
      <Container className="pb-24">
        <nav aria-label="Các mục quy chuẩn giao diện" className="flex flex-wrap gap-x-5 gap-y-1 py-8">
          {navItems.map(([id, label]) => (
            <a key={id} href={`#${id}`} className="inline-flex min-h-10 min-w-10 items-center text-[15px] text-ink underline-offset-4 hover:underline">
              {label}
            </a>
          ))}
        </nav>

        <Section id="colour" title="Màu sắc">
          <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {colours.map(([name, hex, use]) => (
              <li key={name}>
                <span className="block h-20 border border-line" style={{ background: hex }} />
                <p className="mt-2 text-[14px] font-medium text-ink">{name}</p>
                <p className="text-[13px] text-muted tabular-nums">{hex}</p>
                <p className="text-[13px] text-muted">{use}</p>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="type" title="Kiểu chữ">
          <ul className="flex flex-col gap-6">
            {type.map(([name, cls, spec]) => (
              <li key={name} className="grid gap-2 border-b border-line pb-6 md:grid-cols-[200px_1fr] md:items-baseline">
                <p className="text-[14px] text-muted">
                  {name}
                  <br />
                  <span className="text-[13px]">{spec}</span>
                </p>
                <p className={`${cls} text-ink`}>Thuê du thuyền riêng giữa 6 vịnh biển Việt Nam</p>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="space" title="Khoảng cách">
          <ul className="flex flex-wrap items-end gap-5">
            {spacing.map((s) => (
              <li key={s} className="flex flex-col items-center gap-2">
                <span className="block bg-ink" style={{ width: s, height: s }} />
                <span className="text-[13px] text-muted tabular-nums">{s}</span>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="radius" title="Bo góc">
          <ul className="flex flex-wrap gap-6">
            {radii.map(([n, v, use]) => (
              <li key={n} className="w-36">
                <span className="block h-20 border border-line-strong bg-shell" style={{ borderRadius: v }} />
                <p className="mt-2 text-[14px] font-medium text-ink">
                  {n}, {v}
                </p>
                <p className="text-[13px] text-muted">{use}</p>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="shadow" title="Đổ bóng">
          <ul className="grid gap-8 sm:grid-cols-3">
            {shadows.map(([n, cls, use]) => (
              <li key={n}>
                <span className={`block h-24 bg-shell ${cls}`} />
                <p className="mt-3 text-[14px] font-medium text-ink">{n}</p>
                <p className="text-[13px] text-muted">{use}</p>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="motion" title="Chuyển động">
          <p className="max-w-[640px] text-[15px] text-muted">Đường cong ease-out-soft cubic-bezier(0.22, 1, 0.36, 1); nhịp nhanh 160ms, chuẩn 300ms, chậm 900ms. Tự động tắt khi bật chế độ giảm chuyển động.</p>
          <Button variant="outline" size="sm" className="mt-5" onClick={() => setReplay((r) => r + 1)}>
            Phát lại
          </Button>
          <ul key={replay} className="mt-6 grid gap-6 sm:grid-cols-4">
            {motions.map(([n, cls, use]) => (
              <li key={n}>
                <div className="h-24 overflow-hidden border border-line bg-shell p-3">
                  <span className={`block size-full bg-paper-2 ${cls}`} />
                </div>
                <p className="mt-2 text-[14px] font-medium text-ink">{n}</p>
                <p className="text-[13px] text-muted">{use}</p>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="buttons" title="Nút bấm">
          <div className="flex flex-col gap-10">
            {variants.map((v) => (
              <div key={v}>
                <p className="mb-4 text-[15px] font-medium text-ink capitalize">{v}</p>
                <div className="flex flex-wrap gap-6">
                  {states.map(([label, props]) => (
                    <State key={label} label={label}>
                      <Button variant={v} arrow={v === 'ghost'} {...props}>
                        {v === 'ghost' ? 'Về chúng tôi' : 'Xem đội tàu'}
                      </Button>
                    </State>
                  ))}
                </div>
              </div>
            ))}
            <div className="on-dark flex flex-wrap gap-6 bg-ink p-6">
              {states.slice(0, 5).map(([label, props]) => (
                <div key={label} className="flex flex-col items-start gap-3">
                  <p className="text-[13px] text-mist">{label}</p>
                  <Button variant="light" {...props}>
                    Đăng ký
                  </Button>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap items-center gap-6">
              <Button size="sm">Nhỏ · 40px</Button>
              <Button>Vừa · 50px</Button>
              <Button size="lg">Lớn · 56px</Button>
              <ButtonLink to="/collection" variant="outline">
                Dạng liên kết
              </ButtonLink>
            </div>
          </div>
        </Section>

        <Section id="fields" title="Ô nhập liệu">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <TextField label="Mặc định" placeholder="Họ và tên" />
            <TextField label="Di chuột" placeholder="Họ và tên" data-force="hover" />
            <TextField label="Đang nhập" defaultValue="Nguyễn Văn Hùng" data-force="focus" />
            <TextField label="Có gợi ý" hint="Điều phối viên phản hồi trong 4 giờ." />
            <TextField label="Lỗi nhập" defaultValue="ten@" error="Nhập đúng định dạng email, ví dụ ten@domain.vn." />
            <TextField label="Đã khóa" defaultValue="Không chỉnh sửa" disabled />
            <SelectField label="Chọn mục" options={['Nghỉ dưỡng gia đình', 'Sinh nhật', 'Sự kiện công ty']} />
            <SelectField label="Chọn mục (lỗi)" placeholder="Chọn dịp" options={['Nghỉ dưỡng gia đình']} error="Chọn dịp tổ chức." />
            <TextField label="Tùy chọn" optional />
            <TextArea label="Ghi chú dài" className="sm:col-span-2" hint="Dị ứng hải sản, yêu cầu tiệc BBQ hoặc quay flycam." />
            <div className="flex flex-col gap-4">
              <Checkbox label="Chưa chọn" />
              <Checkbox label="Đã chọn" defaultChecked />
              <Checkbox label="Vô hiệu hóa" disabled />
              <Checkbox label="Báo lỗi" error="Vui lòng đồng ý điều khoản trước khi gửi yêu cầu." />
            </div>
          </div>
        </Section>

        <Section id="options" title="Tùy chọn & điều khiển">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <OptionCard name="sg" checked={opt} onChange={setOpt} title="Bộ câu mực đêm" text="Cần câu, đèn dụ mực và bếp hấp tại chỗ." price="1.800.000 ₫ / ngày" />
            <OptionCard name="sg2" checked={false} onChange={() => {}} title="Trạng thái di chuột" text="Ghim bằng data-force." price="3.500.000 ₫ / ngày" force="hover" />
            <OptionCard name="sg3" checked={false} onChange={() => {}} title="Trạng thái tiêu điểm" text="Ghim bằng data-force." force="focus" />
            <OptionCard type="radio" name="sg4" checked onChange={() => {}} title="Chọn một (đã bật)" text="Tiệc BBQ hải sản tươi sống" price="Đã gồm" />
            <OptionCard type="radio" name="sg5" checked={false} onChange={() => {}} title="Chọn một" text="Trọn gói 3 bữa & cocktail" />
            <OptionCard name="sg6" checked={false} onChange={() => {}} title="Vô hiệu hóa" disabled />
          </div>
          <div className="mt-10 grid gap-10 lg:grid-cols-3">
            <div className="max-w-[340px]">
              <Counter label="Số khách" hint="Tối đa 12 khách" value={count} max={12} onChange={setCount} />
            </div>
            <Segmented label="Chế độ hiển thị" value={seg} onChange={setSeg} options={[{ value: 'grid', label: 'Lưới' }, { value: 'list', label: 'Danh sách' }]} />
            <div className="flex flex-wrap gap-3">
              <ShortlistButton slug={y.slug} name={y.name} />
              <ShortlistButton slug={y.slug} name={y.name} withLabel />
              <ShortlistButton slug={y.slug} name={y.name} force="hover" withLabel />
            </div>
          </div>
          <div className="mt-10 flex flex-wrap gap-3">
            <Badge>Trung tính</Badge>
            <Badge tone="ink">Nền đậm</Badge>
            <Badge tone="success">Đang giữ lịch</Badge>
            <Badge tone="danger">Đã hủy</Badge>
            <Badge tone="glass">Nhãn trên ảnh</Badge>
          </div>
          <div className="mt-10">
            <Stepper steps={['Hải trình', 'Dịch vụ boong', 'Thông tin khách', 'Xác nhận']} current={2} onStep={() => {}} />
          </div>
          <dl className="mt-10 grid grid-cols-2 gap-8 sm:grid-cols-4">
            <Spec label="Chiều dài" value="42 m" />
            <Spec label="Khách ngủ đêm" value="12 khách" />
            <Spec label="Hành trình / Tối đa" value="14 / 18 kn" />
            <Spec label="Năm hạ thủy" value="2022" />
          </dl>
          <div className="mt-10 max-w-[720px]">
            <Accordion items={[{ q: 'Quỹ dự chi APA 20% là gì?', a: 'Khoản tạm ứng 20% giá thuê tàu để chi trả nhiên liệu vượt định mức, phí cảng và đồ uống gọi thêm; hoàn lại phần dư cuối chuyến.' }, { q: 'Mục đang đóng', a: 'Nội dung ẩn.' }]} defaultOpen={0} />
          </div>
        </Section>

        <Section id="search" title="Thanh tìm kiếm">
          <SearchBar value={search} onChange={setSearch} onSubmit={() => toast('Đã gửi bộ lọc tìm kiếm')} />
          <div className="mt-6">
            <SearchBar value={search} onChange={setSearch} onSubmit={() => {}} busy submitLabel="Đang tìm" />
          </div>
        </Section>

        <Section id="calendar" title="Lịch trống & tạm tính VNĐ">
          <div className="grid gap-10 lg:grid-cols-[1fr_380px]">
            <div className="border border-line bg-shell p-6">
              <Calendar value={range} onChange={setRange} isBooked={(d) => booked.has(d)} />
            </div>
            <div className="border border-line bg-shell p-6">
              <PriceSummary quote={quote(y, { nights: 3, guests: 6, crew: ['bartender'], toys: ['sup'], services: [], catering: 'full' })} nightsLabel="3 đêm" />
            </div>
          </div>
        </Section>

        <Section id="cards" title="Thẻ du thuyền & vịnh biển">
          <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            <State label="Mặc định">
              <YachtCard yacht={yachts[4]} />
            </State>
            <State label="Di chuột">
              <YachtCard yacht={yachts[5]} force="hover" />
            </State>
            <State label="Đang tải">
              <div className="w-full">
                <YachtCardSkeleton />
              </div>
            </State>
          </div>
          <div className="mt-12">
            <YachtCard yacht={yachts[2]} layout="list" />
          </div>
          <div className="mt-12 grid gap-4 sm:grid-cols-2">
            <DestinationTile d={destinations[2]} count={1} />
            <DestinationTile d={destinations[3]} count={1} force="hover" />
          </div>
        </Section>

        <Section id="feedback" title="Thông báo phản hồi">
          <div className="grid gap-4 lg:grid-cols-3">
            <Alert title="Lưu ý">Chưa thu phí ngay hôm nay.</Alert>
            <Alert tone="success" title="Đã gửi yêu cầu thuê tàu">
              Mã yêu cầu SX-4K2Q9X.
            </Alert>
            <Alert tone="error" title="Vui lòng kiểm tra các mục được đánh dấu." />
          </div>
          <div className="mt-8 grid gap-4 lg:grid-cols-3">
            <EmptyState icon={<Sailboat strokeWidth={1.5} />} title="Không có du thuyền phù hợp" text="Thử chọn vịnh biển khác." action={<Button size="sm">Xóa bộ lọc</Button>} />
            <EmptyState icon={<Heart strokeWidth={1.5} />} title="Chưa lưu du thuyền nào" text="Nhấn trái tim để lưu tàu quan tâm." />
            <EmptyState icon={<Inbox strokeWidth={1.5} />} title="Chưa có tin nhắn" text="Các yêu cầu đã gửi sẽ xuất hiện tại đây." />
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button variant="outline" onClick={() => toast('Đã lưu Hải Âu Bạc vào danh sách quan tâm')}>
              Hiện thông báo
            </Button>
            <Button variant="outline" onClick={() => toast('Không thể kết nối tới Sóng Xanh Du Thuyền.', 'error')}>
              Hiện thông báo lỗi
            </Button>
          </div>
        </Section>

        <Section id="overlays" title="Hộp thoại & lớp phủ">
          <p className="max-w-[640px] text-[15px] text-muted">Hộp thoại, ngăn kéo và lịch bật lên đều khóa tiêu điểm bàn phím, đóng bằng phím Esc và trả lại tiêu điểm về nút vừa nhấn.</p>
          <Button className="mt-6" onClick={() => setModal(true)}>
            Mở hộp thoại mẫu
          </Button>
          <Modal open={modal} onClose={() => setModal(false)} title="Hủy yêu cầu thuê tàu này?" footer={<><Button variant="outline" onClick={() => setModal(false)}>Giữ lại</Button><Button onClick={() => setModal(false)}>Xác nhận hủy</Button></>}>
            Yêu cầu giữ lịch tàu Hải Âu Bạc sẽ được giải phóng. Chưa có khoản phí nào được thu.
          </Modal>
        </Section>
      </Container>
    </>
  )
}
