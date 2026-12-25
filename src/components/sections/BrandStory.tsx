'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { BRAND } from '@/data/brand'
import { useReducedMotion } from '@/hooks/useReducedMotion'

gsap.registerPlugin(ScrollTrigger)

const PILLARS = [
  {
    num: '01',
    title: 'Matières nobles',
    text: 'Lin lavé, coton respirant et broderies ajourées sélectionnés pour un tombé juste et durable.',
  },
  {
    num: '02',
    title: 'Allure libre',
    text: 'Des pièces Homme, Femme et Unisexe dessinées sans rigidité, pour s’approprier chaque coupe.',
  },
  {
    num: '03',
    title: 'Relation directe',
    text: 'Accompagnement personnalisé de la taille jusqu’à la disponibilité, en échange direct sur WhatsApp.',
  },
]

export function BrandStory() {
  const sectionRef = useRef<HTMLElement>(null)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    if (!sectionRef.current || reducedMotion) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.story-reveal',
        { y: 24 },
        {
          y: 0,
          duration: 0.8,
          stagger: 0.1,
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
      id="maison"
      ref={sectionRef}
      aria-labelledby="maison-title"
      className="mx-auto max-w-7xl px-4 py-20 md:px-10 md:py-28"
    >
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="story-reveal lg:col-span-6">
          <p className="el-eyebrow">La maison Empire Lebuu</p>
          <h2 id="maison-title" className="font-display mt-3 text-3xl leading-[1.12] text-[#f5f0eb] md:text-5xl">
            La mode se vit.<br />
            <em className="italic text-[#c9a86c]">Elle ne s’impose pas.</em>
          </h2>
          <p className="mt-6 max-w-lg text-sm leading-relaxed text-[#a09585]">
            Née de l’envie de conjuguer élégance contemporaine, confort réel et identité affirmée,
            Empire Lebuu imagine des silhouettes lumineuses et intemporelles. Chaque pièce — qu’il
            s’agisse d’un ensemble en lin noir, d’un kaftan brodé ou de notre cabas signature — est
            pensée pour accompagner une présence naturelle.
          </p>

          <div className="mt-10 grid grid-cols-1 gap-6 border-t border-[rgba(201,168,108,0.16)] pt-8 sm:grid-cols-3">
            {PILLARS.map((pillar) => (
              <div key={pillar.num}>
                <span className="font-display text-lg text-[#c9a86c]">{pillar.num}</span>
                <h3 className="mt-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#f5f0eb]">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#8a7f78]">{pillar.text}</p>
              </div>
            ))}
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a href="#catalogue" className="el-btn-outline">
              Explorer les pièces ↘
            </a>
            <a
              href={BRAND.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs uppercase tracking-[0.16em] text-[#a09585] transition hover:text-[#c9a86c]"
            >
              Écrire à la maison →
            </a>
          </div>
        </div>

        <div className="story-reveal relative lg:col-span-6">
          <div className="relative overflow-hidden border border-[rgba(201,168,108,0.25)] bg-[#141210] p-3">
            <div className="relative aspect-[4/5] overflow-hidden">
              <img
                src="/collection/sac-empire-lebuu.jpg"
                alt="Sac cabas signature Empire Lebuu avec le monogramme EL"
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/65 via-transparent to-transparent"
              />
              <p className="absolute right-5 bottom-4 left-5 flex items-center justify-between text-[10px] uppercase tracking-[0.2em] text-[#f5f0eb]">
                <span>Empire Lebuu</span>
                <span className="text-[#c9a86c]">— {BRAND.subtitle}</span>
              </p>
            </div>
          </div>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-5 -left-5 hidden h-28 w-28 border-b border-l border-[rgba(201,168,108,0.35)] md:block"
          />
        </div>
      </div>
    </section>
  )
}
