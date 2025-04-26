"use client"

import Link from "next/link"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowLeft, Package, Trash, Plus, Minus, FileText } from "lucide-react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

export default function CartPage() {
  // Initial budget state
  const [budget, setBudget] = useState(100000)

  // Mock cart items
  const [cartItems, setCartItems] = useState([
    {
      id: 1,
      name: "กระดาษ A4",
      sku: "PAP-A4-001",
      price: 120,
      quantity: 100,
      unit: "รีม",
      supplier: "บริษัท กระดาษไทย จำกัด",
    },
    {
      id: 8,
      name: "หมึกพิมพ์",
      sku: "INK-001",
      price: 350,
      quantity: 15,
      unit: "ขวด",
      supplier: "บริษัท อุปกรณ์สำนักงาน จำกัด",
    },
    {
      id: 9,
      name: "ลวดเย็บกระดาษ",
      sku: "STP-001",
      price: 12,
      quantity: 20,
      unit: "กล่อง",
      supplier: "บริษัท เครื่องเขียนไทย จำกัด",
    },
  ])

  // State for requisition dialog
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [requisitionData, setRequisitionData] = useState({
    department: "แผนกจัดซื้อ",
    requestedBy: "",
    reason: "",
    urgency: "normal",
  })

  // Calculate total cart value
  const cartTotal = cartItems.reduce((total, item) => total + item.price * item.quantity, 0)

  // Update item quantity
  const updateQuantity = (id, newQuantity) => {
    if (newQuantity < 1) return

    // Calculate new total to check budget
    const item = cartItems.find((item) => item.id === id)
    const otherItemsTotal = cartItems
      .filter((item) => item.id !== id)
      .reduce((total, item) => total + item.price * item.quantity, 0)
    const newItemTotal = item.price * newQuantity

    // Check if new total exceeds budget
    if (otherItemsTotal + newItemTotal > budget) {
      alert("งบประมาณไม่เพียงพอสำหรับจำนวนนี้")
      return
    }

    setCartItems(cartItems.map((item) => (item.id === id ? { ...item, quantity: newQuantity } : item)))
  }

  // Remove item from cart
  const removeItem = (id) => {
    setCartItems(cartItems.filter((item) => item.id !== id))
  }

  // Handle requisition form input change
  const handleInputChange = (e) => {
    const { name, value } = e.target
    setRequisitionData({
      ...requisitionData,
      [name]: value,
    })
  }

  // Handle select change
  const handleSelectChange = (name, value) => {
    setRequisitionData({
      ...requisitionData,
      [name]: value,
    })
  }

  // Handle requisition submission
  const handleSubmitRequisition = () => {
    // In a real app, this would submit the requisition to a backend
    alert("ส่งใบขอเบิกเงินเรียบร้อยแล้ว")
    setIsDialogOpen(false)
  }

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
        <div className="mx-auto max-w-6xl">
          <div className="mb-6 flex items-center gap-4">
            <Link href="/">
              <Button variant="outline" size="sm">
                <ArrowLeft className="mr-2 h-4 w-4" />
                กลับ
              </Button>
            </Link>
            <h1 className="text-2xl font-bold">ตะกร้าสินค้า</h1>
          </div>

          {cartItems.length > 0 ? (
            <div className="grid gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>รายการสินค้าที่ต้องการจัดซื้อ</CardTitle>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>รายการ</TableHead>
                        <TableHead>ราคาต่อหน่วย</TableHead>
                        <TableHead>จำนวน</TableHead>
                        <TableHead>ราคารวม</TableHead>
                        <TableHead></TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {cartItems.map((item) => (
                        <TableRow key={item.id}>
                          <TableCell>
                            <div className="font-medium">{item.name}</div>
                            <div className="text-xs text-muted-foreground">{item.sku}</div>
                          </TableCell>
                          <TableCell>฿{item.price.toLocaleString()}</TableCell>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              <Button
                                variant="outline"
                                size="icon"
                                className="h-8 w-8"
                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              >
                                <Minus className="h-4 w-4" />
                              </Button>
                              <span className="w-12 text-center">{item.quantity}</span>
                              <Button
                                variant="outline"
                                size="icon"
                                className="h-8 w-8"
                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              >
                                <Plus className="h-4 w-4" />
                              </Button>
                            </div>
                          </TableCell>
                          <TableCell>฿{(item.price * item.quantity).toLocaleString()}</TableCell>
                          <TableCell>
                            <Button variant="ghost" size="icon" onClick={() => removeItem(item.id)}>
                              <Trash className="h-4 w-4" />
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>

              <div className="flex flex-col md:flex-row gap-6">
                <Card className="flex-1">
                  <CardHeader>
                    <CardTitle>สรุปรายการ</CardTitle>
                  </CardHeader>
                  <CardContent className="grid gap-4">
                    <div className="flex justify-between">
                      <span>จำนวนรายการทั้งหมด</span>
                      <span>{cartItems.length} รายการ</span>
                    </div>
                    <div className="flex justify-between">
                      <span>จำนวนสินค้าทั้งหมด</span>
                      <span>{cartItems.reduce((total, item) => total + item.quantity, 0)} ชิ้น</span>
                    </div>
                    <div className="flex justify-between font-bold text-lg">
                      <span>ยอดรวมทั้งสิ้น</span>
                      <span>฿{cartTotal.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-green-600">
                      <span>งบประมาณคงเหลือหลังจัดซื้อ</span>
                      <span>฿{(budget - cartTotal).toLocaleString()}</span>
                    </div>
                    <Button className="mt-4" onClick={() => setIsDialogOpen(true)} disabled={cartItems.length === 0}>
                      <FileText className="mr-2 h-4 w-4" />
                      สร้างใบขอเบิกเงิน
                    </Button>
                  </CardContent>
                </Card>

                <Card className="flex-1">
                  <CardHeader>
                    <CardTitle>รายละเอียดผู้จัดจำหน่าย</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid gap-4">
                      {Array.from(new Set(cartItems.map((item) => item.supplier))).map((supplier, index) => (
                        <div key={index} className="border-b pb-2 last:border-0">
                          <div className="font-medium">{supplier}</div>
                          <div className="text-sm text-muted-foreground">
                            รายการ:{" "}
                            {cartItems
                              .filter((item) => item.supplier === supplier)
                              .map((item) => item.name)
                              .join(", ")}
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-12">
              <div className="text-center">
                <h2 className="text-xl font-semibold mb-2">ไม่มีสินค้าในตะกร้า</h2>
                <p className="text-muted-foreground mb-6">กรุณาเลือกสินค้าที่ต้องการจัดซื้อ</p>
                <Link href="/">
                  <Button>เลือกสินค้า</Button>
                </Link>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Requisition Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>สร้างใบขอเบิกเงิน</DialogTitle>
            <DialogDescription>กรุณากรอกข้อมูลเพื่อสร้างใบขอเบิกเงิน</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="department">แผนก</Label>
              <Input
                id="department"
                name="department"
                value={requisitionData.department}
                onChange={handleInputChange}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="requestedBy">ผู้ขอเบิก</Label>
              <Input
                id="requestedBy"
                name="requestedBy"
                value={requisitionData.requestedBy}
                onChange={handleInputChange}
                placeholder="ชื่อ-นามสกุล"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="reason">เหตุผลในการจัดซื้อ</Label>
              <Textarea
                id="reason"
                name="reason"
                value={requisitionData.reason}
                onChange={handleInputChange}
                placeholder="ระบุเหตุผลในการจัดซื้อ"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="urgency">ความเร่งด่วน</Label>
              <Select value={requisitionData.urgency} onValueChange={(value) => handleSelectChange("urgency", value)}>
                <SelectTrigger id="urgency">
                  <SelectValue placeholder="เลือกความเร่งด่วน" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="low">ไม่เร่งด่วน</SelectItem>
                  <SelectItem value="normal">ปกติ</SelectItem>
                  <SelectItem value="high">เร่งด่วน</SelectItem>
                  <SelectItem value="urgent">เร่งด่วนมาก</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid gap-2">
              <Label>ยอดรวมทั้งสิ้น</Label>
              <div className="font-bold text-lg">฿{cartTotal.toLocaleString()}</div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
              ยกเลิก
            </Button>
            <Button onClick={handleSubmitRequisition}>ส่งใบขอเบิกเงิน</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
