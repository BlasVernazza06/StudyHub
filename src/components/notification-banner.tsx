"use client"

import { useState, useEffect } from "react"
import { Bell, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useNotifications } from "@/hooks/use-notification"

export function NotificationBanner() {
  const { permission, requestPermission, isSupported } = useNotifications()
  const [isDismissed, setIsDismissed] = useState(false)

  useEffect(() => {
    // Verificar si el usuario ya rechazó el banner anteriormente (solo en cliente)
    if (typeof window !== 'undefined') {
      const dismissed = localStorage.getItem('notification-banner-dismissed')
      if (dismissed === 'true') {
        setIsDismissed(true)
      }
    }
  }, [])

  const handleRequestPermission = async () => {
    const result = await requestPermission()
    if (result === 'granted') {
      setIsDismissed(true)
      if (typeof window !== 'undefined') {
        localStorage.setItem('notification-banner-dismissed', 'true')
      }
    }
  }

  const handleDismiss = () => {
    setIsDismissed(true)
    if (typeof window !== 'undefined') {
      localStorage.setItem('notification-banner-dismissed', 'true')
    }
  }

  // No mostrar el banner si:
  // - Ya se concedió permiso
  // - Ya se rechazó
  // - El navegador no soporta notificaciones
  // - El usuario ya lo descartó
  if (!isSupported || permission !== 'default' || isDismissed) {
    return null
  }

  return (
    <div className="bg-primary/10 border-b border-primary/20 animate-in slide-in-from-top duration-300">
      <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Bell className="size-5 text-primary" />
          <div className="flex-1">
            <p className="text-sm font-medium">
              Activa las notificaciones para no perderte ningún mensaje
            </p>
            <p className="text-xs text-muted-foreground mt-0.5">
              Te avisaremos cuando recibas nuevos mensajes en tus workspaces
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button
            onClick={handleRequestPermission}
            size="sm"
            className="text-white"
          >
            Activar
          </Button>
          <Button
            onClick={handleDismiss}
            variant="ghost"
            size="icon"
            className="size-8"
          >
            <X className="size-4" />
          </Button>
        </div>
      </div>
    </div>
  )
}