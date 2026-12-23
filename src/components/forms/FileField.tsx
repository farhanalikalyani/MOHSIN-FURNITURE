import { useState } from 'react'
import { Paperclip, X } from 'lucide-react'
import { attachmentsAreSent, enquiryChannel, fileProblem, MAX_FILES, sizeLabel } from '@/lib/enquiry'

const FORMATS = '.pdf,.jpg,.jpeg,.png,.webp,.dwg,.dxf,.doc,.docx,.xls,.xlsx'

/** Says plainly what will happen to the files, which depends on how enquiries are delivered. */
export function FileField({ files, onChange }: { files: File[]; onChange: (files: File[]) => void }) {
  const [problem, setProblem] = useState('')

  const add = (chosen: File[]) => {
    const fresh = chosen.filter((file) => !files.some((f) => f.name === file.name && f.size === file.size))
    const rejected = fresh.map(fileProblem).find(Boolean)
    const accepted = [...files, ...fresh.filter((file) => !fileProblem(file))]
    setProblem(rejected || (accepted.length > MAX_FILES ? `Up to ${MAX_FILES} files can be added. The rest were left out.` : ''))
    onChange(accepted.slice(0, MAX_FILES))
  }

  const what = attachmentsAreSent()
    ? 'Sent with your enquiry.'
    : enquiryChannel() === 'whatsapp'
      ? 'The file names are listed in your message. You then attach the files in the WhatsApp chat.'
      : 'The file names are listed in your enquiry, so we know what to ask for. The files themselves are not uploaded.'

  return (
    <div className="sm:col-span-2">
      <label htmlFor="attachments" className="block text-[0.9375rem] font-semibold text-walnut">
        Drawings and photos <span className="font-normal text-muted-deep">(optional)</span>
      </label>
      <p id="attachments-help" className="mb-2 text-sm text-muted-deep">PDF, images, CAD or Office files, up to 10 MB each. {what}</p>
      <div className="relative">
      <input
        id="attachments"
        type="file"
        multiple
        accept={FORMATS}
        aria-describedby="attachments-help"
        onChange={(event) => {
          add([...(event.target.files ?? [])])
          event.target.value = ''
        }}
        className="block w-full border border-dashed border-muted bg-white p-3 text-[0.9375rem] text-transparent file:mr-4 file:border-0 file:bg-walnut file:px-4 file:py-2.5 file:font-semibold file:text-cream"
      />
      {/* The browser's own "No file chosen" is hidden because chosen files are listed below */}
      <span aria-hidden className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[0.9375rem] text-muted-deep max-sm:hidden">or drop files here</span>
      </div>
      <div aria-live="polite">
        {problem && <p className="mt-2 text-sm text-error">{problem}</p>}
        {files.length > 0 && (
          <ul className="mt-3 border-t border-line">
            {files.map((file) => (
              <li key={file.name + file.size} className="flex items-center gap-3 border-b border-line text-[0.9375rem]">
                <Paperclip aria-hidden size={16} className="shrink-0 text-gold-deep" />
                <span className="min-w-0 flex-1 truncate">{file.name}</span>
                <span className="shrink-0 text-sm text-muted-deep">{sizeLabel(file.size)}</span>
                <button type="button" aria-label={`Remove ${file.name}`} onClick={() => onChange(files.filter((f) => f !== file))} className="grid size-11 place-items-center hover:text-error">
                  <X aria-hidden size={18} />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}
