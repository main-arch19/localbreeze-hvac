// Initial seed positions for truck simulation
// Coordinates within Austin, TX metro area
export const INITIAL_TRUCKS = [
  { id: 1, lat: 30.285, lon: -97.742, status: 'en-route',   heading: 45,  techName: 'Marcus',  stationaryTicks: 0 },
  { id: 2, lat: 30.301, lon: -97.756, status: 'on-site',    heading: 90,  techName: 'Priya',   stationaryTicks: 2 },
  { id: 3, lat: 30.268, lon: -97.731, status: 'en-route',   heading: 180, techName: 'DeShawn', stationaryTicks: 0 },
  { id: 4, lat: 30.255, lon: -97.763, status: 'returning',  heading: 270, techName: 'Rosa',    stationaryTicks: 0 },
  { id: 5, lat: 30.312, lon: -97.748, status: 'en-route',   heading: 135, techName: 'Tommy',   stationaryTicks: 0 },
  { id: 6, lat: 30.276, lon: -97.775, status: 'on-site',    heading: 0,   techName: 'Tech 6',  stationaryTicks: 1 },
  { id: 7, lat: 30.294, lon: -97.720, status: 'en-route',   heading: 225, techName: 'Tech 7',  stationaryTicks: 0 },
]

export const CITY_BOUNDS = {
  minLat: 30.22,
  maxLat: 30.38,
  minLon: -97.82,
  maxLon: -97.65,
}
