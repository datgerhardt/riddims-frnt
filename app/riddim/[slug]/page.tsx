import Link from "next/link";
import { notFound } from "next/navigation";
import { Play } from "lucide-react";
import DotIndicator from "@/components/DotIndicator";
import TagBadge from "@/components/TagBadge";
import StatCard from "@/components/StatCard";
import TrackCard from "@/components/TrackCard";
import BottomNav from "@/components/BottomNav";
import { RIDDIMS, getRiddim } from "@/lib/data";

export function generateStaticParams() {
  return RIDDIMS.map((r) => ({ slug: r.slug }));
}

export default async function RiddimDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const r = getRiddim(slug);
  if (!r) notFound();

  const trackList = (
    <div className="flex flex-col gap-3">
      {r.cuts.map((cut) => (
        <TrackCard key={cut.track} {...cut} />
      ))}
    </div>
  );

  return (
    <div className="min-h-screen bg-riddim-bg font-sans text-white">
      {/* Sticky top nav */}
      <header className="sticky top-0 z-20 border-b border-[#1e1e1e] bg-black/90 backdrop-blur">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-3">
          <Link href="/feed" className="flex items-center gap-1.5">
            <span className="font-oswald text-xl font-black uppercase tracking-wider">
              Riddims
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-green-500" />
          </Link>
          <DotIndicator activeStep={1} />
          <div className="flex items-center gap-1.5 text-sm text-green-400">
            <span className="h-1.5 w-1.5 rounded-full bg-green-500" />
            <span aria-hidden="true">🇯🇲</span>
            <span>Jamaica</span>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-4 pb-28 pt-4">
        {/* Sub-nav */}
        <Link
          href="/feed"
          className="text-sm text-gray-400 transition-colors duration-200 hover:text-white"
        >
          ← Back to feed
        </Link>

        <div className="mt-4 grid grid-cols-1 gap-8 lg:grid-cols-[1fr_400px]">
          {/* Left column: metadata + stats + actions */}
          <div>
            {/* Tags */}
            <div className="flex flex-wrap items-center gap-2">
              {r.trending && <TagBadge label="🔥 Trending" variant="trending" />}
              <TagBadge label={r.genre} />
            </div>

            {/* Title */}
            <h1 className="mt-5 font-oswald text-4xl font-black uppercase leading-none md:text-6xl">
              {r.title}
            </h1>
            <p className="mt-2 text-sm font-medium text-green-400">
              <Link
                href={`/producer/${r.producerSlug}`}
                className="hover:underline"
              >
                {r.producer}
              </Link>{" "}
              · {r.year}
            </p>

            {/* Stats */}
            <div className="mt-6 grid grid-cols-3 gap-3">
              <StatCard value={String(r.cuts.length)} label="Cuts" />
              <StatCard value={String(r.year)} label="Year" accent />
              <StatCard
                value={r.topCut.toUpperCase()}
                label="Top Cut"
                accent
                valueClassName="text-xl"
              />
            </div>

            {/* Actions */}
            <div className="mt-6 flex gap-3">
              <button
                type="button"
                className="flex flex-1 items-center justify-center gap-2 rounded-full bg-green-500 py-3.5 font-bold text-black transition-colors duration-200 hover:bg-green-400"
              >
                <Play size={18} fill="currentColor" /> Play All
              </button>
              <button
                type="button"
                className="rounded-full border border-riddim-border bg-riddim-surfaceHover px-6 py-3.5 font-semibold text-white transition-colors duration-200 hover:bg-riddim-border"
              >
                Share
              </button>
            </div>

            {/* Cuts list on mobile / tablet */}
            <section className="mt-8 lg:hidden">
              <CutsHeader />
              <div className="mt-4">{trackList}</div>
            </section>
          </div>

          {/* Right column: sticky scrollable track list (desktop) */}
          <aside className="hidden lg:block">
            <div className="sticky top-20 max-h-[calc(100vh-6rem)] overflow-y-auto">
              <CutsHeader />
              <div className="mt-4">{trackList}</div>
            </div>
          </aside>
        </div>
      </main>

      <BottomNav active="FEED" />
    </div>
  );
}

function CutsHeader() {
  return (
    <div className="flex items-center justify-between">
      <span className="font-spaceMono text-xs uppercase tracking-widest text-gray-500">
        Cuts
      </span>
      <span className="flex items-center gap-1.5 text-xs text-green-400">
        <span className="h-2 w-2 rounded-full bg-riddim-spotify" aria-hidden="true" />
        Via MyStreamCount
      </span>
    </div>
  );
}
