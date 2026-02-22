import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import clsx from 'clsx'
import { useScrollProgress } from '../../hooks/useScrollProgress'
import { CTAButton } from '../shared/CTAButton'

const NAV_LINKS = [
  { label: 'Services',      href: '#services' },
  { label: 'Neighborhoods', href: '#map' },
  { label: 'Reviews',       href: '#reviews' },
  { label: 'Our Team',      href: '#team' },
]

function Logo({ dark }) {
  return (
    <a href="#" className="flex items-center gap-2 group">
      <div className={clsx(
        'w-9 h-9 rounded-xl flex items-center justify-center transition-colors',
        dark ? 'bg-orange' : 'bg-orange'
      )}>
        <svg viewBox="0 0 32 32" className="w-5 h-5 fill-white">
          <path d="M16 3L3 14h3v14h7v-8h6v8h7V14h3L16 3z"/>
          <circle cx="16" cy="10" r="2" className="fill-orange-light opacity-80"/>
        </svg>
      </div>
      <div>
        <span className={clsx('font-display font-black text-lg leading-none block', dark ? 'text-white' : 'text-white')}>
          LocalBreeze
        </span>
        <span className={clsx('text-xs font-medium leading-none', dark ? 'text-sky-breeze' : 'text-orange-light')}>
          HVAC
        </span>
      </div>
    </a>
  )
}

export function Navbar() {
  const scrolled = useScrollProgress(80)
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className={clsx(
      'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
      scrolled
        ? 'bg-navy/95 backdrop-blur-md shadow-card-lg py-3'
        : 'bg-transparent py-5'
    )}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        <Logo dark={scrolled} />

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map(link => (
            <a
              key={link.label}
              href={link.href}
              className="text-white/80 hover:text-white font-display font-semibold text-sm transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <a href="tel:+15125550142" className="flex items-center gap-1.5 text-white/80 hover:text-white transition-colors text-sm font-medium">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
            (512) 555-0142
          </a>
          <CTAButton href="#contact" variant="primary" className="text-sm px-4 py-2">
            Get a Quote
          </CTAButton>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden text-white p-2"
          onClick={() => setMobileOpen(o => !o)}
          aria-label="Toggle navigation"
        >
          <div className="w-6 flex flex-col gap-1.5">
            <span className={clsx('block h-0.5 bg-white transition-all', mobileOpen && 'rotate-45 translate-y-2')} />
            <span className={clsx('block h-0.5 bg-white transition-all', mobileOpen && 'opacity-0')} />
            <span className={clsx('block h-0.5 bg-white transition-all', mobileOpen && '-rotate-45 -translate-y-2')} />
          </div>
        </button>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden overflow-hidden bg-navy/98 backdrop-blur-md border-t border-white/10"
          >
            <div className="px-4 py-4 flex flex-col gap-3">
              {NAV_LINKS.map(link => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-white font-display font-semibold text-base py-2 border-b border-white/10"
                >
                  {link.label}
                </a>
              ))}
              <a href="tel:+15125550142" className="text-sky-breeze font-medium py-2">
                📞 (512) 555-0142
              </a>
              <CTAButton href="#contact" variant="primary" className="w-full justify-center mt-2">
                Get a Free Quote
              </CTAButton>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
