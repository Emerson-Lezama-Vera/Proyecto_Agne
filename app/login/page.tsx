"use client"

import type React from "react"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/contexts/AuthContext"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { AlertCircle, Info } from "lucide-react"

export default function LoginPage() {
  const router = useRouter()
  const { login, loading } = useAuth()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    try {
      await login(email, password)
      router.push("/dashboard")
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error al iniciar sesión")
    }
  }

  const fillCredentials = (role: "ADMIN" | "AGRICULTOR" | "CLIENTE" | "CONDUCTOR") => {
    const credentials = {
      ADMIN: { email: "admin@gea.com", password: "admin123" },
      AGRICULTOR: { email: "agricultor1@gea.com", password: "agricultor123" },
      CLIENTE: { email: "cliente@gea.com", password: "cliente123" },
      CONDUCTOR: { email: "pedro.conductor@gea.com", password: "conductor123" },
    }
    const creds = credentials[role]
    setEmail(creds.email)
    setPassword(creds.password)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-blue-50 flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-md space-y-6">
        <Card className="p-8 border-emerald-200">
          <h1 className="text-3xl font-bold text-emerald-900 mb-2 text-center">Iniciar Sesión</h1>
          <p className="text-center text-gray-600 text-sm mb-6">GEA Marketplace - Sistema Agrícola</p>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
              <Input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="tu@email.com"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Contraseña</label>
              <Input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
              />
            </div>

            {error && (
              <div className="p-3 bg-red-50 border border-red-200 text-red-700 rounded-lg text-sm flex gap-2">
                <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                {error}
              </div>
            )}

            <Button type="submit" disabled={loading} className="w-full bg-emerald-600 hover:bg-emerald-700 text-white">
              {loading ? "Iniciando..." : "Iniciar Sesión"}
            </Button>
          </form>
        </Card>

        {/* Credenciales de prueba */}
        <Card className="p-4 border-blue-200 bg-blue-50">
          <div className="flex gap-2 mb-3">
            <Info className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
            <p className="text-sm font-medium text-blue-900">Credenciales de Prueba (4 roles):</p>
          </div>
          <div className="space-y-2">
            <button
              type="button"
              onClick={() => fillCredentials("ADMIN")}
              className="w-full p-2 text-left text-xs bg-white border border-blue-200 rounded hover:bg-blue-50 transition-colors"
            >
              <span className="font-semibold text-blue-900">Admin:</span>{" "}
              <span className="text-blue-700">admin@gea.com / admin123</span>
            </button>
            <button
              type="button"
              onClick={() => fillCredentials("AGRICULTOR")}
              className="w-full p-2 text-left text-xs bg-white border border-blue-200 rounded hover:bg-blue-50 transition-colors"
            >
              <span className="font-semibold text-blue-900">Agricultor:</span>{" "}
              <span className="text-blue-700">agricultor1@gea.com / agricultor123</span>
            </button>
            <button
              type="button"
              onClick={() => fillCredentials("CLIENTE")}
              className="w-full p-2 text-left text-xs bg-white border border-blue-200 rounded hover:bg-blue-50 transition-colors"
            >
              <span className="font-semibold text-blue-900">Cliente:</span>{" "}
              <span className="text-blue-700">cliente@gea.com / cliente123</span>
            </button>
            <button
              type="button"
              onClick={() => fillCredentials("CONDUCTOR")}
              className="w-full p-2 text-left text-xs bg-white border border-blue-200 rounded hover:bg-blue-50 transition-colors"
            >
              <span className="font-semibold text-blue-900">Conductor:</span>{" "}
              <span className="text-blue-700">pedro.conductor@gea.com / conductor123</span>
            </button>
          </div>
        </Card>
      </div>
    </div>
  )
}
