import { motion } from 'motion/react'
import { useState } from 'react'
import { useNavigate } from 'react-router'

import { ButtonLink } from '../components/Button'
import { Frame } from '../components/Frame'
import { Nav } from '../components/Nav'
import { Photo } from '../components/Photo'
import { SearchBar } from '../components/SearchBar'
import { home } from '../content'
import { defaultSearch, toQuery } from '../lib/search'
import { update, useStore } from '../lib/store'

const ease = [0.22, 1, 0.36, 1] as const

export function Hero() {
  const saved = useStore((s) => s.search)
  const [search, setSearch] = useState(() => saved ?? defaultSearch())
  const navigate = useNavigate()
  return (
    <section className="relative lg:pt-[72px]" aria-labelledby="hero-title">
      <div aria-hidden className="absolute inset-0 hidden overflow-hidden lg:block">
        <Photo name="hero" alt="" eager className="scale-110 object-[50%_60%] blur-[5px] brightness-[0.86]" />
      </div>
      <Frame>
        <Nav />
        <div className="px-4 pt-12 pb-12 text-center sm:px-[22px] lg:h-[387px] lg:pt-[46px] lg:pb-0">
          <h1 id="hero-title" className="mx-auto max-w-[1000px] font-serif text-display font-normal tracking-[-0.018em] text-ink">
            {home.title.map((line, i) => (
              <motion.span key={line} className="inline lg:block" initial={{ opacity: 0, y: 26 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.08 + i * 0.12, ease }}>
                {line}{' '}
              </motion.span>
            ))}
          </h1>
          <motion.p className="mx-auto mt-[22px] max-w-[660px] text-[16px] leading-[1.45] text-ink-2" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.32, ease }}>
            {home.lede}
          </motion.p>
          <motion.div className="mt-[26px] flex flex-wrap items-center justify-center gap-x-11 gap-y-3" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.45 }}>
            <ButtonLink to="/collection" variant="outline" className="min-w-[148px]">
              {home.primary}
            </ButtonLink>
            <ButtonLink to="/about" variant="ghost" arrow>
              {home.secondary}
            </ButtonLink>
          </motion.div>
        </div>
      </Frame>
      <div aria-hidden className="relative mx-auto hidden h-[70px] bg-paper lg:block lg:w-[calc(100%-144px)] lg:max-w-[1296px]" />
      <div className="relative z-20 mx-auto w-full px-4 sm:px-6 lg:-mt-[55px] lg:w-[calc(100%-260px)] lg:max-w-[1180px] lg:px-0">
        <div className="animate-bar-in">
          <SearchBar
            value={search}
            onChange={setSearch}
            onSubmit={(s) => {
              update((st) => ({ ...st, search: s }))
              navigate(`/collection${toQuery(s)}`)
            }}
          />
        </div>
      </div>
      <div className="relative mx-auto -mt-[90px] h-[360px] w-full overflow-hidden sm:h-[440px] lg:-mt-[40px] lg:h-[460px] lg:w-[calc(100%-144px)] lg:max-w-[1296px]">
        <Photo name="hero" alt="Du thuyền động cơ chạy êm qua mặt vịnh biển lúc hoàng hôn" eager priority className="animate-drift object-[50%_58%]" />
      </div>
    </section>
  )
}
