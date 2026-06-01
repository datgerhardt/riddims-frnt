import { Play } from "lucide-react";

type TrackCardProps = {
  track: string;
  artist: string;
  streams: string;
  artBg: string; // CSS color for the album-art tile
  initial: string;
};

export default function TrackCard({
  track,
  artist,
  streams,
  artBg,
  initial,
}: TrackCardProps) {
  return (
    <div className="flex items-center gap-4 rounded-xl bg-riddim-surface p-4 transition-colors duration-200 hover:bg-riddim-surfaceHover">
      {/* Album art */}
      <div
        className="flex h-14 w-14 shrink-0 items-center justify-center rounded-lg text-2xl font-black text-white/90"
        style={{ backgroundColor: artBg }}
        aria-hidden="true"
      >
        {initial}
      </div>

      {/* Track info */}
      <div className="flex min-w-0 flex-1 flex-col">
        <span className="truncate text-base font-bold uppercase text-white">
          {track}
        </span>
        <span className="truncate text-sm text-gray-400">{artist}</span>
        <span className="mt-1 flex items-center gap-1.5 text-sm">
          <span className="text-riddim-spotify" aria-hidden="true">
            ●
          </span>
          <span className="font-semibold text-green-400">{streams}</span>
          <span className="text-xs uppercase text-gray-500">Streams</span>
        </span>
      </div>

      {/* Play button (visual only — no audio hosted) */}
      <button
        type="button"
        aria-label={`Play ${track} by ${artist}`}
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-riddim-border text-white transition-colors duration-200 hover:bg-green-500 hover:text-black"
      >
        <Play size={16} fill="currentColor" />
      </button>
    </div>
  );
}
