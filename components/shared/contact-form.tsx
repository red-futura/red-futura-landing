"use client"

import type React from "react"

import { useState } from "react"
import { submitFormToGoogleSheets } from "@/services/form-service"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Loader2, CheckCircle, AlertCircle } from "lucide-react"

interface ContactFormProps {
  onClose?: () => void
}

export default function ContactForm({ onClose }: ContactFormProps) {
  const [formData, setFormData] = useState({
    nombreApellido: "",
    telefono: "",
    email: "",
    tenesLocal: "",
    empresa: "",
    localidad: "Carmen de Areco, Buenos Aires",
    mensaje: "",
    horarioLlamado: "mañana",
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle")
  const [errorMessage, setErrorMessage] = useState("")

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleRadioChange = (name: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus("idle")
    setErrorMessage("")

    try {
      await submitFormToGoogleSheets(formData)
      setSubmitStatus("success")

      // Limpiar formulario después del éxito
      setTimeout(() => {
        setFormData({
          nombreApellido: "",
          telefono: "",
          email: "",
          tenesLocal: "",
          empresa: "",
          localidad: "Carmen de Areco, Buenos Aires",
          mensaje: "",
          horarioLlamado: "mañana",
        })
        setSubmitStatus("idle")
        onClose?.()
      }, 2000)
    } catch (error) {
      console.error("Error enviando formulario:", error)
      setSubmitStatus("error")
      setErrorMessage(error instanceof Error ? error.message : "Error desconocido")
    } finally {
      setIsSubmitting(false)
    }
  }

  if (submitStatus === "success") {
    return (
      <Card className="w-full max-w-md mx-auto">
        <CardContent className="pt-6">
          <div className="text-center">
            <CheckCircle className="h-12 w-12 text-green-500 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-green-700 mb-2">¡Mensaje enviado!</h3>
            <p className="text-gray-600">Gracias por contactarnos. Te responderemos pronto.</p>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="w-full max-w-md mx-auto">
      <CardHeader>
        <CardTitle className="text-redfutura-blue">Contactanos</CardTitle>
        <CardDescription>Completa el formulario y te contactaremos pronto</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="nombreApellido">Nombre y Apellido *</Label>
            <Input
              id="nombreApellido"
              name="nombreApellido"
              value={formData.nombreApellido}
              onChange={handleInputChange}
              required
              placeholder="Tu nombre completo"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="telefono">Teléfono *</Label>
            <Input
              id="telefono"
              name="telefono"
              type="tel"
              value={formData.telefono}
              onChange={handleInputChange}
              required
              placeholder="+54 9 11 1234-5678"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="email">Email *</Label>
            <Input
              id="email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleInputChange}
              required
              placeholder="tu@email.com"
            />
          </div>

          <div className="space-y-3">
            <Label>¿Tenés local comercial? *</Label>
            <RadioGroup
              value={formData.tenesLocal}
              onValueChange={(value) => handleRadioChange("tenesLocal", value)}
              className="flex flex-col space-y-2"
            >
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="si" id="local-si" />
                <Label htmlFor="local-si">Sí, tengo local</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="no" id="local-no" />
                <Label htmlFor="local-no">No, soy particular</Label>
              </div>
            </RadioGroup>
          </div>

          {formData.tenesLocal === "si" && (
            <div className="space-y-2">
              <Label htmlFor="empresa">Nombre del comercio/empresa</Label>
              <Input
                id="empresa"
                name="empresa"
                value={formData.empresa}
                onChange={handleInputChange}
                placeholder="Nombre de tu negocio"
              />
            </div>
          )}

          <div className="space-y-2">
            <Label htmlFor="localidad">En qué localidad se encuentra tu negocio?</Label>
            <Input
              id="localidad"
              name="localidad"
              value={formData.localidad}
              onChange={handleInputChange}
              placeholder="Carmen de Areco, Buenos Aires"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="mensaje">Mensaje</Label>
            <Textarea
              id="mensaje"
              name="mensaje"
              value={formData.mensaje}
              onChange={handleInputChange}
              placeholder="Contanos qué productos te interesan o cualquier consulta..."
              rows={3}
            />
          </div>

          <div className="space-y-3">
            <Label>¿Cuándo preferís que te llamemos?</Label>
            <RadioGroup
              value={formData.horarioLlamado}
              onValueChange={(value) => handleRadioChange("horarioLlamado", value)}
              className="flex flex-col space-y-2"
            >
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="mañana" id="horario-mañana" />
                <Label htmlFor="horario-mañana">Por la mañana (9-12hs)</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="tarde" id="horario-tarde" />
                <Label htmlFor="horario-tarde">Por la tarde (14-18hs)</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="cualquier" id="horario-cualquier" />
                <Label htmlFor="horario-cualquier">Cualquier horario</Label>
              </div>
            </RadioGroup>
          </div>

          {submitStatus === "error" && (
            <div className="flex items-center space-x-2 text-red-600 bg-red-50 p-3 rounded-md">
              <AlertCircle className="h-4 w-4" />
              <span className="text-sm">{errorMessage || "Error al enviar el formulario"}</span>
            </div>
          )}

          <Button type="submit" disabled={isSubmitting} className="w-full bg-redfutura-blue hover:bg-redfutura-blue/90">
            {isSubmitting ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Enviando...
              </>
            ) : (
              "Enviar mensaje"
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
