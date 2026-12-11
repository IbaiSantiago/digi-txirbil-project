import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  ArrowDown,
  ArrowRight,
  BarChart3,
  Factory,
  Gauge,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col">
      <SiteHeader />
      <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <section className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div className="max-w-2xl">
            <Badge variant="secondary" className="mb-6 gap-2 rounded-full px-3.5 py-1.5 text-xs font-medium">
              <span className="size-1.5 rounded-full bg-primary" />
              Mecanizado de precisión desde 1994
            </Badge>
            <h1 className="text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
              La planta,
              <br />
              <span className="text-primary">conectada.</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
              TXIRBIL Planta 4.0 reúne en un mismo espacio la información de
              producción, calidad y mejora continua de nuestro taller.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg" className="group">
                <Link href="/protected">
                  Entrar al panel
                  <ArrowRight className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="#plataforma">
                  Descubrir la plataforma
                  <ArrowDown aria-hidden="true" />
                </Link>
              </Button>
            </div>
            <div className="mt-8 flex items-center gap-2 text-sm text-muted-foreground">
              <ShieldCheck className="size-4 text-primary" aria-hidden="true" />
              Acceso seguro para el equipo de planta
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-xl lg:mx-0">
            <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-primary/10 via-transparent to-sky-500/10 blur-2xl" />
            <div className="relative overflow-hidden rounded-[1.75rem] border bg-card p-5 shadow-2xl shadow-slate-950/10 sm:p-7">
              <div className="flex items-center justify-between gap-4 border-b pb-5">
                <div className="flex items-center gap-3">
                  <span className="flex size-11 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                    <Factory className="size-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold">TXIRBIL Planta 4.0</p>
                    <p className="mt-0.5 text-xs text-muted-foreground">Vista general de planta</p>
                  </div>
                </div>
                <Badge variant="outline" className="gap-1.5 rounded-full px-2.5 py-1 text-[11px]">
                  <span className="size-1.5 rounded-full bg-amber-500" />
                  En preparación
                </Badge>
              </div>

              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <div className="surface-card surface-card-hover p-4">
                  <span className="flex size-9 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                    <Gauge className="size-4" aria-hidden="true" />
                  </span>
                  <p className="mt-4 text-sm font-semibold">Producción</p>
                  <p className="mt-1 text-xs leading-5 text-muted-foreground">Seguimiento de la actividad en planta</p>
                </div>
                <div className="surface-card surface-card-hover p-4">
                  <span className="flex size-9 items-center justify-center rounded-lg bg-sky-500/10 text-sky-700 dark:text-sky-300">
                    <BarChart3 className="size-4" aria-hidden="true" />
                  </span>
                  <p className="mt-4 text-sm font-semibold">Analítica</p>
                  <p className="mt-1 text-xs leading-5 text-muted-foreground">Indicadores para apoyar decisiones</p>
                </div>
                <div className="col-span-full flex items-center gap-3 rounded-xl bg-muted/70 p-4">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-violet-500/10 text-violet-700 dark:text-violet-300">
                    <Sparkles className="size-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-sm font-medium">Tecnología al servicio del taller</p>
                    <p className="mt-0.5 text-xs leading-5 text-muted-foreground">Una iniciativa de digitalización de TXIRBIL Mecanizados.</p>
                  </div>
                </div>
              </div>
              <div className="mt-5 flex items-center gap-2 border-t pt-4 text-xs text-muted-foreground">
                <ShieldCheck className="size-4 text-primary" aria-hidden="true" />
                Plataforma educativa · Datos de demostración
              </div>
            </div>
          </div>
        </section>

        <section
          id="plataforma"
          className="mt-20 grid gap-4 border-t pt-8 sm:grid-cols-3 sm:gap-8 lg:mt-24"
        >
          <div>
            <p className="text-sm font-semibold">Producción</p>
            <p className="mt-1 text-sm leading-6 text-muted-foreground">Información de actividad y órdenes de fabricación.</p>
          </div>
          <div>
            <p className="text-sm font-semibold">Calidad</p>
            <p className="mt-1 text-sm leading-6 text-muted-foreground">Una visión más clara de controles e incidencias.</p>
          </div>
          <div>
            <p className="text-sm font-semibold">Mejora continua</p>
            <p className="mt-1 text-sm leading-6 text-muted-foreground">Datos como punto de partida para decidir mejor.</p>
          </div>
        </section>
      </div>
      <SiteFooter />
    </main>
  );
}
