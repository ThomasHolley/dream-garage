const STORAGE_KEY = 'dream-garage'

export function getGarage() {
  if (typeof window === 'undefined') {
    return []
  }

  const data = localStorage.getItem(STORAGE_KEY)

  return data ? JSON.parse(data) : []
}

export function saveGarage(cars: any[]) {
  if (typeof window === 'undefined') {
    return
  }

  localStorage.setItem(STORAGE_KEY, JSON.stringify(cars))
}