import cmsLinenShirts from '@/content/products/la-collection-de-chemises-en-lin.json'

export type ProductCategory = 'HOMME' | 'FEMME' | 'UNISEXE'
export type CategoryFilter = 'TOUT' | ProductCategory

export interface Product {
  id: string
  slug: string
  name: string
  shortLabel?: string
  category: ProductCategory
  description: string
  fabric: string
  cut: string
  price: number
  isDemoPrice: boolean
  image: string
  alt: string
  /** Seconde photo réelle lorsqu'elle existe (vue alternative / dos). */
  backImage?: string
  backAlt?: string
  backLabel?: string
  /** Galerie additionnelle pour la fiche détaillée. */
  gallery?: Array<{ src: string; alt: string; label: string }>
  /** Emplacement prêt pour un futur modèle 3D GLB/GLTF volumétrique. */
  model3dUrl?: string
  sizes: string[]
  sizeRequired: boolean
  featuredInShowroom?: boolean
  showroomOrder?: number
  accentTone?: string
  badge?: string
  source?: 'catalog' | 'cms'
}

export const ADULT_SIZES = ['À confirmer', 'XS', 'S', 'M', 'L', 'XL', 'XXL']
export const KID_SIZES = ['À confirmer', '2-4 ans', '4-6 ans', '6-8 ans', '8-10 ans']

const cmsProducts: Product[] = cmsLinenShirts.published
  ? [
      {
        id: 'cms-chemises-lin',
        slug: 'la-collection-de-chemises-en-lin',
        name: cmsLinenShirts.title,
        shortLabel: 'Chemises en Lin',
        category: (cmsLinenShirts.category as ProductCategory) || 'HOMME',
        description: cmsLinenShirts.description.trim(),
        fabric: '100% lin naturel léger',
        cut: 'Coupe classique boutonnée',
        price: 35000,
        isDemoPrice: true,
        image: cmsLinenShirts.image,
        alt: 'Chemises et pantalons en lin terracotta, beige naturel et bleu marine suspendus sur portant bois',
        sizes: ADULT_SIZES,
        sizeRequired: true,
        featuredInShowroom: true,
        showroomOrder: 4,
        accentTone: '#7d3a2c',
        badge: 'Nouveauté CMS',
        source: 'cms',
      },
    ]
  : []

export const PRODUCTS: Product[] = [
  // === HOMME ===
  {
    id: 'm-tunique-noire',
    slug: 'ensemble-noir-signature',
    name: 'Ensemble Noir Signature',
    shortLabel: 'Noir Signature',
    category: 'HOMME',
    description:
      'Tunique noire boutonnée col officier et pantalon fluide assorti. Une allure souveraine et sobre, pensée pour marquer chaque présence.',
    fabric: 'Coton & lin structuré',
    cut: 'Coupe droite fluide',
    price: 48000,
    isDemoPrice: true,
    image: '/hero-photo.jpg',
    alt: 'Homme portant la tunique noire boutonnée Empire Lebuu de profil dans un jardin',
    backImage: '/collection/chemise-noire-boutons.jpg',
    backAlt: 'Seconde pose de face de la tunique noire boutonnée Empire Lebuu',
    backLabel: 'Vue de face',
    gallery: [
      { src: '/hero-photo.jpg', alt: 'Ensemble Noir Signature — vue éditoriale profil', label: 'Vue éditoriale' },
      { src: '/collection/chemise-noire-boutons.jpg', alt: 'Ensemble Noir Signature — vue de face', label: 'Vue de face' },
    ],
    sizes: ADULT_SIZES,
    sizeRequired: true,
    featuredInShowroom: true,
    showroomOrder: 1,
    accentTone: '#2c2926',
    badge: 'Signature',
    source: 'catalog',
  },
  {
    id: 'm-lin-noir',
    slug: 'ensemble-lin-noir',
    name: 'Ensemble Lin Noir',
    shortLabel: 'Lin Noir',
    category: 'HOMME',
    description:
      'Ensemble deux pièces en lin premium : haut col V profond et pantalon large taille haute. Coupe décontractée et raffinée pour toutes occasions.',
    fabric: 'Lin lavé premium',
    cut: 'Coupe ample col V',
    price: 45000,
    isDemoPrice: true,
    image: '/products/p1.jpg',
    alt: 'Homme en ensemble lin noir col V et pantalon large',
    sizes: ADULT_SIZES,
    sizeRequired: true,
    featuredInShowroom: true,
    showroomOrder: 7,
    accentTone: '#232325',
    source: 'catalog',
  },
  {
    id: 'm-all-black',
    slug: 'tenue-noire-all-black',
    name: 'Tenue Noire All Black',
    shortLabel: 'All Black',
    category: 'HOMME',
    description:
      'Chemise noire boutonnée oversize associée à un pantalon large fluide. Le look monochrome urbain par excellence, élégant au quotidien.',
    fabric: 'Coton twill fluide',
    cut: 'Oversize structuré',
    price: 42000,
    isDemoPrice: true,
    image: '/products/p2.jpg',
    alt: 'Homme en chemise noire boutonnée et pantalon noir large',
    sizes: ADULT_SIZES,
    sizeRequired: true,
    accentTone: '#1f1f22',
    source: 'catalog',
  },
  {
    id: 'm-lin-sable',
    slug: 'pantalon-lin-sable',
    name: 'Pantalon Lin Sable',
    shortLabel: 'Lin Sable',
    category: 'HOMME',
    description:
      'Pantalon wide-leg en lin sable, taille élastiquée à cordon et tombé impeccable. Pièce polyvalente qui se porte du matin au soir.',
    fabric: 'Lin naturel teinte sable',
    cut: 'Wide-leg taille coulissée',
    price: 30000,
    isDemoPrice: true,
    image: '/products/p6.jpg',
    alt: 'Pantalon large en lin beige sable porté avec sandales claires',
    sizes: ADULT_SIZES,
    sizeRequired: true,
    featuredInShowroom: true,
    showroomOrder: 2,
    accentTone: '#9e8e76',
    source: 'catalog',
  },
  {
    id: 'm-lin-blanc',
    slug: 'pantalon-lin-blanc',
    name: 'Pantalon Lin Blanc',
    shortLabel: 'Lin Blanc',
    category: 'HOMME',
    description:
      'Pantalon ample en lin blanc naturel, taille élastiquée avec cordon ajustable. Légèreté et confort absolu pour un style solaire.',
    fabric: '100% lin blanc respirant',
    cut: 'Coupe droite ample',
    price: 25000,
    isDemoPrice: true,
    image: '/products/p3.jpg',
    alt: 'Pantalon en lin blanc avec cordon de serrage posé à plat',
    sizes: ADULT_SIZES,
    sizeRequired: true,
    accentTone: '#b8b2a6',
    source: 'catalog',
  },

  // === FEMME ===
  {
    id: 'f-ensemble-blanc',
    slug: 'ensemble-blanc-fluide',
    name: 'Ensemble Blanc Fluide',
    shortLabel: 'Blanc Fluide',
    category: 'FEMME',
    description:
      'Ensemble deux pièces blanc plissé : top sans manches à liens noués et pantalon large fluide. Une silhouette lumineuse pour les sorties et cérémonies.',
    fabric: 'Crêpe plissé léger',
    cut: 'Top noué & pantalon palazzo',
    price: 45000,
    isDemoPrice: true,
    image: '/products/p4.jpg',
    alt: 'Femme portant un ensemble blanc plissé sans manches à liens noués et pantalon large',
    sizes: ADULT_SIZES,
    sizeRequired: true,
    featuredInShowroom: true,
    showroomOrder: 3,
    accentTone: '#c8c1b6',
    badge: 'Édition lumière',
    source: 'catalog',
  },
  {
    id: 'f-kaftan-signature',
    slug: 'kaftan-rose-fuchsia',
    name: 'Kaftan Rose Fuchsia',
    shortLabel: 'Kaftan Fuchsia',
    category: 'FEMME',
    description:
      'Kaftan en broderie ajourée rose fuchsia, plastron tissé géométrique, col V profond et manches kimono. Une pièce statement pour soirées et cérémonies.',
    fabric: 'Broderie ajourée & empiècement tissé',
    cut: 'Coupe ample asymétrique volantée',
    price: 55000,
    isDemoPrice: true,
    image: '/products/p7.jpg',
    alt: 'Femme portant un kaftan rose fuchsia en broderie ajourée, vue portrait',
    backImage: '/products/p8.jpg',
    backAlt: 'Silhouette complète du kaftan rose fuchsia en broderie ajourée',
    backLabel: 'Silhouette complète',
    gallery: [
      { src: '/products/p7.jpg', alt: 'Kaftan Rose Fuchsia — portrait', label: 'Portrait' },
      { src: '/products/p8.jpg', alt: 'Kaftan Rose Fuchsia — silhouette complète', label: 'Silhouette complète' },
      { src: '/products/p10.jpg', alt: 'Kaftan Rose Fuchsia — look de nuit', label: 'Look de nuit' },
    ],
    sizes: ADULT_SIZES,
    sizeRequired: true,
    featuredInShowroom: true,
    showroomOrder: 5,
    accentTone: '#c44b89',
    badge: 'Pièce forte',
    source: 'catalog',
  },
  {
    id: 'f-robe-rose',
    slug: 'robe-mini-rayee-rose',
    name: 'Robe Mini Rayée Rose',
    shortLabel: 'Rayée Rose',
    category: 'FEMME',
    description:
      'Robe chemise mini à fines rayures roses, taille volantée et manches bouffantes. Une pièce fraîche et affirmée pour toutes les occasions de jour.',
    fabric: 'Popeline de coton rayée',
    cut: 'Babydoll évasée boutonnée',
    price: 35000,
    isDemoPrice: true,
    image: '/collection/robe-mini-rayee-rose.jpg',
    alt: 'Femme portant une robe chemise mini rayée rose à manches bouffantes',
    sizes: ADULT_SIZES,
    sizeRequired: true,
    featuredInShowroom: true,
    showroomOrder: 6,
    accentTone: '#c07a8f',
    source: 'catalog',
  },
  {
    id: 'f-robe-bleue',
    slug: 'robe-mini-rayee-bleue',
    name: 'Robe Mini Rayée Bleue',
    shortLabel: 'Rayée Bleue',
    category: 'FEMME',
    description:
      'Mini robe bleu ciel à rayures blanches, col V fendu et manches ballon. Une coupe féminine et moderne au tomber net.',
    fabric: 'Lin-coton rayé',
    cut: 'Ajustée taille, manches bouffantes',
    price: 39000,
    isDemoPrice: true,
    image: '/products/p9.jpg',
    alt: 'Femme portant une mini robe bleu ciel à rayures blanches',
    sizes: ADULT_SIZES,
    sizeRequired: true,
    accentTone: '#6f8ea8',
    source: 'catalog',
  },
  {
    id: 'f-robe-longue-rayee',
    slug: 'robe-chemise-longue-rayee',
    name: 'Robe Chemise Longue Rayée',
    shortLabel: 'Robe Longue',
    category: 'FEMME',
    description:
      'Robe longue à rayures ton sur ton crème et gris perle, col chemise ouvert et manches longues. Élégance modeste et fluidité nocturne.',
    fabric: 'Viscose-lin texturé rayé',
    cut: 'Coupe longue évasée fluide',
    price: 42000,
    isDemoPrice: true,
    image: '/products/p5.jpg',
    alt: 'Femme portant une robe chemise longue à rayures crème et gris',
    sizes: ADULT_SIZES,
    sizeRequired: true,
    accentTone: '#998f80',
    source: 'catalog',
  },
  {
    id: 'f-kaftan-nuit',
    slug: 'kaftan-rose-fuchsia-nuit',
    name: 'Kaftan Rose Fuchsia — Édition Nuit',
    shortLabel: 'Kaftan Nuit',
    category: 'FEMME',
    description:
      'La silhouette iconique du kaftan ajouré rose fuchsia portée en soirée au bord de l’eau. Éclat assuré pour les fêtes, mariages et grandes occasions.',
    fabric: 'Broderie ajourée rose fuchsia',
    cut: 'Longueur midi à volant asymétrique',
    price: 58000,
    isDemoPrice: true,
    image: '/products/p10.jpg',
    alt: 'Femme en kaftan rose fuchsia porté en soirée au bord de l’eau',
    backImage: '/products/p7.jpg',
    backAlt: 'Portrait rapproché des détails brodés du kaftan rose fuchsia',
    backLabel: 'Détail broderie',
    sizes: ADULT_SIZES,
    sizeRequired: true,
    accentTone: '#a83c75',
    source: 'catalog',
  },

  // === UNISEXE ===
  {
    id: 'u-sac-signature',
    slug: 'sac-signature-empire-lebuu',
    name: 'Sac Signature Empire Lebuu',
    shortLabel: 'Sac Signature',
    category: 'UNISEXE',
    description:
      'Sac cabas en toile épaisse beige taupe frappé du monogramme EL « L’élégance pour toujours ». L’accessoire signature du quotidien.',
    fabric: 'Toile canvas épaisse',
    cut: 'Format cabas à anses longues',
    price: 18000,
    isDemoPrice: true,
    image: '/collection/sac-empire-lebuu.jpg',
    alt: 'Sac cabas beige Empire Lebuu avec monogramme EL noir imprimé',
    sizes: ['Taille unique'],
    sizeRequired: false,
    featuredInShowroom: true,
    showroomOrder: 8,
    accentTone: '#8a8274',
    badge: 'Icône',
    source: 'catalog',
  },
  {
    id: 'u-chemise-noire',
    slug: 'chemise-noire-signature',
    name: 'Chemise Noire Signature',
    shortLabel: 'Chemise Noire',
    category: 'UNISEXE',
    description:
      'Chemise tunique noire à boutonnage contrasté et col épuré. Pièce versatile et affirmée, pensée pour être portée librement par toutes et tous.',
    fabric: 'Coton-lin mat',
    cut: 'Coupe unisexe décontractée',
    price: 32000,
    isDemoPrice: true,
    image: '/collection/chemise-noire-boutons.jpg',
    alt: 'Chemise tunique noire à boutons contrastés portée de face',
    backImage: '/hero-photo.jpg',
    backAlt: 'Seconde perspective de la chemise tunique noire Empire Lebuu',
    backLabel: 'Vue profil',
    sizes: ADULT_SIZES,
    sizeRequired: true,
    accentTone: '#262422',
    source: 'catalog',
  },
  {
    id: 'u-lin-blanc',
    slug: 'pantalon-lin-blanc-unisexe',
    name: 'Pantalon Lin Blanc Unisexe',
    shortLabel: 'Lin Unisexe',
    category: 'UNISEXE',
    description:
      'Pantalon ample en lin blanc naturel à cordon de serrage. Confort universel, respirabilité et élégance sans genre.',
    fabric: 'Lin naturel non teint',
    cut: 'Ample unisexe taille ajustable',
    price: 25000,
    isDemoPrice: true,
    image: '/products/p3.jpg',
    alt: 'Pantalon ample en lin blanc naturel avec cordon de serrage',
    sizes: ADULT_SIZES,
    sizeRequired: true,
    accentTone: '#bdb7aa',
    source: 'catalog',
  },
  {
    id: 'u-robes-enfant-lin',
    slug: 'duo-robes-enfant-lin',
    name: 'Duo Robes Enfant en Lin',
    shortLabel: 'Duo Enfant',
    category: 'UNISEXE',
    description:
      'Robes à bretelles nouées en lin souple avec poches plaquées, proposées en terracotta profond et crème naturel. Douceur et liberté de mouvement.',
    fabric: 'Lin doux lavé',
    cut: 'Robe évasée à bretelles nouées',
    price: 22000,
    isDemoPrice: true,
    image: '/collection/robes-enfant-lin.jpg',
    alt: 'Deux robes enfant en lin terracotta et crème suspendues sur une barre en bois',
    sizes: KID_SIZES,
    sizeRequired: true,
    accentTone: '#a04d30',
    badge: 'Ligne enfant',
    source: 'catalog',
  },
  {
    id: 'u-robe-enfant-ivoire',
    slug: 'robe-enfant-lin-ivoire',
    name: 'Robe Enfant Lin Ivoire',
    shortLabel: 'Robe Ivoire',
    category: 'UNISEXE',
    description:
      'Petite robe en lin ivoire à encolure froncée, bretelles nouées et volant bas délicat. Idéale pour les journées lumineuses.',
    fabric: 'Lin ivoire léger',
    cut: 'Trapèze froncée à volant',
    price: 20000,
    isDemoPrice: true,
    image: '/collection/robe-enfant-ivoire.jpg',
    alt: 'Robe enfant en lin ivoire à bretelles nouées photographiée à plat',
    sizes: KID_SIZES,
    sizeRequired: true,
    accentTone: '#c8c0b0',
    badge: 'Ligne enfant',
    source: 'catalog',
  },
  ...cmsProducts,
]

export function getShowroomProducts(filter: CategoryFilter = 'TOUT'): Product[] {
  const base = filter === 'TOUT'
    ? PRODUCTS.filter((p) => p.featuredInShowroom)
    : PRODUCTS.filter((p) => p.category === filter)
  return [...base].sort((a, b) => (a.showroomOrder ?? 99) - (b.showroomOrder ?? 99))
}

export function getProductsByCategory(filter: CategoryFilter): Product[] {
  if (filter === 'TOUT') return PRODUCTS
  return PRODUCTS.filter((p) => p.category === filter)
}

export function getProductById(id: string): Product | undefined {
  return PRODUCTS.find((p) => p.id === id)
}

export function getSimilarProducts(product: Product, limit = 3): Product[] {
  return PRODUCTS.filter((p) => p.id !== product.id && p.category === product.category).slice(0, limit)
}

export const COLLECTIONS_META: Array<{
  category: ProductCategory
  index: string
  title: string
  tagline: string
  description: string
  image: string
  alt: string
}> = [
  {
    category: 'HOMME',
    index: '01',
    title: 'Homme',
    tagline: 'Élégance structurée',
    description: 'Lin lavé, silhouettes monochromes noires et coupes fluides pensées pour une présence sobre et assurée.',
    image: '/hero-photo.jpg',
    alt: 'Collection Homme Empire Lebuu — tenue noire boutonnée',
  },
  {
    category: 'FEMME',
    index: '02',
    title: 'Femme',
    tagline: 'Grâce & éclat',
    description: 'Kaftans brodés, ensembles blancs lumineux et robes rayées au tombé délicat pour le jour comme le soir.',
    image: '/products/p7.jpg',
    alt: 'Collection Femme Empire Lebuu — kaftan rose fuchsia brodé',
  },
  {
    category: 'UNISEXE',
    index: '03',
    title: 'Unisexe',
    tagline: 'Style libre',
    description: 'Essentiels sans frontières, cabas signature Empire Lebuu et pièces enfant en lin naturel.',
    image: '/collection/sac-empire-lebuu.jpg',
    alt: 'Collection Unisexe Empire Lebuu — sac signature toile beige',
  },
]
