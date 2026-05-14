"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function Heading() {
  return (
    <section className="px-6 py-24">
      <div className="mx-auto max-w-7xl">
        {/* Heading */}
        <div className="mb-16 text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-red-400">
            Experience
          </p>

          <h2 className="mt-4 text-5xl font-black text-white">
            More Than A Simple Car Collection
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg text-zinc-400">
            Build your dream garage with legendary hypercars, iconic JDM
            machines and timeless automotive icons.
          </p>
        </div>

        {/* Cards */}
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          <div className="rounded-3xl border border-white/10 bg-zinc-900 p-8">
            <div className="mb-5 text-5xl">🏎️</div>

            <h3 className="text-2xl font-bold text-white">Legendary Cars</h3>

            <p className="mt-3 text-zinc-400">
              Discover iconic cars from Porsche, Ferrari, Lamborghini, JDM
              legends and more.
            </p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-zinc-900 p-8">
            <div className="mb-5 text-5xl">✨</div>

            <h3 className="text-2xl font-bold text-white">Premium Garage</h3>

            <p className="mt-3 text-zinc-400">
              Experience a cinematic showroom with immersive perspective and
              premium visuals.
            </p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-zinc-900 p-8">
            <div className="mb-5 text-5xl">💾</div>

            <h3 className="text-2xl font-bold text-white">
              Save Your Collection
            </h3>

            <p className="mt-3 text-zinc-400">
              Your garage is automatically saved locally and accessible anytime.
            </p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-zinc-900 p-8">
            <div className="mb-5 text-5xl">🚀</div>

            <h3 className="text-2xl font-bold text-white">Build Your Vision</h3>

            <p className="mt-3 text-zinc-400">
              Create the ultimate automotive dream garage and share your passion
              for cars.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
