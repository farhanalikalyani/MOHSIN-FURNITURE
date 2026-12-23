import { useRef, useState, type FormEvent } from 'react'
import { composeMessage, enquiryChannel, postEnquiry, validate, type FieldRule, type Values } from '@/lib/enquiry'
import { whatsAppUrl } from '@/lib/contact'

/**
 * sent:        the endpoint confirmed it received the enquiry
 * whatsapp:    WhatsApp was opened with the message; the visitor still has to press send
 * unavailable: no sending channel is configured yet
 * failed:      the endpoint could not be reached or refused the enquiry
 */
export type EnquiryStatus = 'idle' | 'sending' | 'sent' | 'whatsapp' | 'unavailable' | 'failed'

export function useEnquiryForm(heading: string, rules: FieldRule[]) {
  const [values, setValues] = useState<Values>({})
  const [errors, setErrors] = useState<Values>({})
  const [files, setFiles] = useState<File[]>([])
  const [status, setStatus] = useState<EnquiryStatus>('idle')
  const [message, setMessage] = useState('')
  const formRef = useRef<HTMLFormElement>(null)

  const set = (name: string, value: string) => {
    setValues((current) => ({ ...current, [name]: value }))
    setErrors(({ [name]: _cleared, ...rest }) => rest)
    setStatus((current) => (current === 'sending' ? current : 'idle'))
  }

  /** Props for a text input, textarea or select. */
  const field = (name: string) => ({
    name,
    value: values[name] ?? '',
    error: errors[name],
    onChange: (event: { target: { value: string } }) => set(name, event.target.value),
  })

  const submit = async (event: FormEvent) => {
    event.preventDefault()
    if (status === 'sending') return
    const found = validate(rules, values)
    setErrors(found)
    const firstInvalid = rules.find((rule) => found[rule.name])
    if (firstInvalid) {
      formRef.current?.querySelector<HTMLElement>(`#${firstInvalid.name}`)?.focus()
      return
    }
    const text = composeMessage(heading, rules, values)
    setMessage(text)
    const channel = enquiryChannel()
    if (channel === 'none') return setStatus('unavailable')
    if (channel === 'whatsapp') {
      window.open(whatsAppUrl(text), '_blank', 'noopener')
      return setStatus('whatsapp')
    }
    setStatus('sending')
    try {
      await postEnquiry(heading, rules, values, files)
      setStatus('sent')
      setValues({})
      setFiles([])
    } catch {
      setStatus('failed')
    }
  }

  return { values, errors, files, setFiles, status, message, set, field, submit, formRef }
}
