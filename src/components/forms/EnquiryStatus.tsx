import { useEffect, useRef, useState } from 'react'
import { Check, Copy, MessageCircle } from 'lucide-react'
import { Button, ButtonAnchor } from '@/components/common/Button'
import { hasWhatsApp, whatsAppUrl } from '@/lib/contact'
import { cx } from '@/lib/cx'
import type { EnquiryStatus as Status } from './useEnquiryForm'

const copy: Partial<Record<Status, { title: string; text: string }>> = {
  sent: { title: 'Your enquiry has been received', text: 'Thank you. We will read through the details and get back to you.' },
  whatsapp: {
    title: 'Finish in WhatsApp',
    text: 'Your enquiry is written out in a WhatsApp chat. Press send there to complete it: we only receive it once you do. Drawings and photos can be attached in the same chat.',
  },
  unavailable: {
    title: 'Your enquiry has not been sent',
    text: 'Online enquiries are not connected yet. Your message is written out below, so you can copy it and keep it.',
  },
  failed: { title: 'Your enquiry could not be sent', text: 'Something went wrong on the way. Your details are still in the form, so you can try again or use the message below.' },
}

export function EnquiryStatus({ status, message }: { status: Status; message: string }) {
  const box = useRef<HTMLDivElement>(null)
  const [copied, setCopied] = useState<'yes' | 'failed' | null>(null)
  const content = copy[status]

  useEffect(() => {
    setCopied(null)
    if (content) box.current?.scrollIntoView({ block: 'nearest' })
  }, [content])

  const copyMessage = async () => {
    try {
      await navigator.clipboard.writeText(message)
      setCopied('yes')
    } catch {
      setCopied('failed')
    }
  }

  return (
    <div ref={box} role="status" className="scroll-mb-8">
      {content && (
        <div className={cx('mt-8 border-t-2 bg-white p-6 sm:p-8', status === 'failed' || status === 'unavailable' ? 'border-error' : 'border-gold')}>
          <h3 className="text-heading text-walnut">{content.title}</h3>
          <p className="mt-2 max-w-xl">{content.text}</p>
          {status !== 'sent' && (
            <>
              <pre className="mt-5 max-h-60 overflow-auto whitespace-pre-wrap break-words border border-line bg-cream p-4 font-sans text-sm">{message}</pre>
              <div className="mt-5 flex flex-wrap gap-3">
                {hasWhatsApp() && (
                  <ButtonAnchor href={whatsAppUrl(message)} target="_blank" rel="noreferrer" variant="dark">
                    <MessageCircle aria-hidden size={18} /> Open WhatsApp
                  </ButtonAnchor>
                )}
                <Button variant="outline" onClick={copyMessage}>
                  {copied === 'yes' ? <Check aria-hidden size={18} /> : <Copy aria-hidden size={18} />}
                  {copied === 'yes' ? 'Copied' : 'Copy message'}
                </Button>
              </div>
              {copied === 'failed' && <p className="mt-3 text-sm text-error">Copying was blocked. Select the text above instead.</p>}
            </>
          )}
        </div>
      )}
    </div>
  )
}
