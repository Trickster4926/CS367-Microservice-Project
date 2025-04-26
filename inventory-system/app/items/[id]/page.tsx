"use client"

import Link from "next/link"
import { useState } from "react"
import { notFound } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowLeft, Package, AlertTriangle } from "lucide-react"
import { Badge } from "@/components/ui/badge"

// Mock data for inventory items
const initialInventoryItems = [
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
    lastRestocked: "2023-04-15",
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
    lastRestocked: "2023-05-10",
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
    lastRestocked: "2023-03-22",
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
    lastRestocked: "2023-04-05",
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
    lastRestocked: "2023-05-15",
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
    lastRestocked: "2023-02-10",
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
    lastRestocked: "2023-02-10",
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
    lastRestocked: "2023-01-15",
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
    lastRestocked: "2023-04-20",
    minimumStock: 20,
  },
]

export default function ItemPage({ params }: { params: { id: string } }) {
  const itemId = Number.parseInt(params.id)

  // State for budget and cart
  const [budget, setBudget] = useState(100000)
  const [cart, setCart] = useState([])
  const [inventoryItems] = useState(initialInventoryItems)
  const item = inventoryItems.find((item) => item.id === itemId)

  if (!item) {
    notFound()
  }

  // Add to cart function
  const addToCart = () => {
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

  // Calculate total cart value
  const cartTotal = cart.reduce((total, item) => total + item.price * item.quantity, 0)

  const stockStatus =
    item.quantity > item.minimumStock
      ? { label: "สถานะสินค้า: ปกติ", color: "text-green-600" }
      : item.quantity > 0
        ? { label: "สถานะสินค้า: ใกล้หมด", color: "text-amber-600" }
        : { label: "สถานะสินค้า: หมด", color: "text-red-600" }

  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-10 border-b bg-background px-4 py-3 md:px-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Package className="h-6 w-6" />
            <h1 className="text-lg font-semibold">ระบบจัดซื้อ | Purchasing System</h1>
          </div>
          <div className="bg-green-50 border border-green-200 rounded-lg px-4 py-2 text-center">
            <p className="text-sm text-green-700">งบประมาณคงเหลือ</p>
            <p className="text-xl font-bold text-green-700">฿{(budget - cartTotal).toLocaleString()}</p>
          </div>
        </div>
      </header>
      <main className="flex-1 p-4 md:p-6">
        <div className="mx-auto max-w-4xl">
          <div className="mb-6 flex items-center gap-4">
            <Link href="/">
              <Button variant="outline" size="sm">
                <ArrowLeft className="mr-2 h-4 w-4" />
                กลับ
              </Button>
            </Link>
            <h1 className="text-2xl font-bold">{item.name}</h1>
            <Badge variant={item.quantity > 10 ? "default" : item.quantity > 0 ? "warning" : "destructive"}>
              {item.quantity > 10 ? "มีสินค้า" : item.quantity > 0 ? "ใกล้หมด" : "หมด"}
            </Badge>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>ข้อมูลสินค้า</CardTitle>
              </CardHeader>
              <CardContent className="grid gap-4">
                <div className="grid grid-cols-2 gap-2">
                  <div className="text-sm font-medium">รหัสสินค้า:</div>
                  <div className="text-sm">{item.sku}</div>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div className="text-sm font-medium">หมวดหมู่:</div>
                  <div className="text-sm">{item.category}</div>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div className="text-sm font-medium">รายละเอียด:</div>
                  <div className="text-sm">{item.description}</div>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div className="text-sm font-medium">ราคา:</div>
                  <div className="text-sm">฿{item.price.toLocaleString()}</div>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div className="text-sm font-medium">ผู้จัดจำหน่าย:</div>
                  <div className="text-sm">{item.supplier}</div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>สถานะคงคลัง</CardTitle>
              </CardHeader>
              <CardContent className="grid gap-4">
                <div className="grid grid-cols-2 gap-2">
                  <div className="text-sm font-medium">จำนวนคงเหลือ:</div>
                  <div className="text-sm">
                    {item.quantity} {item.unit}
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div className="text-sm font-medium">จำนวนขั้นต่ำ:</div>
                  <div className="text-sm">
                    {item.minimumStock} {item.unit}
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div className="text-sm font-medium">ตำแหน่งจัดเก็บ:</div>
                  <div className="text-sm">{item.location}</div>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div className="text-sm font-medium">เติมสต็อกล่าสุด:</div>
                  <div className="text-sm">{new Date(item.lastRestocked).toLocaleDateString("th-TH")}</div>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div className="text-sm font-medium">สถานะ:</div>
                  <div className={`text-sm font-medium ${stockStatus.color}`}>{stockStatus.label}</div>
                </div>
                {item.quantity < item.minimumStock && (
                  <div className="mt-2 flex items-center gap-2 text-amber-500 bg-amber-50 p-2 rounded-md">
                    <AlertTriangle className="h-4 w-4" />
                    <span className="text-sm">สินค้าต่ำกว่าจำนวนขั้นต่ำ ควรจัดซื้อเพิ่ม</span>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          <div className="mt-6 flex justify-end gap-2">
            <Button variant="default" onClick={addToCart} disabled={cartTotal + item.price > budget}>
              + เพิ่มลงตะกร้าจัดซื้อ
            </Button>
            <Link href="/cart">
              <Button variant="outline">ไปที่ตะกร้าจัดซื้อ</Button>
            </Link>
          </div>
        </div>
      </main>
    </div>
  )
}
