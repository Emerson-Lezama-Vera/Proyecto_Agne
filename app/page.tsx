"use client"

import Link from "next/link"
import { useState, useEffect } from "react"
import { ChevronRight, Leaf, ArrowRight } from "lucide-react"

export default function HomePage() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="flex items-center gap-2">
              <div className="p-2 bg-emerald-600 text-white rounded-lg">
                <Leaf className="w-5 h-5" />
              </div>
              <span className="font-bold text-lg text-emerald-900">GEA</span>
            </Link>

            <div className="flex items-center gap-4">
              <Link
                href="/login"
                className="text-sm font-medium text-gray-700 hover:text-emerald-600 transition-colors"
              >
                Iniciar Sesión
              </Link>
              <Link
                href="/dashboard"
                className="px-5 py-2 bg-emerald-600 text-white rounded-lg text-sm font-medium hover:bg-emerald-700 transition-colors"
              >
                Registrarse
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        {/* Background Image */}
        <div
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: "url('/campos-de-cultivo.jpg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          {/* Dark Overlay */}
          <div className="absolute inset-0 bg-black/50" />
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-2xl">
            {/* Animated Badge */}
            {mounted && (
              <div className="mb-6 inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur border border-white/20 rounded-full hover:bg-white/20 transition-all duration-500 animate-fade-in">
                <Leaf className="w-4 h-4 text-emerald-400" />
                <span className="text-sm font-medium text-white">100% Productos frescos</span>
              </div>
            )}

            {/* Main Heading */}
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight text-balance">
              Revolucionando el campo peruano
            </h1>

            {/* Description */}
            <p className="text-lg md:text-xl text-white/90 mb-8 leading-relaxed max-w-xl">
              Conecta directamente con agricultores locales. Productos frescos, precios justos y entrega rápida en tu
              puerta.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/dashboard"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-emerald-600 text-white font-semibold rounded-xl hover:bg-emerald-700 transition-all duration-300 hover:shadow-lg hover:scale-105 group"
              >
                Comenzar Ahora
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/login"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/20 text-white font-semibold rounded-xl border border-white/30 hover:bg-white/30 transition-all duration-300 backdrop-blur"
              >
                Ya tengo cuenta
                <ChevronRight className="w-5 h-5" />
              </Link>
            </div>

            {/* Stats */}
            {mounted && (
              <div className="mt-16 grid grid-cols-3 gap-8 max-w-md">
                <div className="animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
                  <div className="text-3xl font-bold text-white">500+</div>
                  <p className="text-white/70 text-sm">Agricultores</p>
                </div>
                <div className="animate-fade-in-up" style={{ animationDelay: "0.4s" }}>
                  <div className="text-3xl font-bold text-white">1000+</div>
                  <p className="text-white/70 text-sm">Productos</p>
                </div>
                <div className="animate-fade-in-up" style={{ animationDelay: "0.6s" }}>
                  <div className="text-3xl font-bold text-white">24h</div>
                  <p className="text-white/70 text-sm">Entrega</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">¿Por qué elegir GEA?</h2>
            <p className="text-xl text-gray-600">Somos la conexión directa entre el campo y tu mesa</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Frescos siempre",
                description: "Productos cosechados el mismo día de tu compra",
                icon: "🥬",
              },
              {
                title: "Precios justos",
                description: "Sin intermediarios. El agricultor recibe más, tú pagas menos",
                icon: "💚",
              },
              {
                title: "Entrega rápida",
                description: "Llega a tu puerta en 24 horas dentro de Lima",
                icon: "🚚",
              },
            ].map((feature, idx) => (
              <div
                key={idx}
                className="p-8 bg-white rounded-2xl border border-gray-200 hover:border-emerald-300 hover:shadow-lg transition-all duration-300 hover:scale-105"
              >
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-emerald-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">¿Listo para apoyar a nuestros agricultores?</h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Únete a miles de clientes que ya disfrutan de productos frescos del campo peruano
          </p>
          <Link
            href="/dashboard"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-emerald-600 font-semibold rounded-xl hover:bg-gray-50 transition-all duration-300 hover:shadow-lg"
          >
            Explorar Productos
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2">
              <Leaf className="w-5 h-5" />
              <span className="font-bold">GEA Marketplace</span>
            </div>
            <p className="text-gray-400">Del campo a tu mesa. Siempre fresco.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
