import type { Metadata, Viewport } from 'next'
import './globals.css'
import Script from 'next/script'
import { Analytics } from '@vercel/analytics/next'
import { SpeedInsights } from '@vercel/speed-insights/next'
import LayoutShell from '@/components/layout/LayoutShell'
import { SvgSprite } from '@/components/icons'
import { BUSINESS, PRICING, OG_IMAGE } from '@/lib/constants'

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || BUSINESS.URL),
  title: {
    default: `${BUSINESS.NAME} | Computerhulp aan huis`,
    template: '%s',
  },
  description: `Problemen met computer, laptop, printer, e-mail of wifi? Vaak op dezelfde dag of de volgende dag, met flexibele afspraken in heel ${BUSINESS.REGION}. €56 voor het eerste bezoek van 3 kwartier, inclusief ${PRICING.TRAVEL} voorrijkosten en btw. Daarna ${PRICING.PER_QUARTER} per kwartier. Bel ${BUSINESS.PHONE}.`,
  authors: [{ name: BUSINESS.NAME }],
  creator: BUSINESS.NAME,
  publisher: BUSINESS.NAME,
  formatDetection: {
    email: true,
    address: true,
    telephone: true,
  },
  openGraph: {
    images: OG_IMAGE,
    type: 'website',
    locale: 'nl_NL',
    url: BUSINESS.URL,
    siteName: BUSINESS.NAME,
    title: `${BUSINESS.NAME} | Computerhulp aan huis, vaak op dezelfde dag of de volgende dag, met flexibele afspraken`,
    description: `Computer, laptop, printer of wifi problemen? Vaak op dezelfde dag of de volgende dag bij u thuis in ${BUSINESS.REGION}.`,
  },
  /* Alleen het kaarttype; titel en beschrijving erven per pagina uit Open Graph. */
  twitter: {
    card: 'summary_large_image',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1}},
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '32x32' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
    ],
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ]}}

/* Browserbalk in dezelfde tint als de pagina-achtergrond; viewport-fit zodat
   env(safe-area-inset-*) werkt op telefoons met een notch. */
export const viewport: Viewport = {
  // Gelijk aan --color-page in globals.css; metadata kan geen CSS-variabele lezen.
  themeColor: '#f5f7fb',
  colorScheme: 'light',
  viewportFit: 'cover',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children}: {
  children: React.ReactNode
}) {
  const gaId = process.env.NEXT_PUBLIC_GA_ID

  return (
    /* suppressHydrationWarning hoort hier: het inline script hieronder zet
       data-consent op <html> vóór React hydrateert, dus dat attribuut staat
       per definitie wél in de client-DOM en niet in de server-HTML. Zonder
       deze vlag meldt React dat als mismatch. Geldt alleen voor dit element,
       niet voor de rest van de boom. */
    <html lang="nl" className="scroll-smooth" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        {/* DNS Prefetch & Preconnect for Performance */}
        <link rel="dns-prefetch" href="https://www.googletagmanager.com" />
        <link rel="dns-prefetch" href="https://www.google-analytics.com" />
        <link rel="dns-prefetch" href="https://googleads.g.doubleclick.net" />
        <link rel="dns-prefetch" href="https://www.googleadservices.com" />

        <link rel="preconnect" href="https://www.googletagmanager.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://www.google-analytics.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://googleads.g.doubleclick.net" crossOrigin="anonymous" />

        {/* Consent Mode v2 default, MOET vóór GTM laden. Alles default 'denied',
            CookieConsent component upgradet naar 'granted' bij accept.

            Geen wait_for_update: een eerdere keuze wordt hieronder synchroon
            hersteld, dus er valt niets te wachten. Een wachtvenster zou alleen
            het conversie-event vertragen dat op een tel:-klik afgaat. */}
        <Script id="consent-default" strategy="beforeInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            window.gtag = function(){dataLayer.push(arguments);}
            gtag('consent', 'default', {
              'ad_storage': 'denied',
              'ad_user_data': 'denied',
              'ad_personalization': 'denied',
              'analytics_storage': 'denied',
              'functionality_storage': 'granted',
              'personalization_storage': 'denied',
              'security_storage': 'granted'
            });
            // 'advanced' consent mode: de tags vuren ALTIJD, ook bij een
            // bezoeker die de balk negeert of weigert. Zonder toestemming gaan
            // er alleen cookieloze pings uit: geen cookie, geen apparaat-id, en
            // daarvoor is geen toestemming nodig.
            //
            // ads_data_redaction staat met opzet op false en blijft dat. Met
            // true strooit Google de gclid uit die cookieloze pings, en dan is
            // een aanvraag of belklik van zo iemand aan geen enkele
            // advertentieklik te koppelen -- dat kostte op 12 nov 2026 de hele
            // belmeting. url_passthrough houdt de gclid in de URL, zodat de
            // koppeling ook zonder cookie overeind blijft.
            gtag('set', 'ads_data_redaction', false);
            gtag('set', 'url_passthrough', true);
            // Eerdere keuze herstellen vóór GTM evalueert, en vóór de eerste
            // paint markeren op <html> zodat de banner niet flitst bij
            // terugkerende bezoekers.
            try {
              var stored = localStorage.getItem('cookie-consent');
              if (stored) {
                document.documentElement.setAttribute('data-consent', stored);
              }
              if (stored === 'accepted') {
                gtag('consent', 'update', {
                  'ad_storage': 'granted',
                  'ad_user_data': 'granted',
                  'ad_personalization': 'granted',
                  'analytics_storage': 'granted',
                  'personalization_storage': 'granted'
                });
              }
            } catch(e) {}

            // Tijdstempel en config staan hier, vóór de klik-luisteraar, en
            // niet meer in de latere scripts. gtag.js werkt de wachtrij in
            // volgorde af: een gebeurtenis die vóór de config in de rij staat,
            // kent zijn bestemming nog niet. Met de config hier vooraan komt
            // ook een tik in de eerste seconden bij Google Ads en GA4 aan.
            gtag('js', new Date());
            gtag('config', 'AW-16733341823');
            ${gaId ? `gtag('config', '${gaId}');` : ''}

            // Klikken op bellen, WhatsApp en e-mail. Deze luisteraar stond in
            // een script dat pas na hydratie startte; wie in de eerste seconden
            // op het nummer tikte, werd niet gemeten. Hij zet alleen iets in de
            // wachtrij (dataLayer); verstuurd wordt het zodra gtag.js binnen is.
            //
            // Bellen: de klik gaat als beacon weg en de telefoon opent direct,
            // zonder preventDefault en zonder wachttijd. Maximaal één telling
            // per paginabezoek, zodat herhaald tikken niet dubbel telt. Alleen
            // op een aanraakscherm telt de klik als Ads-conversie: op een
            // computer opent een tel-link meestal niets, en Google Ads stuurde
            // daardoor op loze kliks. GA4 krijgt de klik altijd, met het
            // apparaattype erbij.
            //
            // Wie eerst het formulier verstuurde en daarna ook nog belt, is één
            // klant. Het formulier zet dan 'chzh-lead-afgerond' in
            // sessionStorage (LEAD_DONE_KEY in components/ConversionTracker.tsx)
            // en de belklik telt alleen nog als GA-gebeurtenis.
            //
            // WhatsApp en e-mail zijn alleen GA-gebeurtenissen, geen
            // Ads-conversies.
            var chzhCallCounted = false;
            document.addEventListener('click', function(e) {
              var t = e.target && e.target.closest ? e.target : null;
              if (!t) return;
              if (t.closest('a[href^="tel:"]')) {
                if (chzhCallCounted) return;
                chzhCallCounted = true;
                var touch = !!(window.matchMedia && window.matchMedia('(pointer: coarse)').matches);
                // Belangrijke gebeurtenis 'tel_click' in GA4
                gtag('event', 'tel_click', { 'event_category': 'contact', 'device': touch ? 'touch' : 'desktop', 'transport_type': 'beacon' });
                if (!touch) return;
                var leadDone = false;
                try { leadDone = sessionStorage.getItem('chzh-lead-afgerond') === '1'; } catch(err) {}
                if (leadDone) return;
                gtag('event', 'conversion', {
                  'send_to': 'AW-16733341823/KWVeCKj-u_gbEP-Qiqs-',
                  'value': 1.0,
                  'currency': 'EUR',
                  'transport_type': 'beacon'
                });
                return;
              }
              if (t.closest('a[href*="wa.me"]')) {
                gtag('event', 'whatsapp_click', { 'event_category': 'contact', 'transport_type': 'beacon' });
                return;
              }
              if (t.closest('a[href^="mailto:"]')) {
                gtag('event', 'email_click', { 'event_category': 'contact', 'transport_type': 'beacon' });
              }
            }, true);
          `}
        </Script>

        {/* Google Ads Tag (gtag.js). De stub hieronder staat er meteen, het script zelf laden we
            pas bij de eerste interactie of na 3,5 seconden: zo blokkeert het de eerste weergave niet.
            Alles wat vóór het laden gebeurt (consent, config, een belklik-conversie) staat in de
            dataLayer-wachtrij en wordt verstuurd zodra gtag.js binnen is. De config zelf en de
            klik-luisteraar staan in het vroege script hierboven. */}
        <Script id="google-ads" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            (function(){
              var loaded = false;
              function loadGtag(){
                if (loaded) return; loaded = true;
                var s = document.createElement('script');
                s.async = true;
                s.src = 'https://www.googletagmanager.com/gtag/js?id=AW-16733341823';
                document.head.appendChild(s);
                ['pointerdown','keydown','touchstart','scroll'].forEach(function(ev){
                  window.removeEventListener(ev, loadGtag, true);
                });
              }
              ['pointerdown','keydown','touchstart','scroll'].forEach(function(ev){
                window.addEventListener(ev, loadGtag, { capture: true, passive: true, once: true });
              });
              // Komt de bezoeker via een advertentie (gclid), dan meteen laden: de belklik is dan
              // vaak de eerste interactie en moet gemeten zijn vóór de telefoon-app opent.
              if (/[?&](gclid|gbraid|wbraid)=/.test(location.search)) { loadGtag(); }
              else { setTimeout(loadGtag, 3500); }
            })();
          `}
        </Script>

      </head>
      <body className="font-sans antialiased">
        <SvgSprite />
        <LayoutShell>
          {children}
        </LayoutShell>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  )
}
