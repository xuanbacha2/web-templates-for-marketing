import { CHEFS_TABLE, HOURS, PICKUP } from '../content'
import { addDaysISO, BOOKING_WINDOW_DAYS, weekday } from './validation'

// The demo reservation book. Fullness is a stable hash of the date and time so
// the same day always looks the same; replace these functions with calls to
// your booking system when going live.

function hash(s: string) {
  let h = 2166136261
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619)
  return (h >>> 0) / 4294967295
}

export const hhmm = (m: number) => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`
export const minutes = (t: string) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3, 5))

export type Slot = { time: string; available: boolean }
export type DayBook = { status: 'open'; slots: Slot[] } | { status: 'closed' | 'full'; slots: [] }

/** Table slots every 30 minutes for a date and party size. */
export function slotsFor(date: string, party: number, nowMinutes?: number): DayBook {
  const hours = HOURS[weekday(date)]
  if (!hours) return { status: 'closed', slots: [] }
  if (hash(`full:${date}`) > 0.93) return { status: 'full', slots: [] }
  const slots: Slot[] = []
  for (let m = hours[0]; m <= hours[1]; m += 30) {
    const busy = hash(`${date}:${m}`) + party * 0.045
    const past = nowMinutes !== undefined && m < nowMinutes + 60
    slots.push({ time: hhmm(m), available: !past && busy < 0.82 })
  }
  if (!slots.some((s) => s.available)) return { status: 'full', slots: [] }
  return { status: 'open', slots }
}

export type ChefsNight = { date: string; seatsLeft: number }

/** Upcoming chef's table nights inside the booking window. */
export function chefsTableNights(today: string, count = 9): ChefsNight[] {
  const out: ChefsNight[] = []
  for (let i = 1; i <= BOOKING_WINDOW_DAYS && out.length < count; i++) {
    const date = addDaysISO(today, i)
    if (!CHEFS_TABLE.nights.includes(weekday(date))) continue
    const r = hash(`chef:${date}`)
    out.push({ date, seatsLeft: r > 0.78 ? 0 : Math.max(1, Math.round(r * CHEFS_TABLE.seats * 1.1)) })
  }
  return out
}

/** Seats left on a chef's table night, or null when there is no service. */
export function chefsSeatsLeft(date: string) {
  if (!CHEFS_TABLE.nights.includes(weekday(date))) return null
  const r = hash(`chef:${date}`)
  return r > 0.78 ? 0 : Math.max(1, Math.round(r * CHEFS_TABLE.seats * 1.1))
}

/** The next open days for takeaway collection (today first, if open). */
export function pickupDays(today: string, count = 3) {
  const out: string[] = []
  for (let i = 0; i < 14 && out.length < count; i++) {
    const d = addDaysISO(today, i)
    if (HOURS[weekday(d)]) out.push(d)
  }
  return out
}

/** Collection times every 15 minutes, at least 30 minutes from now on today. */
export function pickupSlots(date: string, today: string, nowMinutes: number) {
  if (!HOURS[weekday(date)]) return []
  const out: string[] = []
  for (let m = PICKUP[0]; m <= PICKUP[1]; m += 15) {
    if (date === today && m < nowMinutes + 30) continue
    out.push(hhmm(m))
  }
  return out
}
