import type React from "react"
import { Prompt } from "next/font/google"
import "./globals.css"
import { CartProvider } from "@/context/cart-context"

// กำหนดค่าฟอนต์ Prompt
const prompt = Prompt({
  subsets: ["latin", "thai"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-prompt",
})

export const metadata = {
  title: "ระบบจัดซื้อ | Purchasing System",
  description: "ระบบจัดซื้อสำหรับแผนกจัดซื้อ",
    generator: 'v0.dev'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="th">
      <body className={`${prompt.variable} font-prompt`}>
        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  )
}
