import { useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { REVIEWS } from '../../data/reviews'
import { filterReviews } from '../../utils/reviewFilters'
import { ReviewCard } from './ReviewCard'
import { AISummaryBadge } from './AISummaryBadge'
import { NeighborhoodFilter } from './NeighborhoodFilter'
import { SectionWrapper } from '../shared/SectionWrapper'
import { ScrollReveal } from '../shared/ScrollReveal'

export function ReviewsWall() {
  const [activeNeighborhood, setActiveNeighborhood] = useState('All')
  const filtered = filterReviews(REVIEWS, activeNeighborhood)
  const displayed = filtered.slice(0, 9)

  return (
    <section id="reviews" className="py-24 bg-white">
      <SectionWrapper>
        <ScrollReveal>
          <div className="text-center mb-10">
            <span className="inline-flex items-center gap-2 bg-orange/10 text-orange font-display font-bold text-xs tracking-widest px-3 py-1.5 rounded-full mb-4">
              ⭐ VERIFIED GOOGLE REVIEWS
            </span>
            <h2 className="font-display font-black text-navy text-4xl mt-2 mb-3">
              Your Neighbors Trust Us
            </h2>
            <p className="text-navy/60 text-lg max-w-xl mx-auto">
              Real reviews from real neighbors — filtered by your neighborhood so you see who's talking about us near you.
            </p>
          </div>
        </ScrollReveal>

        {/* Filter + AI Summary row */}
        <ScrollReveal delay={0.1}>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 flex-wrap">
            <NeighborhoodFilter active={activeNeighborhood} onChange={setActiveNeighborhood} />
            <AISummaryBadge neighborhood={activeNeighborhood} />
          </div>
        </ScrollReveal>

        {/* Review grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          <AnimatePresence mode="popLayout">
            {displayed.map((review, i) => (
              <ReviewCard key={review.id} review={review} index={i} />
            ))}
          </AnimatePresence>
        </div>

        {/* Bottom CTA */}
        <ScrollReveal delay={0.1}>
          <div className="text-center mt-12 pt-8 border-t border-navy/5">
            <div className="flex items-center justify-center gap-2 mb-3">
              <div className="flex -space-x-2">
                {['#F96E2A', '#5C7EA8', '#3EAD72', '#F96E2A'].map((c, i) => (
                  <div key={i} className="w-8 h-8 rounded-full border-2 border-white font-display font-black text-white text-xs flex items-center justify-center"
                    style={{ backgroundColor: c }}>
                    {String.fromCharCode(65 + i)}
                  </div>
                ))}
              </div>
              <span className="text-navy/60 text-sm font-medium">+1,400 happy customers</span>
            </div>
            <a
              href="https://www.google.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-navy font-display font-bold text-sm hover:text-orange transition-colors underline underline-offset-2"
            >
              Read all reviews on Google →
            </a>
          </div>
        </ScrollReveal>
      </SectionWrapper>
    </section>
  )
}
