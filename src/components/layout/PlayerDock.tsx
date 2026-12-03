"use client";

import { usePathname } from "next/navigation";
import type { RefObject } from "react";
import { PlayerBar } from "@/components/layout/PlayerBar";
import { EditorialPlayer } from "@/components/lab/EditorialPlayer";

/**
 * Elige el reproductor según la ruta. El laboratorio editorial usa su propia
 * barra; el resto de la app mantiene la Consola Nocturna intacta.
 */
export function PlayerDock({
  stageRef,
}: {
  stageRef: RefObject<HTMLDivElement | null>;
}) {
  const pathname = usePathname();

  if (pathname.startsWith("/lab/")) {
    return <EditorialPlayer stageRef={stageRef} />;
  }

  return <PlayerBar stageRef={stageRef} />;
}
