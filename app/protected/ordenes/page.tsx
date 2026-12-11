import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { createClient } from "@/lib/supabase/server";
import {
  AlertTriangle,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  Search,
} from "lucide-react";
import Link from "next/link";
import { redirect } from "next/navigation";

const PAGE_SIZE = 25;
const VALID_STATUSES = ["Planificada", "En curso", "Terminada"] as const;

type OrdersPageProps = {
  searchParams: Promise<{
    page?: string;
    status?: string;
    q?: string;
  }>;
};

function getTodayInPlantTimezone() {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Madrid",
  }).format(new Date());
}

function formatDate(value: string | null) {
  if (!value) return "—";
  return new Intl.DateTimeFormat("es-ES", {
    timeZone: "UTC",
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }).format(new Date(`${value}T00:00:00Z`));
}

function statusVariant(status: string) {
  if (status === "Terminada") return "secondary" as const;
  if (status === "En curso") return "default" as const;
  return "outline" as const;
}

function firstRelation<T>(relation: T | T[] | null) {
  return Array.isArray(relation) ? relation[0] ?? null : relation;
}

function getPageHref(page: number, status: string, query: string) {
  const params = new URLSearchParams();
  params.set("page", String(page));
  if (status !== "all") params.set("status", status);
  if (query) params.set("q", query);
  return `/protected/ordenes?${params.toString()}`;
}

export default async function ManufacturingOrdersPage({
  searchParams,
}: OrdersPageProps) {
  const params = await searchParams;
  const requestedPage = Number.parseInt(params.page ?? "1", 10);
  const page =
    Number.isSafeInteger(requestedPage) &&
    requestedPage > 0 &&
    requestedPage <= 1_000_000
      ? requestedPage
      : 1;
  const status =
    VALID_STATUSES.find((candidate) => candidate === params.status) ?? "all";
  const query = (params.q ?? "").trim().slice(0, 80);

  const supabase = await createClient();
  let ordersQuery = supabase
    .from("ordenes_fabricacion")
    .select(
      "id,codigo,cantidad,fecha_entrega_prevista,fecha_fin,estado,cliente:clientes(nombre),pieza:piezas(referencia)",
      { count: "exact" },
    );

  if (status !== "all") {
    ordersQuery = ordersQuery.eq("estado", status);
  }
  if (query) {
    ordersQuery = ordersQuery.ilike("codigo", `%${query}%`);
  }

  const from = (page - 1) * PAGE_SIZE;
  const to = from + PAGE_SIZE - 1;
  const { data: orders, error, count } = await ordersQuery
    .order("fecha_entrega_prevista", { ascending: true, nullsFirst: false })
    .order("codigo", { ascending: true })
    .range(from, to);

  if (error) {
    return (
      <section className="flex flex-col gap-6">
        <div>
          <Badge variant="secondary" className="mb-4 gap-1.5">
            <ClipboardList className="size-3.5" aria-hidden="true" />
            Producción
          </Badge>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Órdenes de fabricación
          </h1>
        </div>
        <Card>
          <CardContent className="p-6 sm:p-8">
            <p className="font-semibold">No se pudieron cargar las órdenes.</p>
            <p className="mt-2 text-sm text-muted-foreground">
              Comprueba la conexión con Supabase y los permisos RLS. Código de
              error: {error.code || "no disponible"}.
            </p>
          </CardContent>
        </Card>
      </section>
    );
  }

  const total = count ?? 0;
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));

  if (page > totalPages) {
    redirect(getPageHref(totalPages, status, query));
  }

  const today = getTodayInPlantTimezone();
  const firstItem = total === 0 ? 0 : from + 1;
  const lastItem = Math.min(from + PAGE_SIZE, total);

  return (
    <section className="flex flex-col gap-6 sm:gap-8">
      <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
        <div>
          <Badge variant="secondary" className="mb-4 gap-1.5">
            <ClipboardList className="size-3.5" aria-hidden="true" />
            Producción
          </Badge>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Órdenes de fabricación
          </h1>
          <p className="mt-2 text-sm leading-6 text-muted-foreground sm:text-base">
            Consulta las fechas, cantidades y estado de las órdenes de planta.
          </p>
        </div>
        <Badge variant="outline" className="w-fit gap-1.5">
          <CalendarDays className="size-3.5" aria-hidden="true" />
          {total.toLocaleString("es-ES")} órdenes
        </Badge>
      </div>

      <Card>
        <CardContent className="p-4 sm:p-6">
          <form
            method="get"
            className="grid gap-4 sm:grid-cols-[minmax(0,1fr)_220px_auto] sm:items-end"
          >
            <div className="grid gap-2">
              <Label htmlFor="q">Buscar por código de OF</Label>
              <div className="relative">
                <Search
                  className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
                  aria-hidden="true"
                />
                <Input
                  id="q"
                  name="q"
                  type="search"
                  maxLength={80}
                  defaultValue={query}
                  placeholder="Ej.: OF-2026-0012"
                  className="pl-10"
                />
              </div>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="status">Estado</Label>
              <select
                id="status"
                name="status"
                defaultValue={status}
                className="h-12 w-full rounded-xl border border-input bg-background/80 px-4 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ring/10"
              >
                <option value="all">Todos los estados</option>
                {VALID_STATUSES.map((value) => (
                  <option key={value} value={value}>
                    {value}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex gap-2">
              <Button type="submit" className="min-h-12 flex-1 sm:flex-none">
                Buscar
              </Button>
              <Button asChild variant="outline" className="min-h-12">
                <Link href="/protected/ordenes">Limpiar</Link>
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      <Card className="overflow-hidden">
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[980px] border-collapse text-left text-sm">
              <thead className="bg-muted/60 text-xs uppercase tracking-wide text-muted-foreground">
                <tr>
                  <th scope="col" className="px-5 py-4 font-semibold">
                    Código de OF
                  </th>
                  <th scope="col" className="px-5 py-4 font-semibold">
                    Cliente
                  </th>
                  <th scope="col" className="px-5 py-4 font-semibold">
                    Referencia de pieza
                  </th>
                  <th scope="col" className="px-5 py-4 text-right font-semibold">
                    Cantidad
                  </th>
                  <th scope="col" className="px-5 py-4 font-semibold">
                    Fecha prevista
                  </th>
                  <th scope="col" className="px-5 py-4 font-semibold">
                    Fecha fin real
                  </th>
                  <th scope="col" className="px-5 py-4 font-semibold">
                    Estado
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/70">
                {orders?.map((order) => {
                  const late =
                    !!order.fecha_entrega_prevista &&
                    ((order.estado !== "Terminada" &&
                      order.fecha_entrega_prevista < today) ||
                      (order.estado === "Terminada" &&
                        !!order.fecha_fin &&
                        order.fecha_fin > order.fecha_entrega_prevista));
                  const cliente =
                    firstRelation(order.cliente)?.nombre ?? "Sin cliente";
                  const referencia =
                    firstRelation(order.pieza)?.referencia ?? "Sin referencia";
                  const estado = order.estado ?? "Sin estado";

                  return (
                    <tr
                      key={order.id}
                      className={`transition-colors hover:bg-muted/40 ${
                        late ? "bg-red-500/10" : ""
                      }`}
                    >
                      <td
                        className={`whitespace-nowrap px-5 py-4 font-semibold ${
                          late ? "border-l-4 border-l-red-500" : "border-l-4 border-l-transparent"
                        }`}
                      >
                        <span className="font-mono text-xs">{order.codigo}</span>
                        {late && (
                          <span className="mt-1 flex items-center gap-1 text-[11px] font-medium text-red-600 dark:text-red-300">
                            <AlertTriangle className="size-3.5" aria-hidden="true" />
                            Retrasada
                          </span>
                        )}
                      </td>
                      <td className="whitespace-nowrap px-5 py-4">{cliente}</td>
                      <td className="whitespace-nowrap px-5 py-4 font-mono text-xs">
                        {referencia}
                      </td>
                      <td className="whitespace-nowrap px-5 py-4 text-right tabular-nums">
                        {Number(order.cantidad).toLocaleString("es-ES")}
                      </td>
                      <td className="whitespace-nowrap px-5 py-4 tabular-nums">
                        {formatDate(order.fecha_entrega_prevista)}
                      </td>
                      <td className="whitespace-nowrap px-5 py-4 tabular-nums">
                        {formatDate(order.fecha_fin)}
                      </td>
                      <td className="whitespace-nowrap px-5 py-4">
                        <Badge
                          variant={late ? "destructive" : statusVariant(estado)}
                        >
                          {estado}
                        </Badge>
                      </td>
                    </tr>
                  );
                })}
                {(!orders || orders.length === 0) && (
                  <tr>
                    <td
                      colSpan={7}
                      className="px-5 py-14 text-center text-sm text-muted-foreground"
                    >
                      No hay órdenes que coincidan con la búsqueda y el estado
                      seleccionados.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          <div className="flex flex-col gap-4 border-t bg-muted/20 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <p className="text-xs text-muted-foreground sm:text-sm">
              Mostrando {firstItem.toLocaleString("es-ES")}–
              {lastItem.toLocaleString("es-ES")} de{" "}
              {total.toLocaleString("es-ES")} · Página{" "}
              {page.toLocaleString("es-ES")} de{" "}
              {totalPages.toLocaleString("es-ES")}
            </p>
            <div className="flex items-center gap-2">
              {page > 1 ? (
                <Button asChild variant="outline" size="sm">
                  <Link href={getPageHref(page - 1, status, query)}>
                    <ChevronLeft aria-hidden="true" />
                    Anterior
                  </Link>
                </Button>
              ) : (
                <Button variant="outline" size="sm" disabled>
                  <ChevronLeft aria-hidden="true" />
                  Anterior
                </Button>
              )}
              {page < totalPages ? (
                <Button asChild variant="outline" size="sm">
                  <Link href={getPageHref(page + 1, status, query)}>
                    Siguiente
                    <ChevronRight aria-hidden="true" />
                  </Link>
                </Button>
              ) : (
                <Button variant="outline" size="sm" disabled>
                  Siguiente
                  <ChevronRight aria-hidden="true" />
                </Button>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    </section>
  );
}
