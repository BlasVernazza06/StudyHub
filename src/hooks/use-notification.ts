// hooks/use-notifications.ts
import { useEffect, useState } from 'react'

export function useNotifications() {
  const [permission, setPermission] = useState<NotificationPermission>('default')
  const [isSupported, setIsSupported] = useState(false)

  useEffect(() => {
    // Verificar si el navegador soporta notificaciones (solo en cliente)
    if (typeof window !== 'undefined' && 'Notification' in window) {
      setIsSupported(true)
      setPermission(Notification.permission)
    }
  }, [])

  const requestPermission = async () => {
    if (typeof window !== 'undefined' && 'Notification' in window) {
      const result = await Notification.requestPermission()
      setPermission(result)
      return result
    }
    return 'denied'
  }

  const showNotification = (title: string, options?: NotificationOptions) => {
    if (typeof window === 'undefined') return null
    
    if (permission === 'granted' && 'Notification' in window) {
      // Verificar si el usuario está en la pestaña actual
      if (document.hidden) {
        const notification = new Notification(title, {
          icon: '/icon-192.png', // Tu ícono de la app
          badge: '/badge-72.png', // Badge pequeño
          ...options,
        })

        // Auto-cerrar después de 5 segundos
        setTimeout(() => notification.close(), 5000)

        // Manejar click en la notificación
        notification.onclick = () => {
          window.focus()
          notification.close()
        }

        return notification
      }
    }
    return null
  }

  return {
    permission,
    requestPermission,
    showNotification,
    isSupported,
  }
}