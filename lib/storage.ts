import { Car } from '@/types/car'

const STORAGE_KEY = 'dream-garage'

export function saveGarage(cars: Car[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(cars))
}

export function getGarage(): Car[] {
  const data = localStorage.getItem(STORAGE_KEY)

  if (!data) return []

  return JSON.parse(data)
}