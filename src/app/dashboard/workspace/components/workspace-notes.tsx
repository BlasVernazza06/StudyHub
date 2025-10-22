"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Plus, Search, StickyNote, X } from "lucide-react"
import { createNote, togglePinNote } from "@/lib/actions/workspace-notes-actions"
import type { Note } from "@/generated/prisma"
import { useRouter } from "next/navigation"
import NoteCard from "./notes-card"
import { NoteEditor } from "./note-editor"
import { pusherClient } from "@/lib/pusher/pusher-client"

type WorkspaceNotesProps = {
  workspaceId: string
  initialNotes: Note[]
}

type PusherNoteCreatedEvent = {
  id: string
  title: string
  content: string | null
  isPinned: boolean
  createdAt: string
  updatedAt: string
  workspaceId: string
}

type PusherNoteUpdatedEvent = PusherNoteCreatedEvent

type PusherNoteDeletedEvent = {
  noteId: string
}

type PusherNotePinnedEvent = {
  noteId: string
  isPinned: boolean
}

export function WorkspaceNotes({ workspaceId, initialNotes }: WorkspaceNotesProps) {
  const router = useRouter()
  const [notes, setNotes] = useState<Note[]>(initialNotes)
  const [selectedNote, setSelectedNote] = useState<Note | null>(null)
  const [searchQuery, setSearchQuery] = useState("")
  const [isCreating, setIsCreating] = useState(false)

  useEffect(() => {
    const channel = pusherClient.subscribe(`workspace-${workspaceId}`)

    channel.bind("note-created", (data: PusherNoteCreatedEvent) => {
      const newNote: Note = {
        id: data.id,
        title: data.title,
        content: data.content,
        isPinned: data.isPinned,
        createdAt: new Date(data.createdAt),
        updatedAt: new Date(data.updatedAt),
        workspaceId: data.workspaceId,
      }

      setNotes((prev) => {
        if (prev.some((n) => n.id === newNote.id)) return prev
        return [newNote, ...prev]
      })
    })

    channel.bind("note-updated", (data: PusherNoteUpdatedEvent) => {
      setNotes((prev) =>
        prev.map((n) =>
          n.id === data.id
            ? {
                ...n,
                title: data.title,
                content: data.content,
                updatedAt: new Date(data.updatedAt),
              }
            : n,
        ),
      )

      if (selectedNote?.id === data.id) {
        setSelectedNote((prev) =>
          prev
            ? {
                ...prev,
                title: data.title,
                content: data.content,
                updatedAt: new Date(data.updatedAt),
              }
            : null,
        )
      }
    })

    channel.bind("note-deleted", (data: PusherNoteDeletedEvent) => {
      setNotes((prev) => prev.filter((n) => n.id !== data.noteId))
      if (selectedNote?.id === data.noteId) {
        setSelectedNote(null)
      }
    })

    channel.bind("note-pinned", (data: PusherNotePinnedEvent) => {
      setNotes((prev) => prev.map((n) => (n.id === data.noteId ? { ...n, isPinned: data.isPinned } : n)))

      if (selectedNote?.id === data.noteId) {
        setSelectedNote((prev) => (prev ? { ...prev, isPinned: data.isPinned } : null))
      }
    })

    return () => {
      channel.unbind_all()
      channel.unsubscribe()
    }
  }, [workspaceId, selectedNote])

  const handleCreateNote = async () => {
    setIsCreating(true)
    try {
      const newNote = await createNote(workspaceId)
      setNotes([newNote, ...notes])
      setSelectedNote(newNote)
      router.refresh()
    } catch (error) {
      console.error("Error creating note:", error)
      alert("Error al crear la nota")
    } finally {
      setIsCreating(false)
    }
  }

  const handleDeleteNote = (noteId: string) => {
    setNotes(notes.filter((n) => n.id !== noteId))
    if (selectedNote?.id === noteId) {
      setSelectedNote(null)
    }
  }

  const handleUpdateNote = (updatedNote: Note) => {
    setNotes(notes.map((n) => (n.id === updatedNote.id ? updatedNote : n)))
    setSelectedNote(updatedNote)
  }

  const handleToggleFavorite = async (noteId: string) => {
    try {
      const updatedNote = await togglePinNote(noteId, workspaceId)

      setNotes(notes.map((n) => (n.id === noteId ? updatedNote : n)))

      if (selectedNote?.id === noteId) {
        setSelectedNote(updatedNote)
      }

      router.refresh()
    } catch (error) {
      console.error("Error toggling pin:", error)
      alert("Error al fijar/desfijar la nota")
    }
  }

  const filteredNotes = notes.filter((note) => {
    if (searchQuery === "") return true

    const query = searchQuery.toLowerCase()
    const matchesTitle = note.title.toLowerCase().includes(query)
    const matchesContent = note.content?.toLowerCase().includes(query) ?? false

    return matchesTitle || matchesContent
  })

  const sortedNotes = [...filteredNotes].sort((a, b) => {
    if (a.isPinned && !b.isPinned) return -1
    if (!a.isPinned && b.isPinned) return 1

    return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
  })

  return (
    <div className="h-full flex ">
      <aside className="w-80 border-r border-border/40 flex flex-col bg-background/80 backdrop-blur-sm">
        <div className="p-4 px-5 border-b border-border/40 space-y-3">
          <div className="flex items-center justify-between animate-in fade-in slide-in-from-top-2 duration-300">
            <div className="flex items-center gap-2">
              <div className="size-8 rounded-lg bg-primary/10 flex items-center justify-center">
                <StickyNote className="h-4 w-4 text-primary" />
              </div>
              <h2 className="font-semibold text-lg">Notas</h2>
            </div>
            <Button
              size="sm"
              variant="default"
              onClick={handleCreateNote}
              disabled={isCreating}
              className="text-white shadow-md hover:shadow-lg transition-all duration-200 hover:scale-105"
            >
              <Plus className="h-4 w-4 mr-2" />
              {isCreating ? "Creando..." : "Crear"}
            </Button>
          </div>

          <div className="relative animate-in fade-in slide-in-from-top-2 duration-300 delay-100">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Buscar notas..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 pr-9 transition-all duration-200 focus:ring-2 focus:ring-primary/20"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-red-500 transition-colors duration-200"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        <ScrollArea className="flex">
          <div className="p-3 space-y-2 w-max">
            {sortedNotes.length > 0 ? (
              sortedNotes.map((note, index) => (
                <div
                  key={note.id}
                  className="animate-in fade-in slide-in-from-left-2 duration-300"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <NoteCard
                    note={note}
                    workspaceId={workspaceId}
                    isSelected={selectedNote?.id === note.id}
                    onSelect={setSelectedNote}
                    onToggleFavorite={handleToggleFavorite}
                    onDelete={handleDeleteNote}
                  />
                </div>
              ))
            ) : (
              <div className="p-8 text-center animate-in fade-in zoom-in-95 duration-500">
                <div className="size-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <StickyNote className="h-8 w-8 text-primary/50" />
                </div>
                <p className="text-muted-foreground text-lg font-medium">
                  {searchQuery ? "No se encontraron notas" : "No hay notas aún"}
                </p>
                {searchQuery && (
                  <p className="text-xs text-muted-foreground mt-1">Intenta con otros términos de búsqueda</p>
                )}
              </div>
            )}
          </div>
        </ScrollArea>
      </aside>

      <div className="flex-1 overflow-hidden">
        {selectedNote ? (
          <div className="h-full animate-in fade-in slide-in-from-right-2 duration-300">
            <NoteEditor
              note={{
                ...selectedNote,
                content: selectedNote.content ?? "",
              }}
              onUpdate={(updatedNote) => {
                handleUpdateNote({
                  ...selectedNote,
                  ...updatedNote,
                })
              }}
            />
          </div>
        ) : (
          <div className="h-full flex items-center justify-center text-muted-foreground bg-gradient-to-br from-background to-primary/5">
            <div className="text-center animate-in fade-in zoom-in-95 duration-500">
              <div className="size-20 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-6 animate-pulse">
                <StickyNote className="h-10 w-10 text-primary/50" />
              </div>
              <p className="text-lg font-medium">No hay nota seleccionada</p>
              <p className="text-sm mt-1">Crea o selecciona una nota para comenzar</p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
