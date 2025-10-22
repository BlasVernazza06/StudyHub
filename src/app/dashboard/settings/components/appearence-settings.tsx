"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Monitor, Moon, Sun, Palette } from "lucide-react"

export function AppearanceSettings() {
  const [theme, setTheme] = useState("system")
  const [reduceMotion, setReduceMotion] = useState(false)

  return (
    <div className="max-w-3xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-500">
      {/* Tema general */}
      <Card className="rounded-2xl border border-border bg-card/80 backdrop-blur-sm shadow-sm transition-all duration-300 hover:shadow-md hover:border-primary/30">
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
              <Palette className="h-5 w-5 text-primary" />
            </div>
            <div>
              <CardTitle className="text-lg font-semibold">Tema de la interfaz</CardTitle>
              <CardDescription className="text-sm text-muted-foreground">
                Elegí cómo querés que se vea la aplicación.
              </CardDescription>
            </div>
          </div>
        </CardHeader>

        <CardContent className="space-y-4">
          <RadioGroup value={theme} onValueChange={setTheme} className="grid gap-4 sm:grid-cols-3">
            <Label
              htmlFor="light"
              className={`flex flex-col items-center justify-center space-y-2 rounded-xl border p-4 cursor-pointer transition-all duration-200 hover:border-primary/40 ${
                theme === "light" ? "border-primary bg-primary/5" : "border-border"
              }`}
            >
              <RadioGroupItem value="light" id="light" className="sr-only" />
              <Sun className="h-6 w-6 text-primary" />
              <span className="text-sm font-medium">Claro</span>
            </Label>

            <Label
              htmlFor="dark"
              className={`flex flex-col items-center justify-center space-y-2 rounded-xl border p-4 cursor-pointer transition-all duration-200 hover:border-primary/40 ${
                theme === "dark" ? "border-primary bg-primary/5" : "border-border"
              }`}
            >
              <RadioGroupItem value="dark" id="dark" className="sr-only" />
              <Moon className="h-6 w-6 text-primary" />
              <span className="text-sm font-medium">Oscuro</span>
            </Label>

            <Label
              htmlFor="system"
              className={`flex flex-col items-center justify-center space-y-2 rounded-xl border p-4 cursor-pointer transition-all duration-200 hover:border-primary/40 ${
                theme === "system" ? "border-primary bg-primary/5" : "border-border"
              }`}
            >
              <RadioGroupItem value="system" id="system" className="sr-only" />
              <Monitor className="h-6 w-6 text-primary" />
              <span className="text-sm font-medium">Sistema</span>
            </Label>
          </RadioGroup>
        </CardContent>
      </Card>

      {/* Accesibilidad */}
      <Card className="rounded-2xl border border-border bg-card/80 backdrop-blur-sm shadow-sm transition-all duration-300 hover:shadow-md hover:border-primary/30">
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
              <Monitor className="h-5 w-5 text-primary" />
            </div>
            <div>
              <CardTitle className="text-lg font-semibold">Accesibilidad</CardTitle>
              <CardDescription className="text-sm text-muted-foreground">
                Ajustá opciones visuales para mejorar tu experiencia.
              </CardDescription>
            </div>
          </div>
        </CardHeader>

        <CardContent>
          <div className="flex items-center justify-between">
            <div>
              <Label className="text-sm font-medium">Reducir animaciones</Label>
              <p className="text-xs text-muted-foreground">
                Desactiva movimientos y transiciones suaves en la interfaz.
              </p>
            </div>
            <Switch
              checked={reduceMotion}
              onCheckedChange={setReduceMotion}
              className="data-[state=checked]:bg-primary"
            />
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
