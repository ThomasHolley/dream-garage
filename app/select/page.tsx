'use client'

import { useState } from 'react'
import CarCard from '@/components/CarCard'
import { cars } from '@/data/cars'
import { saveGarage, getGarage } from '@/lib/storage'
import { Car } from '@/types/car'
import Link from 'next/link'

export default function SelectPage() {
  const [garage, setGarage] = useState<Car[]>(() => getGarage())

  const addCar = (car: Car) => {
    if (garage.length >= 10) return

    const alreadyExists = garage.some(
      (c) => c.id === car.id
    )

    if (alreadyExists) return

    const updated = [...garage, car]

    setGarage(updated)
    saveGarage(updated)
  }

  const removeCar = (carId: string) => {
    const updated = garage.filter(
      (c) => c.id !== carId
    )

    setGarage(updated)
    saveGarage(updated)
  }

  return (
    <main className="min-h-screen bg-black px-6 py-32">

      <h1 className="mb-4 text-center text-5xl font-black text-white">
        Select Your Cars
      </h1>

      <p className="mb-10 text-center text-zinc-400">
        Build your dream garage
      </p>

      {/* Current garage */}
      <div className="mx-auto mb-12 max-w-6xl rounded-3xl border border-white/10 bg-zinc-900 p-6">

        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-xl font-bold text-white">
            My Garage ({garage.length}/10)
          </h2>

          <Link
            href="/garage"
            className="rounded-full bg-red-500 px-5 py-2 text-sm font-semibold text-white hover:bg-red-400 transition"
          >
            View Garage →
          </Link>
        </div>

        {garage.length === 0 ? (
          <p className="text-zinc-500">
            No cars selected yet
          </p>
        ) : (
          <div className="flex flex-wrap gap-3">
            {garage.map((car) => (
              <div
                key={car.id}
                className="flex items-center gap-2 rounded-full bg-black/40 px-4 py-2 text-sm text-white"
              >
                <span>
                  {car.brand} {car.model}
                </span>

                <button
                  onClick={() => removeCar(car.id)}
                  className="text-red-400 hover:text-red-300"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Cars */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {cars.map((car) => (
          <CarCard
            key={car.id}
            car={car}
            onAdd={() => addCar(car)}
            disabled={
              garage.some((c) => c.id === car.id) ||
              garage.length >= 10
            }
          />
        ))}
      </div>
    </main>
  )
}