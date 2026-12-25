'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { COLLECTIONS_META, type ProductCategory } from '@/data/products'
import { useReducedMotion } from '@/hooks/useReducedMotion'

gsap.registerPlugin(ScrollTrigger)

interface CollectionsShowcaseProps {
  onSelectCollection: (cat: ProductCategory) => void
}

export function CollectionsShowcase({ onSelectCollection }: CollectionsShowcaseProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    if (!sectionRef.current || reducedMotion) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.collection-card-reveal',
        { y: 26 },
        {
          y: 0,
          duration: 0.75,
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
    ScrollTrigger.refresh()
    return () => ctx.revert()
  }, [reducedMotion])

  return (
    <section
      id="collections"
      ref={sectionRef}
      aria-labelledby="collections-title"
      className="mx-auto max-w-7xl px-4 py-20 md:px-10 md:py-28"
    >
      <div className="mb-12 flex flex-col justify-between gap-4 border-b border-[rgba(201,168,108,0.14)] pb-8 md:flex-row md:items-end">
        <div>
          <p className="el-eyebrow">Une maison, trois univers</p>
          <h2 id="collections-title" className="font-display mt-2 text-3xl text-[#f5f0eb] md:text-5xl">
            Choisissez votre <em className="italic text-[#c9a86c]">allure.</em>
          </h2>
        </div>
        <span className="text-xs tracking-[0.22em] text-[#8a7f78]">01 — 03</span>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-7">
        {COLLECTIONS_META.map((col) => (
          <button
            key={col.category}
            type="button"
            onClick={() => onSelectCollection(col.category)}
            className="collection-card-reveal group relative aspect-[3/4] w-full overflow-hidden border border-[rgba(201,168,108,0.18)] bg-[#141210] text-left transition duration-500 hover:border-[rgba(201,168,108,0.55)]"
            aria-label={`Découvrir la collection ${col.title}`}
          >
            <img
              src={col.image}
              alt={col.alt}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/92 via-[#0a0a0a]/25 to-transparent transition-opacity duration-500"
            />
            <div className="absolute inset-x-0 bottom-0 p-6 md:p-7">
              <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.22em] text-[#c9a86c]">
                <span>{col.index} / Collection</span>
                <span className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
                  ↗
                </span>
              </div>
              <h3 className="font-display mt-2 text-3xl text-[#f5f0eb]">{col.title}</h3>
              <p className="mt-1 text-xs font-medium uppercase tracking-[0.14em] text-[#d3c7b7]">
                {col.tagline}
              </p>
              <p className="mt-2.5 text-xs leading-relaxed text-[#a09585]">{col.description}</p>
            </div>
          </button>
        ))}
      </div>
    </section>
  )
}
