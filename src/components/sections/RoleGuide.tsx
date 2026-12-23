import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { Check } from 'lucide-react'
import { useSearchParams } from 'react-router'
import { ButtonLink } from '@/components/common/Button'
import { commercialRoles, findRole } from '@/data/content'
import { cx } from '@/lib/cx'

/** Each kind of client sees what usually matters to them, what to send, and an enquiry button that knows who they are. */
export function RoleGuide() {
  const [params] = useSearchParams()
  const requested = params.get('role')
  const [active, setActive] = useState(commercialRoles[0].id)
  const tabs = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const role = findRole(requested)
    if (role) setActive(role.id)
  }, [requested])

  const onKeyDown = (event: KeyboardEvent) => {
    const at = commercialRoles.findIndex((role) => role.id === active)
    const last = commercialRoles.length - 1
    const next = { ArrowDown: at + 1, ArrowRight: at + 1, ArrowUp: at - 1, ArrowLeft: at - 1, Home: 0, End: last }[event.key]
    if (next === undefined) return
    event.preventDefault()
    const role = commercialRoles[(next + commercialRoles.length) % commercialRoles.length]
    setActive(role.id)
    tabs.current?.querySelector<HTMLElement>(`#tab-${role.id}`)?.focus()
  }

  return (
    <div className="mt-8 grid gap-x-16 gap-y-8 lg:mt-12 lg:grid-cols-12">
      <div ref={tabs} role="tablist" aria-label="Type of client" aria-orientation="vertical" onKeyDown={onKeyDown} className="grid grid-cols-2 gap-x-4 self-start border-t border-line lg:col-span-4 lg:grid-cols-1">
        {commercialRoles.map((role) => (
          <button
            key={role.id}
            id={`tab-${role.id}`}
            type="button"
            role="tab"
            aria-selected={active === role.id}
            aria-controls={`panel-${role.id}`}
            tabIndex={active === role.id ? 0 : -1}
            onClick={() => setActive(role.id)}
            className={cx(
              'min-h-14 border-b py-3 text-left font-semibold leading-snug transition-colors duration-300 lg:py-2.5 lg:font-display lg:text-[1.625rem] lg:font-medium',
              active === role.id ? 'border-gold-deep text-walnut' : 'border-line text-muted-deep hover:text-walnut',
            )}
          >
            {role.title}
          </button>
        ))}
      </div>
      {commercialRoles.map((role) => (
        <div key={role.id} id={`panel-${role.id}`} role="tabpanel" aria-labelledby={`tab-${role.id}`} hidden={active !== role.id} className="lg:col-span-8 lg:border-l lg:border-line lg:pl-16">
          <h3 className="label text-gold-deep lg:sr-only">{role.title}</h3>
          <p className="mt-2 max-w-3xl font-display text-heading font-medium text-walnut lg:mt-0">{role.matters}</p>
          <h4 className="label mt-8 text-walnut">Useful to send</h4>
          <ul className="mt-3 grid gap-x-10 border-t border-line sm:grid-cols-2">
            {role.send.map((item) => (
              <li key={item} className="flex items-start gap-3 border-b border-line py-3.5">
                <Check aria-hidden size={18} strokeWidth={2} className="mt-1 shrink-0 text-gold-deep" /> {item}
              </li>
            ))}
          </ul>
          <ButtonLink to={`/commercial?role=${role.id}#enquiry`} variant="dark" arrow className="mt-8 max-sm:w-full">Start an enquiry as {role.as}</ButtonLink>
        </div>
      ))}
    </div>
  )
}
