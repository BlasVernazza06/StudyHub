// app/dashboard/workspace/[id]/page.tsx
import NavLinksPages from "@/components/nav-links-pages"
import { Input } from "@/components/ui/input"
import { getWorkspaceById } from "@/lib/actions/workspace-actions"
import { Search } from "lucide-react"
import { WorkspaceTabs } from "../components/workspace-tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import AddUserButton from "../components/add-user-button"

export default async function WorkspacePage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const workspace = await getWorkspaceById(id)

  return (
    <div className="h-full flex flex-col overflow-hidden">
      {/* Header - altura fija */}
      <header className="flex-shrink-0 bg-background border-b">
        <div className="flex items-end justify-between px-10 py-6">
          <div className="flex gap-4">
            <NavLinksPages workspace={workspace} />
          </div>

          <div className="flex items-center gap-4">
            {/* Search input - Desktop */}
            <div className="relative hidden lg:flex items-center">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Buscar en workspace..." className="pl-9 w-64 h-9" />
            </div>

            {/* Avatares y botón agregar */}
            <div className="flex items-center gap-3">
              <div className="flex -space-x-2">
                {workspace.members.slice(0, 4).map((member: { id: string; user: { name?: string; image: string } }) => (
                  <div key={member.id} className="relative group">
                    <Avatar className="size-8 border-2 border-background">
                      <AvatarImage src={member.user.image || undefined} alt={member.user.name} />
                      <AvatarFallback className="text-xs">{member.user.name?.[0] || "?"}</AvatarFallback>
                    </Avatar>
                    {/* Tooltip */}
                    <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-2 py-1 rounded bg-gray-900 text-white text-xs opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10 pointer-events-none">
                      {member.user.name || "Desconocido"}
                      <div className="absolute top-full left-1/2 -translate-x-1/2 -mt-1 border-4 border-transparent border-t-gray-900"></div>
                    </div>
                  </div>
                ))}
                {workspace.members.length > 4 && (
                  <div className="size-8 rounded-full bg-muted border-2 border-background flex items-center justify-center">
                    <span className="text-xs font-medium">+{workspace.members.length - 4}</span>
                  </div>
                )}
              </div>
              <AddUserButton workspaceId={workspace.id} />
            </div>
          </div>
        </div>
      </header>

      {/* Main - ocupa el resto del espacio y contiene el scroll */}
      <main className="flex-1 min-h-0 overflow-hidden">
        <WorkspaceTabs workspaceId={id} />
      </main>
    </div>
  )
}
