"use client";

import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, Package, FileText, ShoppingCart, List } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export default function WithdrawalsPage() {
  // Mock withdrawal history
  const [withdrawals] = useState([
    {
      id: 1,
      itemName: "กระดาษ A4",
      itemSku: "PAP-A4-001",
      quantity: 5,
      unit: "รีม",
      price: 120,
      totalCost: 600,
      date: "2023-06-15T10:30:00",
      withdrawnBy: "สมชาย ใจดี",
      department: "ฝ่ายบัญชี",
    },
    {
      id: 2,
      itemName: "ปากกาลูกลื่น",
      itemSku: "PEN-001",
      quantity: 20,
      unit: "ด้าม",
      price: 15,
      totalCost: 300,
      date: "2023-06-14T14:45:00",
      withdrawnBy: "สมหญิง รักดี",
      department: "ฝ่ายการตลาด",
    },
    {
      id: 3,
      itemName: "แฟ้มเอกสาร",
      itemSku: "FILE-001",
      quantity: 10,
      unit: "แฟ้ม",
      price: 35,
      totalCost: 350,
      date: "2023-06-13T09:15:00",
      withdrawnBy: "สมศักดิ์ มีสุข",
      department: "ฝ่ายบุคคล",
    },
  ]);

  // Calculate total budget used
  const totalBudgetUsed = withdrawals.reduce(
    (total, withdrawal) => total + withdrawal.totalCost,
    0
  );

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
          <Link href="/">
            <Button className="mb-4" variant="outline" size="sm">
              <ArrowLeft className="mr-2 h-4 w-4" />
              กลับ
            </Button>
          </Link>
          <div className="mb-6 flex items-center gap-4">
            <h1 className="text-2xl font-bold">ประวัติการเบิกสินค้า</h1>
          </div>

          <div className="grid gap-6">
            <div className="grid gap-4 md:grid-cols-3">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium">
                    จำนวนรายการเบิกทั้งหมด
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">
                    {withdrawals.length} รายการ
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium">
                    งบประมาณที่ใช้ไปทั้งหมด
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">
                    ฿{totalBudgetUsed.toLocaleString()}
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium">
                    การเบิกล่าสุด
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">
                    {new Date(withdrawals[0].date).toLocaleDateString("th-TH")}
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>รายการเบิกสินค้า</CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>วันที่</TableHead>
                      <TableHead>รายการ</TableHead>
                      <TableHead>จำนวน</TableHead>
                      <TableHead>ราคารวม</TableHead>
                      <TableHead>ผู้เบิก</TableHead>
                      <TableHead>แผนก</TableHead>
                      <TableHead className="text-right">ดูรายละเอียด</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {withdrawals.map((withdrawal) => (
                      <TableRow key={withdrawal.id}>
                        <TableCell>
                          {new Date(withdrawal.date).toLocaleDateString(
                            "th-TH"
                          )}
                        </TableCell>
                        <TableCell>
                          <div className="font-medium">
                            {withdrawal.itemName}
                          </div>
                          <div className="text-xs text-muted-foreground">
                            {withdrawal.itemSku}
                          </div>
                        </TableCell>
                        <TableCell>
                          {withdrawal.quantity} {withdrawal.unit}
                        </TableCell>
                        <TableCell>
                          ฿{withdrawal.totalCost.toLocaleString()}
                        </TableCell>
                        <TableCell>{withdrawal.withdrawnBy}</TableCell>
                        <TableCell>{withdrawal.department}</TableCell>
                        <TableCell className="text-right">
                          <Button variant="ghost" size="sm">
                            <FileText className="h-4 w-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
