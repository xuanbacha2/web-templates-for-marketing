import { SESSIONS, SPEAKERS, type Phiên } from '../content'

export const money = (n: number) => n.toLocaleString('vi-VN') + 'đ'

/** "09:00" → "9:00 AM" */
export function time12(t: string) {
  return t
}

export const minutes = (t: string) => {
  const [h, m] = t.split(':').map(Number)
  return h * 60 + m
}

export const speakerBySlug = (slug: string) => SPEAKERS.find((s) => s.slug === slug)
export const sessionById = (id: string) => SESSIONS.find((s) => s.id === id)
export const sessionsFor = (slug: string) => SESSIONS.filter((s) => s.speakers.includes(slug))

export const isSavable = (s: Session) => s.kind !== 'break'

export function overlaps(a: Session, b: Session) {
  return a.day === b.day && a.id !== b.id && minutes(a.start) < minutes(b.end) && minutes(b.start) < minutes(a.end)
}

/** Sessions in `list` that clash with at least one other session in `list`. */
export function clashes(list: Session[]) {
  const ids = new Set<string>()
  for (const a of list) for (const b of list) if (overlaps(a, b)) ids.add(a.id)
  return ids
}

/** A one-event .ics file, so a saved session lands in any calendar. */
export function icsFor(s: Session, dateIso: string, location: string) {
  const stamp = (t: string) => dateIso.replace(/-/g, '') + 'T' + t.replace(':', '') + '00'
  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Assembly//Agenda//EN',
    'BEGIN:VEVENT',
    `UID:${s.id}@assembly.example`,
    `DTSTART;TZID=America/New_York:${stamp(s.start)}`,
    `DTEND;TZID=America/New_York:${stamp(s.end)}`,
    `SUMMARY:${s.title.replace(/[,;]/g, ' ')}`,
    `LOCATION:${s.room} - ${location.replace(/,/g, ' ')}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n')
}
