import './globals.css'
import SiteChromeWrapper from '@/components/SiteChromeWrapper'
import {
  SITE_NAME,
  SITE_TAGLINE,
  siteUrl,
} from '@/lib/site'

const FALLBACK_EMAIL = 'doubleapublicrelations@gmail.com'
const FALLBACK_LINKEDIN = 'https://www.linkedin.com/company/double-a-public-relations'

export const metadata = {
  metadataBase: new URL(siteUrl()),
  title: {
    default: `${SITE_NAME} — ${SITE_TAGLINE}`,
    template: `%s | ${SITE_NAME}`,
  },
  description: 'Boutique strategic communications and public relations consultancy in Nairobi, Kenya. Strategic communications, public relations, media relations, digital communications and media production.',
  keywords: [
    'public relations kenya', 'PR agency nairobi', 'strategic communications kenya',
    'media relations kenya', 'double a public relations', 'communications consultancy nairobi',
    'digital communications kenya', 'crisis communication kenya', 'media production kenya',
  ],
  applicationName: SITE_NAME,
  robots: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
  openGraph: {
    siteName: SITE_NAME,
    type: 'website',
    locale: 'en_KE',
    url: '/',
  },
  twitter: { card: 'summary_large_image' },
}

export const viewport = { themeColor: '#0B0B0D' }

const schemaJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      name: SITE_NAME,
      url: siteUrl(),
      logo: { '@type': 'ImageObject', url: `${siteUrl()}/logo.svg` },
      description: 'Boutique strategic communications and public relations consultancy in Nairobi, Kenya.',
      email: FALLBACK_EMAIL,
      telephone: '+254726134512',
      address: { '@type': 'PostalAddress', addressLocality: 'Nairobi', addressCountry: 'KE' },
      sameAs: [FALLBACK_LINKEDIN],
    },
    {
      '@type': 'WebSite',
      name: SITE_NAME,
      url: siteUrl(),
    },
  ],
}

const themeInit = `(function(){try{var t=localStorage.getItem('theme');if(t==='dark')document.documentElement.dataset.theme='dark'}catch(e){}})()`

export default function RootLayout({ children }) {
  return (
    <html lang="en-KE" data-theme="light" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,500;0,9..144,600;0,9..144,700;1,9..144,400;1,9..144,500;1,9..144,600&family=Manrope:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaJsonLd) }}
        />
      </head>
      <body>
        <SiteChromeWrapper>{children}</SiteChromeWrapper>
      </body>
    </html>
  )
}
