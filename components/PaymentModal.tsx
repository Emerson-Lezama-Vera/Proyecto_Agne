"use client"

import React, { useState, useEffect } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "./ui/dialog"
import { Progress } from "./ui/progress"
import { Button } from "./ui/button"
import { RadioGroup, RadioGroupItem } from "./ui/radio-group"
import { Label } from "./ui/label"
import { CheckCircle, CreditCard, Smartphone, Banknote } from "lucide-react"

interface PaymentModalProps {
  isOpen: boolean
  onClose: () => void
  onPaymentSuccess: () => void
}

const PaymentModal: React.FC<PaymentModalProps> = ({ isOpen, onClose, onPaymentSuccess }) => {
  const [step, setStep] = useState(0)
  const [status, setStatus] = useState("Seleccione un método de pago")
  const [paymentMethod, setPaymentMethod] = useState<string | null>(null)
  const [isSimulating, setIsSimulating] = useState(false)

  const steps = [
    { progress: 20, message: "Conectando con el servidor de pago..." },
    { progress: 50, message: "Validando información..." },
    { progress: 80, message: "Confirmando transacción..." },
    { progress: 100, message: "¡Pago exitoso!" },
  ]

  const startSimulation = () => {
    if (!paymentMethod) return
    setIsSimulating(true)

    const timer = setInterval(() => {
      setStep((prevStep) => {
        if (prevStep < steps.length - 1) {
          setStatus(steps[prevStep].message)
          return prevStep + 1
        } else {
          clearInterval(timer)
          setStatus("¡Pago exitoso!")
          setTimeout(() => {
            onPaymentSuccess()
            onClose()
          }, 1500)
          return prevStep
        }
      })
    }, 1500)
  }

  // Reset state when modal is closed
  useEffect(() => {
    if (!isOpen) {
      setTimeout(() => {
        setIsSimulating(false)
        setPaymentMethod(null)
        setStep(0)
        setStatus("Seleccione un método de pago")
      }, 300) // Delay to allow closing animation
    }
  }, [isOpen])

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Simulación de Pasarela de Pago</DialogTitle>
          <DialogDescription>
            Esto es una simulación. No se realizará ningún cargo real.
          </DialogDescription>
        </DialogHeader>

        {!isSimulating ? (
          <div className="py-6">
            <RadioGroup onValueChange={setPaymentMethod} value={paymentMethod || ""}>
              <Label
                htmlFor="card"
                className="flex items-center gap-4 p-4 border rounded-lg hover:bg-gray-50 cursor-pointer"
              >
                <CreditCard />
                <div className="flex-1">
                  <p className="font-semibold">Tarjeta de Crédito/Débito</p>
                  <p className="text-xs text-gray-500">Paga con Visa, Mastercard, etc.</p>
                </div>
                <RadioGroupItem value="card" id="card" />
              </Label>
              <Label
                htmlFor="yape"
                className="flex items-center gap-4 p-4 border rounded-lg hover:bg-gray-50 cursor-pointer"
              >
                <Smartphone />
                <div className="flex-1">
                  <p className="font-semibold">Yape / Plin</p>
                  <p className="text-xs text-gray-500">Paga desde tu celular</p>
                </div>
                <RadioGroupItem value="yape" id="yape" />
              </Label>
              <Label
                htmlFor="transfer"
                className="flex items-center gap-4 p-4 border rounded-lg hover:bg-gray-50 cursor-pointer"
              >
                <Banknote />
                <div className="flex-1">
                  <p className="font-semibold">Transferencia Bancaria</p>
                  <p className="text-xs text-gray-500">Transfiere desde tu banco</p>
                </div>
                <RadioGroupItem value="transfer" id="transfer" />
              </Label>
            </RadioGroup>
            <Button onClick={startSimulation} disabled={!paymentMethod} className="w-full mt-6">
              Simular Pago
            </Button>
          </div>
        ) : (
          <div className="py-8">
            <div className="text-center mb-4">
              {step < steps.length - 1 ? (
                <p className="text-lg font-medium animate-pulse">{status}</p>
              ) : (
                <div className="flex items-center justify-center gap-2 text-lg font-semibold text-emerald-600">
                  <CheckCircle />
                  {status}
                </div>
              )}
            </div>
            <Progress value={steps[step]?.progress || 0} className="w-full" />
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}

export default PaymentModal
