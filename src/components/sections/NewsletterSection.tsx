'use client'

import { useState, type FormEvent } from 'react'
import { buildWhatsAppNewsletterUrl } from '@/lib/checkout'

export function NewsletterSection() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const trimmed = email.trim()
    if (!trimmed) return

    setIsSubmitting(true)
    try {
      // Point d'extension prêt pour un futur endpoint d'inscription newsletter (NEXT_PUBLIC_NEWSLETTER_ENDPOINT).
      const endpoint = process.env.NEXT_PUBLIC_NEWSLETTER_ENDPOINT
      if (endpoint) {
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email: trimmed }),
        })
        if (!res.ok) throw new Error('Erreur réseau')
        setStatus('Merci ! Votre adresse est bien enregistrée.')
        setEmail('')
      } else {
        window.open(buildWhatsAppNewsletterUrl(trimmed), '_blank', 'noopener,noreferrer')
        setStatus(
          'Votre demande d’inscription est prête dans WhatsApp. Aucun abonnement automatique n’est activé sans votre envoi.',
        )
        setEmail('')
      }
    } catch {
      setStatus("Impossible de joindre le service pour l'instant. Vous pouvez nous écrire sur WhatsApp.")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section
      id="newsletter"
      aria-labelledby="newsletter-title"
      className="border-t border-[rgba(201,168,108,0.14)] bg-[#0f0d0b] py-20 md:py-24"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 md:px-10 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <p className="el-eyebrow">Restons en contact</p>
          <h2 id="newsletter-title" className="font-display mt-2 text-3xl text-[#f5f0eb] md:text-5xl">
            Une nouvelle allure<br />
            <em className="italic text-[#c9a86c]">vous attend.</em>
          </h2>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-[#9c9084]">
            Soyez informé des prochaines pièces et éditions limitées. Tant que le service d’e-mailing
            n’est pas connecté, votre demande s’ouvre proprement dans WhatsApp.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="min-w-0 lg:col-span-6">
          <div className="flex min-w-0 flex-col gap-3 sm:flex-row">
            <label htmlFor="newsletter-email" className="sr-only">
              Votre adresse e-mail
            </label>
            <input
              id="newsletter-email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Votre adresse e-mail"
              className="min-h-[48px] min-w-0 flex-1 border border-[rgba(201,168,108,0.3)] bg-[#141210] px-4 text-sm text-[#f5f0eb] placeholder:text-[#796f65] focus:border-[#c9a86c]"
            />
            <button
              type="submit"
              disabled={isSubmitting}
              className="el-btn-gold flex-shrink-0 whitespace-nowrap"
            >
              {isSubmitting ? 'Envoi…' : "S'inscrire ↗"}
            </button>
          </div>
          {status && (
            <p role="status" aria-live="polite" className="mt-3 text-xs leading-relaxed text-[#c9a86c]">
              {status}
            </p>
          )}
        </form>
      </div>
    </section>
  )
}
