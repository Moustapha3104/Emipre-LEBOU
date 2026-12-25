'use client'

import { useRef, useState } from 'react'
import type { Product } from '@/data/products'

interface ShowroomFallbackProps {
  products: Product[]
  selectedIndex: number | null
  onSelect: (index: number) => void
}

/**
 * Portant interactif CSS 3D utilisé automatiquement si WebGL est indisponible
 * ou perdu, afin de préserver intégralement l'expérience showroom.
 */
export function ShowroomFallback({ products, selectedIndex, onSelect }: ShowroomFallbackProps) {
  const scrollerRef = useRef<HTMLDivElement>(null)
  const [hoveredId, setHoveredId] = useState<string | null>(null)
  const dragState = useRef<{ active: boolean; startX: number; scrollLeft: number; moved: boolean }>({
    active: false,
    startX: 0,
    scrollLeft: 0,
    moved: false,
  })

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!scrollerRef.current) return
    dragState.current = {
      active: true,
      startX: e.clientX,
      scrollLeft: scrollerRef.current.scrollLeft,
      moved: false,
    }
  }

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragState.current.active || !scrollerRef.current) return
    const dx = e.clientX - dragState.current.startX
    if (Math.abs(dx) > 6) dragState.current.moved = true
    scrollerRef.current.scrollLeft = dragState.current.scrollLeft - dx
  }

  const onPointerUp = () => {
    dragState.current.active = false
  }

  return (
    <div className="relative flex h-full w-full flex-col justify-center overflow-hidden">
      {/* Barre horizontale métallique CSS */}
      <div className="pointer-events-none absolute top-[18%] left-0 right-0 z-10 flex items-center px-4 md:px-10">
        <div className="h-3 w-3 rounded-full bg-[#e0c38e] shadow-[0_0_16px_rgba(201,168,108,0.45)]" />
        <div className="h-[5px] flex-1 bg-gradient-to-b from-[#e6cfa0] via-[#c9a86c] to-[#6d5832] shadow-[0_6px_18px_rgba(0,0,0,0.65)]" />
        <div className="h-3 w-3 rounded-full bg-[#e0c38e] shadow-[0_0_16px_rgba(201,168,108,0.45)]" />
      </div>

      <div
        ref={scrollerRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerLeave={onPointerUp}
        className="flex cursor-grab snap-x snap-mandatory items-start gap-7 overflow-x-auto px-[12vw] pb-12 pt-[18%] active:cursor-grabbing md:gap-10 md:px-[18vw]"
        style={{ scrollbarWidth: 'none' }}
      >
        {products.map((product, index) => {
          const isSelected = selectedIndex === index
          const isHovered = hoveredId === product.id && !isSelected
          return (
            <button
              key={product.id}
              type="button"
              onMouseEnter={() => setHoveredId(product.id)}
              onMouseLeave={() => setHoveredId(null)}
              onClick={() => {
                if (dragState.current.moved) return
                onSelect(index)
              }}
              style={
                {
                  '--sway-dur': `${5 + (index % 3) * 0.9}s`,
                  '--sway-delay': `${index * 0.35}s`,
                } as React.CSSProperties
              }
              className={`el-sway group relative flex-shrink-0 snap-center border-0 bg-transparent p-0 text-left transition-transform duration-500 ${
                isSelected ? 'z-20 scale-105' : selectedIndex !== null ? 'opacity-65 scale-95' : ''
              }`}
              aria-label={`Découvrir ${product.name}`}
            >
              {/* Cintre SVG attaché à la barre */}
              <svg viewBox="0 0 120 42" className="mx-auto -mb-1 block h-10 w-28 drop-shadow-[0_4px_6px_rgba(0,0,0,0.6)]" aria-hidden="true">
                <path d="M60 2c4 0 7 3 7 6.5 0 3.5-3 5.5-7 7.5v5" fill="none" stroke="#c9a86c" strokeWidth="2.4" strokeLinecap="round" />
                <path d="M60 21 16 38h88L60 21Z" fill="none" stroke="#1f1b17" strokeWidth="5" strokeLinejoin="round" />
                <path d="M22 38h76" stroke="#c9a86c" strokeWidth="2" />
              </svg>

              <div className="perspective-1600 relative h-[320px] w-[225px] sm:h-[360px] sm:w-[255px]">
                <div
                  className={`preserve-3d relative h-full w-full transition-transform duration-700 ${
                    isHovered ? 'rotate-y-180' : ''
                  }`}
                >
                  {/* Face avant */}
                  <div
                    className={`backface-hidden absolute inset-0 overflow-hidden border bg-[#111] shadow-[0_24px_50px_rgba(0,0,0,0.65)] ${
                      isSelected ? 'border-[#c9a86c]' : 'border-[rgba(201,168,108,0.28)]'
                    }`}
                  >
                    <img
                      src={product.image}
                      alt={product.alt}
                      draggable={false}
                      className="h-full w-full object-cover object-top"
                    />
                  </div>

                  {/* Face arrière */}
                  <div className="backface-hidden rotate-y-180 absolute inset-0 overflow-hidden border border-[#c9a86c]/50 bg-[#12100e] shadow-[0_24px_50px_rgba(0,0,0,0.65)]">
                    <div className="flex h-full flex-col items-center p-4 text-center">
                      <img
                        src="/logo-transparent.png"
                        alt="Empire Lebuu"
                        className="h-12 w-14 object-contain"
                      />
                      <span className="mt-1 text-[9px] uppercase tracking-[0.2em] text-[#c9a86c]">
                        {product.category}
                      </span>
                      <p className="mt-2 line-clamp-2 font-display text-base leading-tight text-[#f5f0eb]">
                        {product.name}
                      </p>
                      <p className="mt-2 line-clamp-5 text-[10px] leading-relaxed text-[#c5baad]">
                        {product.description}
                      </p>
                      {product.backImage && (
                        <img
                          src={product.backImage}
                          alt=""
                          draggable={false}
                          className="mt-auto h-12 w-10 border border-[rgba(201,168,108,0.4)] object-cover object-top"
                        />
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </button>
          )
        })}
      </div>
    </div>
  )
}
