import { useEffect } from 'react'
import { Paperclip } from 'lucide-react'
import { Button } from '@/components/common/Button'
import { useSearchParams } from 'react-router'
import { business } from '@/data/business'
import { findProject } from '@/data/projects'
import { enquiryChannel, type FieldRule } from '@/lib/enquiry'
import { EnquiryStatus } from './EnquiryStatus'
import { SelectField, TextArea, TextField } from './Fields'
import { useEnquiryForm } from './useEnquiryForm'

const rules: FieldRule[] = [
  { name: 'name', label: 'Name', required: true },
  { name: 'company', label: 'Company name' },
  { name: 'phone', label: 'Phone number', required: true, kind: 'phone' },
  { name: 'email', label: 'Email', required: true, kind: 'email' },
  { name: 'projectType', label: 'Project type', required: true },
  { name: 'location', label: 'Project location', required: true },
  { name: 'scope', label: 'Estimated project scope' },
  { name: 'timeline', label: 'Expected timeline' },
  { name: 'description', label: 'Project description', required: true, minLength: 20 },
]

const projectTypes = ['Commercial plaza', 'Office', 'Retail space', 'Corporate interior', 'Hospitality', 'Residential development', 'Commercial furniture', 'Other']
const scopes = ['Single item or area', 'One room or unit', 'Several rooms or units', 'Full floor', 'Whole building', 'Not defined yet']
const timelines = ['Within 1 month', '1 to 3 months', '3 to 6 months', 'More than 6 months', 'Still planning']

export function CommercialForm() {
  const { files, setFiles, set, field, submit, status, message, formRef } = useEnquiryForm('Commercial enquiry', rules)
  const [params] = useSearchParams()
  const project = findProject(params.get('project') ?? undefined)

  useEffect(() => {
    if (project) set('description', `We are planning something similar to "${project.name}" in your portfolio.\n`)
    // Only when the link that brought the visitor here changes
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [project])

  const canAttach = Boolean(business.enquiry.endpoint) && business.enquiry.acceptsAttachments

  return (
    <div>
      <form ref={formRef} onSubmit={submit} noValidate className="grid gap-6 sm:grid-cols-2">
        <TextField label="Name" autoComplete="name" {...field('name')} />
        <TextField label="Company name" autoComplete="organization" optional {...field('company')} />
        <TextField label="Phone number" type="tel" autoComplete="tel" {...field('phone')} />
        <TextField label="Email" type="email" autoComplete="email" {...field('email')} />
        <SelectField label="Project type" options={projectTypes} {...field('projectType')} />
        <TextField label="Project location" placeholder="Area and city" {...field('location')} />
        <SelectField label="Estimated project scope" options={scopes} optional {...field('scope')} />
        <SelectField label="Expected timeline" options={timelines} optional {...field('timeline')} />
        <TextArea
          label="Project description"
          placeholder="The space, the woodwork involved, quantities if known, and what stage the project is at"
          className="sm:col-span-2"
          {...field('description')}
        />

        {canAttach ? (
          <div className="sm:col-span-2">
            <label htmlFor="attachments" className="mb-2 block text-[0.9375rem] font-semibold text-walnut">
              Drawings or reference files <span className="font-normal text-muted-deep">(optional)</span>
            </label>
            <input
              id="attachments"
              type="file"
              multiple
              accept=".pdf,.jpg,.jpeg,.png,.webp,.dwg"
              onChange={(event) => setFiles([...(event.target.files ?? [])])}
              className="block w-full border border-muted bg-white p-3 text-[0.9375rem] file:mr-4 file:border-0 file:bg-walnut file:px-4 file:py-2 file:text-cream"
            />
            {files.length > 0 && <p className="mt-2 text-sm text-muted-deep">{files.length} selected</p>}
          </div>
        ) : (
          <p className="flex items-start gap-3 text-[0.9375rem] text-muted-deep sm:col-span-2">
            <Paperclip aria-hidden size={18} className="mt-1 shrink-0" />
            Have drawings or a bill of quantities? Mention them here and share the files once we are in touch.
          </p>
        )}

        <div className="sm:col-span-2">
          <Button type="submit" variant="dark" arrow disabled={status === 'sending'} className="w-full sm:w-auto">
            {status === 'sending' ? 'Sending' : enquiryChannel() === 'whatsapp' ? 'Continue on WhatsApp' : 'Send commercial enquiry'}
          </Button>
        </div>
      </form>
      <EnquiryStatus status={status} message={message} />
    </div>
  )
}
