import AppHeader from "@/components/AppHeader";
import RiddimCard from "@/components/RiddimCard";
import BottomNav from "@/components/BottomNav";
import { RIDDIMS } from "@/lib/data";

export default function FeedPage() {
  const trending = RIDDIMS.filter((r) => r.trending);

  return (
    <div className="min-h-screen bg-riddim-bg font-sans text-white">
      <AppHeader />

      <main className="mx-auto max-w-4xl px-4 pb-28 pt-6">
        <h1 className="font-oswald text-3xl font-black uppercase md:text-4xl">
          The Feed
        </h1>
        <p className="mt-1 text-sm text-gray-400">
          Every riddim. Every cut. Fresh from the yard.
        </p>

        {trending.length > 0 && (
          <section className="mt-8">
            <h2 className="font-spaceMono text-xs uppercase tracking-widest text-gray-500">
              🔥 Trending
            </h2>
            <div className="mt-4 grid grid-cols-1 gap-3 lg:grid-cols-2">
              {trending.map((r) => (
                <RiddimCard key={r.slug} riddim={r} />
              ))}
            </div>
          </section>
        )}

        <section className="mt-8">
          <h2 className="font-spaceMono text-xs uppercase tracking-widest text-gray-500">
            All Riddims
          </h2>
          <div className="mt-4 grid grid-cols-1 gap-3 lg:grid-cols-2">
            {RIDDIMS.map((r) => (
              <RiddimCard key={r.slug} riddim={r} />
            ))}
          </div>
        </section>
      </main>

      <BottomNav active="FEED" />
    </div>
  );
}
