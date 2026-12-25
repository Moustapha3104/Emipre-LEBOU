'use client'

import { useEffect, useState } from 'react'
import { getSimilarProducts, type Product } from '@/data/products'
import { useCart } from '@/context/CartContext'
import { CloseIcon, FlipIcon } from '@/components/ui/Icons'

interface ProductModalProps {
  product: Product | null
  onClose: () => void
  onSelectProduct: (product: Product) => void
}

export function ProductModal({ product, onClose, onSelectProduct }: ProductModalProps) {
  const { addItem, openCart } = useCart()
  const [size, setSize] = useState('À confirmer')
  const [quantity, setQuantity] = useState(1)
  const [activeImageIndex, setActiveImageIndex] = useState(0)

  useEffect(() => {
    if (!product) return
    setSize(product.sizeRequired ? 'À confirmer' : 'Taille unique')
    setQuantity(1)
    setActiveImageIndex(0)
  }, [product])

  useEffect(() => {
    if (!product) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [product, onClose])

  if (!product) return null

  const gallery =
    product.gallery && product.gallery.length > 0
      ? product.gallery
      : [
          { src: product.image, alt: product.alt, label: 'Vue principale' },
          ...(product.backImage
            ? [{ src: product.backImage, alt: product.backAlt ?? product.alt, label: product.backLabel ?? 'Seconde vue' }]
            : []),
        ]

  const currentMedia = gallery[activeImageIndex] ?? gallery[0]
  const similar = getSimilarProducts(product, 3)

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      className="fixed inset-0 z-[70] flex items-center justify-center bg-[#000000]/80 p-3 backdrop-blur-md md:p-6"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative flex max-h-[92svh] w-full max-w-5xl flex-col overflow-hidden border border-[rgba(201,168,108,0.38)] bg-[#0d0c0b] shadow-[0_40px_100px_rgba(0,0,0,0.9)]"
      >
        <div className="el-metal-rail" aria-hidden="true" />

        <button
          type="button"
          onClick={onClose}
          aria-label="Fermer la fiche produit"
          className="absolute top-4 right-4 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-[rgba(201,168,108,0.35)] bg-[#0a0a0a]/85 text-[#c9a86c] transition hover:border-[#c9a86c] hover:bg-[#c9a86c] hover:text-[#0a0a0a]"
        >
          <CloseIcon className="h-4 w-4" />
        </button>

        <div className="overflow-y-auto p-5 md:p-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-10">
            {/* Grande photographie & multi-angles */}
            <div className="md:col-span-6">
              <div className="relative aspect-[3/4] w-full overflow-hidden border border-[rgba(201,168,108,0.2)] bg-[#141210]">
                <img
                  src={currentMedia.src}
                  alt={currentMedia.alt}
                  className="h-full w-full object-cover object-top"
                />
                {gallery.length > 1 && (
                  <button
                    type="button"
                    onClick={() => setActiveImageIndex((prev) => (prev + 1) % gallery.length)}
                    className="absolute right-3 bottom-3 inline-flex items-center gap-2 border border-[rgba(201,168,108,0.45)] bg-[#0a0a0a]/85 px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.16em] text-[#c9a86c] backdrop-blur-md transition hover:bg-[#c9a86c] hover:text-[#0a0a0a]"
                  >
                    <FlipIcon className="h-3.5 w-3.5" />
                    Vue suivante
                  </button>
                )}
              </div>

              {gallery.length > 1 ? (
                <div className="mt-3 flex gap-2.5">
                  {gallery.map((media, idx) => (
                    <button
                      key={media.src}
                      type="button"
                      onClick={() => setActiveImageIndex(idx)}
                      aria-label={media.label}
                      className={`relative h-20 w-16 overflow-hidden border transition ${
                        idx === activeImageIndex
                          ? 'border-[#c9a86c]'
                          : 'border-[rgba(201,168,108,0.2)] opacity-65 hover:opacity-100'
                      }`}
                    >
                      <img src={media.src} alt="" className="h-full w-full object-cover object-top" />
                    </button>
                  ))}
                </div>
              ) : (
                <p className="mt-2.5 text-[11px] text-[#796f65]">
                  Une seule photographie studio disponible actuellement. Prêt pour vue dos et modèle 3D GLB/GLTF.
                </p>
              )}
            </div>

            {/* Détails & achat */}
            <div className="flex flex-col md:col-span-6">
              <p className="el-eyebrow">
                {product.category}
                {product.badge ? ` · ${product.badge}` : ''}
              </p>
              <h2 id="product-modal-title" className="font-display mt-2 text-3xl text-[#f5f0eb] md:text-4xl">
                {product.name}
              </h2>

              <p className="mt-5 text-sm leading-relaxed text-[#b9aea3]">{product.description}</p>

              <dl className="mt-6 grid grid-cols-2 gap-4 border-y border-[rgba(201,168,108,0.14)] py-4 text-xs">
                <div>
                  <dt className="text-[10px] uppercase tracking-[0.16em] text-[#8a7f78]">Matière</dt>
                  <dd className="mt-1 text-[#f5f0eb]">{product.fabric}</dd>
                </div>
                <div>
                  <dt className="text-[10px] uppercase tracking-[0.16em] text-[#8a7f78]">Coupe</dt>
                  <dd className="mt-1 text-[#f5f0eb]">{product.cut}</dd>
                </div>
              </dl>

              {/* Sélection de taille */}
              <div className="mt-6">
                <p className="mb-2 text-[10px] uppercase tracking-[0.18em] text-[#a09585]">
                  {product.sizeRequired ? 'Choisir votre taille' : 'Taille'}
                </p>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((option) => {
                    const active = size === option
                    return (
                      <button
                        key={option}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setSize(option)}
                        className={`min-h-[38px] border px-3.5 py-1.5 text-xs transition ${
                          active
                            ? 'border-[#c9a86c] bg-[#c9a86c] font-semibold text-[#0a0a0a]'
                            : 'border-[rgba(201,168,108,0.28)] text-[#d3c7b7] hover:border-[#c9a86c]'
                        }`}
                      >
                        {option}
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Quantité & CTA */}
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <div className="inline-flex h-[46px] items-center border border-[rgba(201,168,108,0.3)] bg-[#141210]">
                  <button
                    type="button"
                    aria-label="Diminuer la quantité"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="flex h-full w-11 items-center justify-center text-lg text-[#c9a86c] hover:bg-[rgba(201,168,108,0.1)]"
                  >
                    −
                  </button>
                  <span className="min-w-[2.4rem] text-center text-sm tabular-nums text-[#f5f0eb]">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    aria-label="Augmenter la quantité"
                    onClick={() => setQuantity((q) => Math.min(99, q + 1))}
                    className="flex h-full w-11 items-center justify-center text-lg text-[#c9a86c] hover:bg-[rgba(201,168,108,0.1)]"
                  >
                    +
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    addItem(product, size, quantity)
                    onClose()
                    openCart()
                  }}
                  className="el-btn-gold flex-1"
                >
                  Ajouter au panier
                </button>
              </div>

              <p className="mt-3 text-[11px] text-[#8a7f78]">
                Aucun paiement n’est effectué ici. La taille et la disponibilité sont confirmées par
                l’équipe Empire Lebuu.
              </p>
            </div>
          </div>

          {/* Produits similaires */}
          {similar.length > 0 && (
            <div className="mt-10 border-t border-[rgba(201,168,108,0.14)] pt-8">
              <p className="el-eyebrow mb-4">Dans le même univers</p>
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                {similar.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onSelectProduct(item)}
                    className="group flex flex-col border border-[rgba(201,168,108,0.14)] bg-[#141210] text-left transition hover:border-[#c9a86c]"
                  >
                    <div className="aspect-[3/4] overflow-hidden">
                      <img
                        src={item.image}
                        alt={item.alt}
                        loading="lazy"
                        className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-3">
                      <p className="font-display line-clamp-1 text-sm text-[#f5f0eb]">{item.name}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
