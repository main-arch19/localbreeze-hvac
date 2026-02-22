import { useWeather } from './hooks/useWeather'
import { Navbar } from './components/layout/Navbar'
import { Footer } from './components/layout/Footer'
import { HeroSection } from './components/hero/HeroSection'
import { WeatherWidget } from './components/weather/WeatherWidget'
import { ReviewsWall } from './components/reviews/ReviewsWall'
import { TechnicianRoster } from './components/technicians/TechnicianRoster'

// Contact section placeholder
function ContactSection() {
  return (
    <section id="contact" className="py-24 bg-cream-warm">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center">
        <span className="inline-flex items-center gap-2 bg-orange/10 text-orange font-display font-bold text-xs tracking-widest px-3 py-1.5 rounded-full mb-4">
          📞 GET IN TOUCH
        </span>
        <h2 className="font-display font-black text-navy text-4xl mb-4">
          Ready to Breathe Easy?
        </h2>
        <p className="text-navy/60 text-lg mb-8">
          Call us directly, or fill out the form and we'll get back to you within the hour.
        </p>

        <div className="bg-white rounded-3xl p-8 shadow-card-lg text-left space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-navy font-display font-bold text-sm mb-1.5">Your Name</label>
              <input type="text" placeholder="Jane Smith" className="w-full border border-navy/15 rounded-xl px-4 py-3 text-navy font-medium focus:outline-none focus:ring-2 focus:ring-orange/40 bg-white" />
            </div>
            <div>
              <label className="block text-navy font-display font-bold text-sm mb-1.5">Phone Number</label>
              <input type="tel" placeholder="(512) 555-0000" className="w-full border border-navy/15 rounded-xl px-4 py-3 text-navy font-medium focus:outline-none focus:ring-2 focus:ring-orange/40 bg-white" />
            </div>
          </div>
          <div>
            <label className="block text-navy font-display font-bold text-sm mb-1.5">Your Neighborhood</label>
            <select className="w-full border border-navy/15 rounded-xl px-4 py-3 text-navy font-medium focus:outline-none focus:ring-2 focus:ring-orange/40 bg-white">
              <option value="">Select your neighborhood...</option>
              {['Eastside', 'Northgate', 'Midtown', 'Riverside', 'South Park', 'Other'].map(n => (
                <option key={n} value={n}>{n}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-navy font-display font-bold text-sm mb-1.5">What's going on?</label>
            <textarea rows={3} placeholder="My AC stopped working, it's making a weird noise, need a tune-up..." className="w-full border border-navy/15 rounded-xl px-4 py-3 text-navy font-medium focus:outline-none focus:ring-2 focus:ring-orange/40 bg-white resize-none" />
          </div>
          <button className="w-full bg-orange text-white font-display font-black text-lg rounded-2xl py-4 hover:bg-orange-dark transition-colors shadow-orange hover:shadow-orange-lg">
            Send My Request — We'll Call Within the Hour
          </button>
          <p className="text-navy/40 text-xs text-center">
            Or call us directly at <a href="tel:+15125550142" className="text-orange font-bold">(512) 555-0142</a> — we answer 24/7.
          </p>
        </div>
      </div>
    </section>
  )
}

export default function App() {
  const { weather, loading } = useWeather()

  return (
    <div className="font-body antialiased">
      <Navbar />

      <main>
        <HeroSection weather={weather} loading={loading} />
        <WeatherWidget weather={weather} loading={loading} />
        <ReviewsWall />
        <TechnicianRoster />
        <ContactSection />
      </main>

      <Footer />
    </div>
  )
}
