const numberVi = new Intl.NumberFormat('vi-VN', { maximumFractionDigits: 1 })

/** Định dạng chi phí theo đơn vị triệu đồng VNĐ (vd: 48 triệu, 8,5 triệu). */
export const vnd = (millions: number) => {
  const rounded = Math.round(millions * 10) / 10
  if (rounded === 0) return '0 đ'
  return `${numberVi.format(rounded)} triệu`
}

export const longDate = (iso: string) =>
  new Date(iso + 'T12:00:00').toLocaleDateString('vi-VN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })

export const shortDate = (iso: string) =>
  new Date(iso + 'T12:00:00').toLocaleDateString('vi-VN', { day: 'numeric', month: 'short' })

export const isoDay = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`

export function addMonths(iso: string, months: number) {
  const d = new Date(iso + 'T12:00:00')
  d.setMonth(d.getMonth() + months)
  return isoDay(d)
}

export const daysBetween = (a: string, b: string) => Math.round((new Date(b + 'T12:00:00').getTime() - new Date(a + 'T12:00:00').getTime()) / 86400000)
