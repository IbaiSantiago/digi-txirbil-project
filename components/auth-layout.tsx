import {
  ArrowLeft,
  Factory,
  Gauge,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import Link from "next/link";

export function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <main className="min-h-svh px-4 py-5 sm:px-6 sm:py-8 lg:px-8">
      <div className="mx-auto grid min-h-[min(820px,calc(100svh-4rem))] w-full max-w-6xl overflow-hidden rounded-[1.75rem] border bg-card shadow-xl shadow-slate-950/5 lg:grid-cols-[0.92fr_1.08fr]">
        <aside className="technical-grid relative hidden flex-col justify-between overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-orange-950 p-10 text-white lg:flex xl:p-14">
          <div className="pointer-events-none absolute -right-36 -top-28 size-[26rem] rounded-full border border-white/[0.08]" />
          <div className="pointer-events-none absolute -right-20 -top-12 size-[19rem] rounded-full border border-white/[0.08]" />
          <div className="pointer-events-none absolute -bottom-28 -left-28 size-80 rounded-full bg-orange-500/15 blur-[90px]" />
          <div className="relative">
            <Link href="/" className="inline-flex items-center gap-3">
              <span className="flex size-11 items-center justify-center rounded-xl bg-gradient-to-br from-orange-300 to-orange-500 text-slate-950 shadow-lg shadow-orange-500/20">
                <Factory className="size-5" aria-hidden="true" />
              </span>
              <span className="text-sm font-bold tracking-wide">
                TXIRBIL <span className="font-medium text-white/60">/ PLANTA 4.0</span>
              </span>
            </Link>
          </div>

          <div className="relative max-w-md">
            <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-orange-200/20 bg-orange-200/[0.08] px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-orange-100">
              <Sparkles className="size-3.5 text-orange-300" aria-hidden="true" />
              Digitalización industrial
            </span>
            <h1 className="text-4xl font-semibold leading-[1.08] tracking-tight xl:text-5xl">
              Del taller,
              <br />
              a una visión
              <br />
              conectada.
            </h1>
            <p className="mt-5 max-w-sm text-base leading-7 text-slate-300">
              El espacio digital de TXIRBIL Mecanizados para producir con más
              información, coordinación y claridad.
            </p>
            <div className="mt-9 grid max-w-sm grid-cols-2 gap-3">
              <div className="rounded-xl border border-white/10 bg-white/[0.05] p-3.5 backdrop-blur">
                <Gauge className="size-4 text-orange-300" aria-hidden="true" />
                <p className="mt-3 text-xs font-semibold">Producción</p>
                <p className="mt-1 text-[11px] text-slate-400">Actividad de planta</p>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/[0.05] p-3.5 backdrop-blur">
                <ShieldCheck className="size-4 text-orange-300" aria-hidden="true" />
                <p className="mt-3 text-xs font-semibold">Acceso protegido</p>
                <p className="mt-1 text-[11px] text-slate-400">Entorno seguro</p>
              </div>
            </div>
          </div>

          <p className="relative flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.14em] text-slate-400">
            <span className="size-1.5 rounded-full bg-orange-400" />
            TXIRBIL Mecanizados S.L. · Proyecto educativo
          </p>
        </aside>

        <section className="flex flex-col justify-center px-5 py-8 sm:px-10 lg:px-12 xl:px-16">
          <Link
            href="/"
            className="mb-8 inline-flex w-fit items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground lg:hidden"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            Volver al inicio
          </Link>
          <div className="mx-auto w-full max-w-md">{children}</div>
          <p className="mt-8 text-center text-[11px] text-muted-foreground">
            TXIRBIL Mecanizados S.L. · Entorno formativo
          </p>
        </section>
      </div>
    </main>
  );
}
