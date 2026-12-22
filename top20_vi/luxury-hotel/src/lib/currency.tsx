import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react'

// Giá niêm yết theo VNĐ. USD quy đổi theo tỷ giá tham khảo;
// mọi đơn đặt phòng đều thanh toán bằng VNĐ.
export type Currency = 'VND' | 'USD'
export const VND_PER_USD = 25_500
const KEY = 'tadung:currency'

type Ctx = { currency: Currency; setCurrency: (c: Currency) => void; format: (vnd: number, opts?: { cents?: boolean }) => string }
const CurrencyContext = createContext<Ctx | null>(null)

function read(): Currency {
  try {
    return localStorage.getItem(KEY) === 'USD' ? 'USD' : 'VND'
  } catch {
    return 'VND'
  }
}

export function formatMoney(vnd: number, currency: Currency, cents = false) {
  if (currency === 'USD') {
    const value = vnd / VND_PER_USD
    const n = value.toLocaleString('en-US', { minimumFractionDigits: cents ? 2 : 0, maximumFractionDigits: cents ? 2 : 0 })
    return `$${n}`
  }
  const n = Math.round(vnd).toLocaleString('vi-VN', { maximumFractionDigits: 0 })
  return `${n}đ`
}

export function CurrencyProvider({ children }: { children: ReactNode }) {
  const [currency, setState] = useState<Currency>(read)
  useEffect(() => {
    try {
      localStorage.setItem(KEY, currency)
    } catch {
      /* storage unavailable: keep it for this visit */
    }
  }, [currency])
  const format = useCallback((vnd: number, opts?: { cents?: boolean }) => formatMoney(vnd, currency, opts?.cents), [currency])
  return <CurrencyContext.Provider value={{ currency, setCurrency: setState, format }}>{children}</CurrencyContext.Provider>
}

export function useCurrency() {
  const ctx = useContext(CurrencyContext)
  if (!ctx) throw new Error('useCurrency needs <CurrencyProvider>')
  return ctx
}
