import { ThemeSwitcher } from "@/components/theme-switcher";

export function SiteFooter() {
  return (
    <footer className="mt-12 w-full border-t bg-card/60">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-6 text-center text-xs text-muted-foreground sm:flex-row sm:px-6 sm:text-left lg:px-8">
        <p>TXIRBIL Mecanizados S.L. · Empresa ficticia con fines educativos</p>
        <div className="flex items-center gap-2">
          <span>Interfaz</span>
          <ThemeSwitcher />
        </div>
      </div>
    </footer>
  );
}
