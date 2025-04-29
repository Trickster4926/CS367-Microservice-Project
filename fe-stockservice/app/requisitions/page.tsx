"use client"

import Link from "next/link"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowLeft, Package, FileText, CheckCircle, Clock, XCircle } from "lucide-react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"

export default function RequisitionsPage() {
  // Mock requisition history
  const [requisitions] = useState([
    {
      id: "REQ-2023-001",
      date: "2023-06-10T10:30:00",
      department: "แผนกจัดซื้อ",
      requestedBy: "สมชาย ใจดี",
      totalAmount: 18500,
      status: "approved",
      items: [
        { name: "กระดาษ A4", quantity: 100, price: 120, total: 12000 },
        { name: "หมึกพิมพ์", quantity: 15, price: 350, total: 5250 },
        { name: "ลวดเย็บกระดาษ", quantity: 20, price: 12, total: 240 },
      ],
    },
    {
      id: "REQ-2023-002",
      date: "2023-06-05T14:45:00",
      department: "แผนกจัดซื้อ",
      requestedBy: "สมหญิง รักดี",
      totalAmount: 9800,
      status: "approved",
      items: [
        { name: "คีย์บอร์ด", quantity: 5, price: 890, total: 4450 },
        { name: "เมาส์", quantity: 12, price: 450, total: 5400 },
      ],
    },
    {
      id: "REQ-2023-003",
      date: "2023-05-28T09:15:00",
      department: "แผนกจัดซื้อ",
      requestedBy: "สมศักดิ์ มีสุข",
      totalAmount: 4500,
      status: "approved",
      items: [{ name: "เครื่องคิดเลข", quantity: 10, price: 450, total: 4500 }],
    },
  ])

  // Status badge component
  const StatusBadge = ({ status }) => {
    switch (status) {
      case "approved":
        return (
          <Badge variant="default" className="bg-green-500">
            <CheckCircle className="h-3 w-3 mr-1" />
            อนุมัติแล้ว
          </Badge>
        )
      case "pending":
        return (
          <Badge variant="outline" className="text-amber-500 border-amber-500">
            <Clock className="h-3 w-3 mr-1" />
            รออนุมัติ
          </Badge>
        )
      case "rejected":
        return (
          <Badge variant="destructive">
            <XCircle className="h-3 w-3 mr-1" />
            ไม่อนุมัติ
          </Badge>
        )
      default:
        return null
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
            <h1 className="text-2xl font-bold">ประวัติใบขอเบิกเงิน</h1>
          </div>

          <div className="grid gap-6">
            <div className="grid gap-4 md:grid-cols-3">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium">จำนวนใบขอเบิกทั้งหมด</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{requisitions.length} รายการ</div>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium">งบประมาณที่ขอเบิกทั้งหมด</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">
                    ฿{requisitions.reduce((total, req) => total + req.totalAmount, 0).toLocaleString()}
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium">ใบขอเบิกล่าสุด</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{new Date(requisitions[0].date).toLocaleDateString("th-TH")}</div>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>รายการใบขอเบิกเงิน</CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>เลขที่</TableHead>
                      <TableHead>วันที่</TableHead>
                      <TableHead>ผู้ขอเบิก</TableHead>
                      <TableHead>จำนวนเงิน</TableHead>
                      <TableHead>สถานะ</TableHead>
                      <TableHead className="text-right">ดูรายละเอียด</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {requisitions.map((requisition) => (
                      <TableRow key={requisition.id}>
                        <TableCell>{requisition.id}</TableCell>
                        <TableCell>{new Date(requisition.date).toLocaleDateString("th-TH")}</TableCell>
                        <TableCell>{requisition.requestedBy}</TableCell>
                        <TableCell>฿{requisition.totalAmount.toLocaleString()}</TableCell>
                        <TableCell>
                          <StatusBadge status={requisition.status} />
                        </TableCell>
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
  )
}
