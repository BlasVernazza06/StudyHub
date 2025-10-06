// app/auth/register/page.tsx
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

export default function Register() {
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
                
                {/* Tu formulario de registro aquí */}
                <div className="">
                    <form action="" className="space-y-6">
                        <div>
                            <label htmlFor="">Nombre</label>
                            <Input type="email" placeholder="Jhon Doe"/>
                        </div>
                        <div>
                            <label htmlFor="">Correo electronico</label>
                            <Input type="email" placeholder="usuario@ejemplo.com"/>
                        </div>
                        <div>
                            <label htmlFor="">Contraseña</label>
                            <Input type="password" placeholder="*********"/>
                        </div>
                        
                        <Button className="w-full text-white">Iniciar Sesion</Button>
                    </form>

                    <div>
                        <span></span>
                    </div>

                    <div className="flex justify-center">
                        <Link
                            href={'/confrm'}
                            className="w-max mt-7"    
                        >
                            <span className="text-primary hover:underline">Ya tienes una cuenta?</span>
                        </Link>
                    </div>
                </div>
            </CardContent>
        </Card>
    )
}