import { business } from '@/data/business'
import { hasWhatsApp } from './contact'

export type Values = Record<string, string>

export interface FieldRule {
  name: string
  label: string
  required?: boolean
  kind?: 'phone' | 'email'
  minLength?: number
}

export function validate(rules: FieldRule[], values: Values): Values {
  const errors: Values = {}
  for (const rule of rules) {
    const value = (values[rule.name] ?? '').trim()
    if (!value) {
      if (rule.required) errors[rule.name] = `${rule.label} is needed so we can reply properly.`
      continue
    }
    if (rule.kind === 'phone') {
      const digits = value.replace(/\D/g, '')
      if (digits.length < 7 || digits.length > 15 || /[^\d\s()+.-]/.test(value)) errors[rule.name] = 'Enter a phone number with 7 to 15 digits.'
    }
    if (rule.kind === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) errors[rule.name] = 'Enter an email address like name@example.com.'
    if (rule.minLength && value.length < rule.minLength) errors[rule.name] = `Add a little more detail (at least ${rule.minLength} characters).`
  }
  return errors
}

export const MAX_FILES = 5
const MAX_BYTES = 10 * 1024 * 1024

export const sizeLabel = (bytes: number) => (bytes < 1024 * 1024 ? `${Math.max(1, Math.round(bytes / 1024))} KB` : `${(bytes / 1024 / 1024).toFixed(1)} MB`)

export function fileProblem(file: File) {
  if (!/\.(pdf|jpe?g|png|webp|dwg|dxf|docx?|xlsx?)$/i.test(file.name)) return `${file.name} is not a supported file type.`
  if (file.size > MAX_BYTES) return `${file.name} is larger than 10 MB.`
  return ''
}

/** True only when a file chosen in the form really travels with the enquiry. */
export const attachmentsAreSent = () => enquiryChannel() === 'endpoint' && business.enquiry.acceptsAttachments

export function composeMessage(heading: string, rules: FieldRule[], values: Values, files: File[] = []) {
  const lines = rules
    .map((rule) => [rule.label, (values[rule.name] ?? '').trim()])
    .filter(([, value]) => value)
    .map(([label, value]) => `${label}: ${value}`)
  if (files.length) lines.push(`Files to share: ${files.map((file) => file.name).join(', ')}`)
  return [`${heading} (${business.name} website)`, '', ...lines].join('\n')
}

export type Channel = 'endpoint' | 'whatsapp' | 'none'

/** How enquiries leave the site, decided by what is filled in in business.ts. */
export function enquiryChannel(): Channel {
  if (business.enquiry.endpoint) return 'endpoint'
  return hasWhatsApp() ? 'whatsapp' : 'none'
}

export async function postEnquiry(form: string, rules: FieldRule[], values: Values, files: File[]) {
  const data: Values = { ...business.enquiry.extraFields, form }
  for (const rule of rules) data[rule.name] = (values[rule.name] ?? '').trim()

  if (files.length && !attachmentsAreSent()) data.filesToShare = files.map((file) => file.name).join(', ')

  let init: RequestInit
  if (files.length && attachmentsAreSent()) {
    const body = new FormData()
    Object.entries(data).forEach(([key, value]) => body.append(key, value))
    files.forEach((file) => body.append('attachments', file))
    init = { body, headers: { Accept: 'application/json' } }
  } else {
    init = { body: JSON.stringify(data), headers: { 'Content-Type': 'application/json', Accept: 'application/json' } }
  }
  const response = await fetch(business.enquiry.endpoint, { method: 'POST', signal: AbortSignal.timeout(30_000), ...init })
  if (!response.ok) throw new Error(`Enquiry endpoint answered ${response.status}`)
  // Several form services answer 200 and report the failure in the body
  const result: unknown = await response.json().catch(() => null)
  if (result && typeof result === 'object' && 'success' in result && String(result.success) === 'false') throw new Error('Enquiry endpoint reported a failure')
}
