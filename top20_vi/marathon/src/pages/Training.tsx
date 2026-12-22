import { CalendarCheck, Gauge } from 'lucide-react'
import { useMemo, useState } from 'react'

import { Accordion } from '../components/Accordion'
import { Button, ButtonLink } from '../components/Button'
import { Card } from '../components/Cards'
import { Checkbox, Input, Select } from '../components/Field'
import { Tag } from '../components/Chip'
import { PageHeader, Progress, SectionTitle, Stat } from '../components/Layout'
import { Segmented } from '../components/Segmented'
import { useToast } from '../components/Toast'
import { PageSheet, TopSheet } from '../components/TopSheet'
import { GOALS, IMAGES, PACE_DISTANCES, type GoalId } from '../content'
import { cx } from '../lib/cx'
import { formatDate } from '../lib/format'
import { useStore } from '../lib/store'
import { buildPlan, pacesFor, PLAN_WEEKS, type Session } from '../lib/training'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import { formatDuration, parseTime, RACE_DATE_ISO, riegel, waveFor } from '../shared/race'

const KIND_TONE: Record<Session['kind'], string> = { rest: 'bg-tint text-muted', easy: 'bg-[#dff3ea] text-mint-ink', quality: 'bg-[#fbe5e8] text-danger', long: 'bg-iris text-white', cross: 'bg-[#fbefd9] text-amber-ink', race: 'bg-ink text-white' }

const planStart = () => {
  const d = new Date(RACE_DATE_ISO)
  d.setDate(d.getDate() - (PLAN_WEEKS * 7 - 1))
  d.setHours(0, 0, 0, 0)
  return d
}

export function Training() {
  useDocumentTitle('Giáo án 16 tuần & Tính Pace')
  const { plan, setPlan, toggleDone } = useStore()
  const toast = useToast()
  const [goal, setGoal] = useState<GoalId>(plan?.goal ?? 'sub4')
  const g = GOALS.find((x) => x.id === goal)!
  const weeks = useMemo(() => buildPlan(goal), [goal])
  const paces = pacesFor(goal)
  const following = plan?.goal === goal
  const start = planStart()
  const weekNow = Math.floor((Date.now() - start.getTime()) / (7 * 86400000)) + 1
  const current = Math.min(PLAN_WEEKS, Math.max(1, weekNow))
  const totalSessions = weeks.reduce((s, w) => s + w.sessions.filter((x) => x.kind !== 'rest').length, 0)
  const doneCount = following ? plan!.done.length : 0

  return (
    <>
      <TopSheet>
        <PageHeader
          eyebrow="Tập luyện Marathon"
          title="Giáo án 16 tuần & Công cụ tính Pace"
          image={IMAGES.training}
          alt="Vận động viên chạy bộ sáng sớm dọc bờ sông"
          body="Lộ trình 16 tuần từ giai đoạn nền tảng đến tuần giảm tải (taper), tối ưu cho điều kiện thời tiết 26°C – độ ẩm cao buổi sáng tại TP.HCM. Chọn mục tiêu và đánh dấu buổi tập ngay trên trình duyệt."
        />
      </TopSheet>

      <PageSheet labelledBy="plans-h" className="p-5 sm:p-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionTitle id="plans-h" align="left">Chọn mục tiêu thành tích</SectionTitle>
          <Segmented label="Mục tiêu Marathon" options={GOALS.map((x) => ({ id: x.id, label: x.label }))} value={goal} onChange={setGoal} size="sm" />
        </div>

        <div className="mt-6 grid gap-4 lg:grid-cols-[360px_1fr]">
          <div className="space-y-4">
            <Card className="bg-tint-2">
              <div className="flex items-center justify-between">
                <h3 className="text-[1.3rem] font-semibold">{g.label}</h3>
                <Tag tone="tint">{g.level}</Tag>
              </div>
              <p className="mt-2 text-sm text-muted">{g.blurb}</p>
              <div className="mt-5 grid grid-cols-3 gap-3">
                <Stat value={PLAN_WEEKS} label="tuần tập" />
                <Stat value={g.peakKm} label="km đỉnh/tuần" />
                <Stat value={g.days} label="buổi/tuần" />
              </div>
              <h4 className="mt-6 text-[0.8rem] font-semibold tracking-[0.12em] text-muted uppercase">Ngưỡng pace tập luyện</h4>
              <dl className="mt-2 divide-y divide-line text-sm">
                {[
                  ['Pace Marathon (MP)', paces.marathon],
                  ['Chạy nhẹ (Easy)', paces.easy],
                  ['Chạy dài (Long run)', paces.long],
                  ['Tempo', paces.tempo],
                  ['Biến tốc (Interval)', paces.interval],
                ].map(([k, v]) => (
                  <div key={k} className="flex justify-between py-2">
                    <dt className="text-muted">{k}</dt>
                    <dd className="tabular font-medium">{v}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-6">
                {following ? (
                  <div className="space-y-3">
                    <p className="flex items-center gap-2 text-sm font-medium text-mint-ink">
                      <CalendarCheck aria-hidden className="size-4" /> Bạn đang theo giáo án này
                    </p>
                    <Progress value={(doneCount / totalSessions) * 100} label="Tiến độ hoàn thành buổi tập" tone="mint" />
                    <p className="text-[0.8rem] text-muted">
                      Đã hoàn thành {doneCount} / {totalSessions} buổi tập
                    </p>
                    <Button variant="danger" size="sm" onClick={() => (setPlan(null), toast('Đã hủy theo dõi giáo án và xóa lịch sử đánh dấu.'))}>
                      Dừng theo giáo án
                    </Button>
                  </div>
                ) : (
                  <Button className="w-full" onClick={() => (setPlan({ goal, done: [] }), toast(`Bắt đầu theo dõi giáo án ${g.label}.`))}>
                    Theo giáo án này
                  </Button>
                )}
              </div>
            </Card>
            <p className="px-1 text-[0.8rem] text-muted">
              {weekNow < 1 ? `Tuần 1 bắt đầu từ ngày ${formatDate(start.toISOString())}.` : weekNow > PLAN_WEEKS ? 'Tuần thi đấu đã kết thúc.' : `Hiện đang ở tuần ${current} / ${PLAN_WEEKS}.`}
            </p>
          </div>

          <Accordion
            key={goal}
            single={false}
            defaultOpen={[String(weekNow < 1 ? 1 : current)]}
            items={weeks.map((w) => ({
              id: String(w.n),
              title: (
                <span className="flex flex-1 flex-wrap items-center gap-x-3 gap-y-1">
                  <span className="font-semibold">Tuần {w.n}</span>
                  <Tag tone={w.phase === 'Tuần thi đấu' ? 'ink' : w.phase === 'Giảm tải' ? 'amber' : w.phase === 'Đỉnh điểm' ? 'iris' : 'tint'}>{w.phase}</Tag>
                  <span className="tabular text-[0.8rem] font-normal text-muted">{w.km} km</span>
                  {following && w.n === current && weekNow >= 1 && <Tag tone="mint">Tuần này</Tag>}
                </span>
              ),
              body: (
                <ul className="grid gap-2 sm:grid-cols-2">
                  {w.sessions.map((s) => {
                    const id = `${w.n}-${s.day}`
                    return (
                      <li key={s.day} className="flex items-start gap-3 rounded-[var(--radius-sm)] bg-tint-2 p-3">
                        <span className={cx('grid h-8 w-11 shrink-0 place-items-center rounded-[8px] text-[0.72rem] font-semibold', KIND_TONE[s.kind])}>{s.day}</span>
                        <span className="min-w-0 flex-1">
                          <span className="block text-[0.85rem] font-medium text-ink">
                            {s.title}
                            {s.km > 0 && <span className="tabular font-normal text-muted"> · {s.km} km</span>}
                          </span>
                          <span className="block text-[0.78rem]">{s.detail}</span>
                        </span>
                        {following && s.kind !== 'rest' && (
                          <Checkbox aria-label={`Đánh dấu hoàn thành tuần ${w.n} ${s.day} ${s.title}`} checked={plan!.done.includes(id)} onChange={() => toggleDone(id)} className="-my-1" />
                        )}
                      </li>
                    )
                  })}
                </ul>
              ),
            }))}
          />
        </div>
      </PageSheet>

      <PaceCalculator />
    </>
  )
}

type Mode = 'pace' | 'time'

function PaceCalculator() {
  const [mode, setMode] = useState<Mode>('pace')
  const [dist, setDist] = useState<string>('marathon')
  const [custom, setCustom] = useState('15')
  const [time, setTime] = useState('3:55:00')
  const [pace, setPace] = useState('5:34')
  const km = dist === 'custom' ? Number(custom) : PACE_DISTANCES.find((d) => d.id === dist)!.km
  const kmValid = Number.isFinite(km) && km > 0.4 && km <= 200

  let error: string | undefined
  let total: number | null = null
  if (!kmValid) error = 'Nhập cự ly trong khoảng 0,5 đến 200 km.'
  else if (mode === 'pace') {
    total = parseTime(time.split(':').length === 2 && km < 21 ? `0:${time}` : time)
    if (!total) error = 'Nhập thời gian theo dạng 3:55:00 (hoặc 48:30 cho cự ly ngắn).'
  } else {
    const p = parseTime(`0:${pace}`)
    if (!p) error = 'Nhập pace dạng phút:giây/km, ví dụ 5:34.'
    else total = p * km
  }
  const perKm = total && kmValid ? total / km : null
  const splits = perKm ? Array.from({ length: Math.floor(km / 5) }, (_, i) => ({ km: (i + 1) * 5, t: perKm * (i + 1) * 5 })) : []
  const wave = total && dist === 'marathon' ? waveFor('marathon', total) : null

  return (
    <PageSheet labelledBy="pace-h" tint className="p-5 sm:p-8">
      <div className="grid gap-8 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <SectionTitle id="pace-h" align="left">Bảng tính Pace (phút/km)</SectionTitle>
          <p className="mt-2 text-sm text-muted">Tính nhanh tốc độ cần giữ theo mục tiêu về đích, hoặc dự tính giờ cán vạch đích từ pace quen chân của bạn.</p>
          <Segmented className="mt-5" label="Chế độ tính" options={[{ id: 'pace', label: 'Tính Pace từ giờ' }, { id: 'time', label: 'Tính giờ từ Pace' }]} value={mode} onChange={setMode} />
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <Select label="Cự ly" value={dist} onChange={(e) => setDist(e.target.value)}>
              {PACE_DISTANCES.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.label}
                </option>
              ))}
              <option value="custom">Tự nhập số km</option>
            </Select>
            {dist === 'custom' && <Input label="Quãng đường (km)" type="number" min={0.5} max={200} step={0.1} value={custom} onChange={(e) => setCustom(e.target.value)} error={!kmValid ? 'Từ 0,5 đến 200 km.' : undefined} />}
            {mode === 'pace' ? (
              <Input label="Thời gian mục tiêu" placeholder="giờ:phút:giây" value={time} onChange={(e) => setTime(e.target.value)} error={kmValid ? error : undefined} hint="Dạng g:pp:gg (hoặc pp:gg với cự ly dưới 21 km)" />
            ) : (
              <Input label="Pace mục tiêu (phút/km)" placeholder="p:gg" value={pace} onChange={(e) => setPace(e.target.value)} error={kmValid ? error : undefined} hint="phút:giây mỗi km" />
            )}
          </div>
        </div>
        <div aria-live="polite">
          {perKm && total ? (
            <Card>
              <div className="flex items-center gap-2 text-[0.8rem] font-semibold tracking-[0.12em] text-muted uppercase">
                <Gauge aria-hidden className="size-4" /> Kết quả quy đổi
              </div>
              <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
                <Stat value={formatDuration(total)} label="thời gian về đích" />
                <Stat value={formatDuration(perKm)} label="phút / km" />
                <Stat value={formatDuration(perKm * 1.609344)} label="phút / dặm" />
                <Stat value={(3600 / perKm).toFixed(1)} label="km / giờ" />
              </div>
              {wave && (
                <p className="mt-5 rounded-[var(--radius-sm)] bg-tint-2 px-4 py-3 text-sm">
                  Thành tích này xếp bạn vào <strong>{wave.wave}</strong>, giờ xuất phát dự kiến lúc <strong>{wave.start}</strong>.
                </p>
              )}
              <h3 className="mt-6 text-sm font-semibold">Dự đoán thành tích các cự ly khác (công thức Riegel)</h3>
              <ul className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
                {PACE_DISTANCES.map((d) => (
                  <li key={d.id} className="rounded-[var(--radius-sm)] bg-tint-2 px-3 py-2">
                    <span className="block text-[0.72rem] text-muted">{d.label}</span>
                    <span className="tabular block font-semibold">{formatDuration(riegel(total, km, d.km))}</span>
                  </li>
                ))}
              </ul>
              {splits.length > 0 && (
                <>
                  <h3 className="mt-6 text-sm font-semibold">Mốc thời gian giữ đều pace (mỗi 5 km)</h3>
                  <ol className="mt-2 flex flex-wrap gap-1.5">
                    {splits.map((s) => (
                      <li key={s.km} className="tabular rounded-full border border-line px-3 py-1 text-[0.78rem]">
                        <span className="text-muted">km {s.km}</span> {formatDuration(s.t)}
                      </li>
                    ))}
                  </ol>
                </>
              )}
            </Card>
          ) : (
            <Card className="grid min-h-60 place-items-center text-center text-sm text-muted">
              <p>{error ?? 'Nhập mục tiêu thời gian để xem pace tương ứng.'}</p>
            </Card>
          )}
          <p className="mt-3 text-[0.8rem] text-muted">
            Chưa giữ suất BIB 2027? <ButtonLink to="/enter" variant="ghost" size="sm" className="ml-1">Đăng ký BIB ngay</ButtonLink>
          </p>
        </div>
      </div>
    </PageSheet>
  )
}
