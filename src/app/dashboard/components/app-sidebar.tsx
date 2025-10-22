import { Calendar, Home, Inbox } from "lucide-react"
import { WorkspaceSwitcher } from "@/components/ui/workspace-switcher"

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"
import UserButton from "./user-button"
import { auth } from "@/lib/auth"
import { headers } from "next/headers"
import { redirect } from "next/navigation"
import { getWorkspaces } from "@/lib/actions/workspace-actions"
import Notifications from "./notification"
import NotificationsCard from "./notifications-card"
import { getNotifications } from "@/lib/actions/notification-actions"

const items = [
  {
    title: "Home",
    url: "/dashboard",
    icon: Home,
  },
  {
    title: "Inbox",
    url: "#",
    icon: Inbox,
  },
  {
    title: "Calendar",
    url: "#",
    icon: Calendar,
  },
]

export default async function AppSidebar() {
  const session = await auth.api.getSession({
    headers: await headers(),
  })

  if (!session) {
    redirect("/auth")
  }

  const allWorkspaces = await getWorkspaces()
  const notifications = await getNotifications(session.user.id)
  console.log(notifications)

  return (
    <Sidebar>
      <SidebarContent>
        <SidebarHeader className="border-b p-4.5">
          <p className="text-xl font-bold bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
            StudyHub
          </p>
        </SidebarHeader>
        <SidebarGroup className="p-0">
          <div className="pt-3 pb-3 border-b border-border/40">
            <div className="px-2">
              <SidebarGroupLabel>Workspace</SidebarGroupLabel>
              <WorkspaceSwitcher workspaces={allWorkspaces} />
            </div>
          </div>

          <div className="px-2 pt-3">
            <SidebarGroupLabel>Platform</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {items.map((item) => (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton asChild className="group/item hover:bg-primary/10 transition-all duration-200">
                      <a href={item.url} className="flex items-center gap-3">
                        <item.icon className="transition-all duration-200 group-hover/item:text-primary group-hover/item:scale-110" />
                        <span className="transition-all duration-200 group-hover/item:text-primary group-hover/item:translate-x-0.5">
                          {item.title}
                        </span>
                      </a>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </div>
        </SidebarGroup>
      </SidebarContent>

      <div>
        <div className="mx-2 mb-2">
          <NotificationsCard userId={session.user.id} initialNotifications={notifications}/>
        </div>

        <div className="mt-auto pt-3 px-2 pb-3 border-t border-border/40">
          <UserButton session={session} />
        </div>
      </div>
    </Sidebar>
  )
}
