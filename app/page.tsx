import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  ArrowDown,
  ArrowRight,
  BarChart3,
  Check,
  Factory,
  Gauge,
  Layers3,
  Shield,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col">
      <SiteHeader />
      <div className="relative isolate mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center overflow-hidden px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="pointer-events-none absolute -right-52 top-10 -z-10 size-[34rem] rounded-full bg-primary/10 blur-[120px]" />
        <section className="grid items-center gap-12 py-5 lg:grid-cols-[1fr_0.92fr] lg:gap-16 lg:py-14">
          <div className="max-w-2xl">
            <div className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-border/80 bg-card/75 px-3.5 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground shadow-sm backdrop-blur">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary/50 motion-reduce:animate-none" />
                <span className="relative inline-flex size-2 rounded-full bg-primary" />
              </span>
              Mecanizado de precisión · Desde 1994
            </div>
            <h1 className="max-w-2xl text-[2.75rem] font-semibold leading-[1.02] tracking-[-0.055em] sm:text-6xl lg:text-[4.5rem]">
              El taller,
              <br />
              <span className="bg-gradient-to-r from-primary via-orange-500 to-amber-500 bg-clip-text text-transparent">
                en una nueva
                <br className="hidden sm:block" /> dimensión.
              </span>
            </h1>
            <p className="mt-7 max-w-xl text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
              TXIRBIL Planta 4.0 conecta producción, calidad y mejora continua
              en un espacio digital diseñado para el trabajo real de planta.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg" className="group">
                <Link href="/protected">
                  Acceder a la plataforma
                  <ArrowRight className="transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="group">
                <Link href="#plataforma">
                  Explorar el proyecto
                  <ArrowDown className="transition-transform duration-200 group-hover:translate-y-0.5" aria-hidden="true" />
                </Link>
              </Button>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-muted-foreground">
              <span className="inline-flex items-center gap-2">
                <ShieldCheck className="size-4 text-primary" aria-hidden="true" />
                Acceso protegido
              </span>
              <span className="hidden h-4 w-px bg-border sm:block" />
              <span>Plataforma digital de planta</span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-xl lg:mx-0">
            <div className="absolute -inset-5 rounded-[2rem] bg-gradient-to-br from-primary/25 via-transparent to-amber-400/10 blur-2xl" />
            <div className="glass-surface technical-grid relative overflow-hidden rounded-[1.75rem] p-5 text-white sm:p-7">
              <div className="pointer-events-none absolute -right-20 -top-24 size-64 rounded-full border border-white/[0.08]" />
              <div className="pointer-events-none absolute -right-10 -top-14 size-44 rounded-full border border-white/[0.08]" />
              <div className="relative flex items-center justify-between gap-4 border-b border-white/10 pb-5">
                <div className="flex items-center gap-3">
                  <span className="flex size-10 items-center justify-center rounded-xl bg-gradient-to-br from-orange-400 to-orange-600 text-slate-950 shadow-lg shadow-orange-500/20">
                    <Factory className="size-[18px]" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold tracking-wide">TXIRBIL <span className="text-white/50">/</span> PLANTA 4.0</p>
                    <p className="mt-1 text-[10px] uppercase tracking-[0.16em] text-slate-400">Entorno digital de producción</p>
                  </div>
                </div>
                <Badge variant="outline" className="shrink-0 border-white/15 bg-white/[0.06] text-orange-200">
                  <span className="mr-1.5 inline-block size-1.5 rounded-full bg-orange-400" />
                  VISTA GENERAL
                </Badge>
              </div>

              <div className="relative mt-5 grid gap-3 sm:grid-cols-2">
                <div className="group rounded-2xl border border-white/10 bg-white/[0.045] p-4 transition-all duration-200 hover:-translate-y-1 hover:border-orange-400/40 hover:bg-white/[0.075]">
                  <div className="flex items-start justify-between">
                    <span className="flex size-10 items-center justify-center rounded-xl bg-orange-400/10 text-orange-300 ring-1 ring-orange-300/15">
                      <Gauge className="size-[18px]" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-[10px] tracking-wider text-white/35">01 / 03</span>
                  </div>
                  <p className="mt-5 text-sm font-semibold">Producción</p>
                  <p className="mt-1.5 text-xs leading-5 text-slate-400">Actividad y seguimiento de planta</p>
                </div>
                <div className="group rounded-2xl border border-white/10 bg-white/[0.045] p-4 transition-all duration-200 hover:-translate-y-1 hover:border-sky-300/40 hover:bg-white/[0.075]">
                  <div className="flex items-start justify-between">
                    <span className="flex size-10 items-center justify-center rounded-xl bg-sky-400/10 text-sky-300 ring-1 ring-sky-300/15">
                      <BarChart3 className="size-[18px]" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-[10px] tracking-wider text-white/35">02 / 03</span>
                  </div>
                  <p className="mt-5 text-sm font-semibold">Analítica</p>
                  <p className="mt-1.5 text-xs leading-5 text-slate-400">Datos para orientar decisiones</p>
                </div>
                <div className="group rounded-2xl border border-white/10 bg-white/[0.045] p-4 transition-all duration-200 hover:-translate-y-1 hover:border-emerald-300/40 hover:bg-white/[0.075]">
                  <div className="flex items-start justify-between">
                    <span className="flex size-10 items-center justify-center rounded-xl bg-emerald-400/10 text-emerald-300 ring-1 ring-emerald-300/15">
                      <Check className="size-[18px]" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-[10px] tracking-wider text-white/35">03 / 03</span>
                  </div>
                  <p className="mt-5 text-sm font-semibold">Calidad</p>
                  <p className="mt-1.5 text-xs leading-5 text-slate-400">Control y mejora continua</p>
                </div>
                <div className="flex flex-col justify-between rounded-2xl border border-orange-300/20 bg-gradient-to-br from-orange-400/15 via-orange-400/[0.06] to-transparent p-4">
                  <span className="flex size-10 items-center justify-center rounded-xl bg-orange-400/10 text-orange-200 ring-1 ring-orange-300/20">
                    <Layers3 className="size-[18px]" aria-hidden="true" />
                  </span>
                  <div className="mt-5">
                    <p className="text-sm font-semibold">Un espacio. Tres perspectivas.</p>
                    <p className="mt-1.5 text-xs leading-5 text-slate-400">Producción · analítica · calidad</p>
                  </div>
                </div>
              </div>
              <div className="relative mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4 text-[10px] font-medium uppercase tracking-[0.14em] text-slate-400">
                <span className="inline-flex items-center gap-2">
                  <Shield className="size-3.5 text-orange-300" aria-hidden="true" />
                  Acceso protegido
                </span>
                <span className="font-mono text-white/35">TX / DIGITAL OPERATIONS</span>
              </div>
            </div>
          </div>
        </section>

        <section
          id="plataforma"
          className="mt-12 grid gap-4 border-t border-border/80 pt-7 sm:grid-cols-3 sm:gap-6 lg:mt-14"
        >
          <div className="interactive-outline rounded-2xl p-4 sm:p-5">
            <div className="flex items-center gap-3">
              <span className="flex size-9 items-center justify-center rounded-xl bg-accent text-accent-foreground">
                <Wrench className="size-4" aria-hidden="true" />
              </span>
              <p className="text-sm font-semibold">Producción</p>
            </div>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">Seguimiento de la actividad y las órdenes de fabricación.</p>
          </div>
          <div className="interactive-outline rounded-2xl p-4 sm:p-5">
            <div className="flex items-center gap-3">
              <span className="flex size-9 items-center justify-center rounded-xl bg-sky-500/10 text-sky-700 dark:text-sky-300">
                <Check className="size-4" aria-hidden="true" />
              </span>
              <p className="text-sm font-semibold">Calidad</p>
            </div>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">Una lectura ordenada de controles e incidencias.</p>
          </div>
          <div className="interactive-outline rounded-2xl p-4 sm:p-5">
            <div className="flex items-center gap-3">
              <span className="flex size-9 items-center justify-center rounded-xl bg-violet-500/10 text-violet-700 dark:text-violet-300">
                <BarChart3 className="size-4" aria-hidden="true" />
              </span>
              <p className="text-sm font-semibold">Mejora continua</p>
            </div>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">Información para respaldar decisiones de planta.</p>
          </div>
        </section>
      </div>
      <SiteFooter />
    </main>
  );
}
