"use client"

import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { MessageSquare, FileText, StickyNote } from "lucide-react"
import { WorkspaceNotes } from "./workspace-notes"
import { WorkspaceFiles } from "./workspace-files"
import { WorkspaceChat } from "./workspace-chat"
import type { Message, User, Note } from "@/generated/prisma"
import { useState, useEffect } from "react"
import { pusherClient } from "@/lib/pusher/pusher-client"
import type { PusherNewMessageEvent } from "@/lib/types/pusher"

type MessageWithSender = Message & {
  sender: Pick<User, "id" | "name" | "image">
}

interface WorkspaceTabsClientProps {
  workspaceId: string
  initialMessages: MessageWithSender[]
  initialNotes: Note[]
  currentUserId: string
}

export function WorkspaceTabsClient({
  workspaceId,
  initialMessages,
  initialNotes,
  currentUserId,
}: WorkspaceTabsClientProps) {
  const [activeTab, setActiveTab] = useState("chat")
  const [unreadCount, setUnreadCount] = useState(0)

  useEffect(() => {
    const channel = pusherClient.subscribe(`workspace-${workspaceId}`)

    channel.bind("new-message", (data: PusherNewMessageEvent) => {
      // Only increment if not on chat tab and message is from another user
      if (activeTab !== "chat" && data.sender.id !== currentUserId) {
        setUnreadCount((prev) => prev + 1)
      }
    })

    return () => {
      channel.unbind_all()
      channel.unsubscribe()
    }
  }, [workspaceId, activeTab, currentUserId])

  const handleTabChange = (value: string) => {
    setActiveTab(value)
    if (value === "chat") {
      setUnreadCount(0)
    }
  }

  return (
    <Tabs value={activeTab} onValueChange={handleTabChange} className="h-full flex flex-col overflow-hidden">
      <div className="flex-shrink-0 border-b border-border/40 bg-background animate-in fade-in duration-300">
        <div className="px-10">
          <TabsList className="bg-transparent border-0 h-12 p-0 gap-1">
            <TabsTrigger
              value="notes"
              className="relative rounded-none border-0 border-b-2 border-transparent text-muted-foreground font-medium data-[state=active]:border-primary data-[state=active]:text-foreground data-[state=active]:bg-transparent data-[state=active]:shadow-none h-12 px-4 gap-2 transition-all duration-200 hover:text-foreground hover:bg-muted/50"
            >
              <StickyNote className="h-4 w-4 transition-transform duration-200 group-hover:scale-110" />
              Notas
              {initialNotes.length > 0 && (
                <span className="ml-1 rounded-full bg-muted px-2 py-0.5 text-xs transition-all duration-200">
                  {initialNotes.length}
                </span>
              )}
            </TabsTrigger>

            <TabsTrigger
              value="files"
              className="relative rounded-none border-0 border-b-2 border-transparent text-muted-foreground font-medium data-[state=active]:border-primary data-[state=active]:text-foreground data-[state=active]:bg-transparent data-[state=active]:shadow-none h-12 px-4 gap-2 transition-all duration-200 hover:text-foreground hover:bg-muted/50"
            >
              <FileText className="h-4 w-4 transition-transform duration-200 group-hover:scale-110" />
              Archivos
            </TabsTrigger>

            <TabsTrigger
              value="chat"
              className="relative rounded-none border-0 border-b-2 border-transparent text-muted-foreground font-medium data-[state=active]:border-primary data-[state=active]:text-foreground data-[state=active]:bg-transparent data-[state=active]:shadow-none h-12 px-4 gap-2 transition-all duration-200 hover:text-foreground hover:bg-muted/50"
            >
              <MessageSquare className="h-4 w-4 transition-transform duration-200 group-hover:scale-110" />
              Chat
              {unreadCount > 0 && (
                <span className="ml-1 rounded-full bg-red-500 px-2 py-0.5 text-xs text-white font-medium transition-all duration-200 animate-in fade-in zoom-in-50">
                  {unreadCount}
                </span>
              )}
            </TabsTrigger>
          </TabsList>
        </div>
      </div>

      <div className="flex-1 min-h-0 overflow-hidden">
        <TabsContent
          value="notes"
          className="h-full m-0 p-0 overflow-auto data-[state=inactive]:hidden data-[state=active]:animate-in data-[state=active]:fade-in data-[state=active]:duration-300"
        >
          <WorkspaceNotes workspaceId={workspaceId} initialNotes={initialNotes} />
        </TabsContent>

        <TabsContent
          value="files"
          className="h-full m-0 p-0 overflow-auto data-[state=inactive]:hidden data-[state=active]:animate-in data-[state=active]:fade-in data-[state=active]:duration-300"
        >
          <WorkspaceFiles workspaceId={workspaceId} />
        </TabsContent>

        <TabsContent
          value="chat"
          className="h-full m-0 p-0 overflow-hidden data-[state=inactive]:hidden data-[state=active]:animate-in data-[state=active]:fade-in data-[state=active]:duration-300"
        >
          <WorkspaceChat workspaceId={workspaceId} initialMessages={initialMessages} currentUserId={currentUserId} />
        </TabsContent>
      </div>
    </Tabs>
  )
}
