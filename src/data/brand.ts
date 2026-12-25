export const BRAND = {
  name: 'Empire Lebuu',
  tagline: 'Élégance, Mode et Aura',
  subtitle: "L'élégance pour toujours",
  siteUrl: 'https://empirelebuu.netlify.app',
  logoTransparent: '/logo-transparent.png',
  logoOpaque: '/logo.png',
  logoWidth: 635,
  logoHeight: 572,
  whatsappNumber: '221786305685',
  whatsappDisplay: '+221 78 630 56 85',
  whatsappUrl: 'https://wa.me/221786305685',
  instagramUrl: 'https://www.instagram.com/empirelebuu.34/',
  instagramHandle: '@empirelebuu.34',
  snapchatUrl: 'https://www.snapchat.com/add/empirelebuu.34',
  snapchatHandle: 'empirelebuu.34',
  cartStorageKey: 'empire-lebuu-cart-v1',
  currencyCode: 'XOF' as const,
}

export const BRAND_COLORS = {
  obsidian: '#0a0a0a',
  elevated: '#111111',
  surface: '#1a1a1a',
  gold: '#c9a86c',
  goldLight: '#e0c38e',
  ivory: '#f5f0eb',
  muted: '#a09585',
  wa: '#25d366',
} as const

export const NAV_LINKS = [
  { label: 'Accueil', href: '#accueil' },
  { label: 'Homme', href: '#catalogue', category: 'HOMME' as const },
  { label: 'Femme', href: '#catalogue', category: 'FEMME' as const },
  { label: 'Unisexe', href: '#catalogue', category: 'UNISEXE' as const },
  { label: 'Collections', href: '#collections' },
  { label: 'À propos', href: '#maison' },
]

export const PRICE_FORMATTER = new Intl.NumberFormat('fr-FR', {
  style: 'currency',
  currency: BRAND.currencyCode,
  maximumFractionDigits: 0,
})

export function formatPrice(amount: number): string {
  return PRICE_FORMATTER.format(amount)
}
