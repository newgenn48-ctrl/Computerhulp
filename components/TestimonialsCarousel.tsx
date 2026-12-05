'use client'

import { useRef, useState, useEffect } from 'react'
import { Icon } from '@/components/icons'
import ErrorBoundary from '@/components/ErrorBoundary'

interface Testimonial {
  quote: string
  name: string
  initials: string
  city?: string
  date?: string
}

interface TestimonialsCarouselProps {
  testimonials: Testimonial[]
}

/** Fallback als de carousel client-side crasht: statische grid.
 *  Zo blijft social proof altijd zichtbaar, zelfs zonder JS-interactie. */
function TestimonialsFallback({ testimonials }: TestimonialsCarouselProps) {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3" role="list" aria-label="Klantbeoordelingen">
      {testimonials.slice(0, 6).map((t, idx) => (
        <div key={idx} className="carousel-card" role="listitem">
          <div className="flex items-center justify-between gap-3 mb-4">
            <div className="flex items-center gap-1" role="img" aria-label="5 van 5 sterren">
              {[...Array(5)].map((_, i) => (
                <Icon key={i} name="star" className="w-5 h-5 text-yellow-400" aria-hidden="true" />
              ))}
            </div>
            {t.date && <span className="text-sm text-gray-500">{t.date}</span>}
          </div>
          <blockquote className="body-copy text-gray-800 mb-6">&ldquo;{t.quote}&rdquo;</blockquote>
          <footer className="flex items-center gap-3 pt-4 border-t border-gray-100">
            <div className="w-11 h-11 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-full flex items-center justify-center text-white font-bold" aria-hidden="true">
              {t.initials}
            </div>
            <div>
              <cite className="block font-semibold text-gray-900 not-italic">{t.name}</cite>
              {t.city && <div className="text-sm text-gray-500 mt-0.5">{t.city}</div>}
            </div>
          </footer>
        </div>
      ))}
    </div>
  )
}

export default function TestimonialsCarousel(props: TestimonialsCarouselProps) {
  return (
    <ErrorBoundary fallback={<TestimonialsFallback {...props} />}>
      <TestimonialsCarouselInner {...props} />
    </ErrorBoundary>
  )
}

/* Wie in het besturingssysteem 'minder beweging' heeft aangezet, krijgt de
   volgende review direct in beeld in plaats van een schuivende animatie.
   De regel in globals.css dekt alleen CSS; scrollTo en scrollBy vanuit
   script trekken zich daar niets van aan, dus hier vragen we het zelf op. */
function scrollBehavior(): ScrollBehavior {
  if (typeof window === 'undefined' || !window.matchMedia) return 'auto'
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
}

function TestimonialsCarouselInner({ testimonials }: TestimonialsCarouselProps) {
  const scrollRef = useRef<HTMLDivElement>(null)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(true)
  const [activeIdx, setActiveIdx] = useState(0)

  const checkScroll = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current
      setCanScrollLeft(scrollLeft > 0)
      const atEnd = scrollLeft >= scrollWidth - clientWidth - 10
      setCanScrollRight(!atEnd)
      const card = scrollRef.current.querySelector('[role="listitem"]') as HTMLElement | null
      // Aan het eind staat de laatste kaart in beeld, ook als de schuifbak
      // daar niet een hele kaartbreedte meer kan opschuiven ("8 van 8").
      if (atEnd) setActiveIdx(testimonials.length - 1)
      else if (card) setActiveIdx(Math.round(scrollLeft / (card.offsetWidth + 24)))
    }
  }

  useEffect(() => {
    checkScroll()
    const ref = scrollRef.current
    if (ref) {
      /* passive: de luisteraar leest alleen de positie en houdt het
         scrollen zelf nooit tegen, dus de browser hoeft er niet op te wachten. */
      ref.addEventListener('scroll', checkScroll, { passive: true })
      return () => ref.removeEventListener('scroll', checkScroll)
    }
  }, [])

  /* De stipjes onderaan zijn knoppen geworden; dit is wat ze doen. */
  const scrollToIndex = (idx: number) => {
    const container = scrollRef.current
    if (!container) return
    const card = container.querySelector('[role="listitem"]') as HTMLElement | null
    if (!card) return
    container.scrollTo({ left: idx * (card.offsetWidth + 24), behavior: scrollBehavior() })
  }

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const cardWidth = (scrollRef.current.querySelector('[role="listitem"]') as HTMLElement)?.offsetWidth || 400
      const scrollAmount = direction === 'left' ? -cardWidth - 24 : cardWidth + 24
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: scrollBehavior() })
    }
  }

  return (
    <div className="relative">
      {/* Pijl naar links, alleen op desktop. Aan het begin van de rij is hij
          uitgeschakeld en niet alleen doorzichtig: een onzichtbare knop die
          nog wel focus krijgt, is voor wie met het toetsenbord werkt een
          plek waar de focus zoekraakt. */}
      <button
        type="button"
        onClick={() => scroll('left')}
        disabled={!canScrollLeft}
        className="carousel-arrow left-0 -translate-x-4 disabled:opacity-0 disabled:pointer-events-none"
        aria-label="Vorige reviews"
      >
        <Icon name="chevron-left" className="w-6 h-6 text-gray-700" strokeWidth={2} aria-hidden="true" />
      </button>

      {/* Pijl naar rechts, alleen op desktop */}
      <button
        type="button"
        onClick={() => scroll('right')}
        disabled={!canScrollRight}
        className="carousel-arrow right-0 translate-x-4 disabled:opacity-0 disabled:pointer-events-none"
        aria-label="Volgende reviews"
      >
        <Icon name="chevron-right" className="w-6 h-6 text-gray-700" strokeWidth={2} aria-hidden="true" />
      </button>

      {/* De schuifbak zelf. Met tabIndex is hij ook met het toetsenbord te
          bereiken en met de pijltjestoetsen te verschuiven; zonder kon je de
          reviews voorbij de eerste drie alleen met muis of vinger zien. De
          lijst met reviews staat er als eigen element in, zodat de bak een
          benoemd gebied is en de lijst een lijst blijft. */}
      <div
        ref={scrollRef}
        className="overflow-x-auto snap-x snap-mandatory scrollbar-hide pb-4 -mx-4 px-4 sm:-mx-6 sm:px-6 lg:mx-0 lg:px-0"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        role="region"
        aria-label="Klantbeoordelingen, schuif opzij voor meer"
        tabIndex={0}
      >
       <div className="flex gap-6" role="list">
        {testimonials.map((testimonial, idx) => (
          <div
            key={idx}
            className="carousel-card"
            role="listitem"
          >
            <div className="flex items-center justify-between gap-3 mb-4">
              <div className="flex items-center gap-1" role="img" aria-label="5 van 5 sterren">
                {[...Array(5)].map((_, i) => (
                  <Icon key={i} name="star" className="w-5 h-5 text-yellow-400" aria-hidden="true" />
                ))}
              </div>
              {testimonial.date && (
                <span className="text-sm text-gray-500">{testimonial.date}</span>
              )}
            </div>
            <blockquote className="body-copy text-gray-800 mb-6">&ldquo;{testimonial.quote}&rdquo;</blockquote>
            <footer className="flex items-center gap-3 pt-4 border-t border-gray-100">
              <div className="w-11 h-11 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-full flex items-center justify-center text-white font-bold" aria-hidden="true">
                {testimonial.initials}
              </div>
              <div>
                <cite className="block font-semibold text-gray-900 not-italic">{testimonial.name}</cite>
                {testimonial.city && (
                  <div className="text-sm text-gray-500 mt-0.5">{testimonial.city}</div>
                )}
              </div>
            </footer>
          </div>
        ))}
       </div>
      </div>

      {/* Bediening op telefoon en tablet. Alleen vegen was niet genoeg: niet
          iedereen weet dat een rij kaarten opzij schuift, en de stipjes waren
          24px brede doelen. Nu twee pijlknoppen van 44px met de stand
          ertussen; de stipjes blijven vanaf 640px, waar er ruimte voor is. */}
      <div className="flex items-center justify-center gap-3 mt-4 lg:hidden">
        <button
          type="button"
          onClick={() => scroll('left')}
          disabled={!canScrollLeft}
          className="inline-flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl border border-gray-200 bg-white text-gray-800 shadow-soft disabled:opacity-40"
          aria-label="Vorige review"
        >
          <Icon name="chevron-left" className="w-6 h-6" strokeWidth={2} aria-hidden="true" />
        </button>

        <span className="sm:hidden text-center font-semibold tabular-nums whitespace-nowrap">
          {Math.min(activeIdx + 1, testimonials.length)} van {testimonials.length}
        </span>

        <div className="hidden sm:flex gap-1">
          {testimonials.map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => scrollToIndex(idx)}
              className="inline-flex items-center justify-center h-11 w-6"
              aria-label={`Naar review ${idx + 1} van ${testimonials.length}`}
              aria-current={idx === activeIdx ? 'true' : undefined}
            >
              <span
                className={`h-2 rounded-full transition-colors duration-200 ${
                  idx === activeIdx ? 'w-5 bg-blue-600' : 'w-2 bg-gray-400'
                }`}
              />
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => scroll('right')}
          disabled={!canScrollRight}
          className="inline-flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl border border-gray-200 bg-white text-gray-800 shadow-soft disabled:opacity-40"
          aria-label="Volgende review"
        >
          <Icon name="chevron-right" className="w-6 h-6" strokeWidth={2} aria-hidden="true" />
        </button>
      </div>
    </div>
  )
}
