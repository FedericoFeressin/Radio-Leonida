"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

/**
 * Cierre compartido para las páginas de navegación de Vice City Radio.
 */
export function SiteFooter() {
  const pathname = usePathname();

  if (pathname === "/" || pathname.startsWith("/lab/")) return null;

  return (
    <footer className="ed-footer ed-footer--page">
      <div className="ed-footer__top">
        <p className="ed-kicker">TRANSMISIÓN VICE CITY / 99.7 FM</p>
        <span>GRAND THEFT AUTO VI · RADIO LEONIDA</span>
      </div>
      <p className="ed-footer__title">
        La señal
        <br />
        sigue<span>.</span>
      </p>
      <div className="ed-footer__bottom">
        <p>
          Cada emisora y canción indica si fue confirmada por Rockstar, vista en
          material oficial o reportada por prensa. Reproducimos vídeos alojados en
          YouTube y enlazamos a Spotify o a los smart links oficiales; nunca
          alojamos música protegida.
        </p>
        <div className="ed-footer__links">
          <Link href="/emisoras">
            Ver el dial completo <span aria-hidden="true">→</span>
          </Link>
          <Link href="/biblioteca">
            Abrir biblioteca <span aria-hidden="true">→</span>
          </Link>
          <Link href="/favoritos">
            Tu selección <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </footer>
  );
}
