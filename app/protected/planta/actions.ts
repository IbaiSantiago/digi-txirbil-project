"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";

const nonNegativeInteger = (label: string) =>
  z
    .string()
    .trim()
    .min(1, `${label} es obligatorio.`)
    .regex(/^-?\d+$/, `${label} debe ser un número entero.`)
    .transform(Number)
    .refine(Number.isSafeInteger, `${label} está fuera del rango permitido.`)
    .refine((value) => value >= 0, `${label} no puede ser negativo.`);

const positiveId = (label: string) =>
  z
    .string()
    .trim()
    .min(1, `Selecciona ${label}.`)
    .regex(/^\d+$/, `Selecciona ${label}.`)
    .transform(Number)
    .refine(Number.isSafeInteger, `El identificador de ${label} no es válido.`)
    .refine((value) => value > 0, `Selecciona ${label}.`);

const partSchema = z
  .object({
    fecha: z
      .string()
      .regex(/^\d{4}-\d{2}-\d{2}$/, "Indica una fecha válida.")
      .refine((value) => {
        const parsed = new Date(`${value}T00:00:00.000Z`);
        return (
          !Number.isNaN(parsed.getTime()) &&
          parsed.toISOString().slice(0, 10) === value
        );
      }, "Indica una fecha válida."),
    turno: z.enum(["mañana", "tarde", "noche"], {
      error: "Selecciona un turno válido.",
    }),
    maquina_id: positiveId("una máquina"),
    operario_id: positiveId("un operario"),
    orden_id: positiveId("una orden de fabricación"),
    minutos_disponibles: nonNegativeInteger("Los minutos disponibles"),
    minutos_parada: nonNegativeInteger("Los minutos de parada").refine(
      (value) => value <= 450,
      "Los minutos de parada no pueden superar 450.",
    ),
    piezas_buenas: nonNegativeInteger("Las piezas buenas"),
    piezas_defectuosas: nonNegativeInteger("Las piezas defectuosas"),
    observaciones: z
      .string()
      .trim()
      .max(1000, "Las observaciones no pueden superar los 1.000 caracteres."),
  })
  .superRefine((value, context) => {
    if (value.minutos_parada > value.minutos_disponibles) {
      context.addIssue({
        code: "custom",
        path: ["minutos_parada"],
        message:
          "Los minutos de parada no pueden superar los minutos disponibles.",
      });
    }

    if (value.minutos_parada > 0 && value.observaciones.length === 0) {
      context.addIssue({
        code: "custom",
        path: ["observaciones"],
        message:
          "Indica el motivo de la parada cuando registres minutos de parada.",
      });
    }
  });

function getFormString(formData: FormData, key: string) {
  const value = formData.get(key);
  return typeof value === "string" ? value : "";
}

export type SavePartResult =
  | { ok: true; message: string }
  | { ok: false; message: string };

export async function saveProductionPart(
  formData: FormData,
): Promise<SavePartResult> {
  const parsed = partSchema.safeParse({
    fecha: getFormString(formData, "fecha"),
    turno: getFormString(formData, "turno"),
    maquina_id: getFormString(formData, "maquina_id"),
    operario_id: getFormString(formData, "operario_id"),
    orden_id: getFormString(formData, "orden_id"),
    minutos_disponibles: getFormString(formData, "minutos_disponibles"),
    minutos_parada: getFormString(formData, "minutos_parada"),
    piezas_buenas: getFormString(formData, "piezas_buenas"),
    piezas_defectuosas: getFormString(formData, "piezas_defectuosas"),
    observaciones: getFormString(formData, "observaciones"),
  });

  if (!parsed.success) {
    return {
      ok: false,
      message: parsed.error.issues[0]?.message ?? "Revisa los datos del parte.",
    };
  }

  const supabase = await createClient();
  const { data: claims, error: claimsError } = await supabase.auth.getClaims();
  if (claimsError || !claims?.claims) {
    return {
      ok: false,
      message: "Tu sesión ha caducado. Inicia sesión de nuevo para guardar el parte.",
    };
  }

  const [orderResult, machineResult, operatorResult] = await Promise.all([
    supabase
      .from("ordenes_fabricacion")
      .select("id,maquina_id,estado")
      .eq("id", parsed.data.orden_id)
      .maybeSingle(),
    supabase
      .from("maquinas")
      .select("id")
      .eq("id", parsed.data.maquina_id)
      .maybeSingle(),
    supabase
      .from("operarios")
      .select("id,fecha_baja")
      .eq("id", parsed.data.operario_id)
      .is("fecha_baja", null)
      .maybeSingle(),
  ]);

  const lookupError =
    orderResult.error ?? machineResult.error ?? operatorResult.error;
  if (lookupError) {
    return {
      ok: false,
      message: `No se pudieron validar los datos seleccionados en Supabase (código ${lookupError.code || "no disponible"}).`,
    };
  }

  if (!machineResult.data) {
    return { ok: false, message: "La máquina seleccionada ya no está disponible." };
  }
  if (!operatorResult.data) {
    return { ok: false, message: "El operario seleccionado no está activo." };
  }
  if (!orderResult.data || orderResult.data.estado !== "En curso") {
    return {
      ok: false,
      message: "La orden seleccionada ya no está en curso.",
    };
  }
  if (orderResult.data.maquina_id !== parsed.data.maquina_id) {
    return {
      ok: false,
      message: "La orden de fabricación no corresponde a la máquina seleccionada.",
    };
  }

  const { error } = await supabase.rpc("registrar_parte_produccion", {
    p_fecha: parsed.data.fecha,
    p_turno: parsed.data.turno,
    p_maquina_id: parsed.data.maquina_id,
    p_operario_id: parsed.data.operario_id,
    p_orden_id: parsed.data.orden_id,
    p_minutos_disponibles: parsed.data.minutos_disponibles,
    p_minutos_parada: parsed.data.minutos_parada,
    p_piezas_buenas: parsed.data.piezas_buenas,
    p_piezas_defectuosas: parsed.data.piezas_defectuosas,
    p_observaciones: parsed.data.observaciones || null,
  });

  if (error) {
    if (error.code === "PGRST202") {
      return {
        ok: false,
        message:
          "Falta instalar la función de registro. Ejecuta supabase/03-registrar-parte-produccion.sql en el Editor SQL de Supabase.",
      };
    }
    return {
      ok: false,
      message: `Supabase no pudo guardar el parte. Comprueba las políticas RLS (código ${error.code || "no disponible"}).`,
    };
  }

  revalidatePath("/protected/ordenes");
  revalidatePath("/protected/planta");

  return {
    ok: true,
    message: "Parte de producción registrado correctamente.",
  };
}
