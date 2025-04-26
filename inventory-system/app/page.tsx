"use client"

import Link from "next/link"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Package, Search, ShoppingCart, AlertTriangle } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"

export default function Home() {
  // Initial budget state
  const [budget, setBudget] = useState(100000)
  // State for cart
  const [cart, setCart] = useState([])
  // State for inventory items
  const [items, setItems] = useState(inventoryItems)

  // Calculate total cart value
  const cartTotal = cart.reduce((total, item) => total + item.price * item.quantity, 0)

  // Add to cart function
  const addToCart = (item) => {
    // Check if item is already in cart
    const existingItem = cart.find((cartItem) => cartItem.id === item.id)

    if (existingItem) {
      // Update quantity if item exists
      setCart(
        cart.map((cartItem) => (cartItem.id === item.id ? { ...cartItem, quantity: cartItem.quantity + 1 } : cartItem)),
      )
    } else {
      // Add new item to cart
      setCart([...cart, { ...item, quantity: 1 }])
    }
  }

  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-10 border-b bg-background px-4 py-3 md:px-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Package className="h-6 w-6" />
            <h1 className="text-lg font-semibold">ระบบจัดซื้อ | Purchasing System</h1>
          </div>
          <div className="flex items-center gap-4">
            <div className="bg-green-50 border border-green-200 rounded-lg px-4 py-2 text-center">
              <p className="text-sm text-green-700">งบประมาณคงเหลือ</p>
              <p className="text-xl font-bold text-green-700">฿{(budget - cartTotal).toLocaleString()}</p>
            </div>
            <Link href="/cart">
              <Button variant="outline" size="icon" className="relative">
                <ShoppingCart className="h-5 w-5" />
                {cart.length > 0 && (
                  <Badge className="absolute -top-2 -right-2 h-5 w-5 flex items-center justify-center p-0">
                    {cart.length}
                  </Badge>
                )}
              </Button>
            </Link>
          </div>
        </div>
      </header>
      <main className="flex-1 p-4 md:p-6">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-2xl font-bold">รายการสินค้าทั้งหมด</h2>
              <p className="text-muted-foreground">รายการสินค้าในคลังทั้งหมด</p>
            </div>
            <div className="flex flex-col md:flex-row items-center gap-4">
              <div className="relative">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input type="search" placeholder="ค้นหาสินค้า..." className="pl-8 md:w-[300px]" />
              </div>
            </div>
          </div>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((item) => (
              <Card key={item.id} className="h-full overflow-hidden">
                <CardHeader className="pb-2">
                  <div className="flex justify-between items-start">
                    <CardTitle>{item.name}</CardTitle>
                    <Badge variant={item.quantity > 10 ? "default" : item.quantity > 0 ? "warning" : "destructive"}>
                      {item.quantity > 10 ? "มีสินค้า" : item.quantity > 0 ? "ใกล้หมด" : "หมด"}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-sm text-muted-foreground">รหัสสินค้า: {item.sku}</div>
                  <div className="mt-2 flex items-center gap-2">
                    <div className="text-sm">
                      จำนวนคงเหลือ: {item.quantity} {item.unit}
                    </div>
                    {item.quantity <= item.minimumStock && (
                      <div className="flex items-center text-amber-500 text-sm">
                        <AlertTriangle className="h-3 w-3 mr-1" />
                        ต่ำกว่าขั้นต่ำ
                      </div>
                    )}
                  </div>
                </CardContent>
                <CardFooter className="flex justify-between border-t bg-muted/50 px-4 py-2">
                  <div className="text-sm font-medium">ราคา: ฿{item.price.toLocaleString()}</div>
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => addToCart(item)}
                      disabled={cartTotal + item.price > budget}
                    >
                      + จัดซื้อ
                    </Button>
                    <Link href={`/items/${item.id}`}>
                      <Button size="sm" variant="ghost">
                        รายละเอียด
                      </Button>
                    </Link>
                  </div>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </main>

      {/* Withdrawal Dialog */}
    </div>
  )
}

// Mock data for inventory items
const inventoryItems = [
  {
    id: 1,
    name: "กระดาษ A4",
    sku: "PAP-A4-001",
    description: "กระดาษ A4 สำหรับเครื่องพิมพ์และถ่ายเอกสาร",
    quantity: 50,
    unit: "รีม",
    price: 120,
    category: "อุปกรณ์สำนักงาน",
    location: "ชั้น A1",
    supplier: "บริษัท กระดาษไทย จำกัด",
    minimumStock: 100,
  },
  {
    id: 2,
    name: "ปากกาลูกลื่น",
    sku: "PEN-001",
    description: "ปากกาลูกลื่นสีน้ำเงิน",
    quantity: 20,
    unit: "ด้าม",
    price: 15,
    category: "เครื่องเขียน",
    location: "ชั้น B2",
    supplier: "บริษัท เครื่องเขียนไทย จำกัด",
    minimumStock: 50,
  },
  {
    id: 3,
    name: "เครื่องคิดเลข",
    sku: "CALC-001",
    description: "เครื่องคิดเลขวิทยาศาสตร์",
    quantity: 5,
    unit: "เครื่อง",
    price: 450,
    category: "อุปกรณ์สำนักงาน",
    location: "ชั้น A2",
    supplier: "บริษัท อุปกรณ์สำนักงาน จำกัด",
    minimumStock: 10,
  },
  {
    id: 4,
    name: "แฟ้มเอกสาร",
    sku: "FILE-001",
    description: "แฟ้มเอกสารสีน้ำเงิน",
    quantity: 15,
    unit: "แฟ้ม",
    price: 35,
    category: "อุปกรณ์จัดเก็บ",
    location: "ชั้น C1",
    supplier: "บริษัท อุปกรณ์สำนักงาน จำกัด",
    minimumStock: 30,
  },
  {
    id: 5,
    name: "กาวแท่ง",
    sku: "GLUE-001",
    description: "กาวแท่งสำหรับงานเอกสาร",
    quantity: 10,
    unit: "แท่ง",
    price: 25,
    category: "เครื่องเขียน",
    location: "ชั้น B1",
    supplier: "บริษัท เครื่องเขียนไทย จำกัด",
    minimumStock: 20,
  },
  {
    id: 6,
    name: "คีย์บอร์ด",
    sku: "KB-001",
    description: "คีย์บอร์ดไร้สาย",
    quantity: 2,
    unit: "ชิ้น",
    price: 890,
    category: "อุปกรณ์คอมพิวเตอร์",
    location: "ชั้น D2",
    supplier: "บริษัท คอมพิวเตอร์ไทย จำกัด",
    minimumStock: 5,
  },
  {
    id: 7,
    name: "เมาส์",
    sku: "MS-001",
    description: "เมาส์ไร้สาย",
    quantity: 3,
    unit: "ชิ้น",
    price: 450,
    category: "อุปกรณ์คอมพิวเตอร์",
    location: "ชั้น D2",
    supplier: "บริษัท คอมพิวเตอร์ไทย จำกัด",
    minimumStock: 5,
  },
  {
    id: 8,
    name: "หมึกพิมพ์",
    sku: "INK-001",
    description: "หมึกพิมพ์สีดำ",
    quantity: 0,
    unit: "ขวด",
    price: 350,
    category: "อุปกรณ์สำนักงาน",
    location: "ชั้น A3",
    supplier: "บริษัท อุปกรณ์สำนักงาน จำกัด",
    minimumStock: 10,
  },
  {
    id: 9,
    name: "ลวดเย็บกระดาษ",
    sku: "STP-001",
    description: "ลวดเย็บกระดาษเบอร์ 10",
    quantity: 5,
    unit: "กล่อง",
    price: 12,
    category: "เครื่องเขียน",
    location: "ชั้น B3",
    supplier: "บริษัท เครื่องเขียนไทย จำกัด",
    minimumStock: 20,
  },
]
