'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'

export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden">

      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url('/cars/hero.jpg')`
        }}
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/70" />

      {/* Glow */}
      <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-red-500/20 blur-3xl" />

      {/* Content */}
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 max-w-4xl text-center"
      >
        <h1 className="text-6xl font-black uppercase tracking-tight text-white md:text-8xl">
          Build Your
          <span className="block text-red-500">
            Dream Garage
          </span>
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-lg text-zinc-300">
          Create the ultimate collection of legendary cars.
        </p>

        <Link
          href="/select"
          className="mt-10 inline-block rounded-full bg-red-500 px-8 py-4 text-lg font-bold text-white transition hover:bg-red-400"
        >
          Create My Garage
        </Link>
      </motion.div>
    </section>
  )
}