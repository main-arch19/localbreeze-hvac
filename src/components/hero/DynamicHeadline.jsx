import { motion, AnimatePresence } from 'framer-motion'
import { getHeroContent } from '../../utils/weatherLogic'
import { CTAButton } from '../shared/CTAButton'

export function DynamicHeadline({ weather, loading }) {
  const content = getHeroContent(loading ? null : weather)

  return (
    <div className="flex flex-col gap-6">
      {/* Top tag */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="flex items-center gap-2"
      >
        <span className="w-8 h-px bg-orange" />
        <span className="text-orange font-display font-bold text-xs tracking-widest uppercase">
          Serving Your Neighborhood Since 2019
        </span>
      </motion.div>

      {/* Urgency badge */}
      <AnimatePresence>
        {content.badge && (
          <motion.div
            key={content.badge}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="self-start inline-flex items-center gap-2 bg-orange/20 border border-orange/40 text-orange font-display font-black text-xs tracking-widest px-3 py-1.5 rounded-full"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-orange animate-pulse" />
            {content.badge}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main headline — crossfades when weather changes */}
      <AnimatePresence mode="wait">
        <motion.h1
          key={content.headline}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.45, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="font-display font-black text-white leading-tight"
          style={{ fontSize: 'clamp(2rem, 4.5vw, 3.5rem)' }}
        >
          {content.headline}
        </motion.h1>
      </AnimatePresence>

      {/* Sub-headline */}
      <AnimatePresence mode="wait">
        <motion.p
          key={content.sub}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3, delay: 0.1 }}
          className="text-sky-breeze text-lg leading-relaxed max-w-xl"
        >
          {content.sub}
        </motion.p>
      </AnimatePresence>

      {/* Weather live indicator */}
      {weather && !loading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="flex items-center gap-2 text-white/50 text-sm"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-sage animate-pulse" />
          <span>Live weather: {Math.round(weather.tempF)}°F · {weather.condition}</span>
        </motion.div>
      )}

      {/* CTAs */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.35 }}
        className="flex flex-wrap gap-3 pt-2"
      >
        <CTAButton href="tel:+15125550142" variant="primary" className="text-base px-7 py-3.5">
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
          </svg>
          Call Now — We Answer 24/7
        </CTAButton>
        <CTAButton href="#contact" variant="ghost" className="text-base px-6 py-3.5">
          Get a Free Quote
        </CTAButton>
      </motion.div>

      {/* Trust badges */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7 }}
        className="flex flex-wrap gap-4 pt-1"
      >
        {[
          { icon: '⚡', text: 'Same-Day Service' },
          { icon: '🏅', text: 'NATE Certified' },
          { icon: '💯', text: '4.9★ on Google' },
        ].map(badge => (
          <span key={badge.text} className="flex items-center gap-1.5 text-white/60 text-sm">
            <span>{badge.icon}</span>
            <span>{badge.text}</span>
          </span>
        ))}
      </motion.div>
    </div>
  )
}
