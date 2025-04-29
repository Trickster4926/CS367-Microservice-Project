import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { ArrowLeft, Package, Save } from "lucide-react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export default function AddItemPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-10 border-b bg-background px-4 py-3 md:px-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Package className="h-6 w-6" />
            <h1 className="text-lg font-semibold">ระบบคงคลัง | Inventory System</h1>
          </div>
        </div>
      </header>
      <main className="flex-1 p-4 md:p-6">
        <div className="mx-auto max-w-3xl">
          <div className="mb-6 flex items-center gap-4">
            <Link href="/">
              <Button variant="outline" size="sm">
                <ArrowLeft className="mr-2 h-4 w-4" />
                กลับ
              </Button>
            </Link>
            <h1 className="text-2xl font-bold">เพิ่มสินค้าใหม่</h1>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>ข้อมูลสินค้า</CardTitle>
            </CardHeader>
            <CardContent>
              <form className="grid gap-6">
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="grid gap-2">
                    <Label htmlFor="name">ชื่อสินค้า</Label>
                    <Input id="name" placeholder="ชื่อสินค้า" />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="sku">รหัสสินค้า</Label>
                    <Input id="sku" placeholder="รหัสสินค้า" />
                  </div>
                </div>

                <div className="grid gap-2">
                  <Label htmlFor="description">รายละเอียด</Label>
                  <Textarea id="description" placeholder="รายละเอียดสินค้า" />
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="grid gap-2">
                    <Label htmlFor="category">หมวดหมู่</Label>
                    <Select>
                      <SelectTrigger id="category">
                        <SelectValue placeholder="เลือกหมวดหมู่" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="office">อุปกรณ์สำนักงาน</SelectItem>
                        <SelectItem value="stationery">เครื่องเขียน</SelectItem>
                        <SelectItem value="storage">อุปกรณ์จัดเก็บ</SelectItem>
                        <SelectItem value="computer">อุปกรณ์คอมพิวเตอร์</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="supplier">ผู้จัดจำหน่าย</Label>
                    <Select>
                      <SelectTrigger id="supplier">
                        <SelectValue placeholder="เลือกผู้จัดจำหน่าย" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="supplier1">บริษัท กระดาษไทย จำกัด</SelectItem>
                        <SelectItem value="supplier2">บริษัท เครื่องเขียนไทย จำกัด</SelectItem>
                        <SelectItem value="supplier3">บริษัท อุปกรณ์สำนักงาน จำกัด</SelectItem>
                        <SelectItem value="supplier4">บริษัท คอมพิวเตอร์ไทย จำกัด</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid gap-3 sm:grid-cols-3">
                  <div className="grid gap-2">
                    <Label htmlFor="quantity">จำนวน</Label>
                    <Input id="quantity" type="number" min="0" placeholder="0" />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="unit">หน่วย</Label>
                    <Input id="unit" placeholder="หน่วย" />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="price">ราคา (฿)</Label>
                    <Input id="price" type="number" min="0" step="0.01" placeholder="0.00" />
                  </div>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="grid gap-2">
                    <Label htmlFor="location">ตำแหน่งจัดเก็บ</Label>
                    <Input id="location" placeholder="ตำแหน่งจัดเก็บ" />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="minimumStock">จำนวนขั้นต่ำ</Label>
                    <Input id="minimumStock" type="number" min="0" placeholder="0" />
                  </div>
                </div>

                <div className="flex justify-end">
                  <Button type="submit">
                    <Save className="mr-2 h-4 w-4" />
                    บันทึก
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
