import { useEffect } from 'react'
import { MapContainer, TileLayer, Marker, useMap } from 'react-leaflet'
import L from 'leaflet'
import { useTruckSimulation } from '../../hooks/useTruckSimulation'

// Fix Leaflet's broken default icons in Vite
delete L.Icon.Default.prototype._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
})

function makeTruckIcon(status) {
  return L.divIcon({
    className: '',
    html: `<div class="truck-dot truck-dot--${status}"><div class="truck-dot__ping"></div></div>`,
    iconSize: [14, 14],
    iconAnchor: [7, 7],
  })
}

function TruckMarkers({ trucks }) {
  return trucks.map(truck => (
    <Marker
      key={truck.id}
      position={[truck.lat, truck.lon]}
      icon={makeTruckIcon(truck.status)}
    />
  ))
}

// Smoothly move map to center on mount
function MapCenter({ center }) {
  const map = useMap()
  useEffect(() => {
    map.setView(center, 12, { animate: false })
  }, [])
  return null
}

const AUSTIN_CENTER = [30.2672, -97.7431]

export function LiveTruckMap() {
  const trucks = useTruckSimulation(3500)

  const enRoute  = trucks.filter(t => t.status === 'en-route').length
  const onSite   = trucks.filter(t => t.status === 'on-site').length
  const returning = trucks.filter(t => t.status === 'returning').length

  return (
    <div className="space-y-4">
      {/* Live counter */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-orange animate-ping-slow" />
          <span className="font-display font-black text-white text-lg">
            {trucks.length} trucks active right now
          </span>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5 text-sm">
            <span className="w-2.5 h-2.5 rounded-full bg-orange flex-shrink-0" />
            <span className="text-white/60">{enRoute} En Route</span>
          </div>
          <div className="flex items-center gap-1.5 text-sm">
            <span className="w-2.5 h-2.5 rounded-full bg-sage flex-shrink-0" />
            <span className="text-white/60">{onSite} On Site</span>
          </div>
          <div className="flex items-center gap-1.5 text-sm">
            <span className="w-2.5 h-2.5 rounded-full bg-steel flex-shrink-0" />
            <span className="text-white/60">{returning} Returning</span>
          </div>
        </div>
      </div>

      {/* Map */}
      <div className="rounded-2xl overflow-hidden" style={{ height: '280px' }}>
        <MapContainer
          center={AUSTIN_CENTER}
          zoom={12}
          style={{ height: '100%', width: '100%' }}
          zoomControl={false}
          scrollWheelZoom={false}
          dragging={false}
          attributionControl={false}
        >
          <TileLayer
            url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
            attribution=""
          />
          <MapCenter center={AUSTIN_CENTER} />
          <TruckMarkers trucks={trucks} />
        </MapContainer>
      </div>

      <p className="text-white/30 text-xs text-center">
        🔒 All driver locations anonymized. Updated every few seconds for privacy.
      </p>
    </div>
  )
}
