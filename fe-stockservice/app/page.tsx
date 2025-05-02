"use client";

import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Package,
  Search,
  ShoppingCart,
  PlusCircle,
  Plus,
  Minus,
  List,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useCart, budgetsByCategory } from "@/context/cart-context";
import { useEffect } from "react";

export default function Home() {
  // Fetch inventory items from API

  useEffect(() => {
    fetch("http://localhost:8080/api/v1/stock-sv/ex/products/list")
      .then((res) => res.json())
      .then((data) => setItems(data))
      .catch((err) => {
        console.log(err);
        setItems([]);
      });
  }, []);

  // State for budgets fetched from API
  const [maxbudgets, setmaxBudgets] = useState({});

  useEffect(() => {
    fetch("http://localhost:8080/api/v1/stock-sv/ex/stock/viewbudget")
      .then((res) => res.json())
      .then((data) => setmaxBudgets(data))
      .catch((err) => {
        console.log(err);
        setmaxBudgets({});
      });
  }, []);

  // State for inventory items
  const [items, setItems] = useState([]);

  // Use cart context
  const {
    cart,
    addToCart,
    updateQuantity,
    cartTotalByCategory,
    getItemQuantityInCart,
    fetchBudgetsByCategory,
  } = useCart();

  // Get unique categories
  const categories = [...new Set(items.map((item) => item.category))];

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
            {/* <Link href="/withdrawals">
              <Button variant="outline" size="icon" className="relative">
                <List className="h-5 w-5" />
              </Button>
            </Link> */}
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
                <Input
                  type="search"
                  placeholder="ค้นหาสินค้า..."
                  className="pl-8 md:w-[300px]"
                />
              </div>
            </div>
          </div>

          {/* Budget summary cards */}
          <div className="grid gap-4 mt-6 md:grid-cols-2 lg:grid-cols-4">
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
                      เบิกได้{" "}
                      {Object.values(maxbudgets)
                        .filter((b: any) => b.partName === category)
                        .map((b: any) => b.maximumPerPaid)
                        .toLocaleString()}{" "}
                      ต่อครั้ง
                    </span>
                    <span>
                      ในตะกร้า: ฿
                      {(cartTotalByCategory[category] || 0).toLocaleString()}
                    </span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mt-6">
            <Tabs defaultValue="all">
              <TabsList className="mb-4">
                <TabsTrigger value="all">ทั้งหมด</TabsTrigger>
                {categories.map((category) => (
                  <TabsTrigger key={category} value={category}>
                    {category}
                  </TabsTrigger>
                ))}
              </TabsList>

              <TabsContent value="all">
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {items.map((item) => {
                    const itemInCartQty = getItemQuantityInCart(item.productId);
                    const categoryColorClass = getCategoryColorClass(
                      item.category
                    );

                    return (
                      <Card
                        key={item.productId}
                        className="h-full overflow-hidden relative"
                      >
                        {/* Category badge at top-left */}
                        <div className="absolute top-0 left-0">
                          <Badge
                            className={`rounded-none rounded-br-lg ${categoryColorClass}`}
                          >
                            {item.category}
                          </Badge>
                        </div>

                        <CardHeader className="pb-2 pt-8">
                          <div className="flex justify-between items-start">
                            <CardTitle>{item.name}</CardTitle>
                            <Badge
                              variant={
                                item.currentStock > 0
                                  ? "default"
                                  : "destructive"
                              }
                            >
                              {item.currentStock > 0 ? "มีสินค้า" : "หมด"}
                            </Badge>
                          </div>
                        </CardHeader>
                        <CardContent>
                          <div className="text-sm text-muted-foreground">
                            รหัสสินค้า: {item.sku}
                          </div>
                          <div className="mt-2 text-sm">
                            <p>{item.description}</p>
                          </div>
                          <div className="mt-2 flex items-center justify-between">
                            <div className="text-sm">
                              จำนวนคงเหลือ: {item.currentStock} {item.unit}
                            </div>

                            {/* Show quantity in cart if any */}
                            {itemInCartQty > 0 && (
                              <Badge
                                variant="outline"
                                className="bg-green-50 text-green-700 border-green-200"
                              >
                                <ShoppingCart className="h-3 w-3 mr-1" />
                                ในตะกร้า: {itemInCartQty} {item.unit}
                              </Badge>
                            )}
                          </div>
                        </CardContent>
                        <CardFooter className="flex justify-between border-t bg-muted/50 px-4 py-2">
                          <div className="text-sm font-medium">
                            ราคา: ฿{item?.holdingCostPerUnit}
                          </div>
                          <div className="flex items-center gap-2">
                            {itemInCartQty > 0 ? (
                              <>
                                <Button
                                  variant="outline"
                                  size="icon"
                                  className="h-8 w-8"
                                  onClick={() =>
                                    updateQuantity(
                                      item.productId,
                                      itemInCartQty - 1
                                    )
                                  }
                                >
                                  <Minus className="h-4 w-4" />
                                </Button>
                                <span className="w-8 text-center">
                                  {itemInCartQty}
                                </span>
                                <Button
                                  variant="outline"
                                  size="icon"
                                  className="h-8 w-8"
                                  onClick={() =>
                                    updateQuantity(
                                      item.productId,
                                      itemInCartQty + 1
                                    )
                                  }
                                  disabled={
                                    (cartTotalByCategory[item.category] || 0) +
                                      item.holdingCostPerUnit >
                                    (budgetsByCategory[item.category] &&
                                      maxbudgets
                                        .filter(
                                          (b: any) =>
                                            b.partName === item.category
                                        )
                                        .map((b: any) => b.maximumPerPaid)[0])
                                  }
                                >
                                  <Plus className="h-4 w-4" />
                                </Button>
                              </>
                            ) : (
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => addToCart(item)}
                                disabled={
                                  (cartTotalByCategory[item.category] || 0) +
                                    item.holdingCostPerUnit >
                                  (budgetsByCategory[item.category] &&
                                    maxbudgets
                                      .filter(
                                        (b: any) => b.partName === item.category
                                      )
                                      .map((b: any) => b.maximumPerPaid)[0])
                                }
                              >
                                <PlusCircle className="h-4 w-4 mr-1" /> จัดซื้อ
                              </Button>
                            )}
                          </div>
                        </CardFooter>
                      </Card>
                    );
                  })}
                </div>
              </TabsContent>

              {categories.map((category) => (
                <TabsContent key={category} value={category}>
                  <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {items
                      .filter((item) => item.category === category)
                      .map((item) => {
                        const itemInCartQty = getItemQuantityInCart(
                          item.productId
                        );
                        const categoryColorClass = getCategoryColorClass(
                          item.category
                        );

                        return (
                          <Card
                            key={item.productId}
                            className="h-full overflow-hidden relative"
                          >
                            {/* Category badge at top-left */}
                            <div className="absolute top-0 left-0">
                              <Badge
                                className={`rounded-none rounded-br-lg ${categoryColorClass}`}
                              >
                                {item.category}
                              </Badge>
                            </div>

                            <CardHeader className="pb-2 pt-8">
                              <div className="flex justify-between items-start">
                                <CardTitle>{item.name}</CardTitle>
                                <Badge
                                  variant={
                                    item.currentStock > 0
                                      ? "default"
                                      : "destructive"
                                  }
                                >
                                  {item.currentStock > 0 ? "มีสินค้า" : "หมด"}
                                </Badge>
                              </div>
                            </CardHeader>
                            <CardContent>
                              <div className="text-sm text-muted-foreground">
                                รหัสสินค้า: {item.sku}
                              </div>
                              <div className="mt-2 text-sm">
                                <p>{item.description}</p>
                              </div>
                              <div className="mt-2 flex items-center justify-between">
                                <div className="text-sm">
                                  จำนวนคงเหลือ: {item.currentStock} {item.unit}
                                </div>

                                {/* Show quantity in cart if any */}
                                {itemInCartQty > 0 && (
                                  <Badge
                                    variant="outline"
                                    className="bg-green-50 text-green-700 border-green-200"
                                  >
                                    <ShoppingCart className="h-3 w-3 mr-1" />
                                    ในตะกร้า: {itemInCartQty} {item.unit}
                                  </Badge>
                                )}
                              </div>
                            </CardContent>
                            <CardFooter className="flex justify-between border-t bg-muted/50 px-4 py-2">
                              <div className="text-sm font-medium">
                                ราคา: ฿
                                {item.holdingCostPerUnit.toLocaleString()}
                              </div>
                              <div className="flex items-center gap-2">
                                {itemInCartQty > 0 ? (
                                  <>
                                    <Button
                                      variant="outline"
                                      size="icon"
                                      className="h-8 w-8"
                                      onClick={() =>
                                        updateQuantity(
                                          item.productId,
                                          itemInCartQty - 1
                                        )
                                      }
                                    >
                                      <Minus className="h-4 w-4" />
                                    </Button>
                                    <span className="w-8 text-center">
                                      {itemInCartQty}
                                    </span>
                                    <Button
                                      variant="outline"
                                      size="icon"
                                      className="h-8 w-8"
                                      onClick={() =>
                                        updateQuantity(
                                          item.productId,
                                          itemInCartQty + 1
                                        )
                                      }
                                      disabled={
                                        (cartTotalByCategory[item.category] ||
                                          0) +
                                          item.holdingCostPerUnit >
                                        (budgetsByCategory[item.category] &&
                                          maxbudgets
                                            .filter(
                                              (b: any) =>
                                                b.partName === item.category
                                            )
                                            .map(
                                              (b: any) => b.maximumPerPaid
                                            )[0])
                                      }
                                    >
                                      <Plus className="h-4 w-4" />
                                    </Button>
                                  </>
                                ) : (
                                  <Button
                                    size="sm"
                                    variant="outline"
                                    onClick={() => addToCart(item)}
                                    disabled={
                                      (cartTotalByCategory[item.category] ||
                                        0) +
                                        item.holdingCostPerUnit >
                                      (budgetsByCategory[item.category] &&
                                        maxbudgets
                                          .filter(
                                            (b: any) =>
                                              b.partName === item.category
                                          )
                                          .map((b: any) => b.maximumPerPaid)[0])
                                    }
                                  >
                                    <PlusCircle className="h-4 w-4 mr-1" />{" "}
                                    จัดซื้อ
                                  </Button>
                                )}
                              </div>
                            </CardFooter>
                          </Card>
                        );
                      })}
                  </div>
                </TabsContent>
              ))}
            </Tabs>
          </div>
        </div>
      </main>
    </div>
  );
}
