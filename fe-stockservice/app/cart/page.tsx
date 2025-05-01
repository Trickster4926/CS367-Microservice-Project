"use client";

import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  ArrowLeft,
  Package,
  Trash,
  Plus,
  Minus,
  FileText,
  ShoppingCart,
  List,
} from "lucide-react";
import axios from "axios";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useCart, budgetsByCategory } from "@/context/cart-context";

export default function CartPage() {
  // Use cart context
  const { cart, updateQuantity, removeItem, cartTotalByCategory } = useCart();

  // State for requisition dialog
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [requisitionData, setRequisitionData] = useState({
    department: "แผนกจัดซื้อ",
    requestedBy: "",
    reason: "",
    urgency: "normal",
  });

  // Calculate total cart value
  const cartTotal = cart.reduce(
    (total, item) => total + item.holdingCostPerUnit * item.currentStock,
    0
  );

  // Handle requisition form input change
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setRequisitionData({
      ...requisitionData,
      [name]: value,
    });
  };

  // Handle select change
  const handleSelectChange = (name, value) => {
    setRequisitionData({
      ...requisitionData,
      [name]: value,
    });
  };

  // Handle requisition submission
  // แก้ไขฟังก์ชัน handleSubmitRequisition เพื่อแสดง alert และ console.log ข้อมูล JSON
  const handleSubmitRequisition = async () => {
    // สร้างข้อมูล JSON สำหรับใบขอเบิกเงิน
    const requisitionJSON = {
      requisitionData,
      items: cart,
      totalAmount: cartTotal,
      categoryTotals: cartTotalByCategory,
      date: new Date().toISOString(),
    };

    // แสดง alert และ console.log ข้อมูล JSON
    console.log("ข้อมูลใบขอเบิกเงิน:", requisitionJSON);

    try {
      const response = await axios.post(
      "http://localhost:8080/api/v1/stock-sv/ex/order/process-order",
      requisitionJSON,
      {
        headers: {
        "Content-Type": "application/json",
        },
      }
      );

      console.log("Order processed successfully:", response.data);
      alert("ใบขอเบิกเงินถูกส่งเรียบร้อยแล้ว");
      setIsDialogOpen(false);
    } catch (error) {
      console.error("Error processing order:", error);
      alert("เกิดข้อผิดพลาดในการส่งใบขอเบิกเงิน");
    }
    setIsDialogOpen(false);
  };

  // Group items by category
  const itemsByCategory = {};
  cart.forEach((item) => {
    if (!itemsByCategory[item.category]) {
      itemsByCategory[item.category] = [];
    }
    itemsByCategory[item.category].push(item);
  });

  // Get category color class
  const getCategoryColorClass = (category) => {
    const colorMap = {
      อุปกรณ์สำนักงาน: "bg-blue-100 text-blue-800 border-blue-200",
      เครื่องเขียน: "bg-green-100 text-green-800 border-green-200",
      อุปกรณ์จัดเก็บ: "bg-amber-100 text-amber-800 border-amber-200",
      อุปกรณ์คอมพิวเตอร์: "bg-purple-100 text-purple-800 border-purple-200",
    };
    return colorMap[category] || "bg-gray-100 text-gray-800 border-gray-200";
  };

  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-10 border-b bg-background px-4 py-3 md:px-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Package className="h-6 w-6" />
            <h1 className="text-lg font-semibold">
              ระบบจัดซื้อ | Purchasing System
            </h1>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/cart">
              <Button variant="outline" size="icon" className="relative">
                <ShoppingCart className="h-5 w-5" />
              </Button>
            </Link>
            <Link href="/withdrawals">
              <Button variant="outline" size="icon" className="relative">
                <List className="h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </header>
      <main className="flex-1 p-4 md:p-6">
        <div className="mx-auto max-w-7xl">
          <div className="mb-6 flex items-center gap-4">
            <Link href="/">
              <Button variant="outline" size="sm">
                <ArrowLeft className="mr-2 h-4 w-4" />
                กลับ
              </Button>
            </Link>
            <h1 className="text-2xl font-bold">ตะกร้าสินค้า</h1>
          </div>

          {cart.length > 0 ? (
            <div className="grid gap-6">
              {/* Budget summary by category */}
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                {Object.keys(budgetsByCategory).map((category) => (
                  <Card
                    key={category}
                    className={`border-l-4 ${
                      getCategoryColorClass(category).split(" ")[2]
                    }`}
                  >
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm font-medium">
                        {category}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold text-green-600">
                        ฿
                        {(
                          budgetsByCategory[category] -
                          (cartTotalByCategory[category] || 0)
                        ).toLocaleString()}
                      </div>
                      <div className="flex justify-between text-xs text-muted-foreground mt-1">
                        <span>
                          งบประมาณ: ฿
                          {budgetsByCategory[category].toLocaleString()}
                        </span>
                        <span>
                          ในตะกร้า: ฿
                          {(
                            cartTotalByCategory[category] || 0
                          ).toLocaleString()}
                        </span>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Cart items by category */}
              {Object.keys(itemsByCategory).map((category) => (
                <Card
                  key={category}
                  className={`border-l-4 ${
                    getCategoryColorClass(category).split(" ")[2]
                  }`}
                >
                  <CardHeader>
                    <CardTitle>{category}</CardTitle>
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
                        {itemsByCategory[category].map((item) => (
                          <TableRow key={item.productId}>
                            <TableCell>
                              <div className="font-medium">{item.name}</div>
                              <div className="text-xs text-muted-foreground">
                                {item.sku}
                              </div>
                            </TableCell>
                            <TableCell>
                              ฿{item.holdingCostPerUnit.toLocaleString()}
                            </TableCell>
                            <TableCell>
                              <div className="flex items-center gap-2">
                                <Button
                                  variant="outline"
                                  size="icon"
                                  className="h-8 w-8"
                                  onClick={() =>
                                    updateQuantity(
                                      item.productId,
                                      item.currentStock - 1
                                    )
                                  }
                                >
                                  <Minus className="h-4 w-4" />
                                </Button>
                                <span className="w-12 text-center">
                                  {item.currentStock}
                                </span>
                                <Button
                                  variant="outline"
                                  size="icon"
                                  className="h-8 w-8"
                                  onClick={() =>
                                    updateQuantity(
                                      item.productId,
                                      item.currentStock + 1
                                    )
                                  }
                                  disabled={
                                    (cartTotalByCategory[item.category] || 0) +
                                      item.holdingCostPerUnit >
                                    budgetsByCategory[item.category]
                                  }
                                >
                                  <Plus className="h-4 w-4" />
                                </Button>
                              </div>
                            </TableCell>
                            <TableCell>
                              ฿
                              {(
                                item.holdingCostPerUnit * item.currentStock
                              ).toLocaleString()}
                            </TableCell>
                            <TableCell>
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => removeItem(item.productId)}
                              >
                                <Trash className="h-4 w-4" />
                              </Button>
                            </TableCell>
                          </TableRow>
                        ))}
                        <TableRow>
                          <TableCell
                            colSpan={3}
                            className="text-right font-medium"
                          >
                            รวมหมวดหมู่ {category}
                          </TableCell>
                          <TableCell className="font-bold">
                            ฿{cartTotalByCategory[category].toLocaleString()}
                          </TableCell>
                          <TableCell></TableCell>
                        </TableRow>
                      </TableBody>
                    </Table>
                  </CardContent>
                </Card>
              ))}

              <div className="flex flex-col md:flex-row gap-6">
                <Card className="flex-1">
                  <CardHeader>
                    <CardTitle>สรุปรายการ</CardTitle>
                  </CardHeader>
                  <CardContent className="grid gap-4">
                    <div className="flex justify-between">
                      <span>จำนวนรายการทั้งหมด</span>
                      <span>{cart.length} รายการ</span>
                    </div>
                    <div className="flex justify-between">
                      <span>จำนวนสินค้าทั้งหมด</span>
                      <span>
                        {cart.reduce(
                          (total, item) => total + item.currentStock,
                          0
                        )}{" "}
                        ชิ้น
                      </span>
                    </div>
                    <div className="flex justify-between font-bold text-lg">
                      <span>ยอดรวมทั้งสิ้น</span>
                      <span>฿{cartTotal.toLocaleString()}</span>
                    </div>

                    {/* Budget summary by category */}
                    <div className="border-t pt-4 mt-2">
                      <h4 className="font-medium mb-2">
                        งบประมาณคงเหลือแยกตามหมวดหมู่
                      </h4>
                      {Object.keys(budgetsByCategory).map((category) => (
                        <div
                          key={category}
                          className="flex justify-between text-sm"
                        >
                          <span>{category}</span>
                          <span className="text-green-600">
                            ฿
                            {(
                              budgetsByCategory[category] -
                              (cartTotalByCategory[category] || 0)
                            ).toLocaleString()}
                          </span>
                        </div>
                      ))}
                    </div>

                    <Button
                      className="mt-4"
                      onClick={() => setIsDialogOpen(true)}
                      disabled={cart.length === 0}
                    >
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
                      {Array.from(
                        new Set(cart.map((item) => item.supplier))
                      ).map((supplier, index) => (
                        <div
                          key={index}
                          className="border-b pb-2 last:border-0"
                        >
                          <div className="font-medium">{supplier}</div>
                          <div className="text-sm text-muted-foreground">
                            รายการ:{" "}
                            {cart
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
                <h2 className="text-xl font-semibold mb-2">
                  ไม่มีสินค้าในตะกร้า
                </h2>
                <p className="text-muted-foreground mb-6">
                  กรุณาเลือกสินค้าที่ต้องการจัดซื้อ
                </p>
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
            <DialogDescription>
              กรุณากรอกข้อมูลเพื่อสร้างใบขอเบิกเงิน
            </DialogDescription>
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
              <Select
                value={requisitionData.urgency}
                onValueChange={(value) => handleSelectChange("urgency", value)}
              >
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
              <div className="font-bold text-lg">
                ฿{cartTotal.toLocaleString()}
              </div>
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
  );
}
