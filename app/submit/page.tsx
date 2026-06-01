"use client";

import { useState } from "react";
import Link from "next/link";
import { Check } from "lucide-react";
import AppHeader from "@/components/AppHeader";
import BottomNav from "@/components/BottomNav";

const GENRES = [
  "Dancehall",
  "Lovers Rock",
  "Hardcore",
  "Digital",
  "Roots",
  "Bashment",
];

const FIELD =
  "w-full rounded-xl border border-riddim-border bg-riddim-surface px-4 py-3 text-sm text-white placeholder:text-gray-600 outline-none transition-colors duration-200 focus:border-green-500";
const LABEL =
  "font-spaceMono text-xs uppercase tracking-widest text-gray-500";

const EMPTY = {
  title: "",
  producer: "",
  year: "",
  genre: GENRES[0],
  dsp: "",
  notes: "",
};

export default function SubmitPage() {
  const [form, setForm] = useState(EMPTY);
  const [submitted, setSubmitted] = useState(false);

  const handle =
    (key: keyof typeof form) =>
    (
      e: React.ChangeEvent<
        HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
      >,
    ) =>
      setForm((f) => ({ ...f, [key]: e.target.value }));

  const reset = () => {
    setForm(EMPTY);
    setSubmitted(false);
  };

  return (
    <div className="min-h-screen bg-riddim-bg font-sans text-white">
      <AppHeader />

      <main className="mx-auto max-w-xl px-4 pb-28 pt-6">
        <h1 className="font-oswald text-3xl font-black uppercase md:text-4xl">
          Submit a Riddim
        </h1>
        <p className="mt-1 text-sm text-gray-400">
          Spot a riddim we&apos;re missing? Send it in — we link to the DSPs, we
          don&apos;t host audio.
        </p>

        {submitted ? (
          <div className="mt-8 flex flex-col items-center rounded-2xl border border-green-500/30 bg-green-500/10 px-6 py-10 text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-green-500 text-black">
              <Check size={28} />
            </div>
            <h2 className="mt-4 font-oswald text-2xl font-black uppercase">
              Tune sent
            </h2>
            <p className="mt-2 max-w-sm text-sm text-gray-400">
              Thanks — <span className="text-white">{form.title || "your riddim"}</span>{" "}
              is in the queue for review.
            </p>
            <div className="mt-6 flex gap-3">
              <button
                type="button"
                onClick={reset}
                className="rounded-full border border-riddim-border bg-riddim-surfaceHover px-6 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-riddim-border"
              >
                Submit another
              </button>
              <Link
                href="/feed"
                className="rounded-full bg-green-500 px-6 py-3 text-sm font-bold text-black transition-colors duration-200 hover:bg-green-400"
              >
                Back to feed
              </Link>
            </div>
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSubmitted(true);
            }}
            className="mt-8 flex flex-col gap-5"
          >
            <label className="flex flex-col gap-2">
              <span className={LABEL}>Riddim title</span>
              <input
                required
                value={form.title}
                onChange={handle("title")}
                placeholder="e.g. Iron Storm Riddim"
                className={FIELD}
              />
            </label>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <label className="flex flex-col gap-2">
                <span className={LABEL}>Producer</span>
                <input
                  required
                  value={form.producer}
                  onChange={handle("producer")}
                  placeholder="e.g. Notnice"
                  className={FIELD}
                />
              </label>
              <label className="flex flex-col gap-2">
                <span className={LABEL}>Year</span>
                <input
                  inputMode="numeric"
                  value={form.year}
                  onChange={handle("year")}
                  placeholder="2024"
                  className={FIELD}
                />
              </label>
            </div>

            <label className="flex flex-col gap-2">
              <span className={LABEL}>Genre</span>
              <select
                value={form.genre}
                onChange={handle("genre")}
                className={FIELD}
              >
                {GENRES.map((g) => (
                  <option key={g} value={g} className="bg-riddim-surface">
                    {g}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex flex-col gap-2">
              <span className={LABEL}>DSP link</span>
              <input
                type="url"
                value={form.dsp}
                onChange={handle("dsp")}
                placeholder="https://open.spotify.com/..."
                className={FIELD}
              />
            </label>

            <label className="flex flex-col gap-2">
              <span className={LABEL}>Cuts / notes</span>
              <textarea
                rows={4}
                value={form.notes}
                onChange={handle("notes")}
                placeholder="List the cuts and artists you know on this riddim…"
                className={`${FIELD} resize-none`}
              />
            </label>

            <button
              type="submit"
              className="mt-2 rounded-full bg-green-500 py-4 font-bold text-black transition-colors duration-200 hover:bg-green-400"
            >
              Submit riddim →
            </button>
          </form>
        )}
      </main>

      <BottomNav active="SUBMIT" />
    </div>
  );
}
