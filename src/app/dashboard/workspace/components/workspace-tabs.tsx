import { WorkspaceTabsClient } from "./workspace-tabs-client"
import { getNotes } from "@/lib/actions/workspace-notes-actions"
import { headers } from "next/headers"
import { auth } from "@/lib/auth"
import { getMessages } from "@/lib/actions/workspace-chat-action"

interface WorkspaceTabsProps {
  workspaceId: string
}

export async function WorkspaceTabs({ workspaceId }: WorkspaceTabsProps) {
  const session = await auth.api.getSession({ headers: await headers() })
  const userId = session?.user.id ?? ""
  const messages = await getMessages(workspaceId)
  const notes = await getNotes(workspaceId)

  return (
    <WorkspaceTabsClient
      workspaceId={workspaceId}
      initialMessages={messages}
      initialNotes={notes}
      currentUserId={userId}
    />
  )
}
