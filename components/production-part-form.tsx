"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  type SavePartResult,
  saveProductionPart,
} from "@/app/protected/planta/actions";
import { AlertCircle, CheckCircle2, ClipboardCheck, LoaderCircle } from "lucide-react";
import { type FormEvent, useState, useTransition } from "react";

type MachineOption = {
  id: number;
  codigo: string;
  nombre: string;
};

type OperatorOption = {
  id: number;
  nombre: string;
  apellidos: string;
  turno: string | null;
};

type OrderOption = {
  id: number;
  codigo: string;
  maquina_id: number | null;
};

type ProductionPartFormProps = {
  today: string;
  machines: MachineOption[];
  operators: OperatorOption[];
  orders: OrderOption[];
};

type FormValues = {
  fecha: string;
  turno: string;
  maquina_id: string;
  operario_id: string;
  orden_id: string;
  minutos_disponibles: string;
  minutos_parada: string;
  piezas_buenas: string;
  piezas_defectuosas: string;
  observaciones: string;
};

function initialValues(today: string): FormValues {
  return {
    fecha: today,
    turno: "mañana",
    maquina_id: "",
    operario_id: "",
    orden_id: "",
    minutos_disponibles: "450",
    minutos_parada: "0",
    piezas_buenas: "",
    piezas_defectuosas: "",
    observaciones: "",
  };
}

const selectClassName =
  "h-12 w-full rounded-xl border border-input bg-background/80 px-4 text-sm shadow-sm transition-all duration-200 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ring/10";

function FormField({
  id,
  label,
  children,
  help,
}: {
  id: string;
  label: string;
  children: React.ReactNode;
  help?: string;
}) {
  return (
    <div className="grid content-start gap-2.5">
      <Label htmlFor={id} className="text-sm font-semibold">
        {label}
      </Label>
      {children}
      {help && <p className="text-xs leading-5 text-muted-foreground">{help}</p>}
    </div>
  );
}

export function ProductionPartForm({
  today,
  machines,
  operators,
  orders,
}: ProductionPartFormProps) {
  const [values, setValues] = useState(() => initialValues(today));
  const [feedback, setFeedback] = useState<SavePartResult | null>(null);
  const [isPending, startTransition] = useTransition();

  const matchingOrders = values.maquina_id
    ? orders.filter(
        (order) => String(order.maquina_id) === values.maquina_id,
      )
    : [];

  function updateValue<K extends keyof FormValues>(
    key: K,
    value: FormValues[K],
  ) {
    setValues((current) => ({ ...current, [key]: value }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    setFeedback(null);

    startTransition(async () => {
      try {
        const result = await saveProductionPart(formData);
        setFeedback(result);
        if (result.ok) {
          setValues(initialValues(today));
        }
      } catch {
        setFeedback({
          ok: false,
          message:
            "No se pudo contactar con el servidor. Los datos del formulario se han conservado; inténtalo de nuevo.",
        });
      }
    });
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6">
      <Card>
        <CardContent className="grid gap-5 p-5 sm:grid-cols-2 sm:p-7 lg:grid-cols-3">
          <FormField id="fecha" label="Fecha del parte">
            <Input
              id="fecha"
              name="fecha"
              type="date"
              value={values.fecha}
              onChange={(event) => updateValue("fecha", event.target.value)}
              required
            />
          </FormField>

          <FormField
            id="maquina_id"
            label="Máquina"
            help="Selecciona el equipo en el que se ha trabajado."
          >
            <select
              id="maquina_id"
              name="maquina_id"
              className={selectClassName}
              value={values.maquina_id}
              onChange={(event) => {
                updateValue("maquina_id", event.target.value);
                updateValue("orden_id", "");
              }}
              required
            >
              <option value="">Selecciona una máquina</option>
              {machines.map((machine) => (
                <option key={machine.id} value={machine.id}>
                  {machine.codigo} · {machine.nombre}
                </option>
              ))}
            </select>
          </FormField>

          <FormField
            id="orden_id"
            label="Orden de fabricación"
            help="Solo se muestran órdenes en curso de la máquina seleccionada."
          >
            <select
              id="orden_id"
              name="orden_id"
              className={selectClassName}
              value={values.orden_id}
              onChange={(event) => updateValue("orden_id", event.target.value)}
              required
              disabled={!values.maquina_id}
            >
              <option value="">
                {values.maquina_id
                  ? matchingOrders.length > 0
                    ? "Selecciona una orden"
                    : "No hay órdenes en curso para esta máquina"
                  : "Selecciona primero una máquina"}
              </option>
              {matchingOrders.map((order) => (
                <option key={order.id} value={order.id}>
                  {order.codigo}
                </option>
              ))}
            </select>
          </FormField>

          <FormField id="operario_id" label="Operario">
            <select
              id="operario_id"
              name="operario_id"
              className={selectClassName}
              value={values.operario_id}
              onChange={(event) => {
                const operator = operators.find(
                  (item) => String(item.id) === event.target.value,
                );
                updateValue("operario_id", event.target.value);
                if (
                  operator?.turno === "mañana" ||
                  operator?.turno === "tarde" ||
                  operator?.turno === "noche"
                ) {
                  updateValue("turno", operator.turno);
                }
              }}
              required
            >
              <option value="">Selecciona un operario</option>
              {operators.map((operator) => (
                <option key={operator.id} value={operator.id}>
                  {operator.apellidos}, {operator.nombre}
                </option>
              ))}
            </select>
          </FormField>

          <FormField id="turno" label="Turno">
            <select
              id="turno"
              name="turno"
              className={selectClassName}
              value={values.turno}
              onChange={(event) => updateValue("turno", event.target.value)}
              required
            >
              <option value="mañana">Mañana · 06:00–14:00</option>
              <option value="tarde">Tarde · 14:00–22:00</option>
              <option value="noche">Noche · 22:00–06:00</option>
            </select>
          </FormField>

          <FormField id="minutos_disponibles" label="Minutos disponibles para producir">
            <Input
              id="minutos_disponibles"
              name="minutos_disponibles"
              type="number"
              min="0"
              step="1"
              inputMode="numeric"
              value={values.minutos_disponibles}
              onChange={(event) =>
                updateValue("minutos_disponibles", event.target.value)
              }
              required
            />
          </FormField>

          <FormField id="piezas_buenas" label="Piezas buenas">
            <Input
              id="piezas_buenas"
              name="piezas_buenas"
              type="number"
              min="0"
              step="1"
              inputMode="numeric"
              placeholder="0"
              value={values.piezas_buenas}
              onChange={(event) =>
                updateValue("piezas_buenas", event.target.value)
              }
              required
            />
          </FormField>

          <FormField id="piezas_defectuosas" label="Piezas defectuosas">
            <Input
              id="piezas_defectuosas"
              name="piezas_defectuosas"
              type="number"
              min="0"
              step="1"
              inputMode="numeric"
              placeholder="0"
              value={values.piezas_defectuosas}
              onChange={(event) =>
                updateValue("piezas_defectuosas", event.target.value)
              }
              required
            />
          </FormField>

          <FormField
            id="minutos_parada"
            label="Minutos de parada"
            help="Máximo permitido por parte: 450 minutos."
          >
            <Input
              id="minutos_parada"
              name="minutos_parada"
              type="number"
              min="0"
              max="450"
              step="1"
              inputMode="numeric"
              value={values.minutos_parada}
              onChange={(event) =>
                updateValue("minutos_parada", event.target.value)
              }
              required
            />
          </FormField>

          <div className="grid content-start gap-2.5 sm:col-span-2 lg:col-span-3">
            <Label htmlFor="observaciones" className="text-sm font-semibold">
              Motivo de parada / observaciones
            </Label>
            <textarea
              id="observaciones"
              name="observaciones"
              maxLength={1000}
              rows={4}
              value={values.observaciones}
              onChange={(event) =>
                updateValue("observaciones", event.target.value)
              }
              className="w-full resize-y rounded-xl border border-input bg-background/80 px-4 py-3 text-sm shadow-sm transition-all duration-200 placeholder:text-muted-foreground focus-visible:border-ring focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ring/10"
              placeholder="Describe brevemente la parada o añade una observación del turno…"
              aria-describedby="observaciones-ayuda"
            />
            <p
              id="observaciones-ayuda"
              className="text-xs leading-5 text-muted-foreground"
            >
              Si escribes una observación, se guardará como incidencia vinculada
              a la máquina, la OF y el operario.
            </p>
          </div>
        </CardContent>
      </Card>

      {feedback && (
        <div
          role={feedback.ok ? "status" : "alert"}
          aria-live={feedback.ok ? "polite" : "assertive"}
          className={`flex items-start gap-3 rounded-xl border p-4 text-sm ${
            feedback.ok
              ? "border-emerald-500/25 bg-emerald-500/10 text-emerald-800 dark:text-emerald-200"
              : "border-destructive/25 bg-destructive/10 text-destructive"
          }`}
        >
          {feedback.ok ? (
            <CheckCircle2 className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
          ) : (
            <AlertCircle className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
          )}
          <p>{feedback.message}</p>
        </div>
      )}

      <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-xl text-xs leading-5 text-muted-foreground">
          Las horas imputadas se calculan descontando las paradas de los minutos
          disponibles.
        </p>
        <Button
          type="submit"
          size="lg"
          className="min-h-14 w-full sm:w-auto sm:min-w-64"
          disabled={isPending}
        >
          {isPending ? (
            <LoaderCircle className="size-5 animate-spin" aria-hidden="true" />
          ) : (
            <ClipboardCheck className="size-5" aria-hidden="true" />
          )}
          {isPending ? "Guardando parte…" : "Registrar parte de producción"}
        </Button>
      </div>
    </form>
  );
}
