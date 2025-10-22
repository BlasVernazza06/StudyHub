'use client'

import { useState} from 'react'
import { ChevronDown, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from '@/components/ui/input';
import {
  DropdownMenu,
  DropdownMenuSeparator,
  DropdownMenuLabel,
  DropdownMenuContent,
  DropdownMenuTrigger,
  DropdownMenuItem
} from '@/components/ui/dropdown-menu';
import { createWorkspace } from '@/lib/actions/workspace-actions';
import { CreateWorkspaceInput } from "@/lib/schema/workspace_schema";
import { useRouter } from 'next/navigation';
import { Textarea } from '@/components/ui/textarea';

export default function AddWorkspace() {
  const [addWorkspaceModal, setAddWorkspaceModal] = useState(false);
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)
    setError(null)

    const formData = new FormData(e.currentTarget)
    
    const input: CreateWorkspaceInput = {
      name: formData.get('name') as string,
      description: formData.get('description') as string || undefined,
      color: formData.get('color') as string,
      icon: formData.get('icon') as string || undefined,
    }

    try {
      const workspace = await createWorkspace(input)
      router.push(`/dashboard/workspace/${workspace.id}`)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al crear workspace')
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      {/* Card principal */}
      <Card className="h-max border-2 border-dashed border-muted-foreground/25 hover:border-primary/50 hover:shadow-lg transition-all cursor-pointer group">
        <CardContent className="flex flex-col items-center justify-center px-2">
          <div className="flex flex-col items-center gap-4 text-center">
            <div className="size-12 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
              <Plus className="size-6 text-primary" />
            </div>
            <div className="space-y-2">
              <p className="font-medium text-foreground">Crear Workspace</p>
              <p className="text-sm text-muted-foreground">
                Organiza tus proyectos y materiales
              </p>
            </div>
            <Button 
              variant="default" 
              size="sm"
              className="mt-2 text-foreground"
              onClick={() => setAddWorkspaceModal(true)}
            >
              Crear Nuevo
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Modal */}
      {addWorkspaceModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          {/* Overlay */}
          <div 
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setAddWorkspaceModal(false)}
          />

          {/* Card del modal */}
          <Card className='relative w-full max-w-md mx-4 z-10'>
            <CardHeader>
              <p className="text-lg font-semibold">Crear un nuevo Workspace</p>
            </CardHeader>

            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Nombre del Workspace */}
                <div className="space-y-2">
                  <label htmlFor="workspace-name" className="text-sm font-medium">
                    Nombre del Workspace
                  </label>
                  <Input 
                    id="workspace-name"
                    name='name'
                    type="text"
                    required
                    maxLength={50} 
                    placeholder="Ej: Diseño de Producto"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="workspace-name" className="text-sm font-medium">
                    Descripcion
                  </label>
                  <Textarea 
                    id="workspace-name"
                    name='description'
                    maxLength={500}
                    rows={3} 
                    placeholder="Describe tu Workspace"
                  />
                </div>
                
                <div className="space-y-2">
                  <label htmlFor="workspace-name" className="text-sm font-medium">
                    Color
                  </label>
                  <Input 
                    id="workspace-name"
                    name='color'
                    defaultValue={"#3B82F6"}
                    placeholder="Describe tu Workspace"
                  />
                </div>
                
                <div className="space-y-2">
                  <label htmlFor="workspace-name" className="text-sm font-medium">
                    Emoji
                  </label>
                  <Input 
                    id="workspace-name"
                    name='icon'
                    maxLength={2}
                    placeholder="📁"

                  />
                </div>

                {/* Dropdown de ejemplo */}
                {/* Botones */}
                <div className="flex gap-2 justify-end">
                  <Button variant="outline" onClick={() => setAddWorkspaceModal(false)}>
                    Cancelar
                  </Button>
                  <Button type="submit" variant="default" disabled={loading}>
                    {loading ? "Creando..." : "Crear"}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      )}
    </>
  );
}
