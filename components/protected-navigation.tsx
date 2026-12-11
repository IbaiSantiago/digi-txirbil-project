"use client";

import { BrandLogo } from "@/components/brand-logo";
import { LogoutButton } from "@/components/logout-button";
import { cn } from "@/lib/utils";
import {
  Activity,
  ClipboardList,
  Factory,
  LayoutDashboard,
  MessageCircleQuestion,
  ShieldCheck,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navigation = [
  { href: "/protected", label: "Panel de control", icon: LayoutDashboard },
  { href: "/protected/ordenes", label: "Órdenes", icon: ClipboardList },
  { href: "/protected/planta", label: "Partes e incidencias", icon: Factory },
  { href: "/protected/calidad", label: "Calidad", icon: ShieldCheck },
  { href: "/protected/asistente", label: "Asistente IA", icon: MessageCircleQuestion },
];

function NavigationLinks({ mobile = false }: { mobile?: boolean }) {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Navegación de planta"
      className={cn(
        "flex items-center gap-1",
        mobile ? "w-max min-w-full px-4 pb-2 sm:px-6 lg:hidden" : "hidden lg:flex",
      )}
    >
      {navigation.map(({ href, label, icon: Icon }) => {
        const active =
          href === "/protected"
            ? pathname === href
            : pathname === href || pathname.startsWith(`${href}/`);

        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? "page" : undefined}
            className={cn(
              "inline-flex min-h-10 shrink-0 items-center gap-2 rounded-xl px-3 text-xs font-medium transition-all duration-200",
              active
                ? "bg-primary/10 text-primary ring-1 ring-primary/15"
                : "text-muted-foreground hover:bg-muted hover:text-foreground",
            )}
          >
            <Icon className="size-4" aria-hidden="true" />
            {label}
          </Link>
        );
      })}
    </nav>
  );
}

export function ProtectedNavigation() {
  return (
    <header className="sticky top-0 z-30 border-b border-border/70 bg-background/85 shadow-[0_8px_24px_-22px_hsl(var(--foreground)/0.5)] backdrop-blur-2xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:h-[72px] lg:px-8">
        <Link href="/protected" aria-label="TXIRBIL, ir al panel de control" className="shrink-0">
          <BrandLogo size="sm" />
        </Link>
        <NavigationLinks />
        <div className="flex shrink-0 items-center gap-2">
          <span className="hidden items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground xl:inline-flex">
            <Activity className="size-3.5 text-primary" aria-hidden="true" />
            Planta 4.0
          </span>
          <LogoutButton />
        </div>
      </div>
      <div className="overflow-x-auto border-t border-border/50 lg:hidden">
        <NavigationLinks mobile />
      </div>
    </header>
  );
}
