"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { BootstrapIcon } from "@/components/common/BootstrapIcon";

const LINKS = [
  { href: "/", label: "Inicio" },
  { href: "/emisoras", label: "Emisoras" },
  { href: "/biblioteca", label: "Biblioteca" },
  { href: "/favoritos", label: "Favoritos" },
];

export function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  // La home editorial y el laboratorio tienen su propia cabecera de revista.
  if (pathname === "/" || pathname.startsWith("/lab/")) return null;

  return (
    <header className="site-header">
      <Link href="/" className="brand" aria-label="Vice City Radio — inicio">
        <span className="brand__word">
          VICE CITY<span className="brand__sub">RADIO LEONIDA</span>
        </span>
      </Link>

      <button
        type="button"
        className="mobile-menu-toggle"
        aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
        aria-expanded={menuOpen}
        aria-controls="site-mobile-nav"
        onClick={() => setMenuOpen((open) => !open)}
      >
        <BootstrapIcon name={menuOpen ? "x-lg" : "list"} />
      </button>

      <nav id="site-mobile-nav" className={`main-nav ${menuOpen ? "is-open" : ""}`} aria-label="Navegación principal">
        {LINKS.map((link) => {
          const active =
            link.href === "/"
              ? pathname === "/"
              : pathname.startsWith(link.href);
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`nav-link ${active ? "is-active" : ""}`}
              aria-current={active ? "page" : undefined}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </Link>
          );
        })}
      </nav>

      <span className="site-header__meta">VICE CITY · ED. 06</span>
    </header>
  );
}
