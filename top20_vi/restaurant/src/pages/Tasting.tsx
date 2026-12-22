import { useState } from 'react'

import { ButtonLink } from '../components/Button'
import { Segmented } from '../components/Chip'
import { Notice, PageHeader, Photo, Stepper } from '../components/Display'
import { PAIRINGS, TASTING, TASTING_PAGE, type PairingId } from '../content'
import { cx } from '../lib/cx'
import { money } from '../lib/format'
import { MAX_PARTY } from '../shared/validation'
import { useDocumentTitle } from '../lib/useDocumentTitle'

export function Tasting() {
  useDocumentTitle(TASTING_PAGE.title)
  const [menuId, setMenuId] = useState(TASTING[0].id)
  const [guests, setGuests] = useState(2)
  const [pairing, setPairing] = useState<PairingId>('classic')
  const menu = TASTING.find((m) => m.id === menuId)!
  const pair = PAIRINGS.find((p) => p.id === pairing)!
  const total = (menu.price + pair.price) * guests

  return (
    <>
      <PageHeader title={TASTING_PAGE.title} intro={TASTING_PAGE.intro} />
      <div className="container-page grid gap-5 lg:grid-cols-2">
        {TASTING.map((m) => (
          <article
            key={m.id}
            aria-labelledby={`${m.id}-h`}
            className={cx('flex flex-col bg-paper transition-shadow duration-[var(--duration-base)]', menuId === m.id && 'shadow-[0_0_0_2px_var(--color-rust)]')}
          >
            <Photo src={m.photo} alt="" className="aspect-[16/10]" />
            <div className="flex flex-1 flex-col p-5 md:p-8">
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <h2 id={`${m.id}-h`} className="caps text-headline">
                  {m.name}
                </h2>
                <p className="text-lg font-semibold tabular-nums">
                  {money(m.price)} <span className="text-sm font-normal text-muted">{TASTING_PAGE.perGuest}</span>
                </p>
              </div>
              <p className="mt-2 text-[0.9375rem] text-ink-2">{m.note}</p>
              <ol className="mt-6 flex-1 border-t border-line">
                {m.courses.map((c, i) => (
                  <li key={c.name} className="grid grid-cols-[2.5rem_1fr] border-b border-line py-3.5">
                    <span className="text-sm text-muted tabular-nums">({i + 1})</span>
                    <span>
                      <span className="block font-semibold">{c.name}</span>
                      <span className="block text-sm text-ink-2">{c.detail}</span>
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </article>
        ))}
      </div>

      <section aria-labelledby="plan-h" className="container-page mt-16 md:mt-24">
        <div className="grid gap-8 bg-rust p-6 text-cream on-dark md:grid-cols-12 md:gap-5 md:p-10">
          <div className="md:col-span-5">
            <h2 id="plan-h" className="caps text-headline">
              Lên kế hoạch bữa tối
            </h2>
            <p className="mt-2 max-w-sm text-[0.9375rem] text-cream/85">{TASTING_PAGE.dietary}</p>
          </div>
          <div className="space-y-6 md:col-span-7">
            <div className="space-y-2">
              <p className="text-sm font-semibold">
                Thực đơn
              </p>
              <Segmented label="Thực đơn" name="menu" value={menuId} options={TASTING.map((m) => ({ value: m.id, label: m.name }))} onChange={setMenuId} dark />
            </div>
            <div className="space-y-2">
              <p className="text-sm font-semibold">{TASTING_PAGE.pairing}</p>
              <Segmented
                label={TASTING_PAGE.pairing}
                name="pairing"
                value={pairing}
                options={PAIRINGS.map((p) => ({ value: p.id, label: p.price ? `${p.label} (+${money(p.price)})` : p.label }))}
                onChange={setPairing}
                dark
              />
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <p className="text-sm font-semibold">{TASTING_PAGE.guests}</p>
              <div className="text-ink">
                <Stepper label={TASTING_PAGE.guests} value={guests} min={1} max={MAX_PARTY} onChange={setGuests} />
              </div>
            </div>
            <div className="flex flex-wrap items-end justify-between gap-4 border-t border-cream/30 pt-6">
              <div>
                <p className="text-sm text-cream/85">{TASTING_PAGE.total}</p>
                <p aria-live="polite" className="text-[2rem] font-semibold tabular-nums">
                  {money(total)}
                </p>
                <p className="max-w-xs text-xs text-cream/80">{TASTING_PAGE.totalNote}</p>
              </div>
              <ButtonLink to={`/reserve?menu=${menuId}&party=${guests}`} variant="light" arrow>
                {TASTING_PAGE.book}
              </ButtonLink>
            </div>
          </div>
        </div>
        <Notice className="mt-5 max-w-2xl">Đồ uống ghép món được rót theo từng ly đi kèm mỗi món ăn. Gói 0% cồn sử dụng trà Shan Tuyết ủ lạnh, nước trái cây lên men và thảo mộc nhà nấu.</Notice>
      </section>
    </>
  )
}
