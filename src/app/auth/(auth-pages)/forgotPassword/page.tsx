import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ArrowLeft, Mail } from "lucide-react";
import Link from "next/link";

export default function ForgotPassword() {
    return (
        <Card className="w-full max-w-sm">
            <CardHeader>
                <div className="flex flex-col items-center space-y-2">
                    <CardTitle className="text-2xl">Olvidaste tu Contraseña</CardTitle>
                    <CardDescription className="text-center">No hay problema. Ingresa tu Email debajo y te enviaremos un link para restaurar tu contraseña</CardDescription>
                </div>
            </CardHeader>

            <CardContent>
                <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground"/>
                    <Input type="email" placeholder="Ingresa tu email" className="pl-10"/>

                </div>

                <div className="flex flex-col space-y-2 mt-7">
                    <Button>
                        <span className="text-white">Enviar Link de reset</span>
                    </Button>
                    <Link
                        href={"/auth/login"}
                        className="flex justify-center"
                    >
                        <Button variant={"link"} className="cursor-pointer">
                            
                            <ArrowLeft className="size-4"/>
                            <span>Volver al Login</span>
                        </Button>
                    </Link>
                </div>
            </CardContent>
        </Card>
    );
}