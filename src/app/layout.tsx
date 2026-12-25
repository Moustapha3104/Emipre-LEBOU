import type { Metadata, Viewport } from 'next'
import { BRAND } from '@/data/brand'
import './globals.css'

export const viewport: Viewport = {
  themeColor: '#0a0a0a',
  width: 'device-width',
  initialScale: 1,
}

export const metadata: Metadata = {
  metadataBase: new URL(BRAND.siteUrl),
  title: `${BRAND.name} — ${BRAND.tagline}`,
  description:
    'Showroom digital 3D Empire Lebuu : découvrez les collections Homme, Femme et Unisexe, explorez les pièces suspendues et préparez votre sélection via WhatsApp.',
  icons: {
    icon: BRAND.logoTransparent,
  },
  openGraph: {
    title: `${BRAND.name} — ${BRAND.tagline}`,
    description:
      'Showroom digital immersif Empire Lebuu : collections Homme, Femme et Unisexe. Commande directe via WhatsApp.',
    type: 'website',
    images: [{ url: '/hero-photo.jpg' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${BRAND.name} — ${BRAND.tagline}`,
    description:
      'Showroom digital immersif Empire Lebuu : collections Homme, Femme et Unisexe.',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&family=Inter:wght@300;400;500;600&display=swap"
        />
      </head>
      <body className="bg-[#0a0a0a] text-[#f5f0eb] antialiased">{children}</body>
    </html>
  )
}
