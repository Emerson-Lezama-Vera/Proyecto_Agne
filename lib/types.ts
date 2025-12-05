// Tipos TypeScript completos para el sistema

// Usuarios y Roles
export type UserRole = "ADMIN" | "AGRICULTOR" | "CLIENTE" | "CONDUCTOR"

export interface User {
  id: string
  email: string
  nombre: string
  apellido: string
  rol: UserRole
  password: string
  estado: "ACTIVO" | "INACTIVO" | "SUSPENDIDO"
  createdAt: string
}

// Productos en toneladas
export interface Producto {
  id: string
  nombre: string
  descripcion: string
  precioTonelada: number
  imagen: string
  agricultorId: string
  stockToneladas: number
  categoria: string
  unidadMinima: number // Toneladas mínimas por pedido
  createdAt: string
}

// Órdenes de compra
export type OrderStatus = "PENDIENTE" | "CONFIRMADA" | "EMPACADA" | "EN_TRANSITO" | "ENTREGADA" | "CANCELADA"

export interface Orden {
  id: string
  clienteId: string
  agricultorId: string
  conductoraId?: string
  productos: {
    productoId: string
    cantidad: number // en toneladas
    precioUnitario: number
  }[]
  totalToneladas: number
  montoTotal: number
  direccion: string
  estado: OrderStatus
  fechaCreacion: string
  fechaEntrega?: string
  paymentStatus: "PENDIENTE" | "PAGADO" | "REEMBOLSADO"
  metadata?: Record<string, any>
}

// Timeline de seguimiento
export interface DeliveryStep {
  id: string
  ordenId: string
  step: "CONFIRMADA" | "EMPACADA" | "EN_TRANSITO" | "EN_DISTRIBUCION" | "ENTREGADA"
  descripcion: string
  timestamp: string
  ubicacion?: string
  evidencia?: string // URL de foto/documento
}

// Chat
export interface ChatMessage {
  id: string
  ordenId?: string
  senderId: string
  senderName: string
  receiverId: string
  mensaje: string
  tipo: "TEXTO" | "IMAGEN" | "DOCUMENTO"
  timestamp: string
  leido: boolean
}

// Conductor
export interface Conductor {
  id: string
  nombre: string
  apellido: string
  email: string
  telefono: string
  vehiculo: {
    placa: string
    capacidad: number // en toneladas
    tipo: string
  }
  estado: "DISPONIBLE" | "EN_RUTA" | "OCUPADO" | "DESCANSO"
  calificacion: number
  ordenes: string[]
  createdAt: string
}

// Transacción de pago
export interface Transaccion {
  id: string
  ordenId: string
  monto: number
  tipo: "COMPRA" | "REEMBOLSO"
  metodo: "TARJETA" | "TRANSFERENCIA" | "EFECTIVO"
  estado: "PENDIENTE" | "PROCESANDO" | "COMPLETADA" | "FALLIDA"
  timestamp: string
  detalles?: Record<string, any>
}
