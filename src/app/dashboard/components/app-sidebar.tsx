import { Calendar, Home, Inbox, Search, Settings } from "lucide-react"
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

// Menu items.
const items = [
  {
    title: "Home",
    url: "#",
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

const data = {
  versions: ["1.0.1", "1.1.0-alpha", "2.0.0-beta1"],
}

export function AppSidebar() {
  return (
    <Sidebar>
      <SidebarContent>
        <SidebarHeader className="border-b p-4.5">
          <p className="text-xl font-bold">StudyHub</p>
        </SidebarHeader>
        <SidebarGroup>
          <div className="mb-7">
            <SidebarGroupLabel>Workspace</SidebarGroupLabel>
            <WorkspaceSwitcher
              versions={data.versions}
              defaultVersion={data.versions[0]}
            />
          </div>
          <SidebarGroupLabel>Platform</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => (
                <SidebarMenuItem key={item.title} className="">
                  <SidebarMenuButton asChild className="group/item hover:bg-primary/30">
                    <a href={item.url}>
                      <item.icon className="transition-colors group-hover/item:text-primary" />
                      <span className="transition-colors group-hover/item:text-primary">{item.title}</span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <div className="my-3 mx-2">
        <WorkspaceSwitcher
          versions={data.versions}
          defaultVersion={data.versions[0]}
        />
      </div>
    </Sidebar>
  )
}