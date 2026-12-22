export const money = (n: number) => `${n.toLocaleString('vi-VN')} đ`

export function longDate(iso: string) {
  return new Date(iso + 'T12:00:00Z').toLocaleDateString('vi-VN', { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC' })
}
