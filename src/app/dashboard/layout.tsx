import type React from "react"
import { SidebarProvider, SidebarTrigger, SidebarInset } from "@/components/ui/sidebar"
import AppSidebar from "@/app/dashboard/components/app-sidebar"
import { ThemeToggle } from "@/components/ui/theme-toggle"
import { Button } from "@/components/ui/button"
import { Settings } from "lucide-react"
import Link from "next/link"

export default function DashLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset className="relative h-screen flex flex-col overflow-hidden">
        <header className="flex-shrink-0 sticky top-0 z-50 flex items-center justify-between gap-2 border-b px-4 py-3 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 animate-in fade-in-0 slide-in-from-top-4 duration-500">
          <div className="flex items-center gap-5">
            <SidebarTrigger className="hover:bg-accent/50 transition-all duration-200 hover:scale-110" />
          </div>
          <div className="flex gap-2">
            <ThemeToggle />
            <Link href={"/dashboard/settings"}>
              <Button
                variant={"outline"}
                size={"icon"}
                className="transition-all duration-200 hover:scale-110 hover:bg-accent/50"
              >
                <Settings className="transition-transform duration-200 hover:rotate-90" />
              </Button>
            </Link>
          </div>
        </header>

        <main className="flex-1 overflow-hidden">{children}</main>
      </SidebarInset>
    </SidebarProvider>
  )
}
