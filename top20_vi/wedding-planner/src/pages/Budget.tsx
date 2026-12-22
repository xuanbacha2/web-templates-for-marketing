import { Plus, RotateCcw, Trash2, Wand2 } from 'lucide-react'
import { useState, type FormEvent } from 'react'

import { Badge } from '../components/Badge'
import { Button, IconButton } from '../components/Button'
import { Card } from '../components/Card'
import { Checkbox, Field, Input, Select } from '../components/Field'
import { Meter } from '../components/Meter'
import { useToast } from '../components/Toast'
import { BUDGET_CATEGORIES, BUDGET_SEED, type BudgetItem } from '../data'
import { vnd } from '../lib/format'
import { uid, useLocalState } from '../lib/store'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import { Stat } from './Planning'

const num = (s: string) => Math.max(0, Number(s.replace(/,/g, '.').replace(/[^\d.]/g, '')) || 0)

export function Budget() {
  useDocumentTitle('Bảng ngân sách cưới')
  const toast = useToast()
  const [state, setState, reset] = useLocalState('budget', BUDGET_SEED)
  const [draft, setDraft] = useState({ label: '', category: BUDGET_CATEGORIES[0].id, estimate: '' })
  const [errors, setErrors] = useState<{ label?: string; estimate?: string }>({})
  const [totalText, setTotalText] = useState(String(state.total))
  const items = state.items
  const estimated = items.reduce((s, i) => s + i.estimate, 0)
  const spent = items.reduce((s, i) => s + i.actual, 0)
  const paid = items.filter((i) => i.paid).reduce((s, i) => s + (i.actual || i.estimate), 0)
  const committed = items.reduce((s, i) => s + Math.max(i.actual, i.estimate), 0)
  const left = state.total - committed
  const update = (id: string, patch: Partial<BudgetItem>) => setState({ ...state, items: items.map((i) => (i.id === id ? { ...i, ...patch } : i)) })
  const add = (e: FormEvent) => {
    e.preventDefault()
    const errs: typeof errors = {}
    if (draft.label.trim().length < 2) errs.label = 'Nhập tên đầu mục, ví dụ Bánh cưới hoặc Xe rước dâu.'
    if (num(draft.estimate) <= 0) errs.estimate = 'Nhập mức dự trù lớn hơn 0 triệu.'
    setErrors(errs)
    if (Object.keys(errs).length) return
    setState({ ...state, items: [...items, { id: uid(), category: draft.category, label: draft.label.trim(), estimate: num(draft.estimate), actual: 0, paid: false }] })
    setDraft({ ...draft, label: '', estimate: '' })
    toast('Đã thêm đầu mục vào bảng ngân sách')
  }
  const suggest = () => {
    toast('Đang đối chiếu với tỷ trọng ngân sách cưới phổ biến')
    setShowSplit(true)
  }
  const [showSplit, setShowSplit] = useState(false)
  return (
    <div className="flex flex-col gap-10">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card tone="outline" className="flex flex-col gap-2 p-5">
          <Field label="Tổng ngân sách (triệu VNĐ)" hint="Gồm lễ gia tiên, tiệc tối và điều phối.">
            <Input
              inputMode="decimal"
              value={totalText}
              onChange={(e) => setTotalText(e.target.value.replace(/[^\d.,]/g, ''))}
              onBlur={() => {
                const nextTotal = num(totalText)
                setState({ ...state, total: nextTotal })
                setTotalText(String(nextTotal))
              }}
              className="text-[20px] tabular-nums"
            />
          </Field>
        </Card>
        <Stat label="Đã phân bổ" value={vnd(committed)} note={`${vnd(estimated)} dự trù · ${vnd(spent)} thực tế`} />
        <Stat label="Đã thanh toán / cọc" value={vnd(paid)} note={`${items.filter((i) => i.paid).length} / ${items.length} đầu mục đã trả`} tone="success" />
        <Stat
          label={left < 0 ? 'Vượt ngân sách' : 'Còn lại chưa phân bổ'}
          value={vnd(Math.abs(left))}
          tone={left < 0 ? 'danger' : undefined}
          note={left < 0 ? 'Cân nhắc rút gọn vài mục hoặc tăng tổng ngân sách.' : 'Khoản dự phòng cho chi phí phát sinh.'}
        />
      </div>
      <div className="flex flex-col gap-2">
        <div className="flex justify-between text-[13px] text-muted">
          <span>Tỷ lệ đã phân bổ trên tổng ngân sách</span>
          <span className="tabular-nums">{state.total ? Math.round((committed / state.total) * 100) : 0}%</span>
        </div>
        <Meter value={committed} max={state.total} over={left < 0} label="Tỷ lệ phân bổ ngân sách" />
      </div>

      <div className="grid gap-10 lg:grid-cols-[1.6fr_1fr]">
        <div className="flex flex-col gap-6">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="display text-[38px]">Chi tiết từng đầu mục</h2>
              <p className="text-[13px] text-muted">Đơn vị nhập số: triệu đồng VNĐ (ví dụ nhập 8.5 cho 8,5 triệu)</p>
            </div>
            <Button
              variant="ghost"
              size="sm"
              icon={<RotateCcw className="size-4" aria-hidden />}
              onClick={() => {
                reset()
                setTotalText(String(BUDGET_SEED.total))
                toast('Đã khôi phục bảng ngân sách mẫu')
              }}
            >
              Khôi phục mẫu
            </Button>
          </div>
          {BUDGET_CATEGORIES.map((c) => {
            const rows = items.filter((i) => i.category === c.id)
            if (!rows.length) return null
            return (
              <section key={c.id} aria-label={c.name} className="flex flex-col">
                <h3 className="flex justify-between border-b border-ink/70 pb-2 text-[14px] font-medium text-ink">
                  <span>{c.name}</span>
                  <span className="tabular-nums">{vnd(rows.reduce((s, r) => s + Math.max(r.actual, r.estimate), 0))}</span>
                </h3>
                <ul>
                  {rows.map((r) => (
                    <li key={r.id} className="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-2 border-b border-line py-3 sm:grid-cols-[1fr_110px_110px_auto_auto]">
                      <span className="text-[15px] text-ink">
                        {r.label}
                        {r.actual > r.estimate && r.estimate > 0 && (
                          <Badge tone="danger" className="ml-2 h-6">
                            vượt {vnd(r.actual - r.estimate)}
                          </Badge>
                        )}
                      </span>
                      <label className="flex flex-col text-[12px] text-muted">
                        Dự trù (tr)
                        <Input aria-label={`Dự trù cho ${r.label}`} inputMode="decimal" value={r.estimate || ''} onChange={(e) => update(r.id, { estimate: num(e.target.value) })} className="h-10 px-3 text-[14px] tabular-nums" />
                      </label>
                      <label className="flex flex-col text-[12px] text-muted">
                        Thực tế (tr)
                        <Input aria-label={`Thực tế cho ${r.label}`} inputMode="decimal" placeholder="0" value={r.actual || ''} onChange={(e) => update(r.id, { actual: num(e.target.value) })} className="h-10 px-3 text-[14px] tabular-nums" />
                      </label>
                      <Checkbox label="Đã trả" checked={r.paid} onChange={(e) => update(r.id, { paid: e.target.checked })} />
                      <IconButton tone="bare" size="sm" aria-label={`Xóa ${r.label}`} onClick={() => setState({ ...state, items: items.filter((i) => i.id !== r.id) })}>
                        <Trash2 className="size-4" aria-hidden />
                      </IconButton>
                    </li>
                  ))}
                </ul>
              </section>
            )
          })}
          {items.length === 0 && <p className="rounded-[var(--radius-md)] border border-dashed border-line p-8 text-center text-[15px] text-muted">Chưa có đầu mục nào. Thêm mục đầu tiên bên dưới hoặc khôi phục bảng mẫu.</p>}
          <form onSubmit={add} noValidate className="grid gap-4 rounded-[var(--radius-md)] border border-line p-5 sm:grid-cols-[1.4fr_1fr_0.8fr_auto] sm:items-start">
            <Field label="Tên đầu mục mới" error={errors.label}>
              <Input placeholder="Thuê xe hoa rước dâu" value={draft.label} onChange={(e) => setDraft({ ...draft, label: e.target.value })} />
            </Field>
            <Field label="Nhóm chi phí">
              <Select value={draft.category} onChange={(e) => setDraft({ ...draft, category: e.target.value })}>
                {BUDGET_CATEGORIES.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </Select>
            </Field>
            <Field label="Dự trù (triệu)" error={errors.estimate}>
              <Input inputMode="decimal" placeholder="6.5" value={draft.estimate} onChange={(e) => setDraft({ ...draft, estimate: e.target.value })} />
            </Field>
            <Button type="submit" icon={<Plus className="size-4" aria-hidden />} className="sm:mt-[30px]">
              Thêm
            </Button>
          </form>
        </div>

        <aside className="flex flex-col gap-5 lg:sticky lg:top-28 lg:self-start">
          <Card tone="paper" className="flex flex-col gap-5 p-6">
            <h2 className="display text-[32px]">Phân bổ theo nhóm</h2>
            <ul className="flex flex-col gap-4">
              {BUDGET_CATEGORIES.map((c) => {
                const v = items.filter((i) => i.category === c.id).reduce((s, r) => s + Math.max(r.actual, r.estimate), 0)
                const target = state.total * c.share
                return (
                  <li key={c.id} className="flex flex-col gap-1.5">
                    <span className="flex justify-between text-[14px]">
                      <span className="text-ink">{c.name}</span>
                      <span className="text-muted tabular-nums">
                        {vnd(v)}
                        {showSplit && <span className="text-ink"> / {vnd(target)}</span>}
                      </span>
                    </span>
                    <Meter value={v} max={showSplit ? target : state.total} over={showSplit && v > target} label={`Chi phí ${c.name}`} />
                  </li>
                )
              })}
            </ul>
            <Button variant="outline" size="sm" icon={<Wand2 className="size-4" aria-hidden />} onClick={showSplit ? () => setShowSplit(false) : suggest}>
              {showSplit ? 'Ẩn tỷ trọng gợi ý' : 'So với tỷ trọng cưới phổ biến'}
            </Button>
          </Card>
        </aside>
      </div>
    </div>
  )
}
