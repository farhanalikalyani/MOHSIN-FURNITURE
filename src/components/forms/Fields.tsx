import type { ComponentProps, ReactNode } from 'react'
import { ChevronDown, CircleAlert } from 'lucide-react'
import { cx } from '@/lib/cx'

interface Base {
  name: string
  label: string
  error?: string
  optional?: boolean
  className?: string
}

const control =
  'block w-full border bg-white px-4 py-3.5 text-base text-text transition-colors duration-200 placeholder:text-muted-deep focus-visible:border-walnut focus-visible:outline-offset-0'

const stateClass = (error?: string) => (error ? 'border-error' : 'border-muted hover:border-walnut')

function Shell({ name, label, error, optional, className, children }: Base & { children: ReactNode }) {
  return (
    <div className={className}>
      <label htmlFor={name} className="mb-2 block text-[0.9375rem] font-semibold text-walnut">
        {label}
        {optional && <span className="font-normal text-muted-deep"> (optional)</span>}
      </label>
      {children}
      {error && (
        <p id={`${name}-error`} className="mt-2 flex items-start gap-2 text-sm text-error">
          <CircleAlert aria-hidden size={16} className="mt-0.5 shrink-0" />
          {error}
        </p>
      )}
    </div>
  )
}

const aria = (name: string, error?: string, optional?: boolean) => ({
  id: name,
  name,
  'aria-invalid': error ? true : undefined,
  'aria-describedby': error ? `${name}-error` : undefined,
  'aria-required': optional ? undefined : true,
})

export function TextField({ name, label, error, optional, className, ...props }: Base & Omit<ComponentProps<'input'>, 'name'>) {
  return (
    <Shell {...{ name, label, error, optional, className }}>
      <input {...aria(name, error, optional)} {...props} className={cx(control, stateClass(error))} />
    </Shell>
  )
}

export function TextArea({ name, label, error, optional, className, ...props }: Base & Omit<ComponentProps<'textarea'>, 'name'>) {
  return (
    <Shell {...{ name, label, error, optional, className }}>
      <textarea rows={5} {...aria(name, error, optional)} {...props} className={cx(control, stateClass(error), 'resize-y')} />
    </Shell>
  )
}

export function SelectField({
  name, label, error, optional, className, options, placeholder = 'Choose one', ...props
}: Base & { options: readonly string[]; placeholder?: string } & Omit<ComponentProps<'select'>, 'name'>) {
  return (
    <Shell {...{ name, label, error, optional, className }}>
      <div className="relative">
        <select {...aria(name, error, optional)} {...props} className={cx(control, stateClass(error), 'appearance-none pr-12')}>
          <option value="">{placeholder}</option>
          {options.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
        <ChevronDown aria-hidden size={18} className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-muted-deep" />
      </div>
    </Shell>
  )
}

export function RadioGroup({
  name, label, error, options, value, onChange, className,
}: Base & { options: readonly string[]; value: string; onChange: (value: string) => void }) {
  return (
    <fieldset className={className} aria-describedby={error ? `${name}-error` : undefined}>
      <legend className="mb-2 text-[0.9375rem] font-semibold text-walnut">{label}</legend>
      <div className="grid grid-cols-2 gap-3">
        {options.map((option, i) => (
          <label
            key={option}
            className={cx(
              'flex min-h-13 cursor-pointer items-center gap-3 border bg-white px-4 transition-colors duration-200 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-gold',
              value === option ? 'border-walnut' : stateClass(error),
            )}
          >
            <input
              type="radio"
              id={i === 0 ? name : undefined}
              name={name}
              value={option}
              checked={value === option}
              onChange={() => onChange(option)}
              className="size-4 accent-walnut outline-none"
            />
            {option}
          </label>
        ))}
      </div>
      {error && (
        <p id={`${name}-error`} className="mt-2 flex items-start gap-2 text-sm text-error">
          <CircleAlert aria-hidden size={16} className="mt-0.5 shrink-0" />
          {error}
        </p>
      )}
    </fieldset>
  )
}
