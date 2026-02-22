import { SectionWrapper } from '../shared/SectionWrapper'
import { ScrollReveal } from '../shared/ScrollReveal'
import { BaseballCard } from './BaseballCard'
import { TECHNICIANS } from '../../data/technicians'
import { CTAButton } from '../shared/CTAButton'

export function TechnicianRoster() {
  return (
    <section id="team" style={{ background: 'linear-gradient(160deg, #1B2B4B 0%, #0F1A2E 100%)' }} className="py-24">
      <SectionWrapper>
        <ScrollReveal>
          <div className="text-center mb-12">
            <span className="inline-flex items-center gap-2 bg-orange/20 text-orange font-display font-bold text-xs tracking-widest px-3 py-1.5 rounded-full mb-4">
              👷 MEET THE TEAM
            </span>
            <h2 className="font-display font-black text-white text-4xl mt-2 mb-3">
              Your Neighbors. Your Technicians.
            </h2>
            <p className="text-sky-breeze text-lg max-w-xl mx-auto">
              These aren't just techs — they live in your neighborhood. You've probably seen their trucks on your street.
            </p>
            <p className="text-white/40 text-sm mt-3 md:hidden">Tap a card to flip it</p>
            <p className="text-white/40 text-sm mt-3 hidden md:block">Hover a card to flip it</p>
          </div>
        </ScrollReveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
          {TECHNICIANS.map((tech, i) => (
            <ScrollReveal key={tech.id} delay={i * 0.08}>
              <BaseballCard tech={tech} />
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={0.2}>
          <div className="mt-12 text-center">
            <div className="inline-flex items-center gap-6 bg-white/5 border border-white/10 rounded-2xl px-6 py-4">
              <div>
                <div className="font-display font-black text-white text-2xl">1,452</div>
                <div className="text-white/50 text-xs">Combined reviews</div>
              </div>
              <div className="w-px h-8 bg-white/20" />
              <div>
                <div className="font-display font-black text-orange text-2xl">4.9 ★</div>
                <div className="text-white/50 text-xs">Team average</div>
              </div>
              <div className="w-px h-8 bg-white/20" />
              <div>
                <div className="font-display font-black text-white text-2xl">47 yrs</div>
                <div className="text-white/50 text-xs">Combined experience</div>
              </div>
            </div>
            <div className="mt-6">
              <CTAButton href="#contact" variant="primary" className="text-base px-8 py-3.5">
                Book Any Technician
              </CTAButton>
            </div>
          </div>
        </ScrollReveal>
      </SectionWrapper>
    </section>
  )
}
