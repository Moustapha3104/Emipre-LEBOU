'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import gsap from 'gsap'
import {
  getShowroomProducts,
  type CategoryFilter,
  type Product,
} from '@/data/products'
import { useCart } from '@/context/CartContext'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { useWebGLSupport } from '@/hooks/useWebGLSupport'
import { ArrowLeftIcon, ArrowRightIcon, CloseIcon } from '@/components/ui/Icons'
import { ShowroomCanvas } from './ShowroomCanvas'
import { ShowroomFallback } from './ShowroomFallback'
import { ITEM_SPACING } from './GarmentHanger'

interface ShowroomHeroProps {
  activeCategory: CategoryFilter
  onCategoryChange: (cat: CategoryFilter) => void
  onOpenProduct: (product: Product) => void
}

const RACK_FILTERS: Array<{ id: CategoryFilter; label: string }> = [
  { id: 'TOUT', label: 'Sélection' },
  { id: 'HOMME', label: 'Homme' },
  { id: 'FEMME', label: 'Femme' },
  { id: 'UNISEXE', label: 'Unisexe' },
]

export function ShowroomHero({ activeCategory, onCategoryChange, onOpenProduct }: ShowroomHeroProps) {
  const { addItem } = useCart()
  const reducedMotion = useReducedMotion()
  const webglSupported = useWebGLSupport()
  const [contextLost, setContextLost] = useState(false)
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)
  const [selectedSize, setSelectedSize] = useState<string>('À confirmer')

  const heroRef = useRef<HTMLElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const targetOffsetRef = useRef(0)
  const currentOffsetRef = useRef(0)
  const velocityRef = useRef(0)
  const hasDraggedRef = useRef(false)
  const maxOffsetRef = useRef(6)

  const dragRef = useRef<{
    active: boolean
    startX: number
    startOffset: number
    lastX: number
    lastTime: number
    velocity: number
  }>({
    active: false,
    startX: 0,
    startOffset: 0,
    lastX: 0,
    lastTime: 0,
    velocity: 0,
  })

  const products = useMemo(() => getShowroomProducts(activeCategory), [activeCategory])
  const selectedProduct = selectedIndex !== null ? products[selectedIndex] ?? null : null
  const hoveredProduct = hoveredIndex !== null && selectedIndex === null ? products[hoveredIndex] ?? null : null

  // Réinitialise la sélection lors d'un changement de filtre sur le portant
  useEffect(() => {
    setSelectedIndex(null)
    targetOffsetRef.current = 0
  }, [activeCategory])

  // Met à jour la taille par défaut quand une nouvelle pièce est sélectionnée
  useEffect(() => {
    if (!selectedProduct) return
    setSelectedSize(selectedProduct.sizeRequired ? 'À confirmer' : 'Taille unique')
  }, [selectedProduct])

  // Préchargement des images clés du showroom pour éviter tout clignotement
  useEffect(() => {
    products.forEach((product) => {
      const img = new window.Image()
      img.src = product.image
      if (product.backImage) {
        const back = new window.Image()
        back.src = product.backImage
      }
    })
  }, [products])

  // Animation d'entrée GSAP du showroom
  useEffect(() => {
    if (!heroRef.current || reducedMotion) return
    const ctx = gsap.context(() => {
      gsap.from('.showroom-reveal', {
        y: 22,
        opacity: 0,
        duration: 0.85,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      })
    }, heroRef)
    return () => ctx.revert()
  }, [reducedMotion])

  const clampOffset = useCallback((value: number) => {
    return Math.max(-maxOffsetRef.current, Math.min(maxOffsetRef.current, value))
  }, [])

  const handleOffsetBounds = useCallback((maxOffset: number) => {
    maxOffsetRef.current = maxOffset
    targetOffsetRef.current = Math.max(-maxOffset, Math.min(maxOffset, targetOffsetRef.current))
  }, [])

  const shiftRack = useCallback(
    (direction: -1 | 1) => {
      if (selectedIndex !== null) {
        const nextIdx = (selectedIndex + direction + products.length) % products.length
        setSelectedIndex(nextIdx)
        return
      }
      targetOffsetRef.current = clampOffset(targetOffsetRef.current + direction * ITEM_SPACING)
    },
    [clampOffset, products.length, selectedIndex],
  )

  // Gestion tactile & souris avec inertie
  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button, a, select, input')) return
    hasDraggedRef.current = false
    dragRef.current = {
      active: true,
      startX: e.clientX,
      startOffset: targetOffsetRef.current,
      lastX: e.clientX,
      lastTime: performance.now(),
      velocity: 0,
    }
  }

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active) return
    const dx = e.clientX - dragRef.current.startX
    if (Math.abs(dx) > 7) {
      hasDraggedRef.current = true
      if (selectedIndex !== null) setSelectedIndex(null)
    }
    const sensitivity = window.innerWidth < 640 ? 0.011 : 0.0085
    const now = performance.now()
    const dt = Math.max(now - dragRef.current.lastTime, 8)
    dragRef.current.velocity = (e.clientX - dragRef.current.lastX) / dt
    dragRef.current.lastX = e.clientX
    dragRef.current.lastTime = now
    targetOffsetRef.current = clampOffset(dragRef.current.startOffset - dx * sensitivity)
  }

  const onPointerUp = () => {
    if (!dragRef.current.active) return
    dragRef.current.active = false
    // Projection d'inertie naturelle au relâchement
    if (hasDraggedRef.current && Math.abs(dragRef.current.velocity) > 0.08) {
      const momentum = dragRef.current.velocity * 1.4
      targetOffsetRef.current = clampOffset(targetOffsetRef.current - momentum)
    }
    window.setTimeout(() => {
      hasDraggedRef.current = false
    }, 60)
  }

  // Molette horizontale (Shift + molette ou trackpad horizontal)
  const onWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY) || e.shiftKey) {
      e.preventDefault()
      const delta = e.shiftKey ? e.deltaY : e.deltaX
      if (selectedIndex !== null) setSelectedIndex(null)
      targetOffsetRef.current = clampOffset(targetOffsetRef.current + delta * 0.0055)
    }
  }

  // Raccourcis clavier (flèches / Échap)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && selectedIndex !== null) {
        setSelectedIndex(null)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [selectedIndex])

  const use3D = webglSupported === true && !contextLost

  return (
    <section
      id="accueil"
      ref={heroRef}
      aria-label="Showroom 3D interactif Empire Lebuu"
      className="relative flex h-[100svh] min-h-[680px] max-h-[980px] w-full flex-col overflow-hidden bg-[#0a0a0a] pt-20 md:pt-24"
    >
      {/* Aura lumineuse dorée en arrière-plan */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 60% 45% at 50% 42%, rgba(201, 168, 108, 0.11) 0%, rgba(10, 10, 10, 0) 72%)',
        }}
      />

      {/* Filigrane typographique géant derrière le portant */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[5] flex items-center justify-center overflow-hidden select-none"
      >
        <span className="font-display block max-w-full overflow-hidden whitespace-nowrap px-4 text-center text-[clamp(3.25rem,13vw,11.5rem)] leading-none font-semibold tracking-[0.08em] text-[#c9a86c]/[0.09]">
          {activeCategory === 'TOUT' ? 'EMPIRE LEBUU' : activeCategory}
        </span>
      </div>

      {/* Bandeau supérieur compact : titre + filtres du portant */}
      <div className="showroom-reveal relative z-20 mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-3 px-4 pt-3 md:flex-row md:px-10 md:pt-5">
        <div className="text-center md:text-left">
          <p className="el-eyebrow">Showroom Digital · Collection {new Date().getFullYear()}</p>
          <h1 className="font-display mt-1 text-2xl font-normal tracking-tight text-[#f5f0eb] sm:text-3xl md:text-[2.15rem]">
            Élégance, <em className="italic text-[#c9a86c]">mode &amp; aura.</em>
          </h1>
        </div>

        {/* Sélecteur de portant en pilule inspiré du showroom */}
        <div
          role="group"
          aria-label="Filtrer les pièces suspendues"
          className="inline-flex items-center gap-1 rounded-full border border-[rgba(201,168,108,0.22)] bg-[#111111]/85 p-1 backdrop-blur-md"
        >
          {RACK_FILTERS.map((filter) => {
            const active = activeCategory === filter.id
            return (
              <button
                key={filter.id}
                type="button"
                aria-pressed={active}
                onClick={() => onCategoryChange(filter.id)}
                className={`rounded-full px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.16em] transition-all md:px-4 md:text-[11px] ${
                  active
                    ? 'bg-[#c9a86c] text-[#0a0a0a]'
                    : 'text-[#a09585] hover:text-[#f5f0eb]'
                }`}
              >
                {filter.label}
              </button>
            )
          })}
        </div>
      </div>

      {/* Scène principale du portant 3D (ou fallback CSS 3D) */}
      <div
        ref={stageRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onPointerLeave={onPointerUp}
        onWheel={onWheel}
        className="relative z-10 min-h-0 flex-1 cursor-grab select-none active:cursor-grabbing"
      >
        {/* Signature complète de la marque, toujours visible au-dessus du portant */}
        <div className="pointer-events-none absolute top-3 left-1/2 z-[15] flex -translate-x-1/2 flex-col items-center md:top-5">
          <img
            src="/logo-transparent.png"
            alt="Empire Lebuu"
            className="h-12 w-auto max-w-[68vw] object-contain drop-shadow-[0_8px_18px_rgba(0,0,0,0.55)] md:h-16"
          />
        </div>

        {webglSupported === null ? (
          <div className="flex h-full items-center justify-center">
            <div className="flex flex-col items-center gap-3">
              <div className="h-10 w-10 animate-pulse rounded-full border border-[#c9a86c]/40" />
              <span className="text-[11px] uppercase tracking-[0.22em] text-[#a09585]">
                Préparation du showroom…
              </span>
            </div>
          </div>
        ) : use3D ? (
          <ShowroomCanvas
            products={products}
            selectedIndex={selectedIndex}
            targetOffsetRef={targetOffsetRef}
            currentOffsetRef={currentOffsetRef}
            velocityRef={velocityRef}
            hasDraggedRef={hasDraggedRef}
            reducedMotion={reducedMotion}
            onSelect={(idx) => setSelectedIndex((prev) => (prev === idx ? null : idx))}
            onHoverChange={setHoveredIndex}
            onOffsetBounds={handleOffsetBounds}
            onContextLost={() => setContextLost(true)}
          />
        ) : (
          <ShowroomFallback
            products={products}
            selectedIndex={selectedIndex}
            onSelect={(idx) => setSelectedIndex((prev) => (prev === idx ? null : idx))}
          />
        )}

        {/* Flèches minimalistes gauche / droite (masquées à droite lorsque la fiche est ouverte) */}
        <button
          type="button"
          onClick={() => shiftRack(-1)}
          aria-label="Pièce précédente sur le portant"
          className="absolute top-1/2 left-3 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[rgba(201,168,108,0.3)] bg-[#0a0a0a]/75 text-[#c9a86c] backdrop-blur-md transition hover:border-[#c9a86c] hover:bg-[#c9a86c] hover:text-[#0a0a0a] md:left-6"
        >
          <ArrowLeftIcon className="h-4 w-4" />
        </button>
        {!selectedProduct && (
          <button
            type="button"
            onClick={() => shiftRack(1)}
            aria-label="Pièce suivante sur le portant"
            className="absolute top-1/2 right-3 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[rgba(201,168,108,0.3)] bg-[#0a0a0a]/75 text-[#c9a86c] backdrop-blur-md transition hover:border-[#c9a86c] hover:bg-[#c9a86c] hover:text-[#0a0a0a] md:right-6"
          >
            <ArrowRightIcon className="h-4 w-4" />
          </button>
        )}

        {/* Pastille discrète au survol d'une pièce non sélectionnée */}
        {hoveredProduct && (
          <div className="pointer-events-none absolute bottom-4 left-1/2 z-20 hidden -translate-x-1/2 items-center gap-3 rounded-full border border-[rgba(201,168,108,0.3)] bg-[#111111]/90 px-4 py-2 text-xs backdrop-blur-md md:flex">
            <span className="uppercase tracking-[0.16em] text-[#c9a86c]">{hoveredProduct.category}</span>
            <span className="text-[#f5f0eb]">{hoveredProduct.name}</span>
            <span className="text-[#8a7f78]">
              {hoveredProduct.backImage ? '· 2e angle révélé' : '· Fiche verso'}
            </span>
          </div>
        )}

        {/* Fiche produit rapide affichée au clic sur un vêtement centré */}
        {selectedProduct && (
          <aside
            aria-label={`Aperçu de ${selectedProduct.name}`}
            className="absolute right-3 bottom-3 left-3 z-30 mx-auto max-w-md border border-[rgba(201,168,108,0.42)] bg-[#0d0c0b]/95 p-4 shadow-[0_28px_70px_rgba(0,0,0,0.85)] backdrop-blur-xl md:right-8 md:bottom-6 md:left-auto md:mx-0 md:w-[360px] md:p-5"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#c9a86c]">
                  {selectedProduct.category}
                  {selectedProduct.badge ? ` · ${selectedProduct.badge}` : ''}
                </p>
                <h2 className="font-display mt-1 text-xl text-[#f5f0eb]">{selectedProduct.name}</h2>
              </div>
              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                aria-label="Fermer l’aperçu"
                className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full border border-[rgba(201,168,108,0.25)] text-[#a09585] transition hover:border-[#c9a86c] hover:text-[#f5f0eb]"
              >
                <CloseIcon className="h-3.5 w-3.5" />
              </button>
            </div>

            <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#a09585]">
              {selectedProduct.description}
            </p>

            {selectedProduct.sizeRequired && (
              <div className="mt-3">
                <label
                  htmlFor="showroom-size"
                  className="mb-1 block text-[10px] uppercase tracking-[0.16em] text-[#9c9084]"
                >
                  Taille souhaitée
                </label>
                <select
                  id="showroom-size"
                  value={selectedSize}
                  onChange={(e) => setSelectedSize(e.target.value)}
                  className="w-full border border-[rgba(201,168,108,0.3)] bg-[#141210] px-3 py-2 text-xs text-[#f5f0eb] focus:border-[#c9a86c]"
                >
                  {selectedProduct.sizes.map((size) => (
                    <option key={size} value={size}>
                      {size}
                    </option>
                  ))}
                </select>
              </div>
            )}

            <div className="mt-3.5 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => addItem(selectedProduct, selectedSize, 1)}
                className="el-btn-gold flex-1 text-[10px]"
              >
                Ajouter au sac
              </button>
              <button
                type="button"
                onClick={() => onOpenProduct(selectedProduct)}
                className="el-btn-outline flex-1 text-[10px]"
              >
                Détails ↗
              </button>
            </div>

            <div className="mt-3 flex items-center justify-between border-t border-[rgba(201,168,108,0.12)] pt-2.5 text-[10px] uppercase tracking-[0.16em] text-[#8a7f78]">
              <button
                type="button"
                onClick={() => shiftRack(-1)}
                className="transition hover:text-[#c9a86c]"
              >
                ← Précédent
              </button>
              <span className="tabular-nums text-[#c9a86c]">
                {String((selectedIndex ?? 0) + 1).padStart(2, '0')} / {String(products.length).padStart(2, '0')}
              </span>
              <button
                type="button"
                onClick={() => shiftRack(1)}
                className="transition hover:text-[#c9a86c]"
              >
                Suivant →
              </button>
            </div>
          </aside>
        )}
      </div>

      {/* Pied du showroom : guide discret + progression + accès catalogue */}
      <div className="showroom-reveal relative z-20 mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-2 border-t border-[rgba(201,168,108,0.12)] px-4 py-3 text-[11px] text-[#8a7f78] sm:flex-row md:px-10">
        <p className="text-center tracking-[0.06em] sm:text-left">
          <span className="text-[#c9a86c]">
            {String(products.length).padStart(2, '0')} pièces
          </span>{' '}
          — Glissez, survolez pour retourner, cliquez pour centrer.
          {!use3D && webglSupported === false && ' (Mode CSS 3D actif)'}
        </p>

        <div className="flex items-center gap-5">
          <a
            href="#catalogue"
            className="text-[10px] font-medium uppercase tracking-[0.18em] text-[#c9a86c] transition hover:text-[#f5f0eb]"
          >
            Explorer la boutique ↓
          </a>
        </div>
      </div>
    </section>
  )
}
