'use client'

import { useCallback, useEffect, useState } from 'react'
import { BRAND } from '@/data/brand'
import type { CategoryFilter, Product, ProductCategory } from '@/data/products'
import { CartProvider, useCart } from '@/context/CartContext'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { Navbar } from '@/components/layout/Navbar'
import { ShowroomHero } from '@/components/showroom/ShowroomHero'
import { CollectionsShowcase } from '@/components/sections/CollectionsShowcase'
import { ProductGrid } from '@/components/shop/ProductGrid'
import { EditorialSection } from '@/components/sections/EditorialSection'
import { BrandStory } from '@/components/sections/BrandStory'
import { NewsletterSection } from '@/components/sections/NewsletterSection'
import { Footer } from '@/components/sections/Footer'
import { ProductModal } from '@/components/shop/ProductModal'
import { CartDrawer } from '@/components/shop/CartDrawer'

function StoreToast() {
  const { notice, isOpen } = useCart()
  if (!notice || isOpen) return null
  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed right-4 bottom-4 z-[95] max-w-sm border border-[rgba(201,168,108,0.5)] bg-[#111111]/95 px-4 py-3 text-xs text-[#f5f0eb] shadow-[0_18px_48px_rgba(0,0,0,0.75)] backdrop-blur-md"
    >
      {notice}
    </div>
  )
}

function IntroReveal() {
  const reducedMotion = useReducedMotion()
  const [visible, setVisible] = useState(false)
  const [leaving, setLeaving] = useState(false)

  useEffect(() => {
    if (reducedMotion) return
    try {
      if (window.sessionStorage.getItem('empire-lebuu-intro-seen') === '1') return
    } catch {
      return
    }
    setVisible(true)
    const timer = window.setTimeout(() => {
      setLeaving(true)
      try {
        window.sessionStorage.setItem('empire-lebuu-intro-seen', '1')
      } catch {
        // Ignore
      }
      window.setTimeout(() => setVisible(false), 550)
    }, 1500)
    return () => window.clearTimeout(timer)
  }, [reducedMotion])

  if (!visible) return null

  return (
    <div
      aria-label="Présentation Empire Lebuu"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0a0a0a] transition-opacity duration-500 ${
        leaving ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      <img
        src={BRAND.logoTransparent}
        alt="Empire Lebuu"
        width={BRAND.logoWidth}
        height={BRAND.logoHeight}
        className="w-32 object-contain sm:w-40"
      />
      <p className="mt-4 text-[10px] uppercase tracking-[0.32em] text-[#c9a86c]">
        {BRAND.tagline}
      </p>
      <button
        type="button"
        onClick={() => {
          setLeaving(true)
          try {
            window.sessionStorage.setItem('empire-lebuu-intro-seen', '1')
          } catch {
            // Ignore
          }
          window.setTimeout(() => setVisible(false), 350)
        }}
        className="absolute right-6 bottom-6 min-h-[40px] text-[10px] uppercase tracking-[0.18em] text-[#a09585] transition hover:text-[#f5f0eb]"
      >
        Passer <span className="ml-1 text-[#c9a86c]">↗</span>
      </button>
    </div>
  )
}

function StoreContent() {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('TOUT')
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)

  // Conserve la redirection des tokens Netlify Identity vers Decap CMS (/admin/recovery.html)
  useEffect(() => {
    const hash = new URLSearchParams(window.location.hash.slice(1))
    if (
      ['recovery_token', 'invite_token', 'confirmation_token', 'email_change_token'].some((key) =>
        hash.has(key),
      )
    ) {
      window.location.replace(`/admin/recovery.html${window.location.hash}`)
    }
  }, [])

  const handleSelectCategory = useCallback((cat: CategoryFilter, scrollToCatalog = false) => {
    setActiveCategory(cat)
    if (scrollToCatalog) {
      const target = document.getElementById('catalogue')
      target?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }, [])

  const handleCollectionTile = useCallback((cat: ProductCategory) => {
    setActiveCategory(cat)
    const target = document.getElementById('catalogue')
    target?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [])

  return (
    <div className="el-grain min-h-screen bg-[#0a0a0a] text-[#f5f0eb]">
      <IntroReveal />
      <a
        href="#catalogue"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[110] focus:bg-[#c9a86c] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-[#0a0a0a]"
      >
        Aller au catalogue
      </a>

      <Navbar activeCategory={activeCategory} onSelectCategory={handleSelectCategory} />

      <main>
        <ShowroomHero
          activeCategory={activeCategory}
          onCategoryChange={(cat) => setActiveCategory(cat)}
          onOpenProduct={(product) => setSelectedProduct(product)}
        />

        <CollectionsShowcase onSelectCollection={handleCollectionTile} />

        <ProductGrid
          activeCategory={activeCategory}
          onCategoryChange={(cat) => setActiveCategory(cat)}
          onOpenProduct={(product) => setSelectedProduct(product)}
        />

        <EditorialSection onOpenProduct={(product) => setSelectedProduct(product)} />

        <BrandStory />

        <NewsletterSection />
      </main>

      <Footer />

      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onSelectProduct={(product) => setSelectedProduct(product)}
      />

      <CartDrawer />
      <StoreToast />
    </div>
  )
}

export function StoreClient() {
  return (
    <CartProvider>
      <StoreContent />
    </CartProvider>
  )
}
