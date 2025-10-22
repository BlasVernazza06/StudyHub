"use client"

import * as React from "react"
import { Check, ChevronsUpDown, Plus } from "lucide-react"
import { useRouter, usePathname } from "next/navigation"

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"

interface Workspace {
  id: string
  name: string
  description?: string | null
}

interface WorkspaceSwitcherProps {
  workspaces: Workspace[]
}

export function WorkspaceSwitcher({ 
  workspaces
}: WorkspaceSwitcherProps) {
  const router = useRouter()
  const pathname = usePathname()
  
  // Extraer el workspaceId desde la URL actual
  const currentWorkspaceId = React.useMemo(() => {
    const match = pathname.match(/\/workspace\/([^\/]+)/)
    return match ? match[1] : null
  }, [pathname])
  
  // Encontrar el workspace actual
  const currentWorkspace = workspaces.find(w => w.id === currentWorkspaceId)
  
  // Limitar a 3 workspaces en el dropdown (excluyendo el actual)
  const otherWorkspaces = workspaces
    .filter(w => w.id !== currentWorkspaceId)
    .slice(0, 3)

  const handleWorkspaceChange = (workspaceId: string) => {
    router.push(`/dashboard/workspace/${workspaceId}`)
  }

  const handleCreateWorkspace = () => {
    router.push('/dashboard/workspaces/new')
  }

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <SidebarMenuButton
              size="lg"
              className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
            >
              <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <span className="text-sm font-semibold">
                  {currentWorkspace?.name?.[0]?.toUpperCase() || 'W'}
                </span>
              </div>
              <div className="grid flex-1 text-left text-sm leading-tight">
                <span className="truncate font-semibold">
                  {currentWorkspace?.name || 'Seleccionar Workspace'}
                </span>
                <span className="truncate text-xs text-muted-foreground">
                  {currentWorkspace?.description || 'Sin descripción'}
                </span>
              </div>
              <ChevronsUpDown className="ml-auto" />
            </SidebarMenuButton>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            className="w-[--radix-dropdown-menu-trigger-width] min-w-56 rounded-lg"
            align="start"
            side="bottom"
            sideOffset={4}
          >
            <DropdownMenuLabel className="text-xs text-muted-foreground">
              Workspaces
            </DropdownMenuLabel>
            
            {currentWorkspace && (
              <>
                <DropdownMenuItem
                  className="gap-2 p-2 hover:bg-accent"
                >
                  <div className="flex size-6 items-center justify-center rounded-sm bg-primary ">
                    <span className="text-xs font-semibold">
                      {currentWorkspace.name[0]?.toUpperCase()}
                    </span>
                  </div>
                  <span className="font-medium">{currentWorkspace.name}</span>
                  <Check className="ml-auto text-primary" />
                </DropdownMenuItem>
                {otherWorkspaces.length > 0 && <DropdownMenuSeparator />}
              </>
            )}

            {otherWorkspaces.map((workspace) => (
              <DropdownMenuItem
                key={workspace.id}
                onClick={() => handleWorkspaceChange(workspace.id)}
                className="gap-2 p-2 cursor-pointer"
              >
                <div className="flex size-6 items-center justify-center rounded-sm bg-muted">
                  <span className="text-xs font-semibold">
                    {workspace.name[0]?.toUpperCase()}
                  </span>
                </div>
                <span>{workspace.name}</span>
              </DropdownMenuItem>
            ))}

            <DropdownMenuSeparator />
            
            <DropdownMenuItem
              onClick={handleCreateWorkspace}
              className="gap-2 p-2 cursor-pointer"
            >
              <div className="flex size-6 items-center justify-center rounded-md border bg-background">
                <Plus className="size-4" />
              </div>
              <div className="font-medium text-muted-foreground">
                Crear Workspace
              </div>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  )
}