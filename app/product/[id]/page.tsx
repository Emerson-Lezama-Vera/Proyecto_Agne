"use client"

import { useEffect, useState } from "react"
import { useRouter, useParams } from "next/navigation"
import Navbar from "@/components/Navbar"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { useCart } from "@/contexts/CartContext"
import { Minus, Plus } from "lucide-react"

export default function ProductDetailPage() {
  const router = useRouter()
  const params = useParams()
  const { addToCart } = useCart()
  const [product, setProduct] = useState<any>(null)
  const [quantity, setQuantity] = useState(1)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const token = localStorage.getItem("token")
    if (!token) {
      router.push("/login")
      return
    }

    const fetchProduct = async () => {
      try {
        const response = await fetch(`/api/products/${params.id}`, {
          headers: { Authorization: `Bearer ${token}` },
        })
        if (response.ok) {
          const data = await response.json()
          setProduct(data)
        }
      } catch (error) {
        console.error("Error fetching product:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchProduct()
  }, [params.id, router])

  if (loading)
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
      </div>
    )
  if (!product)
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
      </div>
    )

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product)
    }
    router.push("/cart")
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Image */}
          <div className="bg-white rounded-2xl border border-emerald-200 overflow-hidden">
            <img src={product.image || "/placeholder.svg"} alt={product.name} className="w-full h-96 object-cover" />
          </div>

          {/* Details */}
          <Card className="p-8 border-emerald-200">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">{product.name}</h1>
            {product.farmer && <p className="text-gray-600 mb-4">Del agricultor: {product.farmer}</p>}

            <div className="mb-6 p-4 bg-emerald-50 border border-emerald-200 rounded-lg">
              <p className="text-3xl font-bold text-emerald-600">${Number(product.price).toFixed(2)}</p>
            </div>

            {product.description && (
              <div className="mb-6">
                <h3 className="font-semibold text-gray-900 mb-2">Descripción</h3>
                <p className="text-gray-600">{product.description}</p>
              </div>
            )}

            {/* Quantity Selector */}
            <div className="mb-8">
              <label className="text-sm font-medium text-gray-600 mb-2 block">Cantidad</label>
              <div className="flex items-center border border-emerald-200 rounded-lg w-fit">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="p-2 hover:bg-gray-100">
                  <Minus className="w-4 h-4" />
                </button>
                <span className="px-4 font-semibold">{quantity}</span>
                <button onClick={() => setQuantity(quantity + 1)} className="p-2 hover:bg-gray-100">
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="space-y-3">
              <Button onClick={handleAddToCart} className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-6">
                Añadir al Carrito
              </Button>
              <Button variant="outline" onClick={() => router.back()} className="w-full border-emerald-200">
                Volver
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
