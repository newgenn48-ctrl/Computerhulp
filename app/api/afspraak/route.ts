import { NextRequest, NextResponse, after } from 'next/server'
import nodemailer from 'nodemailer'
import { sanitizeHtml, sanitizeText, validateEmail, validatePhone, validateLength, normalizePhone } from '@/lib/sanitize'
import { checkRateLimit, getClientIP, RATE_LIMITS } from '@/lib/rate-limit'
import { leesToken } from '@/lib/lead-token'
import { BUSINESS, HOURS } from '@/lib/constants'

// Twee SMTP-verzendingen vanaf een koude start passen niet in de standaard 10 s
export const maxDuration = 30

/* Elke fase van het SMTP-gesprek krijgt hooguit acht seconden. Zonder deze
   grenzen wacht nodemailer minutenlang op een mailserver die niet antwoordt,
   en hing de bezoeker al die tijd aan een draaiend knopje. */
const SMTP_TIJDSLIMIET_MS = 8000

/* Klik-id's van Google Ads (gclid, gbraid, wbraid): alleen letters, cijfers,
   _ en -, hooguit 200 tekens. Alles wat daar niet aan voldoet wordt genegeerd. */
const KLIK_ID_SLEUTELS = ['gclid', 'gbraid', 'wbraid'] as const
const KLIK_ID_VORM = /^[A-Za-z0-9_-]{1,200}$/

export async function POST(request: NextRequest) {
  /* Alleen gevuld tussen het opstellen en het slagen van de mail aan de
     eigenaar. Faalt die mail, dan staan naam en nummer in de foutregel en is
     de aanvrager uit de Vercel-logs terug te bellen. Bewust geen andere
     velden: een log is geen plek voor een adres of een e-mailadres. */
  let nietBezorgd: { naam: string; telefoon: string } | null = null

  try {
    if (!process.env.SMTP_HOST || !process.env.SMTP_TO) {
      console.error('[API Error - Afspraak] SMTP-omgevingsvariabelen ontbreken (SMTP_HOST/SMTP_TO)')
      return NextResponse.json(
        { error: `E-mail kon niet worden verzonden. Bel ons direct op ${BUSINESS.PHONE}.` },
        { status: 503 }
      )
    }
    // Rate limiting
    const clientIP = getClientIP(request)
    const rateLimitResult = checkRateLimit(`afspraak:${clientIP}`, RATE_LIMITS.afspraak)

    if (!rateLimitResult.success) {
      return NextResponse.json(
        { error: 'Te veel verzoeken. Probeer het over een minuut opnieuw.' },
        {
          status: 429,
          headers: {
            'Retry-After': String(Math.ceil((rateLimitResult.resetTime - Date.now()) / 1000)),
            'X-RateLimit-Limit': String(RATE_LIMITS.afspraak.limit),
            'X-RateLimit-Remaining': '0',
            'X-RateLimit-Reset': String(rateLimitResult.resetTime),
          }
        }
      )
    }

    const body = await request.json()
    const { adres, postcode, plaats, onvoltooidGemeld } = body

    /* Stap 1 is al door de server gevalideerd en ondertekend. Zit er een
       geldig token bij, dan zijn díe waarden de waarheid: ze kunnen onderweg
       niet meer zijn aangepast. Zonder token — een oud tabblad, JavaScript
       dat niet laadde, een bot — vallen we terug op de velden uit de body,
       zodat een aanvraag nooit verloren gaat op een technisch detail. */
    const lead = leesToken(body?.token)
    const naam = lead ? lead.naam : body?.naam
    const telefoon = lead ? lead.telefoon : body?.telefoon
    const email = lead ? lead.email : body?.email
    const probleem = lead ? lead.probleem : body?.probleem

    /* Het lokveld voor bots. Een gevuld veld gooide de aanvraag hier weg, met
       een 200 zodat de bot niets leerde. Maar het veld heette "website" en
       werd ook door autofill en wachtwoordmanagers gevuld: een echte bezoeker
       kreeg dan de bedankpagina terwijl er geen mail uitging. Een verloren
       klant is duurder dan een spambericht in de mailbox, dus de aanvraag
       wordt nu altijd gemaild, met "[mogelijk spam]" vooraan in het onderwerp.
       counted:false blijft: zo'n aanvraag telt niet als Ads-conversie. De rem
       op echte bots is de rate limit hierboven. `website` wordt nog gelezen
       voor tabbladen die de oude versie van het formulier open hebben. */
    const mogelijkSpam = Boolean(body?.controle || body?.website || lead?.verdacht)
    if (mogelijkSpam) {
      console.warn('[Lokveld] het verborgen veld was gevuld, aanvraag wordt gemaild als mogelijk spam')
    }

    // Alleen naam en telefoonnummer zijn verplicht. Hiervoor stonden alle
    // zeven velden verplicht: met adres, postcode, woonplaats, e-mailadres en
    // een omschrijving van tien tekens erbij, op een telefoon, voor een
    // doelgroep van zeventig-plussers. Die pagina haakte voor 83% af terwijl
    // er boven het formulier staat dat wij terugbellen om een moment af te
    // spreken — het adres kan dus ook aan de telefoon. De velden hieronder
    // worden verderop al als optioneel behandeld (optAdres, optPostcode,
    // optPlaats, optEmail, optProbleem met "(niet ingevuld)" als terugval),
    // dus hier hoefde alleen de verplichtstelling weg.
    // Het e-mailadres is sinds 2026-11-16 wél verplicht, maar die eis wordt
    // afgedwongen in /api/afspraak/stap1: daar komt de bezoeker niet langs
    // zonder adres. Hier staat hij bewust niet in de verplichte lijst. Deze
    // route krijgt een aanvraag die al compleet is, inclusief het woonadres,
    // en die mag niet afketsen op een veld dat alleen kan ontbreken als stap 1
    // technisch faalde. Een lead weggooien is duurder dan een lead zonder
    // e-mailadres.
    const verplicht: Array<[unknown, string]> = [
      [naam, 'naam'], [telefoon, 'telefoonnummer'],
    ]
    const ontbreekt = verplicht.filter(([v]) => typeof v !== 'string' || !v.trim()).map(([, label]) => label)
    if (ontbreekt.length > 0) {
      return NextResponse.json(
        { error: `Vul alle velden in (ontbreekt: ${ontbreekt.join(', ')})` },
        { status: 400 }
      )
    }

    const optEmail = typeof email === 'string' ? email.trim() : ''
    const optAdres = typeof adres === 'string' ? adres.trim() : ''
    const optPostcode = typeof postcode === 'string' ? postcode.trim() : ''
    const optPlaats = typeof plaats === 'string' ? plaats.trim() : ''
    const optProbleem = typeof probleem === 'string' ? probleem.trim() : ''

    // Validatie - Length limits.
    // validateLength() keurt een lege string af (hij eist length > 0), dus de
    // optionele velden mogen er alleen langs als ze iets bevatten. Zolang alle
    // zeven velden verplicht waren viel dat niet op; sinds alleen naam en
    // telefoon verplicht zijn, liet een leeg adresveld de hele aanvraag
    // stuklopen op "een of meerdere velden zijn te lang". De helper zelf blijft
    // ongemoeid: offerte gebruikt hem met verplichte velden.
    // Het telefoonnummer wordt op het genormaliseerde nummer getoetst: spaties,
    // streepjes en haakjes tellen niet mee, anders kreeg "+31 (0)6 - 12 34 56 78"
    // de melding "te lang". De ruwe invoer houdt een ruime bovengrens.
    const binnenLengte = (v: string, max: number) => v === '' || validateLength(v, max)
    if (!validateLength(naam.trim(), 100) ||
        !validateLength(normalizePhone(telefoon.trim()), 20) || telefoon.trim().length > 40 ||
        !binnenLengte(optEmail, 254) ||
        !binnenLengte(optAdres, 120) ||
        !binnenLengte(optPostcode, 10) ||
        !binnenLengte(optPlaats, 80) ||
        !binnenLengte(optProbleem, 2000)) {
      return NextResponse.json(
        { error: 'Een of meerdere velden zijn te lang' },
        { status: 400 }
      )
    }

    if (optEmail && !validateEmail(optEmail)) {
      return NextResponse.json(
        { error: 'Ongeldig e-mailadres' },
        { status: 400 }
      )
    }

    if (optPostcode && !/^[1-9]\d{3}\s?[A-Za-z]{2}$/.test(optPostcode)) {
      return NextResponse.json(
        { error: 'Ongeldige postcode' },
        { status: 400 }
      )
    }

    if (!validatePhone(telefoon)) {
      return NextResponse.json(
        { error: 'Ongeldig telefoonnummer (gebruik Nederlands formaat)' },
        { status: 400 }
      )
    }

    // Sanitize inputs
    const safeNaam = sanitizeHtml(naam.trim())
    const safeTelefoon = sanitizeHtml(telefoon.trim())
    const NIET_INGEVULD = '(niet ingevuld)'
    const safeEmail = optEmail ? sanitizeHtml(optEmail.toLowerCase()) : ''
    const safeProbleem = optProbleem ? sanitizeHtml(optProbleem) : NIET_INGEVULD
    const safeAdres = optAdres ? sanitizeHtml(optAdres) : ''
    const safePostcode = optPostcode ? sanitizeHtml(optPostcode.toUpperCase()) : ''
    const safePlaats = optPlaats ? sanitizeHtml(optPlaats) : ''

    const textNaam = sanitizeText(naam.trim())
    const textTelefoon = sanitizeText(telefoon.trim())
    const textEmail = optEmail ? sanitizeText(optEmail.toLowerCase()) : NIET_INGEVULD
    const textProbleem = optProbleem ? sanitizeText(optProbleem) : NIET_INGEVULD
    const textAdres = optAdres ? sanitizeText(optAdres) : ''
    const textPostcode = optPostcode ? sanitizeText(optPostcode.toUpperCase()) : ''
    const textPlaats = optPlaats ? sanitizeText(optPlaats) : ''
    const hasAdres = Boolean(textAdres || textPostcode || textPlaats)
    const adresRegel = hasAdres ? `${textAdres}${textAdres && (textPostcode || textPlaats) ? ', ' : ''}${textPostcode} ${textPlaats}`.trim() : NIET_INGEVULD
    const safeAdresRegel = hasAdres ? `${safeAdres}${safeAdres && (safePostcode || safePlaats) ? ', ' : ''}${safePostcode} ${safePlaats}`.trim() : NIET_INGEVULD
    const mapsUrl = hasAdres
      ? 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(adresRegel)
      : ''

    /* Het klik-id van de advertentie, als de bezoeker via Google Ads kwam.
       Hiermee is een aanvraag in de mailbox terug te voeren op de klik in het
       account. De vorm is hierboven vastgelegd; na die toets bevat de waarde
       niets wat in HTML of platte tekst nog kwaad kan. */
    const ruweKlikIds: Record<string, unknown> =
      body?.klikId && typeof body.klikId === 'object' ? body.klikId : {}
    const klikIds = KLIK_ID_SLEUTELS.flatMap((sleutel) => {
      const waarde = ruweKlikIds[sleutel]
      return typeof waarde === 'string' && KLIK_ID_VORM.test(waarde) ? [`${sleutel}: ${waarde}`] : []
    })

    // Create transporter
    const port = parseInt(process.env.SMTP_PORT || '587')
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: port,
      secure: port === 465,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
      connectionTimeout: SMTP_TIJDSLIMIET_MS,
      greetingTimeout: SMTP_TIJDSLIMIET_MS,
      socketTimeout: SMTP_TIJDSLIMIET_MS,
    })

    // Email naar jou (admin)
    const adminMailOptions = {
      from: process.env.SMTP_FROM,
      to: process.env.SMTP_TO,
      /* Is er al een "niet afgemaakt"-melding de deur uit, dan is dit geen
         nieuwe aanvraag maar het vervolg erop. Zelfde kenmerk in het
         Message-ID, zodat de twee in de mailbox één draad vormen en dezelfde
         klant niet twee keer gebeld wordt. */
      ...(lead
        ? {
            messageId: `<afgerond-${lead.id}@computerhulpzh.nl>`,
            references: `<lead-${lead.id}@computerhulpzh.nl>`,
            inReplyTo: `<lead-${lead.id}@computerhulpzh.nl>`,
          }
        : {}),
      // Nummer in de onderwerpregel: dan is terugbellen mogelijk zonder de
      // mail te openen.
      subject: (mogelijkSpam ? '[mogelijk spam] ' : '') + (onvoltooidGemeld === true
        ? `AFGEROND (was gemeld als niet afgemaakt): ${textNaam} — ${textTelefoon}`
        : `Nieuwe hulpvraag: ${textNaam} — ${textTelefoon}`),
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <style>
              body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
              .container { max-width: 600px; margin: 0 auto; padding: 20px; }
              .header { background: linear-gradient(135deg, #2563eb 0%, #1e40af 100%); color: white; padding: 30px 20px; border-radius: 10px 10px 0 0; text-align: center; }
              .header h1 { margin: 0; font-size: 24px; }
              .content { background: #f9fafb; padding: 30px 20px; border: 1px solid #e5e7eb; }
              .info-box { background: white; padding: 20px; border-radius: 8px; margin-bottom: 20px; border-left: 4px solid #2563eb; }
              .field { margin-bottom: 15px; }
              .label { font-weight: bold; color: #1f2937; font-size: 14px; text-transform: uppercase; letter-spacing: 0.5px; }
              .value { color: #4b5563; margin-top: 5px; font-size: 16px; }
              .problem-box { background: #fef3c7; padding: 15px; border-radius: 6px; border-left: 4px solid #f59e0b; margin-top: 10px; white-space: pre-wrap; }
              .action-buttons { margin-top: 25px; text-align: center; }
              .button { display: inline-block; background: #10b981; color: white; padding: 14px 30px; text-decoration: none; border-radius: 8px; margin: 5px; font-weight: bold; }
              .footer { text-align: center; padding: 20px; color: #6b7280; font-size: 14px; border-top: 2px solid #e5e7eb; margin-top: 20px; }
            </style>
          </head>
          <body>
            <div class="container">
              <div class="header">
                <h1>Nieuwe Hulpvraag</h1>
                <p style="margin: 5px 0 0 0; opacity: 0.9;">Er is een nieuwe hulpvraag binnengekomen</p>
              </div>
              <div class="content">
                <div class="info-box">
                  <div class="field">
                    <div class="label">Klant</div>
                    <div class="value">${safeNaam}</div>
                  </div>
                  <div class="field">
                    <div class="label">Telefoon</div>
                    <div class="value"><a href="tel:${safeTelefoon}" style="color: #2563eb; font-weight: bold; font-size: 18px;">${safeTelefoon}</a></div>
                  </div>
                  <div class="field">
                    <div class="label">Email</div>
                    <div class="value">${safeEmail ? `<a href="mailto:${safeEmail}" style="color: #2563eb;">${safeEmail}</a>` : NIET_INGEVULD}</div>
                  </div>
                  <div class="field">
                    <div class="label">Adres</div>
                    <div class="value">
                      ${safeAdresRegel}${mapsUrl ? `<br><a href="${mapsUrl}" style="color: #2563eb; font-size: 14px;">Open in Google Maps</a>` : ''}
                    </div>
                  </div>
                  ${klikIds.length > 0 ? `<div class="field">
                    <div class="label">Advertentieklik-id</div>
                    <div class="value" style="font-size: 13px; word-break: break-all;">${klikIds.join('<br>')}</div>
                  </div>` : ''}
                </div>

                <div class="info-box">
                  <div class="label">Probleem</div>
                  <div class="problem-box">${safeProbleem}</div>
                </div>

                <div class="action-buttons">
                  <a href="tel:${safeTelefoon}" class="button">Bel Klant</a>
                  ${safeEmail ? `<a href="mailto:${safeEmail}" class="button" style="background: #3b82f6;">Stuur Email</a>` : ''}
                </div>
              </div>
              <div class="footer">
                <p><strong>${BUSINESS.NAME}</strong></p>
                <p>${BUSINESS.PHONE} | ${BUSINESS.EMAIL}</p>
              </div>
            </div>
          </body>
        </html>
      `,
      text: `
Nieuwe Hulpvraag

Naam: ${textNaam}
Telefoon: ${textTelefoon}
Email: ${textEmail}
Adres: ${adresRegel}
${klikIds.length > 0 ? `Advertentieklik-id: ${klikIds.join(', ')}\n` : ''}
Probleem:
${textProbleem}

Neem zo snel mogelijk contact op!
      `,
    }

    // Email naar klant (bevestiging)
    const customerMailOptions = {
      from: process.env.SMTP_FROM,
      to: safeEmail,
      subject: 'Bevestiging hulpvraag - Computerhulp Zuid-Holland',
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <style>
              body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
              .container { max-width: 600px; margin: 0 auto; padding: 20px; }
              .header { background: linear-gradient(135deg, #2563eb 0%, #1e40af 100%); color: white; padding: 30px 20px; text-align: center; border-radius: 10px 10px 0 0; }
              .header h1 { margin: 0; font-size: 24px; }
              .content { background: #f9fafb; padding: 30px 20px; border: 1px solid #e5e7eb; }
              .highlight-box { background: #eff6ff; padding: 20px; border-radius: 8px; border-left: 4px solid #2563eb; margin: 20px 0; }
              .info-box { background: white; padding: 20px; border-radius: 8px; margin: 20px 0; }
              .button { display: inline-block; background: #2563eb; color: white; padding: 14px 35px; text-decoration: none; border-radius: 8px; margin: 20px 0; font-weight: bold; text-align: center; }
              .footer { text-align: center; padding: 20px; color: #6b7280; font-size: 14px; border-top: 2px solid #e5e7eb; margin-top: 20px; }
              ul { padding-left: 20px; }
              li { margin: 10px 0; }
            </style>
          </head>
          <body>
            <div class="container">
              <div class="header">
                <h1>Computerhulp Zuid-Holland</h1>
              </div>
              <div class="content">
                <h2 style="text-align: center; color: #1f2937;">Uw hulpvraag is ontvangen</h2>

                <p style="font-size: 16px;">Beste ${safeNaam},</p>

                <p style="font-size: 16px;">
                  Bedankt voor uw hulpvraag. We bellen u <strong>terug</strong> (tussen ${HOURS.OPEN} en ${HOURS.CLOSE} uur). Vaak vandaag of morgen geholpen.
                </p>

                <div class="info-box">
                  <h3 style="margin-top: 0; color: #1f2937;">Wat gebeurt er nu?</h3>
                  <ul>
                    <li>We bellen u om uw probleem te bespreken</li>
                    <li>Samen plannen we een afspraak in</li>
                    <li>Onze HBO ICT-student komt bij u thuis</li>
                  </ul>
                </div>

                <div class="highlight-box">
                  <p style="margin: 0;"><strong>Spoed?</strong> Bel ons direct op <a href="${BUSINESS.PHONE_HREF}" style="color: #2563eb; font-weight: bold;">${BUSINESS.PHONE}</a></p>
                  <p style="margin: 5px 0 0 0; font-size: 14px; color: #6b7280;">We zijn bereikbaar van 08:00 tot 22:00, 7 dagen per week.</p>
                </div>

                <p style="font-size: 16px;">
                  Met vriendelijke groet,<br>
                  <strong>${BUSINESS.NAME}</strong>
                </p>
              </div>
              <div class="footer">
                <p><strong>${BUSINESS.NAME}</strong></p>
                <p>${BUSINESS.PHONE} | ${BUSINESS.EMAIL}</p>
                <p>KvK: ${BUSINESS.KVK}</p>
              </div>
            </div>
          </body>
        </html>
      `,
      text: `
Beste ${textNaam},

Bedankt voor uw hulpvraag. We bellen u terug (tussen ${HOURS.OPEN} en ${HOURS.CLOSE} uur). Vaak vandaag of morgen geholpen.

Wat gebeurt er nu?
- We bellen u om uw probleem te bespreken
- Samen plannen we een afspraak in
- Onze HBO ICT-student komt bij u thuis

Spoed? Bel ons direct op ${BUSINESS.PHONE}
We zijn bereikbaar van ${HOURS.LABEL}.

Met vriendelijke groet,
${BUSINESS.NAME}

${BUSINESS.PHONE} | ${BUSINESS.EMAIL}
KvK: ${BUSINESS.KVK}
      `,
    }

    /* Alleen de mail aan de eigenaar bepaalt of de aanvraag binnen is. Zodra
       die weg is, krijgt de browser antwoord. De bevestiging aan de klant
       gaat daarna pas uit, via after(): die loopt door nadat het antwoord is
       verstuurd. Eerst wachtte de bezoeker op beide mails, en bij een trage
       mailserver gaf de browser het op terwijl de aanvraag al in de mailbox
       stond. De bevestiging mag stil mislukken (typfout in het e-mailadres,
       greylisting): de aanvraag is tóch binnen. */
    nietBezorgd = { naam: textNaam, telefoon: textTelefoon }
    await transporter.sendMail(adminMailOptions)
    nietBezorgd = null

    /* De bevestiging gaat alleen uit bij een geldig token uit stap 1 en als
       het lokveld leeg is. Zonder die voorwaarde kon iedereen deze route
       gebruiken om een mail met onze naam naar een willekeurig adres te sturen
       (audit 3 dec 2026, J-03). De aanvraag zelf komt altijd binnen; alleen de
       klantbevestiging blijft dan achterwege. */
    if (safeEmail && lead && !mogelijkSpam) {
      after(async () => {
        try {
          await transporter.sendMail(customerMailOptions)
        } catch (mailError) {
          console.error('[API Warning - Afspraak] Klantbevestiging niet verzonden', {
            error: mailError instanceof Error ? mailError.message : 'Unknown error',
          })
        }
      })
    }

    return NextResponse.json(
      mogelijkSpam
        ? { message: 'Hulpvraag succesvol verzonden!', counted: false }
        : { message: 'Hulpvraag succesvol verzonden!' },
      { status: 200 }
    )
  } catch (error) {
    console.error('[API Error - Afspraak]', {
      endpoint: '/api/afspraak',
      error: error instanceof Error ? error.message : 'Unknown error',
      timestamp: new Date().toISOString(),
      // Alleen aanwezig als de mail aan de eigenaar niet is aangekomen: bel deze aanvrager terug.
      ...(nietBezorgd ? { aanvragerTerugbellen: nietBezorgd } : {}),
    })

    // Alle mailserverfouten (verbinding, login, time-out) als 503 met belnummer, niet als vage 500
    const code = typeof (error as { code?: unknown })?.code === 'string' ? (error as { code: string }).code : ''
    const mailFault = ['EAUTH', 'ECONNECTION', 'ECONNREFUSED', 'ETIMEDOUT', 'ESOCKET', 'EDNS', 'EENVELOPE'].includes(code)
    if (mailFault || (error instanceof Error && (error.message.includes('SMTP') || error.message.includes('ECONNREFUSED') || error.message.includes('Invalid login')))) {
      return NextResponse.json(
        { error: `E-mail kon niet worden verzonden. Probeer het later opnieuw of bel ons direct op ${BUSINESS.PHONE}.` },
        { status: 503 }
      )
    }

    return NextResponse.json(
      { error: `Er is een fout opgetreden. Probeer het opnieuw of bel ons direct op ${BUSINESS.PHONE}.` },
      { status: 500 }
    )
  }
}
