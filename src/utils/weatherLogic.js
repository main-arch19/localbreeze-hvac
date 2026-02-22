// WMO Weather Code decoder
// Reference: https://open-meteo.com/en/docs
export function decodeWMO(code) {
  if (code === 0)        return 'clear'
  if (code <= 3)         return 'cloudy'
  if (code <= 48)        return 'fog'
  if (code <= 67)        return 'rain'
  if (code <= 77)        return 'snow'
  if (code <= 82)        return 'showers'
  if (code >= 95)        return 'storm'
  return 'clear'
}

export function getHeroContent(weather) {
  if (!weather) {
    return {
      headline: "We're Your Neighbors. Fast, Friendly HVAC — Every Time.",
      sub: "Serving your neighborhood since 2019. Same-day service, honest pricing.",
      urgency: false,
      badge: null,
      emoji: '🏠',
    }
  }

  const { tempF, condition } = weather
  const temp = Math.round(tempF)

  if (tempF >= 95) return {
    headline: "Your AC needs you right now. We're 8 minutes away.",
    sub: `It's ${temp}° out there and rising. Our trucks are already in your neighborhood.`,
    urgency: true,
    badge: 'HIGH DEMAND TODAY',
    emoji: '🌡️',
  }

  if (tempF >= 85) return {
    headline: `${temp}° and your AC is working overtime. We can help.`,
    sub: "Book a same-day tune-up before your system gives out. We're close.",
    urgency: true,
    badge: 'HEAT ADVISORY',
    emoji: '☀️',
  }

  if (tempF >= 72) return {
    headline: "Warm day ahead. Is your AC ready for it?",
    sub: `It's ${temp}° right now — a great time for a quick tune-up before summer peaks.`,
    urgency: false,
    badge: null,
    emoji: '🌤️',
  }

  if (condition === 'storm') return {
    headline: "Storm knocked out your system? We're already on the road.",
    sub: "Emergency HVAC response — we dispatch the moment you call. No wait, no runaround.",
    urgency: true,
    badge: 'STORM RESPONSE',
    emoji: '⛈️',
  }

  if (condition === 'rain' || condition === 'showers') return {
    headline: "Rainy days are rough on HVAC systems. We've got you covered.",
    sub: "Humidity spikes stress your coils and drain lines. Call before it becomes a flood.",
    urgency: false,
    badge: null,
    emoji: '🌧️',
  }

  if (tempF < 28) return {
    headline: "Pipes freeze fast. Furnaces work harder. We're on it.",
    sub: `${temp}° right now — our heating team is standing by 24/7. Don't wait.`,
    urgency: true,
    badge: 'WINTER ALERT',
    emoji: '🌨️',
  }

  if (tempF < 50) return {
    headline: "Keep the cold outside. We'll keep you warm.",
    sub: "Heating check-ups and emergency furnace repairs — same day, your neighborhood.",
    urgency: false,
    badge: null,
    emoji: '❄️',
  }

  if (tempF < 65) return {
    headline: "Perfect weather for a system check-up.",
    sub: "Mild days are the best time to service your HVAC before the next extreme hits.",
    urgency: false,
    badge: null,
    emoji: '🌥️',
  }

  return {
    headline: "We're Your Neighbors. Fast, Friendly HVAC — Every Time.",
    sub: "Serving your neighborhood since 2019. Same-day service, honest pricing.",
    urgency: false,
    badge: null,
    emoji: '🏡',
  }
}

export function getSystemLoad(weather) {
  if (!weather) return { load: 20, message: 'Check your system before the next extreme weather hits.' }

  const { tempF, condition } = weather

  if (tempF >= 95) return { load: 95, message: `At ${Math.round(tempF)}°F, your AC runs at near-maximum capacity. A clogged filter can cause total shutdown.` }
  if (tempF >= 85) return { load: 75, message: `At ${Math.round(tempF)}°F your system works 40% harder than normal. Regular maintenance extends its life 3–5 years.` }
  if (tempF >= 72) return { load: 55, message: 'Moderate cooling load. Great time for a tune-up before the real heat hits.' }
  if (condition === 'storm') return { load: 80, message: 'Storm conditions can cause power surges that fry HVAC control boards. Surge protectors help.' }
  if (condition === 'rain' || condition === 'showers') return { load: 45, message: 'Rain raises humidity. Your AC works harder to dehumidify — drain lines clog fast in wet weather.' }
  if (tempF < 28) return { load: 90, message: `At ${Math.round(tempF)}°F your furnace is under serious strain. A breakdown tonight means a miserable night — we prevent that.` }
  if (tempF < 50) return { load: 60, message: 'Your heating system is working steadily. Filter checks every 60 days keep it efficient.' }
  return { load: 20, message: 'Mild conditions today. Perfect time to schedule preventive maintenance — before the rush.' }
}
