"use client"

import { useState, useEffect } from "react"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Bold, Italic, List, ListOrdered, Code, Eye, Edit3 } from "lucide-react"
import { updateNote } from "@/lib/actions/workspace-notes-actions"

interface Note {
  id: string
  title: string
  content: string
  createdAt: Date
  updatedAt: Date
  workspaceId: string
}

interface NoteEditorProps {
  note: Note
  onUpdate: (note: Note) => void
}

export function NoteEditor({ note, onUpdate }: NoteEditorProps) {
  const [title, setTitle] = useState(note.title)
  const [content, setContent] = useState(note.content)
  const [viewMode, setViewMode] = useState<"edit" | "preview">("edit")

  useEffect(() => {
    setTitle(note.title)
    setContent(note.content)
  }, [note])

  // --- Auto guardado optimista ---
  useEffect(() => {
    const timer = setTimeout(async () => {
      if (title !== note.title || content !== note.content) {
        onUpdate({
          ...note,
          title,
          content,
          updatedAt: new Date(),
        })
        try {
          await updateNote(note.id, note.workspaceId, { title, content })
        } catch (error) {
          console.error("Error updating note:", error)
        }
      }
    }, 700)
    return () => clearTimeout(timer)
  }, [title, content, note])

  // --- Inserción de formato Markdown ---
  const insertMarkdown = (syntax: string, placeholder = "") => {
    const textarea = document.querySelector("textarea") as HTMLTextAreaElement
    if (!textarea) return

    const start = textarea.selectionStart
    const end = textarea.selectionEnd
    const selectedText = content.substring(start, end) || placeholder
    const before = content.substring(0, start)
    const after = content.substring(end)

    let newText = ""
    let cursorPos = start

    switch (syntax) {
      case "bold":
        newText = `${before}**${selectedText}**${after}`
        cursorPos = start + 2
        break
      case "italic":
        newText = `${before}*${selectedText}*${after}`
        cursorPos = start + 1
        break
      case "code":
        newText = `${before}\`${selectedText}\`${after}`
        cursorPos = start + 1
        break
      case "list":
        newText = `${before}\n- ${selectedText}${after}`
        cursorPos = start + 3
        break
      case "ordered":
        newText = `${before}\n1. ${selectedText}${after}`
        cursorPos = start + 4
        break
    }

    setContent(newText)
    setTimeout(() => {
      textarea.focus()
      textarea.setSelectionRange(cursorPos, cursorPos)
    }, 0)
  }

  // --- Parser Markdown funcional ---
  const renderPreview = (markdown: string) => {
    let html = markdown

    // Encabezados
    html = html.replace(/^### (.*$)/gim, '<h3 class="text-lg font-semibold mt-4 mb-2">$1</h3>')
    html = html.replace(/^## (.*$)/gim, '<h2 class="text-xl font-semibold mt-6 mb-3">$1</h2>')
    html = html.replace(/^# (.*$)/gim, '<h1 class="text-2xl font-bold mt-8 mb-4">$1</h1>')

    // Bold / Italic
    html = html.replace(/\*\*\*(.*?)\*\*\*/g, "<strong><em>$1</em></strong>")
    html = html.replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
    html = html.replace(/\*(.*?)\*/g, "<em>$1</em>")

    // Code inline
    html = html.replace(/`(.*?)`/g, '<code class="bg-muted px-1.5 py-0.5 rounded text-sm">$1</code>')

    // Listas ordenadas y no ordenadas (mejoradas)
    html = html.replace(/^- (.*$)/gim, '<ul class="list-disc ml-5 mb-2"><li>$1</li></ul>')
    html = html.replace(/^\d+\. (.*$)/gim, '<ol class="list-decimal ml-5 mb-2"><li>$1</li></ol>')

    // Enlaces
    html = html.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" class="text-primary hover:underline" target="_blank">$1</a>')

    // Párrafos
    html = html
      .split(/\n{2,}/)
      .map((block) => {
        if (block.trim().match(/^<\/?(h\d|ul|ol|li|code|strong|em|a)/)) return block
        return `<p class="mb-3 leading-relaxed">${block}</p>`
      })
      .join("\n")

    return html
  }

  return (
    <div className="h-full flex flex-col bg-background rounded-xl shadow-sm overflow-hidden">
      {/* Header */}
      <div className="p-5 border-b border-border/40 space-y-4">
        <Input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="text-2xl font-bold border-0 pl-2 focus-visible:ring-2 focus-visible:ring-primary/20 transition-all duration-200"
          placeholder="Untitled Note"
        />

        <div className="flex items-center gap-2 justify-between">
          <Tabs value={viewMode} onValueChange={(v) => setViewMode(v as "edit" | "preview")}>
            <TabsList className="h-8 bg-muted/50">
              <TabsTrigger value="edit" className="gap-2 text-xs">
                <Edit3 className="h-3 w-3" /> Edit
              </TabsTrigger>
              <TabsTrigger value="preview" className="gap-2 text-xs">
                <Eye className="h-3 w-3" /> Preview
              </TabsTrigger>
            </TabsList>
          </Tabs>

          {viewMode === "edit" && (
            <div className="flex items-center gap-1 ml-4">
              <Button variant="ghost" size="sm" onClick={() => insertMarkdown("bold")} className="h-8 w-8 p-0">
                <Bold className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="sm" onClick={() => insertMarkdown("italic")} className="h-8 w-8 p-0">
                <Italic className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="sm" onClick={() => insertMarkdown("code")} className="h-8 w-8 p-0">
                <Code className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="sm" onClick={() => insertMarkdown("list")} className="h-8 w-8 p-0">
                <List className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="sm" onClick={() => insertMarkdown("ordered")} className="h-8 w-8 p-0">
                <ListOrdered className="h-4 w-4" />
              </Button>
            </div>
          )}
        </div>
      </div>

      {/* Editor / Preview */}
      <div className="flex-1 overflow-y-auto p-6 bg-muted/10">
        {viewMode === "edit" ? (
          <Textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="min-h-full resize-none border-0 focus-visible:ring-0 focus-visible:ring-offset-0 font-mono text-sm leading-relaxed bg-transparent"
            placeholder="Start writing... (Markdown supported)"
          />
        ) : (
          <div
            className="prose prose-sm dark:prose-invert max-w-none animate-in fade-in duration-300"
            dangerouslySetInnerHTML={{ __html: renderPreview(content) }}
          />
        )}
      </div>

      {/* Footer */}
      <div className="px-6 py-3 border-t border-border/40 text-xs text-muted-foreground bg-muted/30">
        Last edited {new Date(note.updatedAt).toLocaleString()}
      </div>
    </div>
  )
}
