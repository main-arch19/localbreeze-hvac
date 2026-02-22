import { useReducer, useEffect } from 'react'
import { INITIAL_TRUCKS, CITY_BOUNDS } from '../data/trucks'

const ON_SITE_TICKS_MIN = 2
const ON_SITE_TICKS_MAX = 5
const MOVE_DELTA = 0.003

function clamp(val, min, max) {
  return Math.max(min, Math.min(max, val))
}

function nextStatus(truck) {
  if (truck.status === 'en-route' && truck.stationaryTicks === 0) {
    // Randomly arrive on-site sometimes
    if (Math.random() < 0.15) {
      return { status: 'on-site', stationaryTicks: ON_SITE_TICKS_MIN + Math.floor(Math.random() * (ON_SITE_TICKS_MAX - ON_SITE_TICKS_MIN)) }
    }
    return null
  }
  if (truck.status === 'on-site') {
    if (truck.stationaryTicks > 1) {
      return { stationaryTicks: truck.stationaryTicks - 1 }
    }
    return { status: 'returning', stationaryTicks: 0 }
  }
  if (truck.status === 'returning') {
    if (Math.random() < 0.1) {
      return { status: 'en-route', stationaryTicks: 0 }
    }
    return null
  }
  return null
}

function moveTruck(truck) {
  if (truck.status === 'on-site') return truck

  const angle = (truck.heading + (Math.random() - 0.5) * 60) * (Math.PI / 180)
  const newLat = clamp(truck.lat + Math.cos(angle) * MOVE_DELTA, CITY_BOUNDS.minLat, CITY_BOUNDS.maxLat)
  const newLon = clamp(truck.lon + Math.sin(angle) * MOVE_DELTA, CITY_BOUNDS.minLon, CITY_BOUNDS.maxLon)

  // Bounce off edges
  const heading = (newLat === CITY_BOUNDS.minLat || newLat === CITY_BOUNDS.maxLat || newLon === CITY_BOUNDS.minLon || newLon === CITY_BOUNDS.maxLon)
    ? (truck.heading + 180) % 360
    : truck.heading + (Math.random() - 0.5) * 30

  return { ...truck, lat: newLat, lon: newLon, heading }
}

function truckReducer(trucks) {
  return trucks.map(truck => {
    const statusChange = nextStatus(truck)
    const moved = moveTruck({ ...truck, ...(statusChange || {}) })
    return { ...moved, ...(statusChange || {}) }
  })
}

export function useTruckSimulation(intervalMs = 3500) {
  const [trucks, dispatch] = useReducer(truckReducer, INITIAL_TRUCKS)

  useEffect(() => {
    const id = setInterval(dispatch, intervalMs)
    return () => clearInterval(id)
  }, [intervalMs])

  return trucks
}
