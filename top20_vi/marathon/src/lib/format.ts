import { CURRENCY } from '../shared/race'

export const money = (n: number) => `${Math.round(n).toLocaleString('vi-VN')}${CURRENCY}`

export const moneyCompact = (n: number) => {
  if (n >= 1_000_000_000) return `${(n / 1_000_000_000).toLocaleString('vi-VN', { maximumFractionDigits: 2 })} tỷ`
  if (n >= 1_000_000) return `${Math.round(n / 1_000_000).toLocaleString('vi-VN')} tr`
  return money(n)
}

export const num = (n: number) => n.toLocaleString('vi-VN')

export const formatDate = (iso: string) => new Date(iso).toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric' })

export const ordinal = (n: number) => `Hạng ${n}`

export const shortRunnerName = (fullName: string) => {
  const parts = fullName.trim().split(/\s+/)
  return parts.length >= 2 ? parts.slice(-1)[0] : fullName
}
