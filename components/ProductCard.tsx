"use client"

import type React from "react"

import Link from "next/link"
import { Plus, MapPin } from "lucide-react"
import { useCart } from "@/contexts/CartContext"

interface ProductCardProps {
  product: {
    id: string
    name: string
    price: number
    image: string
    farmer?: string
    description?: string
    agricultorId: string // Add agricultorId to the interface
  }
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart()

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault()
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      agricultorId: product.agricultorId, // Pass agricultorId
    })
  }

  return (
    <Link href={`/product/${product.id}`}>
      <div className="group h-full bg-white rounded-2xl border border-emerald-200 overflow-hidden hover:shadow-lg hover:shadow-emerald-100 transition-all duration-300 hover:-translate-y-1 flex flex-col">
        {/* Image */}
        <div className="relative h-56 overflow-hidden bg-gray-100">
          <img
            src={product.image || "/placeholder.svg"}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
          />
          {product.farmer && (
            <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-lg text-xs font-semibold text-emerald-900 flex items-center gap-1">
              <MapPin className="w-3 h-3" />
              {product.farmer}
            </div>
          )}

          {/* Add to Cart Button */}
          <button
            onClick={handleAddToCart}
            className="absolute -top-10 right-3 group-hover:top-3 bg-emerald-600 hover:bg-emerald-700 text-white p-2 rounded-full shadow-lg transition-all duration-300"
          >
            <Plus className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-4 flex-1 flex flex-col">
          <h3 className="font-semibold text-gray-900 group-hover:text-emerald-600 transition-colors mb-1 line-clamp-2">
            {product.name}
          </h3>
          <p className="text-xs text-gray-500 mb-4 line-clamp-2 flex-1">
            {product.description || "Producto fresco del campo"}
          </p>

          {/* Price */}
          <div className="pt-3 border-t border-emerald-200">
            <p className="text-xs uppercase text-gray-500 font-semibold mb-1">Precio</p>
            <p className="text-lg font-bold text-emerald-600">S/ {Number(product.price).toFixed(2)}</p>
          </div>
        </div>
      </div>
    </Link>
  )
}
