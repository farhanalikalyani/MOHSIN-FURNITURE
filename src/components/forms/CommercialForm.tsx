import { useEffect, useRef, useState, type FormEvent } from 'react'
import { ArrowLeft } from 'lucide-react'
import { useSearchParams } from 'react-router'
import { Button } from '@/components/common/Button'
import { commercialRoles, findRole } from '@/data/content'
import { findProject } from '@/data/projects'
import { cx } from '@/lib/cx'
import { enquiryChannel, type FieldRule } from '@/lib/enquiry'
import { EnquiryStatus } from './EnquiryStatus'
import { SelectField, TextArea, TextField } from './Fields'
import { FileField } from './FileField'
import { Honeypot } from './Honeypot'
import { useEnquiryForm } from './useEnquiryForm'

const steps: { title: string; rules: FieldRule[] }[] = [
  {
    title: 'The project',
    rules: [
      { name: 'role', label: 'Your role', required: true },
      { name: 'projectType', label: 'Project category', required: true },
      { name: 'location', label: 'Project location', required: true },
    ],
  },
  {
    title: 'The scope',
    rules: [
      { name: 'scope', label: 'Estimated project scope' },
      { name: 'timeline', label: 'Estimated timeline' },
      { name: 'description', label: 'Project description', required: true, minLength: 20 },
    ],
  },
  {
    title: 'Your details',
    rules: [
      { name: 'name', label: 'Name', required: true },
      { name: 'company', label: 'Company name' },
      { name: 'phone', label: 'Phone number', required: true, kind: 'phone' },
      { name: 'email', label: 'Email', required: true, kind: 'email' },
    ],
  },
]
const allRules = steps.flatMap((step) => step.rules)

const roles = [...commercialRoles.map((role) => role.title), 'Other']
const projectTypes = ['Commercial plaza', 'Office', 'Retail space', 'Reception area', 'Architectural wall panels', 'Commercial furniture', 'Interior woodwork', 'Residential development', 'Hospitality', 'Other']
const scopes = ['Single item or area', 'One room or unit', 'Several rooms or units', 'Full floor', 'Whole building', 'Not defined yet']
const timelines = ['Within 1 month', '1 to 3 months', '3 to 6 months', 'More than 6 months', 'Still planning']

export function CommercialForm() {
  const { files, setFiles, set, field, check, submit, status, message, sentFiles, formRef } = useEnquiryForm('Commercial enquiry', allRules)
  const [step, setStep] = useState(0)
  const heading = useRef<HTMLHeadingElement>(null)
  const moved = useRef(false)
  const [params] = useSearchParams()
  const role = findRole(params.get('role'))
  const project = findProject(params.get('project') ?? undefined)
  const last = step === steps.length - 1

  useEffect(() => {
    if (role) set('role', role.title)
    if (project) set('description', `We are planning something similar to "${project.name}" in your portfolio.\n`)
    // Only when the link that brought the visitor here changes
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [role, project])

  // Tell keyboard and screen reader users that the fields have changed
  useEffect(() => {
    if (moved.current) heading.current?.focus()
  }, [step])

  // A finished enquiry starts again from the first step
  useEffect(() => {
    if (status === 'sent') {
      moved.current = false
      setStep(0)
    }
  }, [status])

  const go = (to: number) => {
    moved.current = true
    setStep(to)
  }

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    if (last) return submit(event)
    event.preventDefault()
    if (check(steps[step].rules)) go(step + 1)
  }

  return (
    <div>
      <ol className="mb-8 grid grid-cols-3 gap-2 sm:gap-4">
        {steps.map((item, i) => (
          <li key={item.title} aria-current={i === step ? 'step' : undefined} className={cx('border-t-3 pt-3 text-sm sm:text-[0.9375rem]', i <= step ? 'border-gold text-walnut' : 'border-line text-muted-deep', i === step && 'font-semibold')}>
            {i + 1}. {item.title}
          </li>
        ))}
      </ol>
      <form ref={formRef} onSubmit={onSubmit} noValidate className="grid gap-6 sm:grid-cols-2">
        <h3 ref={heading} tabIndex={-1} className="text-heading text-walnut outline-none sm:col-span-2">
          {steps[step].title}<span className="sr-only">, step {step + 1} of {steps.length}</span>
        </h3>
        {step === 0 && (
          <>
            <SelectField label="Your role" options={roles} {...field('role')} />
            <SelectField label="Project category" options={projectTypes} {...field('projectType')} />
            <TextField label="Project location" placeholder="Area and city" className="sm:col-span-2" {...field('location')} />
          </>
        )}
        {step === 1 && (
          <>
            <SelectField label="Estimated project scope" options={scopes} optional {...field('scope')} />
            <SelectField label="Estimated timeline" options={timelines} optional {...field('timeline')} />
            <TextArea
              label="Project description"
              placeholder="The space, the woodwork involved, quantities if known, and what stage the project is at"
              className="sm:col-span-2"
              {...field('description')}
            />
            <FileField files={files} onChange={setFiles} />
          </>
        )}
        {last && (
          <>
            <TextField label="Name" autoComplete="name" {...field('name')} />
            <TextField label="Company name" autoComplete="organization" optional {...field('company')} />
            <TextField label="Phone number" type="tel" autoComplete="tel" {...field('phone')} />
            <TextField label="Email" type="email" autoComplete="email" {...field('email')} />
            <Honeypot {...field('website')} />
          </>
        )}
        <div className="flex flex-col-reverse gap-3 sm:col-span-2 sm:flex-row sm:justify-between">
          {step > 0 ? (
            <Button variant="outline" onClick={() => go(step - 1)}><ArrowLeft aria-hidden size={18} strokeWidth={1.75} /> Back</Button>
          ) : <span />}
          <Button type="submit" variant="dark" arrow disabled={status === 'sending'}>
            {!last ? 'Continue' : status === 'sending' ? 'Sending' : enquiryChannel() === 'whatsapp' ? 'Continue on WhatsApp' : 'Send commercial enquiry'}
          </Button>
        </div>
      </form>
      <EnquiryStatus status={status} message={message} files={sentFiles} />
    </div>
  )
}
