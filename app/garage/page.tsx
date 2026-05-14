'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Car } from '@/types/car'
import { getGarage, saveGarage } from '@/lib/storage'
import GarageStats from '@/components/GarageStats'
import GaragePerspective from '@/components/GaragePerspective'

export default function GaragePage() {
  const [garage, setGarage] = useState<Car[]>([])

  useEffect(() => {
    setGarage(getGarage())
  }, [])

  const removeCar = (carId: string) => {
    const updated = garage.filter(
      (c) => c.id !== carId
    )

    setGarage(updated)
    saveGarage(updated)
  }

  return (
    <main className="min-h-screen px-6 py-32">

      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <div className="mb-10 flex items-center justify-between">

          <div>
            <h1 className="text-5xl font-black text-white">
              My Garage
            </h1>

            <p className="mt-2 text-zinc-400">
              Your dream collection
            </p>
          </div>

          <Link
            href="/select"
            className="rounded-full bg-white/10 px-5 py-3 text-sm text-white hover:bg-white/20 transition"
          >
            + Add Cars
          </Link>
        </div>

        {/* Empty */}
        {garage.length === 0 ? (
          <div className="rounded-3xl border border-white/10 bg-zinc-900 p-10 text-center">

            <h2 className="text-2xl font-bold text-white">
              Your garage is empty
            </h2>

            <p className="mt-2 text-zinc-400">
              Start building your collection
            </p>

            <Link
              href="/select"
              className="mt-6 inline-block rounded-full bg-red-500 px-6 py-3 font-semibold text-white hover:bg-red-400 transition"
            >
              Select Cars
            </Link>
          </div>
        ) : (
          <>
            <GarageStats cars={garage} />

            <div className="mt-10">
              <GaragePerspective cars={garage} />
            </div>
          </>
        )}
      </div>
    </main>
  )
}