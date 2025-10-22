"use client"

import type React from "react"
import { useState, useEffect, useRef, useCallback } from "react"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Send, Trash2, Smile, Paperclip, MoreVertical, MessageSquareText, Loader2, ArrowDown } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { pusherClient } from "@/lib/pusher/pusher-client"
import { sendMessage } from "@/lib/actions/workspace-chat-action"
import { notifyTyping } from "@/lib/actions/typing-actions"
import type { Message, User } from "@/generated/prisma"
import type { PusherNewMessageEvent, PusherMessageDeletedEvent, PusherUserTypingEvent } from "@/lib/types/pusher"
import { cn } from "@/lib/utils"
import DeleteMessageModal from "./delete-message-modal"
import { useShiftEnter } from "@/hooks/use-shift-enter"
import { useNotifications } from "@/hooks/use-notification"
import { NotificationBanner } from "@/components/notification-banner"

type MessageWithSender = Message & {
  sender: Pick<User, "id" | "name" | "image">
}

interface WorkspaceChatProps {
  workspaceId: string
  workspaceName: string // Nuevo prop para el nombre del workspace
  initialMessages: MessageWithSender[]
  currentUserId: string
}

export function WorkspaceChat({ 
  workspaceId, 
  workspaceName,
  initialMessages, 
  currentUserId 
}: WorkspaceChatProps) {
  const [messages, setMessages] = useState<MessageWithSender[]>(initialMessages)
  const [newMessage, setNewMessage] = useState("")
  const [isSending, setIsSending] = useState(false)
  const [deleteModal, setDeleteModal] = useState(false)
  const [showEmojiPicker, setShowEmojiPicker] = useState(false)
  const [showScrollButton, setShowScrollButton] = useState(false)
  const [newMessagesCount, setNewMessagesCount] = useState(0)
  const [usersTyping, setUsersTyping] = useState<Map<string, string>>(new Map())
  
  const { showNotification, permission } = useNotifications()
  
  const typingTimeoutRef = useRef<NodeJS.Timeout | null>(null)
  const isTypingRef = useRef(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const messagesContainerRef = useRef<HTMLDivElement>(null)
  const textareaRef = useRef<HTMLTextAreaElement>(null)
  const emojiPickerRef = useRef<HTMLDivElement>(null)

  const { handleKeyDown } = useShiftEnter({
    onSubmit: () => {
      if (newMessage.trim() && !isSending) {
        handleSendMessage()
      }
    },
    enabled: !isSending,
  })

  const scrollToBottom = (behavior: ScrollBehavior = "smooth") => {
    messagesEndRef.current?.scrollIntoView({ behavior, block: "end" })
  }

  const handleTypingStatus = useCallback(async (typing: boolean) => {
    if (isTypingRef.current === typing) return
    isTypingRef.current = typing
    await notifyTyping(workspaceId, typing)
  }, [workspaceId])

  useEffect(() => {
    const container = messagesContainerRef.current
    if (!container) return

    const handleScroll = () => {
      const { scrollTop, scrollHeight, clientHeight } = container
      const isNearBottom = scrollHeight - scrollTop - clientHeight < 100

      if (!isNearBottom && !showScrollButton) {
        setShowScrollButton(true)
      } else if (isNearBottom && showScrollButton) {
        setShowScrollButton(false)
        setNewMessagesCount(0)
      }
    }

    container.addEventListener("scroll", handleScroll)
    return () => container.removeEventListener("scroll", handleScroll)
  }, [showScrollButton])

  useEffect(() => {
    scrollToBottom("instant")
  }, [])

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (emojiPickerRef.current && !emojiPickerRef.current.contains(event.target as Node)) {
        setShowEmojiPicker(false)
      }
    }

    if (showEmojiPicker) {
      document.addEventListener("mousedown", handleClickOutside)
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
    }
  }, [showEmojiPicker])

  useEffect(() => {
    const channel = pusherClient.subscribe(`workspace-${workspaceId}`)

    channel.bind("new-message", (data: PusherNewMessageEvent) => {
      setMessages((prev) => {
        if (prev.some((m) => m.id === data.id)) return prev

        // Si el mensaje no es del usuario actual, manejar notificaciones
        if (data.sender.id !== currentUserId) {
          // Incrementar contador si no está al final
          if (showScrollButton) {
            setNewMessagesCount((count) => count + 1)
          }

          // Mostrar notificación del navegador si la pestaña está inactiva
          showNotification(
            `${data.sender.name} en ${workspaceName}`,
            {
              body: data.content.length > 100 
                ? data.content.substring(0, 100) + '...' 
                : data.content,
              icon: data.sender.image || '/default-avatar.png',
              tag: `message-${data.id}`, // Evita notificaciones duplicadas
              requireInteraction: false,
            }
          )

          // Reproducir sonido de notificación (opcional)
          if (permission === 'granted' && document.hidden) {
            const audio = new Audio('/notification-sound.mp3')
            audio.volume = 0.5
            audio.play().catch(() => {
              // Ignorar errores de reproducción
            })
          }
        }

        return [
          ...prev,
          {
            id: data.id,
            content: data.content,
            createdAt: new Date(data.createdAt),
            updatedAt: new Date(data.createdAt),
            isEdited: data.isEdited,
            senderId: data.sender.id,
            workspaceId,
            sender: {
              id: data.sender.id,
              name: data.sender.name,
              image: data.sender.image,
            },
          },
        ]
      })

      if (!showScrollButton) {
        setTimeout(() => scrollToBottom(), 100)
      }
    })

    channel.bind("message-deleted", (data: PusherMessageDeletedEvent) => {
      setMessages((prev) => prev.filter((m) => m.id !== data.messageId))
    })

    channel.bind("user-typing", (data: PusherUserTypingEvent) => {
      if (data.userId === currentUserId) return

      setUsersTyping((prev) => {
        const newMap = new Map(prev)
        
        if (data.isTyping) {
          newMap.set(data.userId, data.userName)
          // NO auto-eliminar, solo se elimina cuando llega isTyping: false
        } else {
          newMap.delete(data.userId)
        }
        
        return newMap
      })
    })

    return () => {
      channel.unbind_all()
      channel.unsubscribe()
    }
  }, [workspaceId, showScrollButton, currentUserId, workspaceName, showNotification, permission])

  useEffect(() => {
    return () => {
      if (typingTimeoutRef.current) {
        clearTimeout(typingTimeoutRef.current)
      }
      if (isTypingRef.current) {
        handleTypingStatus(false)
      }
    }
  }, [handleTypingStatus])

  const handleSendMessage = async () => {
    if (!newMessage.trim() || isSending) return

    setIsSending(true)
    
    if (isTypingRef.current) {
      await handleTypingStatus(false)
    }
    
    try {
      await sendMessage(workspaceId, newMessage)
      setNewMessage("")
      setShowEmojiPicker(false)
      textareaRef.current?.focus()
      if (textareaRef.current) {
        textareaRef.current.style.height = "auto"
      }
    } catch (error) {
      console.error(error)
      alert("Error al enviar el mensaje")
    } finally {
      setIsSending(false)
    }
  }

  const commonEmojis = [
    "😊", "😂", "❤️", "👍", "🎉", "🔥", "✨", "💯",
    "👏", "🙌", "😍", "🤔", "😎", "🚀", "💪", "👌",
    "✅", "⭐", "💡", "🎯",
  ]

  const handleEmojiSelect = (emoji: string) => {
    setNewMessage((prev) => prev + emoji)
    textareaRef.current?.focus()
  }

  const handleFileUpload = () => {
    const input = document.createElement("input")
    input.type = "file"
    input.multiple = true
    input.accept = "image/*,application/pdf,.doc,.docx,.txt"
    input.onchange = (e) => {
      const files = (e.target as HTMLInputElement).files
      if (files && files.length > 0) {
        console.log("Archivos seleccionados:", files)
        alert(`${files.length} archivo(s) seleccionado(s). Funcionalidad en desarrollo.`)
      }
    }
    input.click()
  }

  const formatTime = (date: Date) => {
    return new Intl.DateTimeFormat("es-ES", {
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date(date))
  }

  const formatDate = (date: Date) => {
    const messageDate = new Date(date)
    const today = new Date()
    const yesterday = new Date(today)
    yesterday.setDate(yesterday.getDate() - 1)

    if (messageDate.toDateString() === today.toDateString()) return "Hoy"
    if (messageDate.toDateString() === yesterday.toDateString()) return "Ayer"

    return new Intl.DateTimeFormat("es-ES", {
      day: "numeric",
      month: "long",
      year: messageDate.getFullYear() !== today.getFullYear() ? "numeric" : undefined,
    }).format(messageDate)
  }

  const groupedMessages = messages.reduce(
    (acc, message) => {
      const dateKey = new Date(message.createdAt).toDateString()
      if (!acc[dateKey]) acc[dateKey] = []
      acc[dateKey].push(message)
      return acc
    },
    {} as Record<string, MessageWithSender[]>,
  )

  const handleTextareaChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const value = e.target.value
    setNewMessage(value)
    e.target.style.height = "auto"
    e.target.style.height = `${Math.min(e.target.scrollHeight, 120)}px`

    // Manejar estado de "escribiendo..."
    if (value.trim()) {
      // Si no está escribiendo, notificar que empezó
      if (!isTypingRef.current) {
        handleTypingStatus(true)
      }
      
      // Reiniciar el timeout para mantener el estado activo
      if (typingTimeoutRef.current) {
        clearTimeout(typingTimeoutRef.current)
      }

      // Enviar evento cada 2 segundos mientras siga escribiendo
      typingTimeoutRef.current = setTimeout(() => {
        if (newMessage.trim()) {
          handleTypingStatus(true) // Re-enviar el evento para mantenerlo activo
        }
      }, 2000)
    } else {
      // Si borra todo el texto, dejar de escribir
      if (isTypingRef.current) {
        handleTypingStatus(false)
      }
      if (typingTimeoutRef.current) {
        clearTimeout(typingTimeoutRef.current)
      }
    }
  }

  const typingIndicatorText = () => {
    const typingUsers = Array.from(usersTyping.values())
    if (typingUsers.length === 0) return null
    if (typingUsers.length === 1) return `${typingUsers[0]} está escribiendo...`
    if (typingUsers.length === 2) return `${typingUsers[0]} y ${typingUsers[1]} están escribiendo...`
    return `${typingUsers[0]} y ${typingUsers.length - 1} más están escribiendo...`
  }

  return (
    <div className="h-full flex flex-col bg-background">
      {/* Banner de notificaciones */}
      <NotificationBanner />
      
      <div ref={messagesContainerRef} className="flex-1 min-h-0 overflow-y-auto relative">
        <div className="max-w-4xl mx-auto px-4 py-6">
          {messages.length === 0 ? (
            <div className="flex flex-col items-center justify-center text-center py-12 animate-in fade-in zoom-in-95 duration-500">
              <div className="size-16 rounded-full bg-primary/10 flex items-center justify-center mb-4 animate-in zoom-in duration-300 delay-100">
                <MessageSquareText className="size-8 text-primary" />
              </div>
              <h3 className="text-lg font-semibold mb-2 animate-in fade-in slide-in-from-bottom-2 duration-300 delay-200">
                Comienza la conversación
              </h3>
              <p className="text-sm text-muted-foreground max-w-sm animate-in fade-in slide-in-from-bottom-2 duration-300 delay-300">
                Este es el inicio del chat del workspace. Envía un mensaje para comenzar.
              </p>
            </div>
          ) : (
            <div className="space-y-8">
              {Object.entries(groupedMessages).map(([dateKey, dateMessages]) => (
                <div key={dateKey} className="space-y-4">
                  <div className="sticky top-0 z-10 flex items-center justify-center py-2 animate-in fade-in duration-300">
                    <div className="bg-background px-3 py-1 rounded-full border shadow-sm backdrop-blur-sm">
                      <span className="text-xs font-medium text-muted-foreground">{formatDate(new Date(dateKey))}</span>
                    </div>
                  </div>

                  <div className="space-y-4">
                    {dateMessages.map((message, index) => {
                      const isOwnMessage = message.senderId === currentUserId
                      const prevMessage = dateMessages[index - 1]
                      const showAvatar = !prevMessage || prevMessage.senderId !== message.senderId
                      const isLastFromSender =
                        !dateMessages[index + 1] || dateMessages[index + 1].senderId !== message.senderId

                      return (
                        <div
                          key={message.id}
                          className={cn(
                            "flex gap-3 group animate-in fade-in slide-in-from-bottom-2 duration-300",
                            isOwnMessage && "flex-row-reverse",
                          )}
                        >
                          <div className="flex-shrink-0 size-8">
                            {showAvatar ? (
                              <Avatar className="size-8 transition-all duration-200 hover:scale-110 hover:shadow-md">
                                <AvatarImage src={message.sender.image || undefined} />
                                <AvatarFallback className="text-xs">
                                  {message.sender.name.charAt(0).toUpperCase()}
                                </AvatarFallback>
                              </Avatar>
                            ) : (
                              <div className="size-8" />
                            )}
                          </div>

                          <div
                            className={cn(
                              "flex flex-col gap-1 max-w-[65%]",
                              isOwnMessage ? "items-end" : "items-start",
                            )}
                          >
                            {showAvatar && (
                              <div className="flex items-baseline gap-2 px-1 animate-in fade-in duration-200">
                                <span className="text-sm font-semibold">
                                  {isOwnMessage ? "Tú" : message.sender.name}
                                </span>
                                <span className="text-xs text-muted-foreground">{formatTime(message.createdAt)}</span>
                              </div>
                            )}

                            <div className="relative">
                              <div
                                className={cn(
                                  "rounded-2xl px-4 py-2.5 shadow-sm transition-all duration-200 hover:shadow-md",
                                  isOwnMessage
                                    ? "bg-primary text-primary-foreground rounded-tr-sm"
                                    : "bg-muted rounded-tl-sm",
                                  isLastFromSender && (isOwnMessage ? "rounded-br-2xl" : "rounded-bl-2xl"),
                                )}
                              >
                                <p
                                  className={`text-sm ${isOwnMessage ? "text-white" : ""} leading-relaxed whitespace-pre-wrap break-words`}
                                >
                                  {message.content}
                                </p>
                              </div>

                              {isOwnMessage && (
                                <div
                                  className={cn(
                                    "absolute top-0 opacity-0 group-hover:opacity-100 transition-all duration-200 -left-10",
                                  )}
                                >
                                  <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                      <Button
                                        variant="ghost"
                                        size="icon"
                                        className="size-8 rounded-full hover:bg-muted transition-all duration-200 hover:scale-110"
                                      >
                                        <MoreVertical className="size-4" />
                                      </Button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent
                                      align={isOwnMessage ? "end" : "start"}
                                      className="animate-in fade-in zoom-in-95 duration-200"
                                    >
                                      {isOwnMessage && (
                                        <DropdownMenuItem
                                          onClick={() => setDeleteModal(true)}
                                          className="text-red-600 focus:text-red-600 hover:bg-red-500/30 transition-colors duration-200"
                                        >
                                          <Trash2 className="size-4 mr-2 text-red-500" />
                                          Eliminar
                                        </DropdownMenuItem>
                                      )}
                                    </DropdownMenuContent>
                                  </DropdownMenu>
                                </div>
                              )}

                              <DeleteMessageModal
                                messageId={message.id}
                                workspaceId={workspaceId}
                                open={deleteModal}
                                onOpenChange={setDeleteModal}
                              />
                            </div>

                            {!showAvatar && (
                              <span className="text-xs text-muted-foreground px-1 opacity-0 group-hover:opacity-100 transition-all duration-200">
                                {formatTime(message.createdAt)}
                              </span>
                            )}
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </div>
              ))}
              
              {usersTyping.size > 0 && (
                <div className="space-y-3">
                  {Array.from(usersTyping.entries()).map(([userId, userName]) => {
                    // Buscar el usuario en los mensajes para obtener su avatar
                    const userMessage = messages.find(m => m.senderId === userId)
                    
                    return (
                      <div
                        key={userId}
                        className="flex gap-3 animate-in fade-in slide-in-from-bottom-2 duration-300"
                      >
                        <div className="flex-shrink-0 size-8">
                          <Avatar className="size-8 transition-all duration-200">
                            <AvatarImage src={userMessage?.sender.image || undefined} />
                            <AvatarFallback className="text-xs">
                              {userName.charAt(0).toUpperCase()}
                            </AvatarFallback>
                          </Avatar>
                        </div>
                        
                        <div className="flex flex-col gap-1">
                          <div className="flex items-baseline gap-2 px-1">
                            <span className="text-sm font-semibold">{userName}</span>
                          </div>
                          <div className="bg-muted rounded-2xl rounded-tl-sm px-4 py-3 shadow-sm w-fit">
                            <div className="flex gap-1">
                              <span className="size-2 bg-foreground/60 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                              <span className="size-2 bg-foreground/60 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                              <span className="size-2 bg-foreground/60 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                            </div>
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              )}
              
              <div ref={messagesEndRef} />
            </div>
          )}
        </div>

        {showScrollButton && (
          <div className="absolute bottom-4 right-4 animate-in fade-in slide-in-from-bottom-4 duration-300">
            <Button
              onClick={() => {
                scrollToBottom()
                setNewMessagesCount(0)
              }}
              size="icon"
              className="size-12 rounded-full shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-110 active:scale-95 relative"
            >
              <ArrowDown className="size-5" />
              {newMessagesCount > 0 && (
                <span className="absolute -top-1 -right-1 size-5 rounded-full bg-red-500 text-white text-xs flex items-center justify-center font-medium animate-in zoom-in-50 duration-200">
                  {newMessagesCount}
                </span>
              )}
            </Button>
          </div>
        )}
      </div>

      <div className="flex-shrink-0 border-t bg-background">
        <div className="max-w-4xl mx-auto p-4">
          <div className="flex items-center gap-2">
            <div className="flex-1 flex items-center gap-2 bg-muted rounded-2xl px-4 py-2 relative transition-all duration-200 focus-within:ring-2 focus-within:ring-primary/20">
              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={handleFileUpload}
                className="size-9 hover:bg-background transition-all duration-200 hover:scale-110 flex-shrink-0"
              >
                <Paperclip className="size-5 text-muted-foreground" />
              </Button>

              <Textarea
                ref={textareaRef}
                value={newMessage}
                onChange={handleTextareaChange}
                onKeyDown={handleKeyDown}
                placeholder="Escribe un mensaje..."
                disabled={isSending}
                className="flex-1 min-w-0 border-none shadow-none bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0 px-0 resize-none min-h-[36px] max-h-[120px] py-2"
                maxLength={1000}
                rows={1}
              />

              <div className="relative flex-shrink-0" ref={emojiPickerRef}>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  onClick={() => setShowEmojiPicker(!showEmojiPicker)}
                  className="size-9 hover:bg-background transition-all duration-200 hover:scale-110"
                >
                  <Smile className="size-5 text-muted-foreground" />
                </Button>

                {showEmojiPicker && (
                  <div className="absolute bottom-full right-0 mb-2 bg-background border rounded-lg shadow-lg p-3 w-64 z-50 animate-in fade-in zoom-in-95 slide-in-from-bottom-2 duration-200">
                    <div className="grid grid-cols-5 gap-2">
                      {commonEmojis.map((emoji, index) => (
                        <button
                          key={index}
                          type="button"
                          onClick={() => handleEmojiSelect(emoji)}
                          className="text-2xl hover:bg-muted rounded p-1 transition-all duration-200 hover:scale-125"
                        >
                          {emoji}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            <Button
              type="button"
              onClick={handleSendMessage}
              disabled={!newMessage.trim() || isSending}
              size="icon"
              className="size-10 rounded-full shrink-0 bg-primary text-primary-foreground hover:bg-primary/90 disabled:bg-muted disabled:text-muted-foreground transition-all duration-200 hover:scale-110 active:scale-95"
            >
              {isSending ? (
                <Loader2 className="size-4 animate-spin" />
              ) : (
                <Send className="size-5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              )}
            </Button>
          </div>

          <p className="text-xs text-muted-foreground text-center mt-2 animate-in fade-in duration-300 delay-100">
            Presiona <kbd className="px-1.5 py-0.5 bg-muted rounded text-xs font-mono">Enter</kbd> para enviar,{" "}
            <kbd className="px-1.5 py-0.5 bg-muted rounded text-xs font-mono">Shift+Enter</kbd> para nueva línea
          </p>
        </div>
      </div>
    </div>
  )
}