import { AuthLayout } from "@/components/auth-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AlertCircle } from "lucide-react";
import { Suspense } from "react";

async function ErrorContent({
  searchParams,
}: {
  searchParams: Promise<{ error: string }>;
}) {
  const params = await searchParams;
  const messages: Record<string, string> = {
    confirmation_failed:
      "No se pudo confirmar el correo. El enlace puede haber caducado o ya se ha utilizado.",
    missing_confirmation_data:
      "El enlace de confirmación está incompleto. Solicita uno nuevo e inténtalo otra vez.",
  };

  return (
    <p className="text-sm leading-6 text-muted-foreground">
      {messages[params?.error ?? ""] ??
        "No se pudo completar la operación. Vuelve a intentarlo o solicita un enlace nuevo."}
    </p>
  );
}

export default function Page({
  searchParams,
}: {
  searchParams: Promise<{ error: string }>;
}) {
  return (
    <AuthLayout>
      <Card className="border-border/80 shadow-lg shadow-slate-950/5">
        <CardHeader className="space-y-4 p-6 sm:p-8">
          <span className="flex size-12 items-center justify-center rounded-2xl bg-destructive/10 text-destructive">
            <AlertCircle className="size-6" aria-hidden="true" />
          </span>
          <CardTitle className="text-2xl tracking-tight">No se pudo completar la operación</CardTitle>
        </CardHeader>
        <CardContent className="px-6 pb-6 sm:px-8 sm:pb-8">
          <Suspense>
            <ErrorContent searchParams={searchParams} />
          </Suspense>
        </CardContent>
      </Card>
    </AuthLayout>
  );
}
