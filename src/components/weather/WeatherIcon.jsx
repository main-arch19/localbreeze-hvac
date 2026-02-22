export function WeatherIcon({ condition, size = 64 }) {
  const s = size

  if (condition === 'clear') return (
    <svg width={s} height={s} viewBox="0 0 64 64" fill="none">
      <circle cx="32" cy="32" r="14" fill="#F96E2A" className="animate-float" />
      {[0, 45, 90, 135, 180, 225, 270, 315].map((deg, i) => (
        <line key={i}
          x1={32 + Math.cos(deg * Math.PI / 180) * 18}
          y1={32 + Math.sin(deg * Math.PI / 180) * 18}
          x2={32 + Math.cos(deg * Math.PI / 180) * 26}
          y2={32 + Math.sin(deg * Math.PI / 180) * 26}
          stroke="#F96E2A" strokeWidth="3" strokeLinecap="round"
        />
      ))}
    </svg>
  )

  if (condition === 'snow') return (
    <svg width={s} height={s} viewBox="0 0 64 64" fill="none">
      <circle cx="20" cy="26" r="12" fill="#A8D8EA" />
      <circle cx="32" cy="22" r="14" fill="#D6EEF8" />
      <circle cx="44" cy="26" r="11" fill="#A8D8EA" />
      <rect x="18" y="34" width="28" height="8" fill="white" rx="4" />
      {[22, 30, 38, 46].map((x, i) => (
        <ellipse key={i} cx={x} cy="44" rx="4" ry="3" fill="#A8D8EA" />
      ))}
    </svg>
  )

  if (condition === 'rain' || condition === 'showers') return (
    <svg width={s} height={s} viewBox="0 0 64 64" fill="none">
      <circle cx="22" cy="22" r="12" fill="#5C7EA8" />
      <circle cx="34" cy="18" r="14" fill="#5C7EA8" />
      <circle cx="45" cy="23" r="10" fill="#5C7EA8" />
      <rect x="20" y="28" width="26" height="7" fill="#5C7EA8" rx="3.5" />
      {[24, 32, 40].map((x, i) => (
        <line key={i} x1={x} y1="38" x2={x - 3} y2="50" stroke="#A8D8EA" strokeWidth="2.5" strokeLinecap="round" />
      ))}
    </svg>
  )

  if (condition === 'storm') return (
    <svg width={s} height={s} viewBox="0 0 64 64" fill="none">
      <circle cx="22" cy="20" r="12" fill="#162340" />
      <circle cx="35" cy="16" r="14" fill="#1B2B4B" />
      <circle cx="46" cy="21" r="10" fill="#162340" />
      <rect x="18" y="26" width="28" height="8" fill="#2D4270" rx="4" />
      <polygon points="34,36 28,46 33,46 30,58 38,44 33,44 37,36" fill="#F96E2A" />
    </svg>
  )

  if (condition === 'fog') return (
    <svg width={s} height={s} viewBox="0 0 64 64" fill="none">
      {[20, 28, 36, 44].map((y, i) => (
        <rect key={i} x={10 + i * 2} y={y} width={44 - i * 4} height="5" fill="rgba(168,216,234,0.5)" rx="2.5" />
      ))}
    </svg>
  )

  // Cloudy / default
  return (
    <svg width={s} height={s} viewBox="0 0 64 64" fill="none">
      <circle cx="16" cy="30" r="10" fill="#5C7EA8" opacity="0.6" />
      <circle cx="28" cy="24" r="14" fill="#A8D8EA" />
      <circle cx="42" cy="27" r="11" fill="#A8D8EA" opacity="0.8" />
      <rect x="12" y="34" width="32" height="10" fill="#A8D8EA" rx="5" />
      <circle cx="44" cy="20" r="8" fill="#F96E2A" opacity="0.9" />
    </svg>
  )
}
