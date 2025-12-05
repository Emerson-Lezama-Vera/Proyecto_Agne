"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import Navbar from "@/components/Navbar"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { useCart } from "@/contexts/CartContext"
import { useData } from "@/contexts/DataContext"
import { useAuth } from "@/contexts/AuthContext"
import type { Orden, Transaccion } from "@/lib/types"
import PaymentModal from "@/components/PaymentModal"


export default function CartPage() {
  const router = useRouter()
  const { user } = useAuth()
  const { items: cartItems, total, clearCart } = useCart()
  const { crearOrden, crearTransaccion, obtenerConductoresDisponibles, actualizarConductor } = useData()
  const [isModalOpen, setIsModalOpen] = useState(false)

  useEffect(() => {
    if (!user) {
      router.push("/login")
    }
  }, [router, user])


  const handlePaymentSuccess = () => {
    if (!user || cartItems.length === 0) return

    // --- Driver Assignment Logic ---
    const availableDrivers = obtenerConductoresDisponibles()
    const assignedDriver = availableDrivers.length > 0 ? availableDrivers[0] : null
    // --- End Driver Assignment Logic ---

    const orderId = `order-${Date.now()}`
    const agricultorId = cartItems[0]?.agricultorId || "agr-1" 

    const newOrder: Orden = {
      id: orderId,
      clienteId: user.id,
      agricultorId: agricultorId,
      conductoraId: assignedDriver?.id, // Assign the driver's ID
      productos: cartItems.map((item) => ({
        productoId: item.id,
        cantidad: item.quantity,
        precioUnitario: item.price,
      })),
      totalToneladas: cartItems.reduce((sum, item) => sum + item.quantity, 0),
      montoTotal: total,
      direccion: "Dirección de ejemplo, Lima, Perú", 
      estado: "CONFIRMADA", // Set to CONFIRMADA as a driver is assigned
      fechaCreacion: new Date().toISOString(),
      paymentStatus: "PAGADO",
    }

    const newTransaction: Transaccion = {
      id: `trans-${Date.now()}`,
      ordenId: orderId,
      monto: total,
      tipo: "COMPRA",
      metodo: "TARJETA", // Simulated
      estado: "COMPLETADA",
      timestamp: new Date().toISOString(),
    }

    crearOrden(newOrder)
    crearTransaccion(newTransaction)
    
    // Update driver status if one was assigned
    if (assignedDriver) {
      actualizarConductor(assignedDriver.id, { estado: "OCUPADO" })
    }
    
    clearCart()

    router.push(`/order/${orderId}`) // Redirect to the new order status page
  }

  return (
    <>
      <PaymentModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onPaymentSuccess={handlePaymentSuccess}
      />
      <div className="min-h-screen bg-gray-50">
        <Navbar />

        <div className="max-w-4xl mx-auto px-4 py-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-8">Carrito de Compras</h1>

          {cartItems.length === 0 ? (
            <Card className="p-8 text-center">
              <p className="text-gray-500 mb-4">Tu carrito está vacío</p>
              <Button onClick={() => router.push("/dashboard")} className="bg-emerald-600">
                Volver a Productos
              </Button>
            </Card>
          ) : (
            <div className="space-y-4">
              {cartItems.map((item: any) => (
                <Card key={item.id} className="p-4 flex justify-between items-center">
                  <div>
                    <h3 className="font-semibold">{item.name}</h3>
                    <p className="text-gray-500">Cantidad: {item.quantity} toneladas</p>
                  </div>
                  <p className="font-bold text-emerald-600">S/ {(item.price * item.quantity).toFixed(2)}</p>
                </Card>
              ))}

              <Card className="p-6 bg-emerald-50 border-emerald-200">
                <div className="flex justify-between items-center mb-6">
                  <span className="text-xl font-bold">Total:</span>
                  <span className="text-2xl font-bold text-emerald-600">S/ {total.toFixed(2)}</span>
                </div>
                <Button onClick={() => setIsModalOpen(true)} className="w-full bg-emerald-600 hover:bg-emerald-700">
                  Completar Compra
                </Button>
              </Card>
            </div>
          )}
        </div>
      </div>
    </>
  )
}
