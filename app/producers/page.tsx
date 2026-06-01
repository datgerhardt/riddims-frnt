import AppHeader from "@/components/AppHeader";
import ProducerCard from "@/components/ProducerCard";
import BottomNav from "@/components/BottomNav";
import { PRODUCERS, riddimsByProducer } from "@/lib/data";

export default function ProducersPage() {
  return (
    <div className="min-h-screen bg-riddim-bg font-sans text-white">
      <AppHeader />

      <main className="mx-auto max-w-4xl px-4 pb-28 pt-6">
        <h1 className="font-oswald text-3xl font-black uppercase md:text-4xl">
          Producers
        </h1>
        <p className="mt-1 text-sm text-gray-400">
          The architects behind the riddims.
        </p>

        <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {PRODUCERS.map((p) => (
            <ProducerCard
              key={p.slug}
              producer={p}
              riddimCount={riddimsByProducer(p.slug).length}
            />
          ))}
        </div>
      </main>

      <BottomNav active="PRODUCERS" />
    </div>
  );
}
