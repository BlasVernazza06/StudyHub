// lib/actions/workspace-notes-actions.ts
'use server'

import { prisma, auth } from '@/lib/auth'
import { headers } from 'next/headers'
import { revalidatePath } from 'next/cache'
import { pusherServer } from '@/lib/pusher/pusher-server'

export async function getNotes(workspaceId: string) {
  const session = await auth.api.getSession({ headers: await headers() })
  
  if (!session?.user) {
    throw new Error('No autenticado')
  }

  // Verificar acceso al workspace
  const member = await prisma.workspaceMember.findUnique({
    where: {
      userId_workspaceId: {
        userId: session.user.id,
        workspaceId
      }
    }
  })

  if (!member) {
    throw new Error('No tienes acceso a este workspace')
  }

  const notes = await prisma.note.findMany({
    where: { workspaceId },
    orderBy: [
      { isPinned: 'desc' },
      { updatedAt: 'desc' }
    ]
  })

  return notes
}

export async function createNote(workspaceId: string) {
  const session = await auth.api.getSession({ headers: await headers() })
  
  if (!session?.user) {
    throw new Error('No autenticado')
  }

  // Verificar acceso al workspace
  const member = await prisma.workspaceMember.findUnique({
    where: {
      userId_workspaceId: {
        userId: session.user.id,
        workspaceId
      }
    }
  })

  if (!member) {
    throw new Error('No tienes acceso a este workspace')
  }

  const note = await prisma.note.create({
    data: {
      title: 'Nueva nota',
      content: '',
      workspaceId,
      authorId: session.user.id,
      isPinned: false
    }
  })

  // Emitir evento Pusher para notificar a otros usuarios
  await pusherServer.trigger(
    `workspace-${workspaceId}`,
    'note-created',
    {
      id: note.id,
      title: note.title,
      content: note.content,
      isPinned: note.isPinned,
      createdAt: note.createdAt.toISOString(),
      updatedAt: note.updatedAt.toISOString(),
      workspaceId: note.workspaceId,
      authorId: note.authorId,
    }
  )

  revalidatePath(`/dashboard/workspace/${workspaceId}`)
  return note
}

export async function deleteNote(noteId: string, workspaceId: string) {
  const session = await auth.api.getSession({ headers: await headers() })
  
  if (!session?.user) {
    throw new Error('No autenticado')
  }

  // Verificar que la nota existe y pertenece al workspace
  const note = await prisma.note.findUnique({
    where: { id: noteId },
    select: { workspaceId: true, authorId: true }
  })

  if (!note || note.workspaceId !== workspaceId) {
    throw new Error('Nota no encontrada')
  }

  // Verificar permisos (solo el autor o ADMIN/OWNER pueden eliminar)
  const member = await prisma.workspaceMember.findUnique({
    where: {
      userId_workspaceId: {
        userId: session.user.id,
        workspaceId
      }
    }
  })

  const canDelete = 
    note.authorId === session.user.id ||
    member?.role === 'OWNER' ||
    member?.role === 'ADMIN'

  if (!canDelete) {
    throw new Error('No tienes permisos para eliminar esta nota')
  }

  await prisma.note.delete({
    where: { id: noteId }
  })

  // Emitir evento Pusher
  await pusherServer.trigger(
    `workspace-${workspaceId}`,
    'note-deleted',
    {
      noteId: noteId
    }
  )

  revalidatePath(`/dashboard/workspace/${workspaceId}`)
}

export async function togglePinNote(noteId: string, workspaceId: string) {
  const session = await auth.api.getSession({ headers: await headers() })
  
  if (!session?.user) {
    throw new Error('No autenticado')
  }

  // Verificar acceso
  const member = await prisma.workspaceMember.findUnique({
    where: {
      userId_workspaceId: {
        userId: session.user.id,
        workspaceId
      }
    }
  })

  if (!member) {
    throw new Error('No tienes acceso a este workspace')
  }

  const note = await prisma.note.findUnique({
    where: { id: noteId },
    select: { isPinned: true, workspaceId: true }
  })

  if (!note || note.workspaceId !== workspaceId) {
    throw new Error('Nota no encontrada')
  }

  const updatedNote = await prisma.note.update({
    where: { id: noteId },
    data: { isPinned: !note.isPinned }
  })

  // Emitir evento Pusher
  await pusherServer.trigger(
    `workspace-${workspaceId}`,
    'note-pinned',
    {
      noteId: updatedNote.id,
      isPinned: updatedNote.isPinned
    }
  )

  revalidatePath(`/dashboard/workspace/${workspaceId}`)
  return updatedNote
}

export async function updateNote(
  noteId: string, 
  workspaceId: string, 
  data: { title?: string; content?: string }
) {
  const session = await auth.api.getSession({ headers: await headers() })
  
  if (!session?.user) {
    throw new Error('No autenticado')
  }

  const note = await prisma.note.findUnique({
    where: { id: noteId },
    select: { workspaceId: true, authorId: true }
  })

  if (!note || note.workspaceId !== workspaceId) {
    throw new Error('Nota no encontrada')
  }

  // Verificar permisos
  const member = await prisma.workspaceMember.findUnique({
    where: {
      userId_workspaceId: {
        userId: session.user.id,
        workspaceId
      }
    }
  })

  const canEdit = 
    note.authorId === session.user.id ||
    member?.role === 'OWNER' ||
    member?.role === 'ADMIN' ||
    member?.role === 'EDITOR'

  if (!canEdit) {
    throw new Error('No tienes permisos para editar esta nota')
  }

  const updatedNote = await prisma.note.update({
    where: { id: noteId },
    data: {
      ...(data.title !== undefined && { title: data.title }),
      ...(data.content !== undefined && { content: data.content }),
      updatedAt: new Date()
    }
  })

  // Emitir evento Pusher para notificar cambios en tiempo real
  await pusherServer.trigger(
    `workspace-${workspaceId}`,
    'note-updated',
    {
      id: updatedNote.id,
      title: updatedNote.title,
      content: updatedNote.content,
      isPinned: updatedNote.isPinned,
      createdAt: updatedNote.createdAt.toISOString(),
      updatedAt: updatedNote.updatedAt.toISOString(),
      workspaceId: updatedNote.workspaceId,
      authorId: updatedNote.authorId,
    }
  )

  revalidatePath(`/dashboard/workspace/${workspaceId}`)
  return updatedNote
}