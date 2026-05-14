'use client'

import { Car } from '@/types/car'

interface Props {
  car: Car | null
  onClose: () => void
}

export default function VehicleModal({
  car,
  onClose
}: Props) {
  if (!car) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-6">

      <div className="max-w-2xl rounded-3xl bg-zinc-900 p-6 text-white">

        <div
          className="h-72 rounded-2xl bg-cover bg-center"
          style={{
            backgroundImage: `url(${car.image})`
          }}
        />

        <div className="mt-6">
          <h2 className="text-4xl font-black">
            {car.brand} {car.model}
          </h2>

          <p className="mt-4 text-zinc-400">
            {car.description}
          </p>

          <div className="mt-6 grid grid-cols-2 gap-4">

            <div>
              <p className="text-zinc-500">
                Horsepower
              </p>

              <p className="text-2xl font-bold">
                {car.horsepower} HP
              </p>
            </div>

            <div>
              <p className="text-zinc-500">
                Price
              </p>

              <p className="text-2xl font-bold">
                €{car.price.toLocaleString()}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="mt-8 w-full rounded-xl bg-red-500 py-3 font-semibold hover:bg-red-400 transition"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  )
}