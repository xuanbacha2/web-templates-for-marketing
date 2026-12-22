import { Dices, RotateCcw, ShoppingBag } from 'lucide-react'
import { useEffect, useState } from 'react'

import { Button } from '../components/Button'
import { BurgerStack } from '../components/BurgerStack'
import { Badge, PageHero } from '../components/Display'
import { ChoiceGroup, Chip, Stepper, TextField } from '../components/Form'
import { useToast } from '../components/Overlay'
import { BUILDER } from '../data'
import { useDocumentTitle } from '../lib/hooks'
import { useStore } from '../lib/store'
import { buildKcal, buildPrice, money, type Build } from '../shared/pricing'

const KEY = 'bnsg.build'

function loadBuild(): Build {
  try {
    const raw = localStorage.getItem(KEY)
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<Build>
      const merged = { ...BUILDER.default, ...parsed }
      if (!BUILDER.sauces.some((s) => s.id === merged.sauce)) merged.sauce = BUILDER.default.sauce
      return merged
    }
  } catch {
    /* bỏ qua nếu localStorage bị chặn */
  }
  return { ...BUILDER.default }
}

const pick = <T,>(list: T[]) => list[Math.floor(Math.random() * list.length)]

function Step({ n, title, note, children }: { n: number; title: string; note?: string; children: React.ReactNode }) {
  return (
    <section aria-labelledby={`step-${n}`} className="flex flex-col gap-4 rounded-[var(--radius-lg)] border-2 border-bun-2 bg-white/60 p-5 sm:p-6">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h2 id={`step-${n}`} className="flex items-baseline gap-3">
          <span className="condensed flex size-9 shrink-0 items-center justify-center rounded-[10px] bg-ink text-[20px] text-cream">{n}</span>
          <span className="display text-[30px]">{title}</span>
        </h2>
        {note && <span className="text-[14px] text-muted">{note}</span>}
      </div>
      {children}
    </section>
  )
}

export function BuildPage() {
  useDocumentTitle('Tự phối Burger')
  const [build, setBuild] = useState<Build>(loadBuild)
  const [name, setName] = useState('Burger gu riêng')
  const [qty, setQty] = useState(1)
  const { addBuild, setBagOpen } = useStore()
  const toast = useToast()

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(build))
    } catch {
      /* bỏ qua */
    }
  }, [build])

  const update = (patch: Partial<Build>) => setBuild((b) => ({ ...b, ...patch }))
  const toggleTopping = (id: string) => setBuild((b) => ({ ...b, toppings: b.toppings.includes(id) ? b.toppings.filter((t) => t !== id) : [...b.toppings, id] }))
  const full = build.toppings.length >= BUILDER.maxToppings
  const price = buildPrice(build)
  const kcal = buildKcal(build)

  const surprise = () => {
    const toppings = [...BUILDER.toppings].sort(() => Math.random() - 0.5).slice(0, 2 + Math.floor(Math.random() * 3)).map((t) => t.id)
    setBuild({
      bun: pick(BUILDER.buns).id,
      protein: pick(BUILDER.proteins).id,
      patties: 1 + Math.floor(Math.random() * 3),
      cheese: pick(BUILDER.cheeses).id,
      toppings,
      sauce: pick(BUILDER.sauces).id,
    })
  }

  const add = () => {
    const finalName = name.trim() || 'Burger gu riêng'
    addBuild(build, finalName, qty)
    toast(
      `Đã thêm ${finalName} vào giỏ`,
      <button type="button" className="on-ink h-9 rounded-[10px] bg-ketchup px-3 text-[14px] font-semibold text-cream hover:bg-ketchup-2" onClick={() => setBagOpen(true)}>
        Xem giỏ
      </button>,
    )
  }

  const opt = (i: { name: string; price: number; kcal: number }, perPatty = false) => ({
    label: i.name,
    note: `${i.price ? `+${money(i.price)}${perPatty ? ' / lát' : ''}` : 'Đã gồm trong giá'} · ${i.kcal} kcal`,
  })

  return (
    <>
      <PageHero
        kicker="Bạn cầm chảo hôm nay"
        title="Tự phối Burger"
        body="Chọn vỏ bánh brioche nướng bơ, xếp tới 4 tầng thịt áp chảo, gắp tối đa 6 topping và rưới vị xốt đậm gu Sài Gòn. Bếp làm đúng y như vậy."
      />
      <div className="container-page mt-20 grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:items-start">
        <aside className="flex flex-col gap-5 rounded-[var(--radius-xl)] border-2 border-ink bg-bun p-6 sm:p-8 lg:sticky lg:top-[120px]">
          <div className="flex min-h-[300px] items-end justify-center sm:min-h-[400px]">
            <BurgerStack build={build} label={`Burger tự phối: ${build.patties} lát nhân và ${build.toppings.length} topping`} className="max-w-[340px]" />
          </div>
          <div className="flex flex-wrap items-end justify-between gap-3 border-t-2 border-ink/15 pt-5">
            <div className="flex flex-col">
              <span className="text-[14px] font-semibold text-muted">Giá chiếc burger của bạn</span>
              <span className="condensed text-[38px] leading-none tabular-nums" aria-live="polite">
                {money(price)}
              </span>
            </div>
            <Badge tone="ink">{kcal.toLocaleString('vi-VN')} kcal</Badge>
          </div>
          <TextField label="Đặt tên cho chiếc burger" maxLength={32} value={name} onChange={(e) => setName(e.target.value)} />
          <div className="flex items-center gap-3">
            <Stepper value={qty} onChange={setQty} label="số lượng" />
            <Button size="lg" className="flex-1" icon={<ShoppingBag aria-hidden />} onClick={add}>
              Thêm {money(price * qty)}
            </Button>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button variant="outline" size="sm" icon={<Dices aria-hidden />} onClick={surprise}>
              Phối ngẫu nhiên
            </Button>
            <Button variant="ghost" size="sm" icon={<RotateCcw aria-hidden />} onClick={() => setBuild({ ...BUILDER.default })}>
              Làm lại từ đầu
            </Button>
          </div>
        </aside>

        <div className="flex flex-col gap-5">
          <Step n={1} title="Vỏ bánh">
            <ChoiceGroup label="Vỏ bánh" hideLabel tone="white" value={build.bun} onChange={(v) => update({ bun: v })} options={BUILDER.buns.map((b) => ({ value: b.id, ...opt(b) }))} />
          </Step>
          <Step n={2} title="Nhân thịt & gà" note={`Tối đa ${BUILDER.maxPatties} tầng`}>
            <ChoiceGroup label="Nhân thịt" hideLabel tone="white" columns={3} value={build.protein} onChange={(v) => update({ protein: v })} options={BUILDER.proteins.map((p) => ({ value: p.id, ...opt(p, true) }))} />
            <div className="flex items-center justify-between gap-3 rounded-[var(--radius-sm)] bg-bun px-4 py-2">
              <span className="text-[15px] font-semibold">Bạn muốn mấy tầng thịt?</span>
              <Stepper value={build.patties} onChange={(n) => update({ patties: n })} min={1} max={BUILDER.maxPatties} label="tầng thịt" />
            </div>
          </Step>
          <Step n={3} title="Phô mai" note="Phủ đều lên từng tầng thịt">
            <ChoiceGroup label="Phô mai" hideLabel tone="white" columns={2} value={build.cheese} onChange={(v) => update({ cheese: v })} options={BUILDER.cheeses.map((c) => ({ value: c.id, ...opt(c, true) }))} />
          </Step>
          <Step n={4} title="Topping ăn kèm" note={`${build.toppings.length} / ${BUILDER.maxToppings} món`}>
            <div className="flex flex-wrap gap-2" role="group" aria-label="Topping ăn kèm">
              {BUILDER.toppings.map((t) => {
                const on = build.toppings.includes(t.id)
                return (
                  <Chip key={t.id} selected={on} disabled={!on && full} onClick={() => toggleTopping(t.id)}>
                    {t.name}
                    {t.price > 0 && <span className="text-[13px] opacity-75">+{money(t.price)}</span>}
                  </Chip>
                )
              })}
            </div>
            {full && <p className="text-[14px] font-semibold text-ketchup-ink">Đã chọn tối đa 6 topping. Bỏ chọn 1 món nếu muốn đổi sang món khác.</p>}
          </Step>
          <Step n={5} title="Xốt đậm vị">
            <ChoiceGroup label="Xốt đậm vị" hideLabel tone="white" columns={3} value={build.sauce} onChange={(v) => update({ sauce: v })} options={BUILDER.sauces.map((s) => ({ value: s.id, ...opt(s) }))} />
          </Step>
        </div>
      </div>
    </>
  )
}
