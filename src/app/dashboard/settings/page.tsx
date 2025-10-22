import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ProfileSettings } from "./components/profile-settings"
import { AppearanceSettings } from "./components/appearence-settings"
import { NotificationsSettings } from "./components/notifications-settings"
import { SecuritySettings } from "./components/security-settings"
import { PreferencesSettings } from "./components/preferences-settings"
import { User, Palette, Bell, Shield, SettingsIcon } from "lucide-react"
import { redirect } from "next/navigation"
import { auth } from "@/lib/auth"
import { headers } from "next/headers"

export default async function SettingsPage() {
    const session = await auth.api.getSession({
        headers: await headers(),
    })

    if (!session) {
        redirect("/auth")
    }   

    return (
        <div className="h-full flex flex-col overflow-hidden bg-background">
        {/* Header */}
        <header className="flex-shrink-0 border-b bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60 animate-in fade-in slide-in-from-top-2 duration-500">
            <div className="flex h-20 items-center justify-between px-8">
            <div>
                <h1 className="text-2xl font-semibold tracking-tight text-foreground">Configuración</h1>
                <p className="text-sm text-muted-foreground">
                Controla la configuración y preferencias de tu cuenta
                </p>
            </div>
            </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 min-h-0 overflow-hidden">
            <div className="h-full px-8 py-6 animate-in fade-in slide-in-from-bottom-2 duration-500 delay-100">
            <Tabs defaultValue="profile" className="flex flex-col gap-6 h-full">
                {/* Sidebar Tabs */}
                <TabsList className="w-full border bg-muted/40 p-2 rounded-xl md:h-fit">
                    <TabsTrigger
                        value="profile"
                        className="gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground rounded-lg px-3 py-2 transition-all"
                    >
                        <User className="h-4 w-4" />
                        Cuenta
                    </TabsTrigger>
                    <TabsTrigger
                        value="appearance"
                        className="gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground rounded-lg px-3 py-2 transition-all"
                    >
                        <Palette className="h-4 w-4" />
                        Apariencia
                    </TabsTrigger>
                    <TabsTrigger
                        value="notifications"
                        className="gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground rounded-lg px-3 py-2 transition-all"
                    >
                        <Bell className="h-4 w-4" />
                        Notificaciones
                    </TabsTrigger>
                    <TabsTrigger
                        value="security"
                        className="gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground rounded-lg px-3 py-2 transition-all"
                    >
                        <Shield className="h-4 w-4" />
                        Seguridad
                    </TabsTrigger>
                    <TabsTrigger
                        value="preferences"
                        className="gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground rounded-lg px-3 py-2 transition-all"
                    >
                        <SettingsIcon className="h-4 w-4" />
                        Preferencias
                    </TabsTrigger>
                </TabsList>

                {/* Panel de Configuración */}
                <div className="flex-1 bg-card border rounded-2xl shadow-sm p-6 overflow-y-auto">
                <TabsContent
                    value="profile"
                    className="mt-0 animate-in fade-in slide-in-from-right-2 duration-300"
                >
                    <ProfileSettings session={session}/>
                </TabsContent>
                <TabsContent
                    value="appearance"
                    className="mt-0 animate-in fade-in slide-in-from-right-2 duration-300"
                >
                    <AppearanceSettings />
                </TabsContent>
                <TabsContent
                    value="notifications"
                    className="mt-0 animate-in fade-in slide-in-from-right-2 duration-300"
                >
                    <NotificationsSettings />
                </TabsContent>
                <TabsContent
                    value="security"
                    className="mt-0 animate-in fade-in slide-in-from-right-2 duration-300"
                >
                    <SecuritySettings />
                </TabsContent>
                <TabsContent
                    value="preferences"
                    className="mt-0 animate-in fade-in slide-in-from-right-2 duration-300"
                >
                    <PreferencesSettings />
                </TabsContent>
                </div>
            </Tabs>
            </div>
        </main>
        </div>
    )
}
