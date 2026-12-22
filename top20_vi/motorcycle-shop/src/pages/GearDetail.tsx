import { ArrowLeft, Check, RotateCcw, Truck } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { Link, useParams } from 'react-router'

import { GearImage } from '../components/art/Media'
import { Button } from '../components/Button'
import { Field, FormMessage, Input } from '../components/Field'
import { GearCard } from '../components/ProductCards'
import { Badge, Card, QuantityStepper, Segmented } from '../components/Primitives'
import { useToast } from '../components/Toast'
import { GEAR, SHIPPING, findGear } from '../data'
import { postJson } from '../lib/api'
import { money } from '../lib/format'
import { useStore } from '../lib/store'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import { validateSubscribe } from '../shared/validation'
import { NotFound } from './NotFound'

export function GearDetail() {
  const { slug = '' } = useParams()
  const gear = findGear(slug)
  if (!gear) return <NotFound />
  return <GearProduct key={gear.slug} slug={gear.slug} />
}

function GearProduct({ slug }: { slug: string }) {
  const gear = findGear(slug)!
  useDocumentTitle(gear.name)
  const { add, setCartOpen } = useStore()
  const toast = useToast()
  const [size, setSize] = useState<string>('')
  const [qty, setQty] = useState(1)
  const [sizeError, setSizeError] = useState<string>()
  const out = gear.stock <= 0

  function addToCart() {
    if (gear.sizes && !size) {
      setSizeError('Vui lòng chọn kích cỡ.')
      document.getElementById('size-group')?.querySelector('input')?.focus()
      return
    }
    add({ kind: 'gear', slug: gear.slug, size: size || undefined, qty })
    toast(`Đã thêm ${gear.name}${size ? ` (cỡ ${size})` : ''} vào giỏ hàng`)
    setCartOpen(true)
  }

  return (
    <>
      <div className="container-page">
        <Link to="/gear" className="inline-flex min-h-10 items-center gap-1.5 text-[15px] text-muted hover:text-ink">
          <ArrowLeft className="size-4" aria-hidden /> Tất cả phụ kiện
        </Link>
      </div>
      <section className="container-page grid gap-[6px] pt-2 lg:grid-cols-[1.3fr_1fr]" aria-labelledby="gear-title">
        <Card className="relative flex aspect-square items-center justify-center lg:aspect-auto lg:min-h-[600px]">
          <GearImage gear={gear} className="w-[66%] max-w-[460px]" />
          {gear.badge && (
            <Badge tone="ink" className="absolute top-5 left-5">
              {gear.badge}
            </Badge>
          )}
        </Card>
        <Card className="flex flex-col gap-6 p-6 md:p-8">
          <div>
            <p className="text-[15px] text-muted">{gear.category}</p>
            <h1 id="gear-title" className="font-display mt-1 text-[clamp(2rem,1.45rem+1.4vw,2.9rem)] leading-[1.08]">
              {gear.name}
            </h1>
            <p className="mt-3 text-[32px] leading-none font-semibold tracking-tight tabular">{money(gear.price)}</p>
            <p className="mt-4 text-[16px] text-ink-2">{gear.description}</p>
          </div>

          {out ? (
            <NotifyForm name={gear.name} />
          ) : (
            <>
              {gear.sizes && (
                <div id="size-group">
                  <p className="mb-3 text-[16px] font-medium">Kích cỡ</p>
                  <Segmented
                    label="Chọn kích cỡ"
                    options={gear.sizes.map((s) => ({ value: s, label: s }))}
                    value={size}
                    onChange={(v) => {
                      setSize(v)
                      setSizeError(undefined)
                    }}
                  />
                  {sizeError && (
                    <p role="alert" className="mt-2 text-sm text-red-ink">
                      {sizeError}
                    </p>
                  )}
                </div>
              )}
              <div className="flex flex-wrap items-center gap-3">
                <QuantityStepper label="Số lượng" value={qty} onChange={setQty} max={Math.min(9, gear.stock)} />
                <Button size="lg" className="flex-1" onClick={addToCart}>
                  Thêm vào giỏ hàng
                </Button>
              </div>
              {gear.stock <= 4 && <p className="text-[15px] text-warning">Chỉ còn {gear.stock} sản phẩm trong kho DreamWing.</p>}
            </>
          )}

          <ul className="flex flex-col gap-2.5 border-t border-line pt-6">
            {gear.details.map((d) => (
              <li key={d} className="flex items-center gap-2.5 text-[15px]">
                <Check className="size-4 text-success" aria-hidden /> {d}
              </li>
            ))}
          </ul>
          <div className="mt-auto grid gap-3 text-[14px] text-muted sm:grid-cols-2">
            <p className="flex items-start gap-2">
              <Truck className="mt-0.5 size-4 shrink-0" aria-hidden /> Miễn phí giao hàng cho đơn từ {money(SHIPPING.freeOver)}, dưới mức này {money(SHIPPING.gear)}.
            </p>
            <p className="flex items-start gap-2">
              <RotateCcw className="mt-0.5 size-4 shrink-0" aria-hidden /> Đổi kích cỡ trong 30 ngày khi còn nguyên tem mác.
            </p>
          </div>
        </Card>
      </section>
      <section className="container-page mt-16" aria-labelledby="related-title">
        <h2 id="related-title" className="font-display mb-6 text-[clamp(1.75rem,1.3rem+1.2vw,2.5rem)]">
          Phụ kiện thường chọn kèm
        </h2>
        <ul className="grid grid-cols-2 gap-[6px] lg:grid-cols-4">
          {GEAR.filter((g) => g.slug !== gear.slug)
            .slice(0, 4)
            .map((g) => (
              <li key={g.slug}>
                <GearCard gear={g} />
              </li>
            ))}
        </ul>
      </section>
    </>
  )
}

function NotifyForm({ name }: { name: string }) {
  const [email, setEmail] = useState('')
  const [error, setError] = useState<string>()
  const [busy, setBusy] = useState(false)
  const [done, setDone] = useState(false)
  async function submit(e: FormEvent) {
    e.preventDefault()
    const errs = validateSubscribe({ email })
    if (errs.email) return setError(errs.email)
    setBusy(true)
    const res = await postJson('/api/subscribe', { email, topic: 'restock' })
    setBusy(false)
    if (!res.ok) return setError(res.fieldErrors?.email ?? res.error)
    setDone(true)
  }
  if (done) return <FormMessage tone="success">Chúng tôi sẽ gửi email báo ngay khi {name} về kho.</FormMessage>
  return (
    <form onSubmit={submit} noValidate className="flex flex-col gap-3 rounded-[var(--radius-md)] bg-canvas p-5">
      <p className="text-[16px] font-medium">Sản phẩm tạm hết hàng. Để lại email để nhận thông báo khi hàng về.</p>
      <Field label="Email" error={error}>
        {(p) => <Input {...p} type="email" autoComplete="email" placeholder="ban@email.vn" value={email} onChange={(e) => setEmail(e.target.value)} />}
      </Field>
      <Button type="submit" loading={busy}>
        Báo cho tôi khi có hàng
      </Button>
    </form>
  )
}
