'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Icon } from '@/components/icons'
import { LEAD_DONE_KEY, LEAD_SENT_KEY } from '@/components/ConversionTracker'
import { BUSINESS, HOURS } from '@/lib/constants'
import { validatePhone } from '@/lib/sanitize'

/* Zelfde conversie-actie als de bedankpagina, zodat Google Ads beide wegen
   als één actie "aanvraag" telt. */
const ADS_ID = 'AW-16733341823'
const FORM_LABEL = 'aDxYCK7Ct-gaEP-Qiqs-'

const CONCEPT_KEY = 'chzh-afspraak-concept'

/* Klik-id's van Google Ads. ClickIdKeeper houdt ze bij interne paginawissels
   in de adresbalk, dus bij het versturen staan ze daar nog. */
const KLIK_ID_PARAMS = ['gclid', 'gbraid', 'wbraid'] as const

function leesKlikIds(): Record<string, string> {
  const uit: Record<string, string> = {}
  try {
    const params = new URLSearchParams(window.location.search)
    for (const sleutel of KLIK_ID_PARAMS) {
      const waarde = params.get(sleutel)
      // Zelfde toets als op de server: alleen letters, cijfers, _ en -, hooguit 200 tekens
      if (waarde && /^[A-Za-z0-9_-]{1,200}$/.test(waarde)) uit[sleutel] = waarde
    }
  } catch {
    // geen leesbare adresbalk: dan gaat de aanvraag zonder klik-id mee
  }
  return uit
}

/* Wie in het besturingssysteem "minder beweging" heeft aangezet, springt
   direct naar de fout in plaats van een glijdende pagina te krijgen. De regel
   in globals.css geldt alleen voor CSS, niet voor scrollIntoView vanuit
   script (ontwerp B9, zelfde hulpfunctie als in TestimonialsCarousel). */
function scrollGedrag(): ScrollBehavior {
  if (typeof window === 'undefined' || !window.matchMedia) return 'auto'
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
}

const GEEN_VERBINDING = 'U lijkt geen internetverbinding te hebben. Probeer het zo opnieuw, of bel ons.'

type Field = 'naam' | 'telefoon' | 'email' | 'adres' | 'postcode' | 'plaats' | 'probleem'

type Rule = {
  required?: string
  pattern?: [RegExp, string]
  check?: [(v: string) => boolean, string]
  minLength?: [number, string]
}

/**
 * Eén scherm, met de velden en de volgorde van de gemeten basis van september
 * en oktober 2026 (f9ee821): alle zeven velden verplicht, e-mail ook. Besluit
 * V-10 van 6 december; het formulier in twee stappen van 15 november is terug
 * naar één scherm.
 */
const FIELDS: Field[] = ['naam', 'telefoon', 'email', 'adres', 'postcode', 'plaats', 'probleem']

const validationRules: Record<Field, Rule> = {
  naam: { required: 'Vul uw voor- en achternaam in', minLength: [2, 'Naam moet minimaal 2 karakters bevatten'] },
  telefoon: { required: 'Vul uw telefoonnummer in', check: [validatePhone, 'Voer een geldig Nederlands telefoonnummer in, bijvoorbeeld 06-12345678'] },
  email: { required: 'Vul uw e-mailadres in', pattern: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Voer een geldig e-mailadres in'] },
  adres: { required: 'Vul straat en huisnummer in' },
  postcode: { required: 'Vul uw postcode in', pattern: [/^[1-9]\d{3}\s?[A-Za-z]{2}$/, 'Voer een geldige postcode in (bijv. 2511 CV)'] },
  plaats: { required: 'Vul uw woonplaats in' },
  probleem: { required: 'Beschrijf kort waar het om gaat', minLength: [10, 'Beschrijf in minimaal 10 tekens waar het om gaat'] },
}

function validate(name: Field, value: string): string {
  const rule = validationRules[name]
  if (!rule) return ''
  const trimmed = value.trim()
  if (!trimmed) return rule.required ?? ''
  if (rule.pattern && !rule.pattern[0].test(trimmed)) return rule.pattern[1]
  if (rule.check && !rule.check[0](trimmed)) return rule.check[1]
  if (rule.minLength && trimmed.length < rule.minLength[0]) return rule.minLength[1]
  return ''
}

/* `controle` is het lokveld voor bots. Het heette `website` met het label
   "Website", en precies dat vullen browsers en wachtwoordmanagers vanzelf in.
   Een echte bezoeker kreeg dan de bedankpagina terwijl er geen mail uitging.
   Deze naam en het label herkent autofill niet. */
const LEEG = { naam: '', telefoon: '', email: '', adres: '', postcode: '', plaats: '', probleem: '', controle: '' }

export default function AfspraakForm() {
  const router = useRouter()
  const [formData, setFormData] = useState({ ...LEEG })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [touched, setTouched] = useState<Record<string, boolean>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')
  const [serverError, setServerError] = useState('')

  /* Het ondertekende token van /api/afspraak/stap1. Bij een tweede poging na
     een fout gaat het mee als vorigToken, zodat het dezelfde lead blijft. */
  const tokenRef = useRef<string | null>(null)

  /* Een per ongeluk verversen mag het ingevulde werk niet wissen. Voor een
     doelgroep die niet gewend is aan formulieren is dat het verschil tussen
     opnieuw beginnen en afhaken. */
  useEffect(() => {
    try {
      const ruw = window.sessionStorage.getItem(CONCEPT_KEY)
      if (!ruw) return
      const c = JSON.parse(ruw) as { formData?: Record<string, string> }
      if (c?.formData) {
        const bewaard: Partial<typeof LEEG> = {}
        for (const f of FIELDS) {
          if (typeof c.formData[f] === 'string') bewaard[f] = c.formData[f]
        }
        setFormData(prev => ({ ...prev, ...bewaard }))
      }
    } catch {
      // sessionStorage geblokkeerd of onleesbaar concept: gewoon leeg beginnen
    }
  }, [])

  const bewaarConcept = useCallback((data: typeof LEEG) => {
    try {
      const { controle: _negeer, ...rest } = data
      void _negeer
      window.sessionStorage.setItem(CONCEPT_KEY, JSON.stringify({ formData: rest }))
    } catch {
      // niet kunnen bewaren is jammer, geen reden om het formulier te blokkeren
    }
  }, [])

  const wisConcept = useCallback(() => {
    try {
      window.sessionStorage.removeItem(CONCEPT_KEY)
    } catch {
      // niets te doen
    }
  }, [])

  /* De foutbalk staat boven zeven velden. Wie onderaan op verzenden tikt ziet
     daar niets gebeuren, denkt dat de knop stuk is en vertrekt. Dus de melding
     naar de bezoeker toe brengen. */
  const showErrorBanner = () => {
    requestAnimationFrame(() => {
      const el = document.getElementById('afspraak-error')
      el?.scrollIntoView({ block: 'center', behavior: scrollGedrag() })
      el?.focus({ preventScroll: true })
    })
  }

  const springNaarVeld = (veld: Field) => {
    const el = document.getElementById(veld)
    el?.focus({ preventScroll: true })
    el?.scrollIntoView({ block: 'center', behavior: scrollGedrag() })
  }

  // Waarschuw bij wegklikken als er al iets is ingevuld en nog niet is verstuurd
  const isDirty = Object.entries(formData).some(([k, v]) => k !== 'controle' && v.trim() !== '')
  useEffect(() => {
    if (!isDirty || submitStatus === 'success') return
    let leavingOnPurpose = false
    const warn = (e: BeforeUnloadEvent) => {
      /* Bellen of WhatsAppen is geen ongeluk, dat is juist de bedoeling.
         Zonder deze uitzondering kreeg iemand met een half ingevuld formulier
         die op het nummer tikte een "Deze site verlaten?"-dialoog over zijn
         gesprek heen — precies op het duurste moment dat er is. */
      if (leavingOnPurpose) return
      e.preventDefault()
    }
    const allow = (ev: Event) => {
      const t = ev.target
      if (!(t instanceof Element)) return
      if (t.closest('a[href^="tel:"], a[href^="mailto:"], a[href*="wa.me"]')) {
        leavingOnPurpose = true
      }
    }
    window.addEventListener('beforeunload', warn)
    document.addEventListener('pointerdown', allow, true)
    return () => {
      window.removeEventListener('beforeunload', warn)
      document.removeEventListener('pointerdown', allow, true)
    }
  }, [isDirty, submitStatus])

  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setTouched(prev => ({ ...prev, [name]: true }))
    setErrors(prev => ({ ...prev, [name]: validate(name as Field, value) }))
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => {
      const next = { ...prev, [name]: value }
      bewaarConcept(next)
      return next
    })
    if (touched[name]) {
      setErrors(prev => ({ ...prev, [name]: validate(name as Field, value) }))
    }
  }

  /* Haalt bij de server een ondertekend token op voor naam, telefoon, e-mail
     en omschrijving. Er wordt hier niets gemaild. Het token is nodig voor de
     bevestigingsmail aan de klant (audit 3 dec, J-03): zonder token komt de
     aanvraag wel binnen, maar krijgt de klant geen bevestiging.
     Geeft terug: 'ok', 'geen-token' (storing, door zonder token) of een
     foutmelding over de invoer die de bezoeker zelf kan verbeteren. */
  const haalToken = async (): Promise<{ soort: 'ok' | 'geen-token' } | { soort: 'invoer'; melding: string }> => {
    const controller = new AbortController()
    const timeoutId = setTimeout(() => controller.abort(), 10000)
    try {
      const res = await fetch('/api/afspraak/stap1', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          naam: formData.naam,
          telefoon: formData.telefoon,
          email: formData.email,
          probleem: formData.probleem,
          controle: formData.controle,
          bron: window.location.pathname,
          vorigToken: tokenRef.current,
        }),
        signal: controller.signal,
      })
      const data = await res.json().catch(() => null)
      /* Een storing bij ons (5xx) of de rem op te veel verzoeken (429) kan de
         bezoeker niet oplossen: dan gaat de aanvraag zonder token door. */
      if (res.status >= 500 || res.status === 429) return { soort: 'geen-token' }
      if (!res.ok) return { soort: 'invoer', melding: typeof data?.error === 'string' ? data.error : '' }
      tokenRef.current = typeof data?.token === 'string' ? data.token : null
      return { soort: 'ok' }
    } catch {
      return { soort: 'geen-token' }
    } finally {
      clearTimeout(timeoutId)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    const nieuweFouten: Record<string, string> = {}
    const nieuwTouched: Record<string, boolean> = {}
    FIELDS.forEach(f => {
      nieuwTouched[f] = true
      const fout = validate(f, formData[f])
      if (fout) nieuweFouten[f] = fout
    })
    setErrors(nieuweFouten)
    setTouched(prev => ({ ...prev, ...nieuwTouched }))
    if (Object.keys(nieuweFouten).length > 0) {
      // Spring naar het eerste foute veld, anders lijkt het formulier stil te falen
      const eerste = FIELDS.find(f => nieuweFouten[f])
      if (eerste) springNaarVeld(eerste)
      return
    }

    if (typeof navigator !== 'undefined' && navigator.onLine === false) {
      setSubmitStatus('error')
      setServerError(GEEN_VERBINDING)
      showErrorBanner()
      return
    }

    setIsSubmitting(true)
    setSubmitStatus('idle')
    setServerError('')

    const token = await haalToken()
    if (token.soort === 'invoer') {
      const msg = token.melding
      if (/telefoon/i.test(msg)) {
        setErrors(prev => ({ ...prev, telefoon: msg }))
        setTouched(prev => ({ ...prev, telefoon: true }))
        document.getElementById('telefoon')?.focus({ preventScroll: true })
      }
      setServerError(msg)
      setSubmitStatus('error')
      setIsSubmitting(false)
      showErrorBanner()
      return
    }
    if (token.soort === 'geen-token') tokenRef.current = null

    /* Langer dan de server zelf over de aanvraag mag doen (maxDuration 30 in
       /api/afspraak). Was dit korter, dan kon de browser afhaken terwijl de
       mail nog net de deur uitging: foutmelding op het scherm, aanvraag in de
       mailbox. */
    const controller = new AbortController()
    const timeoutId = setTimeout(() => controller.abort(), 32000)

    try {
      const response = await fetch('/api/afspraak', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          token: tokenRef.current,
          klikId: leesKlikIds(),
        }),
        signal: controller.signal,
      })

      if (response.ok) {
        setSubmitStatus('success')
        wisConcept()
        /* De conversie gaat af op het antwoord van de server, en niet
           uitsluitend via een sessionStorage-vlag op de bedankpagina. Die
           vlag overleefde geen geblokkeerde sessionStorage en geen routewissel
           die onderweg misgaat: de aanvraag kwam dan binnen zonder dat Google
           Ads hem ooit zag. Lukt het hier niet, dan valt hij terug op de
           bedankpagina — nooit beide, dus nooit dubbel geteld. */
        const payload = await response.json().catch(() => null)
        const isLead = payload?.counted !== false
        if (isLead) {
          /* Belt deze bezoeker hierna ook nog, dan telt die klik niet als
             tweede Ads-conversie. Het belklik-script in app/layout.tsx leest
             deze vlag. */
          try {
            window.sessionStorage.setItem(LEAD_DONE_KEY, '1')
          } catch {
            // sessionStorage geblokkeerd: dan kan een latere belklik dubbel tellen
          }
        }
        const w = window as Window & { gtag?: (...args: unknown[]) => void }
        let counted = false
        if (isLead && typeof w.gtag === 'function') {
          w.gtag('event', 'lead_form', { event_category: 'contact', form: 'afspraak' })
          w.gtag('event', 'conversion', {
            send_to: `${ADS_ID}/${FORM_LABEL}`,
            transaction_id: `af-${Date.now()}`,
            transport_type: 'beacon',
          })
          counted = true
        }
        if (isLead && !counted) {
          try {
            window.sessionStorage.setItem(LEAD_SENT_KEY, '1')
          } catch {
            // sessionStorage geblokkeerd én geen gtag: dan telt er niets, liever te weinig dan dubbel
          }
        }
        router.push('/afspraak-bevestiging')
        return
      }

      const data = await response.json().catch(() => null)
      const msg = typeof data?.error === 'string' ? data.error : ''
      if (/postcode/i.test(msg)) {
        setErrors(prev => ({ ...prev, postcode: msg }))
        setTouched(prev => ({ ...prev, postcode: true }))
        document.getElementById('postcode')?.focus({ preventScroll: true })
      } else if (/telefoon/i.test(msg)) {
        setErrors(prev => ({ ...prev, telefoon: msg }))
        setTouched(prev => ({ ...prev, telefoon: true }))
        document.getElementById('telefoon')?.focus({ preventScroll: true })
      }
      setServerError(msg)
      setSubmitStatus('error')
      setIsSubmitting(false)
      showErrorBanner()
    } catch {
      setSubmitStatus('error')
      setIsSubmitting(false)
      showErrorBanner()
    } finally {
      clearTimeout(timeoutId)
      // Bij succes blijft de knop uit tot de bedankpagina er is: geen dubbele inzending door een tweede klik
    }
  }

  /* Een donkere veldrand en donkere voorbeeldtekst: lichtgrijs op wit zien
     oudere ogen niet als veld. De focus is een brede ring in de kleur van de
     rand, ook in de foutstaat, zodat altijd te zien is waar de cursor staat.
     outline-none is in Tailwind 3 een doorzichtige outline, geen ontbrekende:
     de ring is de zichtbare vervanging, en in de hoogcontrastmodus van
     Windows blijft de outline zelf zichtbaar. */
  const inputClass = (field: string) =>
    `w-full px-4 py-4 border-2 rounded-xl text-base placeholder:text-gray-500 focus:ring-4 transition-colors outline-none ${
      touched[field] && errors[field]
        ? 'border-red-600 focus:border-red-600 focus:ring-red-600/30'
        : 'border-gray-500 focus:border-blue-600 focus:ring-blue-600/30'
    }`

  const labelClass = 'block text-base font-semibold text-gray-700 mb-2'
  const hulpClass = 'mt-1.5 text-base text-gray-600'
  const ster = <span className="text-red-700" aria-hidden="true">*</span>

  const fout = (f: Field) =>
    touched[f] && errors[f] ? <p id={`${f}-error`} role="alert" className="mt-1.5 text-base font-medium text-red-700">{errors[f]}</p> : null

  /* hulpId: de vaste uitleg bij een veld. Die blijft gekoppeld, ook als er een
     foutmelding bij komt; een schermlezer leest dan eerst de uitleg en daarna
     de fout. */
  const aria = (f: Field, hulpId?: string) => {
    const heeftFout = Boolean(touched[f] && errors[f])
    const ids = [hulpId, heeftFout ? `${f}-error` : undefined].filter(Boolean).join(' ')
    return {
      'aria-invalid': (heeftFout ? 'true' : 'false') as 'true' | 'false',
      'aria-describedby': ids || undefined,
    }
  }

  /* In een tekstvak maakt Enter een nieuwe regel. Ctrl+Enter (⌘+Enter op een
     Mac) verstuurt, via requestSubmit zodat de gewone controle van het
     formulier gewoon loopt. */
  const verzendMetToets = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
      e.preventDefault()
      e.currentTarget.form?.requestSubmit()
    }
  }

  /* De melding over geen verbinding eindigt op "of bel ons". Het nummer komt
     er dan als aantikbare link achter, in plaats van een tweede zin "Of bel
     ons direct op". Bellen werkt ook zonder internet. */
  const eindigtOpBelOns = serverError === GEEN_VERBINDING

  return (
    <>
      {submitStatus === 'error' && (
        <div id="afspraak-error" tabIndex={-1} role="alert" aria-live="assertive" className="alert-error">
          <div className="flex items-center">
            <Icon name="error-circle" className="w-6 h-6 text-red-500 mr-3" strokeWidth={2} aria-hidden="true" />
            <div>
              <h3 className="text-red-800 font-semibold">Er ging iets mis</h3>
              {/* De servermelding eindigt vaak al op een punt en noemt soms zelf
                  het telefoonnummer. Zonder deze controle stond er
                  "...085-8002006.. Of bel ons direct op 085-8002006". */}
              <p className="text-red-700 mt-1">
                {serverError
                  ? serverError.replace(/\.\s*$/, '')
                  : 'Mogelijk is uw aanvraag toch aangekomen; probeer het anders nog eens'}
                {eindigtOpBelOns ? (
                  <>
                    {' '}op{' '}
                    <a href={BUSINESS.PHONE_HREF} translate="no" className="font-bold underline whitespace-nowrap">{BUSINESS.PHONE}</a>.
                  </>
                ) : serverError.includes(BUSINESS.PHONE) ? '.' : (
                  <>
                    . Of bel ons direct op{' '}
                    <a href={BUSINESS.PHONE_HREF} translate="no" className="font-bold underline whitespace-nowrap">{BUSINESS.PHONE}</a>
                  </>
                )}
              </p>
            </div>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate aria-busy={isSubmitting} className="space-y-5">
        <div>
          <label htmlFor="naam" className={labelClass}>Uw naam {ster}</label>
          <input
            type="text" id="naam" name="naam" value={formData.naam}
            onChange={handleChange} onBlur={handleBlur}
            required aria-required="true" autoComplete="name"
            className={inputClass('naam')} placeholder="Voor- en achternaam"
            disabled={isSubmitting} {...aria('naam')}
          />
          {fout('naam')}
        </div>

        <div>
          <label htmlFor="telefoon" className={labelClass}>Telefoonnummer {ster}</label>
          <input
            type="tel" id="telefoon" name="telefoon" value={formData.telefoon}
            onChange={handleChange} onBlur={handleBlur}
            required aria-required="true" autoComplete="tel" inputMode="tel" spellCheck={false}
            className={inputClass('telefoon')} placeholder="06-12345678"
            disabled={isSubmitting} {...aria('telefoon')}
          />
          {fout('telefoon')}
        </div>

        <div>
          <label htmlFor="email" className={labelClass}>E-mail {ster}</label>
          <input
            type="email" id="email" name="email" value={formData.email}
            onChange={handleChange} onBlur={handleBlur}
            required aria-required="true"
            autoComplete="email" inputMode="email" spellCheck={false} autoCapitalize="none"
            className={inputClass('email')} placeholder="uw@email.nl"
            disabled={isSubmitting} {...aria('email', 'email-hulp')}
          />
          <p id="email-hulp" className={hulpClass}>Hier sturen we alleen de bevestiging van uw aanvraag naartoe.</p>
          {fout('email')}
        </div>

        <div>
          <label htmlFor="adres" className={labelClass}>Straat en huisnummer {ster}</label>
          <input
            type="text" id="adres" name="adres" value={formData.adres}
            onChange={handleChange} onBlur={handleBlur}
            required aria-required="true" autoComplete="street-address"
            className={inputClass('adres')} placeholder="Bijv. Stationsweg 12"
            disabled={isSubmitting} {...aria('adres', 'adres-hulp')}
          />
          <p id="adres-hulp" className={hulpClass}>Uw adres gebruiken we alleen om het bezoek in te plannen.</p>
          {fout('adres')}
        </div>

        {/* Naast elkaar zolang het past; bij tekst op 200% schuift woonplaats
            onder de postcode in plaats van van het scherm af te lopen. */}
        <div className="flex flex-wrap gap-3">
          <div className="basis-[8.5rem] grow-0 shrink-0 max-w-full">
            <label htmlFor="postcode" className={labelClass}>Postcode {ster}</label>
            <input
              type="text" id="postcode" name="postcode" value={formData.postcode}
              onChange={handleChange} onBlur={handleBlur}
              required aria-required="true" autoComplete="postal-code" spellCheck={false} autoCapitalize="characters"
              className={inputClass('postcode')} placeholder="2511 CV"
              disabled={isSubmitting} {...aria('postcode')}
            />
          </div>
          <div className="basis-[7rem] grow min-w-0">
            <label htmlFor="plaats" className={labelClass}>Woonplaats {ster}</label>
            <input
              type="text" id="plaats" name="plaats" value={formData.plaats}
              onChange={handleChange} onBlur={handleBlur}
              required aria-required="true" autoComplete="address-level2"
              className={inputClass('plaats')} placeholder="Bijv. Den Haag"
              disabled={isSubmitting} {...aria('plaats')}
            />
          </div>
        </div>
        {/* Fouten van het postcode/plaats-paar onder de rij, zodat de kolommen niet verspringen */}
        {((touched.postcode && errors.postcode) || (touched.plaats && errors.plaats)) && (
          <div className="-mt-3">
            {fout('postcode')}
            {fout('plaats')}
          </div>
        )}

        <div>
          <label htmlFor="probleem" className={labelClass}>Waar gaat het om? {ster}</label>
          <textarea
            id="probleem" name="probleem" value={formData.probleem}
            onChange={handleChange} onBlur={handleBlur} onKeyDown={verzendMetToets} rows={4}
            required aria-required="true"
            className={`${inputClass('probleem')} resize-none`}
            placeholder="Bijv. ‘Mijn laptop start niet op’ of ‘Wifi werkt niet meer’"
            disabled={isSubmitting} {...aria('probleem')}
          />
          {fout('probleem')}
        </div>

        {/* Lokveld voor bots: mensen zien het niet en komen er met Tab niet
            in. Naam en label zeggen met opzet niets dat autofill herkent.
            Is het toch gevuld, dan gooit de server de aanvraag niet weg
            maar zet hij er "[mogelijk spam]" voor. */}
        <div aria-hidden="true" style={{ position: 'absolute', left: '-9999px', width: '1px', height: '1px', overflow: 'hidden' }}>
          <label htmlFor="chzh-controle">Laat dit veld leeg</label>
          <input type="text" id="chzh-controle" name="controle" value={formData.controle} onChange={handleChange} tabIndex={-1} autoComplete="off" aria-hidden="true" />
        </div>

        <button type="submit" disabled={isSubmitting} className="btn-submit">
          {isSubmitting ? (
            <span className="flex items-center justify-center gap-3">
              <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" aria-hidden="true">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Verstuur mijn aanvraag
            </span>
          ) : 'Verstuur mijn aanvraag'}
        </button>

        <p className="text-center text-sm text-gray-600">
          We bellen u meestal binnen een uur terug, alle dagen tussen {HOURS.OPEN} en {HOURS.CLOSE} uur.
        </p>
      </form>
    </>
  )
}
