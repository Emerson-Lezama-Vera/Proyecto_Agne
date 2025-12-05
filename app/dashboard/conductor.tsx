"use client"

import { useState } from "react"
import Navbar from "@/components/Navbar"
import { useData } from "@/contexts/DataContext"
import { useAuth } from "@/contexts/AuthContext"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Truck, MapPin, Package, Clock, CheckCircle, MessageSquare } from "lucide-react"
import { format } from "date-fns"
import { es } from "date-fns/locale"
import ChatWindow from "@/components/ChatWindow"
import { MOCK_USERS } from "@/lib/mock-data"


export default function ConductorDashboard() {
  const { user } = useAuth()
  const { ordenes, actualizarOrden, agregarDeliveryStep, obtenerDeliveryStepsPorOrden } = useData()
  const [selectedOrder, setSelectedOrder] = useState<string | null>(null)
  const [activeChatOrder, setActiveChatOrder] = useState<string | null>(null) // State to manage which order's chat is active

  const misOrdenes = ordenes.filter((o) => o.conductoraId === user?.id)

  const actualizarEstadoEntrega = (ordenId: string, nuevoEstado: string) => {
    actualizarOrden(ordenId, { estado: nuevoEstado as any })

    const step = {
      id: `step-${Date.now()}`,
      ordenId,
      step: nuevoEstado as any,
      descripcion: `Actualizado a: ${nuevoEstado}`,
      timestamp: new Date().toISOString(),
      ubicacion: "Lima, Perú",
    }
    agregarDeliveryStep(step)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Dashboard Conductor</h1>
          <p className="text-gray-600">Bienvenido {user?.nombre} - Gestiona tus entregas</p>
        </div>

        {/* Estadísticas */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Entregas Pendientes</p>
                <p className="text-2xl font-bold">{misOrdenes.filter((o) => o.estado !== "ENTREGADA").length}</p>
              </div>
              <Package className="w-8 h-8 text-emerald-600" />
            </div>
          </Card>

          <Card className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">En Tránsito</p>
                <p className="text-2xl font-bold">{misOrdenes.filter((o) => o.estado === "EN_TRANSITO").length}</p>
              </div>
              <Truck className="w-8 h-8 text-blue-600" />
            </div>
          </Card>

          <Card className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Entregadas</p>
                <p className="text-2xl font-bold">{misOrdenes.filter((o) => o.estado === "ENTREGADA").length}</p>
              </div>
              <MapPin className="w-8 h-8 text-green-600" />
            </div>
          </Card>

          <Card className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Total Toneladas</p>
                <p className="text-2xl font-bold">{misOrdenes.reduce((sum, o) => sum + o.totalToneladas, 0)}</p>
              </div>
              <Clock className="w-8 h-8 text-orange-600" />
            </div>
          </Card>
        </div>

        {/* Órdenes */}
        <Card className="p-6">
          <h2 className="text-2xl font-bold mb-6">Mis Entregas</h2>

          {misOrdenes.length === 0 ? (
            <p className="text-gray-500 text-center py-8">No tienes entregas asignadas</p>
          ) : (
            <div className="space-y-4">
              {misOrdenes.map((orden) => {
                const client = MOCK_USERS.find(u => u.id === orden.clienteId)
                const farmer = MOCK_USERS.find(u => u.id === orden.agricultorId)

                return (
                  <div key={orden.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <p className="font-semibold text-gray-900">Orden #{orden.id}</p>
                        <p className="text-sm text-gray-600">{orden.direccion}</p>
                        <p className="text-sm text-gray-600">
                          Cantidad: <span className="font-semibold">{orden.totalToneladas} toneladas</span>
                        </p>
                      </div>
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          orden.estado === "ENTREGADA"
                            ? "bg-green-100 text-green-800"
                            : orden.estado === "EN_TRANSITO"
                              ? "bg-blue-100 text-blue-800"
                              : "bg-yellow-100 text-yellow-800"
                        }`}
                      >
                        {orden.estado}
                      </span>
                    </div>

                    {selectedOrder === orden.id && (
                      <div className="mt-4 space-y-3">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Actualizar Estado:</label>
                          <div className="flex gap-2 flex-wrap">
                            {["EMPACADA", "EN_TRANSITO", "EN_DISTRIBUCION", "ENTREGADA"].map((estado) => (
                              <Button
                                key={estado}
                                onClick={() => actualizarEstadoEntrega(orden.id, estado)}
                                className={`text-xs ${
                                  orden.estado === estado
                                    ? "bg-emerald-600 text-white"
                                    : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                                }`}
                              >
                                {estado}
                              </Button>
                            ))}
                          </div>
                        </div>

                        {/* Delivery Timeline */}
                        <div className="mt-6">
                          <h3 className="font-semibold text-gray-800 mb-3">Historial de Entrega</h3>
                          <div className="relative pl-2">
                            {obtenerDeliveryStepsPorOrden(orden.id)
                              .sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime())
                              .map((step, index) => (
                                <div key={step.id} className="mb-4 flex items-start">
                                  <div className="flex flex-col items-center mr-4">
                                    <div className="w-3 h-3 rounded-full bg-emerald-500 z-10"></div>
                                    {index < obtenerDeliveryStepsPorOrden(orden.id).length - 1 && (
                                      <div className="w-px h-full bg-gray-300 mt-2"></div>
                                    )}
                                  </div>
                                  <div>
                                    <p className="font-medium text-gray-700">{step.descripcion}</p>
                                    <p className="text-xs text-gray-500">
                                      {format(new Date(step.timestamp), "PPP p", { locale: es })}
                                    </p>
                                  </div>
                                </div>
                              ))}
                          </div>
                        </div>
                        
                        {/* Chat with Client/Farmer */}
                        {user && (
                          <div className="mt-6">
                            <h3 className="font-semibold text-gray-800 mb-3">Chats de la Orden</h3>
                            <div className="flex gap-4">
                              {client && (
                                <Button onClick={() => setActiveChatOrder(activeChatOrder === `client-${orden.id}` ? null : `client-${orden.id}`)}>
                                  <MessageSquare className="w-4 h-4 mr-2" />
                                  Chat con Cliente ({client.nombre})
                                </Button>
                              )}
                              {farmer && (
                                <Button onClick={() => setActiveChatOrder(activeChatOrder === `farmer-${orden.id}` ? null : `farmer-${orden.id}`)}>
                                  <MessageSquare className="w-4 h-4 mr-2" />
                                  Chat con Agricultor ({farmer.nombre})
                                </Button>
                              )}
                            </div>

                            {activeChatOrder === `client-${orden.id}` && client && (
                                <div className="mt-4 h-96">
                                    <ChatWindow
                                        ordenId={orden.id}
                                        participant1Id={user.id}
                                        participant1Name={user.nombre}
                                        participant2Id={client.id}
                                        participant2Name={client.nombre}
                                    />
                                </div>
                            )}

                            {activeChatOrder === `farmer-${orden.id}` && farmer && (
                                <div className="mt-4 h-96">
                                    <ChatWindow
                                        ordenId={orden.id}
                                        participant1Id={user.id}
                                        participant1Name={user.nombre}
                                        participant2Id={farmer.id}
                                        participant2Name={farmer.nombre}
                                    />
                                </div>
                            )}
                          </div>
                        )}
                      </div>
                    )}

                    <button
                      onClick={() => setSelectedOrder(selectedOrder === orden.id ? null : orden.id)}
                      className="mt-4 text-sm text-emerald-600 hover:text-emerald-700 font-medium"
                    >
                      {selectedOrder === orden.id ? "Cerrar" : "Ver Detalle / Actualizar Estado"}
                    </button>
                  </div>
                )
              })}
            </div>
          )}
        </Card>
      </div>
    </div>
  )
}
