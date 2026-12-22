import { Gift, LogOut, ShoppingBag, Ticket } from 'lucide-react'
import { useState, type FormEvent } from 'react'

import { Button } from '../components/Button'
import { RewardCard } from '../components/Cards'
import { Badge, EmptyState, Img, Notice, PageHero, Progress, SectionHeading, StatTile } from '../components/Display'
import { Checkbox, SelectField, TextField } from '../components/Form'
import { useToast } from '../components/Overlay'
import { MENU, REWARDS, REWARD_STEPS, SITE, STORES, TIERS } from '../data'
import { cx, demoRef, postJson, useDocumentTitle } from '../lib/hooks'
import { useStore } from '../lib/store'
import { validateJoin, type FieldErrors } from '../shared/validation'

const MONTHS = ['Tháng 1', 'Tháng 2', 'Tháng 3', 'Tháng 4', 'Tháng 5', 'Tháng 6', 'Tháng 7', 'Tháng 8', 'Tháng 9', 'Tháng 10', 'Tháng 11', 'Tháng 12']

function tierFor(lifetime: number) {
  const idx = TIERS.reduce((acc, t, i) => (lifetime >= t.min ? i : acc), 0)
  return { tier: TIERS[idx], next: TIERS[idx + 1] }
}

function rewardImage(itemId: string) {
  const item = MENU.find((m) => m.id === itemId)
  return item ? <Img src={item.image} alt="" className="h-full max-h-[180px] w-auto object-contain drop-shadow-[0_14px_14px_rgb(0_0_0/0.22)]" /> : <Gift className="size-12" aria-hidden />
}

function JoinForm() {
  const { join, store } = useStore()
  const toast = useToast()
  const [form, setForm] = useState({ name: '', email: '', birthMonth: '', storeId: store?.id ?? '', terms: false })
  const [errors, setErrors] = useState<FieldErrors>({})
  const [status, setStatus] = useState<'idle' | 'loading' | 'error'>('idle')
  const [message, setMessage] = useState('')

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    const payload = { name: form.name.trim(), email: form.email.trim(), birthMonth: form.birthMonth ? Number(form.birthMonth) : null, storeId: form.storeId || undefined, terms: form.terms }
    const local = validateJoin(payload)
    setErrors(local)
    if (Object.keys(local).length) return
    setStatus('loading')
    const res = await postJson<{ memberId: string }>('/api/rewards/join', payload)
    if (!res.ok && !res.unavailable) {
      setStatus('error')
      setErrors(res.fieldErrors ?? {})
      setMessage(res.error)
      return
    }
    const memberId = res.ok ? res.data.memberId : demoRef('TV')
    join({ memberId, name: payload.name, email: payload.email })
    toast(`Chào ${payload.name.split(' ').slice(-1)[0]}, đã cộng ${SITE.welcomePoints} điểm chào sân vào ví.`)
  }

  return (
    <form onSubmit={submit} noValidate className="flex flex-col gap-4 rounded-[var(--radius-xl)] border-2 border-ink bg-cream p-6 shadow-[var(--shadow-hard)] sm:p-8">
      <div>
        <h2 className="display text-[40px]">Mở ví miễn phí</h2>
        <p className="mt-1 text-[15px] text-muted">Cộng ngay {SITE.welcomePoints} điểm ngay sau khi đăng ký.</p>
      </div>
      {status === 'error' && message && <Notice tone="error">{message}</Notice>}
      <TextField label="Họ và tên" autoComplete="name" placeholder="Nguyễn Minh Khang" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} error={errors.name} />
      <TextField label="Email" type="email" autoComplete="email" placeholder="ban@vidu.vn" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} error={errors.email} />
      <div className="grid gap-4 sm:grid-cols-2">
        <SelectField label="Tháng sinh nhật" optional value={form.birthMonth} onChange={(e) => setForm({ ...form, birthMonth: e.target.value })} error={errors.birthMonth} hint="Để tặng Kem sữa lắc vani miễn phí">
          <option value="">Bỏ qua</option>
          {MONTHS.map((m, i) => (
            <option key={m} value={i + 1}>
              {m}
            </option>
          ))}
        </SelectField>
        <SelectField label="Chi nhánh hay ghé" optional value={form.storeId} onChange={(e) => setForm({ ...form, storeId: e.target.value })} error={errors.storeId}>
          <option value="">Chi nhánh bất kỳ</option>
          {STORES.map((s) => (
            <option key={s.id} value={s.id}>
              {s.name}
            </option>
          ))}
        </SelectField>
      </div>
      <Checkbox checked={form.terms} onChange={(v) => setForm({ ...form, terms: v })} label="Tôi đồng ý điều khoản Ví tích điểm và có thể hủy bất kỳ lúc nào." error={errors.terms} />
      <Button type="submit" size="lg" loading={status === 'loading'} className="w-full">
        Mở ví &amp; nhận {SITE.welcomePoints} điểm
      </Button>
    </form>
  )
}

function Dashboard() {
  const { member, addReward, leave, setBagOpen } = useStore()
  const toast = useToast()
  if (!member) return null
  const { tier, next } = tierFor(member.lifetime)
  const unused = member.wallet.filter((w) => !w.used)

  const applyReward = (code: string) => {
    const r = addReward(code)
    if (r === 'added') {
      toast('Đã thêm quà đổi điểm vào giỏ hàng')
      setBagOpen(true)
    } else if (r === 'already') toast('Giỏ hàng đã có 1 quà đổi điểm. Mỗi đơn dùng tối đa 1 quà.')
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="grid gap-4 sm:grid-cols-3">
        <StatTile tone="ketchup" label="Điểm khả dụng" value={member.points.toLocaleString('vi-VN')} note={`${SITE.pointsPer1000Vnd} điểm cho mỗi 1.000đ`} />
        <StatTile tone="ink" label="Hạng thành viên" value={tier.name} note={next ? `Cần thêm ${(next.min - member.lifetime).toLocaleString('vi-VN')} điểm lên ${next.name}` : 'Hạng cao nhất'} />
        <StatTile label="Quà sẵn sàng dùng" value={unused.length} note={unused.length ? 'Dùng 1 quà mỗi đơn' : 'Đổi quà ở bên dưới'} />
      </div>
      {next && (
        <div className="flex flex-col gap-2 rounded-[var(--radius-md)] bg-bun p-5">
          <div className="flex justify-between text-[14px] font-semibold">
            <span>{tier.name}</span>
            <span>{next.name}</span>
          </div>
          <Progress value={member.lifetime - tier.min} max={next.min - tier.min} label={`Tiến độ lên hạng ${next.name}`} />
        </div>
      )}
      <div className="grid gap-6 lg:grid-cols-2">
        <section aria-labelledby="wallet" className="flex flex-col gap-3 rounded-[var(--radius-lg)] border-2 border-bun-2 p-5">
          <h3 id="wallet" className="display text-[28px]">
            Ví ưu đãi
          </h3>
          {unused.length === 0 ? (
            <p className="text-[15px] text-muted">Chưa có mã quà tặng nào. Đổi điểm ở danh mục bên dưới để lưu quà vào đây.</p>
          ) : (
            <ul className="flex flex-col gap-2">
              {unused.map((w) => {
                const r = REWARDS.find((x) => x.id === w.rewardId)
                return (
                  <li key={w.code} className="flex items-center justify-between gap-3 rounded-[var(--radius-sm)] bg-bun p-3">
                    <div className="flex items-center gap-3">
                      <Ticket className="size-5 shrink-0 text-ketchup-ink" aria-hidden />
                      <div>
                        <p className="font-semibold">{r?.name}</p>
                        <p className="font-mono text-[13px] text-muted">{w.code}</p>
                      </div>
                    </div>
                    <Button size="sm" variant="ink" icon={<ShoppingBag aria-hidden />} onClick={() => applyReward(w.code)}>
                      Dùng ngay
                    </Button>
                  </li>
                )
              })}
            </ul>
          )}
        </section>
        <section aria-labelledby="history" className="flex flex-col gap-3 rounded-[var(--radius-lg)] border-2 border-bun-2 p-5">
          <h3 id="history" className="display text-[28px]">
            Lịch sử tích điểm
          </h3>
          <ul className="flex max-h-64 flex-col divide-y divide-bun-2 overflow-y-auto">
            {member.history.map((h) => (
              <li key={h.id} className="flex items-center justify-between gap-3 py-2.5 text-[15px]">
                <span>
                  {h.label}
                  <span className="block text-[13px] text-muted">{new Date(h.at).toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit' })}</span>
                </span>
                <span className={cx('condensed text-[19px] tabular-nums', h.points < 0 ? 'text-ketchup-ink' : 'text-pickle')}>
                  {h.points > 0 ? '+' : ''}
                  {h.points.toLocaleString('vi-VN')}
                </span>
              </li>
            ))}
          </ul>
        </section>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3 text-[14px] text-muted">
        <span>
          Đang đăng nhập: {member.name} ({member.email}) · Mã thành viên {member.memberId}.
        </span>
        <Button variant="ghost" size="sm" icon={<LogOut aria-hidden />} onClick={leave}>
          Đăng xuất khỏi ví
        </Button>
      </div>
      <span className="sr-only" aria-live="polite">
        {member.points} điểm
      </span>
    </div>
  )
}

export function RewardsPage() {
  useDocumentTitle('Ví tích điểm')
  const { member, redeem } = useStore()
  const toast = useToast()
  return (
    <>
      <PageHero
        kicker="Ví tích điểm Bếp Nướng Sài Gòn"
        title={member ? `Chào ${member.name.split(' ').slice(-1)[0]}` : 'Ăn ngon. Tích điểm. Đổi món.'}
        body={member ? 'Toàn bộ điểm tích lũy, hạng thành viên và phiếu đổi món 0 đồng của bạn.' : 'Tích điểm trên từng hóa đơn, tặng kem sữa lắc tháng sinh nhật và 3 hạng thành viên ưu đãi thật.'}
      />
      <div className="container-page mt-20">
        {member ? (
          <Dashboard />
        ) : (
          <div className="grid items-start gap-10 lg:grid-cols-[1.1fr_1fr]">
            <div className="flex flex-col gap-8">
              <SectionHeading align="left" kicker="Cách hoạt động" title="Ba bước đổi món 0 đồng" />
              <ol className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
                {REWARD_STEPS.map((s, i) => (
                  <li key={s.title} className="flex flex-col gap-2 rounded-[var(--radius-lg)] bg-bun p-5">
                    <span className="display text-[52px] text-ketchup-ink">{i + 1}</span>
                    <h3 className="condensed text-[22px]">{s.title}</h3>
                    <p className="text-[15px] text-muted">{s.body}</p>
                  </li>
                ))}
              </ol>
              <div className="grid gap-4 sm:grid-cols-3">
                {TIERS.map((t, i) => (
                  <div key={t.id} className={cx('flex flex-col gap-3 rounded-[var(--radius-lg)] p-5', i === 0 && 'bg-bun', i === 1 && 'on-red bg-ketchup text-cream', i === 2 && 'on-ink bg-ink text-cream')}>
                    <Badge tone={i === 0 ? 'ink' : 'mustard'} className="self-start">
                      {t.min ? `Từ ${t.min.toLocaleString('vi-VN')} điểm` : 'Ngay ngày đầu'}
                    </Badge>
                    <h3 className="display text-[32px]">{t.name}</h3>
                    <ul className="flex flex-col gap-1.5 text-[14px]">
                      {t.perks.map((p) => (
                        <li key={p}>{p}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
            <div className="lg:sticky lg:top-[120px]">
              <JoinForm />
            </div>
          </div>
        )}

        <section className="mt-20" aria-labelledby="catalog">
          <div className="mb-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <h2 id="catalog" className="display text-[clamp(38px,4.8vw,60px)]">
              Đổi điểm lấy món
            </h2>
            {!member && <p className="text-[15px] text-muted">Mở ví để bắt đầu đổi quà.</p>}
          </div>
          {REWARDS.length === 0 ? (
            <EmptyState icon={<Gift aria-hidden />} title="Sắp có quà mới" body="Danh mục quà đổi điểm đang được cập nhật." />
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
              {REWARDS.map((r) => (
                <RewardCard
                  key={r.id}
                  reward={r}
                  points={member?.points ?? 0}
                  member={!!member}
                  image={rewardImage(r.itemId)}
                  onRedeem={() => {
                    const w = redeem(r.id)
                    if (w) toast(`Đã lưu ${r.name} vào ví: mã ${w.code}`)
                  }}
                />
              ))}
            </div>
          )}
        </section>
      </div>
    </>
  )
}
