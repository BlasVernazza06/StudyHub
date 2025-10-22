import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { X } from "lucide-react";

export default function Notifications() {
    return (
        <div className="pointer-events-none">
            <Alert
               
                className={`relative shadow-lg backdrop-blur-sm bg-background/95 transition-all duration-200 hover:shadow-xl `}
            >
            <div className="flex items-start gap-3">
                <div className="mt-0.5"></div>
                <div className="flex-1 min-w-0">
                <AlertTitle className="font-semibold text-sm">alerta</AlertTitle>
                
                </div>
                <Button
                    variant="ghost"
                    size="icon"
                    className="h-6 w-6 shrink-0 opacity-70 hover:opacity-100 transition-opacity"
                >
                    <X className="h-4 w-4" />
                </Button>
            </div>
            </Alert>
        </div>
    );
}