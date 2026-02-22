import { LiveTruckMap } from '../trucks/LiveTruckMap'
import { SectionWrapper } from '../shared/SectionWrapper'
import { CTAButton } from '../shared/CTAButton'

const SERVICES = [
  'AC Repair & Installation',
  'Heating & Furnace',
  'Heat Pump Systems',
  'Ductless Mini-Splits',
  'Indoor Air Quality',
  'Energy Audits',
  'Emergency Service',
  'Annual Maintenance',
]

const NEIGHBORHOODS = ['Eastside', 'Northgate', 'Midtown', 'Riverside', 'South Park', 'Downtown', 'North Loop', 'Hyde Park']

export function Footer() {
  return (
    <footer style={{ background: 'linear-gradient(180deg, #0F1A2E 0%, #060A12 100%)' }} className="pt-16 pb-8">
      <SectionWrapper>
        {/* CTA Banner */}
        <div className="rounded-3xl bg-orange p-8 md:p-10 mb-14 flex flex-col md:flex-row items-center justify-between gap-6 shadow-orange-lg">
          <div>
            <h3 className="font-display font-black text-white text-3xl leading-tight">
              Ready to call your neighbors?
            </h3>
            <p className="text-orange-light text-lg mt-1 opacity-90">
              We pick up. We show up. Same day.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 flex-shrink-0">
            <CTAButton
              href="tel:+15125550142"
              className="bg-white !text-orange hover:bg-cream font-display font-black text-base px-6 py-3.5 rounded-full"
            >
              📞 (512) 555-0142
            </CTAButton>
            <CTAButton href="#contact" variant="ghost" className="border-white/50 text-white text-base px-6 py-3.5">
              Book Online
            </CTAButton>
          </div>
        </div>

        {/* Main footer grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 mb-14">
          {/* Brand column */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-xl bg-orange flex items-center justify-center">
                <svg viewBox="0 0 32 32" className="w-5 h-5 fill-white">
                  <path d="M16 3L3 14h3v14h7v-8h6v8h7V14h3L16 3z"/>
                </svg>
              </div>
              <div>
                <span className="font-display font-black text-white text-lg leading-none block">LocalBreeze</span>
                <span className="text-orange text-xs font-medium">HVAC</span>
              </div>
            </div>
            <p className="text-white/50 text-sm leading-relaxed mb-4">
              We're Your Neighbors. Fast, friendly HVAC service from people who live in your community and care about it.
            </p>
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2 text-white/60">
                <span>📍</span> <span>Austin, TX — All Neighborhoods</span>
              </div>
              <div className="flex items-center gap-2 text-white/60">
                <span>⏰</span> <span>24/7 Emergency Service</span>
              </div>
              <div className="flex items-center gap-2 text-white/60">
                <span>🏅</span> <span>NATE Certified · EPA 608 Licensed</span>
              </div>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-display font-black text-white text-sm uppercase tracking-wider mb-4">Services</h4>
            <ul className="space-y-2">
              {SERVICES.map(s => (
                <li key={s}>
                  <a href="#services" className="text-white/50 hover:text-orange text-sm transition-colors">
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Neighborhoods */}
          <div>
            <h4 className="font-display font-black text-white text-sm uppercase tracking-wider mb-4">Neighborhoods</h4>
            <ul className="space-y-2">
              {NEIGHBORHOODS.map(n => (
                <li key={n}>
                  <a href="#map" className="text-white/50 hover:text-orange text-sm transition-colors">
                    📍 {n}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display font-black text-white text-sm uppercase tracking-wider mb-4">Contact Us</h4>
            <div className="space-y-3 text-sm text-white/60">
              <div>
                <p className="text-white font-display font-bold">(512) 555-0142</p>
                <p>Call or text anytime</p>
              </div>
              <div>
                <p className="text-white font-display font-bold">hello@localbreezehvac.com</p>
                <p>Respond within 1 hour</p>
              </div>
              <div>
                <p className="text-white font-display font-bold">Mon–Sun: 7am–9pm</p>
                <p>Emergency: 24/7</p>
              </div>
            </div>
          </div>
        </div>

        {/* Live Truck Map section */}
        <div className="bg-white/5 border border-white/10 rounded-3xl p-6 mb-10">
          <div className="mb-4">
            <h4 className="font-display font-black text-white text-xl">Live: Trucks in Your Area</h4>
            <p className="text-white/50 text-sm mt-1">Real-time anonymized locations — see how close we are right now.</p>
          </div>
          <LiveTruckMap />
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-white/10">
          <p className="text-white/30 text-sm">
            © {new Date().getFullYear()} LocalBreeze HVAC. Locally owned & operated in Austin, TX.
          </p>
          <div className="flex gap-5 text-white/30 text-sm">
            <a href="#" className="hover:text-white/60 transition-colors">Privacy</a>
            <a href="#" className="hover:text-white/60 transition-colors">Terms</a>
            <a href="#" className="hover:text-white/60 transition-colors">Sitemap</a>
          </div>
        </div>
      </SectionWrapper>
    </footer>
  )
}
