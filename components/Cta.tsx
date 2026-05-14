"use client";

import Link from "next/link";

export default function Heading() {
  return (
    <section className="px-6 pb-32">
      <div className="mx-auto max-w-6xl overflow-hidden rounded-[40px] border border-white/10 bg-zinc-900">
        <div className="relative px-10 py-24 text-center">
          {/* Glow */}

          <div className="absolute left-1/2 top-1/2 h-[400px] w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-red-500/10 blur-3xl" />

          <div className="relative z-10">
            <p className="text-sm uppercase tracking-[0.3em] text-red-400">
              Start Today
            </p>

            <h2 className="mx-auto mt-6 max-w-4xl text-5xl font-black text-white md:text-6xl">
              Build The Ultimate Dream Garage
            </h2>

            <p className="mx-auto mt-6 max-w-2xl text-lg text-zinc-400">
              Select your favorite legendary cars and create your personal
              automotive collection.
            </p>

            <Link
              href="/select"
              className="mt-10 inline-block rounded-full bg-red-500 px-8 py-4 text-lg font-bold text-white transition hover:bg-red-400"
            >
              Create My Garage
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
