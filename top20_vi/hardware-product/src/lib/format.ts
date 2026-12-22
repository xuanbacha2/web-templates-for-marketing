const money = new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND', minimumFractionDigits: 0, maximumFractionDigits: 0 })

export const formatMoney = (value: number) => money.format(value)

export const formatNumber = (value: number) => new Intl.NumberFormat('vi-VN', { notation: value >= 100000 ? 'compact' : 'standard', maximumFractionDigits: 1 }).format(value)

export const formatDate = (iso: string) => new Date(iso).toLocaleDateString('vi-VN', { month: 'short', day: 'numeric', year: 'numeric' })
