"use client"

import { createContext, useContext, useState, type ReactNode } from "react"
import axios from "axios"
import { useEffect } from "react"
export let budgetsByCategory: Record<string, number> = {
  อุปกรณ์สำนักงาน: 0,
  เครื่องเขียน: 0,
  อุปกรณ์จัดเก็บ: 0,
  อุปกรณ์คอมพิวเตอร์: 0,
}


type CartItem = {
  productId: number
  currentStock: number
  name: string
  sku: string
  holdingCostPerUnit: number
  current_stock: number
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
  fetchBudgetsByCategory: () => Promise<Record<string, number>>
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
    cartTotalByCategory[category] += item.holdingCostPerUnit * item.currentStock
  })

  // Get item quantity in cart
  const getItemQuantityInCart = (itemId: number) => {
    const cartItem = cart.find((item) => item.productId === itemId)
    return cartItem ? cartItem.currentStock : 0
  }

  // แก้ไขฟังก์ชัน addToCart เพื่อแก้บั๊กการเพิ่มสินค้าครั้งแรก
  const addToCart = (item: any) => {
    // Check if item is already in cart
    const existingItem = cart.find((cartItem) => cartItem.productId === item.id)

    // Calculate new cart total for this category
    const currentCategoryTotal = cartTotalByCategory[item.category] || 0
    const newItemCost = item.holdingCostPerUnit * (existingItem ? 1 : 1)
    const newCategoryTotal = currentCategoryTotal + newItemCost

    // Check if budget is sufficient for this category
    if (newCategoryTotal > budgetsByCategory[item.category]) {
      alert(`งบประมาณของหมวดหมู่ ${item.category} ไม่เพียงพอ`)
      return
    }

    if (existingItem) {
      // Update quantity if item exists
      setCart(
        cart.map((cartItem) => (cartItem.productId === item.id ? { ...cartItem, currentStock: cartItem.currentStock + 1 } : cartItem)),
      )
    } else {
      // Add new item to cart with quantity 1
      setCart([...cart, { ...item, currentStock: 1 }])
    }
  }

  // Update item quantity
  const updateQuantity = (id: number, newQuantity: number) => {
    if (newQuantity < 0) return

    // Get the item and its category
    const item = cart.find((item) => item.productId === id)
    if (!item) return

    // ถ้าจำนวนเป็น 0 ให้ลบสินค้าออกจากตะกร้า
    if (newQuantity === 0) {
      removeItem(id)
      return
    }

    const category = item.category

    // Calculate new total for this category
    const otherItemsTotal = cart
      .filter((i) => i.productId !== id && i.category === category)
      .reduce((total, i) => total + i.holdingCostPerUnit * i.currentStock, 0)
    const newItemTotal = item.holdingCostPerUnit * newQuantity

    // Check if new total exceeds budget for this category
    if (otherItemsTotal + newItemTotal > budgetsByCategory[category]) {
      alert(`งบประมาณของหมวดหมู่ ${category} ไม่เพียงพอ`)
      return
    }

    setCart(cart.map((item) => (item.productId === id ? { ...item, currentStock: newQuantity } : item)))
  }

  // Remove item from cart
  const removeItem = (id: number) => {
    setCart(cart.filter((item) => item.productId !== id))
  }

  // Clear cart
  const clearCart = () => {
    setCart([])
  }

  const fetchBudgetsByCategory = async () => {
    const response = await axios.get("http://localhost:8080/api/v1/stock-sv/ex/stock/viewbudget")
    const resdata = response.data
    const partIdToCategory: Record<number, string> = {
      1: "อุปกรณ์สำนักงาน",
      2: "เครื่องเขียน",
      3: "อุปกรณ์จัดเก็บ",
      4: "อุปกรณ์คอมพิวเตอร์",
    }
    
    Object.keys(budgetsByCategory).forEach((key) => {
      budgetsByCategory[key] = 0
    })

    resdata.forEach((item: any) => {
      const category = partIdToCategory[item.partId]
      if (category) {
        budgetsByCategory[category] = item.allRemainingBalance ?? 0
      }
    })
    return budgetsByCategory

    
  }
  fetchBudgetsByCategory()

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
        fetchBudgetsByCategory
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
