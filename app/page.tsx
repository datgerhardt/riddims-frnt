const STATS = [
  { value: "142+", label: "Riddims" },
  { value: "1,800+", label: "Cuts" },
  { value: "35YR", label: "Archive" },
];

function ArrowRight() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="13 6 19 12 13 18" />
    </svg>
  );
}

export default function Home() {
  return (
    <main className="flex min-h-screen items-start justify-center bg-[#d9dbd5] px-3 py-6 sm:p-0">
      <div className="w-full min-w-0 max-w-md sm:max-w-none">
        {/* Card */}
        <div className="hero-glow flex flex-col overflow-hidden rounded-[28px] shadow-[0_20px_60px_-25px_rgba(0,0,0,0.35)] ring-1 ring-black/5 sm:min-h-screen sm:rounded-none">
          {/* Top nav */}
          <nav className="flex items-center justify-between bg-[#111111] px-5 py-4 sm:px-8 sm:py-5 lg:px-10">
            <div className="flex items-center gap-2">
              <span className="font-display text-lg font-extrabold tracking-[0.18em] text-white">
                RIDDIM
              </span>
              <span className="h-2 w-2 rounded-full bg-riddim-green" />
            </div>
            <a
              href="/onboarding"
              className="rounded-full bg-riddim-green px-5 py-2 font-display text-xs font-extrabold tracking-[0.14em] text-black transition-transform active:scale-95"
            >
              GET STARTED
            </a>
          </nav>

          {/* Hero */}
          <section className="px-7 pb-2 pt-10 text-center sm:flex sm:flex-1 sm:flex-col sm:items-center sm:justify-center sm:py-16">
            {/* Eyebrow */}
            <div className="mb-7 flex items-center justify-center gap-3">
              <span className="h-px w-6 bg-riddim-green/70" />
              <p className="text-[11px] font-medium leading-snug tracking-[0.28em] text-riddim-green">
                THE RIDDIM CULTURE
                <span className="sm:hidden">
                  <br />
                </span>{" "}
                DATABASE
              </p>
              <span className="h-px w-6 bg-riddim-green/70" />
            </div>

            {/* Wordmark */}
            <div className="flex items-center justify-center gap-3">
              <h1 className="font-display text-[clamp(3.25rem,12vw,6rem)] font-black leading-none tracking-tight text-[#111111] lg:text-[clamp(6rem,11vw,9rem)]">
                RIDDIM
              </h1>
              <span className="green-dot-glow mb-3 h-5 w-5 self-end rounded-full bg-riddim-green sm:mb-4 sm:h-6 sm:w-6 lg:mb-5 lg:h-7 lg:w-7" />
            </div>

            {/* Tagline */}
            <p className="mx-auto mt-8 max-w-sm text-[1.05rem] leading-relaxed text-neutral-500 sm:max-w-md">
              <span className="font-bold text-[#111111]">
                One beat. Dozens of artistes.
              </span>{" "}
              The complete dancehall riddim database — every cut, every producer,
              every stream count. DSP-linked. Free. No sign-up.
            </p>

            {/* CTA */}
            <div id="get-started" className="mt-10 sm:flex sm:flex-col sm:items-center">
              <a
                href="/onboarding"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-riddim-green px-8 py-5 font-display text-lg font-extrabold text-black shadow-[0_12px_30px_-10px_rgba(34,197,94,0.7)] transition-transform active:scale-[0.98] sm:w-auto sm:px-12"
              >
                Get Started <ArrowRight />
              </a>
              <p className="mt-5 text-sm tracking-wide text-neutral-400">
                — No sign-up required
              </p>
            </div>
          </section>

          {/* Stats */}
          <div className="mt-8 grid grid-cols-3 border-t border-black/10">
            {STATS.map((stat, i) => (
              <div
                key={stat.label}
                className={`px-3 py-7 text-center sm:py-10 ${
                  i < STATS.length - 1 ? "border-r border-black/10" : ""
                }`}
              >
                <div className="font-display text-[1.75rem] font-extrabold leading-none text-[#111111] sm:text-[2.25rem] lg:text-[3rem]">
                  {stat.value}
                </div>
                <div className="mt-2 text-[11px] tracking-[0.2em] text-neutral-400 sm:mt-3 sm:text-xs">
                  {stat.label.toUpperCase()}
                </div>
              </div>
            ))}
          </div>

          {/* Mini footer */}
          <div className="flex items-center justify-between border-t border-black/10 px-7 py-5 sm:px-8 sm:py-6 lg:px-10">
            <div className="flex items-center gap-2">
              <span className="font-display text-sm font-extrabold tracking-[0.18em] text-[#111111]">
                RIDDIM
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-riddim-green" />
            </div>
            <span className="text-[11px] tracking-[0.18em] text-neutral-400">
              NO AUDIO HOSTED · FREE
            </span>
          </div>
        </div>
      </div>
    </main>
  );
}
