"use client"

import type React from "react"

import { Card, CardHeader, CardContent } from "@/components/ui/card"
import Link from "next/link"
import type { WorkspaceWithRelations } from "@/lib/types/workspace"
import { EllipsisVertical, Pencil, Trash2, UserPlus, Settings, FileText, Paperclip, MessageSquare } from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useState } from "react"
import EditWorkspaceModal from "./edit-workspace-modal"
import DeleteWorkspaceModal from "./delete-workspace-modal"
import AddUserButton from "../workspace/components/add-user-button"

export default function WorkspaceCard({ workspace }: { workspace: WorkspaceWithRelations }) {
  const [showEditModal, setShowEditModal] = useState(false)
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [showInviteModal, setShowInviteModal] = useState(false)

  const handleMenuClick = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
  }

  return (
    <>
      <Link href={`/dashboard/workspace/${workspace.id}`} className="h-full block">
        <Card className="h-full pt-0 pb-6 overflow-hidden hover:shadow-xl transition-all duration-300 hover:scale-[1.03] cursor-pointer flex flex-col relative group animate-in fade-in-0 zoom-in-95 duration-500">
          {/* Header con color/icono del workspace */}
          <CardHeader
            className="p-0 h-40 flex items-center justify-center flex-shrink-0 relative transition-all duration-300 group-hover:h-44"
            style={{ backgroundColor: workspace.color || "#3B82F6" }}
          >
            <div className="text-7xl group-hover:scale-110 transition-transform duration-300">
              {workspace.icon || "📁"}
            </div>

            <div
              className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-[-4px] group-hover:translate-y-0"
              onClick={handleMenuClick}
            >
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button className="p-2 rounded-lg bg-black/20 hover:bg-black/30 backdrop-blur-sm transition-all duration-200 hover:scale-110">
                    <EllipsisVertical className="size-5 text-white" />
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-48 animate-in fade-in-0 zoom-in-95 duration-200">
                  <DropdownMenuItem
                    onClick={() => setShowEditModal(true)}
                    className="cursor-pointer hover:bg-accent/50 transition-colors group/item"
                  >
                    <Pencil className="size-4 mr-2 group-hover/item:text-primary transition-colors" />
                    <span className="group-hover/item:translate-x-0.5 transition-transform inline-block">
                      Editar workspace
                    </span>
                  </DropdownMenuItem>

                  <DropdownMenuItem className="cursor-pointer hover:bg-accent/50 transition-colors group/item">
                    <UserPlus className="size-4 mr-2 group-hover/item:text-primary transition-colors" />
                    <span className="group-hover/item:translate-x-0.5 transition-transform inline-block">
                      Invitar miembros
                    </span>
                  </DropdownMenuItem>

                  <DropdownMenuItem className="cursor-pointer hover:bg-accent/50 transition-colors group/item">
                    <Settings className="size-4 mr-2 group-hover/item:text-primary transition-colors" />
                    <span className="group-hover/item:translate-x-0.5 transition-transform inline-block">
                      Configuración
                    </span>
                  </DropdownMenuItem>

                  <DropdownMenuSeparator />

                  <DropdownMenuItem
                    onClick={() => setShowDeleteModal(true)}
                    className="cursor-pointer text-destructive focus:text-destructive hover:bg-destructive/20 transition-colors group/item"
                  >
                    <Trash2 className="size-4 mr-2 group-hover/item:scale-110 transition-transform" />
                    <span className="group-hover/item:translate-x-0.5 transition-transform inline-block">
                      Eliminar workspace
                    </span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </CardHeader>

          {/* Contenido */}
          <CardContent className="p-4 flex-1 flex flex-col">
            {/* Nombre */}
            <h3 className="font-semibold text-lg mb-1 truncate group-hover:text-primary transition-colors">
              {workspace.name}
            </h3>

            {/* Descripción */}
            {workspace.description && (
              <p className="text-sm text-muted-foreground mb-3 line-clamp-2 flex-1">{workspace.description}</p>
            )}

            <div className="flex items-center gap-3 text-xs text-muted-foreground mb-3">
              <div className="flex items-center gap-1 hover:text-primary transition-colors group/stat">
                <FileText className="size-3.5 group-hover/stat:scale-110 transition-transform" />
                <span className="font-medium">{workspace._count.notes}</span>
              </div>
              <div className="flex items-center gap-1 hover:text-primary transition-colors group/stat">
                <Paperclip className="size-3.5 group-hover/stat:scale-110 transition-transform" />
                <span className="font-medium">{workspace._count.files}</span>
              </div>
              <div className="flex items-center gap-1 hover:text-primary transition-colors group/stat">
                <MessageSquare className="size-3.5 group-hover/stat:scale-110 transition-transform" />
                <span className="font-medium">{workspace._count.messages}</span>
              </div>
            </div>

            <div className="flex items-center gap-2 mt-auto">
              <div className="flex -space-x-2">
                {workspace.members.slice(0, 4).map((member, index) => (
                  <div
                    key={member.id}
                    className="w-7 h-7 rounded-full border-2 border-white overflow-hidden bg-gray-300 hover:scale-110 hover:z-10 transition-all duration-200 hover:border-primary"
                    title={member.user.name}
                    style={{
                      animationDelay: `${index * 50}ms`,
                      animation: "fadeIn 0.3s ease-out forwards",
                    }}
                  >
                    {member.user.image ? (
                      <img
                        src={member.user.image || "/placeholder.svg"}
                        alt={member.user.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-xs font-medium bg-gradient-to-br from-primary to-primary/70 text-white">
                        {member.user.name.charAt(0).toUpperCase()}
                      </div>
                    )}
                  </div>
                ))}
                {workspace.members.length > 4 && (
                  <div className="w-7 h-7 rounded-full border-2 border-white bg-gradient-to-br from-muted to-muted-foreground/20 flex items-center justify-center text-xs font-medium text-foreground hover:scale-110 transition-transform duration-200">
                    +{workspace.members.length - 4}
                  </div>
                )}
              </div>
              <span className="text-xs text-muted-foreground">
                {workspace.members.length} {workspace.members.length === 1 ? "miembro" : "miembros"}
              </span>
            </div>
          </CardContent>
        </Card>
      </Link>

      {/* Modales */}
      <EditWorkspaceModal workspace={workspace} open={showEditModal} onOpenChange={setShowEditModal} />

      <DeleteWorkspaceModal workspace={workspace} open={showDeleteModal} onOpenChange={setShowDeleteModal} />
    </>
  )
}
