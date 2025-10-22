// lib/actions/typing-actions.ts
'use server'

import { auth } from '@/lib/auth'
import { headers } from 'next/headers'
import { pusherServer } from '@/lib/pusher/pusher-server'

export async function notifyTyping(workspaceId: string, isTyping: boolean) {
  const session = await auth.api.getSession({ headers: await headers() })
  
  if (!session?.user) {
    return
  }

  try {
    // Emitir evento de tipeo a través de Pusher
    await pusherServer.trigger(
      `workspace-${workspaceId}`,
      'user-typing',
      {
        userId: session.user.id,
        userName: session.user.name,
        isTyping
      }
    )
  } catch (error) {
    console.error('Error notifying typing status:', error)
  }
}