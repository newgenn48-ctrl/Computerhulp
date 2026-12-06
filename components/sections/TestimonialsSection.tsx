import type { ReactNode } from 'react'
import TestimonialsCarousel from '@/components/TestimonialsCarousel'
import TrustpilotWidget from '@/components/TrustpilotWidget'
import type { Testimonial } from '@/lib/testimonials'

interface TestimonialsSectionProps {
  testimonials: Testimonial[]
  /** Optionele regel onder de kop. Laat weg voor een compacte header. */
  subtitle?: ReactNode
}

/**
 * Reviewsectie. Stond eerder als losse kopie in 24 bestanden, waardoor
 * kop, subtitel en achtergrond overal net iets anders waren.
 */
export default function TestimonialsSection({
  testimonials,
  subtitle,
}: TestimonialsSectionProps) {
  return (
    /* Een wit paneel (.panel), net als de andere secties. Van 3 tot 6 dec
       2026 was dit een donkerblauw paneel (.panel-dark); de eigenaar vond dat
       te zwaar en wilde wit. Vroeger was dit een band over de volle breedte
       met vierkante hoeken; die viel uit de lijn en is daarom niet teruggezet.
       id="reviews" is het anker van de link in de hero; scroll-mt houdt de kop
       vrij van de vaste header. */
    <section id="reviews" className="panel-section scroll-mt-24" aria-labelledby="testimonials-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="panel panel-pad">
          <header className="text-center mb-10">
            <p className="section-eyebrow">Klanten aan het woord</p>
            <h2 id="testimonials-heading" className="section-title">
              Wat onze klanten zeggen
            </h2>
            {subtitle && <p className="section-subtitle">{subtitle}</p>}

            {/* Verwijzing naar de bron. De citaten hieronder zijn een selectie
                die met de hand wordt bijgewerkt; deze link gaat naar het
                volledige, actuele profiel. Bewust zonder cijfer in de tekst,
                zie components/TrustpilotWidget.tsx. */}
            <TrustpilotWidget className="mt-3" />

            <p className="text-sm text-gray-600 mt-2 lg:hidden">
              Veeg opzij voor meer ervaringen
            </p>
          </header>

          <TestimonialsCarousel testimonials={testimonials} />
        </div>
      </div>
    </section>
  )
}
