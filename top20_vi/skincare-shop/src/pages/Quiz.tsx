import { ArrowLeft, ArrowRight, Moon, RotateCcw, ShoppingBag, Sun } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useRef, useState } from 'react'
import { Link } from 'react-router'

import { SerumStill } from '../components/Art'
import { ProductArt } from '../components/ProductArt'
import { Badge, Button, Card, Container, OptionCard } from '../components/ui'
import { bySlug, quiz, type Product, type SkinType } from '../content'
import { money } from '../lib/money'
import { usePersistent } from '../lib/persist'
import { useStore } from '../lib/store'
import { useTitle } from '../lib/title'

type Answers = Partial<Record<'type' | 'concern' | 'sun' | 'length', string>>

interface RoutineItem {
  product: Product
  stepLabel: string
  why: string
}

interface RoutineRecommendation {
  morning: RoutineItem[]
  evening: RoutineItem[]
  uniqueProducts: Product[]
  total: number
}

const pick = (slug: string) => bySlug(slug)!

/** Gợi ý chu trình sáng & tối từ đúng 12 sản phẩm thuần chay Cocoon theo loại da. */
export function recommend(a: Answers): RoutineRecommendation {
  const skinType = (a.type as SkinType | undefined) ?? 'Da hỗn hợp'
  const concern = a.concern ?? ''
  const full = a.length !== 'compact'

  const cleanser = pick('centella-ampoule-foam')
  const toner = pick('dew-milk-toner')
  const micellar = pick('centella-facial-serum')
  const spf = pick('daily-sheer-spf')
  const melonMask = pick('cica-sleeping-mask')
  const turmericMask = pick('vitamin-c-glow-drops')
  const faceScrub = pick('rice-milk-cleansing-balm')
  const bodyScrub = pick('barrier-recovery-gel')
  const hairTonic = pick('blemish-clearing-serum')

  const morning: RoutineItem[] = [
    {
      product: cleanser,
      stepLabel: 'Bước 1 · Rửa mặt',
      why:
        skinType === 'Da khô nhạy cảm'
          ? 'Làm sạch dịu nhẹ ở pH 5.5, không sulfate để tránh khô căng buổi sáng.'
          : 'Lấy đi bã nhờn tiết ra sau một đêm, giữ vùng chữ T thoáng sạch.',
    },
    ...(full || skinType === 'Da dầu mụn' || skinType === 'Da khô nhạy cảm'
      ? [
          {
            product: toner,
            stepLabel: 'Bước 2 · Cân bằng',
            why:
              skinType === 'Da khô nhạy cảm'
                ? 'Không cồn khô, cấp ẩm tức thì và làm dịu vùng da dễ ửng đỏ.'
                : 'Chiết xuất bí đao cùng 5% Niacinamide giảm bóng dầu suốt buổi sáng.',
          },
        ]
      : []),
    {
      product: spf,
      stepLabel: full || skinType === 'Da dầu mụn' || skinType === 'Da khô nhạy cảm' ? 'Bước 3 · Chống nắng' : 'Bước 2 · Chống nắng',
      why:
        a.sun === 'high'
          ? 'Chống nắng phổ rộng SPF50+ PA++++ chịu mồ hôi tốt khi chạy xe ngoài trời, không cay mắt.'
          : 'Kết cấu sữa ráo nhanh sau 15 giây, không nâng tông bệch và bảo vệ da khỏi tia UVA/UVB.',
    },
  ]

  const evening: RoutineItem[] = [
    ...(full || a.sun === 'high' || skinType === 'Da dầu mụn'
      ? [
          {
            product: micellar,
            stepLabel: 'Bước 1 · Tẩy trang',
            why: 'Lau sạch kem chống nắng và bụi mịn cuối ngày bằng công nghệ Micellar dịu nhẹ, không cay mắt.',
          },
        ]
      : []),
    {
      product: cleanser,
      stepLabel: full || a.sun === 'high' || skinType === 'Da dầu mụn' ? 'Bước 2 · Rửa mặt' : 'Bước 1 · Rửa mặt',
      why: 'Rửa sạch sâu lỗ chân lông mà vẫn giữ lớp màng ẩm tự nhiên trên da.',
    },
  ]

  if (skinType === 'Da xỉn màu sau nắng' || concern === 'Da xỉn màu') {
    evening.push({
      product: turmericMask,
      stepLabel: '2–3 tối/tuần · Mặt nạ sáng da',
      why: 'Tinh bột nghệ Hưng Yên và Vitamin B3 hỗ trợ mờ thâm sạm sau nắng, rửa xong không ám vàng.',
    })
  } else if (skinType === 'Da dầu mụn') {
    evening.push({
      product: melonMask,
      stepLabel: '2–3 tối/tuần · Mặt nạ giảm dầu mụn',
      why: 'Hút bớt dầu thừa vùng chữ T và hạ nhiệt các nốt mụn đang sưng đỏ.',
    })
  } else if (skinType === 'Da hỗn hợp' && full) {
    evening.push({
      product: faceScrub,
      stepLabel: '1–2 tối/tuần · Tẩy da chết mặt',
      why: 'Hạt cà phê Đắk Lắk xay siêu mịn giúp sạch mụn đầu đen cánh mũi và da sáng mịn hơn.',
    })
  } else if (skinType === 'Da khô nhạy cảm' && full) {
    evening.push({
      product: turmericMask,
      stepLabel: '2 tối/tuần · Mặt nạ dịu sáng da',
      why: 'Bột yến mạch và nghệ Hưng Yên làm dịu da sau ngày dài, cải thiện sắc da đều màu.',
    })
  }

  evening.push({
    product: toner,
    stepLabel: 'Bước cuối · Cân bằng da',
    why: 'Khóa lại cảm giác mềm ẩm, giúp da nghỉ ngơi nhẹ thoáng qua đêm.',
  })

  if (concern === 'Tóc gãy rụng') {
    evening.push(
      {
        product: hairTonic,
        stepLabel: 'Dưỡng tóc sau gội',
        why: 'Tinh dầu vỏ bưởi ép lạnh giảm gãy rụng, nuôi tóc con mà không bết da đầu.',
      },
      {
        product: bodyScrub,
        stepLabel: '2 lần/tuần · Cơ thể',
        why: 'Cà phê Đắk Lắk và bơ ca cao Tiền Giang giúp da cơ thể mềm mịn sau khi tắm.',
      },
    )
  }

  const seen = new Set<string>()
  const uniqueProducts: Product[] = []
  for (const item of [...morning, ...evening]) {
    if (!seen.has(item.product.slug)) {
      seen.add(item.product.slug)
      uniqueProducts.push(item.product)
    }
  }
  const total = uniqueProducts.reduce((sum, p) => sum + p.sizes[0].price, 0)

  return { morning, evening, uniqueProducts, total }
}

export function Quiz() {
  useTitle('Trắc nghiệm xây dựng chu trình dưỡng da')
  const [answers, setAnswers] = usePersistent<Answers>('cocoon-quiz', {})
  const [step, setStep] = useState(() => (Object.keys(answers).length >= quiz.questions.length ? quiz.questions.length : 0))
  const heading = useRef<HTMLHeadingElement>(null)
  const done = step >= quiz.questions.length
  const q = quiz.questions[Math.min(step, quiz.questions.length - 1)]
  const value = answers[q.id as keyof Answers]

  const go = (n: number) => {
    setStep(n)
    window.setTimeout(() => heading.current?.focus(), 50)
  }

  return (
    <Container className="mt-8">
      <div className="grid gap-4 lg:grid-cols-[1fr_1.25fr]">
        <div className="wall-calm on-dark relative min-h-[300px] overflow-hidden rounded-panel p-8 text-white shadow-card sm:p-12 lg:min-h-[640px]">
          <p className="text-[14px] font-medium">Trắc nghiệm da Cocoon</p>
          <h1 className="mt-3 max-w-sm text-balance text-[36px] font-semibold leading-[1.08] tracking-[-0.03em] sm:text-[48px]">{quiz.title}</h1>
          <p className="mt-4 max-w-sm text-pretty text-[16px] leading-relaxed text-white/90">{quiz.intro}</p>
          <div className="absolute bottom-8 right-6 hidden h-[46%] w-[48%] lg:block">
            <SerumStill className="h-full w-full" />
          </div>
        </div>

        <Card className="p-6 sm:p-10">
          {!done ? (
            <>
              <div className="flex items-center justify-between gap-4 text-[14px] text-muted">
                <span>
                  Câu hỏi {step + 1} / {quiz.questions.length}
                </span>
                <div className="h-1.5 w-40 overflow-hidden rounded-pill bg-surface-2" role="progressbar" aria-label="Tiến độ trắc nghiệm" aria-valuemin={0} aria-valuemax={quiz.questions.length} aria-valuenow={step}>
                  <motion.div className="h-full rounded-pill bg-ink" animate={{ width: `${(step / quiz.questions.length) * 100}%` }} transition={{ duration: 0.4 }} />
                </div>
              </div>
              <AnimatePresence mode="wait">
                <motion.fieldset key={q.id} initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }} transition={{ duration: 0.3 }} className="mt-8">
                  <legend className="contents">
                    <h2 ref={heading} tabIndex={-1} className="text-balance text-[26px] font-medium leading-tight tracking-[-0.025em] focus:outline-none sm:text-[32px]">
                      {q.question}
                    </h2>
                  </legend>
                  <div className="mt-6 grid gap-3">
                    {q.options.map((o) => (
                      <OptionCard key={o.value} name={q.id} value={o.value} checked={value === o.value} onChange={(v) => setAnswers((a) => ({ ...a, [q.id]: v }))} title={o.label} detail={'hint' in o ? o.hint : undefined} />
                    ))}
                  </div>
                </motion.fieldset>
              </AnimatePresence>
              <div className="mt-8 flex justify-between gap-3">
                <Button variant="ghost" disabled={step === 0} onClick={() => go(step - 1)}>
                  <ArrowLeft aria-hidden /> Quay lại
                </Button>
                <Button disabled={!value} onClick={() => go(step + 1)}>
                  {step === quiz.questions.length - 1 ? 'Xem chu trình gợi ý' : 'Tiếp tục'} <ArrowRight aria-hidden />
                </Button>
              </div>
            </>
          ) : (
            <Result
              answers={answers}
              headingRef={heading}
              onRestart={() => {
                setAnswers({})
                go(0)
              }}
            />
          )}
        </Card>
      </div>
    </Container>
  )
}

function RoutineList({ title, icon, items }: { title: string; icon: React.ReactNode; items: RoutineItem[] }) {
  return (
    <div className="mt-6">
      <div className="mb-3 flex items-center gap-2 text-[15px] font-medium text-ink">
        {icon}
        <h3>{title}</h3>
      </div>
      <ol className="space-y-3">
        {items.map(({ product, stepLabel, why }) => (
          <li key={`${title}-${product.slug}`} className="flex items-center gap-4 rounded-[22px] border border-line p-3">
            <div className="grid size-[72px] shrink-0 place-items-center rounded-[16px] bg-surface-2 p-2">
              <ProductArt product={product} />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-[12px] font-medium text-muted">{stepLabel}</p>
              <Link to={`/product/${product.slug}`} className="font-medium hover:underline">
                {product.name}
              </Link>
              <p className="mt-0.5 text-[13px] leading-snug text-muted">{why}</p>
            </div>
            <p className="shrink-0 text-[15px] font-semibold tabular-nums">{money(product.sizes[0].price)}</p>
          </li>
        ))}
      </ol>
    </div>
  )
}

function Result({ answers, onRestart, headingRef }: { answers: Answers; onRestart: () => void; headingRef: React.RefObject<HTMLHeadingElement | null> }) {
  const { addMany } = useStore()
  const { morning, evening, uniqueProducts, total } = recommend(answers)
  return (
    <div>
      <div className="flex flex-wrap items-center gap-2">
        <Badge tone="amber">{answers.type ?? 'Da hỗn hợp'}</Badge>
        <Badge tone="success">{uniqueProducts.length} sản phẩm thuần chay</Badge>
      </div>
      <h2 ref={headingRef} tabIndex={-1} className="mt-3 text-[28px] font-medium leading-tight tracking-[-0.025em] focus:outline-none sm:text-[34px]">
        Chu trình sáng &amp; tối dành cho bạn
      </h2>
      <p className="mt-1.5 text-[14px] text-muted">
        Một số sản phẩm như Gel rửa mặt và Nước cân bằng dùng chung cả sáng lẫn tối nên chỉ tính tiền 1 lần trong tổng bộ.
      </p>

      <RoutineList title="Buổi sáng — Làm sạch & chống nắng" icon={<Sun className="size-4 text-amber-ink" aria-hidden />} items={morning} />
      <RoutineList title="Buổi tối — Tẩy trang & chăm sóc chuyên sâu" icon={<Moon className="size-4 text-ink-2" aria-hidden />} items={evening} />

      <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
        <Button variant="ghost" onClick={onRestart}>
          <RotateCcw aria-hidden /> Làm lại trắc nghiệm
        </Button>
        <Button size="lg" onClick={() => addMany(uniqueProducts)}>
          <ShoppingBag aria-hidden /> Thêm trọn bộ · {money(total)}
        </Button>
      </div>
    </div>
  )
}
