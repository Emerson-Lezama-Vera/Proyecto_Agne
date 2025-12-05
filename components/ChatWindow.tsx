"use client"

import React, { useState, useEffect, useRef } from "react"
import { useData } from "@/contexts/DataContext"
import { useAuth } from "@/contexts/AuthContext"
import type { ChatMessage } from "@/lib/types"
import { Input } from "./ui/input"
import { Button } from "./ui/button"
import { Send, User } from "lucide-react"
import { format } from "date-fns"
import { es } from "date-fns/locale"

interface ChatWindowProps {
  ordenId?: string // Optional for general chats
  participant1Id: string
  participant1Name: string
  participant2Id: string
  participant2Name: string
}

const ChatWindow: React.FC<ChatWindowProps> = ({
  ordenId,
  participant1Id,
  participant1Name,
  participant2Id,
  participant2Name,
}) => {
  const { user } = useAuth()
  const { enviarMensaje, obtenerConversacion } = useData()
  const [newMessage, setNewMessage] = useState("")
  const chatContainerRef = useRef<HTMLDivElement>(null)

  const messages = obtenerConversacion(participant1Id, participant2Id).filter(
    (msg) => !ordenId || msg.ordenId === ordenId,
  )

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault()
    if (newMessage.trim() === "") return

    if (user) {
      const message: ChatMessage = {
        id: `msg-${Date.now()}`,
        ordenId: ordenId,
        senderId: user.id,
        senderName: user.nombre,
        receiverId: user.id === participant1Id ? participant2Id : participant1Id,
        mensaje: newMessage,
        tipo: "TEXTO",
        timestamp: new Date().toISOString(),
        leido: false,
      }
      enviarMensaje(message)
      setNewMessage("")
    }
  }

  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight
    }
  }, [messages])

  return (
    <div className="flex flex-col h-full bg-white rounded-lg shadow-sm">
      <div className="p-4 border-b">
        <h3 className="text-lg font-semibold">
          Chat con {user?.id === participant1Id ? participant2Name : participant1Name}
        </h3>
        {ordenId && <p className="text-sm text-gray-500">Orden: {ordenId}</p>}
      </div>

      <div ref={chatContainerRef} className="flex-1 p-4 overflow-y-auto space-y-4">
        {messages.length === 0 ? (
          <p className="text-center text-gray-500">Inicia una conversación</p>
        ) : (
          messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex ${
                msg.senderId === user?.id ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`flex items-start gap-2 max-w-xs md:max-w-md ${
                  msg.senderId === user?.id
                    ? "flex-row-reverse"
                    : "flex-row"
                }`}
              >
                <div className="flex-shrink-0">
                  <User className="w-8 h-8 rounded-full bg-gray-200 p-1 text-gray-600" />
                </div>
                <div
                  className={`p-3 rounded-lg ${
                    msg.senderId === user?.id
                      ? "bg-emerald-500 text-white rounded-br-none"
                      : "bg-gray-100 text-gray-800 rounded-bl-none"
                  }`}
                >
                  <p className="text-sm font-medium">{msg.senderName}</p>
                  <p className="text-sm">{msg.mensaje}</p>
                  <p className="text-xs text-gray-300 mt-1">
                    {format(new Date(msg.timestamp), "HH:mm | MMM d", { locale: es })}
                  </p>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      <form onSubmit={handleSendMessage} className="p-4 border-t flex gap-2">
        <Input
          type="text"
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
          placeholder="Escribe un mensaje..."
          className="flex-1"
        />
        <Button type="submit">
          <Send className="w-5 h-5" />
        </Button>
      </form>
    </div>
  )
}

export default ChatWindow
