import { AlertTriangle } from "lucide-react";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";

export function EnvVarWarning() {
  return (
    <div className="flex min-w-0 items-center gap-2 sm:gap-3">
      <Badge variant="outline" className="gap-1.5 border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300">
        <AlertTriangle className="size-3.5" aria-hidden="true" />
        <span className="hidden sm:inline">Configuración de Supabase pendiente</span>
      </Badge>
      <div className="hidden gap-2 sm:flex">
        <Button size="sm" variant="outline" disabled>
          Iniciar sesión
        </Button>
        <Button size="sm" disabled>
          Crear cuenta
        </Button>
      </div>
    </div>
  );
}
