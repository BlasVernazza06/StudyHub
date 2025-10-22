// app/auth/login/page.tsx
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"

import { AuthTabs } from "@/app/auth/(auth-pages)/components/auth-tabs"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import LoginForm from "@/app/auth/(auth-pages)/components/login-form"
import { SocialAuthButtons } from "../components/social-auth-buttons"

import { auth } from "@/lib/auth"
import { headers } from "next/headers"
import { redirect } from "next/navigation"

export default async function Login() {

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
                    <CardTitle className="text-2xl">Hola Otra Vez!</CardTitle>
                    <CardDescription>Inicia Sesión para acceder a la app.</CardDescription>
                </div>
            </CardHeader>
            <CardContent className="space-y-4">
                <AuthTabs />
                
                {/* Formulario de login con validaciones */}
                <div>
                    <LoginForm />

                    <SocialAuthButtons />

                    <div className="flex justify-center mt-7">
                        <Link
                            href={"/auth/forgot-password"}
                            className="flex justify-center"
                        >
                            <Button variant={"link"} className="cursor-pointer">
                                <span>Olvidaste tu contraseña?</span>
                            </Button>
                        </Link>
                    </div>
                </div>
            </CardContent>
        </Card>
    )
}