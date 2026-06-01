"use client";

import { useState } from "react";
import Link from "next/link";

const GENRES = [
  "Dancehall",
  "Lovers Rock",
  "Hardcore",
  "Digital",
  "Roots",
  "Bashment",
];

const NEXT_HREF = "/feed";

export default function GenresPage() {
  const [selected, setSelected] = useState<string[]>([]);

  const toggle = (genre: string) =>
    setSelected((prev) =>
      prev.includes(genre)
        ? prev.filter((g) => g !== genre)
        : [...prev, genre],
    );

  return (
    <main className="font-sans flex min-h-screen flex-col bg-riddim-bg text-white">
      <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center px-6 py-12 lg:max-w-lg xl:max-w-xl">
        {/* Logo block (matches step 1) */}
        <div className="relative flex flex-col items-center text-center">
          <div className="logo-glow pointer-events-none absolute inset-0 -z-10" />
          <div className="flex items-center gap-2">
            <h1 className="font-oswald text-4xl font-bold uppercase tracking-tight">
              Riddims
            </h1>
            <span className="mb-1 h-2.5 w-2.5 self-end rounded-full bg-riddim-green" />
          </div>
          <p className="mt-3 font-spaceMono text-xs uppercase tracking-widest text-gray-400">
            The Riddim Culture Database
          </p>
        </div>

        {/* Progress bar — step 2 */}
        <div className="mt-10 flex gap-2">
          <div className="h-1 w-2/5 rounded-full bg-riddim-green" />
          <div className="h-1 w-3/5 rounded-full bg-riddim-green/70" />
        </div>

        {/* Section label */}
        <p className="mt-10 font-spaceMono text-xs uppercase tracking-widest text-gray-400">
          What do you rate?
        </p>

        {/* Genre pills (multi-select) */}
        <div className="mt-4 flex flex-wrap gap-3">
          {GENRES.map((genre) => {
            const isOn = selected.includes(genre);
            return (
              <button
                key={genre}
                type="button"
                aria-pressed={isOn}
                onClick={() => toggle(genre)}
                className={`rounded-full border px-4 py-2.5 font-spaceMono text-[11px] font-bold uppercase tracking-widest transition-colors duration-200 ${
                  isOn
                    ? "border-riddim-green bg-riddim-green/10 text-riddim-green"
                    : "border-riddim-border text-gray-400 hover:border-gray-600 hover:text-gray-300"
                }`}
              >
                {genre}
              </button>
            );
          })}
        </div>

        {/* Primary CTA */}
        <Link
          href={NEXT_HREF}
          className="mt-10 flex w-full items-center justify-center rounded-full bg-riddim-green py-4 font-spaceMono text-sm font-bold tracking-wide text-black transition-colors duration-200 hover:bg-green-400"
        >
          Enter the Database →
        </Link>

        {/* Skip */}
        <Link
          href={NEXT_HREF}
          className="mt-4 text-center font-spaceMono text-xs tracking-wide text-gray-500 transition-colors duration-200 hover:text-gray-300"
        >
          Skip
        </Link>

        {/* Footer note */}
        <p className="mt-10 text-center font-spaceMono text-[11px] leading-relaxed tracking-widest text-gray-600">
          No audio hosted by Riddim.
          <br />
          DSP deep-links only.
        </p>
      </div>
    </main>
  );
}
