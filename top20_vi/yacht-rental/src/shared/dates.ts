// Calendar dates are plain `YYYY-MM-DD` strings in UTC so the page and the
// Worker agree on which nights are free.
export const DAY = 86_400_000

export function iso(d: Date) {
  return d.toISOString().slice(0, 10)
}
export function parse(s: string) {
  return new Date(`${s}T00:00:00Z`)
}
export function isIso(s: string) {
  return /^\d{4}-\d{2}-\d{2}$/.test(s) && !Number.isNaN(parse(s).getTime()) && iso(parse(s)) === s
}
export function today() {
  return iso(new Date())
}
export function addDays(s: string, n: number) {
  return iso(new Date(parse(s).getTime() + n * DAY))
}
export function nightsBetween(from: string, to: string) {
  return Math.round((parse(to).getTime() - parse(from).getTime()) / DAY)
}
/** Every night from `from` up to (not including) `to`. */
export function nights(from: string, to: string) {
  const out: string[] = []
  for (let d = from; d < to; d = addDays(d, 1)) out.push(d)
  return out
}
