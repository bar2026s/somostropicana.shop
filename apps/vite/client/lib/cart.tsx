import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { isValidMetaProduct, trackMetaAddToCart } from "./metaMeasurement"

export type CartItem = { id: string; name: string; price: number; qty: number }

type CartContextValue = {
  items: CartItem[]
  count: number
  total: number
  isOpen: boolean
  add: (item: Omit<CartItem, "qty">, qty: number) => void
  setQty: (id: string, qty: number) => void
  remove: (id: string) => void
  clear: () => void
  open: () => void
  close: () => void
}

const STORAGE_KEY = "tropicana-cart"
const CartContext = createContext<CartContextValue | null>(null)

export function formatCLP(value: number): string {
  return `$${value.toLocaleString("es-CL")}`
}

function loadItems(): CartItem[] {
  if (typeof window === "undefined") return []
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    const parsed: unknown = raw ? JSON.parse(raw) : []
    return Array.isArray(parsed) ? parsed.filter(isValidMetaProduct) : []
  } catch {
    return []
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(loadItems)
  const itemsRef = useRef(items)
  const [isOpen, setIsOpen] = useState(false)

  const commitItems = useCallback((next: CartItem[]) => {
    itemsRef.current = next
    setItems(next)
  }, [])

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
    } catch {
      /* ignore storage errors */
    }
  }, [items])

  const add = useCallback((item: Omit<CartItem, "qty">, qty: number) => {
    const addition = { ...item, qty }
    if (!isValidMetaProduct(addition)) return
    const previous = itemsRef.current
    const existing = previous.find((i) => i.id === item.id)
    const next = existing
      ? previous.map((i) => i.id === item.id ? { ...i, qty: i.qty + qty } : i)
      : [...previous, addition]
    if (!next.every(isValidMetaProduct) || !Number.isSafeInteger(next.reduce((sum, i) => sum + i.price * i.qty, 0))) return
    commitItems(next)
    // Action-owned, outside React updaters/effects: StrictMode and hydration cannot replay it.
    trackMetaAddToCart(existing ? { ...existing, qty } : addition)
  }, [commitItems])

  const setQty = useCallback((id: string, qty: number) => {
    if (!Number.isSafeInteger(qty) || qty < 0) return
    const previous = itemsRef.current
    const item = previous.find((i) => i.id === id)
    if (!item || item.qty === qty) return
    const next = qty === 0 ? previous.filter((i) => i.id !== id) : previous.map((i) => i.id === id ? { ...i, qty } : i)
    if (!next.every(isValidMetaProduct) || !Number.isSafeInteger(next.reduce((sum, i) => sum + i.price * i.qty, 0))) return
    commitItems(next)
    if (qty > item.qty) trackMetaAddToCart({ ...item, qty: qty - item.qty })
  }, [commitItems])

  const remove = useCallback((id: string) => commitItems(itemsRef.current.filter((i) => i.id !== id)), [commitItems])
  const clear = useCallback(() => commitItems([]), [commitItems])
  const open = useCallback(() => setIsOpen(true), [])
  const close = useCallback(() => setIsOpen(false), [])

  const value = useMemo<CartContextValue>(() => {
    const count = items.reduce((sum, i) => sum + i.qty, 0)
    const total = items.reduce((sum, i) => sum + i.qty * i.price, 0)
    return { items, count, total, isOpen, add, setQty, remove, clear, open, close }
  }, [items, isOpen, add, setQty, remove, clear, open, close])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error("useCart must be used inside CartProvider")
  return ctx
}
