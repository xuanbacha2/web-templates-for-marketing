import { Plus, RotateCcw, Trash2 } from 'lucide-react'
import { useState, type FormEvent } from 'react'

import { Badge } from '../components/Badge'
import { Button, IconButton } from '../components/Button'
import { Card } from '../components/Card'
import { Checkbox, Field, Input, Select } from '../components/Field'
import { Meter } from '../components/Meter'
import { useToast } from '../components/Toast'
import { PHASES, TASK_SEED, type Task } from '../data'
import { addMonths, daysBetween, isoDay, longDate, shortDate } from '../lib/format'
import { uid, useLocalState } from '../lib/store'
import { useDocumentTitle } from '../lib/useDocumentTitle'

const defaultDate = () => addMonths(isoDay(new Date()), 10)

export function Checklist() {
  useDocumentTitle('Checklist cưới Việt')
  const toast = useToast()
  const [date, setDate] = useLocalState('wedding-date', defaultDate)
  const [tasks, setTasks, reset] = useLocalState<Task[]>('tasks', TASK_SEED)
  const [hideDone, setHideDone] = useState(false)
  const [draft, setDraft] = useState({ title: '', phase: PHASES[0].id })
  const [error, setError] = useState<string>()
  const today = isoDay(new Date())
  const days = date ? daysBetween(today, date) : 0
  const done = tasks.filter((t) => t.done).length
  const add = (e: FormEvent) => {
    e.preventDefault()
    if (draft.title.trim().length < 3) return setError('Hãy ghi rõ đầu việc trong vài từ.')
    setError(undefined)
    setTasks([...tasks, { id: uid(), title: draft.title.trim(), phase: draft.phase, done: false, custom: true }])
    setDraft({ ...draft, title: '' })
    toast('Đã thêm đầu việc mới')
  }
  return (
    <div className="flex flex-col gap-10">
      <div className="grid gap-4 md:grid-cols-[1fr_1fr_1.4fr]">
        <Card tone="outline" className="p-5">
          <Field label="Ngày cưới dự kiến" hint={date ? longDate(date) : 'Chọn ngày cưới của hai bạn'}>
            <Input type="date" value={date} min={today} onChange={(e) => setDate(e.target.value)} />
          </Field>
        </Card>
        <div className="flex flex-col justify-center gap-1 rounded-[var(--radius-md)] bg-ink p-5 text-white">
          <span className="text-[13px] text-white/80">Đếm ngược ngày lành</span>
          <span className="display text-[50px] leading-none text-white">{days > 0 ? `${days} ngày` : days === 0 ? 'Hôm nay' : 'Đã thành đôi'}</span>
          <span className="text-[13px] text-white/80">{days > 0 ? 'cho tới lễ đón dâu' : 'Chúc mừng hai bạn'}</span>
        </div>
        <Card tone="paper" className="flex flex-col justify-center gap-3 p-5">
          <span className="flex justify-between text-[14px] text-ink">
            <span>Tiến độ chuẩn bị</span>
            <span className="tabular-nums">
              Đã xong {done} / {tasks.length} mục
            </span>
          </span>
          <Meter value={done} max={tasks.length} label="Tiến độ checklist cưới" />
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Checkbox label="Ẩn mục đã hoàn thành" checked={hideDone} onChange={(e) => setHideDone(e.target.checked)} />
            <Button
              variant="ghost"
              size="sm"
              icon={<RotateCcw className="size-4" aria-hidden />}
              onClick={() => {
                reset()
                toast('Đã khôi phục checklist cưới mẫu')
              }}
            >
              Khôi phục mẫu
            </Button>
          </div>
        </Card>
      </div>

      <ol className="relative flex flex-col gap-10 border-l border-line pl-6 sm:pl-10">
        {PHASES.map((p) => {
          const rows = tasks.filter((t) => t.phase === p.id && (!hideDone || !t.done))
          const all = tasks.filter((t) => t.phase === p.id)
          const due = date ? addMonths(date, -p.months) : ''
          const overdue = due && due < today && all.some((t) => !t.done)
          return (
            <li key={p.id} className="relative">
              <span className="round absolute top-2 -left-[31px] size-3 rounded-full border-2 border-canvas bg-ink outline outline-1 outline-ink sm:-left-[47px]" aria-hidden />
              <div className="mb-3 flex flex-wrap items-baseline gap-3">
                <h2 className="display text-[34px]">{p.label}</h2>
                {due && <span className="text-[13px] text-muted">{p.months ? `từ ${shortDate(due)}` : `từ ${shortDate(addMonths(date, -1))}`}</span>}
                {overdue && <Badge tone="danger">Cần làm gấp</Badge>}
                {all.length > 0 && all.every((t) => t.done) && <Badge tone="success">Đã xong hết</Badge>}
              </div>
              {rows.length === 0 ? (
                <p className="text-[14px] text-muted">{all.length ? 'Đã hoàn thành hết các mục trong giai đoạn này.' : 'Chưa có đầu việc nào cho mốc thời gian này.'}</p>
              ) : (
                <ul className="flex flex-col border-t border-line">
                  {rows.map((t) => (
                    <li key={t.id} className="flex items-center justify-between gap-3 border-b border-line py-1.5">
                      <Checkbox
                        label={t.title}
                        checked={t.done}
                        onChange={(e) => setTasks(tasks.map((x) => (x.id === t.id ? { ...x, done: e.target.checked } : x)))}
                        className={t.done ? '[&>span:last-child]:text-muted [&>span:last-child]:line-through' : ''}
                      />
                      {t.custom && (
                        <IconButton tone="bare" size="sm" aria-label={`Xóa ${t.title}`} onClick={() => setTasks(tasks.filter((x) => x.id !== t.id))}>
                          <Trash2 className="size-4" aria-hidden />
                        </IconButton>
                      )}
                    </li>
                  ))}
                </ul>
              )}
            </li>
          )
        })}
      </ol>

      <form onSubmit={add} noValidate className="grid gap-4 rounded-[var(--radius-md)] border border-line p-5 sm:grid-cols-[1.6fr_1fr_auto] sm:items-start">
        <Field label="Thêm đầu việc riêng của hai bạn" error={error}>
          <Input placeholder="Đặt tráp rồng phượng và bánh phu thê" value={draft.title} onChange={(e) => setDraft({ ...draft, title: e.target.value })} />
        </Field>
        <Field label="Mốc thời gian">
          <Select value={draft.phase} onChange={(e) => setDraft({ ...draft, phase: e.target.value })}>
            {PHASES.map((p) => (
              <option key={p.id} value={p.id}>
                {p.label}
              </option>
            ))}
          </Select>
        </Field>
        <Button type="submit" icon={<Plus className="size-4" aria-hidden />} className="sm:mt-[30px]">
          Thêm việc
        </Button>
      </form>
    </div>
  )
}
