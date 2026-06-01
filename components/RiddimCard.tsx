import Link from "next/link";
import type { Riddim } from "@/lib/data";

type RiddimCardProps = {
  riddim: Riddim;
};

export default function RiddimCard({ riddim }: RiddimCardProps) {
  return (
    <Link
      href={`/riddim/${riddim.slug}`}
      className="flex items-center gap-4 rounded-xl bg-riddim-surface p-4 transition-colors duration-200 hover:bg-riddim-surfaceHover"
    >
      {/* Cover tile */}
      <div
        className="flex h-16 w-16 shrink-0 items-center justify-center rounded-lg font-oswald text-3xl font-black text-white/90"
        style={{ backgroundColor: riddim.coverBg }}
        aria-hidden="true"
      >
        {riddim.title.charAt(0)}
      </div>

      {/* Info */}
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex flex-wrap items-center gap-2">
          {riddim.trending && (
            <span className="rounded-full border border-orange-500/30 bg-orange-500/20 px-2 py-0.5 font-spaceMono text-[10px] font-bold uppercase tracking-wider text-orange-400">
              🔥 Trending
            </span>
          )}
          <span className="font-spaceMono text-[10px] uppercase tracking-widest text-gray-500">
            {riddim.genre}
          </span>
        </div>
        <span className="mt-1 truncate font-oswald text-lg font-bold uppercase text-white">
          {riddim.title}
        </span>
        <span className="truncate text-sm text-gray-400">
          {riddim.producer} · {riddim.year}
        </span>
      </div>

      {/* Cut count */}
      <div className="flex shrink-0 flex-col items-end">
        <span className="font-oswald text-2xl font-black text-green-400">
          {riddim.cuts.length}
        </span>
        <span className="font-spaceMono text-[10px] uppercase tracking-widest text-gray-500">
          Cuts
        </span>
      </div>
    </Link>
  );
}
