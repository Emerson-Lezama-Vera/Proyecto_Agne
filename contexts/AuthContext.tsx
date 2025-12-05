"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect } from "react"
import { MOCK_USERS, MOCK_CONDUCTORES } from "@/lib/mock-data"
import type { User } from "@/lib/types"

export interface AuthContextType {
  user: (User & { id: string }) | null
  login: (email: string, password: string) => Promise<boolean>
  logout: () => void
  loading: boolean
  isAuthenticated: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<(User & { id: string }) | null>(null)
  const [loading, setLoading] = useState(true)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const storedUser = localStorage.getItem("user")
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser))
      } catch (e) {
        localStorage.removeItem("user")
      }
    }
    setLoading(false)
  }, [])

  const login = async (email: string, password: string) => {
    try {
      // Buscar en usuarios regulares
      const foundUser = MOCK_USERS.find((u) => u.email === email && u.password === password)

      if (foundUser) {
        const userData: User & { id: string } = {
          id: foundUser.id,
          email: foundUser.email,
          nombre: foundUser.nombre,
          apellido: foundUser.apellido,
          rol: foundUser.rol,
          estado: foundUser.estado,
        }

        setUser(userData)
        localStorage.setItem("user", JSON.stringify(userData))
        return true
      }

      const foundConductor = MOCK_CONDUCTORES.find((c) => c.email === email)
      if (foundConductor && email === "pedro.conductor@gea.com" && password === "conductor123") {
        const userData: User & { id: string } = {
          id: foundConductor.id,
          email: foundConductor.email,
          nombre: foundConductor.nombre,
          apellido: foundConductor.apellido,
          rol: "CONDUCTOR",
          estado: "ACTIVO",
        }

        setUser(userData)
        localStorage.setItem("user", JSON.stringify(userData))
        return true
      }

      throw new Error("Email o contraseña inválidos")
    } catch (error) {
      console.error("Login error:", error)
      throw error
    }
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem("user")
  }

  if (!mounted) return null

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
        loading,
        isAuthenticated: !!user,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) throw new Error("useAuth must be used within AuthProvider")
  return context
}
