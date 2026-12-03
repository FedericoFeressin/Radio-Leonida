"use client";

import Image from "next/image";
import Link from "next/link";
import coverArt from "@/img/img-1.svg";
import { usePlayer } from "@/components/player/PlayerProvider";
import { getStation, getTrack } from "@/lib/catalog";
import { statusLabel } from "@/lib/format";
import type { Station, Track } from "@/lib/types";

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

export function EditorialLab({
  stations,
  tracks,
}: {
  stations: Station[];
  tracks: Track[];
}) {
  const { state, playStation, playTrack, toggle } = usePlayer();
  const currentTrack = getTrack(state.currentTrackId);
  const currentStation = getStation(state.stationId);
  const isPlaying = state.playback === "playing";
  const leadStation = stations[0];

  const stationIsActive = (stationId: string) =>
    state.stationId === stationId && Boolean(state.currentTrackId);

  const handleStation = (station: Station) => {
    if (stationIsActive(station.id)) {
      toggle();
      return;
    }
    playStation(station.id);
  };

  const handleTrack = (track: Track) => {
    if (state.currentTrackId === track.id) {
      toggle();
      return;
    }
    playTrack(track.id, track.stationId);
  };

  return (
    <div className="ed-lab">
      <header className="ed-topbar">
        <Link className="ed-topbar__back" href="/">
          ← Radio Leonida
        </Link>
        <span className="ed-topbar__tag">VICE CITY RADIO / CONTROL ROOM</span>
        <span className="ed-topbar__meta">GTA VI · 99.7 FM</span>
      </header>

      <div className="ed-page">
        <section className="ed-masthead" aria-label="Señal de Vice City Radio">
          <div className="ed-masthead__meta">
            <span>VICE CITY</span>
            <span>LEONIDA</span>
            <span>99.7 FM</span>
          </div>
          <h1 className="ed-logo">
            VICE CITY<span>.</span>
          </h1>
          <div className="ed-masthead__sub">
            <span className="ed-masthead__review">99.7 FM</span>
            <span>El dial de Leonida</span>
            <span>Vice City · Leonida</span>
          </div>
        </section>

        <div className="ed-live" aria-live="polite">
          <span className={`ed-live__dot ${isPlaying ? "is-playing" : ""}`} aria-hidden="true" />
          <span className="ed-live__label">{PLAYBACK_LABEL[state.playback] ?? "EN ESPERA"}</span>
          <span className="ed-live__track">
            {currentTrack ? (
              <>
                <strong>{currentTrack.title}</strong>
                <span>
                  {currentTrack.artist}
                  {currentStation ? ` · ${currentStation.name}` : ""}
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
            disabled={!currentTrack}
          >
            {isPlaying ? "Pausar" : "Reproducir"}
          </button>
        </div>

        <section className="ed-cover" aria-labelledby="ed-cover-title">
          <div className="ed-cover__copy">
            <p className="ed-kicker">VICE CITY RADIO / SEÑAL ABIERTA</p>
            <h2 id="ed-cover-title" className="ed-cover__title">
              Vice City
              <br />
              no duerme.
              <br />
              <em>On air.</em>
            </h2>
            <p className="ed-cover__deck">
              Siete emisoras, una costa encendida y el sonido que cruza Leonida
              cuando cae la noche.
            </p>
            <div className="ed-byline">
              <span>Transmisión de Leonida</span>
              <span>Night drive / live</span>
            </div>
            <div className="ed-cover__actions">
              <button
                type="button"
                className="ed-button ed-button--solid"
                onClick={() => leadStation && handleStation(leadStation)}
                disabled={!leadStation}
              >
                <span aria-hidden="true">▶</span>
                {leadStation && stationIsActive(leadStation.id) && isPlaying
                  ? "Pausar señal"
                  : "Sintonizar 01"}
              </button>
              <Link className="ed-button ed-button--ghost" href="/emisoras">
                Ver el dial completo <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>

          <figure className="ed-cover__art">
            <Image
              src={coverArt}
              alt="Ilustración editorial de los protagonistas y un automóvil en Leonida"
              fill
              priority
              unoptimized
              sizes="(max-width: 900px) 100vw, 40vw"
            />
            <figcaption className="ed-cover__caption">
              Atardecer de Vice City · Transmisor 99.7 FM
            </figcaption>
          </figure>
        </section>

        <section className="ed-index" aria-label="Diales de Vice City">
          <div className="ed-index__head">
              <span>SINTONIZA LEONIDA</span>
            <span>01—04</span>
          </div>
          <ol className="ed-index__list">
            <li>
              <span className="ed-index__num">01</span>
              <span>Las siete señales</span>
              <span className="ed-index__page">FM</span>
            </li>
            <li>
              <span className="ed-index__num">02</span>
              <span>Lo que suena en el dial</span>
              <span className="ed-index__page">LIVE</span>
            </li>
            <li>
              <span className="ed-index__num">03</span>
              <span>Biblioteca musical</span>
              <span className="ed-index__page">PLAY</span>
            </li>
          </ol>
        </section>

        <section className="ed-section" aria-labelledby="ed-stations-title">
          <div className="ed-section__head">
            <div>
              <p className="ed-kicker">01 / EL DIAL</p>
              <h2 id="ed-stations-title" className="ed-section__title">
                Las emisoras
                <br />
                que importan.
              </h2>
            </div>
            <div className="ed-section__aside">
              <p>
                De la bachata al metal, del country al house. Estas son las
                frecuencias confirmadas por Rockstar y los nombres que las
                habitan.
              </p>
              <Link className="ed-text-link" href="/emisoras">
                Explorar todas <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>

          <div className="ed-stations">
            {stations.map((station, index) => {
              const active = stationIsActive(station.id);
              return (
                <article key={station.id} className="ed-station">
                  <span className="ed-station__num">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div className="ed-station__body">
                    <div className="ed-station__meta">
                      <span>{station.frequency ? `${station.frequency} FM` : "SEÑAL DIGITAL"}</span>
                      <span>{station.status === "official" ? "CONFIRMADA" : "REPORTADA"}</span>
                    </div>
                    <h3 className="ed-station__name">{station.name}</h3>
                    <p className="ed-station__genre">{station.genre}</p>
                    <p className="ed-station__hosts">
                      {station.hosts.map((host) => host.name).join(" · ")}
                    </p>
                    <p className="ed-station__desc">{station.description}</p>
                  </div>
                  <div className="ed-station__actions">
                    <button
                      type="button"
                      className={`ed-station__play ${active ? "is-active" : ""}`}
                      onClick={() => handleStation(station)}
                      aria-label={
                        active && isPlaying
                          ? `Pausar ${station.name}`
                          : `Sintonizar ${station.name}`
                      }
                    >
                      <span aria-hidden="true">{active && isPlaying ? "❚❚" : "▶"}</span>
                    </button>
                    <Link className="ed-station__link" href={`/emisoras/${station.id}`}>
                      Ficha <span aria-hidden="true">↗</span>
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section className="ed-section ed-section--tracks" aria-labelledby="ed-tracks-title">
          <div className="ed-section__head">
            <div>
              <p className="ed-kicker">02 / LO QUE SUENA</p>
              <h2 id="ed-tracks-title" className="ed-section__title">
                Sonido de
                <br />
                Leonida.
              </h2>
            </div>
            <div className="ed-section__aside">
              <p>
                Temas con fuentes autorizadas, listos para sonar en el dial de
                Vice City.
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
                      <td className="ed-table__num">{String(index + 1).padStart(2, "0")}</td>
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
                          <span aria-hidden="true">{active && isPlaying ? "❚❚" : "▶"}</span>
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
            <p className="ed-kicker">SEÑAL ACTIVA / VICE CITY FM</p>
            <span>RADIO LEONIDA · 99.7 FM</span>
          </div>
          <p className="ed-footer__title">
            La señal
            <br />
            sigue<span>.</span>
          </p>
          <div className="ed-footer__bottom">
            <p>
              Una radio nocturna para recorrer Leonida. La música se reproduce
              desde fuentes autorizadas.
            </p>
            <div className="ed-footer__links">
              <Link href="/">Volver a Vice City Radio <span aria-hidden="true">→</span></Link>
              <Link href="/emisoras">Explorar el dial</Link>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
