import { Bike, Copy, Plane, Ship, TrainFront } from 'lucide-react'

import { Button } from '../components/Button'
import { Container } from '../components/Container'
import { PageHeader, SectionTitle } from '../components/PageHeader'
import { Photo } from '../components/Photo'
import { Reveal } from '../components/Reveal'
import { useToast } from '../components/Toast'
import { SITE, VENUE } from '../content'
import { useDocumentTitle } from '../lib/useDocumentTitle'

const ICONS = { Subway: TrainFront, Ferry: Ship, Bike, Air: Plane }

/** A stylised (not to scale) map of the venue's surroundings, drawn in SVG. */
function MiniMap() {
  return (
    <svg
      viewBox="0 0 400 300"
      className="h-full w-full"
      role="img"
      aria-label="Map: the Ironworks sits on Kent Avenue by the East River, two blocks from the ferry pier and ten minutes' walk from Bedford Avenue station"
    >
      <rect width="400" height="300" fill="var(--color-cloud)" />
      <path d="M0 0 H120 C 100 80 130 160 90 300 H0 Z" fill="#8fd3ff" />
      <text x="28" y="160" fontFamily="Space Mono" fontSize="11" fill="#0a3a66" transform="rotate(-80 28 160)">
        EAST RIVER
      </text>
      {[60, 120, 180, 240].map((y) => (
        <line key={y} x1="110" y1={y} x2="400" y2={y + 20} stroke="#fff" strokeWidth="10" />
      ))}
      {[170, 240, 310].map((x) => (
        <line key={x} x1={x} y1="0" x2={x - 30} y2="300" stroke="#fff" strokeWidth="10" />
      ))}
      <line x1="150" y1="0" x2="120" y2="300" stroke="var(--color-pink)" strokeWidth="12" />
      <text x="152" y="24" fontFamily="Space Mono" fontSize="10" fill="var(--color-ink)">
        KENT AV
      </text>
      <rect x="95" y="196" width="34" height="12" fill="var(--color-ink)" />
      <text x="60" y="226" fontFamily="Space Mono" fontSize="10" fill="var(--color-ink)">
        FERRY
      </text>
      <circle cx="330" cy="92" r="12" fill="var(--color-cobalt)" />
      <text x="324" y="96" fontFamily="Anton" fontSize="12" fill="#fff">
        L
      </text>
      <text x="300" y="122" fontFamily="Space Mono" fontSize="10" fill="var(--color-ink)">
        BEDFORD AV
      </text>
      <path d="M330 104 C 300 140 220 150 170 150" stroke="var(--color-ink)" strokeWidth="2" strokeDasharray="4 4" fill="none" />
      <g transform="translate(150 150)">
        <circle r="26" fill="var(--color-tangerine)" stroke="var(--color-ink)" strokeWidth="2" />
        <text x="-15" y="5" fontFamily="Anton" fontSize="14" fill="var(--color-ink)">
          ASM
        </text>
      </g>
    </svg>
  )
}

export function Venue() {
  useDocumentTitle('Địa điểm và đi lại')
  const toast = useToast()
  const copy = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code)
      toast(`Copied ${code}`)
    } catch {
      toast(`Code: ${code}`)
    }
  }
  return (
    <>
      <PageHeader eyebrow={SITE.address} title="Địa điểm và đi lại" strap={VENUE.title} />
      <section className="bg-paper py-14 sm:py-20">
        <Container className="grid items-start gap-10 lg:grid-cols-[1.3fr_1fr]">
          <div className="-rotate-1 bg-paper p-3 shadow-[var(--shadow-float)] ring-2 ring-ink">
            <Photo name="venue" eager className="aspect-[3/2] w-full" />
          </div>
          <div>
            <p className="text-lg leading-relaxed">{VENUE.intro}</p>
            <dl className="mt-8 grid grid-cols-2 gap-4">
              {VENUE.facts.map((f) => (
                <div key={f.label} className="rounded-[var(--radius-md)] border-2 border-ink p-4">
                  <dt className="font-mono text-xs text-muted uppercase">{f.label}</dt>
                  <dd className="mt-1 font-semibold">{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Container>
      </section>
      <section aria-labelledby="travel" className="border-t-2 border-ink bg-cloud py-14 sm:py-20">
        <Container className="grid gap-10 lg:grid-cols-2">
          <div>
            <SectionTitle>
              <span id="travel">Đường đi</span>
            </SectionTitle>
            <ul className="mt-8 grid gap-4">
              {VENUE.travel.map((t, i) => {
                const Icon = ICONS[t.mode as keyof typeof ICONS]
                return (
                  <li key={t.mode}>
                    <Reveal delay={i * 0.05} className="flex gap-4">
                      <span className="grid size-12 shrink-0 place-items-center rounded-full bg-lime ring-2 ring-ink">
                        <Icon aria-hidden className="size-5" />
                      </span>
                      <div>
                        <h3 className="font-bold">{t.mode}</h3>
                        <p className="mt-1 text-muted">{t.detail}</p>
                      </div>
                    </Reveal>
                  </li>
                )
              })}
            </ul>
          </div>
          <div className="aspect-[4/3] overflow-hidden rounded-[var(--radius-lg)] border-2 border-ink">
            <MiniMap />
          </div>
        </Container>
      </section>
      <section aria-labelledby="stay" className="on-dark grid-paper py-14 text-paper sm:py-20">
        <Container>
          <SectionTitle className="text-lime">
            <span id="stay">Nơi ở</span>
          </SectionTitle>
          <p className="mt-3 max-w-xl text-on-dark-muted">Giá giữ cho người tham dự tới hết ngày 30 tháng 11 năm 2026. Đọc mã khi đặt phòng.</p>
          <ul className="mt-8 grid gap-5 md:grid-cols-3">
            {VENUE.hotels.map((h) => (
              <li key={h.name} className="rounded-[var(--radius-md)] bg-paper p-6 text-ink">
                <h3 className="display text-[1.9rem]">{h.name}</h3>
                <p className="mt-1 text-sm text-muted">
                  {h.distance} · {h.rate}
                </p>
                <div className="mt-5 flex items-center justify-between gap-3 rounded-full bg-cloud py-1 pr-1 pl-4">
                  <code className="font-mono text-sm font-bold">{h.code}</code>
                  <Button
                    size="sm"
                    variant="dark"
                    icon={<Copy className="size-4" />}
                    onClick={() => copy(h.code)}
                    aria-label={`Copy code ${h.code} for ${h.name}`}
                  >
                    Copy
                  </Button>
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </section>
      <section aria-label="More photos" className="grid sm:grid-cols-2">
        <Photo name="workshop" className="aspect-[3/2] w-full" />
        <Photo name="networking" className="aspect-[3/2] w-full" />
      </section>
    </>
  )
}
