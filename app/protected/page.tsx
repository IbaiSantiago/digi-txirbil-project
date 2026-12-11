import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Activity, Factory, Info, ShieldCheck, UserRound } from "lucide-react";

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
          <Badge variant="secondary" className="mb-4 gap-1.5">
            <Factory className="size-3.5" aria-hidden="true" />
            Espacio de trabajo
          </Badge>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Panel de control
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground sm:text-base">
            Tu punto de acceso a la información de TXIRBIL Mecanizados.
          </p>
        </div>
        <div className="flex w-fit max-w-full items-center gap-2 rounded-xl border border-border/80 bg-card/85 px-3.5 py-2.5 text-sm shadow-sm backdrop-blur">
          <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-accent text-accent-foreground">
            <UserRound className="size-4" aria-hidden="true" />
          </span>
          <span className="max-w-[min(60vw,280px)] truncate font-medium">{email}</span>
        </div>
      </div>

      <Card className="overflow-hidden">
        <CardContent className="p-0">
          <div className="grid lg:grid-cols-[1fr_0.78fr]">
            <div className="flex flex-col gap-5 p-6 sm:flex-row sm:items-start sm:p-8">
              <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-accent text-accent-foreground ring-1 ring-primary/10">
                <Info className="size-5" aria-hidden="true" />
              </div>
              <div className="min-w-0 flex-1">
                <Badge variant="outline" className="mb-3 gap-1.5 border-primary/20 bg-accent/70 text-accent-foreground">
                  <Activity className="size-3.5" aria-hidden="true" />
                  En preparación
                </Badge>
                <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">Tu espacio de planta</h2>
                <p className="mt-2 max-w-xl text-sm leading-6 text-muted-foreground">
                  Has iniciado sesión correctamente. Este panel reunirá los
                  indicadores y herramientas de producción a medida que estén
                  disponibles.
                </p>
              </div>
            </div>
            <div className="flex flex-col justify-center gap-4 border-t bg-muted/35 p-6 sm:p-8 lg:border-l lg:border-t-0">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                Acceso de usuario
              </p>
              <div className="flex items-center gap-3">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <ShieldCheck className="size-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-semibold">Sesión autenticada</p>
                  <p className="mt-0.5 max-w-full truncate text-xs text-muted-foreground">{email}</p>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </section>
  );
}
