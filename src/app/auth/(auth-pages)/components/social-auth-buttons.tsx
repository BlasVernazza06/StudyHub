"use client";

import { Button } from "@/components/ui/button";
import { signInWithSocial } from "@/lib/actions/auth-actions";
import { Loader2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export function SocialAuthButtons() {
  const [isLoading, setIsLoading] = useState<string | null>(null);

  const handleSocialAuth = async (provider: string) => {
    try {
      setIsLoading(provider);

      toast.loading(`Conectando con ${provider === "google" ? "Google" : "GitHub"}...`, {
        description: "Serás redirigido en un momento",
      });

      await signInWithSocial(provider);
    } catch (error) {
      console.error(`Error al iniciar sesión con ${provider}:`, error);
    } finally {
      setIsLoading(provider);
    }
  };

  return (
    <div className="flex flex-row gap-2 w-full mt-4">
      <Button
        variant="outline"
        className="flex-1 relative"
        onClick={() => handleSocialAuth("google")}
        disabled={isLoading !== null}
      >
        {isLoading === "google" ? (
          <Loader2 className="size-4 animate-spin" />
        ) : (
          <img src="/icons/google.svg" alt="google" className="size-4" />
        )}
      </Button>

      <Button
        variant="outline"
        className="flex-1 relative"
        onClick={() => handleSocialAuth("github")}
        disabled={isLoading !== null}
      >
        {isLoading === "github" ? (
          <Loader2 className="size-4 animate-spin" />
        ) : (
          <img src="/icons/github_light.svg" alt="github" className="size-4" />
        )}
      </Button>
    </div>
  );
}