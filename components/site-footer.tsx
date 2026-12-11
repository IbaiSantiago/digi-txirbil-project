import { ThemeSwitcher } from "@/components/theme-switcher";
import { LegalLinks } from "@/components/legal-links";

export function SiteFooter() {
  return (
    <footer className="mt-12 w-full border-t bg-card/60">
      <div className="mx-auto flex max-w-7xl flex-col gap-5 px-4 py-6 text-center text-xs text-muted-foreground sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row sm:text-left">
          <p>TXIRBIL Mecanizados S.L. · Empresa ficticia con fines educativos</p>
          <div className="flex items-center gap-2">
            <span>Interfaz</span>
            <ThemeSwitcher />
          </div>
        </div>
        <div className="border-t border-border/70 pt-4">
          <LegalLinks />
        </div>
      </div>
    </footer>
  );
}
