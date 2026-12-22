import { createContext, useCallback, useContext, useMemo, useRef, useState, type ReactNode } from 'react'

import { brand, bySlug, type Product, type Review } from '../content'
import { usePersistent } from './persist'

// Giỏ hàng, yêu thích, đơn hàng và đánh giá được lưu cục bộ trên trình duyệt.

export interface CartLine {
  slug: string
  size: string
  quantity: number
}
export interface CartItem extends CartLine {
  product: Product
  price: number
  oz: string
}
export interface Order {
  reference: string
  createdAt: string
  email: string
  name: string
  address: string
  shipping: string
  shippingCost: number
  discount: number
  subtotal: number
  total: number
  items: { slug: string; name: string; size: string; quantity: number; price: number }[]
}
export interface Toast {
  id: number
  message: string
  tone?: 'default' | 'success' | 'error'
}

interface StoreState {
  items: CartItem[]
  count: number
  subtotal: number
  add: (product: Product, size?: string, quantity?: number, openDrawer?: boolean) => void
  addMany: (products: Product[]) => void
  setQuantity: (slug: string, size: string, quantity: number) => void
  remove: (slug: string, size: string) => void
  clearCart: () => void
  cartOpen: boolean
  setCartOpen: (open: boolean) => void
  wishlist: string[]
  toggleWish: (slug: string) => void
  isWished: (slug: string) => boolean
  orders: Order[]
  addOrder: (order: Order) => void
  reviews: Review[]
  addReview: (review: Review) => void
  promo: string | null
  setPromo: (code: string | null) => void
  toasts: Toast[]
  toast: (message: string, tone?: Toast['tone']) => void
  dismissToast: (id: number) => void
}

const Ctx = createContext<StoreState | null>(null)
const isArray = (v: unknown): v is never[] => Array.isArray(v)
const same = (l: CartLine, slug: string, size: string) => l.slug === slug && l.size === size

export function findPromo(code: string | null) {
  if (!code) return null
  const normalized = code.trim().toUpperCase()
  return brand.promos.find((p) => p.code === normalized) ?? null
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = usePersistent<CartLine[]>('cocoon-cart', [], isArray)
  const [wishlist, setWishlist] = usePersistent<string[]>('cocoon-wishlist', ['centella-facial-serum', 'daily-sheer-spf'], isArray)
  const [orders, setOrders] = usePersistent<Order[]>('cocoon-orders', [], isArray)
  const [reviews, setReviews] = usePersistent<Review[]>('cocoon-reviews', [], isArray)
  const [promo, setPromo] = usePersistent<string | null>('cocoon-promo', null)
  const [cartOpen, setCartOpen] = useState(false)
  const [toasts, setToasts] = useState<Toast[]>([])
  const nextId = useRef(1)

  const dismissToast = useCallback((id: number) => setToasts((t) => t.filter((x) => x.id !== id)), [])
  const toast = useCallback(
    (message: string, tone: Toast['tone'] = 'default') => {
      const id = nextId.current++
      setToasts((t) => [...t.slice(-2), { id, message, tone }])
      window.setTimeout(() => dismissToast(id), 3600)
    },
    [dismissToast],
  )

  const add = useCallback(
    (product: Product, size = product.sizes[0].label, quantity = 1, openDrawer = true) => {
      setLines((prev) => {
        const hit = prev.find((l) => same(l, product.slug, size))
        if (hit) return prev.map((l) => (l === hit ? { ...l, quantity: Math.min(20, l.quantity + quantity) } : l))
        return [...prev, { slug: product.slug, size, quantity }]
      })
      if (openDrawer) setCartOpen(true)
      else toast(`Đã thêm ${product.name} vào giỏ hàng`, 'success')
    },
    [setLines, toast],
  )
  const addMany = useCallback(
    (list: Product[]) => {
      setLines((prev) => {
        const next = [...prev]
        for (const p of list) {
          const size = p.sizes[0].label
          const i = next.findIndex((l) => same(l, p.slug, size))
          if (i >= 0) next[i] = { ...next[i], quantity: Math.min(20, next[i].quantity + 1) }
          else next.push({ slug: p.slug, size, quantity: 1 })
        }
        return next
      })
      setCartOpen(true)
    },
    [setLines],
  )
  const setQuantity = useCallback(
    (slug: string, size: string, quantity: number) =>
      setLines((prev) => (quantity <= 0 ? prev.filter((l) => !same(l, slug, size)) : prev.map((l) => (same(l, slug, size) ? { ...l, quantity: Math.min(20, quantity) } : l)))),
    [setLines],
  )
  const remove = useCallback((slug: string, size: string) => setLines((prev) => prev.filter((l) => !same(l, slug, size))), [setLines])
  const clearCart = useCallback(() => setLines([]), [setLines])

  const toggleWish = useCallback(
    (slug: string) => {
      const on = wishlist.includes(slug)
      setWishlist((w) => (on ? w.filter((s) => s !== slug) : [...w.filter((s) => s !== slug), slug]))
      toast(on ? 'Đã bỏ khỏi danh sách yêu thích' : 'Đã lưu vào danh sách yêu thích')
    },
    [wishlist, setWishlist, toast],
  )

  const addOrder = useCallback((o: Order) => setOrders((prev) => [o, ...prev]), [setOrders])
  const addReview = useCallback((r: Review) => setReviews((prev) => [r, ...prev]), [setReviews])

  const value = useMemo<StoreState>(() => {
    const items: CartItem[] = []
    for (const l of lines) {
      const product = bySlug(l.slug)
      const size = product?.sizes.find((s) => s.label === l.size)
      if (product && size) items.push({ ...l, product, price: size.price, oz: size.oz })
    }
    return {
      items,
      count: items.reduce((n, i) => n + i.quantity, 0),
      subtotal: Math.round(items.reduce((n, i) => n + i.quantity * i.price, 0)),
      add,
      addMany,
      setQuantity,
      remove,
      clearCart,
      cartOpen,
      setCartOpen,
      wishlist: wishlist.filter((s) => bySlug(s)),
      toggleWish,
      isWished: (slug) => wishlist.includes(slug),
      orders,
      addOrder,
      reviews,
      addReview,
      promo,
      setPromo,
      toasts,
      toast,
      dismissToast,
    }
  }, [lines, wishlist, orders, reviews, promo, cartOpen, toasts, add, addMany, setQuantity, remove, clearCart, toggleWish, addOrder, addReview, setPromo, toast, dismissToast])

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useStore(): StoreState {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error('useStore outside StoreProvider')
  return ctx
}

export function totals(subtotal: number, promo: string | null, shippingCost: number) {
  const hit = findPromo(promo)
  const discount = hit ? Math.round((subtotal * hit.percent) / 100) : 0
  const ship = subtotal - discount >= brand.freeShippingFrom || subtotal === 0 ? 0 : shippingCost
  return { discount, ship, total: Math.round(subtotal - discount + ship), promoPercent: hit?.percent ?? 0 }
}
