'use client'

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { addUserToWorkspace } from "@/lib/actions/workspace-actions";

export default function AddUserButton({ workspaceId }: { workspaceId: string }) {
  const [addModal, setAddModal] = useState(false);
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setLoading(true);
      await addUserToWorkspace(workspaceId, email);
      alert("Usuario agregado al workspace");
      setAddModal(false);
      setEmail("");
    } catch (err) {
      console.error(err);
      alert("Error al agregar el usuario");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div>
        <Button className="text-white" onClick={() => setAddModal(true)}>
          <Plus className="mr-2 h-4 w-4" />
          Invitar
        </Button>
      </div>

      {addModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          {/* Fondo oscuro */}
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setAddModal(false)}
          />

          {/* Card del modal */}
          <Card className="relative w-full max-w-md mx-4 z-10">
            <CardHeader>
              <p className="text-lg font-semibold">Invitar usuario al workspace</p>
            </CardHeader>

            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium">
                    Correo del usuario
                  </label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    maxLength={50}
                    placeholder="ejemplo@correo.com"
                  />
                </div>

                <div className="flex gap-2 justify-end">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setAddModal(false)}
                  >
                    Cancelar
                  </Button>
                  <Button type="submit" variant="default" disabled={loading}>
                    {loading ? "Enviando..." : "Invitar"}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      )}
    </>
  );
}
