import { motion } from 'framer-motion'

export function ZonePolygon({ zone, isHovered, onHover, onLeave }) {
  return (
    <motion.polygon
      points={zone.points}
      animate={{
        fillOpacity:   isHovered ? 0.5 : 0.08,
        strokeOpacity: isHovered ? 1   : 0.35,
        strokeWidth:   isHovered ? 2   : 1,
      }}
      style={{
        fill:         '#F96E2A',
        stroke:       isHovered ? '#F96E2A' : 'rgba(255,255,255,0.5)',
        filter:       isHovered ? 'drop-shadow(0 0 10px rgba(249,110,42,0.55))' : 'none',
        cursor:       'pointer',
        transition:   'filter 0.2s ease',
      }}
      transition={{ duration: 0.18, ease: 'easeOut' }}
      onMouseEnter={(e) => onHover(zone, e)}
      onMouseLeave={onLeave}
      onTouchStart={(e) => onHover(zone, e)}
    />
  )
}
