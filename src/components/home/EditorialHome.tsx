"use client";

import Link from "next/link";
import { BootstrapIcon, type BootstrapIconName } from "@/components/common/BootstrapIcon";
import { SunsetScene } from "@/components/common/SunsetScene";
import { HomeStationRow } from "@/components/home/HomeStationRow";
import { usePlayer } from "@/components/player/PlayerProvider";
import { getStation, getTrack } from "@/lib/catalog";
import { statusLabel } from "@/lib/format";
import type { Station, Track } from "@/lib/types";
import { useState } from "react";

const NAV = [
  { href: "/", label: "Inicio", icon: "house-fill" },
  { href: "/emisoras", label: "Emisoras", icon: "broadcast" },
  { href: "/biblioteca", label: "Biblioteca", icon: "collection-play" },
  { href: "/favoritos", label: "Favoritos", icon: "heart-fill" },
] satisfies { href: string; label: string; icon: BootstrapIconName }[];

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

export function EditorialHome({
  stations,
  tracks,
  documentedCount,
  officialTrackCount,
}: {
  stations: Station[];
  tracks: Track[];
  documentedCount: number;
  officialTrackCount: number;
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { state, playStation, playTrack, toggle } = usePlayer();
  const currentTrack = getTrack(state.currentTrackId);
  const isPlaying = state.playback === "playing";
  const leadStation = stations[0];
  const activeStation = getStation(state.stationId);

  const handleTrack = (track: Track) => {
    if (state.currentTrackId === track.id) {
      toggle();
      return;
    }
    playTrack(track.id, track.stationId);
  };

  return (
    <div className="ed-lab editorial-home">
      <header className="ed-home-nav">
        <Link href="/" className="ed-home-nav__brand" aria-label="Vice City Radio — inicio">
          VICE CITY<span>FM</span>
        </Link>
        <button
          type="button"
          className="mobile-menu-toggle"
          aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={menuOpen}
          aria-controls="home-mobile-nav"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <BootstrapIcon name={menuOpen ? "x-lg" : "list"} />
        </button>
        <nav
          id="home-mobile-nav"
          className={`ed-home-nav__links ${menuOpen ? "is-open" : ""}`}
          aria-label="Navegación principal"
        >
          {NAV.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={link.href === "/" ? "is-active" : ""}
              aria-current={link.href === "/" ? "page" : undefined}
              onClick={() => setMenuOpen(false)}
            >
              <BootstrapIcon name={link.icon} />
              {link.label}
            </Link>
          ))}
        </nav>
        <span className="ed-home-nav__meta">RADIO LEONIDA · 99.7 FM</span>
      </header>

      <div className="ed-page">
        <div className="ed-live" aria-live="polite">
          <span className={`ed-live__dot ${isPlaying ? "is-playing" : ""}`} aria-hidden="true" />
          <span className="ed-live__label">
            {PLAYBACK_LABEL[state.playback] ?? "EN ESPERA"}
          </span>
          <span className="ed-live__track">
            {state.currentTrackId && activeStation ? (
              <>
                <strong>{currentTrack?.title ?? "Señal en curso"}</strong>
                <span>
                  {currentTrack?.artist ?? activeStation.name}
                  {` · ${activeStation.name}`}
                </span>
              </>
            ) : (
              <span>Elegí una frecuencia para empezar. Nada arranca solo.</span>
            )}
          </span>
          <button
            type="button"
            className="ed-live__button"
            onClick={toggle}
            disabled={!state.currentTrackId}
          >
            {isPlaying ? "Pausar" : "Reproducir"}
          </button>
        </div>

        <section className="hero ed-home-cover" aria-labelledby="home-cover-title">
          <div className="ed-home-cover__copy">
            <p className="ed-kicker">VICE CITY RADIO / 99.7 FM</p>
            <h1 id="home-cover-title" className="ed-home-cover__title">
              Vice City
              <br />
              no duerme.
              <br />
              <em>ON AIR.</em>
            </h1>
            <p className="ed-cover__deck">
                {stations.length} emisoras confirmadas, {officialTrackCount} canciones
                documentadas y una ciudad que nunca baja el volumen. Sintoniza el
                dial de Leonida; escucha solo fuentes verificadas.
            </p>
            <div className="ed-cover__actions">
              <Link className="ed-button ed-button--solid" href="/emisoras">
                <BootstrapIcon name="broadcast" /> Explorar emisoras
              </Link>
              <Link className="ed-button ed-button--ghost" href="/biblioteca">
                Abrir biblioteca <BootstrapIcon name="collection-play" />
              </Link>
            </div>
            <div className="ed-byline ed-home-cover__byline">
              <span>
                {stations.length} emisoras oficiales
              </span>
              <span>{officialTrackCount} temas confirmados</span>
              <span>0 reproduccion automatica</span>
            </div>
          </div>

          <figure className="ed-home-cover__art">
            <SunsetScene />
            <figcaption>
              Atardecer de Vice City · Transmisor 99.7 FM
            </figcaption>
          </figure>
        </section>

        <section className="ed-index" aria-label="Accesos a la frecuencia">
          <div className="ed-index__head">
            <span>SINTONIZA LEONIDA</span>
            <span>01—03</span>
          </div>
          <ol className="ed-index__list">
            <li>
              <span className="ed-index__num">01</span>
              <span>Frecuencias de Leonida</span>
              <span className="ed-index__page">7 CANALES</span>
            </li>
            <li>
              <span className="ed-index__num">02</span>
              <span>Canciones confirmadas</span>
              <span className="ed-index__page">19 TEMAS</span>
            </li>
            <li>
              <span className="ed-index__num">03</span>
              <span>Todo el catálogo</span>
              <span className="ed-index__page">EXPLORAR</span>
            </li>
          </ol>
        </section>

        <section className="ed-section" aria-labelledby="home-stations-title">
          <div className="ed-section__head">
            <div>
              <p className="ed-kicker">01 / EL DIAL</p>
              <h2 id="home-stations-title" className="ed-section__title">
                Sintoniza
                <br />
                el dial.
              </h2>
            </div>
            <div className="ed-section__aside">
              <p>
                {stations.length} confirmadas por Rockstar de {documentedCount} emisoras
                documentadas. Las reportadas por prensa llevan su etiqueta y no se
                presentan como oficiales.
              </p>
              <Link className="ed-text-link" href="/emisoras">
                Explorar todas <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>

          <div className="ed-stations">
            {stations.map((station, index) => (
              <HomeStationRow key={station.id} station={station} index={index} />
            ))}
          </div>
        </section>

        <section className="ed-section" aria-labelledby="home-tracks-title">
          <div className="ed-section__head">
            <div>
              <p className="ed-kicker">02 / LO QUE SUENA</p>
              <h2 id="home-tracks-title" className="ed-section__title">
                Sonido
                <br />
                de Leonida.
              </h2>
            </div>
            <div className="ed-section__aside">
              <p>
                Temas confirmados con fuentes autorizadas. El resto del catálogo queda
                identificado para distinguir lo que todavía no tiene una fuente de audio.
              </p>
              <Link className="ed-text-link" href="/biblioteca">
                Abrir biblioteca <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>

          <div className="ed-table-wrap">
            <table className="ed-table">
              <thead>
                <tr>
                  <th scope="col">#</th>
                  <th scope="col">Tema</th>
                  <th scope="col">Artista</th>
                  <th scope="col" className="ed-col-station">Emisora</th>
                  <th scope="col" className="ed-col-status">Estado</th>
                  <th scope="col" aria-label="Escuchar" />
                </tr>
              </thead>
              <tbody>
                {tracks.map((track, index) => {
                  const station = getStation(track.stationId);
                  const active = state.currentTrackId === track.id;
                  return (
                    <tr key={track.id} className={active ? "is-current" : ""}>
                      <td className="ed-table__num">
                        {String(index + 1).padStart(2, "0")}
                      </td>
                      <td>
                        <button
                          type="button"
                          className="ed-table__title"
                          onClick={() => handleTrack(track)}
                        >
                          {track.title}
                        </button>
                      </td>
                      <td className="ed-table__artist">{track.artist}</td>
                      <td className="ed-table__station ed-col-station">
                        {station?.name ?? "—"}
                      </td>
                      <td className="ed-table__status ed-col-status">
                        <span className="ed-status-dot" aria-hidden="true" />
                        {statusLabel(track.status)}
                      </td>
                      <td className="ed-table__action">
                        <button
                          type="button"
                          className="ed-table__play"
                          onClick={() => handleTrack(track)}
                          aria-label={
                            active && isPlaying
                              ? `Pausar ${track.title}`
                              : `Reproducir ${track.title}`
                          }
                        >
                          <BootstrapIcon name={active && isPlaying ? "pause-fill" : "play-fill"} />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        <footer className="ed-footer">
          <div className="ed-footer__top">
            <p className="ed-kicker">TRANSMISIÓN VICE CITY / 99.7 FM</p>
            <span>VICE CITY · RADIO LEONIDA</span>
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
                Ver el dial completo <BootstrapIcon name="box-arrow-up-right" />
              </Link>
              <Link href="/biblioteca">
                Abrir biblioteca <BootstrapIcon name="collection-play" />
              </Link>
              {leadStation && (
                <button
                  type="button"
                  className="ed-footer__play"
                  onClick={() => playStation(leadStation.id)}
                >
                  Sintonizar 01 <BootstrapIcon name="play-fill" />
                </button>
              )}
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
