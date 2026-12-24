import { ArrowLeft } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router'

import { Button } from '../components/Button'
import { AgentMini, DevelopmentCard } from '../components/Cards'
import { EnquiryForm } from '../components/EnquiryForm'
import { Checkbox } from '../components/Field'
import { Header } from '../components/Header'
import { Badge, Container, EmptyState, Section, Stat } from '../components/Layout'
import { Modal } from '../components/Modal'
import { PageHero } from '../components/PageHero'
import { Photo } from '../components/Photo'
import { Reveal } from '../components/Reveal'
import { Chip, Segmented } from '../components/Segmented'
import { DEVELOPMENTS, type Development } from '../content'
import { cx } from '../lib/cx'
import { count, money, shortMoney } from '../lib/format'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import { NotFound } from './NotFound'

const STAGES = ['Tất cả', 'Mở bán', 'Đang xây dựng', 'Nhận nhà ngay'] as const

export function Developments() {
  useDocumentTitle('New homes')
  const [params, setParams] = useSearchParams()
  const stage = (STAGES as readonly string[]).includes(params.get('stage') ?? '') ? (params.get('stage') as (typeof STAGES)[number]) : 'Tất cả'
  const list = DEVELOPMENTS.filter((d) => stage === 'Tất cả' || d.stage === stage)
  const totals = {
    homes: DEVELOPMENTS.reduce((n, d) => n + d.homes, 0),
    available: DEVELOPMENTS.reduce((n, d) => n + d.units.filter((u) => u.status === 'available').length, 0),
  }
  return (
    <>
      <PageHero
        title="New homes"
        lead="Danh sách dự án đang mở bán, đang xây dựng và sẵn sàng bàn giao từ Masterise Homes. Đăng ký một lần để nhận bảng giá và lịch mở bán sớm."
      />
      <Section className="pt-10 sm:pt-14">
        <Container>
          <div className="mb-10 grid grid-cols-2 gap-6 sm:grid-cols-4">
            <Stat value={String(DEVELOPMENTS.length)} label="Developments on sale" />
            <Stat value={count(totals.homes)} label="Homes across them" />
            <Stat value={String(totals.available)} label="Released and available" />
            <Stat value={shortMoney(Math.min(...DEVELOPMENTS.map((d) => d.from)))} label="Prices from" />
          </div>
          <div role="group" aria-label="Lọc theo giai đoạn" className="mb-10 flex flex-wrap gap-2">
            {STAGES.map((s) => (
              <Chip key={s} active={stage === s} onClick={() => setParams(s === 'Tất cả' ? {} : { stage: s }, { preventScrollReset: true })}>
                {s}
              </Chip>
            ))}
          </div>
          {list.length ? (
            <div className="grid gap-x-6 gap-y-12 md:grid-cols-3">
              {list.map((d, i) => (
                <Reveal key={d.id} delay={i * 0.06}>
                  <DevelopmentCard d={d} />
                </Reveal>
              ))}
            </div>
          ) : (
            <EmptyState title="Chưa có dự án ở giai đoạn này" body="Đăng ký nhận tin với đội dự án mới để cập nhật lịch mở bán sắp tới." action={<Button onClick={() => setParams({})}>Xem tất cả</Button>} />
          )}
        </Container>
      </Section>
    </>
  )
}

export function DevelopmentDetail() {
  const { id } = useParams()
  const d = DEVELOPMENTS.find((x) => x.id === id)
  useDocumentTitle(d?.name ?? 'Không tìm thấy')
  if (!d) return <NotFound />
  return <DevelopmentBody d={d} />
}

function DevelopmentBody({ d }: { d: Development }) {
  const [beds, setBeds] = useState<'all' | '1' | '2' | '3'>('all')
  const [onlyAvailable, setOnlyAvailable] = useState(false)
  const [unitId, setUnitId] = useState<string | null>(null)
  const [registerOpen, setRegisterOpen] = useState(false)
  const units = useMemo(() => d.units.filter((u) => (beds === 'all' || u.beds === Number(beds)) && (!onlyAvailable || u.status === 'available')), [d.units, beds, onlyAvailable])
  const unit = d.units.find((u) => u.id === unitId)
  return (
    <>
      <div className="bg-signal">
        <Header />
        <Container className="pt-8 pb-10 sm:pt-12">
          <Link to="/developments" className="link-line inline-flex min-h-10 items-center gap-1.5 text-[0.9375rem]">
            <ArrowLeft className="size-4" aria-hidden /> Tất cả dự án mới
          </Link>
          <div className="mt-4 grid gap-6 lg:grid-cols-[1fr_minmax(0,24rem)] lg:items-end">
            <div>
              <p className="text-lead">
                {d.area}, {d.stage.toLowerCase()}
              </p>
              <h1 className="font-display text-display -ml-[0.05em] mt-2 animate-rise">{d.name}</h1>
            </div>
            <div className="space-y-4 lg:pb-3">
              <p className="text-lead">{d.summary}</p>
              <Button onClick={() => setRegisterOpen(true)} size="lg">
                Đăng ký quan tâm
              </Button>
            </div>
          </div>
        </Container>
      </div>

      <Section className="pt-10 sm:pt-14">
        <Container className="grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
          <Photo image={d.image} eager className="aspect-[3/4] lg:sticky lg:top-6 lg:self-start" />
          <div className="min-w-0 space-y-12">
            <dl className="grid grid-cols-2 gap-6 sm:grid-cols-4">
              {[
                ['From', shortMoney(d.from)],
                ['Homes', String(d.homes)],
                ['Storeys', String(d.storeys)],
                ['Bàn giao', d.completion],
              ].map(([k, v]) => (
                <div key={k} className="border-t border-ink pt-3">
                  <dt className="text-sm text-muted">{k}</dt>
                  <dd className="mt-1 text-xl font-medium tracking-[-0.02em]">{v}</dd>
                </div>
              ))}
            </dl>
            <div className="max-w-[62ch] space-y-4 text-ink-2">
              {d.description.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
              <p className="text-sm text-muted">
                Developer: {d.developer}. Architect: {d.architect}.
              </p>
            </div>

            <div>
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-2xl font-medium tracking-[-0.03em]">Căn đã mở bán</h2>
                <div className="flex flex-wrap items-center gap-4">
                  <Segmented
                    label="Bedrooms"
                    size="sm"
                    options={[
                      { id: 'all', label: 'Tất cả' },
                      { id: '1', label: '1 bed' },
                      { id: '2', label: '2 bed' },
                      { id: '3', label: '3 bed' },
                    ]}
                    value={beds}
                    onChange={setBeds}
                  />
                  <Checkbox label="Available only" checked={onlyAvailable} onChange={(e) => setOnlyAvailable(e.target.checked)} />
                </div>
              </div>
              {units.length ? (
                <div className="relative overflow-x-auto">
                  <table className="w-full min-w-[34rem] text-left text-[0.9375rem]">
                    <thead>
                      <tr className="border-b border-ink text-sm text-muted">
                        <th scope="col" className="py-2.5 font-normal">Home</th>
                        <th scope="col" className="py-2.5 font-normal">Plan</th>
                        <th scope="col" className="py-2.5 font-normal">Beds</th>
                        <th scope="col" className="py-2.5 text-right font-normal">Size</th>
                        <th scope="col" className="py-2.5 text-right font-normal">Price</th>
                        <th scope="col" className="py-2.5 pl-4 font-normal">
                          <span className="sr-only">Tình trạng và thao tác</span>
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {units.map((u) => (
                        <tr key={u.id} className={cx('border-b border-line-strong', u.status === 'sold' && 'text-muted')}>
                          <th scope="row" className="py-3 font-medium tabular">
                            {u.id}
                            <span className="block text-xs font-normal text-muted">Floor {u.floor}</span>
                          </th>
                          <td className="py-3">{u.plan}</td>
                          <td className="py-3 tabular">
                            {u.beds} bd, {u.baths} ba
                          </td>
                          <td className="py-3 text-right tabular">{count(u.sqft)} sq ft</td>
                          <td className={cx('py-3 text-right tabular', u.status === 'sold' && 'line-through')}>{money(u.price)}</td>
                          <td className="py-3 pl-4 text-right">
                            {u.status === 'available' ? (
                              <Button size="sm" variant="outline" onClick={() => setUnitId(u.id)} aria-label={`Enquire about ${u.id}`}>
                                Enquire
                              </Button>
                            ) : (
                              <Badge tone={u.status === 'reserved' ? 'line' : 'paper'}>{u.status === 'reserved' ? 'Reserved' : 'Sold'}</Badge>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <EmptyState title="No homes match" body="Try another bedroom count, or register to hear about the next release." />
              )}
            </div>

            <div className="grid gap-10 sm:grid-cols-2">
              <div>
                <h2 className="mb-4 text-2xl font-medium tracking-[-0.03em]">Tiện ích</h2>
                <ul className="space-y-2.5">
                  {d.amenities.map((a) => (
                    <li key={a} className="border-b border-line pb-2.5">
                      {a}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h2 className="mb-4 text-2xl font-medium tracking-[-0.03em]">Lịch thanh toán</h2>
                <ol className="space-y-2.5">
                  {d.deposit.map((a, i) => (
                    <li key={a} className="flex gap-3 border-b border-line pb-2.5">
                      <span className="text-muted tabular">{i + 1}</span>
                      {a}
                    </li>
                  ))}
                </ol>
              </div>
            </div>
            <AgentMini id="yuna-okafor-lin" className="border-t border-ink pt-6" />
          </div>
        </Container>
      </Section>

      <Modal open={!!unit} onClose={() => setUnitId(null)} title={unit ? `Enquire about ${unit.id}` : ''} description={unit ? `${d.name}, ${unit.beds} bedrooms, ${count(unit.sqft)} sq ft, ${money(unit.price)}` : undefined}>
        {unit && <EnquiryForm kind="interest" subject={`${d.name} ${unit.id}`} to="Yuna Okafor-Lin" developmentId={d.id} unitId={unit.id} submitLabel="Send enquiry" messageLabel="Questions about this home" />}
      </Modal>
      <Modal open={registerOpen} onClose={() => setRegisterOpen(false)} title={`Register for ${d.name}`} description="Price lists, floor plans and release dates, before they are public.">
        <EnquiryForm kind="interest" subject={d.name} to="Yuna Okafor-Lin" developmentId={d.id} submitLabel="Đăng ký quan tâm" messageLabel="What are you looking for?" />
      </Modal>
    </>
  )
}
