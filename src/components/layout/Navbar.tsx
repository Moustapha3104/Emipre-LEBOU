'use client'

import { useEffect, useState } from 'react'
import { BRAND } from '@/data/brand'
import type { CategoryFilter } from '@/data/products'
import { useCart } from '@/context/CartContext'
import { BagIcon, CloseIcon, MenuIcon } from '@/components/ui/Icons'

interface NavbarProps {
  activeCategory: CategoryFilter
  onSelectCategory: (cat: CategoryFilter, scrollToCatalog?: boolean) => void
}

export function Navbar({ activeCategory, onSelectCategory }: NavbarProps) {
  const { itemCount, openCart } = useCart()
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!mobileOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [mobileOpen])

  const handleCatClick = (cat: CategoryFilter) => {
    onSelectCategory(cat, true)
    setMobileOpen(false)
  }

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-50 border-b transition-all duration-300 ${
        scrolled
          ? 'border-[rgba(201,168,108,0.2)] bg-[#0a0a0a]/95 backdrop-blur-md'
          : 'border-[rgba(201,168,108,0.12)] bg-[#0a0a0a]/75 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4 md:h-24 md:px-10">
        {/* Logo original sans déformation */}
        <a
          href="#accueil"
          aria-label="Empire Lebuu — Accueil"
          className="flex flex-shrink-0 items-center"
        >
          <img
            src={BRAND.logoTransparent}
            alt="Empire Lebuu — Élégance, Mode et Aura"
            width={BRAND.logoWidth}
            height={BRAND.logoHeight}
            className="h-14 w-auto object-contain md:h-16"
          />
        </a>

        {/* Navigation desktop minimaliste */}
        <nav aria-label="Navigation principale" className="hidden items-center gap-1 lg:flex">
          <a
            href="#accueil"
            className="px-3.5 py-2 text-[11px] font-medium uppercase tracking-[0.18em] text-[#a09585] transition hover:text-[#f5f0eb]"
          >
            Accueil
          </a>
          {(['HOMME', 'FEMME', 'UNISEXE'] as const).map((cat) => {
            const active = activeCategory === cat
            return (
              <button
                key={cat}
                type="button"
                aria-pressed={active}
                onClick={() => handleCatClick(cat)}
                className={`relative px-3.5 py-2 text-[11px] font-medium uppercase tracking-[0.18em] transition ${
                  active ? 'text-[#c9a86c]' : 'text-[#a09585] hover:text-[#f5f0eb]'
                }`}
              >
                {cat === 'HOMME' ? 'Homme' : cat === 'FEMME' ? 'Femme' : 'Unisexe'}
                <span
                  aria-hidden="true"
                  className={`absolute bottom-0 left-1/2 h-px w-5 -translate-x-1/2 bg-[#c9a86c] transition-opacity ${
                    active ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </button>
            )
          })}
          <a
            href="#collections"
            className="px-3.5 py-2 text-[11px] font-medium uppercase tracking-[0.18em] text-[#a09585] transition hover:text-[#f5f0eb]"
          >
            Collections
          </a>
          <a
            href="#maison"
            className="px-3.5 py-2 text-[11px] font-medium uppercase tracking-[0.18em] text-[#a09585] transition hover:text-[#f5f0eb]"
          >
            À propos
          </a>
        </nav>

        {/* Actions droite : Panier + Menu mobile */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={openCart}
            aria-label={`Ouvrir le panier, ${itemCount} article${itemCount > 1 ? 's' : ''}`}
            className="inline-flex min-h-[42px] items-center gap-2 border border-[rgba(201,168,108,0.42)] bg-[#111111]/80 px-3.5 py-2 text-[11px] font-medium uppercase tracking-[0.15em] text-[#c9a86c] transition hover:border-[#c9a86c] hover:bg-[#c9a86c] hover:text-[#0a0a0a]"
          >
            <BagIcon className="h-4 w-4" />
            <span className="hidden sm:inline">Panier</span>
            <span className="grid h-5 min-w-[20px] place-items-center rounded-full bg-[rgba(201,168,108,0.16)] px-1 text-[10px] tabular-nums">
              {itemCount}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            className="inline-flex h-[42px] w-[42px] items-center justify-center border border-[rgba(201,168,108,0.28)] text-[#c9a86c] transition hover:border-[#c9a86c] lg:hidden"
          >
            {mobileOpen ? <CloseIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Menu mobile plein écran élégant */}
      {mobileOpen && (
        <nav
          aria-label="Navigation mobile"
          className="border-t border-[rgba(201,168,108,0.18)] bg-[#0a0a0a]/98 px-6 py-6 backdrop-blur-xl lg:hidden"
        >
          <div className="flex flex-col gap-1">
            <a
              href="#accueil"
              onClick={() => setMobileOpen(false)}
              className="border-b border-[rgba(201,168,108,0.1)] py-3.5 text-xs uppercase tracking-[0.2em] text-[#f5f0eb]"
            >
              Accueil
            </a>
            {(['HOMME', 'FEMME', 'UNISEXE'] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => handleCatClick(cat)}
                className={`border-b border-[rgba(201,168,108,0.1)] py-3.5 text-left text-xs uppercase tracking-[0.2em] ${
                  activeCategory === cat ? 'text-[#c9a86c]' : 'text-[#d3c7b7]'
                }`}
              >
                {cat === 'HOMME' ? 'Homme' : cat === 'FEMME' ? 'Femme' : 'Unisexe'}
              </button>
            ))}
            <a
              href="#collections"
              onClick={() => setMobileOpen(false)}
              className="border-b border-[rgba(201,168,108,0.1)] py-3.5 text-xs uppercase tracking-[0.2em] text-[#d3c7b7]"
            >
              Collections
            </a>
            <a
              href="#maison"
              onClick={() => setMobileOpen(false)}
              className="border-b border-[rgba(201,168,108,0.1)] py-3.5 text-xs uppercase tracking-[0.2em] text-[#d3c7b7]"
            >
              À propos
            </a>
            <a
              href="#editorial"
              onClick={() => setMobileOpen(false)}
              className="py-3.5 text-xs uppercase tracking-[0.2em] text-[#a09585]"
            >
              Éditorial
            </a>
          </div>
        </nav>
      )}
    </header>
  )
}
