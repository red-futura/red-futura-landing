"use client"

import type React from "react"
import { useState } from "react"

interface ContactModalProps {
  isOpen: boolean
  onClose: () => void
}

const ContactModal: React.FC<ContactModalProps> = ({ isOpen, onClose }) => {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [phone, setPhone] = useState("")
  const [company, setCompany] = useState("")
  const [day, setDay] = useState("")
  const [time, setTime] = useState("")
  const [message, setMessage] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission logic here
    console.log("Form submitted:", { name, email, phone, company, day, time, message })
    onClose() // Close the modal after submission
  }

  if (!isOpen) {
    return null
  }

  return (
    <div className="fixed inset-0 z-50 overflow-auto bg-gray-500 bg-opacity-75 flex items-center justify-center">
      <div className="bg-white rounded-lg shadow-lg p-8 max-w-md w-full mx-4">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold text-center text-redfutura-blue mb-6 hidden sm:block">
            Te queremos ayudar a crecer tu negocio
          </h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700 focus:outline-none">
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
              Nombre completo
            </label>
            <input
              type="text"
              id="name"
              className="shadow-sm focus:ring-redfutura-blue focus:border-redfutura-blue block w-full sm:text-sm border-gray-300 rounded-md"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>
          <div className="mb-4">
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
              Correo electrónico
            </label>
            <input
              type="email"
              id="email"
              className="shadow-sm focus:ring-redfutura-blue focus:border-redfutura-blue block w-full sm:text-sm border-gray-300 rounded-md"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="mb-4">
            <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
              Número de teléfono
            </label>
            <input
              type="tel"
              id="phone"
              className="shadow-sm focus:ring-redfutura-blue focus:border-redfutura-blue block w-full sm:text-sm border-gray-300 rounded-md"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
          </div>
          <div className="mb-4">
            <label htmlFor="company" className="block text-sm font-medium text-gray-700 mb-1">
              Empresa
            </label>
            <input
              type="text"
              id="company"
              className="shadow-sm focus:ring-redfutura-blue focus:border-redfutura-blue block w-full sm:text-sm border-gray-300 rounded-md"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="day" className="block text-sm font-medium text-gray-700 mb-1">
                Día preferido
              </label>
              <select
                id="day"
                className="shadow-sm focus:ring-redfutura-blue focus:border-redfutura-blue block w-full sm:text-sm border-gray-300 rounded-md"
                value={day}
                onChange={(e) => setDay(e.target.value)}
                required
              >
                <option value="">Selecciona un día</option>
                <option value="monday">Lunes</option>
                <option value="tuesday">Martes</option>
                <option value="wednesday">Miércoles</option>
                <option value="thursday">Jueves</option>
                <option value="friday">Viernes</option>
              </select>
            </div>

            <div>
              <label htmlFor="time" className="block text-sm font-medium text-gray-700 mb-1">
                Horario preferido
              </label>
              <select
                id="time"
                className="shadow-sm focus:ring-redfutura-blue focus:border-redfutura-blue block w-full sm:text-sm border-gray-300 rounded-md"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                required
              >
                <option value="">Selecciona un horario</option>
                <option value="9-10">9:00 - 10:00</option>
                <option value="10-11">10:00 - 11:00</option>
                <option value="11-12">11:00 - 12:00</option>
                <option value="12-13">12:00 - 13:00</option>
                <option value="13-14">13:00 - 14:00</option>
                <option value="14-15">14:00 - 15:00</option>
                <option value="15-16">15:00 - 16:00</option>
                <option value="16-17">16:00 - 17:00</option>
              </select>
            </div>
          </div>

          <div className="mb-4">
            <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
              Mensaje
            </label>
            <textarea
              id="message"
              rows={4}
              className="shadow-sm focus:ring-redfutura-blue focus:border-redfutura-blue block w-full sm:text-sm border-gray-300 rounded-md"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
          </div>
          <div>
            <button
              type="submit"
              className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-redfutura-blue hover:bg-redfutura-blue-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-redfutura-blue"
            >
              Enviar
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default ContactModal
