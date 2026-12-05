import Image from 'next/image'
import { Icon } from '@/components/icons'

interface ComfortSectionProps {
  /** Plaatsnaam voor de stadspagina's: "…bij u thuis in Den Haag". */
  cityName?: string
  /** Kopregel; standaard de geruststelling die onze doelgroep het meest mist. */
  title?: string
  eyebrow?: string
  /** 'student' zet de nadruk op de student, 'computerhulp' op de hulp zelf. */
  variant?: 'computerhulp' | 'student'
  /** Foto bij de sectie. Moet verschillen van de hero op dezelfde pagina:
   *  tweemaal dezelfde keukentafel binnen één scroll valt op. */
  imageSrc?: string
  imageAlt?: string
  /** object-position van de foto. */
  imagePosition?: string
}

/**
 * De sectie die de drempel wegneemt. Wat onze doelgroep tegenhoudt is zelden
 * de prijs, maar de angst om dom gevonden te worden of iets kapot te maken.
 *
 * 4 dec 2026 opnieuw opgezet (eigenaar: "de voordelen verbeteren" en "check
 * of er duplicaties zijn"):
 * - De vier voordelen staan als kaartjes in een raster, niet als lange lijst.
 * - Weg: drie labels onderaan ("Rustig tempo" enz.) die de voordelen erboven
 *   herhaalden, en een ondertitel die voordeel 1 en stap 4 van "Zo werkt
 *   het" nog eens vertelde.
 * - Weg: "Geen abonnement, u betaalt pas achteraf". Dat staat al in de hero.
 *   Ervoor in de plaats: we schrijven de stappen desgewenst voor u op.
 * - Weg: de bel- en afspraakknop. Die staan in de hero, onder "Zo werkt het"
 *   en in de balk die op de telefoon altijd in beeld is.
 * - De standaardfoto is nu de student die met een klant stappen opschrijft.
 *   comfort-tafel.webp toonde dezelfde twee mensen in dezelfde kleren als de
 *   hero (hero-tafel.webp), op de homepage, de hub, de regiopagina's en de
 *   computerhulp-stadspagina's.
 */
export default function ComfortSection({
  cityName,
  // 5 dec 2026: was "We leggen het uit alsof we naast u zitten." De
  // eigenaar wilde die zin anders. De kop is nu de belofte uit de oude
  // ondertitel; daar blijft alleen "geen domme vraag" over.
  title = 'U bepaalt het tempo, wij nemen de tijd.',
  eyebrow = 'Rustige uitleg aan huis',
  variant = 'computerhulp',
  imageSrc = '/dienst-training.webp',
  imagePosition = 'center 30%',
  imageAlt = 'Student legt een oudere man iets uit, hij schrijft de stappen op papier',
}: ComfortSectionProps) {
  const waar = cityName ? ` in ${cityName}` : ''

  // De computerhulp-pagina gaat over wat er kapot is, de studentpagina over
  // wie er voor u staat. Het laatste voordeel is in beide gelijk.
  const points = variant === 'student'
    ? [
        {
          icon: 'academic-cap',
          title: 'Een student, geen monteur',
          desc: 'De student neemt de tijd en praat niet over uw hoofd heen.',
        },
        {
          icon: 'home',
          title: 'Aan uw eigen keukentafel',
          desc: `Bij u thuis${waar}, op uw eigen apparaat.`,
        },
        {
          icon: 'chat',
          title: 'U mag alles vragen',
          desc: 'Ook die ene van vorige week. Zo vaak als u wilt.',
        },
        {
          icon: 'book',
          title: 'Op papier, als u dat wilt',
          desc: 'De belangrijkste stappen schrijven we voor u op. Dan kunt u het later rustig nalezen.',
        },
      ]
    : [
        {
          icon: 'chat',
          title: 'Gewone taal, geen vaktermen',
          desc: 'Snapt u het niet? Dan leggen we het nog een keer uit.',
        },
        {
          icon: 'home',
          title: 'Aan uw eigen tafel',
          desc: `Wij komen bij u thuis${waar}. U hoeft niets mee te nemen.`,
        },
        {
          icon: 'heart',
          title: 'Geen vraag is te klein',
          desc: 'Een knop die u niet kunt vinden telt net zo goed.',
        },
        {
          icon: 'book',
          title: 'Op papier, als u dat wilt',
          desc: 'De belangrijkste stappen schrijven we voor u op. Dan kunt u het later rustig nalezen.',
        },
      ]

  return (
    <section className="panel-section" aria-labelledby="comfort-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="panel overflow-hidden">
          {/* grid-cols-1 = minmax(0,1fr): zonder vaste kolom rekte de foto de
              kolom op een telefoon op tot 544px (audit I-01). */}
          <div className="grid grid-cols-1 lg:grid-cols-[0.85fr_1.15fr]">
            <div className="relative min-h-[260px] sm:min-h-[380px] lg:min-h-full">
              <Image
                src={imageSrc}
                alt={`${imageAlt}${waar}`}
                fill
                className="object-cover"
                style={{ objectPosition: imagePosition }}
                sizes="(max-width: 1024px) 100vw, 42vw"
                loading="lazy"
              />
            </div>

            <div className="p-6 sm:p-10 lg:p-12">
              <p className="section-eyebrow">{eyebrow}</p>
              <h2 id="comfort-heading" className="section-title">{title}</h2>
              <p className="section-subtitle mb-8">
                Bij ons bestaat geen domme vraag.
              </p>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                {points.map((p) => (
                  <li key={p.title} className="benefit-card">
                    <span className="depth-icon" aria-hidden="true">
                      <Icon name={p.icon} className="w-6 h-6" strokeWidth={2} />
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-bold text-gray-900 text-lg leading-snug">{p.title}</h3>
                      <p className="text-base text-gray-600 mt-1 leading-relaxed">{p.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
