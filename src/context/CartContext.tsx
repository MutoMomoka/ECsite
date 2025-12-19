// src/context/CartContext.tsx
import { createContext, useContext, useCallback, useMemo, useState } from 'react'
import type { Product } from '../types/product'

export type Size = 'S' | 'M' | 'L'

type CartItem = Product & {
  quantity: number
  size: Size
}

interface CartContextValue {
  cart: CartItem[]
  totalQty: number
  addToCart: (product: Product, size: Size) => void
  removeFromCart: (id: number, size: Size) => void
  clearCart: () => void
}

const CartContext = createContext<CartContextValue | undefined>(undefined)

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([])

  const addToCart = useCallback((product: Product, size: Size) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id && item.size === size)
      if (existing) {
        return prev.map((item) =>
          item.id === product.id && item.size === size
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      }
      return [...prev, { ...product, size, quantity: 1 }]
    })
  }, [])

  const removeFromCart = useCallback((id: number, size: Size) => {
    setCart((prev) => prev.filter((item) => !(item.id === id && item.size === size)))
  }, [])

  const clearCart = useCallback(() => {
    setCart([])
  }, [])

  const totalQty = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  )

  const value = useMemo(
    () => ({ cart, totalQty, addToCart, removeFromCart, clearCart }),
    [cart, totalQty, addToCart, removeFromCart, clearCart]
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used inside CartProvider')
  return ctx
}
