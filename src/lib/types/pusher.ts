// lib/types/pusher.ts

// Eventos de mensajes
export type PusherNewMessageEvent = {
  id: string
  content: string
  sender: {
    id: string
    name: string
    image: string | null
  }
  createdAt: string
  isEdited: boolean
}

export type PusherMessageDeletedEvent = {
  messageId: string
}

// Eventos de tipeo
export type PusherUserTypingEvent = {
  userId: string
  userName: string
  isTyping: boolean
}

// Eventos de notas
export type PusherNoteCreatedEvent = {
  id: string
  title: string
  content: string | null
  isPinned: boolean
  createdAt: string
  updatedAt: string
  workspaceId: string
  authorId: string
}

export type PusherNoteUpdatedEvent = PusherNoteCreatedEvent

export type PusherNoteDeletedEvent = {
  noteId: string
}

export type PusherNotePinnedEvent = {
  noteId: string
  isPinned: boolean
}