import { Car } from '@/types/car'

interface Props {
  cars: Car[]
}

export default function GarageStats({ cars }: Props) {
  const totalPrice = cars.reduce(
    (acc, car) => acc + car.price,
    0
  )

  const totalHorsepower = cars.reduce(
    (acc, car) => acc + car.horsepower,
    0
  )

  return (
    <div className="grid gap-4 md:grid-cols-2">
      <div className="rounded-3xl border border-white/10 bg-zinc-900 p-6">
        <p className="text-zinc-400">
          Garage Value
        </p>

        <h2 className="mt-2 text-4xl font-black text-white">
          €{totalPrice.toLocaleString()}
        </h2>
      </div>

      <div className="rounded-3xl border border-white/10 bg-zinc-900 p-6">
        <p className="text-zinc-400">
          Total Horsepower
        </p>

        <h2 className="mt-2 text-4xl font-black text-white">
          {totalHorsepower} HP
        </h2>
      </div>
    </div>
  )
}