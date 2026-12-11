import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { FileText, ShieldCheck } from "lucide-react";

type LegalPageProps = {
  title: string;
  summary: string;
};

export function LegalPage({ title, summary }: LegalPageProps) {
  return (
    <main className="flex min-h-screen flex-col">
      <SiteHeader />
      <div className="mx-auto flex w-full max-w-4xl flex-1 flex-col px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <Badge variant="secondary" className="mb-5 w-fit gap-2">
          <ShieldCheck className="size-3.5" aria-hidden="true" />
          Información de TXIRBIL
        </Badge>
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h1>
        <p className="mt-3 max-w-2xl leading-7 text-muted-foreground">{summary}</p>
        <Card className="mt-8">
          <CardContent className="flex gap-4 p-5 sm:p-7">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-accent text-accent-foreground">
              <FileText className="size-5" aria-hidden="true" />
            </span>
            <div>
              <h2 className="font-semibold">Contenido pendiente de revisión</h2>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                Esta página es una estructura inicial. Antes de publicar el
                proyecto, completa este apartado con la información real del
                responsable y las condiciones aplicables.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
      <SiteFooter />
    </main>
  );
}
