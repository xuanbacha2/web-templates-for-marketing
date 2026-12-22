import { Plus, RotateCcw, Search, Trash2 } from 'lucide-react'
import { useState, type FormEvent } from 'react'

import { Badge, type BadgeTone } from '../components/Badge'
import { Button, IconButton } from '../components/Button'
import { Chip } from '../components/Chip'
import { EmptyState } from '../components/EmptyState'
import { Field, Input, Select } from '../components/Field'
import { Meter } from '../components/Meter'
import { useToast } from '../components/Toast'
import { GUEST_SEED, MEALS, RSVP_LABELS, type Guest, type RsvpStatus } from '../data'
import { uid, useLocalState } from '../lib/store'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import { Stat } from './Planning'

const TONE: Record<RsvpStatus, BadgeTone> = { attending: 'success', declined: 'danger', awaiting: 'mustard' }
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function Guests() {
  useDocumentTitle('Khách mời & RSVP')
  const toast = useToast()
  const [guests, setGuests, reset] = useLocalState<Guest[]>('guests', GUEST_SEED)
  const [filter, setFilter] = useState<RsvpStatus | 'all'>('all')
  const [q, setQ] = useState('')
  const [draft, setDraft] = useState({ name: '', email: '', party: '1', side: 'Nhà gái' as Guest['side'] })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const heads = (s?: RsvpStatus) => guests.filter((g) => !s || g.status === s).reduce((n, g) => n + g.party, 0)
  const shown = guests.filter((g) => (filter === 'all' || g.status === filter) && g.name.toLowerCase().includes(q.trim().toLowerCase()))
  const patch = (id: string, p: Partial<Guest>) => setGuests(guests.map((g) => (g.id === id ? { ...g, ...p } : g)))
  const add = (e: FormEvent) => {
    e.preventDefault()
    const errs: Record<string, string> = {}
    if (draft.name.trim().length < 2) errs.name = 'Nhập tên khách mời hoặc hộ gia đình.'
    if (draft.email && !EMAIL.test(draft.email.trim())) errs.email = 'Nhập email hợp lệ hoặc để trống.'
    const party = Number(draft.party)
    if (!Number.isInteger(party) || party < 1 || party > 12) errs.party = 'Số người mỗi nhóm từ 1 đến 12.'
    setErrors(errs)
    if (Object.keys(errs).length) return
    setGuests([...guests, { id: uid(), name: draft.name.trim(), email: draft.email.trim(), party, side: draft.side, status: 'awaiting', meal: MEALS[0] }])
    setDraft({ ...draft, name: '', email: '', party: '1' })
    toast(`Đã thêm ${draft.name.trim()} vào danh sách khách`)
  }
  const replied = heads('attending') + heads('declined')
  return (
    <div className="flex flex-col gap-10">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Stat label="Tổng số khách mời" value={String(heads())} note={`${guests.length} thiệp / nhóm khách`} />
        <Stat label="Xác nhận tham dự" value={String(heads('attending'))} tone="success" note="Con số thực tế để đặt bàn tiệc" />
        <Stat label="Báo bận" value={String(heads('declined'))} />
        <Stat label="Chưa phản hồi" value={String(heads('awaiting'))} note={heads('awaiting') ? 'Nên nhắn nhắc nhẹ trước tiệc 2 tuần' : 'Tất cả khách đã phản hồi'} />
      </div>
      <div className="flex flex-col gap-2">
        <div className="flex justify-between text-[13px] text-muted">
          <span>Tiến độ phản hồi RSVP</span>
          <span className="tabular-nums">
            {replied} / {heads()} khách
          </span>
        </div>
        <Meter value={replied} max={heads()} label="Tiến độ phản hồi RSVP" />
      </div>

      <form onSubmit={add} noValidate className="grid gap-4 rounded-[var(--radius-md)] border border-line p-5 sm:grid-cols-2 lg:grid-cols-[1.4fr_1.4fr_0.6fr_0.8fr_auto] lg:items-start">
        <Field label="Tên khách / hộ gia đình" error={errors.name}>
          <Input placeholder="Gia đình anh Tuấn – chị Mai" value={draft.name} onChange={(e) => setDraft({ ...draft, name: e.target.value })} />
        </Field>
        <Field label="Email" optional error={errors.email}>
          <Input type="email" placeholder="khachmoi@demo.vn" value={draft.email} onChange={(e) => setDraft({ ...draft, email: e.target.value })} />
        </Field>
        <Field label="Số người" error={errors.party}>
          <Input inputMode="numeric" value={draft.party} onChange={(e) => setDraft({ ...draft, party: e.target.value.replace(/\D/g, '') })} />
        </Field>
        <Field label="Khách phía">
          <Select value={draft.side} onChange={(e) => setDraft({ ...draft, side: e.target.value as Guest['side'] })}>
            <option>Nhà gái</option>
            <option>Nhà trai</option>
            <option>Bạn chung</option>
          </Select>
        </Field>
        <Button type="submit" icon={<Plus className="size-4" aria-hidden />} className="lg:mt-[30px]">
          Thêm khách
        </Button>
      </form>

      <div className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <div className="scrollbar-none -mx-1 flex gap-2 overflow-x-auto px-1" role="group" aria-label="Lọc theo trạng thái phản hồi">
            <Chip active={filter === 'all'} onClick={() => setFilter('all')}>
              Tất cả
            </Chip>
            {(Object.keys(RSVP_LABELS) as RsvpStatus[]).map((s) => (
              <Chip key={s} active={filter === s} onClick={() => setFilter(s)}>
                {RSVP_LABELS[s]}
              </Chip>
            ))}
          </div>
          <div className="relative ml-auto w-full sm:w-64">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted" aria-hidden />
            <Input aria-label="Tìm tên khách mời" placeholder="Tìm tên khách mời" value={q} onChange={(e) => setQ(e.target.value)} className="h-10 rounded-full pl-10 text-[14px]" />
          </div>
          <Button
            variant="ghost"
            size="sm"
            icon={<RotateCcw className="size-4" aria-hidden />}
            onClick={() => {
              reset()
              toast('Đã khôi phục danh sách khách mẫu')
            }}
          >
            Khôi phục mẫu
          </Button>
        </div>
        {shown.length === 0 ? (
          <EmptyState
            title={guests.length ? 'Không tìm thấy khách phù hợp' : 'Chưa có khách mời nào'}
            body={guests.length ? 'Thử bỏ lọc trạng thái hoặc xóa từ khóa tìm kiếm.' : 'Thêm khách mời hoặc hộ gia đình đầu tiên ở biểu mẫu phía trên.'}
            action={
              guests.length ? (
                <Button
                  variant="outline"
                  onClick={() => {
                    setFilter('all')
                    setQ('')
                  }}
                >
                  Hiện tất cả khách
                </Button>
              ) : undefined
            }
          />
        ) : (
          <div className="relative overflow-x-auto rounded-[var(--radius-md)] border border-line">
            <table className="w-full min-w-[740px] text-left text-[14px]">
              <caption className="sr-only">Danh sách khách mời, trạng thái RSVP và lựa chọn thực đơn</caption>
              <thead className="bg-paper text-[13px] text-muted">
                <tr>
                  <th scope="col" className="px-4 py-3 font-medium">Khách mời</th>
                  <th scope="col" className="px-4 py-3 font-medium">Phía</th>
                  <th scope="col" className="px-4 py-3 font-medium">Số người</th>
                  <th scope="col" className="px-4 py-3 font-medium">Phản hồi RSVP</th>
                  <th scope="col" className="px-4 py-3 font-medium">Thực đơn</th>
                  <th scope="col" className="px-4 py-3"><span className="sr-only">Thao tác</span></th>
                </tr>
              </thead>
              <tbody>
                {shown.map((g) => (
                  <tr key={g.id} className="border-t border-line">
                    <td className="px-4 py-3">
                      <span className="block text-ink">{g.name}</span>
                      {g.email && <span className="text-[13px] text-muted">{g.email}</span>}
                    </td>
                    <td className="px-4 py-3 text-ink">{g.side}</td>
                    <td className="px-4 py-3 text-ink tabular-nums">{g.party}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <Badge tone={TONE[g.status]} className="hidden xl:inline-flex">{RSVP_LABELS[g.status]}</Badge>
                        <Select aria-label={`Phản hồi của ${g.name}`} value={g.status} onChange={(e) => patch(g.id, { status: e.target.value as RsvpStatus })} className="h-10 w-40 text-[14px]">
                          {(Object.keys(RSVP_LABELS) as RsvpStatus[]).map((s) => (
                            <option key={s} value={s}>{RSVP_LABELS[s]}</option>
                          ))}
                        </Select>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <Select aria-label={`Thực đơn cho ${g.name}`} value={g.meal} disabled={g.status === 'declined'} onChange={(e) => patch(g.id, { meal: e.target.value })} className="h-10 w-44 text-[14px]">
                        {MEALS.map((m) => (
                          <option key={m}>{m}</option>
                        ))}
                      </Select>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <IconButton
                        tone="bare"
                        size="sm"
                        aria-label={`Xóa ${g.name}`}
                        onClick={() => {
                          setGuests(guests.filter((x) => x.id !== g.id))
                          toast(`Đã xóa ${g.name} khỏi danh sách`)
                        }}
                      >
                        <Trash2 className="size-4" aria-hidden />
                      </IconButton>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}
