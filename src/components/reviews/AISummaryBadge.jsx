import { motion, AnimatePresence } from 'framer-motion'
import { getNeighborhoodSummary } from '../../utils/reviewFilters'
import { REVIEWS } from '../../data/reviews'

export function AISummaryBadge({ neighborhood }) {
  const summary = getNeighborhoodSummary(REVIEWS, neighborhood)

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={neighborhood}
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 8 }}
        transition={{ duration: 0.25 }}
        className="inline-flex items-start gap-3 bg-navy rounded-2xl px-5 py-3.5 shadow-card max-w-lg"
      >
        <div className="w-8 h-8 rounded-xl bg-orange/20 flex items-center justify-center flex-shrink-0 mt-0.5">
          <svg className="w-4 h-4 text-orange" viewBox="0 0 20 20" fill="currentColor">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        </div>
        <div>
          <div className="flex items-center gap-2 mb-0.5">
            <span className="text-orange font-display font-black text-xs tracking-wider uppercase">AI Neighborhood Summary</span>
            <span className="bg-orange/20 text-orange text-xs font-bold px-1.5 py-0.5 rounded-md">✨ Live</span>
          </div>
          <p className="text-white font-display font-bold text-sm leading-snug">{summary}</p>
        </div>
      </motion.div>
    </AnimatePresence>
  )
}
