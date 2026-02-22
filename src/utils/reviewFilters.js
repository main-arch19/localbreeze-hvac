export function filterReviews(reviews, neighborhood) {
  if (!neighborhood || neighborhood === 'All') return reviews
  return reviews.filter(r => r.neighborhood === neighborhood)
}

export function getNeighborhoodSummary(reviews, neighborhood) {
  const filtered = filterReviews(reviews, neighborhood)
  const fiveStars = filtered.filter(r => r.rating === 5).length
  const total = filtered.length

  if (neighborhood === 'All' || !neighborhood) {
    return `${total} local customers trusted us this year — ${fiveStars} gave us 5 stars.`
  }

  const summaries = {
    Eastside:   `${fiveStars} Eastside neighbors gave us 5 stars this summer.`,
    Northgate:  `${total} Northgate families trusted us — all ${fiveStars} five-star reviews.`,
    Midtown:    `Midtown's top-rated HVAC service — ${fiveStars} perfect reviews and counting.`,
    Riverside:  `${fiveStars} Riverside homeowners stayed comfortable this year. Ask any of them.`,
    'South Park': `${total} South Park jobs done right. ${fiveStars} five-star reviews to prove it.`,
  }

  return summaries[neighborhood] || `${fiveStars} neighbors in your area gave us 5 stars.`
}

export const NEIGHBORHOODS = ['All', 'Eastside', 'Northgate', 'Midtown', 'Riverside', 'South Park']
