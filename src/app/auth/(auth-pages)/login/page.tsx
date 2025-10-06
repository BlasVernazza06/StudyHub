// app/auth/login/page.tsx
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"

import { AuthTabs } from "@/app/auth/(auth-pages)/components/auth-tabs"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function Login() {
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
                
                {/* Tu formulario de login aquí */}
                <div className="">
                    <form action="" className="space-y-6">
                        <div>
                            <label htmlFor="">Correo electronico</label>
                            <Input type="email" placeholder="usuario@ejemplo.com"/>
                        </div>
                        <div>
                            <label htmlFor="">Contraseña</label>
                            <Input type="password" placeholder="*********"/>
                        </div>
                        
                        <Button className="w-full text-white">Registrarse</Button>
                    </form>

                    <div>
                        <span></span>
                    </div>

                    <div className="flex flex-row gap-2 w-full mt-7">
                        <Button variant={"outline"} className="flex-1">
                            <img src="/icons/google.svg" alt="google" className="size-4" />
                        </Button>
                        
                        <Button variant={"outline"} className="flex-1">
                            <img src="/icons/github_light.svg" alt="github" className="size-4"/>
                        </Button>
                    </div>

                    <div className="flex justify-center mt-7">
                        <Link
                            href={"/auth/login"}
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