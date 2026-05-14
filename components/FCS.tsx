"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { cars } from "@/data/cars";

export default function Heading() {
  return (
    <section className="px-6 py-24">
      <div className="mx-auto max-w-7xl">
        {/* Heading */}

        <div className="mb-16 flex flex-col items-center justify-between gap-6 md:flex-row">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-red-400">
              Featured Cars
            </p>

            <h2 className="mt-4 text-5xl font-black text-white">
              Automotive Legends
            </h2>
          </div>

          <Link
            href="/select"
            className="rounded-full bg-red-500 px-6 py-3 font-semibold text-white transition hover:bg-red-400"
          >
            Explore Cars →
          </Link>
        </div>

        {/* Cars Grid */}

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {cars.slice(0, 6).map((car) => (
            <div
              key={car.id}
              className="group overflow-hidden rounded-3xl border border-white/10 bg-zinc-900"
            >
              {/* Image */}

              <div
                className="h-64 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                style={{
                  backgroundImage: `url(${car.image})`,
                }}
              />

              {/* Content */}

              <div className="p-6">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-2xl font-black text-white">
                      {car.brand}
                    </h3>

                    <p className="text-zinc-400">{car.model}</p>
                  </div>

                  <div className="text-right">
                    <p className="text-xs text-zinc-500">HP</p>

                    <p className="font-bold text-white">{car.horsepower}</p>
                  </div>
                </div>

                {/* Categories */}

                <div className="mt-5 flex flex-wrap gap-2">
                  {car.category.map((cat) => (
                    <span
                      key={cat}
                      className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-zinc-300"
                    >
                      {cat}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
