'use client'

import { useEffect, useState } from 'react'
import { getProductById } from '@/data/products'
import { useCart } from '@/context/CartContext'
import { buildWhatsAppOrderUrl, futureOnlinePaymentAdapter } from '@/lib/checkout'
import { CloseIcon, WhatsAppIcon } from '@/components/ui/Icons'

export function CartDrawer() {
  const { items, isOpen, itemCount, subtotal, closeCart, updateQuantity, updateSize, removeItem, clearCart } = useCart()
  const [paymentInfo, setPaymentInfo] = useState<string | null>(null)

  useEffect(() => {
    if (!isOpen) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeCart()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [isOpen, closeCart])

  if (!isOpen) return null

  const whatsappHref = buildWhatsAppOrderUrl(items)

  const handleFuturePayment = async () => {
    const result = await futureOnlinePaymentAdapter.initiateCheckout(items, subtotal)
    if (result.message) setPaymentInfo(result.message)
  }

  return (
    <>
      <div
        aria-hidden="true"
        onClick={closeCart}
        className="fixed inset-0 z-[80] bg-[#000000]/70 backdrop-blur-sm"
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-drawer-title"
        className="fixed top-0 right-0 bottom-0 z-[85] flex w-full max-w-[440px] flex-col border-l border-[rgba(201,168,108,0.28)] bg-[#0c0b0a] shadow-[-24px_0_70px_rgba(0,0,0,0.85)]"
      >
        <div className="flex items-start justify-between px-6 pt-6 pb-4">
          <div>
            <p className="el-eyebrow">Votre sélection</p>
            <h2 id="cart-drawer-title" className="font-display mt-1 text-2xl text-[#f5f0eb]">
              Panier <span className="text-lg text-[#c9a86c]">({itemCount})</span>
            </h2>
          </div>
          <div className="flex items-center gap-2">
            {items.length > 0 && (
              <button
                type="button"
                onClick={clearCart}
                className="text-[10px] uppercase tracking-[0.16em] text-[#8a7f78] transition hover:text-[#f5f0eb]"
              >
                Vider
              </button>
            )}
            <button
              type="button"
              onClick={closeCart}
              aria-label="Fermer le panier"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[rgba(201,168,108,0.25)] text-[#c9a86c] transition hover:border-[#c9a86c] hover:bg-[#c9a86c] hover:text-[#0a0a0a]"
            >
              <CloseIcon className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Rappel visuel de la barre métallique du showroom */}
        <div className="px-6">
          <div className="el-metal-rail" aria-hidden="true" />
        </div>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
            <span className="font-display text-3xl text-[#c9a86c]/70">EL</span>
            <p className="mt-4 text-sm text-[#a09585]">Votre panier attend sa première pièce.</p>
            <button type="button" onClick={closeCart} className="el-btn-outline mt-6">
              Découvrir le showroom
            </button>
          </div>
        ) : (
          <>
            <div className="flex-1 space-y-5 overflow-y-auto px-6 py-6">
              {items.map((item, idx) => {
                const catalogProduct = getProductById(item.id)
                const sizeOptions = catalogProduct?.sizes ?? [item.size]
                return (
                  <article
                    key={`${item.id}-${item.size}-${idx}`}
                    className="flex gap-4 border-b border-[rgba(201,168,108,0.12)] pb-5"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-28 w-20 flex-shrink-0 border border-[rgba(201,168,108,0.18)] bg-[#141210] object-cover object-top"
                    />
                    <div className="flex min-w-0 flex-1 flex-col">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-display text-base leading-snug text-[#f5f0eb]">
                          {item.name}
                        </h3>
                        <button
                          type="button"
                          onClick={() => removeItem(idx)}
                          aria-label={`Retirer ${item.name}`}
                          className="text-[10px] uppercase tracking-[0.14em] text-[#8a7f78] transition hover:text-[#c9a86c]"
                        >
                          Retirer
                        </button>
                      </div>

                      {sizeOptions.length > 1 ? (
                        <select
                          aria-label={`Modifier la taille de ${item.name}`}
                          value={item.size}
                          onChange={(e) => updateSize(idx, e.target.value)}
                          className="mt-2 w-fit border border-[rgba(201,168,108,0.22)] bg-[#141210] px-2.5 py-1 text-[11px] text-[#d3c7b7]"
                        >
                          {sizeOptions.map((s) => (
                            <option key={s} value={s}>
                              Taille : {s}
                            </option>
                          ))}
                        </select>
                      ) : (
                        <p className="mt-1.5 text-[11px] text-[#8a7f78]">{item.size}</p>
                      )}

                      <div className="mt-auto flex items-center justify-between pt-3">
                        <div className="inline-flex h-8 items-center border border-[rgba(201,168,108,0.25)] bg-[#141210]">
                          <button
                            type="button"
                            aria-label={`Diminuer la quantité de ${item.name}`}
                            onClick={() => updateQuantity(idx, -1)}
                            className="flex h-full w-8 items-center justify-center text-sm text-[#c9a86c] hover:bg-[rgba(201,168,108,0.12)]"
                          >
                            −
                          </button>
                          <span className="min-w-[1.8rem] text-center text-xs tabular-nums text-[#f5f0eb]">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            aria-label={`Augmenter la quantité de ${item.name}`}
                            onClick={() => updateQuantity(idx, 1)}
                            className="flex h-full w-8 items-center justify-center text-sm text-[#c9a86c] hover:bg-[rgba(201,168,108,0.12)]"
                          >
                            +
                          </button>
                        </div>

                      </div>
                    </div>
                  </article>
                )
              })}
            </div>

            <footer className="border-t border-[rgba(201,168,108,0.2)] bg-[#111111] px-6 py-5">
              <p className="mt-2 text-[11px] leading-relaxed text-[#8a7f78]">
                Tailles et disponibilités à confirmer sur WhatsApp avant toute commande.
              </p>

              <div className="mt-4 flex flex-col gap-2.5">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="el-btn-wa w-full"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  Continuer sur WhatsApp
                </a>
                <button
                  type="button"
                  onClick={handleFuturePayment}
                  className="el-btn-outline w-full text-[10px]"
                >
                  {futureOnlinePaymentAdapter.label}
                </button>
              </div>

              {paymentInfo && (
                <p role="status" className="mt-3 text-[11px] leading-relaxed text-[#c9a86c]">
                  {paymentInfo}
                </p>
              )}
            </footer>
          </>
        )}
      </aside>
    </>
  )
}
