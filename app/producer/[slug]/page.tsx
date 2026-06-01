import Link from "next/link";
import { notFound } from "next/navigation";
import AppHeader from "@/components/AppHeader";
import RiddimCard from "@/components/RiddimCard";
import StatCard from "@/components/StatCard";
import BottomNav from "@/components/BottomNav";
import { PRODUCERS, getProducer, riddimsByProducer } from "@/lib/data";

export function generateStaticParams() {
  return PRODUCERS.map((p) => ({ slug: p.slug }));
}

export default async function ProducerPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const producer = getProducer(slug);
  if (!producer) notFound();

  const riddims = riddimsByProducer(slug);
  const totalCuts = riddims.reduce((n, r) => n + r.cuts.length, 0);

  return (
    <div className="min-h-screen bg-riddim-bg font-sans text-white">
      <AppHeader />

      <main className="mx-auto max-w-4xl px-4 pb-28 pt-4">
        <Link
          href="/producers"
          className="text-sm text-gray-400 transition-colors duration-200 hover:text-white"
        >
          ← Producers
        </Link>

        {/* Header */}
        <div className="mt-4 flex items-center gap-5">
          <div
            className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl font-oswald text-4xl font-black text-white/90"
            style={{ backgroundColor: producer.accent }}
            aria-hidden="true"
          >
            {producer.name.charAt(0)}
          </div>
          <div>
            <h1 className="font-oswald text-4xl font-black uppercase leading-none md:text-5xl">
              {producer.name}
            </h1>
            <p className="mt-2 text-sm text-green-400">
              <span aria-hidden="true">{producer.flag}</span> {producer.country} ·
              Active {producer.active}
            </p>
          </div>
        </div>

        <p className="mt-5 max-w-2xl text-sm leading-relaxed text-gray-400">
          {producer.bio}
        </p>

        {/* Stats */}
        <div className="mt-6 grid grid-cols-2 gap-3 sm:max-w-sm">
          <StatCard value={String(riddims.length)} label="Riddims" />
          <StatCard value={String(totalCuts)} label="Cuts" accent />
        </div>

        {/* Riddims */}
        <h2 className="mt-8 font-spaceMono text-xs uppercase tracking-widest text-gray-500">
          Riddims
        </h2>
        <div className="mt-4 grid grid-cols-1 gap-3 lg:grid-cols-2">
          {riddims.map((r) => (
            <RiddimCard key={r.slug} riddim={r} />
          ))}
        </div>
      </main>

      <BottomNav active="PRODUCERS" />
    </div>
  );
}
