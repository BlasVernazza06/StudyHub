import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Plus } from "lucide-react";
import Link from "next/link";
import AddWorkspace from "./components/add-workspace-modal";

export default function HomePage() {
    return (
        <div className="w-full flex justify-center">
            <div className="max-w-7xl w-full mt-10 px-4">
                <header className="mb-7">
                    <h1 className="text-2xl font-medium">Mis Workspaces</h1>
                </header>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    <Link href={'/dashboard/diseño-de-producto'}>
                        <Card className="py-0 gap-0 overflow-hidden hover:shadow-lg transition-shadow cursor-pointer">
                            <CardHeader className="p-0">
                                <img 
                                    src="/placeholder.svg" 
                                    alt="Diseño de Producto" 
                                    className="h-40 w-full object-cover" 
                                />
                            </CardHeader>
                            <CardContent className="py-2">
                                <p className="font-medium">Diseño de Producto</p>
                            </CardContent>
                        </Card>
                    </Link>

                    <Link href={'/dashboard/diseño'}>
                        <Card className="py-0 gap-0 overflow-hidden hover:shadow-lg transition-shadow cursor-pointer">
                            <CardHeader className="p-0">
                                <img 
                                    src="/placeholder.svg" 
                                    alt="Diseño de Producto" 
                                    className="h-40 w-full object-cover" 
                                />
                            </CardHeader>
                            <CardContent className="py-2">
                                <p className="font-medium">Producto Marketing</p>
                            </CardContent>
                        </Card>
                    </Link>

                    <AddWorkspace/>

                </div>
            </div>
        </div>
    );
}