"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import Navbar from "@/components/Navbar"
import { Card } from "@/components/ui/card"
import { useAuth } from "@/contexts/AuthContext"

export default function ProfilePage() {
  const router = useRouter()
  const { user, loading } = useAuth()

  useEffect(() => {
    if (!loading && !user) {
      router.push("/login")
    }
  }, [user, loading, router])

  if (loading) return <div>Cargando...</div>
  if (!user) return null

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-2xl mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">Mi Perfil</h1>

        <Card className="p-8 border-emerald-200">
          <div className="space-y-6">
            <div>
              <label className="text-sm font-medium text-gray-600">Nombre</label>
              <p className="text-lg text-gray-900 mt-1">
                {user.nombre} {user.apellido}
              </p>
            </div>

            <div>
              <label className="text-sm font-medium text-gray-600">Email</label>
              <p className="text-lg text-gray-900 mt-1">{user.email}</p>
            </div>

            <div>
              <label className="text-sm font-medium text-gray-600">Rol</label>
              <p className="text-lg text-gray-900 mt-1">{user.rol}</p>
            </div>

            {user.es_agricultor && (
              <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-lg">
                <p className="text-emerald-900 font-medium">Eres un agricultor verificado</p>
              </div>
            )}
          </div>
        </Card>
      </div>
    </div>
  )
}
