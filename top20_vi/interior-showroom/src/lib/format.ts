const money = new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND', maximumFractionDigits: 0 })

export const formatPrice = (n: number) => money.format(n)

export const pad2 = (n: number) => String(n).padStart(2, '0')

export const formatDate = (iso: string) =>
  new Date(iso + 'T12:00:00').toLocaleDateString('vi-VN', { day: 'numeric', month: 'long', year: 'numeric' })

export const formatDay = (iso: string) =>
  new Date(iso + 'T12:00:00').toLocaleDateString('vi-VN', { weekday: 'long', day: 'numeric', month: 'long' })
