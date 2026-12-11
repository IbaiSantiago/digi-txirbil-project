import { AuthLayout } from "@/components/auth-layout";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { MailCheck } from "lucide-react";
import Link from "next/link";

export default function Page() {
  return (
    <AuthLayout>
      <Card className="border-border/80 shadow-lg shadow-slate-950/5">
        <CardHeader className="space-y-4 p-6 sm:p-8">
          <span className="flex size-12 items-center justify-center rounded-2xl bg-accent text-accent-foreground">
            <MailCheck className="size-6" aria-hidden="true" />
          </span>
          <div className="space-y-2">
            <CardTitle className="text-2xl tracking-tight">¡Gracias por registrarte!</CardTitle>
            <CardDescription>Confirma tu correo para continuar.</CardDescription>
          </div>
        </CardHeader>
        <CardContent className="px-6 pb-6 sm:px-8 sm:pb-8">
          <p className="text-sm leading-6 text-muted-foreground">
            Te hemos enviado un mensaje de confirmación. Cuando verifiques tu
            cuenta, podrás iniciar sesión.
          </p>
          <Button asChild variant="outline" className="mt-6 w-full">
            <Link href="/auth/login">Volver a iniciar sesión</Link>
          </Button>
        </CardContent>
      </Card>
    </AuthLayout>
  );
}
