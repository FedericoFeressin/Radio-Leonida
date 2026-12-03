"use client";

import Link from "next/link";
import type { CSSProperties } from "react";
import { BootstrapIcon } from "@/components/common/BootstrapIcon";
import { Glyph } from "@/components/common/Glyph";
import { usePlayer } from "@/components/player/PlayerProvider";
import { useFavorites } from "@/hooks/useFavorites";
import { getPlayableSource, getStationTracks } from "@/lib/catalog";
import type { Station } from "@/lib/types";

export function HomeStationRow({
  station,
  index,
}: {
  station: Station;
  index: number;
}) {
  const { state, playStation, toggle } = usePlayer();
  const { isStationFavorite, toggleStation } = useFavorites();
  const stationTracks = getStationTracks(station);
  const hasPlayable = stationTracks.some((track) => getPlayableSource(track));
  const isActive = state.stationId === station.id && Boolean(state.currentTrackId);
  const isPlaying = isActive && state.playback === "playing";
  const isFavorite = isStationFavorite(station.id);

  const handlePlay = () => {
    if (isActive) {
      toggle();
      return;
    }
    playStation(station.id);
  };

  return (
      <article
        className={`station-card ed-station ${isActive ? "is-active" : ""}`}
        style={{ "--accent": `var(--${station.accent})` } as CSSProperties}
      >
        <span className="ed-station__num">
          {String(index + 1).padStart(2, "0")}
        </span>

        <span className="ed-station__glyph" aria-hidden="true">
          <Glyph name={station.glyph} />
        </span>

        <div className="ed-station__body">
          <div className="ed-station__meta">
            <span>{station.frequency ? `${station.frequency} FM` : "SEÑAL DIGITAL"}</span>
            <span>{station.status === "official" ? "CONFIRMADA" : "REPORTADA"}</span>
            <span>{stationTracks.length} TEMAS</span>
          </div>
          <h3 className="ed-station__name">{station.name}</h3>
          <p className="ed-station__genre">{station.genre}</p>
          <p className="ed-station__hosts">
            {station.hosts.map((host) => host.name).join(" · ")}
          </p>
          <p className="ed-station__desc">{station.description}</p>
        </div>

        <div className="ed-station__actions">
          {hasPlayable && (
            <button
              type="button"
              className={`ed-station__play ${isPlaying ? "is-active" : ""}`}
              onClick={handlePlay}
              aria-label={
                isPlaying ? `Pausar ${station.name}` : `Sintonizar ${station.name}`
              }
              title={isPlaying ? "Pausar" : "Sintonizar"}
            >
              <BootstrapIcon name={isPlaying ? "pause-fill" : "play-fill"} />
            </button>
          )}
          <button
            type="button"
            className={`ed-station__fav ${isFavorite ? "is-favorite" : ""}`}
            onClick={() => toggleStation(station.id)}
            aria-label={
              isFavorite
                ? `Quitar ${station.name} de favoritos`
                : `Guardar ${station.name} en favoritos`
            }
            aria-pressed={isFavorite}
            title={isFavorite ? "Quitar de favoritos" : "Guardar en favoritos"}
          >
            <BootstrapIcon name={isFavorite ? "heart-fill" : "heart"} />
          </button>
          <Link className="ed-station__link" href={`/emisoras/${station.id}`}>
            Ficha <BootstrapIcon name="box-arrow-up-right" />
          </Link>
        </div>
      </article>
  );
}
