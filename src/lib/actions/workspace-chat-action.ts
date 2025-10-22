// lib/actions/workspace-chat-actions.ts
"use server"

import { prisma } from "@/lib/prisma"
import { auth } from "@/lib/auth"
import { headers } from "next/headers"
import { pusherServer } from "@/lib/pusher/pusher-server"
import { revalidatePath } from "next/cache"
import { createNotification } from "./notification-actions"
import { NotificationType } from "@/generated/prisma"

export async function sendMessage(workspaceId: string, content: string) {
  const session = await auth.api.getSession({ headers: await headers() })

  if (!session?.user) {
    throw new Error("No autenticado")
  }

  if (!content.trim()) {
    throw new Error("El mensaje no puede estar vacío")
  }

  // Verificar acceso al workspace
  const member = await prisma.workspaceMember.findUnique({
    where: {
      userId_workspaceId: {
        userId: session.user.id,
        workspaceId,
      },
    },
  })

  const workspace = await prisma.workspace.findUnique({
    where: { id: workspaceId },
    select: {
      ownerId: true,
      name: true,
    },
  })

  if (!member && workspace?.ownerId !== session.user.id) {
    throw new Error("No tienes acceso a este workspace")
  }

  // Crear mensaje en la base de datos
  const message = await prisma.message.create({
    data: {
      content: content.trim(),
      workspaceId,
      senderId: session.user.id,
    },
    include: {
      sender: {
        select: {
          id: true,
          name: true,
          image: true,
        },
      },
    },
  })

  // Obtener todos los miembros del workspace (excepto el que envió el mensaje)
  const workspaceMembers = await prisma.workspaceMember.findMany({
    where: {
      workspaceId,
      userId: {
        not: session.user.id,
      },
    },
    select: {
      userId: true,
    },
  })

  // Incluir al owner si no es el que envió el mensaje
  // Si workspaceMembers es un array de objetos con la propiedad userId:
  const memberIds: string[] = workspaceMembers.map((m: { userId: string }) => m.userId)

  if (workspace?.ownerId && workspace.ownerId !== session.user.id) {
    memberIds.push(workspace.ownerId)
  }

  // Crear notificaciones para todos los miembros
  const notificationPromises = memberIds.map((userId: string) =>
    createNotification({
      userId,
      senderId: session.user.id,
      workspaceId,
      type: NotificationType.MESSAGE,
      title: `${session.user.name} en ${workspace?.name}`,
      content: content.length > 100 ? content.substring(0, 100) + "..." : content,
      url: `/dashboard/workspace/${workspaceId}`,
    }),
  )

  await Promise.all(notificationPromises)

  // Emitir evento Pusher para el chat
  await pusherServer.trigger(`workspace-${workspaceId}`, "new-message", {
    id: message.id,
    content: message.content,
    sender: {
      id: message.sender.id,
      name: message.sender.name,
      image: message.sender.image,
    },
    createdAt: message.createdAt.toISOString(),
    isEdited: message.isEdited,
  })

  revalidatePath(`/dashboard/workspace/${workspaceId}`)
  return message
}

export async function getMessages(workspaceId: string) {
  const session = await auth.api.getSession({ headers: await headers() })

  if (!session?.user) {
    throw new Error("No autenticado")
  }

  // Verificar acceso
  const member = await prisma.workspaceMember.findUnique({
    where: {
      userId_workspaceId: {
        userId: session.user.id,
        workspaceId,
      },
    },
  })

  const workspace = await prisma.workspace.findUnique({
    where: { id: workspaceId },
    select: { ownerId: true },
  })

  if (!member && workspace?.ownerId !== session.user.id) {
    throw new Error("No tienes acceso a este workspace")
  }

  const messages = await prisma.message.findMany({
    where: { workspaceId },
    include: {
      sender: {
        select: {
          id: true,
          name: true,
          image: true,
        },
      },
    },
    orderBy: { createdAt: "asc" },
  })

  return messages
}

export async function deleteMessage(messageId: string, workspaceId: string) {
  const session = await auth.api.getSession({ headers: await headers() })

  if (!session?.user) {
    throw new Error("No autenticado")
  }

  const message = await prisma.message.findUnique({
    where: { id: messageId },
    select: { senderId: true, workspaceId: true },
  })

  if (!message || message.workspaceId !== workspaceId) {
    throw new Error("Mensaje no encontrado")
  }

  if (message.senderId !== session.user.id) {
    throw new Error("Solo puedes eliminar tus propios mensajes")
  }

  await prisma.message.delete({
    where: { id: messageId },
  })

  // Notificar eliminación por Pusher
  await pusherServer.trigger(`workspace-${workspaceId}`, "message-deleted", { messageId })

  revalidatePath(`/dashboard/workspace/${workspaceId}`)
}
