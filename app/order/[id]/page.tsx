"use client"

import { useParams } from "next/navigation"
import { useData } from "@/contexts/DataContext"
import { useAuth } from "@/contexts/AuthContext"
import Navbar from "@/components/Navbar"
import { Card } from "@/components/ui/card"
import { Truck, MapPin, Package, Clock, CheckCircle, MessageSquare } from "lucide-react"
import { format } from "date-fns"
import { es } from "date-fns/locale"
import ChatWindow from "@/components/ChatWindow"
import { MOCK_USERS } from "@/lib/mock-data"
import { useState } from "react"
import { Button } from "@/components/ui/button"


export default function OrderStatusPage() {
  const params = useParams()
  const { id: orderId } = params
  const { user } = useAuth()
  const { ordenes, obtenerDeliveryStepsPorOrden } = useData()
  const [activeChat, setActiveChat] = useState<"farmer" | "driver" | null>(null)

  const order = ordenes.find((o) => o.id === orderId)
  const deliverySteps = order ? obtenerDeliveryStepsPorOrden(order.id) : []

  if (!order) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="max-w-4xl mx-auto px-4 py-8 text-center">
          <h1 className="text-2xl font-bold">Orden no encontrada</h1>
        </div>
      </div>
    )
  }

  const farmer = MOCK_USERS.find(u => u.id === order.agricultorId)
  const driver = MOCK_USERS.find(u => u.rol === 'CONDUCTOR' && u.id === order.conductoraId)


  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Estado de tu Orden</h1>
          <p className="text-gray-600">Orden ID: {order.id}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Timeline */}
          <Card className="p-6">
            <h2 className="text-2xl font-bold mb-6">Línea de Tiempo de Entrega</h2>
            <div className="relative pl-2">
              {deliverySteps
                .sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime())
                .map((step, index) => (
                  <div key={step.id} className="mb-6 flex items-start">
                    <div className="flex flex-col items-center mr-4">
                      <div className="w-4 h-4 rounded-full bg-emerald-500 z-10"></div>
                      {index < deliverySteps.length - 1 && (
                        <div className="w-px h-full bg-gray-300 mt-2"></div>
                      )}
                    </div>
                    <div>
                      <p className="font-semibold text-gray-800">{step.step}</p>
                      <p className="text-sm text-gray-600">{step.descripcion}</p>
                      <p className="text-xs text-gray-500 mt-1">
                        {format(new Date(step.timestamp), "PPP p", { locale: es })}
                      </p>
                    </div>
                  </div>
                ))}
                {deliverySteps.length === 0 && <p>La orden ha sido recibida. Esperando confirmación.</p>}
            </div>
          </Card>

          {/* Order Details & Chat */}
          <div className="space-y-8">
            <Card className="p-6">
                <h2 className="text-2xl font-bold mb-4">Resumen del Pedido</h2>
                {order.productos.map(p => (
                    <div key={p.productoId} className="flex justify-between items-center py-2 border-b">
                        <p>{p.productoId} (x{p.cantidad} ton.)</p>
                        <p className="font-semibold">S/ {(p.precioUnitario * p.cantidad).toFixed(2)}</p>
                    </div>
                ))}
                <div className="flex justify-between items-center pt-4 font-bold text-lg">
                    <p>Total</p>
                    <p>S/ {order.montoTotal.toFixed(2)}</p>
                </div>
            </Card>

            <Card className="p-6">
              <h2 className="text-2xl font-bold mb-4">¿Necesitas Ayuda?</h2>
              <div className="flex gap-4">
                {farmer && (
                  <Button onClick={() => setActiveChat(activeChat === 'farmer' ? null : 'farmer')} variant={activeChat === 'farmer' ? 'default' : 'outline'}>
                    <MessageSquare className="w-4 h-4 mr-2" />
                    Hablar con Agricultor
                  </Button>
                )}
                {driver && (
                  <Button onClick={() => setActiveChat(activeChat === 'driver' ? null : 'driver')} variant={activeChat === 'driver' ? 'default' : 'outline'}>
                    <MessageSquare className="w-4 h-4 mr-2" />
                    Hablar con Conductor
                  </Button>
                )}
                {!driver && <p className="text-sm text-gray-500">Un conductor será asignado pronto.</p>}
              </div>

              <div className="mt-4">
                {activeChat === 'farmer' && user && farmer && (
                  <div className="h-96">
                    <ChatWindow
                      ordenId={order.id}
                      participant1Id={user.id}
                      participant1Name={user.nombre}
                      participant2Id={farmer.id}
                      participant2Name={farmer.nombre}
                    />
                  </div>
                )}
                {activeChat === 'driver' && user && driver && (
                  <div className="h-96">
                    <ChatWindow
                      ordenId={order.id}
                      participant1Id={user.id}
                      participant1Name={user.nombre}
                      participant2Id={driver.id}
                      participant2Name={driver.nombre}
                    />
                  </div>
                )}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
