import type { Metadata } from "next";
import { EditorialLab } from "@/components/lab/EditorialLab";
import { getPlayableSource, getStationTracks, officialStations } from "@/lib/catalog";
import type { Track } from "@/lib/types";

export const metadata: Metadata = {
  title: "Lab editorial · Radio Leonida",
  description: "Prototipo de dirección editorial para Radio Leonida.",
  robots: { index: false, follow: false },
};

export default function EditorialLabPage() {
  const stations = officialStations();

  // Dos temas con fuente por emisora: la selección se lee como una mesa de
  // redacción, no como un volcado del catálogo.
  const featuredTracks: Track[] = [];
  for (const station of stations) {
    const playable = getStationTracks(station).filter(
      (track) => track.status === "official" && getPlayableSource(track),
    );
    featuredTracks.push(...playable.slice(0, 2));
    if (featuredTracks.length >= 10) break;
  }

  return <EditorialLab stations={stations} tracks={featuredTracks.slice(0, 10)} />;
}
