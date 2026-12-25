import { BRAND } from '@/data/brand'

export interface CartItem {
  id: string
  name: string
  image: string
  price: number
  size: string
  quantity: number
  category: string
}

/**
 * Interface d'adaptateur de paiement prête à accueillir ultérieurement
 * Wave, Orange Money, Stripe ou Paystack sans refactoriser le panier.
 * Aucun paiement fictif n'est exécuté ici.
 */
export interface PaymentProviderAdapter {
  id: string
  label: string
  isConfigured: boolean
  initiateCheckout: (items: CartItem[], subtotal: number) => Promise<{ redirectUrl?: string; message?: string }>
}

export function buildWhatsAppOrderMessage(items: CartItem[]): string {
  const lines = items.map(
    (item) =>
      `• ${item.name} — taille : ${item.size} — qté : ${item.quantity}`,
  )
  return [
    'Bonjour Empire Lebuu,',
    'Je souhaite confirmer la disponibilité de cette sélection :',
    ...lines,
    'Merci de revenir vers moi avant toute confirmation de commande.',
  ].join('\n')
}

export function buildWhatsAppOrderUrl(items: CartItem[]): string {
  return `${BRAND.whatsappUrl}?text=${encodeURIComponent(buildWhatsAppOrderMessage(items))}`
}

export function buildWhatsAppNewsletterUrl(email: string): string {
  const message = `Bonjour Empire Lebuu, je souhaite recevoir vos nouveautés et invitations aux prochaines collections. Mon e-mail : ${email}`
  return `${BRAND.whatsappUrl}?text=${encodeURIComponent(message)}`
}

export const futureOnlinePaymentAdapter: PaymentProviderAdapter = {
  id: 'online-payment-placeholder',
  label: 'Paiement en ligne (bientôt disponible)',
  isConfigured: false,
  async initiateCheckout() {
    return {
      message:
        'Le paiement en ligne sera connecté prochainement (Wave / Orange Money / Carte). Utilisez WhatsApp pour confirmer votre sélection.',
    }
  },
}
