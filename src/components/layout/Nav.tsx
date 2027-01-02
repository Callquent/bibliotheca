"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const LIENS = [
  { href: "/", label: "Accueil", icone: "M4 11l8-7 8 7v9h-5v-6h-6v6H4z", couleur: "var(--neutral)", exact: true },
  { href: "/livres", label: "Livres", icone: "M5 4h5v16H5zM14 4h5v16h-5z", couleur: "var(--livres)" },
  { href: "/films", label: "Films", icone: "M4 5h16v14H4zM10 9l5 3-5 3z", couleur: "var(--films)" },
  { href: "/reglages", label: "Réglages", icone: "M4 7h16M4 17h16M9 4v6M15 14v6", couleur: "var(--neutral)" },
];

export default function NavLinks() {
  const pathname = usePathname();

  return (
    <nav className="nav-links" aria-label="Navigation principale">
      {LIENS.map((l) => {
        const actif = l.exact ? pathname === l.href : pathname === l.href || pathname.startsWith(l.href + "/");
        return (
          <Link
            key={l.href}
            href={l.href}
            aria-current={actif ? "page" : undefined}
            className={actif ? "actif" : ""}
            style={{ "--c": l.couleur } as React.CSSProperties}
          >
            <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
              <path d={l.icone} />
            </svg>
            {l.label}
          </Link>
        );
      })}
    </nav>
  );
}
