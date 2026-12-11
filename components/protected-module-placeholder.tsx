import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Construction, type LucideIcon } from "lucide-react";

type ProtectedModulePlaceholderProps = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export function ProtectedModulePlaceholder({
  title,
  description,
  icon: Icon,
}: ProtectedModulePlaceholderProps) {
  return (
    <section className="flex flex-col gap-8">
      <div>
        <Badge variant="secondary" className="mb-4 gap-1.5">
          <Icon className="size-3.5" aria-hidden="true" />
          Área de planta
        </Badge>
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h1>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground sm:text-base">
          {description}
        </p>
      </div>

      <Card className="overflow-hidden">
        <CardContent className="flex flex-col gap-5 p-6 sm:flex-row sm:items-center sm:p-8">
          <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-accent text-accent-foreground">
            <Construction className="size-5" aria-hidden="true" />
          </div>
          <div>
            <Badge variant="outline" className="mb-3 border-primary/20 bg-accent/70 text-accent-foreground">
              Estructura inicial
            </Badge>
            <h2 className="text-lg font-semibold">Módulo preparado para su desarrollo</h2>
            <p className="mt-1 max-w-2xl text-sm leading-6 text-muted-foreground">
              Esta página define el espacio y la navegación del módulo. Sus
              operaciones y datos todavía no están implementados.
            </p>
          </div>
        </CardContent>
      </Card>
    </section>
  );
}
