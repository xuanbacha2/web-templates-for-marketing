import { Award, Palette } from 'lucide-react'

import { Card } from '../components/Card'
import { Counter } from '../components/Counter'
import { Photo } from '../components/Photo'
import { Reveal } from '../components/Reveal'
import { INTRO } from '../data'

const ICONS = { award: Award, palette: Palette }

function FeatureCard({ card }: { card: (typeof INTRO.cards)[number] }) {
  const Icon = ICONS[card.icon]
  return (
    <Card tone="outline" className="flex min-h-[300px] flex-col justify-between gap-10 p-6 lg:min-h-[370px] lg:p-7">
      <div className="flex flex-col gap-5">
        <Icon className="size-8 text-ink" strokeWidth={1.3} aria-hidden />
        <h3 className="font-sans text-[20px] leading-snug font-normal text-ink lg:text-[22px]">{card.title}</h3>
      </div>
      <p className="text-[14px] leading-[1.6] text-body">{card.body}</p>
    </Card>
  )
}

function StatCard({ stat }: { stat: (typeof INTRO.stats)[number] }) {
  return (
    <Card tone="paper" className="flex min-h-[180px] flex-col justify-end gap-2 p-6 lg:min-h-[370px] lg:p-7">
      <p className="text-[44px] leading-none font-normal text-ink">
        <Counter to={stat.value} suffix={stat.suffix} />
      </p>
      <p className="text-[18px] text-muted">{stat.label}</p>
    </Card>
  )
}

export function Intro() {
  return (
    <section aria-labelledby="intro-title" className="frame relative overflow-hidden px-5 pt-20 pb-20 sm:px-10 lg:px-20 lg:pt-[100px] lg:pb-[110px]">
      <Reveal>
        <h2 id="intro-title" className="display relative z-10 mx-auto max-w-[1000px] text-center text-[clamp(40px,5.6vw,78px)] leading-[1.08] text-ink">
          {INTRO.title}
        </h2>
      </Reveal>
      <div className="relative mt-10 lg:-mt-[78px]">
        <Reveal y={40} className="relative z-[1] mx-auto w-[min(86vw,500px)] lg:absolute lg:top-0 lg:left-1/2 lg:z-[2] lg:-translate-x-1/2">
          <div className="round aspect-square w-full overflow-hidden rounded-full bg-sand shadow-[0_0_0_14px_var(--color-canvas)]">
            <Photo name="flowersCircle" alt="Hoa sao nhái trắng hồng cùng nụ hoa vàng tươi" className="size-full" imgClassName="scale-[1.02] object-[50%_30%]" />
          </div>
        </Reveal>
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-0 lg:grid-cols-4 lg:pt-[290px]">
          <FeatureCard card={INTRO.cards[0]} />
          <StatCard stat={INTRO.stats[0]} />
          <StatCard stat={INTRO.stats[1]} />
          <FeatureCard card={INTRO.cards[1]} />
        </div>
      </div>
    </section>
  )
}
