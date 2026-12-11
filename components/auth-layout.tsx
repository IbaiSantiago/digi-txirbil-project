import { ArrowLeft, Factory, ShieldCheck, Sparkles } from "lucide-react";
import Link from "next/link";

export function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <main className="min-h-svh px-4 py-5 sm:px-6 sm:py-8 lg:px-8">
      <div className="mx-auto grid min-h-[min(820px,calc(100svh-4rem))] w-full max-w-6xl overflow-hidden rounded-[1.75rem] border bg-card shadow-xl shadow-slate-950/5 lg:grid-cols-[0.92fr_1.08fr]">
        <aside className="relative hidden flex-col justify-between overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-emerald-950 p-10 text-white lg:flex xl:p-14">
          <div className="absolute -right-24 -top-20 size-80 rounded-full border border-white/10" />
          <div className="absolute -right-12 -top-8 size-56 rounded-full border border-white/10" />
          <div className="relative">
            <Link href="/" className="inline-flex items-center gap-3">
              <span className="flex size-11 items-center justify-center rounded-xl bg-emerald-400 text-slate-950">
                <Factory className="size-5" aria-hidden="true" />
              </span>
              <span className="text-sm font-bold tracking-wide">
                TXIRBIL <span className="font-medium text-white/60">/ Planta 4.0</span>
              </span>
            </Link>
          </div>

          <div className="relative max-w-md">
            <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-emerald-200">
              <Sparkles className="size-3.5" aria-hidden="true" />
              Mecanizado de precisión desde 1994
            </span>
            <h1 className="text-4xl font-semibold leading-tight tracking-tight xl:text-5xl">
              Una planta.
              <br />
              Una visión más clara.
            </h1>
            <p className="mt-5 max-w-sm text-base leading-7 text-slate-300">
              El espacio digital de TXIRBIL Mecanizados para producción,
              calidad y mejora continua.
            </p>
            <div className="mt-10 flex items-center gap-3 text-sm text-slate-300">
              <ShieldCheck className="size-5 text-emerald-300" aria-hidden="true" />
              <span>Acceso protegido para el equipo de planta</span>
            </div>
          </div>

          <p className="relative text-xs text-slate-400">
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
          <p className="mt-8 text-center text-xs text-muted-foreground">
            TXIRBIL Mecanizados S.L. · Entorno formativo
          </p>
        </section>
      </div>
    </main>
  );
}
