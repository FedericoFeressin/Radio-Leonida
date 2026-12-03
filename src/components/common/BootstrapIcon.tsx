export type BootstrapIconName =
  | "arrows-fullscreen"
  | "broadcast"
  | "broadcast-pin"
  | "box-arrow-up-right"
  | "check-lg"
  | "collection-play"
  | "disc-fill"
  | "heart"
  | "heart-fill"
  | "house-fill"
  | "list"
  | "mic-fill"
  | "music-note-beamed"
  | "music-note-list"
  | "pause-fill"
  | "play-fill"
  | "plus-lg"
  | "repeat"
  | "repeat-1"
  | "shuffle"
  | "skip-end-fill"
  | "skip-start-fill"
  | "volume-mute-fill"
  | "volume-up-fill"
  | "vinyl-fill"
  | "x-lg";

export function BootstrapIcon({
  name,
  className = "",
}: {
  name: BootstrapIconName;
  className?: string;
}) {
  return <i className={`bi bi-${name}${className ? ` ${className}` : ""}`} aria-hidden="true" />;
}
