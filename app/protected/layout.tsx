import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { SiteFooter } from "@/components/site-footer";
import { ProtectedNavigation } from "@/components/protected-navigation";

// El proxy y este layout comprueban la sesión para proteger todos los módulos privados.
export default async function ProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();
  const { data, error } = await supabase.auth.getClaims();

  if (error || !data?.claims) {
    redirect("/auth/login");
  }

  return (
    <main className="flex min-h-screen flex-col">
      <ProtectedNavigation />
      <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-10 px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        {children}
      </div>
      <SiteFooter />
    </main>
  );
}
