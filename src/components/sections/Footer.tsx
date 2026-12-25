'use client'

import { BRAND } from '@/data/brand'
import { InstagramIcon, SnapchatIcon, WhatsAppIcon } from '@/components/ui/Icons'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-[rgba(201,168,108,0.14)] bg-[#0a0a0a] py-14">
      <div className="mx-auto max-w-7xl px-4 md:px-10">
        <div className="grid grid-cols-1 items-start gap-10 pb-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <a href="#accueil" className="inline-block" aria-label="Empire Lebuu — Haut de page">
              <img
                src={BRAND.logoTransparent}
                alt="Empire Lebuu"
                width={BRAND.logoWidth}
                height={BRAND.logoHeight}
                className="h-20 w-auto object-contain opacity-90"
              />
            </a>
            <p className="mt-4 max-w-xs text-xs leading-relaxed text-[#8a7f78]">
              {BRAND.tagline}. Une maison de mode digitale dédiée aux pièces Homme, Femme et Unisexe,
              pensées pour durer.
            </p>
          </div>

          <nav aria-label="Liens boutique" className="flex flex-col gap-2.5 md:col-span-3">
            <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#c9a86c]">
              Navigation
            </p>
            <a href="#accueil" className="text-xs text-[#a09585] transition hover:text-[#f5f0eb]">
              Showroom 3D
            </a>
            <a href="#collections" className="text-xs text-[#a09585] transition hover:text-[#f5f0eb]">
              Collections
            </a>
            <a href="#catalogue" className="text-xs text-[#a09585] transition hover:text-[#f5f0eb]">
              Catalogue complet
            </a>
            <a href="#editorial" className="text-xs text-[#a09585] transition hover:text-[#f5f0eb]">
              Éditorial
            </a>
            <a href="#maison" className="text-xs text-[#a09585] transition hover:text-[#f5f0eb]">
              La Maison
            </a>
          </nav>

          <div className="flex flex-col gap-3 md:col-span-4">
            <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#c9a86c]">
              Contact &amp; Réseaux
            </p>
            <a
              href={BRAND.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs text-[#25d366] transition hover:text-[#f5f0eb]"
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span>WhatsApp · {BRAND.whatsappDisplay}</span>
            </a>

            <div className="mt-1 flex items-center gap-2.5">
              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram Empire Lebuu"
                className="inline-flex h-10 w-10 items-center justify-center border border-[rgba(201,168,108,0.24)] text-[#c9a86c] transition hover:border-[#c9a86c] hover:bg-[rgba(201,168,108,0.1)] hover:text-[#f5f0eb]"
              >
                <InstagramIcon className="h-4 w-4" />
              </a>
              <a
                href={BRAND.snapchatUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Snapchat Empire Lebuu"
                className="inline-flex h-10 w-10 items-center justify-center border border-[rgba(201,168,108,0.24)] text-[#c9a86c] transition hover:border-[#c9a86c] hover:bg-[rgba(201,168,108,0.1)] hover:text-[#f5f0eb]"
              >
                <SnapchatIcon className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 border-t border-[rgba(201,168,108,0.1)] pt-6 text-[11px] uppercase tracking-[0.16em] text-[#796f65] sm:flex-row">
          <p>© {year} {BRAND.name} — Tous droits réservés</p>
          <p className="text-[10px]">Commande via WhatsApp</p>
        </div>
      </div>
    </footer>
  )
}
