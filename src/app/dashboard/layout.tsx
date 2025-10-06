import { SidebarProvider, SidebarTrigger, SidebarInset } from "@/components/ui/sidebar"
import { AppSidebar } from "@/app/dashboard/components/app-sidebar"
import { ThemeToggle } from "@/components/ui/theme-toggle"
import { Button } from "@/components/ui/button"
import { Settings } from "lucide-react"
import Link from "next/link"

export default function DashLayout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <header className="flex items-center justify-between gap-2 border-b px-4 py-3">
          <div className="flex items-center gap-5">
            <SidebarTrigger className="hover:bg-gray-500/30"/>
          </div>
          <div className="flex gap-2">
          
            <ThemeToggle/>
            <Link
              href={'/dashboard/settings'}
            >
              <Button variant={"outline"} size={'icon'}>
                <Settings/>
              </Button>
            </Link>

          </div>
        </header>
        <main className="p-4">
          {children}
        </main>
      </SidebarInset>
    </SidebarProvider>
  )
}