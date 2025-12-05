"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/contexts/AuthContext"
import AdminDashboard from "./admin"
import AgriculturDashboard from "./farmer"
import ClientDashboard from "./client"
import ConductorDashboard from "./conductor"
import { Loader } from "lucide-react"

export default function Dashboard() {
  const router = useRouter()
  const { user, loading } = useAuth()

  useEffect(() => {
    if (!loading && !user) {
      router.push("/login")
    }
  }, [user, loading, router])

  if (loading || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="flex flex-col items-center gap-3">
          <Loader className="w-8 h-8 text-emerald-600 animate-spin" />
          <p className="text-gray-600">Cargando...</p>
        </div>
      </div>
    )
  }

  switch (user.rol) {
    case "ADMIN":
      return <AdminDashboard />
    case "AGRICULTOR":
      return <AgriculturDashboard />
    case "CONDUCTOR":
      return <ConductorDashboard />
    case "CLIENTE":
      return <ClientDashboard />
    default:
      return <ClientDashboard />
  }
}
