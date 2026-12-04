import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Primary brand — vertrouwen & actie
        primary: {
          50: '#eff6ff',
          100: '#dbeafe',
          200: '#bfdbfe',
          300: '#93c5fd',
          400: '#60a5fa',
          500: '#3b82f6',
          600: '#2563eb',
          700: '#1d4ed8',
          800: '#1e40af',
          900: '#1e3a8a',
        },
        // Hier stonden nog twee schalen: `accent` (oranje) en `action` (groen).
        // Beide zijn verwijderd nadat een zoekactie over app/, components/ en
        // lib/ liet zien dat geen enkele klasse ze nog gebruikte. De eigenaar
        // wil één merkkleur: alle knoppen en vinkjes zijn blauw.
        //
        // Groen heeft op deze site nog maar een paar taken, en die komen uit de
        // standaardkleuren van Tailwind, niet uit een eigen schaal: de
        // bevestiging na een verzonden offerte (daar betekent groen 'gelukt',
        // niet 'merk'), het nagebootste browservenster op /website-laten-maken
        // en het WhatsApp-logo. Voeg dus geen tweede merkschaal toe.
        // Eén zachte paginakleur. Wit = kaart, surface = achtergrond.
        // Daardoor lezen kaarten als losse objecten in plaats van als
        // vlakken die in de pagina oplossen.
        surface: '#f4f5f7',
        // Neutral ink — zachter dan pure black, warmer dan slate
        ink: {
          50: '#fafafa',
          100: '#f5f5f4',
          200: '#e7e5e4',
          300: '#d6d3d1',
          400: '#a8a29e',
          500: '#78716c',
          600: '#57534e',
          700: '#44403c',
          800: '#292524',
          900: '#1c1917',
        },
      },
      fontFamily: {
        // Zelfde stack als de referentiesite: het systeemlettertype (Segoe UI op Windows,
        // SF op Mac). Geen webfont-download meer, tekst staat er direct.
        sans: ['system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
      },
      // Font-size schaal overgenomen van hulpmetit-nextgen (groter dan Tailwind default,
      // betere leesbaarheid voor senior doelgroep).
      // Lopende tekst krijgt ruime regelafstand (1.7). Dat is waar een
      // pagina lucht van krijgt en het scheelt onze doelgroep echt moeite.
      // Koppen blijven juist dicht op elkaar staan.
      // Tekstschaal van de referentiesite (computerhulpnh.nl): compactere
      // lopende tekst (0,9-0,95rem), leadtekst 1,22rem, koppen 2rem en groter.
      // sm en base stonden onder de browserstandaard (14px en 15,2px). Voor een
      // publiek van 60+ dat de helft van de bijregels en formulierlabels in
      // text-sm leest is dat te klein; nu 15px en 16px.
      fontSize: {
        'xs':   ['0.75rem',   { lineHeight: '1.5' }],   // 12px
        'sm':   ['1rem',      { lineHeight: '1.6' }],   // 16px: niets wat iemand moet lezen staat kleiner
        'base': ['1rem',      { lineHeight: '1.7' }],   // 16px
        'lg':   ['1.05rem',   { lineHeight: '1.7' }],   // 16,8px
        'xl':   ['1.22rem',   { lineHeight: '1.75' }],  // 19,5px
        '2xl':  ['1.5rem',    { lineHeight: '1.3' }],   // 24px
        '3xl':  ['2rem',      { lineHeight: '1.2' }],   // 32px
        '4xl':  ['2.7rem',    { lineHeight: '1.1' }],   // 43px
        '5xl':  ['3.5rem',    { lineHeight: '1.06' }],  // 56px
        '6xl':  ['5.1rem',    { lineHeight: '1.06' }],  // 82px
      },
      // Rondere hoeken dan Tailwind standaard geeft. Eén stap zachter over
      // de hele lijn, zodat kaarten en knoppen minder hard ogen zonder dat
      // er 219 losse klassen aangepast hoeven te worden.
      borderRadius: {
        'md':  '0.5rem',    // 8px  (was 6)
        'lg':  '0.625rem',  // 10px (was 8)
        'xl':  '0.875rem',  // 14px (was 12)
        '2xl': '1.25rem',   // 20px (was 16)
        '3xl': '1.75rem',   // 28px (was 24)
      },
      letterSpacing: {
        tightest: '-0.04em',
        'display-tight': '-0.025em',
      },
      // Grote, zachte schaduwen met een blauwzwarte tint (slate-900) in
      // plaats van krappe grijze randjes. Dat is wat een witte kaart op een
      // grijze achtergrond echt laat drijven.
      boxShadow: {
        'card-hover': '0 20px 40px -12px rgb(37 99 235 / 0.15)',
        // Diepte (4 dec 2026, eigenaar: "iets 3d"). Gelaagd: een lichtrand
        // bovenin (inset) als een rand die licht vangt, dan een korte harde
        // schaduw direct onder de kaart en een lange zachte verder weg. Getint
        // naar het merkblauw in plaats van grijs, zodat het niet vuil oogt.
        'soft': 'inset 0 1px 0 rgb(255 255 255 / 0.9), 0 1px 2px rgb(30 58 138 / 0.06), 0 4px 10px -2px rgb(30 58 138 / 0.08), 0 16px 32px -14px rgb(30 58 138 / 0.18)',
        'soft-lg': 'inset 0 1px 0 rgb(255 255 255 / 0.9), 0 2px 4px rgb(30 58 138 / 0.06), 0 14px 28px -8px rgb(30 58 138 / 0.16), 0 36px 64px -24px rgb(30 58 138 / 0.32)',
        // Voor iconvlakken en nummerbolletjes: licht van boven, schaduw van
        // onder, zodat ze als een knopje uit het vlak komen.
        'depth': 'inset 0 1px 0 rgb(255 255 255 / 0.35), inset 0 -3px 0 rgb(15 23 42 / 0.18), 0 8px 18px -6px rgb(37 99 235 / 0.55)',
        'panel': '0 18px 60px rgb(15 23 42 / 0.08), 0 2px 8px rgb(15 23 42 / 0.04)',
      },
      backgroundImage: {
        'gradient-primary': 'linear-gradient(135deg, #2563eb 0%, #1e40af 100%)',
        'subtle-grid': 'radial-gradient(circle at 1px 1px, rgb(0 0 0 / 0.04) 1px, transparent 0)',
      },
    },
  },
  plugins: [],
}
export default config
