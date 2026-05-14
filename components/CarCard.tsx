'use client'

import { motion } from 'framer-motion'
import { Car } from '@/types/car'

interface Props {
  car: Car
  onAdd?: () => void
  disabled?: boolean
}

export default function CarCard({
  car,
  onAdd,
  disabled
}: Props) {
  return (
    <motion.div
      whileHover={{ scale: 1.03 }}
      className="overflow-hidden rounded-3xl border border-white/10 bg-zinc-900"
    >
      {/* Image */}
      <div
        className="h-52 bg-cover bg-center"
        style={{
          backgroundImage: `url(${car.image})`
        }}
      />

      {/* Content */}
      <div className="p-5 text-white">
        <div className="flex items-start justify-between">
          <div>
            <h2 className="text-xl font-black">
              {car.brand}
            </h2>

            <p className="text-zinc-400">
              {car.model}
            </p>
          </div>

          <div className="text-right">
            <p className="text-xs text-zinc-500">
              HP
            </p>

            <p className="font-bold">
              {car.horsepower}
            </p>
          </div>
        </div>

        {/* Tags */}
        <div className="mt-4 flex flex-wrap gap-2">
          {car.category.map((cat) => (
            <span
              key={cat}
              className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-zinc-300"
            >
              {cat}
            </span>
          ))}
        </div>

        {/* Button */}
        <button
          disabled={disabled}
          onClick={onAdd}
          className={`mt-5 w-full rounded-xl py-3 font-semibold transition ${
            disabled
              ? 'cursor-not-allowed bg-zinc-700 text-zinc-400'
              : 'bg-red-500 hover:bg-red-400'
          }`}
        >
          {disabled ? 'Already Added' : 'Add To Garage'}
        </button>
      </div>
    </motion.div>
  )
}