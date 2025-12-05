"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Menu, X, ShoppingCart, LogOut, Leaf } from "lucide-react"
import { useAuth } from "@/contexts/AuthContext"
import { useCart } from "@/contexts/CartContext"

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const router = useRouter()
  const { user } = useAuth()
  const { itemCount } = useCart()

  const handleLogout = () => {
    localStorage.removeItem("token")
    localStorage.removeItem("user")
    router.push("/login")
  }

  const getDashboardLink = () => {
    if (!user) return "/dashboard" // Default or login if no user
    switch (user.rol) {
      case "ADMIN":
        return "/dashboard/admin"
      case "AGRICULTOR":
        return "/dashboard/farmer"
      case "CLIENTE":
        return "/dashboard/client"
      case "CONDUCTOR":
        return "/dashboard/conductor"
      default:
        return "/dashboard"
    }
  }

  const dashboardLink = getDashboardLink()

  return (
    <nav className="sticky top-0 z-50 border-b border-emerald-200 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href={dashboardLink} className="flex items-center gap-2 group">
            <div className="p-2 bg-emerald-600 text-white rounded-lg group-hover:shadow-lg transition-shadow">
              <Leaf className="w-5 h-5" />
            </div>
            <span className="font-bold text-lg hidden sm:inline text-emerald-900">GEA Market</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <Link
              href="/profile"
              className="text-sm font-medium text-gray-700 hover:text-emerald-600 transition-colors"
            >
              Perfil
            </Link>
          </div>

          {/* Right Side */}
          <div className="flex items-center gap-4">
            {user?.rol === "CLIENTE" && (
              <Link href="/cart" className="relative hover:text-emerald-600 transition-colors">
                <ShoppingCart className="w-5 h-5" />
                {itemCount > 0 && (
                  <span className="absolute -top-2 -right-2 h-5 w-5 bg-emerald-600 text-white rounded-full text-xs flex items-center justify-center font-bold">
                    {itemCount}
                  </span>
                )}
              </Link>
            )}

            <button onClick={() => setIsOpen(!isOpen)} className="md:hidden">
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

            <button
              onClick={handleLogout}
              className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium bg-gray-100 hover:bg-gray-200 transition-colors"
            >
              <LogOut className="w-4 h-4" />
              <span>Salir</span>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden border-t border-emerald-200 py-4 space-y-3">
            <Link href="/profile" className="block px-4 py-2 hover:bg-emerald-50 rounded-lg text-sm font-medium">
              Perfil
            </Link>
            {user?.rol === "CLIENTE" && (
              <Link href="/cart" className="block px-4 py-2 hover:bg-emerald-50 rounded-lg text-sm font-medium">
                Carrito ({itemCount})
              </Link>
            )}
            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium bg-gray-100 hover:bg-gray-200 transition-colors"
            >
              <LogOut className="w-4 h-4" />
              Salir
            </button>
          </div>
        )}
      </div>
    </nav>
  )
}
