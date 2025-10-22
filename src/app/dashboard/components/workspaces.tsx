import { getWorkspaces } from "@/lib/actions/workspace-actions"
import WorkspaceCard from "./workspace-card"
import AddWorkspace from "./add-workspace-modal"
import { Sparkles } from "lucide-react"

export default async function Workspaces() {
  const workspaces = await getWorkspaces()

  if (!workspaces.length) {
    return (
      <div className="col-span-full w-full text-center py-16 animate-in fade-in-0 zoom-in-95 duration-500">
        <div className="flex flex-col items-center gap-4 max-w-md mx-auto">
          <div className="size-20 rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center">
            <Sparkles className="size-10 text-primary" />
          </div>
          <h2 className="text-2xl font-bold">No tienes workspaces</h2>
          <p className="text-muted-foreground mb-4">Crea tu primer workspace para comenzar a organizar tus proyectos</p>
          <AddWorkspace />
        </div>
      </div>
    )
  }

  return (
    <>
      {/* Primero los workspaces existentes */}
      {workspaces.map((workspace, index) => (
        <div
          key={workspace.id}
          style={{
            animationDelay: `${index * 100}ms`,
          }}
        >
          <WorkspaceCard workspace={workspace} />
        </div>
      ))}

      {/* Al final el botón para agregar nuevo */}
      <div
        style={{
          animationDelay: `${workspaces.length * 100}ms`,
        }}
      >
        <AddWorkspace />
      </div>
    </>
  )
}
