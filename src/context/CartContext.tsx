'use client'

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { BRAND } from '@/data/brand'
import type { Product } from '@/data/products'
import type { CartItem } from '@/lib/checkout'

interface CartContextValue {
  items: CartItem[]
  isOpen: boolean
  itemCount: number
  subtotal: number
  notice: string | null
  openCart: () => void
  closeCart: () => void
  addItem: (product: Product, size: string, quantity?: number) => void
  updateQuantity: (index: number, delta: number) => void
  updateSize: (index: number, size: string) => void
  removeItem: (index: number) => void
  clearCart: () => void
  showNotice: (message: string) => void
}

const CartContext = createContext<CartContextValue | null>(null)

function sanitizeSavedCart(raw: unknown): CartItem[] {
  if (!Array.isArray(raw)) return []
  return raw
    .filter(
      (item): item is CartItem =>
        Boolean(item) &&
        typeof item.id === 'string' &&
        typeof item.name === 'string' &&
        typeof item.image === 'string' &&
        typeof item.size === 'string' &&
        Number.isSafeInteger(item.price) &&
        item.price > 0 &&
        Number.isSafeInteger(item.quantity) &&
        item.quantity > 0 &&
        item.quantity <= 99,
    )
    .map((item) => ({
      ...item,
      category: typeof item.category === 'string' ? item.category : 'UNISEXE',
    }))
    .slice(0, 40)
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([])
  const [hydrated, setHydrated] = useState(false)
  const [isOpen, setIsOpen] = useState(false)
  const [notice, setNotice] = useState<string | null>(null)

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(BRAND.cartStorageKey)
      if (saved) setItems(sanitizeSavedCart(JSON.parse(saved)))
    } catch {
      // Ignore storage access errors in private browsing
    } finally {
      setHydrated(true)
    }
  }, [])

  useEffect(() => {
    if (!hydrated) return
    try {
      window.localStorage.setItem(BRAND.cartStorageKey, JSON.stringify(items))
    } catch {
      // Ignore quota errors
    }
  }, [items, hydrated])

  useEffect(() => {
    if (!notice) return
    const timer = window.setTimeout(() => setNotice(null), 2800)
    return () => window.clearTimeout(timer)
  }, [notice])

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [isOpen])

  const showNotice = useCallback((message: string) => {
    setNotice(message)
  }, [])

  const openCart = useCallback(() => setIsOpen(true), [])
  const closeCart = useCallback(() => setIsOpen(false), [])

  const addItem = useCallback(
    (product: Product, size: string, quantity = 1) => {
      const safeSize = product.sizeRequired === false ? 'Taille unique' : product.sizes.includes(size) ? size : 'À confirmer'
      const safeQty = Math.max(1, Math.min(99, quantity))

      setItems((prev) => {
        const existingIdx = prev.findIndex((entry) => entry.id === product.id && entry.size === safeSize)
        if (existingIdx >= 0) {
          const updated = [...prev]
          updated[existingIdx] = {
            ...updated[existingIdx],
            quantity: Math.min(99, updated[existingIdx].quantity + safeQty),
          }
          return updated
        }
        return [
          ...prev,
          {
            id: product.id,
            name: product.name,
            image: product.image,
            price: product.price,
            size: safeSize,
            quantity: safeQty,
            category: product.category,
          },
        ]
      })

      showNotice(`${product.name} (${safeSize}) ajouté au sac.`)
    },
    [showNotice],
  )

  const updateQuantity = useCallback((index: number, delta: number) => {
    setItems((prev) => {
      const next = [...prev]
      const item = next[index]
      if (!item) return prev
      const newQty = Math.min(99, item.quantity + delta)
      if (newQty <= 0) {
        next.splice(index, 1)
      } else {
        next[index] = { ...item, quantity: newQty }
      }
      return next
    })
  }, [])

  const updateSize = useCallback((index: number, size: string) => {
    setItems((prev) => {
      const next = [...prev]
      if (!next[index]) return prev
      next[index] = { ...next[index], size }
      return next
    })
  }, [])

  const removeItem = useCallback((index: number) => {
    setItems((prev) => prev.filter((_, i) => i !== index))
  }, [])

  const clearCart = useCallback(() => setItems([]), [])

  const itemCount = useMemo(() => items.reduce((sum, item) => sum + item.quantity, 0), [items])
  const subtotal = useMemo(() => items.reduce((sum, item) => sum + item.price * item.quantity, 0), [items])

  const value = useMemo(
    () => ({
      items,
      isOpen,
      itemCount,
      subtotal,
      notice,
      openCart,
      closeCart,
      addItem,
      updateQuantity,
      updateSize,
      removeItem,
      clearCart,
      showNotice,
    }),
    [items, isOpen, itemCount, subtotal, notice, openCart, closeCart, addItem, updateQuantity, updateSize, removeItem, clearCart, showNotice],
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}
