'use server'

import { auth } from "../auth";
import { headers } from "next/headers";
import { prisma } from "../prisma";
import { createWorkspaceSchema, CreateWorkspaceInput, updateWorkspaceSchema, UpdateWorkspaceInput } from '@/lib/schema/workspace_schema'
import { revalidatePath } from "next/cache";
import { WorkspaceWithRelations } from "../types/workspace";

export async function createWorkspace(input: CreateWorkspaceInput) {
  // 1. Validar datos
  const validatedData = createWorkspaceSchema.parse(input)
  
  // 2. Verificar autenticación
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session?.user) {
    throw new Error('No autenticado')
  }

  // 3. Crear workspace
  const workspace = await prisma.workspace.create({
    data: {
      name: validatedData.name,
      description: validatedData.description,
      color: validatedData.color,
      icon: validatedData.icon,
      ownerId: session.user.id,
      members: {
        create: {
          userId: session.user.id,
          role: 'OWNER'
        }
      }
    },
    include: {
      members: {
        include: {
          user: {
            select: {
              id: true,
              name: true,
              email: true,
              image: true
            }
          }
        }
      }
    }
  })

  // 4. Revalidar cache
  revalidatePath('/workspaces')

  return workspace
}

export async function updateWorkspace(id: string, input: UpdateWorkspaceInput) {
  // Validar
  const validatedData = updateWorkspaceSchema.parse(input)
  
  // Verificar autenticación
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session?.user) {
    throw new Error('No autenticado')
  }

  // Verificar permisos (solo OWNER o ADMIN pueden editar)
  const member = await prisma.workspaceMember.findUnique({
    where: {
      userId_workspaceId: {
        userId: session.user.id,
        workspaceId: id
      }
    }
  })

  if (!member || (member.role !== 'OWNER' && member.role !== 'ADMIN')) {
    throw new Error('No tienes permisos para editar este workspace')
  }

  // Actualizar
  const workspace = await prisma.workspace.update({
    where: { id },
    data: {
      name: validatedData.name,
      description: validatedData.description || null,
      color: validatedData.color,
      icon: validatedData.icon
    }
  })

  revalidatePath('/dashboard')
  revalidatePath(`/dashboard/workspace/${id}`)
  
  return workspace
}

export async function deleteWorkspace(id: string) {
  const session = await auth.api.getSession({ headers: await headers() })
  
  if (!session?.user) {
    throw new Error('No autenticado')
  }

  // Verificar que sea el owner
  const workspace = await prisma.workspace.findUnique({
    where: { id },
    select: { ownerId: true }
  })

  if (!workspace) {
    throw new Error('Workspace no encontrado')
  }

  if (workspace.ownerId !== session.user.id) {
    throw new Error('Solo el propietario puede eliminar el workspace')
  }

  // Eliminar (cascade eliminará todo lo relacionado)
  await prisma.workspace.delete({
    where: { id }
  })

  revalidatePath('/dashboard')
}

// Obtener todos los workspaces donde el usuario es miembro
export async function getWorkspaces(): Promise<WorkspaceWithRelations[]> {
  //                                    ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
  //                                    👆 AGREGA ESTO
  const session = await auth.api.getSession({ headers: await headers() })
  
  if (!session?.user) {
    throw new Error('No autenticado')
  }

  const workspaces = await prisma.workspace.findMany({
    where: {
      OR: [
        { ownerId: session.user.id },
        { members: { some: { userId: session.user.id } } }
      ]
    },
    include: {
      owner: {
        select: { id: true, name: true, email: true, image: true }
      },
      members: {
        include: {
          user: {
            select: { id: true, name: true, email: true, image: true }
          }
        }
      },
      _count: {
        select: { notes: true, files: true, messages: true, invitations: true }
      }
    },
    orderBy: { updatedAt: 'desc' }
  })

  return workspaces
}

// Obtener un workspace específico por ID
export const getWorkspaceById = async (workspaceId: string) => {
  const session = await auth.api.getSession({ headers: await headers() });

  if (!session?.user) {
    throw new Error("No autorizado");
  }

  const workspace = await prisma.workspace.findUnique({
    where: { id: workspaceId },
    include: {
      members: {
        include: {
          user: {
            select: { id: true, name: true, email: true, image: true }
          }
        }
      }
    }
  });

  // Verificamos que el usuario sea miembro
  if (!workspace?.members.some((member: { userId: string; }) => member.userId === session.user.id)) {
    throw new Error("No autorizado");
  }

  return workspace;
};

export async function addUserToWorkspace(workspaceId: string, userEmail: string) {
  const user = await prisma.user.findUnique({
    where: { email: userEmail },
  })

  if (!user) {
    throw new Error("Usuario no encontrado")
  }

  await prisma.workspaceMember.create({
    data: {
      userId: user.id,
      workspaceId,
      role: "MEMBER",
    },
  })

  return { success: true }
}