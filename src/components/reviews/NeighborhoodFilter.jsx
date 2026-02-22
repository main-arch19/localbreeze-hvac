import clsx from 'clsx'
import { motion } from 'framer-motion'
import { NEIGHBORHOODS } from '../../utils/reviewFilters'

export function NeighborhoodFilter({ active, onChange }) {
  return (
    <div className="flex flex-wrap gap-2" role="group" aria-label="Filter reviews by neighborhood">
      {NEIGHBORHOODS.map(n => {
        const isActive = n === active
        return (
          <button
            key={n}
            onClick={() => onChange(n)}
            className={clsx(
              'relative font-display font-bold text-sm px-4 py-2 rounded-full transition-all duration-200',
              isActive
                ? 'text-white'
                : 'text-navy/60 hover:text-navy bg-navy/5 hover:bg-navy/10'
            )}
          >
            {isActive && (
              <motion.span
                layoutId="filter-pill"
                className="absolute inset-0 bg-navy rounded-full"
                style={{ zIndex: -1 }}
                transition={{ type: 'spring', stiffness: 400, damping: 30 }}
              />
            )}
            {n}
          </button>
        )
      })}
    </div>
  )
}
