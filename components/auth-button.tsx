import Link from "next/link";
import { Button } from "./ui/button";
import { createClient } from "@/lib/supabase/server";
import { LogoutButton } from "./logout-button";

export async function AuthButton() {
  const supabase = await createClient();

  // You can also use getUser() which will be slower.
  const { data } = await supabase.auth.getClaims();

  const user = data?.claims;

  return user ? (
    <div className="flex min-w-0 items-center gap-3">
      <span className="hidden max-w-48 truncate text-sm text-muted-foreground sm:inline">
        Hola, {user.email}
      </span>
      <LogoutButton />
    </div>
  ) : (
    <div className="flex items-center gap-1 sm:gap-2">
      <Button asChild size="sm" variant="ghost">
        <Link href="/auth/login">Iniciar sesión</Link>
      </Button>
      <Button asChild size="sm" className="hidden sm:inline-flex">
        <Link href="/auth/sign-up">Crear cuenta</Link>
      </Button>
    </div>
  );
}
