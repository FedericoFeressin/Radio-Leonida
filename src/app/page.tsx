import { EditorialHome } from "@/components/home/EditorialHome";
import {
  getPlayableSource,
  getStationTracks,
  officialStations,
  stations as allStations,
  tracks,
} from "@/lib/catalog";
import type { Track } from "@/lib/types";

export default function HomePage() {
  const stations = officialStations();
  const documentedCount = allStations.length;
  const officialTrackCount = tracks.filter((track) => track.status === "official").length;

  // Dos temas con fuente por emisora para que la mesa de redacción no dependa
  // de una sola señal.
  const featuredTracks: Track[] = [];
  for (const station of stations) {
    const playable = getStationTracks(station).filter(
      (track) => track.status === "official" && getPlayableSource(track),
    );
    featuredTracks.push(...playable.slice(0, 2));
    if (featuredTracks.length >= 8) break;
  }

  return (
    <EditorialHome
      stations={stations}
      tracks={featuredTracks.slice(0, 8)}
      documentedCount={documentedCount}
      officialTrackCount={officialTrackCount}
    />
  );
}
