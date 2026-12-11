import { ProductionPartForm } from "@/components/production-part-form";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { createClient } from "@/lib/supabase/server";
import { Factory, Info } from "lucide-react";

function getTodayInPlantTimezone() {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Madrid",
  }).format(new Date());
}

export default async function PlantProductionPage() {
  const supabase = await createClient();
  const [ordersResult, machinesResult, operatorsResult] = await Promise.all([
    supabase
      .from("ordenes_fabricacion")
      .select("id,codigo,maquina_id")
      .eq("estado", "En curso")
      .order("codigo"),
    supabase.from("maquinas").select("id,codigo,nombre").order("codigo"),
    supabase
      .from("operarios")
      .select("id,nombre,apellidos,turno")
      .is("fecha_baja", null)
      .order("apellidos"),
  ]);

  const loadError =
    ordersResult.error ?? machinesResult.error ?? operatorsResult.error;

  return (
    <section className="flex flex-col gap-6 sm:gap-8">
      <div>
        <Badge variant="secondary" className="mb-4 gap-1.5">
          <Factory className="size-3.5" aria-hidden="true" />
          Registro de turno
        </Badge>
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          Partes e incidencias
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground sm:text-base">
          Registra la producción del turno y deja constancia de las paradas
          desde la tablet de planta.
        </p>
      </div>

      <Card className="border-primary/15 bg-accent/45">
        <CardContent className="flex gap-3 p-4 sm:p-5">
          <Info
            className="mt-0.5 size-5 shrink-0 text-accent-foreground"
            aria-hidden="true"
          />
          <p className="text-sm leading-6 text-accent-foreground">
            Selecciona primero la máquina para ver sus órdenes en curso. Los
            campos de cantidades y minutos se validan también en el servidor.
          </p>
        </CardContent>
      </Card>

      {loadError ? (
        <Card>
          <CardContent className="p-6 sm:p-8">
            <p className="font-semibold">
              No se pudieron cargar las opciones del formulario.
            </p>
            <p className="mt-2 text-sm text-muted-foreground">
              Comprueba la conexión con Supabase y los permisos RLS. Código de
              error: {loadError.code || "no disponible"}.
            </p>
          </CardContent>
        </Card>
      ) : (
        <ProductionPartForm
          today={getTodayInPlantTimezone()}
          machines={machinesResult.data ?? []}
          operators={operatorsResult.data ?? []}
          orders={ordersResult.data ?? []}
        />
      )}
    </section>
  );
}
