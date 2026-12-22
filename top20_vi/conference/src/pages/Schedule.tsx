import { AlertTriangle, Bookmark, CalendarPlus, Trash2 } from 'lucide-react'
import { useMemo, useState } from 'react'

import { Button, ButtonLink } from '../components/Button'
import { Container } from '../components/Container'
import { EmptyState } from '../components/EmptyState'
import { Modal } from '../components/Overlay'
import { PageHeader } from '../components/PageHeader'
import { SessionCard } from '../components/SessionCard'
import { useToast } from '../components/Toast'
import { DAYS, SESSIONS, SITE } from '../content'
import { downloadIcs } from '../lib/download'
import { clashes, icsFor, minutes } from '../lib/format'
import { useStore } from '../lib/store'
import { useDocumentTitle } from '../lib/useDocumentTitle'

export function Schedule() {
  useDocumentTitle('My schedule')
  const { saved, clearSaved } = useStore()
  const toast = useToast()
  const [confirm, setConfirm] = useState(false)
  const mine = useMemo(() => SESSIONS.filter((s) => saved.includes(s.id)).sort((a, b) => a.day - b.day || minutes(a.start) - minutes(b.start)), [saved])
  const clash = useMemo(() => clashes(mine), [mine])
  const exportAll = () => {
    const events = mine.map((s) =>
      icsFor(s, DAYS[s.day - 1].iso, SITE.address)
        .split('\r\n')
        .slice(3, -1)
        .join('\r\n'),
    )
    downloadIcs('assembly-27-my-schedule.ics', ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Assembly//Agenda//EN', ...events, 'END:VCALENDAR'].join('\r\n'))
    toast(`${mine.length} sessions exported`)
  }
  return (
    <>
      <PageHeader
        eyebrow="Saved in this browser"
        title="My schedule"
        strap={mine.length ? `${mine.length} session${mine.length === 1 ? '' : 's'} saved across two days.` : 'Your personal agenda lives here.'}
      />
      <Container className="py-10 sm:py-14">
        {mine.length === 0 ? (
          <EmptyState
            icon={<Bookmark className="size-7" />}
            title="Nothing saved yet"
            action={
              <ButtonLink to="/agenda" chevrons>
                Browse the agenda
              </ButtonLink>
            }
          >
            Tap the bookmark on any talk or workshop and it lands here, with clash warnings when two overlap.
          </EmptyState>
        ) : (
          <>
            <div className="flex flex-wrap items-center gap-3">
              <Button icon={<CalendarPlus className="size-4" />} onClick={exportAll}>
                Export to calendar
              </Button>
              <Button variant="outline" icon={<Trash2 className="size-4" />} onClick={() => setConfirm(true)}>
                Clear all
              </Button>
            </div>
            {clash.size > 0 && (
              <p role="status" className="mt-6 flex items-start gap-3 rounded-[var(--radius-md)] border-2 border-tangerine bg-[#fff1ea] p-4 text-sm">
                <AlertTriangle aria-hidden className="mt-0.5 size-5 shrink-0 text-tangerine-ink" />
                <span>
                  <strong>{clash.size} sessions overlap.</strong> You can only be in one room at a time; remove one, or catch the other on the recording.
                </span>
              </p>
            )}
            {DAYS.map((d) => {
              const list = mine.filter((s) => s.day === d.day)
              if (!list.length) return null
              return (
                <section key={d.day} aria-labelledby={`day-${d.day}`} className="mt-10">
                  <h2 id={`day-${d.day}`} className="display text-[2.4rem]">
                    {d.label} <span className="text-forest">· {d.date}</span>
                  </h2>
                  <div className="mt-4 grid gap-3">
                    {list.map((s) => (
                      <SessionCard key={s.id} session={s} clash={clash.has(s.id)} />
                    ))}
                  </div>
                </section>
              )
            })}
          </>
        )}
      </Container>
      <Modal
        open={confirm}
        onClose={() => setConfirm(false)}
        title="Clear your schedule?"
        description={`This removes all ${mine.length} saved sessions from this browser.`}
      >
        <div className="flex flex-wrap justify-end gap-2">
          <Button variant="outline" onClick={() => setConfirm(false)} data-autofocus>
            Keep them
          </Button>
          <Button
            variant="dark"
            onClick={() => {
              clearSaved()
              setConfirm(false)
              toast('Schedule cleared')
            }}
          >
            Clear all
          </Button>
        </div>
      </Modal>
    </>
  )
}
