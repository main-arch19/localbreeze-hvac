import { SectionWrapper } from '../shared/SectionWrapper'
import { DynamicHeadline } from './DynamicHeadline'
import { CityMapSVG } from './CityMapSVG'

export function HeroSection({ weather, loading }) {
  return (
    <section
      id="map"
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #0F1A2E 0%, #1B2B4B 55%, #2D4270 100%)' }}
    >
      {/* Background decorative circles */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-orange/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-sky-breeze/5 blur-3xl pointer-events-none" />

      {/* Subtle grid pattern overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-5"
        style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.15) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      <SectionWrapper className="w-full py-28 lg:py-36">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: headline */}
          <div>
            <DynamicHeadline weather={weather} loading={loading} />
          </div>

          {/* Right: interactive city map */}
          <div className="relative">
            <CityMapSVG />
          </div>
        </div>

        {/* Stats row */}
        <div className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-6 pt-8 border-t border-white/10">
          {[
            { value: '7',    label: 'Trucks Active Now',       sub: 'in your area' },
            { value: '18',   label: 'Min Avg Response',        sub: 'Midtown & Downtown' },
            { value: '4.9★', label: 'Google Rating',           sub: 'from 1,400+ reviews' },
            { value: '2019', label: 'Serving Austin Since',    sub: 'locally owned & operated' },
          ].map(stat => (
            <div key={stat.label} className="text-center">
              <div className="font-display font-black text-3xl text-orange">{stat.value}</div>
              <div className="font-display font-bold text-white text-sm mt-0.5">{stat.label}</div>
              <div className="text-white/40 text-xs mt-0.5">{stat.sub}</div>
            </div>
          ))}
        </div>
      </SectionWrapper>
    </section>
  )
}
