// lib/actions/notification-actions.ts
"use server"

import { prisma } from "@/lib/prisma"
import { auth } from "@/lib/auth"
import { headers } from "next/headers"
import { pusherServer } from "@/lib/pusher/pusher-server"
import { revalidatePath } from "next/cache"
import type { NotificationType } from "@/generated/prisma"

export async function getNotifications(userId: string) {
  const session = await auth.api.getSession({ headers: await headers() })

  if (!session?.user || session.user.id !== userId) {
    throw new Error("No autorizado")
  }

  // Aquí deberías tener un modelo Notification en Prisma
  // Por ahora simulo la estructura
  const notifications = await prisma.notification.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
    take: 50,
    include: {
      sender: {
        select: {
          id: true,
          name: true,
          image: true,
        },
      },
      workspace: {
        select: {
          id: true,
          name: true,
        },
      },
    },
  })

  return notifications
}

export async function createNotification({
  userId,
  senderId,
  workspaceId,
  type,
  title,
  content,
  url,
}: {
  userId: string
  senderId: string
  workspaceId: string
  type: NotificationType
  title: string
  content: string
  url: string
}) {
  // No crear notificación para el propio usuario
  if (userId === senderId) return

  const notification = await prisma.notification.create({
    data: {
      userId,
      senderId,
      workspaceId,
      type,
      title,
      content,
      url,
      read: false,
    },
    include: {
      sender: {
        select: {
          id: true,
          name: true,
          image: true,
        },
      },
      workspace: {
        select: {
          id: true,
          name: true,
        },
      },
    },
  })

  // Emitir evento Pusher para actualizar en tiempo real
  await pusherServer.trigger(`user-${userId}`, "new-notification", {
    id: notification.id,
    type: notification.type,
    title: notification.title,
    content: notification.content,
    workspaceId: notification.workspaceId,
    workspaceName: notification.workspace.name,
    senderName: notification.sender.name,
    senderImage: notification.sender.image,
    createdAt: notification.createdAt.toISOString(),
    read: notification.read,
    url: notification.url,
  })

  return notification
}

export async function markNotificationAsRead(notificationId: string) {
  const session = await auth.api.getSession({ headers: await headers() })

  if (!session?.user) {
    throw new Error("No autenticado")
  }

  const notification = await prisma.notification.findUnique({
    where: { id: notificationId },
    select: { userId: true },
  })

  if (!notification || notification.userId !== session.user.id) {
    throw new Error("No autorizado")
  }

  await prisma.notification.update({
    where: { id: notificationId },
    data: { read: true },
  })

  revalidatePath("/dashboard")
}

export async function markAllAsRead(userId: string) {
  const session = await auth.api.getSession({ headers: await headers() })

  if (!session?.user || session.user.id !== userId) {
    throw new Error("No autorizado")
  }

  await prisma.notification.updateMany({
    where: {
      userId,
      read: false,
    },
    data: { read: true },
  })

  revalidatePath("/dashboard")
}

export async function deleteNotification(notificationId: string) {
  const session = await auth.api.getSession({ headers: await headers() })

  if (!session?.user) {
    throw new Error("No autenticado")
  }

  const notification = await prisma.notification.findUnique({
    where: { id: notificationId },
    select: { userId: true },
  })

  if (!notification || notification.userId !== session.user.id) {
    throw new Error("No autorizado")
  }

  await prisma.notification.delete({
    where: { id: notificationId },
  })

  revalidatePath("/dashboard")
}
