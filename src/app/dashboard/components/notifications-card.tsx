"use client"

import { useState, useEffect } from "react"
import { Bell, MessageSquare, StickyNote, Check, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { cn } from "@/lib/utils"
import { useRouter } from "next/navigation"
import { markNotificationAsRead, markAllAsRead } from "@/lib/actions/notification-actions"

type Notification = {
  id: string
  type: "message" | "note" | "invitation"
  title: string
  content: string
  workspaceId: string
  workspaceName: string
  senderName: string
  senderImage: string | null
  createdAt: Date
  read: boolean
  url: string
}

interface NotificationsCardProps {
  initialNotifications?: Notification[]
  userId: string
}

export default function NotificationsCard({ 
  initialNotifications = [], 
  userId 
}: NotificationsCardProps) {
  const router = useRouter()
  const [notifications, setNotifications] = useState<Notification[]>(initialNotifications)
  const [open, setOpen] = useState(false)

  const unreadCount = notifications.filter(n => !n.read).length

  const handleNotificationClick = async (notification: Notification) => {
    if (!notification.read) {
      await markNotificationAsRead(notification.id)
      setNotifications(prev => 
        prev.map(n => n.id === notification.id ? { ...n, read: true } : n)
      )
    }
    setOpen(false)
    router.push(notification.url)
  }

  const handleMarkAllAsRead = async () => {
    await markAllAsRead(userId)
    setNotifications(prev => prev.map(n => ({ ...n, read: true })))
  }

  const handleDismiss = async (e: React.MouseEvent, notificationId: string) => {
    e.stopPropagation()
    // Aquí podrías agregar una acción para eliminar la notificación
    setNotifications(prev => prev.filter(n => n.id !== notificationId))
  }

  const getIcon = (type: Notification["type"]) => {
    switch (type) {
      case "message":
        return <MessageSquare className="size-4" />
      case "note":
        return <StickyNote className="size-4" />
      default:
        return <Bell className="size-4" />
    }
  }

  const formatTime = (date: Date) => {
    const now = new Date()
    const diff = now.getTime() - new Date(date).getTime()
    const minutes = Math.floor(diff / 60000)
    const hours = Math.floor(diff / 3600000)
    const days = Math.floor(diff / 86400000)

    if (minutes < 1) return "Ahora"
    if (minutes < 60) return `Hace ${minutes}m`
    if (hours < 24) return `Hace ${hours}h`
    if (days < 7) return `Hace ${days}d`
    
    return new Date(date).toLocaleDateString("es-ES", { 
      day: "numeric", 
      month: "short" 
    })
  }

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="ghost"
          size="sm"
          className="w-full justify-start gap-3 hover:bg-primary/10 transition-all duration-200 relative"
        >
          <div className="relative">
            <Bell className="size-4 transition-transform duration-200 hover:scale-110" />
            {unreadCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 size-4 rounded-full bg-red-500 text-white text-[10px] flex items-center justify-center font-medium animate-in zoom-in-50 duration-200">
                {unreadCount > 9 ? "9+" : unreadCount}
              </span>
            )}
          </div>
          <span className="text-sm font-medium">Notificaciones</span>
        </Button>
      </PopoverTrigger>
      
      <PopoverContent 
        className="w-80 p-0" 
        align="end"
        side="right"
        sideOffset={8}
      >
        <div className="flex items-center justify-between px-4 py-3 border-b">
          <h3 className="font-semibold text-sm">Notificaciones</h3>
          {unreadCount > 0 && (
            <Button
              variant="ghost"
              size="sm"
              onClick={handleMarkAllAsRead}
              className="h-7 text-xs hover:bg-primary/10"
            >
              <Check className="size-3 mr-1" />
              Marcar todas
            </Button>
          )}
        </div>

        <ScrollArea className="h-[400px]">
          {notifications.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <div className="size-12 rounded-full bg-muted flex items-center justify-center mb-3">
                <Bell className="size-6 text-muted-foreground" />
              </div>
              <p className="text-sm font-medium text-muted-foreground">
                No hay notificaciones
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                Te avisaremos cuando haya algo nuevo
              </p>
            </div>
          ) : (
            <div className="divide-y">
              {notifications.map((notification) => (
                <div
                  key={notification.id}
                  onClick={() => handleNotificationClick(notification)}
                  className={cn(
                    "px-4 py-3 hover:bg-muted/50 cursor-pointer transition-colors relative group",
                    !notification.read && "bg-primary/5"
                  )}
                >
                  {!notification.read && (
                    <div className="absolute left-2 top-1/2 -translate-y-1/2 size-2 rounded-full bg-primary animate-pulse" />
                  )}
                  
                  <div className="flex gap-3">
                    <Avatar className="size-10 flex-shrink-0">
                      <AvatarImage src={notification.senderImage || undefined} />
                      <AvatarFallback className="text-xs">
                        {notification.senderName}
                      </AvatarFallback>
                    </Avatar>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2 mb-1">
                        <div className="flex items-center gap-1.5">
                          <div className="size-5 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                            {getIcon(notification.type)}
                          </div>
                          <span className="text-xs font-medium text-muted-foreground">
                            {notification.workspaceName}
                          </span>
                        </div>
                        <span className="text-xs text-muted-foreground flex-shrink-0">
                          {formatTime(notification.createdAt)}
                        </span>
                      </div>

                      <p className="text-sm font-medium mb-1 line-clamp-1">
                        {notification.title}
                      </p>
                      <p className="text-xs text-muted-foreground line-clamp-2">
                        {notification.content}
                      </p>
                    </div>

                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={(e) => handleDismiss(e, notification.id)}
                      className="size-6 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0"
                    >
                      <X className="size-3" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </ScrollArea>
      </PopoverContent>
    </Popover>
  )
}