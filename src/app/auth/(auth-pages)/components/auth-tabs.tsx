"use client"

import { usePathname, useRouter } from "next/navigation"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"

export function AuthTabs() {
    const pathname = usePathname()
    const router = useRouter()
    const currentTab = pathname.includes('register') ? 'register' : 'login'

    return (
        <Tabs value={currentTab} onValueChange={(value) => {
            router.push(`/auth/${value}`)
        }}>
            <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="login">Iniciar Sesión</TabsTrigger>
                <TabsTrigger value="register">Registrarse</TabsTrigger>
            </TabsList>
        </Tabs>
    )
}