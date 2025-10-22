// app/auth/register/page.tsx
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"

import { AuthTabs } from "@/app/auth/(auth-pages)/components/auth-tabs"
import { Button } from "@/components/ui/button"
import { RegisterForm } from "@/app/auth/(auth-pages)/components/register-form"
import { SocialAuthButtons } from "../components/social-auth-buttons"

import { auth } from "@/lib/auth"
import { headers } from "next/headers"
import { redirect } from "next/navigation"


export default async function Register() {

    const session = await auth.api.getSession({
        headers: await headers()
    });

    if(session) {
        redirect("/dashboard")
    }

    return (
        <Card className="w-full max-w-lg">
            <CardHeader>
                <div className="flex flex-col items-center">
                    <CardTitle className="text-2xl">Crear Cuenta</CardTitle>
                    <CardDescription>Regístrate para comenzar a usar la app.</CardDescription>
                </div>
            </CardHeader>
            <CardContent className="space-y-4">
                <AuthTabs />
                
                {/* Formulario de registro con validaciones */}
                <div>
                    <RegisterForm />

                    <SocialAuthButtons/>
                </div>
            </CardContent>
        </Card>
    )
}