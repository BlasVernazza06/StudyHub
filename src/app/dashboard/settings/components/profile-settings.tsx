"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Camera, Loader2, Save } from "lucide-react"
import { auth } from "@/lib/auth"

type Session = typeof auth.$Infer.Session

export function ProfileSettings({session}: { session: Session }) {
  const [isLoading, setIsLoading] = useState(false)
  const user = session.user

  const [formData, setFormData] = useState({
    name: "John Doe",
    email: "john.doe@example.com",
    bio: "Product designer and developer",
    avatar: "/diverse-user-avatars.png",
  })

  const handleSave = async () => {
    setIsLoading(true)
    await new Promise((resolve) => setTimeout(resolve, 1000))
    setIsLoading(false)
  }

  return (
    <div className="max-w-3xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-500">
      <Card className="rounded-2xl border border-border bg-card/80 backdrop-blur-sm shadow-md transition-all duration-300 hover:shadow-lg hover:border-primary/30">
        <CardHeader>
          <CardTitle className="text-lg font-semibold">Perfil</CardTitle>
          <CardDescription className="text-sm text-muted-foreground">
            Actualizá tu información personal y foto de perfil.
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-8">
          {/* Avatar */}
          <div className="flex items-center gap-6">
            <div className="relative group">
              <Avatar className="h-24 w-24 transition-transform duration-300 group-hover:scale-105">
                <AvatarImage src={user.image || "/placeholder.svg"} alt={user.name} />
                <AvatarFallback className="text-xl font-medium">
                  {user.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </AvatarFallback>
              </Avatar>
              <button className="absolute inset-0 flex items-center justify-center rounded-full bg-black/60 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                <Camera className="h-6 w-6 text-white" />
              </button>
            </div>

            <div>
              <p className="text-sm font-medium">Foto de perfil</p>
              <p className="text-xs text-muted-foreground">
                Click para subir una nueva imagen (JPG, PNG o GIF, máx. 2 MB)
              </p>
            </div>
          </div>

          {/* Campos */}
          <div className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="name">Nombre completo</Label>
              <Input
                id="name"
                value={user.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="transition-all duration-200 focus:ring-2 focus:ring-primary/20"
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="email">Correo electrónico</Label>
              <Input
                id="email"
                type="email"
                value={user.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="transition-all duration-200 focus:ring-2 focus:ring-primary/20"
              />
            </div>

            
          </div>

          {/* Botón Guardar */}
          <Button
            onClick={handleSave}
            disabled={isLoading}
            className="w-full rounded-full py-2 text-sm font-medium transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
          >
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Guardando...
              </>
            ) : (
              <>
                <Save className="mr-2 h-4 w-4" />
                Guardar cambios
              </>
            )}
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
