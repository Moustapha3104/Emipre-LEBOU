'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import type { Product } from '@/data/products'
import { getProductById } from '@/data/products'

gsap.registerPlugin(ScrollTrigger)

interface EditorialSectionProps {
  onOpenProduct: (product: Product) => void
}

const LOOKS = [
  {
    id: 'm-tunique-noire',
    title: 'Crépuscule Noir',
    caption: 'Campagne Homme · Silhouette boutonnée',
    image: '/collection/chemise-noire-boutons.jpg',
    alt: 'Campagne Empire Lebuu Homme — tunique noire boutonnée au crépuscule',
  },
  {
    id: 'f-kaftan-nuit',
    title: 'Éclat de Nuit',
    caption: 'Campagne Femme · Kaftan ajouré',
    image: '/products/p10.jpg',
    alt: 'Campagne Empire Lebuu Femme — kaftan rose fuchsia en soirée',
  },
  {
    id: 'cms-chemises-lin',
    title: 'Matières Premières',
    caption: 'Atelier · Gamme de chemises en lin',
    image: '/images/articles/whatsapp-image-2026-10-18-at-12.36.59.jpeg',
    alt: 'Chemises en lin terracotta, beige naturel et bleu marine suspendues sur portant bois',
  },
]

export function EditorialSection({ onOpenProduct }: EditorialSectionProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    if (!sectionRef.current || reducedMotion) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.editorial-parallax',
        { y: 26 },
        {
          y: 0,
          duration: 0.8,
          stagger: 0.12,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 92%',
            once: true,
          },
        },
      )
    }, sectionRef)
    return () => ctx.revert()
  }, [reducedMotion])

  return (
    <section
      id="editorial"
      ref={sectionRef}
      aria-labelledby="editorial-title"
      className="border-y border-[rgba(201,168,108,0.12)] bg-[#0d0c0b] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 md:px-10">
        <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="el-eyebrow">Campagnes &amp; inspirations</p>
            <h2 id="editorial-title" className="font-display mt-2 text-3xl text-[#f5f0eb] md:text-5xl">
              Le journal des <em className="italic text-[#c9a86c]">silhouettes.</em>
            </h2>
          </div>
          <p className="max-w-sm text-xs leading-relaxed text-[#9c9084]">
            Textures naturelles, contrastes profonds et coupes libres : chaque prise de vue raconte
            l’aura Empire Lebuu du jour jusqu’au soir.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:gap-7">
          {LOOKS.map((look, index) => {
            const spanClass = index === 0 ? 'md:col-span-5' : index === 1 ? 'md:col-span-4' : 'md:col-span-3'
            const aspectClass = index === 0 ? 'aspect-[4/5]' : 'aspect-[3/4]'
            return (
              <figure key={look.id} className={`editorial-parallax group ${spanClass}`}>
                <button
                  type="button"
                  onClick={() => {
                    const found = getProductById(look.id)
                    if (found) onOpenProduct(found)
                  }}
                  className={`relative block w-full overflow-hidden border border-[rgba(201,168,108,0.16)] bg-[#141210] ${aspectClass} transition hover:border-[rgba(201,168,108,0.5)]`}
                >
                  <img
                    src={look.image}
                    alt={look.alt}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/80 via-transparent to-transparent"
                  />
                  <span className="absolute right-4 bottom-4 text-[10px] uppercase tracking-[0.18em] text-[#c9a86c] opacity-0 transition group-hover:opacity-100">
                    Voir la pièce ↗
                  </span>
                </button>
                <figcaption className="mt-3.5">
                  <p className="text-[10px] uppercase tracking-[0.18em] text-[#c9a86c]">
                    {look.caption}
                  </p>
                  <h3 className="font-display mt-1 text-xl text-[#f5f0eb]">{look.title}</h3>
                </figcaption>
              </figure>
            )
          })}
        </div>
      </div>
    </section>
  )
}
