import { business } from '@/data/business'

const digits = (value: string) => value.replace(/\D/g, '')

export const hasWhatsApp = () => digits(business.whatsapp).length >= 7

export function whatsAppUrl(message?: string) {
  const query = message ? `?text=${encodeURIComponent(message)}` : ''
  return `https://wa.me/${digits(business.whatsapp)}${query}`
}

export const phoneUrl = () => `tel:${business.phone.replace(/[^\d+]/g, '')}`
export const fullAddress = () => [business.address, business.city].filter(Boolean).join(', ')
