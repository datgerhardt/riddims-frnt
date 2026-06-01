"use client";

import { useState } from "react";
import Link from "next/link";
import DotIndicator from "@/components/DotIndicator";
import CountryItem from "@/components/CountryItem";

const COUNTRIES = [
  { flag: "🇯🇲", name: "Jamaica" },
  { flag: "🇬🇧", name: "UK" },
  { flag: "🇺🇸", name: "USA" },
  { flag: "🇨🇦", name: "Canada" },
  { flag: "🇬🇭", name: "Ghana" },
  { flag: "🇳🇬", name: "Nigeria" },
  { flag: "🇹🇹", name: "Trinidad" },
  { flag: "🇧🇧", name: "Barbados" },
] as const;

export default function OnboardingPage() {
  const [selected, setSelected] = useState<string>("Jamaica");

  return (
    <main className="flex min-h-screen flex-col bg-riddim-bg font-sans text-white">
      <div className="mx-auto flex w-full max-w-md flex-1 flex-col px-5 py-8 md:max-w-lg lg:max-w-xl lg:justify-center">
        {/* Step indicator */}
        <div className="flex justify-end">
          <DotIndicator activeStep={0} />
        </div>

        {/* Logo block */}
        <div className="relative mt-8 flex flex-col items-center text-center">
          <div className="absolute inset-0 -z-10 scale-150 rounded-full bg-green-500/10 blur-3xl" />
          <div className="flex items-start gap-2">
            <h1 className="font-oswald text-6xl font-black uppercase tracking-wider md:text-8xl">
              Riddims
            </h1>
            <span className="mt-3 h-2 w-2 rounded-full bg-green-500 md:mt-5" />
          </div>
          <p className="mt-2 text-sm text-gray-400">
            The Riddim Culture Database
          </p>
        </div>

        {/* Progress bar */}
        <div className="mt-8 flex h-0.5 w-full overflow-hidden rounded-full">
          <div className="h-full w-2/5 bg-green-500" />
          <div className="h-full w-3/5 bg-gray-700" />
        </div>

        {/* Section label */}
        <p className="mt-10 font-spaceMono text-xs uppercase tracking-widest text-gray-500">
          Where are you tuning in from?
        </p>

        {/* Country list */}
        <div className="mt-4 flex flex-col gap-3">
          {COUNTRIES.map((c) => (
            <CountryItem
              key={c.name}
              flag={c.flag}
              name={c.name}
              selected={selected === c.name}
              onSelect={() => setSelected(c.name)}
            />
          ))}
        </div>
      </div>

      {/* Sticky bottom CTA */}
      <div className="sticky bottom-0 bg-riddim-bg px-5 pb-8 pt-4">
        <div className="mx-auto w-full max-w-md md:max-w-lg lg:max-w-xl">
          <Link
            href="/onboarding/genres"
            className="flex w-full items-center justify-center rounded-full bg-green-500 py-4 font-bold text-black transition-colors duration-200 hover:bg-green-400"
          >
            Next →
          </Link>
        </div>
      </div>
    </main>
  );
}
