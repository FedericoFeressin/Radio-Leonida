"use client";

import type { CSSProperties, RefObject } from "react";
import Link from "next/link";
import { usePlayer } from "@/components/player/PlayerProvider";
import { getStation, getTrack } from "@/lib/catalog";
import { formatTime } from "@/lib/format";

const PLAYBACK_LABEL: Record<string, string> = {
  idle: "EN ESPERA",
  loading: "SINTONIZANDO",
  playing: "AL AIRE",
  paused: "EN PAUSA",
  ended: "FIN DE SEÑAL",
  error: "SIN SEÑAL",
  "no-source": "SIN FUENTE",
  external: "FUENTE EXTERNA",
};

export function EditorialPlayer({
  stageRef,
}: {
  stageRef: RefObject<HTMLDivElement | null>;
}) {
  const {
    state,
    toggle,
    next,
    prev,
    seek,
    setVolume,
    toggleMute,
    openSource,
  } = usePlayer();

  const track = getTrack(state.currentTrackId);
  const station = getStation(state.stationId);
  const isPlaying = state.playback === "playing";
  const isExternal = state.playback === "external" || state.playback === "no-source";
  const progress =
    state.duration > 0 ? Math.min(100, (state.position / state.duration) * 100) : 0;
  const label = PLAYBACK_LABEL[state.playback] ?? "EN ESPERA";

  return (
    <aside className="ed-player" aria-label="Reproductor Vice City Radio">
      <div className="ed-player__stage">
        <div className="ed-player__screen">
          <div ref={stageRef} className="ed-player__target" />
          {!track && (
            <div className="ed-player__placeholder">
              <span aria-hidden="true">◇</span>
              <strong>SIN SEÑAL</strong>
              <span>Sintonizá una emisora</span>
            </div>
          )}
        </div>
        <span className="ed-player__stage-label">
          {isPlaying ? "● SEÑAL EN VIVO" : "SEÑAL DETENIDA"}
        </span>
      </div>

      <div className="ed-player__body">
        <div className="ed-player__meta">
          <span className="ed-player__now">
            {label}
            {station ? ` · ${station.name}` : ""}
          </span>
          <span className="ed-player__edition">GTA VI · 99.7 FM</span>
        </div>

        <div className="ed-player__title-row">
          <div className="ed-player__text">
            <strong>{track ? track.title : "Nada en el aire"}</strong>
            <span>
              {track
                ? track.artist
                : "Elegí una frecuencia para empezar. Nada arranca solo."}
            </span>
          </div>
          <div className="ed-player__controls">
            <button
              type="button"
              className="ed-player__icon"
              onClick={prev}
              disabled={!track}
              aria-label="Pista anterior"
              title="Pista anterior"
            >
              <span aria-hidden="true">|◀</span>
            </button>
            <button
              type="button"
              className="ed-player__play"
              onClick={isExternal ? openSource : toggle}
              disabled={!track}
              aria-label={isExternal ? "Abrir fuente autorizada" : isPlaying ? "Pausar" : "Reproducir"}
              title={isExternal ? "Abrir fuente autorizada" : isPlaying ? "Pausar" : "Reproducir"}
            >
              <span aria-hidden="true">
                {isExternal ? "↗" : isPlaying ? "❚❚" : "▶"}
              </span>
            </button>
            <button
              type="button"
              className="ed-player__icon"
              onClick={next}
              disabled={!track}
              aria-label="Pista siguiente"
              title="Pista siguiente"
            >
              <span aria-hidden="true">▶|</span>
            </button>
          </div>
        </div>

        <div className="ed-player__progress">
          <span className="ed-player__time">{formatTime(state.position)}</span>
          <input
            type="range"
            min={0}
            max={Math.max(1, Math.floor(state.duration))}
            step={1}
            value={Math.min(state.position, Math.max(1, Math.floor(state.duration)))}
            onChange={(event) => seek(Number(event.target.value))}
            disabled={!track || state.duration <= 0}
            aria-label="Posición de la pista"
            style={{ "--fill": `${progress}%` } as CSSProperties}
          />
          <span className="ed-player__time">{formatTime(state.duration)}</span>
        </div>

        <div className="ed-player__foot">
          <div className="ed-player__volume">
            <button
              type="button"
              onClick={toggleMute}
              aria-label={state.muted ? "Activar sonido" : "Silenciar"}
              title={state.muted ? "Activar sonido" : "Silenciar"}
            >
              <span aria-hidden="true">{state.muted || state.volume === 0 ? "◻" : "◼"}</span>
            </button>
            <input
              type="range"
              min={0}
              max={1}
              step={0.01}
              value={state.muted ? 0 : state.volume}
              onChange={(event) => setVolume(Number(event.target.value))}
              aria-label="Volumen"
              style={{ "--fill": `${(state.muted ? 0 : state.volume) * 100}%` } as CSSProperties}
            />
          </div>
          <div className="ed-player__links">
            {track && (
              <button type="button" onClick={openSource}>
                Fuente autorizada ↗
              </button>
            )}
            <Link href="/emisoras">Dial</Link>
          </div>
        </div>
      </div>
    </aside>
  );
}
