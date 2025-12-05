"use client"

import type React from "react"



import { useState } from "react"

import Navbar from "@/components/Navbar"

import { Card } from "@/components/ui/card"

import { Button } from "@/components/ui/button"

import { Input } from "@/components/ui/input"

import { MOCK_PRODUCTOS, MOCK_USERS } from "@/lib/mock-data"

import { Edit, Plus, Trash2, BarChart3, Package, TrendingUp, MessageSquare } from "lucide-react"

import { useAuth } from "@/contexts/AuthContext"

import { useData } from "@/contexts/DataContext"

import ChatWindow from "@/components/ChatWindow"





export default function FarmerDashboard() {

    const { user } = useAuth()

    const { productos, agregarProducto, obtenerOrdenesPorAgricultor } = useData()

    const [showForm, setShowForm] = useState(false)

    const [formData, setFormData] = useState({ nombre: "", precioTonelada: 0, stockToneladas: 0, descripcion: "" })

    const [activeChatRecipient, setActiveChatRecipient] = useState<string | null>(null)

  

  

    const farmerProducts = productos.filter((p) => p.agricultorId === user?.id)

    const farmerOrders = user ? obtenerOrdenesPorAgricultor(user.id) : []
    const totalVentas = farmerOrders.reduce((sum, o) => sum + o.montoTotal, 0)

    const totalProductos = farmerProducts.length
  

    const handleAddProduct = (e: React.FormEvent) => {

      e.preventDefault()

  

      if (!user) return

  

      const newProduct = {

        id: `prod-${Date.now()}`,

        nombre: formData.nombre,

        descripcion: formData.descripcion,

        precioTonelada: formData.precioTonelada,

        imagen: "/placeholder.jpg", // Default image

        agricultorId: user.id,

        stockToneladas: formData.stockToneladas,

        categoria: "General", // Default category

        unidadMinima: 1, // Default unit

        createdAt: new Date().toISOString(),

      }

      agregarProducto(newProduct)

  

      setFormData({ nombre: "", precioTonelada: 0, stockToneladas: 0, descripcion: "" })

      setShowForm(false)

    }



  // Find a mock client and a mock driver for chat demonstration

  const mockClient = MOCK_USERS.find((u) => u.rol === "CLIENTE")

  const mockConductor = MOCK_USERS.find((u) => u.rol === "CONDUCTOR") // Assuming conductor user is also in MOCK_USERS





  return (

    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-emerald-50">

      <Navbar />



      <div className="max-w-7xl mx-auto px-4 py-8">

        {/* Header */}

        <div className="mb-8">

          <h1 className="text-4xl font-bold text-gray-900 mb-2">Panel de Agricultor</h1>

          <p className="text-gray-600">Gestiona tus productos y ventas</p>

        </div>



        {/* Stats */}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">

          <Card className="p-6 border-emerald-200">

            <div className="flex items-center justify-between">

              <div>

                <p className="text-sm text-gray-600 mb-1">Productos Activos</p>

                <p className="text-3xl font-bold text-emerald-600">{totalProductos}</p>

              </div>

              <Package className="w-10 h-10 text-emerald-200" />

            </div>

          </Card>

          <Card className="p-6 border-emerald-200">

            <div className="flex items-center justify-between">

              <div>

                <p className="text-sm text-gray-600 mb-1">Ventas Totales</p>

                <p className="text-3xl font-bold text-emerald-600">S/ {totalVentas.toFixed(2)}</p>

              </div>

              <TrendingUp className="w-10 h-10 text-emerald-200" />

            </div>

          </Card>

          <Card className="p-6 border-emerald-200">

            <div className="flex items-center justify-between">

              <div>

                <p className="text-sm text-gray-600 mb-1">Rating</p>

                <p className="text-3xl font-bold text-emerald-600">4.8 ⭐</p>

              </div>

              <BarChart3 className="w-10 h-10 text-emerald-200" />

            </div>

          </Card>

        </div>



        {/* Productos Section */}

        <div className="space-y-6">

          <div className="flex justify-between items-center">

            <h2 className="text-2xl font-bold text-gray-900">Mis Productos</h2>

            <Button onClick={() => setShowForm(!showForm)} className="gap-2 bg-emerald-600 hover:bg-emerald-700">

              <Plus className="w-4 h-4" />

              Nuevo Producto

            </Button>

          </div>



          {/* Add Product Form */}

          {showForm && (

            <Card className="p-6 border-emerald-200 bg-white">

              <form onSubmit={handleAddProduct} className="space-y-4">

                <div className="grid grid-cols-2 gap-4">

                  <div>

                    <label className="block text-sm font-medium text-gray-700 mb-2">Nombre</label>

                    <Input

                      value={formData.nombre}

                      onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}

                      placeholder="Ej: Tomates frescos"

                      required

                    />

                  </div>

                  <div>

                    <label className="block text-sm font-medium text-gray-700 mb-2">Precio por Tonelada</label>

                    <Input

                      type="number"

                      step="0.01"

                      value={formData.precioTonelada}

                      onChange={(e) => setFormData({ ...formData, precioTonelada: Number(e.target.value) })}

                      placeholder="0.00"

                      required

                    />

                  </div>

                  <div>

                    <label className="block text-sm font-medium text-gray-700 mb-2">Stock (toneladas)</label>

                    <Input

                      type="number"

                      value={formData.stockToneladas}

                      onChange={(e) => setFormData({ ...formData, stockToneladas: Number(e.target.value) })}

                      placeholder="0"

                      required

                    />

                  </div>

                  <div>

                    <label className="block text-sm font-medium text-gray-700 mb-2">Descripción</label>

                    <Input

                      value={formData.descripcion}

                      onChange={(e) => setFormData({ ...formData, descripcion: e.target.value })}

                      placeholder="Describe tu producto"

                    />

                  </div>

                </div>

                <div className="flex gap-3 justify-end">

                  <Button variant="outline" onClick={() => setShowForm(false)}>

                    Cancelar

                  </Button>

                  <Button type="submit" className="bg-emerald-600 hover:bg-emerald-700">

                    Guardar Producto

                  </Button>

                </div>

              </form>

            </Card>

          )}



          {/* Products List */}

          <div className="grid gap-4">

            {farmerProducts.map((product) => (

              <Card key={product.id} className="p-4 border-emerald-200 hover:border-emerald-300 transition-colors">

                <div className="flex items-center gap-4">

                  <img

                    src={product.imagen || "/placeholder.svg"}

                    alt={product.nombre}

                    className="w-20 h-20 rounded-lg object-cover"

                  />

                  <div className="flex-1">

                    <h3 className="font-semibold text-gray-900">{product.nombre}</h3>

                    <p className="text-sm text-gray-600 mb-2">{product.descripcion}</p>

                    <div className="flex gap-6 text-sm">

                      <span className="text-emerald-600 font-semibold">S/ {product.precioTonelada.toFixed(2)}</span>

                      <span className="text-gray-600">Stock: {product.stockToneladas} toneladas</span>

                    </div>

                  </div>

                  <div className="flex gap-2">

                    <Button variant="outline" size="sm" className="gap-1 bg-transparent">

                      <Edit className="w-4 h-4" />

                      Editar

                    </Button>

                    <Button

                      variant="outline"

                      size="sm"

                      className="gap-1 text-red-600 hover:text-red-700 bg-transparent"

                    >

                      <Trash2 className="w-4 h-4" />

                      Eliminar

                    </Button>

                  </div>

                </div>

              </Card>

            ))}

          </div>

        </div>



        {/* Chat Section */}

        {user && (

          <div className="mt-12">

            <Card className="p-6">

              <h2 className="text-2xl font-bold mb-4">Tus Chats</h2>

              <div className="flex flex-wrap gap-4 mb-4">

                {mockClient && (

                  <Button onClick={() => setActiveChatRecipient(activeChatRecipient === mockClient.id ? null : mockClient.id)}>

                    <MessageSquare className="w-4 h-4 mr-2" />

                    Chat con Cliente ({mockClient.nombre})

                  </Button>

                )}

                {mockConductor && (

                  <Button onClick={() => setActiveChatRecipient(activeChatRecipient === mockConductor.id ? null : mockConductor.id)}>

                    <MessageSquare className="w-4 h-4 mr-2" />

                    Chat con Conductor ({mockConductor.nombre})

                  </Button>

                )}

              </div>



              {activeChatRecipient === mockClient?.id && mockClient && (

                <div className="h-96">

                  <ChatWindow

                    participant1Id={user.id}

                    participant1Name={user.nombre}

                    participant2Id={mockClient.id}

                    participant2Name={mockClient.nombre}

                  />

                </div>

              )}



              {activeChatRecipient === mockConductor?.id && mockConductor && (

                <div className="h-96">

                  <ChatWindow

                    participant1Id={user.id}

                    participant1Name={user.nombre}

                    participant2Id={mockConductor.id}

                    participant2Name={mockConductor.nombre}

                  />

                </div>

              )}

            </Card>

          </div>

        )}

      </div>

    </div>

  )

}
