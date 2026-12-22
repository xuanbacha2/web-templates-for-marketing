import { parse } from '../shared/dates'

export const money = (n: number) => `${Math.round(n).toLocaleString('vi-VN')} ₫`
export const plural = (n: number, one: string, many = one) => `${n} ${n === 1 ? one : many}`
/** 30.07.2026, hiển thị ngày trên thanh tìm kiếm. */
export const dotted = (s: string) => (s ? s.split('-').reverse().join('.') : '')
export const longDate = (s: string) => parse(s).toLocaleDateString('vi-VN', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' })
export const shortDate = (s: string) => parse(s).toLocaleDateString('vi-VN', { day: 'numeric', month: 'short', timeZone: 'UTC' })
