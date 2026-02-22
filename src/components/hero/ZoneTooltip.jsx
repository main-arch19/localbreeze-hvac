import { motion } from 'framer-motion'

export function ZoneTooltip({ zone, svgPos, svgRef }) {
  if (!svgRef.current) return null

  const rect    = svgRef.current.getBoundingClientRect()
  const scaleX  = rect.width  / 760
  const scaleY  = rect.height / 460

  const left = `${((svgPos.x * scaleX) / rect.width) * 100}%`
  const top  = `${((svgPos.y * scaleY) / rect.height) * 100}%`

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.88, y: 8 }}
      animate={{ opacity: 1, scale: 1,    y: 0 }}
      exit={{    opacity: 0, scale: 0.88, y: 8 }}
      transition={{ duration: 0.15, ease: 'easeOut' }}
      className="absolute z-30 pointer-events-none"
      style={{ left, top, transform: 'translate(-50%, -110%)' }}
    >
      <div className="bg-navy-dark/95 border border-orange/30 backdrop-blur-sm rounded-2xl px-4 py-3 shadow-card-lg min-w-[170px]">
        <p className="font-display font-extrabold text-white text-sm">{zone.label}</p>
        <p className="font-display font-bold text-orange text-xl leading-tight mt-0.5">{zone.eta}</p>
        <p className="text-sky-breeze text-xs mt-1">{zone.techCount} techs serving this area</p>
        {zone.activeJobs > 0 && (
          <div className="flex items-center gap-1.5 mt-2 pt-2 border-t border-white/10">
            <span className="w-2 h-2 rounded-full bg-sage animate-pulse-slow flex-shrink-0" />
            <span className="text-sage text-xs font-semibold">{zone.activeJobs} active jobs nearby</span>
          </div>
        )}
      </div>
    </motion.div>
  )
}
