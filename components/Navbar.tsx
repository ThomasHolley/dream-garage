'use client'

import Link from 'next/link'
import { useState } from 'react'
import SuggestCarModal from './SuggestCarModal'

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <>
      <nav className="fixed top-0 z-50 w-full border-b border-white/10 bg-black/60 backdrop-blur-xl">

        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

          {/* Logo */}
          <Link
            href="/"
            className="text-2xl font-black text-white"
          >
            DreamGarage
          </Link>

          {/* Nav */}
          <div className="flex items-center gap-4">

            <Link
              href="/select"
              className="text-sm text-zinc-300 hover:text-white transition"
            >
              Select Cars
            </Link>

            <Link
              href="/garage"
              className="text-sm text-zinc-300 hover:text-white transition"
            >
              My Garage
            </Link>

            {/* Suggest button */}
            <button
              onClick={() => setOpen(true)}
              className="rounded-full border border-red-500/30 bg-red-500/10 px-5 py-2 text-sm font-semibold text-red-300 transition hover:bg-red-500 hover:text-white"
            >
              Missing Your Dream Car?
            </button>
          </div>
        </div>
      </nav>

      <SuggestCarModal
        isOpen={open}
        onClose={() => setOpen(false)}
      />
    </>
  )
}