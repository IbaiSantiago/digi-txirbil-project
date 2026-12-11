import Link from "next/link";

const legalLinks = [
  { href: "/legal/aviso-legal", label: "Aviso legal" },
  { href: "/legal/privacidad", label: "Privacidad" },
  { href: "/legal/cookies", label: "Cookies" },
];

export function LegalLinks() {
  return (
    <nav aria-label="Información legal" className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
      {legalLinks.map(({ href, label }) => (
        <Link
          key={href}
          href={href}
          className="rounded-sm transition-colors duration-200 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          {label}
        </Link>
      ))}
    </nav>
  );
}
