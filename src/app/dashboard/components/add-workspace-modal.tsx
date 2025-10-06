// add-workspace-modal.tsx
'use client'
import {useState} from 'react'
import { ChevronDown, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from '@/components/ui/input';
import { DropdownMenu, DropdownMenuSeparator, DropdownMenuLabel, DropdownMenuContent, DropdownMenuTrigger, DropdownMenuItem } from '@/components/ui/dropdown-menu';

export default function AddWorkspace() {
    const [addWorkspaceModal, setAddWorkspaceModal] = useState<boolean>(false)
    
    return (
        <>
            <Card className="py-0 overflow-hidden border-2 border-dashed border-muted-foreground/25 hover:border-primary/50 hover:shadow-lg transition-all cursor-pointer group">
                <CardContent className="flex flex-col items-center justify-center min-h-[240px] px-2">
                    <div className="flex flex-col items-center gap-4 text-center">
                        <div className="size-12 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                            <Plus className="size-6 text-primary" />
                        </div>
                        <div className="space-y-2">
                            <p className="font-medium text-foreground">
                                Crear Workspace
                            </p>
                            <p className="text-sm text-muted-foreground">
                                Organiza tus proyectos y materiales
                            </p>
                        </div>
                        <Button 
                            variant="default" 
                            size="sm"
                            className="mt-2 text-foreground"
                            onClick={() => setAddWorkspaceModal(true)}
                        >
                            Crear Nuevo
                        </Button>
                    </div>
                </CardContent>
            </Card>

            {addWorkspaceModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center">
                    {/* Overlay con blur */}
                    <div 
                        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
                        onClick={() => setAddWorkspaceModal(false)}
                    />
                    
                    {/* Card del modal */}
                    <Card className='relative w-full max-w-md mx-4 z-10'>
                        <CardHeader>
                            <div>
                                <p className="text-lg font-semibold">Crear un nuevo Workspace</p>
                            </div>
                        </CardHeader>

                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <label htmlFor="workspace-name" className="text-sm font-medium">
                                    Nombre del Workspace
                                </label>
                                <Input 
                                    id="workspace-name"
                                    type='text' 
                                    placeholder="Ej: Diseño de Producto"
                                />
                            </div>
                            <div className="flex flex-col space-y-2">
                                <label htmlFor="workspace-name" className="text-sm font-medium">
                                    Nombre del Workspace
                                </label>
                                <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                        <Button
                                        variant="outline"
                                        className="flex h-10 w-full justify-between items-center px-3 py-2 text-sm"
                                        >
                                            <span className="text-muted-foreground">Elige un Icono</span>
                                            <ChevronDown className='size-4'/>
                                        </Button>
                                    </DropdownMenuTrigger>

                                    <DropdownMenuContent className="w-100">
                                        <DropdownMenuLabel>Selecciona una opción</DropdownMenuLabel>
                                        <DropdownMenuSeparator />
                                        <DropdownMenuItem>Profile</DropdownMenuItem>
                                        <DropdownMenuItem>Billing</DropdownMenuItem>
                                        <DropdownMenuItem>Team</DropdownMenuItem>
                                        <DropdownMenuItem>Subscription</DropdownMenuItem>
                                    </DropdownMenuContent>
                                </DropdownMenu>
                            </div>
                            <div className="flex gap-2 justify-end">
                                <Button variant="outline" onClick={() => setAddWorkspaceModal(false)}>
                                    Cancelar
                                </Button>
                                <Button variant="default">
                                    Crear
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            )}   
        </>
    );
}