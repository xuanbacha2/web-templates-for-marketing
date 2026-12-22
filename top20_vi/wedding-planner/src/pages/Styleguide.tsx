import { Heart, Plus } from 'lucide-react'
import { useState, type ReactNode } from 'react'

import { Accordion } from '../components/Accordion'
import { Badge } from '../components/Badge'
import { Button, ButtonLink, IconButton } from '../components/Button'
import { Card } from '../components/Card'
import { Chip } from '../components/Chip'
import { EmptyState } from '../components/EmptyState'
import { Checkbox, Field, Input, Select, Textarea } from '../components/Field'
import { Marquee } from '../components/Marquee'
import { Meter } from '../components/Meter'
import { Modal } from '../components/Modal'
import { NavTabs } from '../components/NavTabs'
import { Photo } from '../components/Photo'
import { Segmented } from '../components/Segmented'
import { TiltPhoto } from '../components/TiltPhoto'
import { useToast } from '../components/Toast'
import { MARQUEE } from '../data'
import { useDocumentTitle } from '../lib/useDocumentTitle'

const COLORS = [
  ['canvas', '#e8e7e3', 'Nền trang'],
  ['canvas-2', '#dfded9', 'Thanh trượt, trạng thái nhấn'],
  ['paper', '#f7f6f1', 'Thẻ và dải nền kem'],
  ['sand', '#d8d5c8', 'Hình tròn, ảnh đại diện'],
  ['line', '#c6c5bf', 'Viền khung chính'],
  ['line-soft', '#d6d5cf', 'Đường chia phụ'],
  ['ink', '#1d1d1b', 'Tiêu đề, nút chính'],
  ['body', '#3a3a36', 'Văn bản chính'],
  ['muted', '#5c5c57', 'Chữ phụ'],
  ['faint', '#76766f', 'Danh mục lớn khi chưa chọn'],
  ['mustard', '#d9a90a', 'Màu nhấn hoa cải'],
  ['mustard-soft', '#f4e6b4', 'Nhãn nhấn dịu'],
  ['mustard-ink', '#765a00', 'Chữ trên nền vàng dịu'],
  ['rose', '#c8352e', 'Chấm tròn, biểu tượng tim'],
  ['sage-soft', '#e3e9df', 'Nền xanh dịu'],
  ['success', '#3f6a3a', 'Trạng thái hoàn tất'],
  ['danger', '#a8322a', 'Cảnh báo & lỗi'],
] as const

const TYPE = [
  ['Display XL', 'display text-[82px]', 'Cormorant Garamond 82/1.08, tiêu đề mở màn'],
  ['Display L', 'display text-[60px]', 'Tiêu đề khối lớn'],
  ['Display M', 'display text-[38px]', 'Tiêu đề thẻ và tiểu mục'],
  ['Display S', 'display text-[28px]', 'Mục danh sách, trích dẫn'],
  ['Body L', 'text-[17px] leading-relaxed', 'Be Vietnam Pro 17, bài kể chuyện'],
  ['Body', 'text-[15px] leading-relaxed', 'Nội dung mặc định'],
  ['Small', 'text-[13px] text-muted', 'Nhãn, chú thích'],
] as const

function Block({ title, children, id }: { title: string; children: ReactNode; id: string }) {
  return (
    <section aria-labelledby={id} className="border-t border-line py-12">
      <h2 id={id} className="display mb-8 text-[40px]">
        {title}
      </h2>
      {children}
    </section>
  )
}

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="grid gap-3 border-b border-line-soft py-4 md:grid-cols-[160px_1fr] md:items-center">
      <p className="text-[13px] text-muted">{label}</p>
      <div className="flex flex-wrap items-center gap-3">{children}</div>
    </div>
  )
}

export function Styleguide() {
  useDocumentTitle('Hệ thống thiết kế')
  const toast = useToast()
  const [modal, setModal] = useState(false)
  const [seg, setSeg] = useState<'a' | 'b'>('a')
  const [replay, setReplay] = useState(0)
  return (
    <div className="frame px-5 py-14 sm:px-10 lg:px-20">
      <p className="eyebrow">Hệ thống giao diện</p>
      <h1 className="display mt-3 mb-4 text-[clamp(48px,6vw,82px)]">Hướng dẫn phong cách</h1>
      <p className="mb-10 max-w-xl text-[16px] text-body">Toàn bộ màu sắc, chữ viết và thành phần giao diện của Mùa Yêu Wedding &amp; Events được hiển thị trực tiếp từ component thật.</p>

      <Block title="Bảng màu" id="sg-colour">
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {COLORS.map(([name, hex, use]) => (
            <li key={name} className="flex flex-col gap-2">
              <span className="h-20 rounded-[var(--radius-sm)] border border-line" style={{ background: hex }} />
              <span className="text-[14px] font-medium text-ink">{name}</span>
              <span className="text-[13px] text-muted">
                {hex}, {use}
              </span>
            </li>
          ))}
        </ul>
      </Block>

      <Block title="Chữ viết" id="sg-type">
        {TYPE.map(([n, cls, note]) => (
          <div key={n} className="grid gap-2 border-b border-line-soft py-4 md:grid-cols-[160px_1fr_240px] md:items-baseline">
            <p className="text-[13px] text-muted">{n}</p>
            <p className={`${cls} text-ink`}>Ngày cưới thong thả trọn vẹn</p>
            <p className="text-[13px] text-muted">{note}</p>
          </div>
        ))}
      </Block>

      <Block title="Khoảng cách, bo góc, đổ bóng" id="sg-space">
        <div className="flex flex-wrap items-end gap-4">
          {[4, 8, 12, 16, 24, 32, 48, 80].map((s) => (
            <div key={s} className="flex flex-col items-center gap-2">
              <span className="block bg-ink" style={{ width: s, height: s }} />
              <span className="text-[12px] text-muted">{s}</span>
            </div>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap gap-4">
          {[
            ['xs', '4px'],
            ['sm', '8px'],
            ['md', '16px'],
            ['lg', '24px'],
            ['pill', '999px'],
          ].map(([n, v]) => (
            <div key={n} className="flex flex-col items-center gap-2">
              <span className="block size-20 border border-ink bg-paper" style={{ borderRadius: v }} />
              <span className="text-[12px] text-muted">
                radius-{n} {v}
              </span>
            </div>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap gap-6">
          {['card', 'photo', 'lift'].map((s) => (
            <div key={s} className="flex flex-col items-center gap-3">
              <span className="block h-24 w-36 rounded-[var(--radius-md)] bg-white" style={{ boxShadow: `var(--shadow-${s})` }} />
              <span className="text-[12px] text-muted">shadow-{s}</span>
            </div>
          ))}
        </div>
      </Block>

      <Block title="Chuyển động" id="sg-motion">
        <p className="mb-6 max-w-xl text-[14px] text-body">Đường cong mượt cubic-bezier(0.22, 1, 0.36, 1): nhanh 160ms khi đổi trạng thái, cơ bản 320ms và chậm 900ms khi hiện khối. Tôn trọng thiết lập giảm chuyển động của hệ điều hành.</p>
        <Button variant="outline" size="sm" onClick={() => setReplay((r) => r + 1)}>
          Phát lại chuyển động
        </Button>
        <div key={replay} className="mt-8 grid items-center gap-10 sm:grid-cols-3">
          <p className="display animate-rise text-[40px]">Chuyển động nâng</p>
          <TiltPhoto name="heroBride" alt="Mẫu ảnh nghiêng" tilt={8} className="aspect-[4/5] w-40" />
          <Photo name="butterfly" alt="" className="w-32 animate-float bg-transparent [--tilt:-12deg]" />
        </div>
        <Marquee text={MARQUEE} className="mt-8" />
      </Block>

      <Block title="Nút bấm" id="sg-buttons">
        {(['ink', 'outline', 'light', 'ghost', 'danger'] as const).map((v) => (
          <Row key={v} label={v}>
            <Button variant={v}>Mặc định</Button>
            <Button variant={v} data-force="hover">
              Di chuột
            </Button>
            <Button variant={v} data-force="focus">
              Tiêu điểm
            </Button>
            <Button variant={v} data-force="pressed">
              Đang nhấn
            </Button>
            <Button variant={v} disabled>
              Vô hiệu
            </Button>
            <Button variant={v} loading>
              Đang xử lý
            </Button>
          </Row>
        ))}
        <Row label="Kích thước & biểu tượng">
          <Button size="sm">Nhỏ</Button>
          <Button size="md" arrow>
            Vừa có mũi tên
          </Button>
          <Button size="lg" icon={<Plus className="size-4" aria-hidden />}>
            Lớn có biểu tượng
          </Button>
          <ButtonLink to="/consultation" variant="outline">
            Nút liên kết
          </ButtonLink>
        </Row>
        <Row label="Nút biểu tượng">
          <IconButton aria-label="Viền">
            <Heart className="size-4" aria-hidden />
          </IconButton>
          <IconButton aria-label="Viền khi di chuột" data-force="hover">
            <Heart className="size-4" aria-hidden />
          </IconButton>
          <IconButton aria-label="Nền đen" tone="ink">
            <Heart className="size-4" aria-hidden />
          </IconButton>
          <IconButton aria-label="Nền sáng" tone="light">
            <Heart className="size-4" aria-hidden />
          </IconButton>
          <IconButton aria-label="Đã chọn" pressed tone="light">
            <Heart className="size-4 fill-rose text-rose" aria-hidden />
          </IconButton>
          <IconButton aria-label="Vô hiệu" disabled>
            <Heart className="size-4" aria-hidden />
          </IconButton>
        </Row>
      </Block>

      <Block title="Ô nhập liệu" id="sg-forms">
        <div className="grid gap-6 md:grid-cols-3">
          <Field label="Mặc định" hint="Gợi ý nhỏ nằm ngay dưới ô nhập.">
            <Input placeholder="Minh Anh & Quốc Bảo" />
          </Field>
          <Field label="Di chuột">
            <Input data-force="hover" defaultValue="Đang di chuột" />
          </Field>
          <Field label="Tiêu điểm">
            <Input data-force="focus" defaultValue="Đang nhập liệu" />
          </Field>
          <Field label="Báo lỗi" error="Nhập địa chỉ email hợp lệ, ví dụ minhanh@example.com.">
            <Input defaultValue="minhanh@" />
          </Field>
          <Field label="Vô hiệu">
            <Input disabled defaultValue="Không chỉnh sửa" />
          </Field>
          <Field label="Danh sách chọn">
            <Select defaultValue="Sân vườn">
              <option>Sân vườn</option>
              <option>Biển đảo</option>
            </Select>
          </Field>
          <Field label="Ghi chú dài" optional className="md:col-span-2">
            <Textarea placeholder="Chia sẻ thêm về ngày cưới dự kiến của hai bạn..." />
          </Field>
          <div className="flex flex-col gap-1">
            <Checkbox label="Chưa chọn" />
            <Checkbox label="Đã chọn" defaultChecked />
            <Checkbox label="Vô hiệu" disabled />
          </div>
        </div>
      </Block>

      <Block title="Thành phần chọn lọc" id="sg-select">
        <Row label="Thẻ lọc">
          <Chip>Mặc định</Chip>
          <Chip data-force="hover">Di chuột</Chip>
          <Chip active>Đang chọn</Chip>
          <Chip disabled>Vô hiệu</Chip>
        </Row>
        <Row label="Chuyển nhóm">
          <Segmented
            label="Ví dụ"
            value={seg}
            onChange={setSeg}
            options={[
              { value: 'a', label: 'Tiệc cưới' },
              { value: 'b', label: 'Gia tiên & kỷ niệm' },
            ]}
          />
        </Row>
        <Row label="Thanh tab">
          <NavTabs
            label="Tab mẫu"
            tabs={[
              { to: '/styleguide', label: 'Đang xem' },
              { to: '/planning', label: 'Ngân sách', end: true },
            ]}
          />
        </Row>
        <Row label="Nhãn trạng thái">
          <Badge>Trung tính</Badge>
          <Badge tone="success">Tham dự</Badge>
          <Badge tone="mustard">Chưa phản hồi</Badge>
          <Badge tone="danger">Báo bận</Badge>
          <Badge tone="ink">Hiện tại</Badge>
        </Row>
        <Row label="Thanh tiến độ">
          <div className="flex w-full max-w-md flex-col gap-3">
            <Meter value={40} max={100} label="Mẫu 40%" />
            <Meter value={100} max={80} over label="Mẫu vượt mức" />
          </div>
        </Row>
      </Block>

      <Block title="Thẻ & bề mặt" id="sg-cards">
        <div className="grid gap-4 md:grid-cols-3">
          <Card tone="outline" className="p-6">
            <p className="text-[20px] text-ink">Thẻ viền mảnh</p>
            <p className="mt-2 text-[14px] text-body">Đặt trực tiếp trên nền vải lanh.</p>
          </Card>
          <Card tone="paper" className="p-6">
            <p className="text-[20px] text-ink">Thẻ giấy kem</p>
            <p className="mt-2 text-[14px] text-body">Nền kem dịu, dùng cho thẻ thống kê.</p>
          </Card>
          <Card tone="white" className="p-6">
            <p className="text-[20px] text-ink">Thẻ nền trắng</p>
            <p className="mt-2 text-[14px] text-body">Nổi nhẹ với bóng đổ mềm.</p>
          </Card>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <EmptyState title="Trạng thái trống" body="Hiển thị khi bộ lọc hoặc danh sách chưa có kết quả phù hợp." action={<Button variant="outline">Xóa bộ lọc</Button>} />
          <div className="flex flex-col gap-3">
            <p className="text-[13px] text-muted">Khung chờ tải ảnh</p>
            <div className="skeleton h-40 rounded-[var(--radius-md)]" />
          </div>
        </div>
      </Block>

      <Block title="Hộp thoại & phản hồi" id="sg-overlays">
        <div className="flex flex-wrap gap-3">
          <Button onClick={() => setModal(true)}>Mở hộp thoại</Button>
          <Button variant="outline" onClick={() => toast('Đã lưu vào danh sách yêu thích')}>
            Hiện thông báo nhanh
          </Button>
        </div>
        <Accordion
          className="mt-8"
          items={[
            { q: 'Mục mở rộng đầu tiên', a: 'Mở mượt theo chiều cao và xoay dấu cộng 45 độ.' },
            { q: 'Mục mở rộng thứ hai', a: 'Mỗi thời điểm chỉ mở một mục để trang gọn mắt.' },
          ]}
        />
        <Modal open={modal} onClose={() => setModal(false)} title="Hộp thoại mẫu" description="Giữ tiêu điểm bên trong hộp thoại; nhấn Esc hoặc nền tối để đóng.">
          <div className="flex justify-end gap-3">
            <Button variant="outline" onClick={() => setModal(false)}>
              Hủy
            </Button>
            <Button onClick={() => setModal(false)}>Xác nhận</Button>
          </div>
        </Modal>
      </Block>
    </div>
  )
}
