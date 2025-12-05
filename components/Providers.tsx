"use client"

import type React from "react"
import { AuthProvider } from "@/contexts/AuthContext"
import { CartProvider } from "@/contexts/CartContext"
import { DataProvider } from "@/contexts/DataContext"

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <DataProvider>
        <CartProvider>{children}</CartProvider>
      </DataProvider>
    </AuthProvider>
  )
}
