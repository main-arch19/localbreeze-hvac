import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { getSystemLoad } from '../../utils/weatherLogic'
import { WeatherIcon } from './WeatherIcon'
import { SectionWrapper } from '../shared/SectionWrapper'
import { ScrollReveal } from '../shared/ScrollReveal'
import { CTAButton } from '../shared/CTAButton'

function SystemLoadBar({ load, inView }) {
  return (
    <div className="space-y-2">
      <div className="flex justify-between items-center">
        <span className="font-display font-bold text-navy text-sm">System Strain Level</span>
        <span className="font-display font-black text-orange text-lg">{load}%</span>
      </div>
      <div className="h-3 bg-navy/10 rounded-full overflow-hidden">
        <motion.div
          className="h-full rounded-full"
          style={{
            background: load > 75
              ? 'linear-gradient(90deg, #F96E2A, #D45210)'
              : load > 45
              ? 'linear-gradient(90deg, #F96E2A, #FFAD6F)'
              : 'linear-gradient(90deg, #3EAD72, #5BAECB)',
          }}
          initial={{ width: 0 }}
          animate={inView ? { width: `${load}%` } : { width: 0 }}
          transition={{ duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.3 }}
        />
      </div>
      <div className="flex justify-between text-xs text-navy/40 font-medium">
        <span>Easy</span>
        <span>Moderate</span>
        <span>Critical</span>
      </div>
    </div>
  )
}

export function WeatherWidget({ weather, loading }) {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 })
  const { load, message } = getSystemLoad(loading ? null : weather)

  const conditionLabels = {
    clear:   'Clear & Sunny',
    cloudy:  'Partly Cloudy',
    fog:     'Foggy',
    rain:    'Rainy',
    snow:    'Snowing',
    showers: 'Showers',
    storm:   'Thunderstorm',
  }

  return (
    <section id="weather" className="py-20" style={{ background: 'linear-gradient(180deg, #FDF6EC 0%, #FFF9F5 100%)' }}>
      <SectionWrapper>
        <ScrollReveal>
          <div className="text-center mb-12">
            <span className="inline-flex items-center gap-2 bg-orange/10 text-orange font-display font-bold text-xs tracking-widest px-3 py-1.5 rounded-full mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-orange animate-pulse" />
              LIVE WEATHER IMPACT
            </span>
            <h2 className="font-display font-black text-navy text-4xl mt-2">
              What Today's Weather Means<br />for Your HVAC System
            </h2>
          </div>
        </ScrollReveal>

        <div ref={ref} className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {/* Left: current conditions */}
          <ScrollReveal delay={0.1}>
            <div className="bg-navy rounded-3xl p-8 text-white shadow-card-lg">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <p className="text-sky-breeze text-sm font-medium mb-1">Current Conditions</p>
                  <div className="font-display font-black text-6xl text-white">
                    {loading ? '—' : `${Math.round(weather?.tempF ?? 0)}°`}
                  </div>
                  <div className="text-sky-breeze font-medium mt-1">
                    {loading ? 'Loading...' : conditionLabels[weather?.condition] ?? 'Clear'}
                  </div>
                </div>
                <div className="opacity-90">
                  <WeatherIcon condition={loading ? 'cloudy' : (weather?.condition ?? 'clear')} size={72} />
                </div>
              </div>

              {weather && !loading && (
                <div className="grid grid-cols-3 gap-3 pt-4 border-t border-white/10">
                  <div className="text-center">
                    <div className="font-display font-bold text-xl text-orange">{Math.round(weather.feelsLike)}°</div>
                    <div className="text-white/50 text-xs mt-0.5">Feels like</div>
                  </div>
                  <div className="text-center border-x border-white/10">
                    <div className="font-display font-bold text-xl text-orange">{weather.humidity}%</div>
                    <div className="text-white/50 text-xs mt-0.5">Humidity</div>
                  </div>
                  <div className="text-center">
                    <div className="font-display font-bold text-xl text-orange">{Math.round(weather.windMph)}</div>
                    <div className="text-white/50 text-xs mt-0.5">Wind mph</div>
                  </div>
                </div>
              )}

              <p className="text-sky-light text-xs mt-4 text-center opacity-60">
                📍 Your location · Updated live via Open-Meteo
              </p>
            </div>
          </ScrollReveal>

          {/* Right: system impact */}
          <ScrollReveal delay={0.2}>
            <div className="bg-white rounded-3xl p-8 shadow-card border border-navy/5 flex flex-col gap-6">
              <div>
                <p className="text-orange font-display font-bold text-sm mb-1 tracking-wide">HVAC IMPACT ANALYSIS</p>
                <p className="text-navy font-display font-black text-xl leading-tight">
                  How today's weather affects your system
                </p>
              </div>

              <SystemLoadBar load={load} inView={inView} />

              <p className="text-navy/70 text-sm leading-relaxed bg-cream rounded-2xl px-4 py-3">
                {message}
              </p>

              <div className="space-y-2">
                {[
                  'Filter check recommended every 60 days',
                  'Annual tune-ups extend system life 3–5 years',
                  'Dirty coils reduce efficiency by up to 30%',
                ].map(tip => (
                  <div key={tip} className="flex items-start gap-2 text-sm text-navy/60">
                    <svg className="w-4 h-4 text-sage flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    {tip}
                  </div>
                ))}
              </div>

              <CTAButton href="#contact" variant="primary" className="self-start">
                Schedule a Tune-Up
              </CTAButton>
            </div>
          </ScrollReveal>
        </div>
      </SectionWrapper>
    </section>
  )
}
