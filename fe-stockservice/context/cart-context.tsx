"use client"

import { createContext, useContext, useState, type ReactNode } from "react"

// Budget data by category
export const budgetsByCategory = {
  อุปกรณ์สำนักงาน: 30000,
  เครื่องเขียน: 15000,
  อุปกรณ์จัดเก็บ: 10000,
  อุปกรณ์คอมพิวเตอร์: 50000,
}

type CartItem = {
  id: number
  name: string
  sku: string
  price: number
  quantity: number
  unit: string
  category: string
  supplier: string
  description?: string
}

type CartContextType = {
  cart: CartItem[]
  addToCart: (item: any) => void
  updateQuantity: (id: number, newQuantity: number) => void
  removeItem: (id: number) => void
  cartTotalByCategory: Record<string, number>
  getItemQuantityInCart: (itemId: number) => number
  clearCart: () => void
}

const CartContext = createContext<CartContextType | undefined>(undefined)

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([])

  // Calculate total cart value by category
  const cartTotalByCategory: Record<string, number> = {}
  cart.forEach((item) => {
    const category = item.category
    if (!cartTotalByCategory[category]) {
      cartTotalByCategory[category] = 0
    }
    cartTotalByCategory[category] += item.price * item.quantity
  })

  // Get item quantity in cart
  const getItemQuantityInCart = (itemId: number) => {
    const cartItem = cart.find((item) => item.id === itemId)
    return cartItem ? cartItem.quantity : 0
  }

  // แก้ไขฟังก์ชัน addToCart เพื่อแก้บั๊กการเพิ่มสินค้าครั้งแรก
  const addToCart = (item: any) => {
    // Check if item is already in cart
    const existingItem = cart.find((cartItem) => cartItem.id === item.id)

    // Calculate new cart total for this category
    const currentCategoryTotal = cartTotalByCategory[item.category] || 0
    const newItemCost = item.price * (existingItem ? 1 : 1)
    const newCategoryTotal = currentCategoryTotal + newItemCost

    // Check if budget is sufficient for this category
    if (newCategoryTotal > budgetsByCategory[item.category]) {
      alert(`งบประมาณของหมวดหมู่ ${item.category} ไม่เพียงพอ`)
      return
    }

    if (existingItem) {
      // Update quantity if item exists
      setCart(
        cart.map((cartItem) => (cartItem.id === item.id ? { ...cartItem, quantity: cartItem.quantity + 1 } : cartItem)),
      )
    } else {
      // Add new item to cart with quantity 1
      setCart([...cart, { ...item, quantity: 1 }])
    }
  }

  // Update item quantity
  const updateQuantity = (id: number, newQuantity: number) => {
    if (newQuantity < 0) return

    // Get the item and its category
    const item = cart.find((item) => item.id === id)
    if (!item) return

    // ถ้าจำนวนเป็น 0 ให้ลบสินค้าออกจากตะกร้า
    if (newQuantity === 0) {
      removeItem(id)
      return
    }

    const category = item.category

    // Calculate new total for this category
    const otherItemsTotal = cart
      .filter((i) => i.id !== id && i.category === category)
      .reduce((total, i) => total + i.price * i.quantity, 0)
    const newItemTotal = item.price * newQuantity

    // Check if new total exceeds budget for this category
    if (otherItemsTotal + newItemTotal > budgetsByCategory[category]) {
      alert(`งบประมาณของหมวดหมู่ ${category} ไม่เพียงพอ`)
      return
    }

    setCart(cart.map((item) => (item.id === id ? { ...item, quantity: newQuantity } : item)))
  }

  // Remove item from cart
  const removeItem = (id: number) => {
    setCart(cart.filter((item) => item.id !== id))
  }

  // Clear cart
  const clearCart = () => {
    setCart([])
  }

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        updateQuantity,
        removeItem,
        cartTotalByCategory,
        getItemQuantityInCart,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const context = useContext(CartContext)
  if (context === undefined) {
    throw new Error("useCart must be used within a CartProvider")
  }
  return context
}
