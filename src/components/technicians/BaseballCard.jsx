import { useState } from 'react'
import { motion } from 'framer-motion'

function CardFront({ tech }) {
  return (
    <div
      className="w-full h-full rounded-2xl overflow-hidden flex flex-col"
      style={{ background: `linear-gradient(160deg, ${tech.bgColor} 0%, #0F1A2E 100%)` }}
    >
      {/* Top stripe */}
      <div className="h-2 w-full" style={{ backgroundColor: tech.accentColor }} />

      {/* Header: number badge */}
      <div className="relative px-5 pt-4 pb-2">
        <span className="absolute top-3 right-4 font-display font-black text-5xl leading-none"
          style={{ color: `${tech.accentColor}25`, WebkitTextStroke: `1px ${tech.accentColor}50` }}>
          #{tech.number}
        </span>
        <span className="text-xs font-display font-black tracking-widest uppercase"
          style={{ color: tech.accentColor }}>
          LocalBreeze HVAC
        </span>
      </div>

      {/* Avatar circle */}
      <div className="flex justify-center px-5 py-3 flex-1 items-center">
        <div
          className="w-20 h-20 rounded-full flex items-center justify-center font-display font-black text-white text-3xl border-4 shadow-orange"
          style={{ backgroundColor: tech.accentColor, borderColor: `${tech.accentColor}50` }}
        >
          {tech.initials}
        </div>
      </div>

      {/* Name + info */}
      <div className="px-5 pb-4 space-y-1">
        <p className="font-display font-black text-white text-lg leading-tight">{tech.name}</p>
        <p className="font-medium text-xs" style={{ color: tech.accentColor }}>{tech.role}</p>
        <div className="flex items-center gap-2 pt-1">
          <span className="text-white/50 text-xs">📍 {tech.neighborhood}</span>
          <span className="w-1 h-1 rounded-full bg-white/20" />
          <span className="text-white/50 text-xs">{tech.yearsExp} yrs exp</span>
        </div>
        <div className="flex gap-1 pt-1 flex-wrap">
          {tech.certifications.slice(0, 2).map(cert => (
            <span key={cert} className="text-xs font-bold px-2 py-0.5 rounded-full"
              style={{ backgroundColor: `${tech.accentColor}20`, color: tech.accentColor }}>
              {cert}
            </span>
          ))}
        </div>
        <p className="text-white/30 text-xs font-medium mt-2">Hover to flip →</p>
      </div>

      {/* Bottom stripe */}
      <div className="h-1.5 w-full" style={{ backgroundColor: tech.accentColor }} />
    </div>
  )
}

function CardBack({ tech }) {
  return (
    <div
      className="w-full h-full rounded-2xl overflow-hidden flex flex-col p-5 gap-3"
      style={{ background: 'linear-gradient(160deg, #F5EAD7 0%, #FDF6EC 100%)' }}
    >
      {/* Top stripe */}
      <div className="h-2 w-full absolute top-0 left-0 right-0 rounded-t-2xl" style={{ backgroundColor: '#F96E2A' }} />

      <div className="pt-2">
        <p className="font-display font-black text-navy text-base leading-tight">{tech.name}</p>
        <p className="text-orange font-bold text-xs">{tech.specialty}</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-2">
        {[
          { label: 'Experience', value: `${tech.yearsExp} years` },
          { label: 'Neighborhood', value: tech.neighborhood },
          { label: 'Reviews', value: `${tech.reviewCount}+` },
          { label: 'Rating', value: '⭐ 5.0' },
        ].map(s => (
          <div key={s.label} className="bg-navy/5 rounded-xl px-2.5 py-2">
            <div className="text-navy/40 text-xs">{s.label}</div>
            <div className="font-display font-bold text-navy text-sm">{s.value}</div>
          </div>
        ))}
      </div>

      {/* Fun fact speech bubble */}
      <div className="bg-white rounded-2xl px-3 py-2.5 relative border border-navy/5 shadow-card flex-1">
        <span className="text-orange font-display font-black text-xs uppercase tracking-wide">Fun Fact</span>
        <p className="text-navy/70 text-xs leading-relaxed mt-1 line-clamp-3">{tech.funFact}</p>
      </div>

      {/* Book CTA */}
      <a
        href="#contact"
        className="block w-full text-center bg-orange text-white font-display font-bold text-sm rounded-xl py-2.5 hover:bg-orange-dark transition-colors"
      >
        Book with {tech.name.split(' ')[0]} →
      </a>
    </div>
  )
}

export function BaseballCard({ tech }) {
  const [flipped, setFlipped] = useState(false)

  return (
    <div
      className="w-full cursor-pointer"
      style={{ perspective: '1000px', height: '340px' }}
      onMouseEnter={() => setFlipped(true)}
      onMouseLeave={() => setFlipped(false)}
      onClick={() => setFlipped(f => !f)}
    >
      <motion.div
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ duration: 0.55, ease: [0.4, 0, 0.2, 1] }}
        style={{
          transformStyle: 'preserve-3d',
          position: 'relative',
          width: '100%',
          height: '100%',
        }}
      >
        {/* Front face */}
        <div style={{ backfaceVisibility: 'hidden', position: 'absolute', inset: 0 }}>
          <CardFront tech={tech} />
        </div>

        {/* Back face */}
        <div style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)', position: 'absolute', inset: 0 }}>
          <CardBack tech={tech} />
        </div>
      </motion.div>
    </div>
  )
}
