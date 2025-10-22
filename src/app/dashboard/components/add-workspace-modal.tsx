"use client"

import type React from "react"

import { useState } from "react"
import { Plus, Sparkles, Palette, Smile, FileText } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { createWorkspace } from "@/lib/actions/workspace-actions"
import type { CreateWorkspaceInput } from "@/lib/schema/workspace_schema"
import { useRouter } from "next/navigation"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"

export default function AddWorkspace() {
  const [addWorkspaceModal, setAddWorkspaceModal] = useState(false)
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)
    setError(null)

    const formData = new FormData(e.currentTarget)

    const input: CreateWorkspaceInput = {
      name: formData.get("name") as string,
      description: (formData.get("description") as string) || undefined,
      color: formData.get("color") as string,
      icon: (formData.get("icon") as string) || undefined,
    }

    try {
      const workspace = await createWorkspace(input)
      router.push(`/dashboard/workspace/${workspace.id}`)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error al crear workspace")
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <Card className="h-max border-2 border-dashed border-muted-foreground/25 hover:border-primary/50 hover:shadow-xl transition-all duration-300 cursor-pointer group hover:scale-105 animate-in fade-in-0 zoom-in-95 duration-500 bg-gradient-to-br from-background to-muted/20">
        <CardContent className="flex flex-col items-center justify-center px-2 py-8">
          <div className="flex flex-col items-center gap-4 text-center">
            <div className="size-16 rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center group-hover:from-primary/30 group-hover:to-primary/10 transition-all duration-300 group-hover:scale-110 group-hover:rotate-3">
              <Plus className="size-8 text-primary group-hover:rotate-90 transition-transform duration-300" />
            </div>
            <div className="space-y-2">
              <p className="font-semibold text-foreground group-hover:text-primary transition-colors">
                Crear Workspace
              </p>
              <p className="text-sm text-muted-foreground">Organiza tus proyectos y materiales</p>
            </div>
            <Button
              variant="default"
              size="sm"
              className="mt-2 text-white group-hover:scale-105 transition-all duration-200 shadow-sm hover:shadow-md"
              onClick={() => setAddWorkspaceModal(true)}
            >
              <Sparkles className="size-4 mr-2" />
              Crear Nuevo
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Modal */}
      {addWorkspaceModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center animate-in fade-in-0 duration-200">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setAddWorkspaceModal(false)} />

          <Card className="relative w-full max-w-md mx-4 z-10 animate-in fade-in-0 zoom-in-95 slide-in-from-bottom-4 duration-300 shadow-2xl">
            <div className="p-6 border-b">
              <div className="flex items-center gap-3">
                <div className="size-10 rounded-xl bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center">
                  <Sparkles className="size-5 text-primary" />
                </div>
                <div>
                  <p className="text-lg font-semibold">Crear un nuevo Workspace</p>
                  <p className="text-sm text-muted-foreground">Configura tu espacio de trabajo</p>
                </div>
              </div>
            </div>

            <CardContent className="pt-6">
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="workspace-name" className="text-sm font-medium flex items-center gap-2">
                    <FileText className="size-4" />
                    Nombre del Workspace
                  </Label>
                  <Input
                    id="workspace-name"
                    name="name"
                    type="text"
                    required
                    maxLength={50}
                    placeholder="Ej: Diseño de Producto"
                    className="transition-all duration-200 focus:ring-2 focus:ring-primary/20"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="workspace-description" className="text-sm font-medium">
                    Descripción
                  </Label>
                  <Textarea
                    id="workspace-description"
                    name="description"
                    maxLength={500}
                    rows={3}
                    placeholder="Describe tu Workspace"
                    className="transition-all duration-200 focus:ring-2 focus:ring-primary/20 resize-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="workspace-color" className="text-sm font-medium flex items-center gap-2">
                      <Palette className="size-4" />
                      Color
                    </Label>
                    <Input
                      id="workspace-color"
                      name="color"
                      type="color"
                      defaultValue={"#3B82F6"}
                      className="h-10 cursor-pointer transition-all duration-200 hover:scale-105"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="workspace-icon" className="text-sm font-medium flex items-center gap-2">
                      <Smile className="size-4" />
                      Emoji
                    </Label>
                    <Input
                      id="workspace-icon"
                      name="icon"
                      maxLength={2}
                      placeholder="📁"
                      className="text-center text-2xl transition-all duration-200 focus:ring-2 focus:ring-primary/20"
                    />
                  </div>
                </div>

                {error && (
                  <div className="p-3 bg-destructive/10 border border-destructive/20 rounded-lg text-destructive text-sm animate-in fade-in-0 slide-in-from-top-2 duration-300">
                    {error}
                  </div>
                )}

                {/* Botones */}
                <div className="flex gap-2 justify-end pt-2">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setAddWorkspaceModal(false)}
                    className="transition-all duration-200 hover:bg-accent"
                  >
                    Cancelar
                  </Button>
                  <Button
                    type="submit"
                    variant="default"
                    disabled={loading}
                    className="transition-all duration-200 hover:scale-105"
                  >
                    {loading ? "Creando..." : "Crear"}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      )}
    </>
  )
}
