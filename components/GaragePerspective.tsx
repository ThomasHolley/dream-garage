'use client'

import { Car } from '@/types/car'
import { useState } from 'react'
import VehicleModal from './VehicleModal'

interface Props {
  cars: Car[]
}

export default function GaragePerspective({ cars }: Props) {
  const [selectedCar, setSelectedCar] = useState<Car | null>(null)

  return (
    <div className="relative w-full overflow-hidden rounded-3xl bg-black p-10">
      
      {/* floor effect */}
      <div className="absolute inset-0 bg-gradient-to-b from-zinc-900 via-black to-black" />

      {/* perspective container */}
      <div
        className="relative flex justify-center"
        style={{
          perspective: '1200px'
        }}
      >
        <div
          className="flex gap-6"
          style={{
            transform: 'rotateX(18deg)'
          }}
        >
          {cars.map((car, index) => {
            const depth = index * -60
            const scale = 1 - index * 0.03

            return (
              <div
                key={car.id}
                onClick={() => setSelectedCar(car)}
                className="cursor-pointer transition-transform duration-300 hover:scale-110"
                style={{
                  transform: `
                    translateZ(${depth}px)
                    scale(${scale})
                  `,
                  zIndex: cars.length - index
                }}
              >
                <div className="w-64 overflow-hidden rounded-2xl border border-white/10 bg-zinc-900 shadow-2xl">
                  
                  {/* image */}
                  <div
                    className="h-40 bg-cover bg-center"
                    style={{ backgroundImage: `url(${car.image})` }}
                  />

                  {/* info */}
                  <div className="p-4 text-white">
                    <h3 className="text-lg font-bold">
                      {car.brand}
                    </h3>
                    <p className="text-sm text-zinc-400">
                      {car.model}
                    </p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      <VehicleModal
        car={selectedCar}
        onClose={() => setSelectedCar(null)}
      />
    </div>
  )
}