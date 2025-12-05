"use client"

import type React from "react"
import { createContext, useContext, useState, useCallback } from "react"
import type { Producto, Orden, Conductor, ChatMessage, Transaccion, DeliveryStep } from "@/lib/types"
import {
  MOCK_PRODUCTOS,
  MOCK_ORDENES,
  MOCK_CONDUCTORES,
  MOCK_CHATS,
  MOCK_TRANSACCIONES,
  MOCK_DELIVERY_STEPS,
} from "@/lib/mock-data"

interface DataContextType {
  // Productos
  productos: Producto[]
  agregarProducto: (producto: Producto) => void
  actualizarProducto: (id: string, producto: Partial<Producto>) => void
  eliminarProducto: (id: string) => void

  // Órdenes
  ordenes: Orden[]
  crearOrden: (orden: Orden) => void
  actualizarOrden: (id: string, changes: Partial<Orden>) => void
  obtenerOrdenesPorCliente: (clienteId: string) => Orden[]
  obtenerOrdenesPorAgricultor: (agricultorId: string) => Orden[]
  obtenerOrdenesPorConductor: (conductoraId: string) => Orden[]

  // Conductores
  conductores: Conductor[]
  crearConductor: (conductor: Conductor) => void
  actualizarConductor: (id: string, changes: Partial<Conductor>) => void
  obtenerConductoresDisponibles: () => Conductor[]

  // Chat
  mensajes: ChatMessage[]
  enviarMensaje: (mensaje: ChatMessage) => void
  obtenerMensajesPorOrden: (ordenId: string) => ChatMessage[]
  obtenerConversacion: (usuario1Id: string, usuario2Id: string) => ChatMessage[]

  // Entregas
  deliverySteps: DeliveryStep[]
  agregarDeliveryStep: (step: DeliveryStep) => void
  obtenerDeliveryStepsPorOrden: (ordenId: string) => DeliveryStep[]

  // Transacciones
  transacciones: Transaccion[]
  crearTransaccion: (transaccion: Transaccion) => void
  obtenerTransaccionesPorOrden: (ordenId: string) => Transaccion[]
}

const DataContext = createContext<DataContextType | undefined>(undefined)

export const DataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [productos, setProductos] = useState<Producto[]>(MOCK_PRODUCTOS)
  const [ordenes, setOrdenes] = useState<Orden[]>(MOCK_ORDENES)
  const [conductores, setConductores] = useState<Conductor[]>(MOCK_CONDUCTORES)
  const [mensajes, setMensajes] = useState<ChatMessage[]>(MOCK_CHATS)
  const [deliverySteps, setDeliverySteps] = useState<DeliveryStep[]>(MOCK_DELIVERY_STEPS)
  const [transacciones, setTransacciones] = useState<Transaccion[]>(MOCK_TRANSACCIONES)

  // Productos
  const agregarProducto = useCallback(
    (producto: Producto) => {
      setProductos((prev) => [...prev, producto])
      localStorage.setItem("productos", JSON.stringify([...productos, producto]))
    },
    [productos],
  )

  const actualizarProducto = useCallback((id: string, changes: Partial<Producto>) => {
    setProductos((prev) => prev.map((p) => (p.id === id ? { ...p, ...changes } : p)))
  }, [])

  const eliminarProducto = useCallback((id: string) => {
    setProductos((prev) => prev.filter((p) => p.id !== id))
  }, [])

  // Órdenes
  const crearOrden = useCallback((orden: Orden) => {
    setOrdenes((prev) => [...prev, orden])
  }, [])

  const actualizarOrden = useCallback((id: string, changes: Partial<Orden>) => {
    setOrdenes((prev) => prev.map((o) => (o.id === id ? { ...o, ...changes } : o)))
  }, [])

  const obtenerOrdenesPorCliente = useCallback(
    (clienteId: string) => ordenes.filter((o) => o.clienteId === clienteId),
    [ordenes],
  )

  const obtenerOrdenesPorAgricultor = useCallback(
    (agricultorId: string) => ordenes.filter((o) => o.agricultorId === agricultorId),
    [ordenes],
  )

  const obtenerOrdenesPorConductor = useCallback(
    (conductoraId: string) => ordenes.filter((o) => o.conductoraId === conductoraId),
    [ordenes],
  )

  // Conductores
  const crearConductor = useCallback((conductor: Conductor) => {
    setConductores((prev) => [...prev, conductor])
  }, [])

  const actualizarConductor = useCallback((id: string, changes: Partial<Conductor>) => {
    setConductores((prev) => prev.map((c) => (c.id === id ? { ...c, ...changes } : c)))
  }, [])

  const obtenerConductoresDisponibles = useCallback(
    () => conductores.filter((c) => c.estado === "DISPONIBLE"),
    [conductores],
  )

  // Chat
  const enviarMensaje = useCallback((mensaje: ChatMessage) => {
    setMensajes((prev) => [...prev, mensaje])
  }, [])

  const obtenerMensajesPorOrden = useCallback(
    (ordenId: string) => mensajes.filter((m) => m.ordenId === ordenId),
    [mensajes],
  )

  const obtenerConversacion = useCallback(
    (usuario1Id: string, usuario2Id: string) =>
      mensajes.filter(
        (m) =>
          (m.senderId === usuario1Id && m.receiverId === usuario2Id) ||
          (m.senderId === usuario2Id && m.receiverId === usuario1Id),
      ),
    [mensajes],
  )

  // Entregas
  const agregarDeliveryStep = useCallback((step: DeliveryStep) => {
    setDeliverySteps((prev) => [...prev, step])
  }, [])

  const obtenerDeliveryStepsPorOrden = useCallback(
    (ordenId: string) => deliverySteps.filter((d) => d.ordenId === ordenId),
    [deliverySteps],
  )

  // Transacciones
  const crearTransaccion = useCallback((transaccion: Transaccion) => {
    setTransacciones((prev) => [...prev, transaccion])
  }, [])

  const obtenerTransaccionesPorOrden = useCallback(
    (ordenId: string) => transacciones.filter((t) => t.ordenId === ordenId),
    [transacciones],
  )

  return (
    <DataContext.Provider
      value={{
        productos,
        agregarProducto,
        actualizarProducto,
        eliminarProducto,
        ordenes,
        crearOrden,
        actualizarOrden,
        obtenerOrdenesPorCliente,
        obtenerOrdenesPorAgricultor,
        obtenerOrdenesPorConductor,
        conductores,
        crearConductor,
        actualizarConductor,
        obtenerConductoresDisponibles,
        mensajes,
        enviarMensaje,
        obtenerMensajesPorOrden,
        obtenerConversacion,
        deliverySteps,
        agregarDeliveryStep,
        obtenerDeliveryStepsPorOrden,
        transacciones,
        crearTransaccion,
        obtenerTransaccionesPorOrden,
      }}
    >
      {children}
    </DataContext.Provider>
  )
}

export const useData = () => {
  const context = useContext(DataContext)
  if (!context) throw new Error("useData must be used within DataProvider")
  return context
}
