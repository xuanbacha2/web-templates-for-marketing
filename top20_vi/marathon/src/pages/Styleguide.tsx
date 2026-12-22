import { Heart, Menu, Search, SearchX, Star } from 'lucide-react'
import { motion } from 'motion/react'
import { useState, type ReactNode } from 'react'

import { Accordion } from '../components/Accordion'
import { ArrowDisc, ArrowPill, Button, ButtonLink, IconButton, type Variant } from '../components/Button'
import { AnnouncementCard, Card, NewsCard, PhotoCard } from '../components/Cards'
import { Chip, Tag } from '../components/Chip'
import { Countdown } from '../components/Countdown'
import { CourseMap, ElevationProfile } from '../components/CourseMap'
import { Checkbox, FormError, Input, RadioCard, Select, Textarea } from '../components/Field'
import { EmptyState, Progress, SectionTitle, Skeleton, Stat } from '../components/Layout'
import { Logo } from '../components/Logo'
import { Modal } from '../components/Overlay'
import { Segmented } from '../components/Segmented'
import { SocialIcon } from '../components/SocialIcon'
import { SponsorStrip } from '../components/Sponsors'
import { Stepper } from '../components/Stepper'
import { useToast } from '../components/Toast'
import { PageSheet, TopSheet } from '../components/TopSheet'
import { IMAGES, NEWS, SITE } from '../content'
import { getCourse, profile } from '../lib/course'
import { useDocumentTitle } from '../lib/useDocumentTitle'

const COLORS: { name: string; token: string; hex: string; use: string }[] = [
  { name: 'Nền trang', token: '--color-page', hex: '#ccd6fb', use: 'Nền xanh lam nhạt sau các khối trắng' },
  { name: 'Khối nội dung', token: '--color-sheet', hex: '#ffffff', use: 'Các khung bo góc màu trắng' },
  { name: 'Tím chủ đạo', token: '--color-iris', hex: '#5a53b4', use: 'Khung Hero, nút chính, chân trang' },
  { name: 'Tím đậm', token: '--color-iris-deep', hex: '#463f9c', use: 'Hover, vòng focus, thanh tiến độ' },
  { name: 'Chữ tím (AA)', token: '--color-iris-ink', hex: '#4a43a3', use: 'Liên kết và điểm nhấn trên nền trắng' },
  { name: 'Tím nhạt', token: '--color-iris-soft', hex: '#8c86d6', use: 'Đường lộ trình, viền khi hover' },
  { name: 'Nền phủ nhạt', token: '--color-tint', hex: '#eceefc', use: 'Thanh menu, đếm ngược, thẻ thông báo' },
  { name: 'Nền phủ phụ', token: '--color-tint-2', hex: '#f5f6fe', use: 'Khối FAQ và khu vực phụ trợ' },
  { name: 'Đường kẻ', token: '--color-line', hex: '#dcdff3', use: 'Viền khung và vạch phân cách' },
  { name: 'Chữ chính', token: '--color-ink', hex: '#1c1c2b', use: 'Tiêu đề và văn bản nội dung' },
  { name: 'Chữ phụ', token: '--color-muted', hex: '#5c5d72', use: 'Chú thích và nhãn phụ (đạt chuẩn AA)' },
  { name: 'Chữ trên nền tím', token: '--color-on-iris-muted', hex: '#e4e2fa', use: 'Đoạn mô tả đặt trên nền tím' },
  { name: 'Xanh ngọc', token: '--color-mint', hex: '#2f9e74', use: 'Điểm cổ vũ, trạng thái mở đăng ký' },
  { name: 'Vàng hổ phách', token: '--color-amber', hex: '#e8a33a', use: 'Trạm năng lượng, cảnh báo sắp hết BIB' },
  { name: 'Đỏ cảnh báo', token: '--color-danger', hex: '#c42a3c', use: 'Thông báo lỗi, chốt y tế' },
  { name: 'Màu sông', token: '--color-water', hex: '#b9c8f6', use: 'Sông Sài Gòn trên bản đồ SVG' },
]

const TYPE = [
  { name: 'Tiêu đề lớn', cls: 'text-[3rem] leading-[1.15] font-semibold', size: '48 / 600' },
  { name: 'H1', cls: 'text-[2.5rem] leading-[1.12] font-semibold', size: '40 / 600' },
  { name: 'H2', cls: 'text-[2.2rem] leading-[1.15] font-semibold', size: '35.2 / 600' },
  { name: 'H3', cls: 'text-[1.4rem] font-semibold', size: '22.4 / 600' },
  { name: 'Tiêu đề thẻ', cls: 'text-[1.15rem] font-semibold', size: '18.4 / 600' },
  { name: 'Văn bản', cls: 'text-[0.95rem] leading-relaxed', size: '15.2 / 400' },
  { name: 'Chữ nhỏ', cls: 'text-[0.8rem] text-muted', size: '12.8 / 400' },
  { name: 'Nhãn mục', cls: 'text-[0.75rem] font-semibold tracking-[0.18em] uppercase text-iris-ink', size: '12 / 600, +0.18em' },
]

const RADII = [
  ['xs', '6px'],
  ['sm', '10px'],
  ['md', '14px'],
  ['lg', '20px'],
  ['xl', '28px'],
  ['pill', '999px'],
]
const SHADOWS = ['card', 'raise', 'float']
const SPACING = [4, 8, 12, 16, 24, 32, 48, 64]
const MOTION = [
  { name: 'nhanh (fast)', value: '160ms', use: 'Đổi màu nút, chip lọc' },
  { name: 'cơ bản (base)', value: '320ms', use: 'Xoay mũi tên, đóng mở FAQ' },
  { name: 'chậm (slow)', value: '700ms', use: 'Hiện khối khi cuộn trang' },
  { name: 'trình chiếu', value: '6000ms', use: 'Chu kỳ chuyển ảnh Hero' },
  { name: 'ease-out-soft', value: 'cubic-bezier(.22,1,.36,1)', use: 'Đường cong mặc định' },
  { name: 'ease-spring', value: 'cubic-bezier(.34,1.56,.64,1)', use: 'Đĩa mũi tên tương tác' },
]

function Block({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <PageSheet labelledBy={id} className="p-5 sm:p-8">
      <h2 id={id} className="text-[1.4rem] font-semibold">
        {title}
      </h2>
      <div className="mt-5">{children}</div>
    </PageSheet>
  )
}

function Labelled({ label, children, onIris }: { label: string; children: ReactNode; onIris?: boolean }) {
  return (
    <div className="flex flex-col items-start gap-2">
      <span className={`text-[0.7rem] font-medium tracking-[0.08em] uppercase ${onIris ? 'text-white' : 'text-muted'}`}>{label}</span>
      {children}
    </div>
  )
}

export function Styleguide() {
  useDocumentTitle('Hệ thống giao diện')
  const toast = useToast()
  const [modal, setModal] = useState(false)
  const [replay, setReplay] = useState(0)
  const [seg, setSeg] = useState<'a' | 'b' | 'c'>('a')
  const [chip, setChip] = useState(true)
  const [radio, setRadio] = useState('marathon')
  const [km, setKm] = useState(21)
  const course = getCourse('marathon')
  const variants: Variant[] = ['primary', 'light', 'soft', 'outline', 'ghost', 'danger']

  return (
    <>
      <TopSheet>
        <div className="on-iris rounded-[var(--radius-lg)] bg-iris px-6 py-10 text-white sm:px-10">
          <p className="text-[0.75rem] font-semibold tracking-[0.18em] text-on-iris-muted uppercase">Hệ thống thiết kế</p>
          <h1 className="mt-2 text-[2rem] font-semibold sm:text-[2.7rem]">Chuẩn giao diện {SITE.short}</h1>
          <p className="mt-3 max-w-2xl text-[0.92rem] text-on-iris-muted">Tổng hợp toàn bộ bảng màu, bộ chữ Be Vietnam Pro và các thành phần tương tác thật đang dùng trên Concept Demo.</p>
        </div>
      </TopSheet>

      <Block id="sg-colour" title="Bảng màu">
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
          {COLORS.map((c) => (
            <li key={c.token}>
              <div className="h-16 rounded-[var(--radius-md)] border border-line" style={{ background: c.hex }} />
              <p className="mt-2 text-[0.8rem] font-semibold">{c.name}</p>
              <p className="font-mono text-[0.72rem] text-muted">{c.hex}</p>
              <p className="text-[0.72rem] text-muted">{c.use}</p>
            </li>
          ))}
        </ul>
      </Block>

      <Block id="sg-type" title="Chữ viết · Be Vietnam Pro">
        <ul className="divide-y divide-line">
          {TYPE.map((t) => (
            <li key={t.name} className="grid gap-2 py-3 sm:grid-cols-[180px_1fr] sm:items-baseline">
              <span className="text-[0.75rem] text-muted">
                {t.name} · {t.size}
              </span>
              <span className={t.cls}>Bước chạy vì một Việt Nam vượt trội</span>
            </li>
          ))}
        </ul>
      </Block>

      <Block id="sg-space" title="Khoảng cách, bo góc, bóng đổ">
        <div className="grid gap-8 lg:grid-cols-3">
          <div>
            <h3 className="text-sm font-semibold">Khoảng cách (px)</h3>
            <ul className="mt-3 space-y-2">
              {SPACING.map((s) => (
                <li key={s} className="flex items-center gap-3 text-[0.8rem]">
                  <span className="tabular w-8 text-muted">{s}</span>
                  <span className="h-3 rounded-full bg-iris" style={{ width: s * 2 }} />
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold">Độ bo góc</h3>
            <ul className="mt-3 grid grid-cols-3 gap-3">
              {RADII.map(([n, v]) => (
                <li key={n} className="text-center text-[0.75rem]">
                  <div className="mx-auto size-14 border-2 border-iris bg-tint" style={{ borderRadius: v }} />
                  <p className="mt-1.5 font-medium">{n}</p>
                  <p className="text-muted">{v}</p>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold">Đổ bóng</h3>
            <ul className="mt-3 grid grid-cols-3 gap-4">
              {SHADOWS.map((s) => (
                <li key={s} className="text-center text-[0.75rem]">
                  <div className="h-16 rounded-[var(--radius-md)] bg-white" style={{ boxShadow: `var(--shadow-${s})` }} />
                  <p className="mt-2 font-medium">{s}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Block>

      <Block id="sg-motion" title="Chuyển động">
        <div className="grid gap-6 lg:grid-cols-[1fr_1fr]">
          <ul className="divide-y divide-line text-[0.85rem]">
            {MOTION.map((m) => (
              <li key={m.name} className="flex justify-between gap-4 py-2">
                <span className="font-medium">{m.name}</span>
                <span className="font-mono text-[0.75rem] text-muted">{m.value}</span>
                <span className="hidden text-muted sm:inline">{m.use}</span>
              </li>
            ))}
          </ul>
          <div>
            <div key={replay} className="flex flex-wrap items-center gap-4">
              <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }} className="rounded-[var(--radius-md)] bg-iris px-4 py-3 text-sm text-white">
                Hiện dần · chậm
              </motion.div>
              <motion.span initial={{ rotate: 0 }} animate={{ rotate: 45 }} transition={{ duration: 0.32, ease: [0.34, 1.56, 0.64, 1], delay: 0.3 }} className="inline-block">
                <ArrowDisc tone="iris" />
              </motion.span>
              <div className="h-2 w-40 overflow-hidden rounded-full bg-tint">
                <div className="h-full origin-left animate-[progress_2s_linear_both] rounded-full bg-iris" />
              </div>
            </div>
            <Button variant="soft" size="sm" className="mt-5" onClick={() => setReplay((r) => r + 1)}>
              Chạy lại hiệu ứng
            </Button>
            <p className="mt-2 text-[0.78rem] text-muted">Khi người dùng bật chế độ giảm chuyển động trên hệ điều hành, hiệu ứng tự động rút gọn.</p>
          </div>
        </div>
      </Block>

      <Block id="sg-buttons" title="Nút bấm">
        <div className="overflow-x-auto">
          <table className="text-left text-[0.75rem]">
            <thead className="text-muted">
              <tr>
                {['Biến thể', 'Mặc định', 'Di chuột', 'Focus', 'Đang nhấn', 'Vô hiệu', 'Đang tải'].map((h) => (
                  <th key={h} scope="col" className="px-2 pb-3 font-medium">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {variants.map((v) => (
                <tr key={v}>
                  <th scope="row" className="px-2 py-2 font-medium">
                    {v}
                  </th>
                  <td className="px-2 py-2"><Button variant={v}>Đăng ký</Button></td>
                  <td className="px-2 py-2"><Button variant={v} force="hover">Đăng ký</Button></td>
                  <td className="px-2 py-2"><Button variant={v} force="focus">Đăng ký</Button></td>
                  <td className="px-2 py-2"><Button variant={v} force="pressed">Đăng ký</Button></td>
                  <td className="px-2 py-2"><Button variant={v} disabled>Đăng ký</Button></td>
                  <td className="px-2 py-2"><Button variant={v} loading>Đăng ký</Button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-6 flex flex-wrap items-end gap-6">
          <Labelled label="Kích thước">
            <div className="flex items-center gap-2">
              <Button size="sm">Nhỏ</Button>
              <Button>Vừa</Button>
              <Button size="lg">Lớn</Button>
            </div>
          </Labelled>
          <Labelled label="Nút liên kết">
            <ButtonLink to="/enter" icon={<Heart aria-hidden className="size-4" />}>Có biểu tượng</ButtonLink>
          </Labelled>
          <Labelled label="Nút biểu tượng">
            <div className="flex gap-2">
              <IconButton aria-label="Menu"><Menu className="size-4" /></IconButton>
              <IconButton aria-label="Tìm kiếm" tone="white"><Search className="size-4" /></IconButton>
              <IconButton aria-label="Đánh dấu" tone="ghost"><Star className="size-4" /></IconButton>
              <IconButton aria-label="Đánh dấu (di chuột)" tone="soft" force="hover"><Star className="size-4" /></IconButton>
              <IconButton aria-label="Vô hiệu" disabled><Star className="size-4" /></IconButton>
            </div>
          </Labelled>
        </div>
        <div className="on-iris mt-6 flex flex-wrap items-center gap-6 rounded-[var(--radius-lg)] bg-iris p-6">
          <Labelled onIris label="Nút mũi tên">
            <ArrowPill to="/enter">Đăng ký BIB ngay</ArrowPill>
          </Labelled>
          <Labelled onIris label="Di chuột">
            <ArrowPill to="/enter" force="hover">Đăng ký BIB ngay</ArrowPill>
          </Labelled>
          <Labelled onIris label="Focus">
            <ArrowPill to="/enter" force="focus">Đăng ký BIB ngay</ArrowPill>
          </Labelled>
          <Labelled onIris label="Đĩa mũi tên">
            <div className="flex gap-2">
              <ArrowDisc tone="white" />
              <ArrowDisc tone="glass" />
              <ArrowDisc tone="outline" />
            </div>
          </Labelled>
        </div>
      </Block>

      <Block id="sg-forms" title="Biểu mẫu nhập liệu">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <Input label="Mặc định" placeholder="ban@email.vn" />
          <Input label="Di chuột" placeholder="ban@email.vn" force="hover" />
          <Input label="Focus" defaultValue="quan.runner@email.vn" force="focus" />
          <Input label="Báo lỗi" defaultValue="quan@" error="Vui lòng nhập địa chỉ email hợp lệ." />
          <Input label="Đã khóa" defaultValue="Đã xác nhận" disabled />
          <Input label="Có gợi ý" optional hint="Dùng để phân nhóm xuất phát." placeholder="3:55" />
          <Select label="Chọn mục" defaultValue="">
            <option value="">Chọn size…</option>
            <option>M</option>
          </Select>
          <Select label="Chọn lỗi" error="Vui lòng chọn size áo." defaultValue="">
            <option value="">Chọn size…</option>
          </Select>
          <Textarea label="Khung đoạn văn" className="sm:col-span-2" placeholder="Chia sẻ mục tiêu mùa giải của bạn" />
          <div className="space-y-1">
            <Checkbox label="Chưa chọn" />
            <Checkbox label="Đã chọn" defaultChecked />
            <Checkbox label="Vô hiệu" disabled />
            <Checkbox label="Báo lỗi" error="Cần đồng ý điều lệ để tiếp tục." />
          </div>
          <div className="space-y-2">
            <RadioCard name="sg-r" value="marathon" checked={radio === 'marathon'} onChange={setRadio} title="Marathon 42,2 km" meta="1.490.000đ · xuất phát 03:30" />
            <RadioCard name="sg-r" value="half" checked={radio === 'half'} onChange={setRadio} title="Bán Marathon 21,1 km" meta="1.190.000đ · xuất phát 04:30" />
            <RadioCard name="sg-r" value="5k" checked={false} onChange={setRadio} title="Đã khóa" meta="Hết suất Early Bird" disabled />
          </div>
        </div>
        <div className="mt-5">
          <FormError>Vui lòng kiểm tra lại các mục được đánh dấu đỏ.</FormError>
        </div>
      </Block>

      <Block id="sg-select" title="Bộ lọc, nhãn trạng thái và tiến độ">
        <div className="flex flex-wrap items-end gap-6">
          <Labelled label="Thanh chuyển tab">
            <Segmented label="Demo" options={[{ id: 'a', label: '42,2 km' }, { id: 'b', label: '21,1 km' }, { id: 'c', label: '10 km' }]} value={seg} onChange={setSeg} />
          </Labelled>
          <Labelled label="Trên nền tím">
            <div className="rounded-full bg-iris p-2">
              <Segmented tone="iris" size="sm" label="Demo nền tím" options={[{ id: 'a', label: '42,2 km' }, { id: 'b', label: '21,1 km' }, { id: 'c', label: '10 km' }]} value={seg} onChange={setSeg} />
            </div>
          </Labelled>
          <Labelled label="Thẻ lọc">
            <div className="flex gap-2">
              <Chip pressed={chip} swatch="#2f7fd8" onClick={() => setChip((c) => !c)}>Tiếp nước</Chip>
              <Chip pressed={false} force="hover">Di chuột</Chip>
              <Chip pressed={false} force="focus">Focus</Chip>
              <Chip pressed={false} disabled>Vô hiệu</Chip>
            </div>
          </Labelled>
        </div>
        <div className="mt-6 flex flex-wrap items-center gap-2">
          <Tag>Chủ đạo</Tag>
          <Tag tone="tint">Nhãn phụ</Tag>
          <Tag tone="mint">Đang mở</Tag>
          <Tag tone="amber">Đăng ký nhanh</Tag>
          <Tag tone="danger">Hết suất</Tag>
          <Tag tone="ink">13,0 km</Tag>
          <SocialIcon id="instagram" />
          <SocialIcon id="youtube" />
        </div>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          <div className="space-y-3">
            <Progress value={72} label="Tiến độ mẫu" />
            <Progress value={99} label="Sắp hết suất BIB" tone="danger" />
            <Progress value={40} label="Đã hoàn thành" tone="mint" />
          </div>
          <Stepper steps={['Thông tin VĐV', 'Tiện ích thêm', 'Thanh toán']} current={1} />
          <div className="flex gap-6">
            <Stat value="350" label="ngày nữa xuất phát" />
            <Stat value="2:19:42" label="kỷ lục đường chạy" />
          </div>
        </div>
      </Block>

      <Block id="sg-cards" title="Thẻ nội dung và hình ảnh">
        <div className="grid gap-4 lg:grid-cols-[1fr_1.4fr]">
          <PhotoCard image={IMAGES.program} alt="Vận động viên chạy đường dài sáng sớm" title="Giáo án 16 tuần & Tính Pace" body="Thẻ ảnh có lớp chuyển tối đọc chữ rõ nét." className="min-h-80" />
          <div className="flex flex-col gap-3">
            <AnnouncementCard to="/enter" title="Thông báo nổi bật" body="Thẻ nền tím kèm nút đĩa mũi tên trắng." featured />
            <AnnouncementCard to="/charity" title="Thông báo tiêu chuẩn" body="Thẻ nền phủ nhạt kèm đĩa mũi tên có viền." />
            <AnnouncementCard to="/charity" title="Trạng thái di chuột" body="Nâng nhẹ 2px và đậm nền khi tương tác." force="hover" />
          </div>
        </div>
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          <NewsCard to={`/news/${NEWS[0].slug}`} image={NEWS[0].image} alt={NEWS[0].alt} label={NEWS[0].label} title={NEWS[0].title} />
          <Countdown dateLabel={SITE.dateLabel} timeLabel={SITE.timeLabel} className="min-h-44 self-start" />
          <Card className="self-start">
            <h3 className="font-semibold">Thẻ trắng tiêu chuẩn</h3>
            <p className="mt-1 text-sm text-muted">Dùng cho thông tin cự ly, thống kê và danh sách trên các trang con.</p>
          </Card>
        </div>
      </Block>

      <Block id="sg-data" title="Bản đồ cung đường & Biểu đồ độ cao">
        <div className="grid gap-4 lg:grid-cols-[1.3fr_1fr]">
          <div className="overflow-hidden rounded-[var(--radius-lg)]">
            <CourseMap course={course} km={km} layers={['water', 'energy', 'medical', 'cheer']} runners={[{ id: 'a', km: km + 4, label: 'Hoàng Lâm', color: '#e8505b' }]} />
          </div>
          <div className="rounded-[var(--radius-lg)] bg-tint-2 p-4">
            <ElevationProfile course={course} data={profile(course)} km={km} onScrub={setKm} stations={course.stations} />
            <p className="mt-3 text-[0.8rem] text-muted">Kéo trên biểu đồ độ cao: điểm đánh dấu và vệt lộ trình chạy theo ({km.toFixed(1)} km).</p>
          </div>
        </div>
      </Block>

      <Block id="sg-states" title="Thông báo phản hồi, trạng thái rỗng và tải dữ liệu">
        <div className="grid gap-4 md:grid-cols-3">
          <EmptyState icon={<SearchX className="size-5" />} title="Không có VĐV nào khớp" body="Khối hiển thị khi không tìm thấy dữ liệu kèm nút thao tác nhanh." action={<Button variant="soft" size="sm">Xóa bộ lọc</Button>} />
          <div className="space-y-2" role="status" aria-label="Ví dụ đang tải">
            <Skeleton className="h-14" />
            <Skeleton className="h-14" />
            <Skeleton className="h-14" />
          </div>
          <div className="space-y-3">
            <Button onClick={() => toast('Đã lưu thay đổi. Đây là thông báo Toast.')}>Hiện thông báo Toast</Button>
            <Button variant="outline" onClick={() => setModal(true)}>
              Mở hộp thoại Modal
            </Button>
          </div>
        </div>
        <Accordion className="mt-6 max-w-xl" defaultOpen={['b']} force="hover" items={[{ id: 'a', title: 'Mục câu hỏi đang đóng', body: 'Nội dung trả lời chi tiết.' }, { id: 'b', title: 'Mục câu hỏi đang mở', body: 'Mục đang mở hiển thị nút tròn tím và đổ bóng nổi bật hơn.' }]} />
      </Block>

      <Block id="sg-brand" title="Nhận diện thương hiệu">
        <div className="flex flex-wrap items-center gap-6">
          <Logo />
          <div className="rounded-[var(--radius-md)] bg-iris p-3">
            <Logo tone="light" />
          </div>
        </div>
        <div className="mt-8">
          <SectionTitle>Dải đối tác đồng hành</SectionTitle>
          <SponsorStrip className="mt-6" />
        </div>
      </Block>

      <Modal open={modal} onClose={() => setModal(false)} title="Tiêu đề hộp thoại" description="Vòng focus được khóa bên trong; nhấn Esc để đóng và quay lại nút mở.">
        <Input label="Ô nhập mẫu" data-autofocus />
        <div className="mt-5 flex justify-end gap-2">
          <Button variant="outline" onClick={() => setModal(false)}>
            Hủy
          </Button>
          <Button onClick={() => setModal(false)}>Xong</Button>
        </div>
      </Modal>
    </>
  )
}
