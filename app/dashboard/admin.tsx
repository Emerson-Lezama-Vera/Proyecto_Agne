"use client"

import Navbar from "@/components/Navbar"
import { Card } from "@/components/ui/card"
import { MOCK_USERS, MOCK_PRODUCTOS } from "@/lib/mock-data"
import { Users, ShoppingCart, Leaf, AlertCircle } from "lucide-react"
import { useData } from "@/contexts/DataContext"
import { useState, type FormEvent } from "react"
import type { Conductor } from "@/lib/types"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"


export default function AdminDashboard() {
  const { conductores, crearConductor, ordenes } = useData()
  const totalVentas = ordenes.reduce((sum, o) => sum + o.montoTotal, 0)
  const totalUsuarios = MOCK_USERS.length
  const totalProductos = MOCK_PRODUCTOS.length
  const totalAgricultores = MOCK_USERS.filter(user => user.rol === "AGRICULTOR").length

  const [nombre, setNombre] = useState("")
  const [apellido, setApellido] = useState("")
  const [email, setEmail] = useState("")
  const [telefono, setTelefono] = useState("")
  const [placa, setPlaca] = useState("")
  const [capacidad, setCapacidad] = useState(0)
  const [tipoVehiculo, setTipoVehiculo] = useState("")

  const handleCreateConductor = (e: FormEvent) => {
    e.preventDefault()

    const newConductor: Conductor = {
      id: `cond-${Date.now()}`,
      nombre,
      apellido,
      email,
      telefono,
      vehiculo: {
        placa,
        capacidad,
        tipo: tipoVehiculo,
      },
      estado: "DISPONIBLE",
      calificacion: 5.0, // Default rating
      ordenes: [],
      createdAt: new Date().toISOString(),
    }

    crearConductor(newConductor)

    // Clear form
    setNombre("")
    setApellido("")
    setEmail("")
    setTelefono("")
    setPlaca("")
    setCapacidad(0)
    setTipoVehiculo("")
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-emerald-50">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Panel Administrativo</h1>
          <p className="text-gray-600">Resumen general de la plataforma</p>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="p-6 border-emerald-200 hover:shadow-lg transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Ventas Totales</p>
                <p className="text-3xl font-bold text-emerald-600">S/ {totalVentas.toFixed(2)}</p>
              </div>
              <ShoppingCart className="w-10 h-10 text-emerald-200" />
            </div>
          </Card>

          <Card className="p-6 border-blue-200 hover:shadow-lg transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Usuarios</p>
                <p className="text-3xl font-bold text-blue-600">{totalUsuarios}</p>
              </div>
              <Users className="w-10 h-10 text-blue-200" />
            </div>
          </Card>

          <Card className="p-6 border-amber-200 hover:shadow-lg transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Productos</p>
                <p className="text-3xl font-bold text-amber-600">{totalProductos}</p>
              </div>
              <ShoppingCart className="w-10 h-10 text-amber-200" />
            </div>
          </Card>

          <Card className="p-6 border-green-200 hover:shadow-lg transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Agricultores</p>
                <p className="text-3xl font-bold text-green-600">{totalAgricultores}</p>
              </div>
              <Leaf className="w-10 h-10 text-green-200" />
            </div>
          </Card>
        </div>

        {/* Tables Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Usuarios */}
          <Card className="p-6 border-emerald-200">
            <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
              <Users className="w-5 h-5 text-emerald-600" />
              Usuarios Registrados
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-2 font-semibold text-gray-700">Email</th>
                    <th className="text-left py-2 font-semibold text-gray-700">Rol</th>
                  </tr>
                </thead>
                <tbody>
                  {MOCK_USERS.map((user) => (
                    <tr key={user.id} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-2 text-gray-900">{user.email}</td>
                      <td className="py-2">
                        <span
                          className={`px-2 py-1 rounded text-xs font-semibold ${
                            user.rol === "ADMIN"
                              ? "bg-red-100 text-red-700"
                              : user.rol === "AGRICULTOR"
                                ? "bg-green-100 text-green-700"
                                : "bg-blue-100 text-blue-700"
                          }`}
                        >
                          {user.rol}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>

          {/* Productos */}
          <Card className="p-6 border-emerald-200">
            <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
              <Leaf className="w-5 h-5 text-emerald-600" />
              Productos en Catálogo
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-2 font-semibold text-gray-700">Producto</th>
                    <th className="text-left py-2 font-semibold text-gray-700">Precio</th>
                    <th className="text-left py-2 font-semibold text-gray-700">Stock</th>
                  </tr>
                </thead>
                <tbody>
                  {MOCK_PRODUCTOS.slice(0, 5).map((product) => (
                    <tr key={product.id} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-2 text-gray-900 font-medium">{product.nombre}</td>
                      <td className="py-2 text-emerald-600">S/ {product.precioTonelada.toFixed(2)}</td>
                      <td className="py-2">
                        <span
                          className={`px-2 py-1 rounded text-xs font-semibold ${
                            product.stockToneladas > 20
                              ? "bg-green-100 text-green-700"
                              : product.stockToneladas > 5
                                ? "bg-yellow-100 text-yellow-700"
                                : "bg-red-100 text-red-700"
                          }`}
                        >
                          {product.stockToneladas}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>

          {/* Conductores */}
          <Card className="p-6 border-blue-200">
            <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
              <Users className="w-5 h-5 text-blue-600" /> {/* Reusing Users icon for now */}
              Conductores Registrados
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-2 font-semibold text-gray-700">Nombre</th>
                    <th className="text-left py-2 font-semibold text-gray-700">Email</th>
                    <th className="text-left py-2 font-semibold text-gray-700">Vehículo</th>
                    <th className="text-left py-2 font-semibold text-gray-700">Estado</th>
                    <th className="text-left py-2 font-semibold text-gray-700">Calificación</th>
                  </tr>
                </thead>
                <tbody>
                  {conductores.map((conductor) => (
                    <tr key={conductor.id} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-2 text-gray-900 font-medium">{conductor.nombre} {conductor.apellido}</td>
                      <td className="py-2">{conductor.email}</td>
                      <td className="py-2">{conductor.vehiculo.tipo} ({conductor.vehiculo.placa})</td>
                      <td className="py-2">
                        <span
                          className={`px-2 py-1 rounded text-xs font-semibold ${
                            conductor.estado === "DISPONIBLE"
                              ? "bg-green-100 text-green-700"
                              : conductor.estado === "EN_RUTA"
                                ? "bg-yellow-100 text-yellow-700"
                                : "bg-red-100 text-red-700"
                          }`}
                        >
                          {conductor.estado}
                        </span>
                      </td>
                      <td className="py-2">{conductor.calificacion}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>

          {/* Formulario para nuevo Conductor */}
          <Card className="p-6 border-purple-200">
            <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
              <Users className="w-5 h-5 text-purple-600" /> {/* Reusing Users icon */}
              Registrar Nuevo Conductor
            </h2>
            <form onSubmit={handleCreateConductor} className="space-y-4">
              <div>
                <Label htmlFor="nombre">Nombre</Label>
                <Input
                  id="nombre"
                  type="text"
                  value={nombre}
                  onChange={(e) => setNombre(e.target.value)}
                  required
                />
              </div>
              <div>
                <Label htmlFor="apellido">Apellido</Label>
                <Input
                  id="apellido"
                  type="text"
                  value={apellido}
                  onChange={(e) => setApellido(e.target.value)}
                  required
                />
              </div>
              <div>
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              <div>
                <Label htmlFor="telefono">Teléfono</Label>
                <Input
                  id="telefono"
                  type="text"
                  value={telefono}
                  onChange={(e) => setTelefono(e.target.value)}
                  required
                />
              </div>
              <div>
                <Label htmlFor="placa">Placa del Vehículo</Label>
                <Input
                  id="placa"
                  type="text"
                  value={placa}
                  onChange={(e) => setPlaca(e.target.value)}
                  required
                />
              </div>
              <div>
                <Label htmlFor="capacidad">Capacidad del Vehículo (toneladas)</Label>
                <Input
                  id="capacidad"
                  type="number"
                  value={capacidad}
                  onChange={(e) => setCapacidad(Number(e.target.value))}
                  required
                />
              </div>
              <div>
                <Label htmlFor="tipoVehiculo">Tipo de Vehículo</Label>
                <Input
                  id="tipoVehiculo"
                  type="text"
                  value={tipoVehiculo}
                  onChange={(e) => setTipoVehiculo(e.target.value)}
                  required
                />
              </div>
              <Button type="submit">Registrar Conductor</Button>
            </form>
          </Card>
        </div>

        {/* Alerts */}
        <Card className="mt-8 p-6 border-amber-200 bg-amber-50">
          <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
            <AlertCircle className="w-5 h-5 text-amber-600" />
            Alertas del Sistema
          </h2>
          <div className="space-y-2 text-sm text-gray-700">
            <p>✓ Todos los usuarios activos</p>
            <p>✓ Plataforma funcionando normalmente</p>
            <p>⚠ 2 productos con stock bajo</p>
          </div>
        </Card>
      </div>
    </div>
  )
}

