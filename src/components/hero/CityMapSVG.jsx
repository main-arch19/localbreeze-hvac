import { useState, useRef } from 'react'
import { AnimatePresence } from 'framer-motion'
import { SERVICE_ZONES } from '../../data/zones'
import { ZonePolygon } from './ZonePolygon'
import { ZoneTooltip } from './ZoneTooltip'

// City block texture data — small rect clusters for visual depth
const CITY_BLOCKS = [
  { x: 230, y: 50,  w: 18, h: 12 }, { x: 255, y: 50,  w: 14, h: 12 },
  { x: 280, y: 50,  w: 20, h: 12 }, { x: 310, y: 48,  w: 16, h: 14 },
  { x: 340, y: 52,  w: 22, h: 10 }, { x: 370, y: 50,  w: 18, h: 12 },
  { x: 400, y: 48,  w: 14, h: 14 }, { x: 420, y: 52,  w: 20, h: 10 },
  { x: 500, y: 40,  w: 18, h: 12 }, { x: 525, y: 40,  w: 16, h: 12 },
  { x: 555, y: 38,  w: 22, h: 14 }, { x: 585, y: 42,  w: 18, h: 10 },
  { x: 615, y: 38,  w: 20, h: 14 }, { x: 490, y: 80,  w: 14, h: 10 },
  { x: 510, y: 80,  w: 18, h: 10 }, { x: 535, y: 78,  w: 16, h: 12 },
  { x: 560, y: 80,  w: 20, h: 10 }, { x: 590, y: 78,  w: 14, h: 12 },
  { x: 330, y: 180, w: 16, h: 10 }, { x: 352, y: 180, w: 20, h: 10 },
  { x: 378, y: 178, w: 16, h: 12 }, { x: 400, y: 180, w: 22, h: 10 },
  { x: 428, y: 178, w: 16, h: 12 }, { x: 450, y: 180, w: 18, h: 10 },
  { x: 120, y: 170, w: 16, h: 10 }, { x: 142, y: 170, w: 14, h: 10 },
  { x: 162, y: 168, w: 20, h: 12 }, { x: 190, y: 170, w: 16, h: 10 },
  { x: 210, y: 168, w: 14, h: 12 }, { x: 250, y: 350, w: 18, h: 10 },
  { x: 275, y: 350, w: 16, h: 10 }, { x: 300, y: 348, w: 20, h: 12 },
  { x: 380, y: 340, w: 16, h: 10 }, { x: 404, y: 342, w: 18, h: 10 },
  { x: 430, y: 338, w: 20, h: 14 }, { x: 460, y: 342, w: 16, h: 10 },
]

function MapBaseLayer() {
  return (
    <g>
      <defs>
        <linearGradient id="mapBg" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%"   stopColor="#2D4270" stopOpacity="1" />
          <stop offset="100%" stopColor="#0F1A2E" stopOpacity="1" />
        </linearGradient>
        <linearGradient id="riverGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%"   stopColor="#5BAECB" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#A8D8EA" stopOpacity="0.35" />
        </linearGradient>
        <filter id="glow">
          <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
          <feMerge>
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>

      {/* Map background */}
      <rect width="760" height="460" fill="url(#mapBg)" rx="20" />

      {/* Grid streets */}
      <g stroke="rgba(255,255,255,0.07)" strokeWidth="1.5" fill="none">
        <line x1="0"   y1="140" x2="760" y2="140" />
        <line x1="0"   y1="280" x2="760" y2="280" />
        <line x1="0"   y1="390" x2="760" y2="390" />
        <line x1="160" y1="0"   x2="160" y2="460" />
        <line x1="320" y1="0"   x2="320" y2="460" />
        <line x1="480" y1="0"   x2="480" y2="460" />
        <line x1="640" y1="0"   x2="640" y2="460" />
      </g>

      {/* Major roads (brighter) */}
      <g stroke="rgba(255,255,255,0.13)" strokeWidth="2.5" fill="none">
        <line x1="0"   y1="200" x2="760" y2="200" />
        <line x1="380" y1="0"   x2="380" y2="460" />
      </g>

      {/* River */}
      <path
        d="M 0,355 Q 80,340 160,360 Q 260,385 380,355 Q 500,325 620,345 Q 700,355 760,345 L 760,380 Q 700,375 620,380 Q 500,395 380,375 Q 260,355 160,380 Q 80,395 0,380 Z"
        fill="url(#riverGrad)"
      />

      {/* River label */}
      <text x="380" y="372" textAnchor="middle" style={{ fontSize: '9px', fill: 'rgba(168,216,234,0.6)', fontWeight: 600, letterSpacing: '2px' }}>
        COLORADO RIVER
      </text>

      {/* Parks */}
      <ellipse cx="100" cy="220" rx="42" ry="28" fill="rgba(62,173,114,0.18)" />
      <ellipse cx="680" cy="340" rx="50" ry="22" fill="rgba(62,173,114,0.18)" />
      <ellipse cx="550" cy="410" rx="38" ry="18" fill="rgba(62,173,114,0.14)" />

      {/* Park labels */}
      <text x="100" y="222" textAnchor="middle" style={{ fontSize: '7px', fill: 'rgba(62,173,114,0.7)', fontWeight: 700 }}>PARK</text>
      <text x="680" y="342" textAnchor="middle" style={{ fontSize: '7px', fill: 'rgba(62,173,114,0.7)', fontWeight: 700 }}>PARK</text>

      {/* City block texture */}
      {CITY_BLOCKS.map((b, i) => (
        <rect key={i} x={b.x} y={b.y} width={b.w} height={b.h}
          fill="rgba(255,255,255,0.05)" rx="2" />
      ))}

      {/* Downtown cluster indicator */}
      <circle cx="380" cy="200" r="6" fill="#F96E2A" opacity="0.4" filter="url(#glow)" />
      <circle cx="380" cy="200" r="3" fill="#F96E2A" opacity="0.8" />
      <text x="380" y="192" textAnchor="middle" style={{ fontSize: '7px', fill: 'rgba(249,110,42,0.8)', fontWeight: 700, letterSpacing: '1px' }}>DOWNTOWN</text>
    </g>
  )
}

export function CityMapSVG() {
  const [hoveredZone, setHoveredZone] = useState(null)
  const [svgPos, setSvgPos]           = useState({ x: 0, y: 0 })
  const svgRef                         = useRef(null)

  function getSVGCoords(e) {
    const svg = svgRef.current
    if (!svg) return { x: 0, y: 0 }
    const pt = svg.createSVGPoint()
    // Handle both mouse and touch events
    const source = e.touches ? e.touches[0] : e
    pt.x = source.clientX
    pt.y = source.clientY
    return pt.matrixTransform(svg.getScreenCTM().inverse())
  }

  return (
    <div className="relative w-full select-none">
      {/* Decorative glow behind map */}
      <div className="absolute inset-0 rounded-3xl bg-orange/5 blur-3xl scale-95 pointer-events-none" />

      <svg
        ref={svgRef}
        viewBox="0 0 760 460"
        className="w-full h-auto rounded-3xl"
        style={{ filter: 'drop-shadow(0 24px 60px rgba(15,26,46,0.6))' }}
      >
        <MapBaseLayer />

        {/* Zone polygons */}
        {SERVICE_ZONES.map(zone => (
          <ZonePolygon
            key={zone.id}
            zone={zone}
            isHovered={hoveredZone?.id === zone.id}
            onHover={(z, e) => {
              setHoveredZone(z)
              setSvgPos(getSVGCoords(e))
            }}
            onLeave={() => setHoveredZone(null)}
          />
        ))}

        {/* Zone name labels */}
        {SERVICE_ZONES.map(zone => (
          <text
            key={`lbl-${zone.id}`}
            x={zone.centroid.x}
            y={zone.centroid.y}
            textAnchor="middle"
            pointerEvents="none"
            style={{
              fontSize: '10px',
              fontWeight: 800,
              fontFamily: 'Nunito, sans-serif',
              fill: hoveredZone?.id === zone.id ? '#F96E2A' : 'rgba(255,255,255,0.65)',
              transition: 'fill 0.2s ease',
              letterSpacing: '0.5px',
              textTransform: 'uppercase',
            }}
          >
            {zone.label}
          </text>
        ))}

        {/* ETA mini-labels under zone names */}
        {SERVICE_ZONES.map(zone => (
          <text
            key={`eta-${zone.id}`}
            x={zone.centroid.x}
            y={zone.centroid.y + 13}
            textAnchor="middle"
            pointerEvents="none"
            style={{
              fontSize: '8px',
              fontWeight: 600,
              fontFamily: 'Inter, sans-serif',
              fill: 'rgba(255,255,255,0.35)',
              transition: 'fill 0.2s ease',
            }}
          >
            {zone.eta}
          </text>
        ))}
      </svg>

      {/* HTML tooltip overlay */}
      <AnimatePresence>
        {hoveredZone && (
          <ZoneTooltip key={hoveredZone.id} zone={hoveredZone} svgPos={svgPos} svgRef={svgRef} />
        )}
      </AnimatePresence>

      {/* Legend */}
      <div className="absolute bottom-4 left-4 flex items-center gap-2 bg-navy-dark/80 backdrop-blur-sm border border-white/10 rounded-xl px-3 py-2">
        <span className="w-2 h-2 rounded-full bg-orange animate-ping-slow flex-shrink-0" />
        <span className="text-white/70 text-xs font-medium">Hover a zone for ETA</span>
      </div>
    </div>
  )
}
