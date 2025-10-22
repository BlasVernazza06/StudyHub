"use client"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { signOut } from "@/lib/actions/auth-actions"
import type { auth } from "@/lib/auth"
import { User, Settings, LogOut, CreditCard, HelpCircle, ChevronsUpDown } from "lucide-react"
import { useRouter } from "next/navigation"

type Session = typeof auth.$Infer.Session

export default function UserButton({ session }: { session: Session }) {
  const user = session.user
  const router = useRouter()

  const getInitials = (name: string): string => {
    if (!name) return ""

    const parts = name.trim().split(" ")

    if (parts.length === 1) {
      return parts[0].charAt(0).toUpperCase()
    }

    return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase()
  }

  const onSignOut = async () => {
    try {
      const result = await signOut()

      if (!result) {
        throw new Error("Error al cerrar sesión")
      }

      router.push("/auth/login")
    } catch (error) {
      console.error("Error al cerrar sesión:", error)
    }
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          className="h-auto w-full justify-between hover:bg-accent bg-popover transition-all duration-200 group"
        >
          <div className="flex items-center gap-3 flex-1 min-w-0">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-primary via-primary/80 to-primary/60 text-primary-foreground font-semibold text-sm shadow-sm group-hover:shadow-md group-hover:scale-105 transition-all duration-200">
              {getInitials(user.name)}
            </div>

            <div className="flex flex-col items-start overflow-hidden flex-1">
              <p className="text-sm font-medium truncate w-full group-hover:text-primary transition-colors">
                {user.name}
              </p>
              <span className="text-xs text-muted-foreground truncate w-full">{user.email}</span>
            </div>
          </div>

          <ChevronsUpDown className="h-4 w-4 shrink-0 opacity-50 group-hover:opacity-100 transition-all duration-200 group-hover:rotate-180" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        className="w-60 animate-in fade-in-0 zoom-in-95 slide-in-from-bottom-2 duration-200"
        align="start"
        forceMount
      >
        <DropdownMenuLabel className="font-normal">
          <div className="flex flex-col space-y-2 p-2">
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-primary via-primary/80 to-primary/60 text-primary-foreground font-semibold shadow-sm">
                {getInitials(user.name)}
              </div>
              <div className="flex flex-col space-y-1 overflow-hidden flex-1">
                <p className="text-sm font-medium leading-none truncate">{user.name}</p>
                <p className="text-xs leading-none text-muted-foreground truncate">{user.email}</p>
              </div>
            </div>
          </div>
        </DropdownMenuLabel>

        <DropdownMenuSeparator />

        <DropdownMenuGroup>
          <DropdownMenuItem className="cursor-pointer hover:bg-accent/50 transition-colors group/item">
            <User className="mr-2 h-4 w-4 group-hover/item:text-primary transition-colors" />
            <span className="group-hover/item:translate-x-0.5 transition-transform">Profile</span>
          </DropdownMenuItem>
          <DropdownMenuItem className="cursor-pointer hover:bg-accent/50 transition-colors group/item">
            <CreditCard className="mr-2 h-4 w-4 group-hover/item:text-primary transition-colors" />
            <span className="group-hover/item:translate-x-0.5 transition-transform">Billing</span>
          </DropdownMenuItem>
          <DropdownMenuItem className="cursor-pointer hover:bg-accent/50 transition-colors group/item">
            <Settings className="mr-2 h-4 w-4 group-hover/item:text-primary transition-colors" />
            <span className="group-hover/item:translate-x-0.5 transition-transform">Settings</span>
          </DropdownMenuItem>
          <DropdownMenuItem className="cursor-pointer hover:bg-accent/50 transition-colors group/item">
            <HelpCircle className="mr-2 h-4 w-4 group-hover/item:text-primary transition-colors" />
            <span className="group-hover/item:translate-x-0.5 transition-transform">Support</span>
          </DropdownMenuItem>
        </DropdownMenuGroup>

        <DropdownMenuSeparator />

        <DropdownMenuItem
          className="cursor-pointer bg-destructive/10 text-destructive hover:bg-destructive/20 hover:text-destructive focus:bg-destructive/20 focus:text-destructive transition-all group/item"
          onClick={onSignOut}
        >
          <LogOut className="mr-2 h-4 w-4 group-hover/item:translate-x-[-2px] transition-transform" />
          <span className="group-hover/item:translate-x-0.5 transition-transform">Log out</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
