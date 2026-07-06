import type { Metadata, Viewport } from 'next'
import { Inter, DM_Serif_Display } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const dmSerif = DM_Serif_Display({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-dm-serif',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'ARETÉ Proyectos Inmobiliarios | Consultoria en Normativa Urbana',
  description: 'Consultora especializada en normativa urbana, codigo de planeamiento y factibilidad de desarrollos inmobiliarios en Buenos Aires. Desde 1980.',
  metadataBase: new URL('https://areteproyectos.com.ar'),
  icons: {
    icon: '/arete-logo.png',
    apple: '/arete-logo.png',
  },
  openGraph: {
    type: 'website',
    locale: 'es_AR',
    siteName: 'ARETÉ Proyectos Inmobiliarios',
    title: 'ARETÉ Proyectos Inmobiliarios | Consultoria en Normativa Urbana',
    description: 'Consultora especializada en normativa urbana, codigo de planeamiento y factibilidad de desarrollos inmobiliarios en Buenos Aires. Desde 1980.',
    images: [
      {
        url: '/arete-logo.png',
        width: 1600,
        height: 1500,
        alt: 'ARETÉ Proyectos Inmobiliarios',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ARETÉ Proyectos Inmobiliarios',
    description: 'Consultora especializada en normativa urbana y factibilidad de desarrollos inmobiliarios en Buenos Aires.',
    images: ['/arete-logo.png'],
  },
}

export const viewport: Viewport = {
  themeColor: '#1a1612',
}

function OrganizationJsonLd() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: 'ARETÉ Proyectos Inmobiliarios',
    description: 'Consultora especializada en normativa urbana, codigo de planeamiento y factibilidad de desarrollos inmobiliarios en Buenos Aires.',
    url: 'https://areteproyectos.com.ar',
    foundingDate: '1980',
    areaServed: {
      '@type': 'City',
      name: 'Buenos Aires',
    },
    sameAs: [
      'https://www.instagram.com/areteproyectos',
      'https://www.linkedin.com/company/areteproyectos',
      'https://www.facebook.com/pages/Aret%C3%A9-en-Proyectos-Inmob/637931732944050',
    ],
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" data-scroll-behavior="smooth" className={`${inter.variable} ${dmSerif.variable}`}>
      <body className="font-sans antialiased">
        <a href="#main-content" className="skip-to-content">
          Saltar al contenido principal
        </a>
        {children}
        <OrganizationJsonLd />
        <Analytics />
      </body>
    </html>
  )
}
