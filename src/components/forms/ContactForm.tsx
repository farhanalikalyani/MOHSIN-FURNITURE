import { useEffect } from 'react'
import { Link, useSearchParams } from 'react-router'
import { Button } from '@/components/common/Button'
import { findProject } from '@/data/projects'
import { services } from '@/data/services'
import { enquiryChannel, type FieldRule } from '@/lib/enquiry'
import { EnquiryStatus } from './EnquiryStatus'
import { RadioGroup, SelectField, TextArea, TextField } from './Fields'
import { Honeypot } from './Honeypot'
import { useEnquiryForm } from './useEnquiryForm'

const rules: FieldRule[] = [
  { name: 'fullName', label: 'Full name', required: true },
  { name: 'phone', label: 'Phone number', required: true, kind: 'phone' },
  { name: 'email', label: 'Email', kind: 'email' },
  { name: 'service', label: 'Service required', required: true },
  { name: 'projectKind', label: 'Residential or commercial', required: true },
  { name: 'details', label: 'Project details', required: true, minLength: 10 },
]

const serviceOptions = [...services.map((s) => s.title), 'Not sure yet']

export function ContactForm() {
  const { values, errors, set, field, submit, status, message, formRef } = useEnquiryForm('New enquiry', rules)
  const [params] = useSearchParams()
  const requested = params.get('service')
  const project = findProject(params.get('project') ?? undefined)

  useEffect(() => {
    const service = services.find((s) => s.id === requested)
    if (service) set('service', service.title)
    if (project) set('details', `I am interested in something similar to "${project.name}" in your portfolio.\n`)
    // Only when the link that brought the visitor here changes
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [requested, project])

  return (
    <div>
      <form ref={formRef} onSubmit={submit} noValidate className="grid gap-6 sm:grid-cols-2">
        <TextField label="Full name" autoComplete="name" className="sm:col-span-2" {...field('fullName')} />
        <TextField label="Phone number" type="tel" autoComplete="tel" {...field('phone')} />
        <TextField label="Email" type="email" autoComplete="email" optional {...field('email')} />
        <SelectField label="Service required" options={serviceOptions} className="sm:col-span-2" {...field('service')} />
        <RadioGroup
          name="projectKind"
          label="Residential or commercial"
          options={['Residential', 'Commercial']}
          value={values.projectKind ?? ''}
          error={errors.projectKind}
          onChange={(value) => set('projectKind', value)}
          className="sm:col-span-2"
        />
        {values.projectKind === 'Commercial' && (
          <p className="border-l-2 border-gold pl-4 text-[0.9375rem] sm:col-span-2">
            For larger projects, the <Link to="/commercial#enquiry" className="font-semibold text-walnut underline decoration-gold underline-offset-4">commercial enquiry form</Link> also covers scope, timeline and drawings.
          </p>
        )}
        <TextArea
          label="Project details"
          placeholder="What you need, rough sizes, preferred timber or finish, and when you need it"
          className="sm:col-span-2"
          {...field('details')}
        />
        <Honeypot {...field('website')} />
        <div className="sm:col-span-2">
          <Button type="submit" variant="dark" arrow disabled={status === 'sending'} className="w-full sm:w-auto">
            {status === 'sending' ? 'Sending' : enquiryChannel() === 'whatsapp' ? 'Continue on WhatsApp' : 'Send enquiry'}
          </Button>
        </div>
      </form>
      <EnquiryStatus status={status} message={message} />
    </div>
  )
}
