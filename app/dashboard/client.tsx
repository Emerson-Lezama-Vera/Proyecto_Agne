"use client"

import { useState, useEffect } from "react"
import Navbar from "@/components/Navbar"
import ProductCard from "@/components/ProductCard"
import { Input } from "@/components/ui/input"
import { MOCK_PRODUCTOS, MOCK_USERS } from "@/lib/mock-data"
import { Search, ShoppingBag } from "lucide-react"
import { useAuth } from "@/contexts/AuthContext"
import ChatWindow from "@/components/ChatWindow"
import { Card } from "@/components/ui/card"


export default function ClientDashboard() {
  const { user } = useAuth()
  const [search, setSearch] = useState("")
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const filteredProducts = MOCK_PRODUCTOS.filter(
    (p) =>
      p.nombre.toLowerCase().includes(search.toLowerCase()) || p.categoria.toLowerCase().includes(search.toLowerCase()),
  )

  // Find a mock farmer for chat demonstration
  const mockFarmer = MOCK_USERS.find((u) => u.rol === "AGRICULTOR")

  if (!mounted) return null

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-emerald-50">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-2">
            <ShoppingBag className="w-8 h-8 text-emerald-600" />
            <h1 className="text-4xl font-bold text-gray-900">Marketplace</h1>
          </div>
          <p className="text-gray-600">Descubre productos frescos de agricultores locales</p>
        </div>

        {/* Search */}
        <div className="mb-8 relative">
          <Search className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
          <Input
            type="text"
            placeholder="Buscar por producto o categoría..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10 py-3 text-base border-emerald-200 focus:border-emerald-500"
          />
        </div>

        {/* Products Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={{
                  id: product.id,
                  name: product.nombre,
                  price: product.precioTonelada, // Use precioTonelada
                  image: product.imagen,
                  description: product.descripcion,
                  farmer: MOCK_USERS.find(u => u.id === product.agricultorId)?.nombre || "Agricultor Desconocido",
                  agricultorId: product.agricultorId, // Pass agricultorId
                }}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <ShoppingBag className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500 text-lg">No se encontraron productos</p>
          </div>
        )}

        {/* Chat Section */}
        {user && mockFarmer && user.rol === "CLIENTE" && (
          <div className="mt-12">
            <Card className="p-6">
              <h2 className="text-2xl font-bold mb-4">Tu Chat con un Agricultor</h2>
              <div className="h-96">
                <ChatWindow
                  participant1Id={user.id}
                  participant1Name={user.nombre}
                  participant2Id={mockFarmer.id}
                  participant2Name={mockFarmer.nombre}
                />
              </div>
            </Card>
          </div>
        )}
      </div>
    </div>
  )
}
