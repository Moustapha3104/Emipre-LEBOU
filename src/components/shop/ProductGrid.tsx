'use client'

import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { getProductsByCategory, type CategoryFilter, type Product } from '@/data/products'
import { useCart } from '@/context/CartContext'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { FlipIcon } from '@/components/ui/Icons'

gsap.registerPlugin(ScrollTrigger)

interface ProductGridProps {
  activeCategory: CategoryFilter
  onCategoryChange: (cat: CategoryFilter) => void
  onOpenProduct: (product: Product) => void
}

const FILTERS: Array<{ id: CategoryFilter; label: string }> = [
  { id: 'TOUT', label: 'Tout voir' },
  { id: 'HOMME', label: 'Homme' },
  { id: 'FEMME', label: 'Femme' },
  { id: 'UNISEXE', label: 'Unisexe' },
]

function ProductCard({ product, onOpenProduct }: { product: Product; onOpenProduct: (p: Product) => void }) {
  const { addItem } = useCart()
  const [size, setSize] = useState(product.sizeRequired ? 'À confirmer' : 'Taille unique')
  const [showAlt, setShowAlt] = useState(false)

  const displayImage = showAlt && product.backImage ? product.backImage : product.image
  const displayAlt = showAlt && product.backAlt ? product.backAlt : product.alt

  return (
    <article className="product-grid-card group flex flex-col border border-[rgba(201,168,108,0.14)] bg-[#111111] transition duration-300 hover:border-[rgba(201,168,108,0.45)]">
      {/* Visuel avec survol multi-angle */}
      <div
        className="relative aspect-[3/4] w-full overflow-hidden bg-[#1a1a1a]"
        onMouseEnter={() => {
          if (product.backImage) setShowAlt(true)
        }}
        onMouseLeave={() => setShowAlt(false)}
      >
        <button
          type="button"
          onClick={() => onOpenProduct(product)}
          aria-label={`Ouvrir la fiche de ${product.name}`}
          className="block h-full w-full cursor-pointer border-0 bg-transparent p-0"
        >
          <img
            src={displayImage}
            alt={displayAlt}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
          />
        </button>

        {/* Badges */}
        <div className="pointer-events-none absolute top-3 left-3 flex flex-wrap gap-1.5">
          {product.badge && (
            <span className="border border-[rgba(201,168,108,0.4)] bg-[#0a0a0a]/80 px-2.5 py-1 text-[9px] font-medium uppercase tracking-[0.18em] text-[#c9a86c] backdrop-blur-sm">
              {product.badge}
            </span>
          )}
        </div>

        {/* Bouton bascule angle (si 2e photo réelle disponible) */}
        {product.backImage && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              setShowAlt((prev) => !prev)
            }}
            aria-label={`Changer l’angle de vue pour ${product.name}`}
            className="absolute top-3 right-3 inline-flex h-8 w-8 items-center justify-center rounded-full border border-[rgba(201,168,108,0.4)] bg-[#0a0a0a]/80 text-[#c9a86c] backdrop-blur-sm transition hover:bg-[#c9a86c] hover:text-[#0a0a0a]"
          >
            <FlipIcon className="h-3.5 w-3.5" />
          </button>
        )}

        {/* Action rapide au survol */}
        <button
          type="button"
          onClick={() => onOpenProduct(product)}
          className="absolute right-3 bottom-3 left-3 translate-y-2 border border-[rgba(201,168,108,0.4)] bg-[#0a0a0a]/85 py-2 text-[10px] font-medium uppercase tracking-[0.18em] text-[#f5f0eb] opacity-0 backdrop-blur-md transition duration-300 group-hover:translate-y-0 group-hover:opacity-100"
        >
          Voir la fiche détaillée ↗
        </button>
      </div>

      {/* Corps carte */}
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-2 text-[10px] uppercase tracking-[0.18em]">
          <span className="text-[#c9a86c]">{product.category}</span>
        </div>

        <button
          type="button"
          onClick={() => onOpenProduct(product)}
          className="mt-2 cursor-pointer border-0 bg-transparent p-0 text-left"
        >
          <h3 className="font-display text-xl text-[#f5f0eb] transition group-hover:text-[#c9a86c]">
            {product.name}
          </h3>
        </button>

        <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#9c9084]">
          {product.description}
        </p>

        <div className="mt-3 flex items-baseline justify-end border-t border-[rgba(201,168,108,0.12)] pt-3">
          <span className="text-[10px] text-[#8a7f78]">{product.sizes.length > 1 ? `${product.sizes.length - 1} tailles` : 'Taille unique'}</span>
        </div>

        <div className="mt-auto flex flex-col gap-2.5 pt-4">
          {product.sizeRequired ? (
            <select
              aria-label={`Choisir la taille pour ${product.name}`}
              value={size}
              onChange={(e) => setSize(e.target.value)}
              className="w-full border border-[rgba(201,168,108,0.24)] bg-[#161412] px-3 py-2 text-xs text-[#f5f0eb] focus:border-[#c9a86c]"
            >
              {product.sizes.map((s) => (
                <option key={s} value={s}>
                  {s === 'À confirmer' ? 'Taille : à confirmer' : `Taille : ${s}`}
                </option>
              ))}
            </select>
          ) : (
            <div className="border border-[rgba(201,168,108,0.16)] bg-[#161412] px-3 py-2 text-[11px] uppercase tracking-[0.12em] text-[#a09585]">
              Accessoire — Taille unique
            </div>
          )}

          <button
            type="button"
            onClick={() => addItem(product, size, 1)}
            className="el-btn-gold w-full text-[11px]"
          >
            Ajouter au panier
          </button>
        </div>
      </div>
    </article>
  )
}

export function ProductGrid({ activeCategory, onCategoryChange, onOpenProduct }: ProductGridProps) {
  const products = getProductsByCategory(activeCategory)
  const sectionRef = useRef<HTMLElement>(null)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    if (!sectionRef.current || reducedMotion) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.product-grid-card',
        { y: 18 },
        {
          y: 0,
          duration: 0.45,
          stagger: 0.04,
          ease: 'power2.out',
          clearProps: 'transform',
        },
      )
    }, sectionRef)
    return () => ctx.revert()
  }, [activeCategory, reducedMotion])

  return (
    <section
      id="catalogue"
      ref={sectionRef}
      aria-labelledby="catalogue-heading"
      className="mx-auto max-w-7xl px-4 py-20 md:px-10 md:py-24"
    >
      <div className="mb-10 flex flex-col justify-between gap-6 border-b border-[rgba(201,168,108,0.14)] pb-8 lg:flex-row lg:items-end">
        <div>
          <p className="el-eyebrow">Sélection complète</p>
          <h2 id="catalogue-heading" className="font-display mt-2 text-3xl text-[#f5f0eb] md:text-5xl">
            {activeCategory === 'TOUT'
              ? 'Toutes les pièces'
              : `Collection ${activeCategory === 'HOMME' ? 'Homme' : activeCategory === 'FEMME' ? 'Femme' : 'Unisexe'}`}
          </h2>
          <p className="mt-3 max-w-xl text-xs leading-relaxed text-[#9c9084]">
            Taille et disponibilité à confirmer avec notre équipe sur WhatsApp avant toute commande.
          </p>
        </div>

        <div role="group" aria-label="Filtrer la grille produits" className="flex flex-wrap gap-2">
          {FILTERS.map((filter) => {
            const active = activeCategory === filter.id
            return (
              <button
                key={filter.id}
                type="button"
                aria-pressed={active}
                onClick={() => onCategoryChange(filter.id)}
                className={`min-h-[40px] border px-4 py-2 text-[11px] font-medium uppercase tracking-[0.16em] transition ${
                  active
                    ? 'border-[#c9a86c] bg-[#c9a86c] text-[#0a0a0a]'
                    : 'border-[rgba(201,168,108,0.25)] text-[#a09585] hover:border-[#c9a86c] hover:text-[#f5f0eb]'
                }`}
              >
                {filter.label}
              </button>
            )
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} onOpenProduct={onOpenProduct} />
        ))}
      </div>
    </section>
  )
}
