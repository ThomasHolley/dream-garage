import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="mt-32 border-t border-white/10 bg-black px-6 py-16">
      <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-3">

        {/* Brand */}
        <div>
          <h2 className="text-2xl font-black text-white">
            DreamGarage
          </h2>

          <p className="mt-4 text-sm text-zinc-400">
            Build, collect and visualize your dream car garage.
            A personal automotive experience designed for enthusiasts.
          </p>

          <p className="mt-6 text-xs text-zinc-600">
            © {new Date().getFullYear()} DreamGarage. All rights reserved.
          </p>
        </div>

        {/* Navigation */}
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-zinc-300">
            Navigation
          </h3>

          <div className="mt-4 flex flex-col gap-3 text-sm text-zinc-400">
            <Link href="/" className="hover:text-white transition">
              Home
            </Link>

            <Link href="/select" className="hover:text-white transition">
              Select Cars
            </Link>

            <Link href="/garage" className="hover:text-white transition">
              My Garage
            </Link>
          </div>
        </div>

        {/* Project info */}
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-zinc-300">
            About
          </h3>

          <p className="mt-4 text-sm text-zinc-400">
            A personal portfolio project built with Next.js and Tailwind CSS.
            Focused on UX, immersion and automotive passion.
          </p>

          <div className="mt-6 flex gap-4 text-xs text-zinc-500">
            <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1">
              Next.js
            </span>

            <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1">
              Tailwind
            </span>

            <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1">
              UX Project
            </span>
          </div>
        </div>
      </div>

      {/* Bottom line */}
      <div className="mx-auto mt-12 max-w-7xl border-t border-white/10 pt-6 text-center text-xs text-zinc-600">
        Designed for automotive enthusiasts • Built as a portfolio showcase
      </div>
    </footer>
  )
}