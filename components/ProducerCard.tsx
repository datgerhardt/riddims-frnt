import Link from "next/link";
import type { Producer } from "@/lib/data";

type ProducerCardProps = {
  producer: Producer;
  riddimCount: number;
};

export default function ProducerCard({
  producer,
  riddimCount,
}: ProducerCardProps) {
  return (
    <Link
      href={`/producer/${producer.slug}`}
      className="flex items-center gap-4 rounded-xl bg-riddim-surface p-4 transition-colors duration-200 hover:bg-riddim-surfaceHover"
    >
      <div
        className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full font-oswald text-2xl font-black text-white/90"
        style={{ backgroundColor: producer.accent }}
        aria-hidden="true"
      >
        {producer.name.charAt(0)}
      </div>
      <div className="flex min-w-0 flex-1 flex-col">
        <span className="truncate font-oswald text-lg font-bold uppercase text-white">
          {producer.name}
        </span>
        <span className="truncate text-sm text-gray-400">
          <span aria-hidden="true">{producer.flag}</span> {producer.country}
        </span>
      </div>
      <div className="flex shrink-0 flex-col items-end">
        <span className="font-oswald text-2xl font-black text-green-400">
          {riddimCount}
        </span>
        <span className="font-spaceMono text-[10px] uppercase tracking-widest text-gray-500">
          Riddims
        </span>
      </div>
    </Link>
  );
}
