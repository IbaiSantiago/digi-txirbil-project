import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Factory, Info, ShieldCheck, UserRound } from "lucide-react";

export default async function ProtectedPage() {
  const supabase = await createClient();
  const { data, error } = await supabase.auth.getClaims();
  if (error || !data?.claims) {
    redirect("/auth/login");
  }

  const email = String(data.claims.email ?? "");

  return (
    <section className="flex flex-col gap-8">
      <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
        <div>
          <Badge variant="secondary" className="mb-4 gap-1.5 rounded-full px-3 py-1">
            <Factory className="size-3.5" aria-hidden="true" />
            Espacio de trabajo
          </Badge>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Panel de planta
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground sm:text-base">
            Tu punto de acceso a la información de TXIRBIL Mecanizados.
          </p>
        </div>
        <div className="flex w-fit items-center gap-2 rounded-xl border bg-card px-3.5 py-2.5 text-sm shadow-sm">
          <span className="flex size-8 items-center justify-center rounded-lg bg-accent text-accent-foreground">
            <UserRound className="size-4" aria-hidden="true" />
          </span>
          <span className="max-w-[min(60vw,280px)] truncate font-medium">{email}</span>
        </div>
      </div>

      <Card className="overflow-hidden">
        <CardContent className="flex flex-col gap-6 p-6 sm:flex-row sm:items-center sm:p-8">
          <div className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-accent text-accent-foreground">
            <Info className="size-6" aria-hidden="true" />
          </div>
          <div className="min-w-0 flex-1">
            <h2 className="text-lg font-semibold">Estamos preparando el panel</h2>
            <p className="mt-1 max-w-2xl text-sm leading-6 text-muted-foreground">
              Has iniciado sesión correctamente. Los indicadores y herramientas
              de producción aparecerán aquí cuando estén disponibles.
            </p>
          </div>
          <Badge variant="outline" className="w-fit shrink-0 gap-1.5 rounded-full px-3 py-1.5">
            <ShieldCheck className="size-3.5 text-primary" aria-hidden="true" />
            Zona privada
          </Badge>
        </CardContent>
      </Card>
    </section>
  );
}
